#!/usr/bin/env python3
"""
Generates app/opengraph-image.png and the favicon set from lib/site.ts and
lib/home.ts.

RUN THIS AGAIN WHEN THE BRAND NAME, THE HERO HEADLINE OR THE PALETTE MOVES:
    npm run build && <venv>/bin/python scripts/make-brand-assets.py

WHY A SCRIPT AND NOT next/og: `ImageResponse` needs a request-time runtime and
fails the build under `output: 'export'` (verified 2026-07-25: "Failed to
collect page data for /opengraph-image"). So the images are generated here,
once, and committed. Next's file conventions pick them up from app/ and emit
the og:image / icon tags automatically, which is a plain file copy at build.

This is deliberately NOT wired into `npm run build`: Vercel's build image has
no guaranteed Python or Pillow, and a marketing site should not gain a build
dependency for two static files that change once a year.

Both families come from the woff2 files next/font already downloaded into out/,
so the images use the same typefaces as the site with no font file committed and
no network fetch. Run `npm run build` first so out/ exists.

Regenerated 2026-09-14 for the Sable system: Libre Franklin and JetBrains Mono
(Cormorant is gone), the night ground, and the home hero headline, which is
read out of lib/home.ts so the card cannot drift from the page. Regenerated
2026-11-29 for the conversion redesign's headline and the audit's name, and
again the same day for the Giga rework: the card is now a still of the new
fold, the headline in Newsreader over the dusk scene. Regenerated 2026-11-30 for the
sky rework: the headline in Manrope on white over the hero's sky panel
(out/scenery/sky.svg, rasterised by the Playwright Chromium the test suite
already installs, so it is the exact picture the site shows), the lockup in
its own Libre Franklin, and the audit's name in a plume-heeled pill. Again the
same day for the headline that names the end result, "Get your business /
recommended by AI.".
Needs Pillow, fontTools and brotli, which the system Python does not have: make
a venv (`python3 -m venv .venv && .venv/bin/pip install pillow fonttools brotli`).
"""

import re
import glob
import pathlib
import subprocess
import tempfile

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent

# The families the card uses. Names must match the `font-family` in the
# built CSS exactly — see face(). Since the sky rework (2026-11-30) Manrope
# carries everything a person reads and Libre Franklin only the wordmark.
SANS = "Manrope"
BRAND_FACE = "Libre Franklin"

# Design tokens (CLAUDE.md "Design system", app/globals.css). Keep in step.
# The icon square stays the Sable navy: the favicon is the mark's own tile
# (brand sheet §06), not a page surface.
INK = (14, 35, 64)            # #0e2340 — the icon square, the plume's ink
PAGE_INK = (13, 27, 46)       # #0d1b2e — --color-ink, headings on white
SKY = (127, 166, 217)         # #7fa6d9 — the plume's tallest
WHITE = (255, 255, 255)

# Plume geometry, brand sheet §01. Heights are multiples of the plume width.
PLUME_RATIOS = (1.7, 2.3, 2.9)
PLUME_GAP = 0.3


def brand() -> str:
    """Single source of truth: lib/site.ts, per the CLAUDE.md invariant."""
    src = (ROOT / "lib" / "site.ts").read_text(encoding="utf-8")
    return re.search(r'export const BRAND = "([^"]+)"', src).group(1)


def audit_title() -> str:
    """The paid offer's one name (lib/site.ts), the card's foot label since the
    conversion redesign of 2026-11-29. It was OFFER_TITLE, the free check,
    while that was the primary call to action."""
    src = (ROOT / "lib" / "site.ts").read_text(encoding="utf-8")
    return re.search(r'export const AUDIT_TITLE = "([^"]+)"', src).group(1)


def hero() -> tuple[str, str]:
    """The home h1, both halves, straight out of lib/home.ts."""
    src = (ROOT / "lib" / "home.ts").read_text(encoding="utf-8")
    block = src.split("export const HERO = {", 1)[1]
    heading = re.search(r'\n\s*heading: "([^"]+)"', block).group(1)
    accent = re.search(r'\n\s*headingAccent: "([^"]+)"', block).group(1)
    return heading, accent


