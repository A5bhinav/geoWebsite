"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Presentation-only island: fills the rate bars in a `[data-fill]` panel once
 * the panel scrolls into view. Like NavHighlighter, it renders nothing and
 * owns no copy. The panels stay server components, and this only puts `.is-in`
 * on them; globals.css ("Data fills") does the rest.
 *
 * It was ScrollReveal until 2026-11-29, when Josh matched withdaydream.com and
 * copy stopped fading in. The bars are what is left of the reveal: data that
 * lands as it arrives.
 *
 * The empty state lives behind `html.js-reveal`, which the inline script in
 * app/layout.tsx adds before first paint. With JavaScript off (how AI crawlers
 * read the site) that class never lands and every bar is full.
 *
 * One-shot: each panel is unobserved once it has filled, so scrolling back up
 * never empties a bar again.
 */
export default function BarFill() {
  const pathname = usePathname();

  useEffect(() => {
    // The inline script armed a failsafe that strips `js-reveal` if this island
    // never mounts (JS error, hydration failure). We're here, so disarm it.
    const w = window as Window & { __revealFailsafe?: ReturnType<typeof setTimeout> };
    clearTimeout(w.__revealFailsafe);

    const panels = document.querySelectorAll<HTMLElement>("[data-fill]");
    if (panels.length === 0) return;

    const fill = (el: Element) => el.classList.add("is-in");

    // Reduced motion and no-IntersectionObserver both mean: just fill them.
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      panels.forEach(fill);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          fill(entry.target);
          observer.unobserve(entry.target);
        }
      },
      // Wait until the panel is a little way up from the bottom edge, so the
      // bars fill where someone is reading rather than the instant one pixel
      // of the panel clears the fold.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    panels.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
