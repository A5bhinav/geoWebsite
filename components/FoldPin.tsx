"use client";

import { useEffect } from "react";

/**
 * Presentation-only island: pins the home fold so the rest of the page rides
 * up over it (globals.css, "Pin and stack"). Like BarFill, it renders nothing
 * and owns no copy; it measures the fold and sets two things on it.
 *
 * Why a measurement and not CSS alone. The fold must pin by its FOOT: it may
 * stop moving only once its last line (the engine strip) is on screen, or the
 * sheet would cover that line before anyone saw it. That takes
 * `top: (screen height - fold height)`, and CSS cannot read the fold's height.
 * Its min-height is max(720px, 100svh), but its copy runs past that on small
 * phones (822px at 360x640) and short laptops (750px at 1280x720), so a top
 * computed from the floor would bury the strip. withdaydream.com, where the
 * move comes from, sets its own pin offset from script the same way.
 *
 * The screen height is the ICB's (`clientHeight`), which on iOS stays put while
 * the toolbars slide away, so the fold never jumps mid-scroll.
 *
 * No JavaScript, no pin: the page is then the same layout in normal flow. The
 * same goes for reduced motion, which this checks and the CSS checks again.
 */
export default function FoldPin() {
  useEffect(() => {
    const fold = document.querySelector<HTMLElement>(".fold-pin");
    if (!fold) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    const update = () => {
      if (!motion.matches) {
        delete fold.dataset.pinned;
        return;
      }
      const top = Math.min(0, document.documentElement.clientHeight - fold.offsetHeight);
      fold.style.setProperty("--fold-top", `${top}px`);
      fold.dataset.pinned = "";
    };

    update();
    const resize = new ResizeObserver(update);
    resize.observe(fold);
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return null;
}
