"use client";

import { useState } from "react";
import Link from "next/link";
import { CALL_CTA, CALL_HREF, NAV_LINKS } from "@/lib/site";
import ActionLink from "./ActionLink";

/**
 * Interactivity island: the mobile nav toggle. The nav LINKS also exist in the
 * footer's server-rendered page list, so no content depends on this component.
 *
 * The button is a round white pill like the rest of the header (`.nav-cta`),
 * and the menu drops as a white card under the pills (`.nav-panel`), on every
 * page alike (globals.css, "Header").
 */
export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="nav-cta flex h-[44px] w-[44px] items-center justify-center rounded-full"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          ) : (
            <path d="M3 6.5h14M3 13.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <nav aria-label="Mobile" className="nav-panel absolute inset-x-0 top-[60px] px-5 py-2">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-[15.5px] font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {/* The header's second action, which has no room beside the menu
                button below 1024px (Header.tsx). */}
            <li>
              <ActionLink
                href={CALL_HREF}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-[15.5px] font-semibold"
              >
                {CALL_CTA}
              </ActionLink>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
