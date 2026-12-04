import { expect, test, type Page } from "@playwright/test";
import { PAGES } from "./pages";

/**
 * The motion layer since 2026-11-29 (Josh, after withdaydream.com: "see how
 * they do spacing and scroll animations ... and then implement"):
 *
 *   - things fade and rise in as they arrive (2026-12-03, the night-to-dawn
 *     redesign, reversing "nothing fades in" on Josh's word), all CSS, and
 *     copy is at full strength wherever someone reads it, the upper part of
 *     the screen, on every scroll position;
 *   - the home fold pins by its foot and the rest of the page rides up over
 *     it as one opaque sheet (FoldPin.tsx measures the pin);
 *   - rate bars fill once their panel is in view, and are simply full with
 *     reduced motion or with JavaScript off;
 *   - a buying question's answer unrolls as it opens and rolls back up
 *     before it closes (2026-11-30), and does neither with reduced motion;
 *   - the sample report scrolls natively (2026-12-01): its pages move one
 *     for one with the scroll, with nothing held, glided or snapped, while
 *     its margin notes are sticky.
 *
 * The four steps stacked as sticky cards until the sky rework (2026-11-30),
 * which set them as the reference's sticky notes on a dashed path instead
 * (StepNotes.tsx). Notes do not pin, so that test went with the cards.
 *
 * Runs in all three projects: sticky positioning and :has() are exactly what
 * WebKit and iOS Safari handle differently. Rules in globals.css, "Data
 * fills" and "The pinned fold".
 */

const settle = (page: Page) =>
  page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );

/** Clicks the question of FAQ item `index` and records the item, frame by
    frame, for twice the length of its roll (globals.css, "The FAQ
    accordion"). */
const toggleFaq = (page: Page, index: number) =>
  page.evaluate(
    (i) =>
      new Promise<{ h: number; open: boolean }[]>((resolve) => {
        const item = document.querySelectorAll<HTMLDetailsElement>("details.faq-item")[i];
        const frames: { h: number; open: boolean }[] = [];
        const start = performance.now();
        const tick = () => {
          frames.push({ h: item.getBoundingClientRect().height, open: item.open });
          if (performance.now() - start < 900) requestAnimationFrame(tick);
          else resolve(frames);
        };
        item.querySelector("summary")!.click();
        requestAnimationFrame(tick);
      }),
    index,
  );

/* The 2026-11-29 hook hid copy until a script showed it. The fades since
   2026-12-03 are CSS scroll timelines (`.reveal`) and need no script, so a
   script-gated hook stays banned. */
test("no page ships the retired fade-in hooks", async ({ request }) => {
  for (const page of PAGES) {
    const html = await (await request.get(page.path)).text();
    expect(html, `${page.path} still carries data-reveal`).not.toContain("data-reveal");
  }
});