def face(family: str, weight: int, italic: bool = False) -> pathlib.Path:
    """Extract the latin subset of `family` at `weight` from the built CSS.

    Family and style are part of the match on purpose. Weight 400 exists in
    both families the site ships, and in Libre Franklin's italic too, so
    matching on weight alone silently returns whichever @font-face the CSS
    concatenation happened to put first. That is a coin flip, not a selection.
    """
    css = "".join(
        pathlib.Path(f).read_text(encoding="utf-8")
        for f in glob.glob(str(ROOT / "out/_next/static/**/*.css"), recursive=True)
    )
    want_style = "italic" if italic else "normal"
    for block in re.findall(r"@font-face\{[^}]*\}", css):
        if "Fallback" in block:
            continue
        fam = re.search(r"font-family:\s*'?\"?([^;}'\"]+)", block)
        # A variable face declares a range ("200 800"); a static one a single
        # weight. Either matches when the wanted weight falls inside it.
        w = re.search(r"font-weight:(\d+)(?:\s+(\d+))?", block)
        style = re.search(r"font-style:\s*([^;}]+)", block)
        src = re.search(r"url\(([^)]+\.woff2)\)", block)
        rng = re.search(r"unicode-range:([^;}]*)", block)
        # "U+??" is the basic-latin subset; the others are latin-ext and friends.
        if not (fam and w and src and rng and rng.group(1).startswith("U+??")):
            continue
        lo = int(w.group(1))
        hi = int(w.group(2) or lo)
        if fam.group(1).strip() != family or not lo <= weight <= hi:
            continue
        if (style.group(1).strip() if style else "normal") != want_style:
            continue
        # The url() is relative to the stylesheet ("../media/x.woff2"), so
        # resolve by basename under the export's media directory.
        basename = src.group(1).rsplit("/", 1)[-1]
        found = glob.glob(str(ROOT / "out/_next/static/media" / basename))
        if not found:
            raise SystemExit(f"font {basename} not found in out/_next/static/media")
        slug = f"{family.lower().replace(' ', '-')}-{weight}-{want_style}"
        ttf = pathlib.Path(tempfile.gettempdir()) / f"{slug}.ttf"
        font = TTFont(pathlib.Path(found[0]))
        font.flavor = None  # woff2 -> plain ttf, which Pillow can read
        font.save(ttf)
        return ttf
    raise SystemExit(
        f"no latin @font-face for {family} {weight} {want_style}; run npm run build first"
    )


def wrap(draw, text, font, max_width):
    lines, line = [], []
    for word in text.split():
        trial = " ".join(line + [word])
        if draw.textlength(trial, font=font) <= max_width or not line:
            line.append(word)
        else:
            lines.append(" ".join(line))
            line = [word]
    if line:
        lines.append(" ".join(line))
    return lines


def tracked(d, xy, text, font, fill, tracking):
    """Pillow has no letter-spacing, so tracked labels are set glyph by glyph."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + tracking
    return x


def plumes(d, x, baseline, u, tones):
    """Draw the three-plume mark with its heels on `baseline`, left edge at `x`.

    Each plume is CSS `border-radius: 60% 60% 60% 0` — three rounded corners and
    one square heel. Pillow only does circular corners, so a u/2 radius on the
    three rounded ones is the closest read at icon sizes.
    """
    for ratio, tone in zip(PLUME_RATIOS, tones):
        h = ratio * u
        d.rounded_rectangle(
            [x, baseline - h, x + u, baseline],
            radius=u / 2,
            corners=(True, True, True, False),
            fill=tone,
        )
        x += u * (1 + PLUME_GAP)


def scene_png(name: str, w: int, h: int) -> pathlib.Path:
    """Rasterise out/scenery/<name>.svg at w x h, laid as the site lays it
    (cover, centred), with the Playwright Chromium the test suite
    installs. A browser, because the scene's blurred clouds and gradients are
    SVG that Pillow cannot draw, and the card should be the site's picture."""
    svg = ROOT / "out" / "scenery" / f"{name}.svg"
    if not svg.exists():
        raise SystemExit(f"{svg.relative_to(ROOT)} missing; run npm run build first")
    png = pathlib.Path(tempfile.gettempdir()) / f"scene-{name}-{w}x{h}.png"
    js = f"""
      import {{ chromium }} from {str(ROOT / "node_modules/playwright/index.mjs")!r};
      const b = await chromium.launch();
      const p = await b.newPage({{ viewport: {{ width: {w}, height: {h} }} }});
      // The scene's root <svg> has no size, so it fills the viewport, and its
      // preserveAspectRatio (xMidYMid slice) is the site's cover.
      await p.goto("file://{svg}");
      await p.waitForTimeout(200);
      await p.screenshot({{ path: {str(png)!r} }});
      await b.close();
    """
    subprocess.run(["node", "--input-type=module", "-e", js], check=True, cwd=ROOT)
    return png


def kerned(d, xy, text, font, fill, tracking):
    """A line set glyph by glyph with letter-spacing, keeping the font's own
    kerning: each advance is measured on the pair, not the lone glyph."""
    x, y = xy
    for i, ch in enumerate(text):
        d.text((x, y), ch, font=font, fill=fill)
        nxt = text[i + 1] if i + 1 < len(text) else ""
        pair = d.textlength(ch + nxt, font=font) - (d.textlength(nxt, font=font) if nxt else 0)
        x += pair + tracking
    return x


