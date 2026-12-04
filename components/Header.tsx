import Link from "next/link";
import { AUDIT_CTA, AUDIT_HREF, BRAND, CALL_CTA, CALL_HREF, NAV_LINKS } from "@/lib/site";
import ActionLink from "./ActionLink";
import MobileNav from "./MobileNav";
import NavHighlighter from "./NavHighlighter";
import { Lockup } from "./Plume";

/**
 * The header: one bar across the window (the night theme, 2026-12-03, Josh:
 * "the top bar feels disconnected and weird"). The lockup on the left, the
 * nav dead centre and the actions on the right, "Book a call" as text beside
 * the one filled button, all on the content's own edges. The bar is the
 * night the page is: clear over the top of the page and solid once it has
 * scrolled (globals.css, "Header"). It replaced the reference's three
 * floating white pills (the sky rework, 2026-11-30), which read as stickers
 * on the night.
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
        <Link href="/" aria-label={`${BRAND}, home`} className="flex h-full shrink-0 items-center">
          <Lockup u={6.5} size={20} tone="dark" subline="AI SEO" />
        </Link>

        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
        >
          {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-nav-link
              className="nav-link whitespace-nowrap px-4 py-2 text-[14.5px] font-medium tracking-[-0.01em] wide:px-5 wide:text-[15.5px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ActionLink
            href={CALL_HREF}
            className="nav-cta-text whitespace-nowrap px-3 py-2 text-[14.5px] font-medium tracking-[-0.01em] wide:text-[15.5px]"
          >
            {CALL_CTA}
          </ActionLink>
          <ActionLink
            href={AUDIT_HREF}
            className="btn btn-white whitespace-nowrap px-5 py-[10px] text-[14.5px] wide:text-[15.5px]"
          >
            {AUDIT_CTA}
          </ActionLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ActionLink
            href={AUDIT_HREF}
            className="btn btn-white h-[42px] whitespace-nowrap px-4 text-[13.5px]"
          >
            {AUDIT_CTA}
          </ActionLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