test.describe("with motion allowed", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  // One test per page: five WebKit page loads in one test outran the 30s
  // budget under a full parallel run.
  for (const path of ["/", "/how-it-works/", "/about/", "/pricing/", "/sample-report/"]) {
    test(`${path}: copy is at full strength wherever it is read`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.goto(path);
      // The hero's arrival: its copy rises in over about 1.3s on load.
      await page.waitForTimeout(1800);
      const faint = await page.evaluate(async () => {
        // Effective opacity: an element is only as visible as its ancestors.
        const effective = (el: Element | null) => {
          let o = 1;
          for (let e = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
          return o;
        };
        const frame = () =>
          new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const vh = window.innerHeight;
        const last = document.documentElement.scrollHeight - vh;
        const misses = new Set<string>();
        // Half a screen at a time, top to bottom: anything whose top sits in
        // the upper 40% of the screen is being read, so it must be done
        // arriving. Lower down it may still be fading in.
        for (let y = 0; ; y += Math.round(vh / 2)) {
          window.scrollTo(0, Math.min(y, last));
          await frame();
          for (const el of document.querySelectorAll("main :is(h1, h2, h3, p, li)")) {
            // The console's other stages are hidden on purpose, by design.
            const slot = el.closest(".stage-slot");
            if (slot && getComputedStyle(slot).visibility === "hidden") continue;
            if (!el.textContent?.trim()) continue;
            const r = el.getBoundingClientRect();
            if (r.height === 0 || r.top < 0 || r.top > vh * 0.4) continue;
            if (effective(el) < 0.99) misses.add(el.textContent.trim().slice(0, 50));
          }
          if (y >= last) break;
        }
        return [...misses];
      });
      expect(faint, `${path}: copy still faint in the upper part of the screen`).toEqual([]);
    });
  }

  test("the home fold pins by its foot, and the sheet rides over it", async ({ page }) => {
    await page.goto("/");
    const fold = page.locator(".fold-pin");
    await expect(fold).toHaveAttribute("data-pinned", "");

    const at = await fold.evaluate((el) => ({
      position: getComputedStyle(el).position,
      top: parseFloat(getComputedStyle(el).top),
      height: (el as HTMLElement).offsetHeight,
      screen: document.documentElement.clientHeight,
      // Where the fold starts in the page. Not zero since the sky rework
      // (2026-11-30): the floating header's clearance sits above it, so it
      // reaches its pin that much further down the scroll.
      start: el.getBoundingClientRect().top + window.scrollY,
    }));
    expect(at.position).toBe("sticky");
    // By its foot: it holds once its last line is on screen, never before.
    expect(at.top).toBeCloseTo(Math.min(0, at.screen - at.height), 0);

    // The moment it pins, its foot (the bottom of the sky panel, under the
    // report) is on screen: nothing of the fold is covered unseen.
    const pinsAt = at.start - at.top;
    await page.evaluate((y) => window.scrollTo(0, y), pinsAt);
    await settle(page);
    const foot = await fold.evaluate((el) => el.getBoundingClientRect().bottom);
    expect(foot).toBeLessThanOrEqual(at.screen + 1);

    // Further on, it has not moved, and the sheet covers its lower part.
    await page.evaluate((y) => window.scrollTo(0, y), pinsAt + at.screen * 0.6);
    await settle(page);
    const held = await fold.evaluate((el) => el.getBoundingClientRect().top);
    expect(Math.abs(held - at.top)).toBeLessThanOrEqual(1);
    const covered = await page.evaluate(
      (y) => !!document.elementFromPoint(window.innerWidth / 2, y)?.closest(".fold-sheet"),
      at.screen * 0.8,
    );
    expect(covered).toBe(true);
  });

  test("every section after the fold rides on the opaque sheet", async ({ page }) => {
    await page.goto("/");
    const layout = await page.evaluate(() => ({
      looseSections: document.querySelectorAll("main > section:not(.fold-pin)").length,
      sheetSections: document.querySelectorAll("main > .fold-sheet > section").length,
      sheetFill: getComputedStyle(document.querySelector(".fold-sheet")!).backgroundColor,
    }));
    // A section outside the sheet would let the pinned fold show through.
    expect(layout.looseSections).toBe(0);
    expect(layout.sheetSections).toBeGreaterThan(5);
    expect(layout.sheetFill).toMatch(/^rgb\(/);
  });

  test("rate bars fill once their panel is in view", async ({ page }) => {
    await page.goto("/");
    // The first panel with bars: the run panel above it fills marks, not bars.
    const panel = page.locator("figure[data-fill]:has(.bar-fill)").first();
    const bar = panel.locator(".bar-fill").first();
    const scale = () => bar.evaluate((el) => getComputedStyle(el).scale);
    // Off screen, the bar waits empty.
    expect(await scale()).toBe("0 1");
    await panel.scrollIntoViewIfNeeded();
    await expect(panel).toHaveClass(/\bis-in\b/);
    await expect.poll(scale, { timeout: 6000 }).toMatch(/^1( 1)?$/);
  });

  test("the sample report scrolls natively: its pages move one for one", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name === "mobile-safari", "the notes run in flow on a phone");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/sample-report/");
    const start = await page.evaluate(
      () => document.querySelector("[data-tour]")!.getBoundingClientRect().top + window.scrollY,
    );
    // Every 40px of scroll moves a page 40px, the whole way through: nothing
    // holds, glides or snaps (Josh, 2026-12-01: "Remove scroll snapping").
    const tops: number[] = [];
    for (let i = 0; i < 40; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), start + 1200 + i * 40);
      await settle(page);
      tops.push(await page.evaluate(() => document.querySelectorAll(".rp")[3].getBoundingClientRect().top));
    }
    const steps = tops.slice(1).map((top, i) => tops[i] - top);
    expect(steps.every((step) => Math.abs(step - 40) <= 1)).toBe(true);
  });

  test("a buying question unrolls, and rolls back up before it closes", async ({ page }) => {
    await page.goto("/");
    // The roll-up needs AccordionClose. FoldPin marks the fold in the same
    // hydration pass, so once the fold is pinned the island is listening.
    await expect(page.locator(".fold-pin")).toHaveAttribute("data-pinned", "");
    const item = page.locator("details.faq-item").nth(1);
    await item.scrollIntoViewIfNeeded();
    const height = () => item.evaluate((el) => el.getBoundingClientRect().height);
    const shut = await height();

    const opening = await toggleFaq(page, 1);
    const full = await height();
    expect(full).toBeGreaterThan(shut + 40);
    // Part-open on the way: it unrolled, it did not jump.
    expect(opening.some((f) => f.h > shut + 4 && f.h < full - 4)).toBe(true);

    const closing = await toggleFaq(page, 1);
    await expect.poll(() => item.evaluate((el: HTMLDetailsElement) => el.open)).toBe(false);
    expect(Math.abs((await height()) - shut)).toBeLessThan(1);
    // Part-shut while still open: it rolled up before it closed. WebKit
    // hides a closed answer at once, so these are the frames the island buys.
    expect(closing.some((f) => f.open && f.h > shut + 4 && f.h < full - 4)).toBe(true);
  });
});

