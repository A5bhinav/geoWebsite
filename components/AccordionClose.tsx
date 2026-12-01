"use client";

import { useEffect } from "react";

/** `--faq-dur` on the item (globals.css), in ms, whichever unit it is set in. */
function duration(item: HTMLElement) {
  const value = getComputedStyle(item).getPropertyValue("--faq-dur").trim();
  const n = parseFloat(value);
  if (!Number.isFinite(n)) return 440;
  return value.endsWith("ms") ? n : n * 1000;
}

/**
 * Rolls a FAQ answer back up before its <details> closes (Josh, 2026-11-30:
 * "a smooth closing dropdown animation ... currently it all feels very
 * violent"). Behavior only, like StageAutoplay and BarFill: it renders
 * nothing and owns no copy. FaqSection stays a server component, and its
 * items open and close with JavaScript off.
 *
 * Opening needs no script: globals.css ("The FAQ accordion") unrolls the
 * answer as the browser opens the item. Closing does. The moment `open` goes,
 * WebKit hides the answer, which leaves nothing on screen to roll up. So a
 * click on an open item's question is held: `data-closing` runs the row back
 * to 0fr while the item is still open, and `open` goes once the row has shut.
 * A second click while it rolls up opens it back out from where it is.
 * Enter and Space on a summary arrive as clicks, so the keyboard takes the
 * same path.
 *
 * It stands aside for reduced motion, when the CSS animates nothing, and in a
 * browser without `::details-content`, where there is no row to animate and
 * holding the click would only delay the close.
 */
export default function AccordionClose() {
  useEffect(() => {
    if (!CSS.supports("selector(::details-content)")) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Each item rolling up now, with the way to stop its roll.
    const rolling = new Map<HTMLDetailsElement, () => void>();

    const rollUp = (item: HTMLDetailsElement) => {
      let timer = 0;
      const finish = (close: boolean) => {
        window.clearTimeout(timer);
        rolling.delete(item);
        if (close) item.open = false;
        delete item.dataset.closing;
      };
      // The roll ends on the clock. Neither Chromium nor WebKit sends
      // transition events from `::details-content` (checked 2026-11-30), so
      // the clock is `--faq-dur`, the same variable the CSS animates with,
      // plus a frame. A roll that reverses part-way runs shorter, never
      // longer, so the clock is never early.
      timer = window.setTimeout(() => finish(true), duration(item) + 50);
      rolling.set(item, () => finish(false));
      item.dataset.closing = "";
    };

    const onClick = (event: MouseEvent) => {
      // Another accordion's island has already taken this click.
      if (event.defaultPrevented || reduce.matches) return;
      const summary = event.target instanceof Element ? event.target.closest("summary") : null;
      const item = summary?.parentElement;
      if (!(item instanceof HTMLDetailsElement) || !item.classList.contains("faq-item")) return;
      // Opening is the browser's and the CSS's.
      if (!item.open) return;

      event.preventDefault();
      const stop = rolling.get(item);
      if (stop) stop();
      else rollUp(item);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      rolling.forEach((stop) => stop());
    };
  }, []);

  return null;
}
