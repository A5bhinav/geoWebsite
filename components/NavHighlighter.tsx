"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Presentation-only island: marks the current page's nav link (`.nav-on` in
 * globals.css, a faint fill on the bar). The links themselves stay in the
 * server-rendered Header — without JS every link still exists and works; only
 * the mark is progressive.
 *
 * Scoped to [data-nav-link] so it never matches anything else that lives in
 * the bar and would otherwise pick up the mark.
 */
export default function NavHighlighter() {
  const pathname = usePathname();

  useEffect(() => {
    const links = document.querySelectorAll<HTMLAnchorElement>(
      "nav[aria-label='Main'] a[data-nav-link]",
    );
    links.forEach((link) => {
      const href = link.getAttribute("href") ?? "";
      const on = href !== "/" && pathname.startsWith(href.replace(/\/$/, ""));
      link.classList.toggle("nav-on", on);
    });
  }, [pathname]);

  return null;
}