test.describe("with reduced motion (the suite's default)", () => {
  test("nothing pins or fades in, and the bars are full", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const state = await page.evaluate(() => ({
      fold: getComputedStyle(document.querySelector(".fold-pin")!).position,
      pinned: document.querySelector(".fold-pin")!.hasAttribute("data-pinned"),
      bars: [...document.querySelectorAll(".bar-fill")].map((el) => getComputedStyle(el).scale),
      faded: [...document.querySelectorAll(".reveal")].filter((el) => getComputedStyle(el).opacity !== "1").length,
    }));
    expect(state.fold).not.toBe("sticky");
    expect(state.pinned).toBe(false);
    // Nothing arrives: every block that would fade in is simply there.
    expect(state.faded).toBe(0);
    expect(state.bars.length).toBeGreaterThan(0);
    // Full either way: no empty state ("none"), or filled at once ("1").
    expect(state.bars.every((s) => /^(none|1( 1)?)$/.test(s))).toBe(true);
  });

  test("a buying question opens and closes at once", async ({ page }) => {
    await page.goto("/");
    // Under reduced motion BarFill fills every panel the moment it mounts, in
    // the same hydration pass as AccordionClose: the island is listening.
    await expect(page.locator("figure[data-fill]").first()).toHaveClass(/\bis-in\b/);
    const flip = () =>
      page.locator("details.faq-item").nth(1).evaluate((el: HTMLDetailsElement) => {
        el.querySelector("summary")!.click();
        return el.open;
      });
    expect(await flip()).toBe(true);
    // The island stands aside: the click closes it on the spot.
    expect(await flip()).toBe(false);
  });
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false, contextOptions: { reducedMotion: "no-preference" } });

  test("the fold does not pin, and every bar is full", async ({ page }) => {
    await page.goto("/");
    const state = await page.evaluate(() => ({
      fold: getComputedStyle(document.querySelector(".fold-pin")!).position,
      bars: [...document.querySelectorAll(".bar-fill")].map((el) => getComputedStyle(el).scale),
    }));
    // The pin needs FoldPin's measurement, so no script means no pin.
    expect(state.fold).not.toBe("sticky");
    // Bars are data: without the script's empty state they are drawn full.
    expect(state.bars.every((s) => s === "none")).toBe(true);
  });

  test("the sample report reads whole, its notes held by CSS alone", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/sample-report/");
    const state = await page.evaluate(() => ({
      note: getComputedStyle(document.querySelector(".tour-note-a")!).position,
      pages: document.querySelectorAll(".rp").length,
      notes: document.querySelectorAll(".tour-note").length,
    }));
    // Sticky is CSS, so the notes hold beside their pages with no script.
    expect(state.note).toBe("sticky");
    expect(state.pages).toBeGreaterThan(10);
    expect(state.notes).toBeGreaterThan(state.pages);
  });
});

