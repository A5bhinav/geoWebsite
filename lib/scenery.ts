/**
 * THE SKIES: the generated backgrounds of the sky panels (the sky rework,
 * 2026-11-30), where the reference Josh supplied sets its product screenshot
 * on a pale blue sky with one cumulus cloud.
 *
 * Until that day this file drew four landscapes (dusk, lake, canyon, morning)
 * for the Giga rework; they left with it, because a picture of a place that
 * is not ours was one of the generated stand-ins the 2026-11-30 audit named
 * (one was captioned "Berkeley, CA" and was not Berkeley). A sky depicts
 * nothing and claims nothing: it is the colour the brand is named for in its
 * mark (Sky) and a place for the product to sit. The ridge generator is in
 * git at the commit before the sky rework if a landscape ever returns.
 *
 * Each sky is a vertical gradient, a few faint stratus streaks, and one
 * cumulus built from overlapping puffs over a flat base, lit from above. A
 * seeded generator draws it, so every build draws the same picture and a sky
 * is reviewed like any other asset, in the screenshots.
 *
 * Served as static .svg files by app/scenery/[name]/route.ts, never inlined:
 * an inline SVG would also be serialised into the page's RSC payload, so every
 * path would ship twice. As a file it ships once and caches across pages.
 *
 * Decorative only. A sky carries no words and no data, and nothing on the page
 * depends on it loading: every panel has the same gradient as its CSS
 * background colour underneath.
 *
 * Since the night theme (2026-12-03) the site's skies are night skies: the
 * dawn over the home's fold, the dusk behind the product panels and the
 * starred night of the close. The light `cloud` sky stays only because
 * scripts/make-brand-assets.py still lays the social card on it; it goes
 * when the card is redrawn for the night.
 */

type Stop = readonly [offset: number, color: string];

type Streaks = { count: number; opacity: number; top: number; bottom: number; color?: string };

type Scene = {
  seed: number;
  sky: readonly Stop[];
  /** Faint horizontal streaks, high and thin; white unless a colour is given.
      A list draws several layers, as a dawn sky lights its low cloud warm. */
  streaks?: Streaks | readonly Streaks[];
  /** The one cloud: centre x and base y as fractions of the canvas. */
  cumulus?: { x: number; y: number; w: number; h: number; puffs: number };
  /** Pinpoint stars across a band of the sky, as fractions of its height. */
  stars?: { count: number; top: number; bottom: number; opacity: number };
  /** The light of a sun below the horizon: a soft ellipse of colour. */
  glow?: { x: number; y: number; rx: number; ry: number; color: string; opacity: number };
};

const W = 1600;
const H = 1000;

/* ---- The skies ----------------------------------------------------------
   The night skies (dawn, dusk, night, 2026-12-03) carry white text, and
   each says where its copy may sit; dusk carries none, only a product
   panel. The one light sky left (cloud) carries ink: its darkest stop, at
   the top, is #9cc9ee, where ink measures 10:1. */

