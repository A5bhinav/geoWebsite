import Plume from "./Plume";
import { SECTION_BOTTOM } from "@/lib/layout";
import { SAMPLE_CLIENT, SAMPLE_LABEL } from "@/lib/sample";

/**
 * THE SAMPLE REPORT, AS THE PDF (Josh, 2026-12-01). First: "have the visual
 * be a persistent graphic of the sample report starting with the top of the
 * first page, with it being annotated / notes on the sides of the graphic
 * talking about each section ... with the information on the sides changing
 * as well". Then, the same day: "make the page the blue, and have the graphic
 * white / make the sample audit look like an actual pdf and actual areport
 * though. Remove scroll snapping". Then: "remove the persistent pdf name bar
 * at the top", so the viewer's toolbar (the file name and a page counter) and
 * the PageCounter island behind it are gone. On 2026-12-03 the blue went too
 * ("The complete blue feels weird"): the page is white like every other. The
 * report then sat white on white, and that went the same day ("there isn't
 * enough contrast, and the white on white looks weird"). A grey panel came
 * next, and it went navy the same day too ("make the backgorudn around the
 * sample report be ark blue").
 *
 * Since the night theme (2026-12-03, the same evening) the whole page is the
 * night, and the report sits on one well of the deep night, the way a dark
 * PDF viewer sets its pages on a dark ground. It is inset a hair from the
 * window's edge and rounded like the site's other big panels. On it, the
 * pages are paper, the one light thing on the site: US Letter sheets with a
 * running head, a numbered heading, captioned figures and a folio. Every page
 * carries its notes in the margins on dashed leaders, cards on the night:
 * what the page answers on the left, how to read it on
 * the right. From 1280px the notes hold beside their page while it scrolls
 * past (`position: sticky`), so the side changes when the page does. Below
 * 1024px they run above and below their page.
 *
 * The scroll is the reader's. Nothing is pinned, mapped, held or eased, and
 * no script runs: the notes are sticky, which the browser does on its own.
 * Every page and every note is server-rendered text at full strength, so a
 * crawler and a buyer read the same report, with JavaScript or without it.
 *
 * Each page carries the illustrative label in its folio line (CLAUDE.md,
 * "Sample data honesty"). The page bodies are components/ReportSections.tsx.
 */

export type TourStep = {
  /** The step's anchor. */
  id: string;
  /** The first note, in the site's voice: what this page answers. */
  title: string;
  body: string;
  /** The second note: how to read the page, or what it cannot say. */
  aside?: string | null;
  /** The page as the report prints it: its section, heading and lede. */
  label?: string;
  heading?: string;
  lede?: string;
  /** The page's body (components/ReportSections.tsx). */
  page: React.ReactNode;
  /** The cover sets its own title block and has no running head. */
  cover?: boolean;
};

/** What a sheet prints: the parts of a step the page itself shows. */
export type ReportSheet = Pick<TourStep, "label" | "heading" | "lede" | "page" | "cover">;

/**
 * One page of the report as the PDF prints it. The tour sets it beside its
 * notes; the home hero (HeroReport.tsx) sets three of them on its sky.
 */
export function ReportPage({ step, number }: { step: ReportSheet; number: number }) {
  return (
    <article data-fill className="rp @container text-left">
      {!step.cover && (
        <div className="rp-head">
          <span className="flex min-w-0 items-center gap-2">
            <Plume u={3.6} />
            <span className="truncate">AI Visibility Audit</span>
          </span>
          <span className="truncate">{SAMPLE_CLIENT}</span>
        </div>
      )}
      <div className="rp-body">
        {!step.cover && (
          <>
            {step.label && <p className="text-[11px] font-semibold text-cobalt">{step.label}</p>}
            <h3 className="display mt-1.5 text-[27px] leading-[1.1] text-ink">{step.heading}</h3>
            {step.lede && (
              <p className="mt-3 max-w-[64ch] text-[13px] leading-[1.65] text-ink-soft">{step.lede}</p>
            )}
          </>
        )}
        <div className={step.cover ? "flex flex-1 flex-col" : "mt-7"}>{step.page}</div>
      </div>
      <div className="rp-foot">
        <span>{SAMPLE_LABEL}</span>
        <span className="tabular-nums">{number}</span>
      </div>
    </article>
  );
}

export default function ReportTour({ steps }: { steps: readonly TourStep[] }) {
  return (
    <section data-tour className={`tour ${SECTION_BOTTOM}`}>
      {/* The viewer: a well of the deep night with a hairline, inset and
          rounded like the /how-it-works console's, the way a dark PDF viewer
          sits under its pages (the night theme, 2026-12-03; a navy panel
          before, when the page was white). No overflow rule on it, or the
          notes stop holding. */}
      <div className="px-[clamp(8px,1.1vw,18px)]">
        <div className="rounded-[clamp(20px,2vw,34px)] border border-line bg-night py-[clamp(28px,5vw,104px)]">
          <ol className="tour-sheet">
            {steps.map((step, i) => (
              <li key={step.id} id={step.id} className="tour-step">
                <div className="tour-note tour-note-a">
                  {/* The title's size is --note-title (globals.css), which the
                      leader also reads to meet this first line. */}
                  <h2 className="text-[length:var(--note-title)] font-semibold leading-[1.25] tracking-[-0.02em] text-ink text-pretty">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-[clamp(14px,1vw,17px)] leading-[1.6] text-ink-soft text-pretty">
                    {step.body}
                  </p>
                </div>
                <ReportPage step={step} number={i + 1} />
                {step.aside && (
                  <div className="tour-note tour-note-b">
                    <p className="text-[clamp(13.5px,0.94vw,16px)] leading-[1.6] text-ink-soft text-pretty">
                      {step.aside}
                    </p>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
