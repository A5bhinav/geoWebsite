import Link from "next/link";
import { AUDIT_CTA, AUDIT_HREF, BRAND, CALL_CTA, CALL_HREF, NAV_LINKS } from "@/lib/site";
import ActionLink from "./ActionLink";
import MobileNav from "./MobileNav";
import NavHighlighter from "./NavHighlighter";
import { Lockup } from "./Plume";

/**
 * The header, after the reference's floating nav (the sky rework,
 * 2026-11-30): nothing spans the window. Three white pills ride over the page
 * on the content's own edges: the lockup on the left, the nav centred, and
 * the actions on the right, "Book a call" as text beside the one filled
 * button. The reference sets its logo and nav as one centred group and carries
 * no action; ours keeps the "AI SEO" lockup (Josh, 2026-08-02) and the sale in
 * the bar (conversion redesign, 2026-11-29), so the three spread to the edges
 * with the nav still dead centre.
 *
 * One dress on every page: each pill is white with a soft shadow, so it reads
 * over white, over the sky panels and over navy without the page having to
 * say what is under it. So this stays a server component with nothing to
 * decide at runtime.
 *
 * Below 1024px the nav is the MobileNav dropdown beside the button, which is
 * the wanted behaviour there, not a fallback (Josh, 2026-08-02).
 */
export default function Header() {
  return (
    <header className="site-header">
      <NavHighlighter />
      <div className="relative flex h-[52px] items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={`${BRAND}, home`}
          className="hdr-pill flex h-full shrink-0 items-center px-5"
        >
          <Lockup u={6.5} size={20} tone="light" subline="AI SEO" />
        </Link>

        <nav
          aria-label="Main"
          className="hdr-pill absolute left-1/2 hidden h-full -translate-x-1/2 items-center gap-0.5 px-1.5 lg:flex"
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

        <div className="hdr-pill hidden h-full items-center gap-1 pl-4 pr-1.5 lg:flex">
          <ActionLink
            href={CALL_HREF}
            className="nav-cta-text whitespace-nowrap px-3 py-2 text-[14.5px] font-medium tracking-[-0.01em] wide:text-[15.5px]"
          >
            {CALL_CTA}
          </ActionLink>
          <ActionLink
            href={AUDIT_HREF}
            className="btn btn-ink whitespace-nowrap px-5 py-[9px] text-[14.5px] wide:text-[15.5px]"
          >
            {AUDIT_CTA}
          </ActionLink>
        </div>

        <div className="flex h-full items-center gap-2 lg:hidden">
          <ActionLink
            href={AUDIT_HREF}
            className="btn btn-ink hdr-pill h-[44px] whitespace-nowrap px-4 text-[13.5px]"
          >
            {AUDIT_CTA}
          </ActionLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