export const SCENES = {
  /** The light sky of the sky rework's close (2026-11-30). Kept only for
      the social card (scripts/make-brand-assets.py) until it is redrawn
      for the night; no page shows it. */
  cloud: {
    seed: 11,
    sky: [
      [0, "#9cc9ee"],
      [0.45, "#bfdef6"],
      [0.8, "#dcedfa"],
      [1, "#e9f3fc"],
    ],
    streaks: { count: 9, opacity: 0.32, top: 0.1, bottom: 0.46 },
    cumulus: { x: 0.5, y: 0.6, w: 0.36, h: 0.2, puffs: 9 },
  },

  /** The home hero (2026-12-03, after mercury.com): night at the top, where
      the headline sits in white, then twilight, and the dawn on the horizon
      behind the report's pages, the first light, warm at its centre. Under
      the horizon the sky sinks back into the night's own blue, so the
      night's ground rises out of it as the page scrolls (the night theme,
      the same evening: until then it paled to the morning's frost, and the
      page under it was frost and white). Stars in the night, warm-lit
      stratus at the horizon. The copy never reaches past 63% of the fold's
      height (the proof line on a 390px phone), and down to that stop,
      #253c70, 75% white holds above 6:1. */
  dawn: {
    seed: 7,
    sky: [
      [0, "#07101e"],
      [0.3, "#0b1830"],
      [0.5, "#142650"],
      [0.63, "#253c70"],
      [0.72, "#4a5590"],
      [0.79, "#9a83a8"],
      [0.84, "#d79e98"],
      [0.88, "#c58d92"],
      [0.94, "#3e3c68"],
      [1, "#141f3a"],
    ],
    stars: { count: 150, top: 0, bottom: 0.48, opacity: 0.75 },
    streaks: [
      { count: 7, opacity: 0.07, top: 0.14, bottom: 0.42 },
      { count: 9, opacity: 0.26, top: 0.68, bottom: 0.84, color: "#f2c3aa" },
    ],
    glow: { x: 0.5, y: 0.85, rx: 0.4, ry: 0.11, color: "#ffcfa8", opacity: 0.5 },
  },

  /** The close (2026-12-03): the night again, deep and starred, running on
      into the navy footer, where the dawn's glow rises behind the wordmark.
      Its top is the page's own ground, so the close has no edge: the stars
      come out over it. */
  night: {
    seed: 19,
    sky: [
      [0, "#0b1628"],
      [0.55, "#0b1730"],
      [1, "#08111f"],
    ],
    stars: { count: 120, top: 0, bottom: 1, opacity: 0.55 },
    streaks: { count: 6, opacity: 0.05, top: 0.1, bottom: 0.7 },
  },

  /** The product panels (the showcase cards, the /how-it-works console;
      the night theme, 2026-12-03): the night with the dawn low in it, a
      faint warm light under the artifact. Few stars, so the panel's object
      stays the thing to look at. Its colours are the `.sky-panel` gradient
      in globals.css, so the panel is right before the file arrives. */
  dusk: {
    seed: 23,
    sky: [
      [0, "#0a1426"],
      [0.55, "#12234a"],
      [0.85, "#2a3768"],
      [1, "#3e3f6e"],
    ],
    stars: { count: 60, top: 0, bottom: 0.55, opacity: 0.5 },
    streaks: { count: 8, opacity: 0.12, top: 0.62, bottom: 0.92, color: "#f2c3aa" },
    glow: { x: 0.5, y: 1, rx: 0.55, ry: 0.28, color: "#e8a98e", opacity: 0.32 },
  },
} as const satisfies Record<string, Scene>;

export type SceneName = keyof typeof SCENES;
export const SCENE_NAMES = Object.keys(SCENES) as SceneName[];

/** The URL a scene is served at (app/scenery/[name]/route.ts). */
export const sceneUrl = (name: SceneName) => `/scenery/${name}.svg`;

/* ---- Drawing ------------------------------------------------------------ */

/** mulberry32: small, fast, and the same sequence for the same seed on every build. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A cumulus: big puffs along a bell, so it rises in the middle, then smaller
 * puffs on its crown for texture, all clipped flat at the base the way a
 * fair-weather cloud sits on its condensation level. Lit from above: white at
 * the crown to a cool shade at the base, with a soft shadow under it.
 */
