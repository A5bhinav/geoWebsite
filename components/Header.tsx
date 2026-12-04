import Link from "next/link";
import { AUDIT_CTA, AUDIT_HREF, BRAND, CALL_CTA, CALL_HREF, NAV_LINKS } from "@/lib/site";
import ActionLink from "./ActionLink";
import MobileNav from "./MobileNav";
import NavHighlighter from "./NavHighlighter";
import { Lockup } from "./Plume";

/**
 * The header, after Attio and Profound (2026-12-03, Josh: "I really like
 * Attio and profound"): one solid bar with a hairline under it, the lockup
 * on the column's left edge with the nav right beside it, and the two
 * actions on the right, "Book a call" outlined beside the one filled "Get
 * your audit", the way Attio sets "Sign in" beside "Start for free". Both
 * references set their nav beside the logo; ours sat dead centre until
 * then. It replaced the reference's three floating white pills (the sky
 * rework, 2026-11-30), which read as stickers on the night.
 *
 * One dress on every page, so this stays a server component with nothing to
 * decide at runtime. The "AI SEO" lockup is Josh's (2026-08-02) and the sale
 * rides in the bar (conversion redesign, 2026-11-29).
 *
 * Below 1024px the nav is the MobileNav dropdown beside the button, which is
 * the wanted behaviour there, not a fallback (Josh, 2026-08-02).
 */
export default function Header() {
  return (
    <header className="site-header">
      <NavHighlighter />
      <div className="relative flex h-full items-center justify-between gap-3">
        <div className="flex h-full items-center gap-8">
          <Link href="/" aria-label={`${BRAND}, home`} className="flex h-full shrink-0 items-center">
            <Lockup u={6} size={19} tone="dark" subline="AI SEO" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-nav-link
                className="nav-link whitespace-nowrap px-3 py-[7px] text-[14px] font-medium tracking-[-0.01em]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ActionLink
            href={CALL_HREF}
            className="btn btn-outline whitespace-nowrap px-4 py-[7px] text-[14px]"
          >
            {CALL_CTA}
          </ActionLink>
          <ActionLink
            href={AUDIT_HREF}
            className="btn btn-white whitespace-nowrap px-4 py-[7px] text-[14px]"
          >
            {AUDIT_CTA}
          </ActionLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ActionLink
            href={AUDIT_HREF}
            className="btn btn-white h-[38px] whitespace-nowrap px-4 text-[13.5px]"
          >
            {AUDIT_CTA}
          </ActionLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
