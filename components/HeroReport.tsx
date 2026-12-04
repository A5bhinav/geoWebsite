import { REPORT_STEPS } from "./ReportPages";
import { ReportPage } from "./ReportTour";

/**
 * THE HERO'S REPORT (2026-12-03, the home benchmark). The fold sells the
 * audit, and what an audit buyer receives is the PDF and a walkthrough call
 * (Josh: "clients get the pdf and a call, if they pay for monthly runs they
 * get the dashboard as well"). So the sky panel shows the PDF, and the pages
 * it shows are the lede's two halves: the verbatim answers in front (what AI
 * tells your customers about you), the fix list behind it on the right (what
 * to fix first), and the cover on the left. Section 1's rates stay with the
 * showcase card further down, so the page never shows them twice. It
 * replaced ProductWindow, an app window that implied a dashboard the audit
 * does not include (it is in git at 2e193a1).
 *
 * The sheets are the sample report's own pages, from the one list in
 * ReportPages.tsx, so the hero and /sample-report can never print different
 * words or figures. Each carries the illustrative label in its folio
 * (CLAUDE.md, "Sample data honesty"). The answers quoted are the engines'
 * voice, as on /sample-report.
 *
 * The front page is real text a crawler reads. The two behind it are partly
 * covered and repeat /sample-report, so they are aria-hidden and leave the
 * flow below 1024px, where a phone or a tablet gets the front page alone.
 * The sheets scale whole (`--tour-zoom` on `.hero-pages`, globals.css) and
 * the panel's foot crops them, as the reference crops its screenshot.
 */

function sheet(id: string) {
  const index = REPORT_STEPS.findIndex((step) => step.id === id);
  if (index < 0) throw new Error(`HeroReport: no report page "${id}" in ReportPages.tsx`);
  return { step: REPORT_STEPS[index], number: index + 1 };
}

const FRONT = sheet("excerpts");
const LEFT = sheet("cover");
const RIGHT = sheet("fix-list");

function Cursor({ fill, className }: { fill: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 20" width="16" height="20" className={className} aria-hidden="true">
      <path
        d="M1.5 1.5v14.2l3.9-3.6 2.6 6.1 2.4-1-2.6-6h5.6Z"
        fill={fill}
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroReport() {
  return (
    <div className="hero-pages">
      <div aria-hidden="true" className="hero-sheet hero-sheet-left">
        <ReportPage step={LEFT.step} number={LEFT.number} />
      </div>
      <div className="hero-sheet hero-sheet-front">
        <ReportPage step={FRONT.step} number={FRONT.number} />
      </div>
      <div aria-hidden="true" className="hero-sheet hero-sheet-right">
        <ReportPage step={RIGHT.step} number={RIGHT.number} />
      </div>

      {/* The reference's floating label, kept from the window: a pill and
          its cursor, naming the page behind the front sheet, whose own
          heading that sheet covers. Decoration, so aria-hidden. */}
      <div aria-hidden="true" className="hero-cursor pointer-events-none">
        <Cursor fill="#0d1b2e" />
        <span className="heel mt-3.5 bg-navy px-3 py-1.5 text-[12.5px] font-semibold text-white shadow-[var(--shadow-pill)]">
          Fix list
        </span>
      </div>
    </div>
  );
}
