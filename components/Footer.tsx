import Link from "next/link";
import { SECTION_X } from "@/lib/layout";
import { ALL_PAGES, BRAND, EMAIL, NAP } from "@/lib/site";
import { Lockup } from "./Plume";

/**
 * The footer: the Giga rework's design (2026-11-29), restored at Josh's ask
 * on 2026-11-30 ("restore the SABLE footing design from the previous UI
 * design"). The wordmark set enormous and faint over a pastel haze, then the
 * lockup and one line, the links in three columns, and the rights line along
 * the foot. It keeps what website-plan §1 requires of the footer, identical
 * on every page: the FULL page list (so /learn and every other page stays
 * one internal link away from anywhere), NAP and the inbox.
 *
 * A band across the whole frame, as Giga's was. It sat in a grey card for an
 * hour, until Josh asked to "extend the pastel glow to the entire width of
 * the footer rather than contained as a rounded rectangle". So the ground and
 * the haze run edge to edge of the white sheet, the frame's own corners round
 * the foot, and the copy keeps the page's column.
 *
 * What came back is the look. The words follow today's rules: the founders'
 * LinkedIn links stay gone (Josh, 2026-11-30), and so do Giga's `·` strings
 * and its "We report measurements, not promises".
 *
 * The giant wordmark is CSS content read from a data attribute: it is
 * decoration, so it stays out of the words a crawler or a screen reader gets,
 * and it still renders BRAND from lib/site.ts. The haze and the wordmark are
 * the footer's alone (globals.css, "The footer's wordmark and haze").
 *
 * The haze darkens the ground, so every line of text on it is ink-soft or
 * ink. Ink-faint, the usual tone for labels, measured 4.14:1 at the haze's
 * bluest, under the 4.5:1 floor (re-measure from the pixels if the haze or
 * the layout moves).
 */

const GROUPS = [
  { label: "The audit", hrefs: ["/sample-report/", "/how-it-works/", "/pricing/", "/free-check/", "/our-score/"] },
  { label: "Company", hrefs: ["/about/", "/contact/", "/privacy/"] },
  { label: "Resources", hrefs: ["/learn/", "/faq/", "/"] },
] as const;

const COLUMNS = GROUPS.map((group) => ({
  label: group.label,
  pages: group.hrefs.map((href) => {
    const page = ALL_PAGES.find((p) => p.href === href);
    if (!page) throw new Error(`Footer: ${href} is not in ALL_PAGES (lib/site.ts)`);
    return page;
  }),
}));

/* Every page in ALL_PAGES must land in a column, or a new page would quietly
   lose its one-click link from every other page. Fails the build, not a test. */
const PLACED = new Set<string>(GROUPS.flatMap((g) => [...g.hrefs]));
const UNPLACED = ALL_PAGES.filter((p) => !PLACED.has(p.href));
if (UNPLACED.length) {
  throw new Error(
    `Footer: add ${UNPLACED.map((p) => p.href).join(", ")} to a column in components/Footer.tsx`
  );
}

export default function Footer() {
  return (
    <footer className="footer-band relative isolate overflow-clip text-ink">
      <div aria-hidden="true" className="footer-haze pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" data-mark={BRAND} className="footer-mark pointer-events-none" />

      <div className={`${SECTION_X} grid gap-12 pb-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20`}>
        <div className="min-w-0">
          <Lockup u={7} size={22} tone="light" subline="AI SEO" />
          <p className="mt-5 max-w-[36ch] text-[15px] leading-[1.65] text-ink-soft">
            We measure where your business appears in AI answers, and fix what
            keeps you out.
          </p>
          <p className="mt-4 text-[14.5px] text-ink-soft">
            {`${NAP.city}, ${NAP.region}. `}
            <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ink">
              {EMAIL}
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3 wide:gap-x-20">
          {COLUMNS.map((column) => (
            <div key={column.label} className="min-w-0">
              <p className="text-[14px] text-ink-soft">{column.label}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {column.pages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="text-[15px] font-medium text-ink transition-colors hover:text-ink-soft"
                    >
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={SECTION_X}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-ink/10 py-7 text-[13.5px] text-ink-soft">
          <p>{`© ${new Date().getFullYear()} ${BRAND}`}</p>
        </div>
      </div>
    </footer>
  );
}
