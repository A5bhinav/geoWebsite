import { expect, test, type Page } from "@playwright/test";
import { PAGES } from "./pages";

/**
 * The motion layer since 2026-11-29 (Josh, after withdaydream.com: "see how
 * they do spacing and scroll animations ... and then implement"):
 *
 *   - nothing fades in: copy is at full strength the moment it is on screen;
 *   - the home fold pins by its foot and the rest of the page rides up over
 *     it as one opaque sheet (FoldPin.tsx measures the pin);
 *   - rate bars fill once their panel is in view, and are simply full with
 *     reduced motion or with JavaScript off.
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
    test(`${path}: copy is at full strength before anything scrolls`, async ({ page }) => {
      await page.goto(path);
      await settle(page);
      const faint = await page.evaluate(() => {
        // Effective opacity: an element is only as visible as its ancestors.
        const effective = (el: Element | null) => {
          let o = 1;
          for (let e = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
          return o;
        };
        return [...document.querySelectorAll("main :is(h1, h2, h3, p, li)")]
          .filter((el) => {
            // The console's other stages are hidden on purpose, by design.
            const slot = el.closest(".stage-slot");
            return !(slot && getComputedStyle(slot).visibility === "hidden");
          })
          .filter((el) => el.textContent?.trim() && effective(el) < 0.99)
          .map((el) => el.textContent!.trim().slice(0, 50));
      });
      expect(faint, `${path}: copy below full strength on load`).toEqual([]);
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
      // (2026-11-30): the frame and the floating header's clearance sit above
      // it, so it reaches its pin that much further down the scroll.
      start: el.getBoundingClientRect().top + window.scrollY,
    }));
    expect(at.position).toBe("sticky");
    // By its foot: it holds once its last line is on screen, never before.
    expect(at.top).toBeCloseTo(Math.min(0, at.screen - at.height), 0);

    // The moment it pins, its foot (the bottom of the sky panel, under the
    // product window) is on screen: nothing of the fold is covered unseen.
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
    const panel = page.locator("figure[data-fill]").first();
    const bar = panel.locator(".bar-fill").first();
    const scale = () => bar.evaluate((el) => getComputedStyle(el).scale);
    // Off screen, the bar waits empty.
    expect(await scale()).toBe("0 1");
    await panel.scrollIntoViewIfNeeded();
    await expect(panel).toHaveClass(/\bis-in\b/);
    await expect.poll(scale, { timeout: 6000 }).toMatch(/^1( 1)?$/);
  });
});

test.describe("with reduced motion (the suite's default)", () => {
  test("nothing pins, and the bars are full", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const state = await page.evaluate(() => ({
      fold: getComputedStyle(document.querySelector(".fold-pin")!).position,
      pinned: document.querySelector(".fold-pin")!.hasAttribute("data-pinned"),
      bars: [...document.querySelectorAll(".bar-fill")].map((el) => getComputedStyle(el).scale),
    }));
    expect(state.fold).not.toBe("sticky");
    expect(state.pinned).toBe(false);
    expect(state.bars.length).toBeGreaterThan(0);
    // Full either way: no empty state ("none"), or filled at once ("1").
    expect(state.bars.every((s) => /^(none|1( 1)?)$/.test(s))).toBe(true);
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
});