function cumulus(rand: () => number, c: NonNullable<Scene["cumulus"]>) {
  const cx = c.x * W;
  const base = c.y * H;
  const width = c.w * W;
  const height = c.h * H;
  const circles: string[] = [];

  for (let i = 0; i < c.puffs; i++) {
    const t = (i + 0.5) / c.puffs;
    const bell = Math.sin(Math.PI * t);
    const x = cx - width / 2 + t * width + (rand() - 0.5) * width * 0.04;
    const r = height * (0.3 + 0.62 * bell) * (0.85 + rand() * 0.3);
    const y = base - r * (0.5 + 0.3 * bell);
    circles.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`);
  }
  for (let j = 0; j < c.puffs + 3; j++) {
    const t = 0.16 + rand() * 0.68;
    const bell = Math.sin(Math.PI * t);
    const x = cx - width / 2 + t * width;
    const r = height * (0.16 + 0.26 * rand()) * (0.6 + 0.6 * bell);
    const y = base - height * (0.45 + 0.55 * bell) + r * 0.5;
    circles.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`);
  }

  const top = base - height * 1.25;
  return {
    defs:
      `<linearGradient id="lit" gradientUnits="userSpaceOnUse" x1="0" y1="${r1(top)}" x2="0" y2="${r1(base)}">` +
      `<stop offset="0" stop-color="#ffffff"/><stop offset="0.62" stop-color="#f7fbfe"/><stop offset="1" stop-color="#d7e8f6"/></linearGradient>` +
      `<clipPath id="base"><rect x="0" y="0" width="${W}" height="${r1(base)}"/></clipPath>` +
      `<filter id="puff" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="3.2"/></filter>` +
      `<filter id="under" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="22"/></filter>`,
    body:
      `<ellipse cx="${r1(cx)}" cy="${r1(base + height * 0.08)}" rx="${r1(width * 0.46)}" ry="${r1(height * 0.12)}" fill="#a9c7e3" fill-opacity="0.35" filter="url(#under)"/>` +
      `<g clip-path="url(#base)" filter="url(#puff)" fill="url(#lit)">${circles.join("")}</g>`,
  };
}

/** The SVG document for one scene. */
export function drawScene(name: SceneName): string {
  const scene: Scene = SCENES[name];
  const rand = rng(scene.seed);
  const defs: string[] = [];
  const body: string[] = [];

  const stops = scene.sky.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
  defs.push(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>`);
  body.push(`<rect width="${W}" height="${H}" fill="url(#sky)"/>`);

  if (scene.glow) {
    const g = scene.glow;
    defs.push(
      `<radialGradient id="glow"><stop offset="0" stop-color="${g.color}" stop-opacity="${g.opacity}"/>` +
        `<stop offset="1" stop-color="${g.color}" stop-opacity="0"/></radialGradient>`,
    );
    body.push(`<ellipse cx="${r1(g.x * W)}" cy="${r1(g.y * H)}" rx="${r1(g.rx * W)}" ry="${r1(g.ry * H)}" fill="url(#glow)"/>`);
  }

  if (scene.stars) {
    const st = scene.stars;
    const dots: string[] = [];
    for (let i = 0; i < st.count; i++) {
      const cx = rand() * W;
      // Thinning towards the bottom of the band, where the sky lightens.
      const depth = rand() ** 1.6;
      const cy = (st.top + depth * (st.bottom - st.top)) * H;
      const r = 0.5 + rand() * rand() * 1.4;
      const op = st.opacity * (0.25 + rand() * 0.75) * (1 - depth * 0.6);
      dots.push(`<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="#ffffff" fill-opacity="${op.toFixed(3)}"/>`);
    }
    body.push(`<g>${dots.join("")}</g>`);
  }

  if (scene.streaks) {
    const layers: readonly Streaks[] = Array.isArray(scene.streaks) ? scene.streaks : [scene.streaks as Streaks];
    defs.push(`<filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="18"/></filter>`);
    for (const s of layers) {
      const puffs: string[] = [];
      for (let i = 0; i < s.count; i++) {
        const cx = rand() * W;
        const cy = (s.top + rand() * (s.bottom - s.top)) * H;
        const rx = 140 + rand() * 280;
        const ry = 8 + rand() * 22;
        const op = s.opacity * (0.5 + rand() * 0.8);
        puffs.push(`<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${s.color ?? "#ffffff"}" fill-opacity="${op.toFixed(3)}"/>`);
      }
      body.push(`<g filter="url(#soft)">${puffs.join("")}</g>`);
    }
  }

  if (scene.cumulus) {
    const cloud = cumulus(rand, scene.cumulus);
    defs.push(cloud.defs);
    body.push(cloud.body);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs.join("")}</defs>${body.join("")}</svg>`;
}