def make_og(name: str) -> None:
    W, H, PAD = 1200, 630, 64
    img = Image.new("RGBA", (W, H), WHITE + (255,))

    # The fold's sky panel along the foot, inset and rounded as the page sets
    # it, running off the bottom edge the way the product window does.
    band_x, band_top = 28, 432
    band_w, band_h = W - 2 * band_x, H - band_top + 40
    sky = Image.open(scene_png("cloud", band_w, band_h)).convert("RGBA")
    mask = Image.new("L", (band_w, band_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, band_w - 1, band_h - 1], radius=30, fill=255)
    img.paste(sky, (band_x, band_top), mask)
    d = ImageDraw.Draw(img)

    # The wordmark in Libre Franklin 500 (the lockup's own face); the headline
    # in Manrope at the hero's light weight; the pill in Manrope semibold.
    f_mark = ImageFont.truetype(str(face(BRAND_FACE, 500)), 32)
    f_sub = ImageFont.truetype(str(face(BRAND_FACE, 500)), 12)
    # next/font may ship Libre Franklin as one variable file, whose default
    # instance is its thinnest; pin the lockup's 500 when it is.
    for f in (f_mark, f_sub):
        try:
            f.set_variation_by_axes([500])
        except OSError:
            pass
    f_head = ImageFont.truetype(str(face(SANS, 400)), 86)
    f_head.set_variation_by_axes([380])
    f_pill = ImageFont.truetype(str(face(SANS, 400)), 20)
    f_pill.set_variation_by_axes([600])

    # The lockup on white, top left: the two short plumes in ink at two
    # strengths and the tallest Sky, "AI SEO" on the wordmark's baseline.
    u = 10
    mark_w = u * 3 + u * PLUME_GAP * 2
    baseline = PAD + 24
    # ImageDraw writes RGBA straight through rather than blending, so the
    # plumes' two ink strengths (32% and 60%, Plume.tsx) are pre-mixed on white.
    over_white = lambda c, a: tuple(round(255 - a * (255 - v)) for v in c)
    plumes(d, PAD, baseline, u, (over_white(INK, 0.32), over_white(INK, 0.6), SKY))
    word_x = PAD + mark_w + 1.6 * u
    d.text((word_x, baseline), name, font=f_mark, fill=PAGE_INK, anchor="ls")
    sub_x = word_x + d.textlength(name, font=f_mark) + 12
    tracked(d, (sub_x, baseline - 11), "AI SEO", f_sub, over_white(PAGE_INK, 0.72), 4)

    # The headline centred in two lines, tracked in as `.display-light` is.
    heading, accent = hero()
    track = -0.042 * 86
    y = 150
    for text in (heading, accent):
        probe = Image.new("RGBA", (1, 1))
        width = kerned(ImageDraw.Draw(probe), (0, 0), text, f_head, PAGE_INK, track) - track
        kerned(d, ((W - width) / 2, y), text, f_head, PAGE_INK, track)
        y += 94

    # The audit's name in an ink pill with the plume's square heel, the site's
    # primary button, on the sky's cloud.
    label = audit_title()
    # Whole pixels, and a radius a hair under half the height: Pillow rejects
    # a radius of exactly half with float coordinates.
    pw, ph = round(d.textlength(label, font=f_pill)) + 48, 48
    px, py = (W - pw) // 2, band_top + 70
    d.rounded_rectangle(
        [px, py, px + pw, py + ph], radius=ph // 2 - 1, corners=(True, True, True, False), fill=PAGE_INK
    )
    d.text((W / 2, py + ph / 2 + 1), label, font=f_pill, fill=WHITE, anchor="mm")

    out = ROOT / "app" / "opengraph-image.png"
    img.convert("RGB").save(out, "PNG", optimize=True)
    print(f"  {out.relative_to(ROOT)}  {W}x{H}  {out.stat().st_size // 1024}KB")


def make_icon() -> None:
    """The app icon from brand sheet §06: a navy rounded square carrying the
    reversed plume mark — two whites and Sky, heels on a shared baseline."""
    S = 512
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # radius 14/46 of the side, per the sheet's 46px icon.
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=round(S * 14 / 46), fill=INK + (255,))

    # 7/46 plume width and a 10/46 bottom inset, again from the sheet.
    u = S * 7 / 46
    mark_w = u * 3 + u * PLUME_GAP * 2
    plumes(
        d,
        (S - mark_w) / 2,
        S - S * 10 / 46,
        u,
        ((255, 255, 255, 107), (255, 255, 255, 199), SKY + (255,)),
    )

    png = ROOT / "app" / "icon.png"
    img.save(png, "PNG", optimize=True)

    ico = ROOT / "app" / "favicon.ico"
    img.save(ico, "ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print(f"  {png.relative_to(ROOT)}  {S}x{S}  {png.stat().st_size // 1024}KB")
    print(f"  {ico.relative_to(ROOT)}  multi-size  {ico.stat().st_size // 1024}KB")


if __name__ == "__main__":
    name = brand()
    print(f"generating brand assets for {name!r}")
    make_og(name)
    make_icon()
    print("done. Commit the PNGs; Next emits the og:image and icon tags from app/.")
