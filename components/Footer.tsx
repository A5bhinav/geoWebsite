import Link from "next/link";
import { SECTION_X } from "@/lib/layout";
import { ALL_PAGES, BRAND, EMAIL, NAP } from "@/lib/site";
import { Lockup } from "./Plume";

/**
 * The footer, as a grey card inside the frame (the sky rework, 2026-11-30):
 * the lockup and one line on the left, the links in three columns, and the
 * rights line along the foot. It keeps what website-plan §1 requires of the
 * footer, identical on every page: the FULL page list (so /learn and every
 * other page stays one internal link away from anywhere), NAP and the inbox.
 * The founders' LinkedIn links left 2026-11-30 (Josh).
 *
 * The Giga rework's pastel haze and enormous faint wordmark left with it: the
 * 2026-11-30 audit counted both among the template tells.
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
    <footer className={`${SECTION_X} pb-[var(--frame)] pt-4`}>
      <div className="rounded-[clamp(22px,2vw,34px)] bg-paper-dim px-[clamp(24px,4vw,72px)] pb-7 pt-[clamp(40px,4.5vw,80px)] text-ink">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
          <div className="min-w-0">
            <Lockup u={7} size={22} tone="light" subline="AI SEO" />
            <p className="mt-5 max-w-[36ch] text-[15px] leading-[1.65] text-ink-soft">
              We measure where your business appears in AI answers, and fix what
              keeps you out.
            </p>
            <p className="mt-4 text-[14.5px] text-ink-faint">
              {`${NAP.city}, ${NAP.region}. `}
              <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-ink">
                {EMAIL}
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3 wide:gap-x-20">
            {COLUMNS.map((column) => (
              <div key={column.label} className="min-w-0">
                <p className="text-[14px] text-ink-faint">{column.label}</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.pages.map((page) => (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        className="text-[15px] font-medium text-ink transition-colors hover:text-ink-faint"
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

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line-dark pt-6 text-[13.5px] text-ink-faint">
          <p>{`© ${new Date().getFullYear()} ${BRAND}`}</p>
        </div>
      </div>
    </footer>
  );
}
