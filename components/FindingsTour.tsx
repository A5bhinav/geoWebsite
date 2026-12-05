import StageAutoplay from "./StageAutoplay";
import { REPORT_STEPS } from "./ReportPages";
import { ReportPage } from "./ReportTour";
import { DELIVERABLES } from "@/lib/home";

/**
 * THE FINDINGS TOUR (2026-12-04): "What our audit tells you" as a tour of the
 * report. Josh found the all-navy home "too bland and unprofessional" and
 * chose product demos. So each finding is a tab, and beside it stands the
 * sample report's own page that answers it, on paper: the one light thing
 * on the site, and the thing an audit buyer receives. The last tab is the
 * fix list the report ends on. It replaced six rows of copy with a mono line
 * each and the two showcase cards under them (a report panel and the fix
 * list), so the page no longer shows the same figures twice.
 *
 * The pages are /sample-report's (REPORT_STEPS), so the tour, the hero and
 * the sample report can never print different words or figures, and each
 * carries the illustrative label in its folio.
 *
 * On the page itself (Josh, the same day: "remove the segmenting / carding
 * of the graphics. and have them fit more seamlessly onto the page"): the
 * sheet stands on the night with its foot fading into it, and the checked
 * tab is told by its Sky line and brighter words. The sheet sat in a well
 * and the checked tab on a card's fill until then.
 *
 * NO JAVASCRIPT NEEDED, like the /how-it-works console: each finding's title
 * is the label of a visually hidden radio input, stretched over its row, and
 * :has() shows the page whose input is checked (globals.css, "The findings
 * tour"). Every page is in the raw HTML whichever is on show; the titles
 * stay real h3s. StageAutoplay steps through them while the tour is on
 * screen, until the reader picks one.
 */

const TOUR_ID = "findings-tour";

const ITEMS = [...DELIVERABLES.items, DELIVERABLES.payoff].map((item) => {
  const index = REPORT_STEPS.findIndex((step) => step.id === item.page);
  if (index < 0) throw new Error(`FindingsTour: no report page "${item.page}" in ReportPages.tsx`);
  return { ...item, step: REPORT_STEPS[index], number: index + 1 };
});

/* Fail closed: the selectors in globals.css are written out for seven. */
const EXPECTED = 7;
if (ITEMS.length !== EXPECTED) {
  throw new Error(
    `FindingsTour: got ${ITEMS.length} tabs, but the .finds selectors in app/globals.css ` +
      `are written for ${EXPECTED}. Change both together.`,
  );
}

export default function FindingsTour() {
  return (
    <div id={TOUR_ID} className="finds">
      {ITEMS.map((item, i) => (
        <input
          key={item.page}
          type="radio"
          name="finding"
          id={`finding-${i + 1}`}
          defaultChecked={i === 0}
          className="finding-input sr-only"
        />
      ))}

      <ul className="finding-list">
        {ITEMS.map((item, i) => (
          <li key={item.page} className="finding-tab">
            <h3 className="finding-title text-[16px] font-semibold leading-snug tracking-[-0.015em]">
              <label htmlFor={`finding-${i + 1}`} className="finding-label">
                {item.title}
              </label>
            </h3>
            <p className="finding-body mt-1 max-w-[52ch] text-[14px] leading-[1.55]">{item.body}</p>
            <span aria-hidden="true" className="finding-fill" />
          </li>
        ))}
      </ul>

      <div className="finding-stage">
        {ITEMS.map((item) => (
          <div key={item.page} className="finding-slot">
            <div className="finding-sheet">
              <ReportPage step={item.step} number={item.number} />
            </div>
          </div>
        ))}
      </div>

      <StageAutoplay consoleId={TOUR_ID} input=".finding-input" fill="finding-fill" />
    </div>
  );
}