/* The sample report's margin notes (2026-12-01). Sticky is layout, not
   motion, so these run on the suite's default, reduced motion: the report
   is the same for everyone. From 1280px each note holds beside its page
   while the page scrolls past. The viewer's toolbar went the same day
   (Josh: "remove the persistent pdf name bar at the top"). */
test.describe("the sample report's margin notes", () => {
  test.skip(({ isMobile }) => isMobile, "a phone reads the notes and pages in turn");

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/sample-report/");
  });

  const docTop = (page: Page, selector: string, index = 0) =>
    page.evaluate(
      ([s, i]) =>
        document.querySelectorAll(s as string)[i as number].getBoundingClientRect().top + window.scrollY,
      [selector, index],
    );

  test("a note holds beside its page while the page scrolls past", async ({ page }) => {
    const stepTop = await docTop(page, ".tour-step", 4);
    const where = async (y: number) => {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await settle(page);
      return page.evaluate(() => {
        const step = document.querySelectorAll(".tour-step")[4];
        const note = step.querySelector(".tour-note-a")!;
        return {
          note: note.getBoundingClientRect().top,
          stick: parseFloat(getComputedStyle(note).top),
          stepBottom: step.getBoundingClientRect().bottom,
          noteBottom: note.getBoundingClientRect().bottom,
        };
      });
    };
    // Read off the layout, so the check follows the sheet's size: the note
    // holds from when it reaches its line until the page's foot meets its foot.
    const geo = await page.evaluate(() => {
      const step = document.querySelectorAll(".tour-step")[4];
      const note = step.querySelector(".tour-note-a")!;
      return {
        stepH: step.getBoundingClientRect().height,
        noteH: note.getBoundingClientRect().height,
        stick: parseFloat(getComputedStyle(note).top),
        offset: note.getBoundingClientRect().top - step.getBoundingClientRect().top,
      };
    });
    const last = geo.stepH - geo.stick - geo.noteH;
    // A real hold: more than half the page passes its note.
    expect(last - (geo.offset - geo.stick)).toBeGreaterThan(geo.stepH / 2);
    // Its page a quarter of the way past, then nearly to its foot: the note stays put.
    const a = await where(stepTop + geo.stepH / 4);
    const b = await where(stepTop + last - 8);
    expect(Math.abs(a.note - a.stick)).toBeLessThanOrEqual(1);
    expect(Math.abs(b.note - b.stick)).toBeLessThanOrEqual(1);
    // Past its page, the end of the page carries it off: never beyond it.
    const c = await where(stepTop + 2000);
    expect(c.noteBottom).toBeLessThanOrEqual(c.stepBottom + 1);
  });
});

test("a phone reads the sample report's notes and pages in turn", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/sample-report/");
  const layout = await page.evaluate(() => {
    const step = document.querySelectorAll(".tour-step")[2];
    const rect = (s: string) => step.querySelector(s)!.getBoundingClientRect();
    return {
      sticky: getComputedStyle(step.querySelector(".tour-note-a")!).position,
      a: rect(".tour-note-a"),
      page: rect(".rp"),
      b: rect(".tour-note-b"),
    };
  });
  expect(layout.sticky).not.toBe("sticky");
  // Note, page, note, down the screen.
  expect(layout.a.bottom).toBeLessThanOrEqual(layout.page.top);
  expect(layout.b.top).toBeGreaterThanOrEqual(layout.page.bottom);
});
