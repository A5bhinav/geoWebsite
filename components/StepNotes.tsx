import { HERO, STEPS } from "@/lib/home";
import { TYPE } from "@/lib/layout";
import { SAMPLE_CLIENT, SAMPLE_EXCERPTS, SAMPLE_FACT_FINDINGS, SAMPLE_FIXES } from "@/lib/sample";
import { AUDIT_TITLE, CALL_LENGTH } from "@/lib/site";

/**
 * The four steps after you pay (buy, approve, run, walk through). They are a
 * real sequence, which is why they are numbered (CLAUDE.md: numbers only on
 * a real sequence).
 *
 * A PATH (the rhythm pass, 2026-12-04, Josh: "The site feels too boring and
 * uniform", then "build"). One line runs down the steps, each step's number
 * sits on it, and each step's picture stands on the side opposite its words,
 * alternating, so the section reads down the page as a sequence. Every other
 * section on the home reads across. From 1024px the line runs down the
 * middle; on a phone it runs down the left, with the words and then the
 * picture beside it. As the steps scroll up, a Sky line draws down the grey
 * one, and each number lights as the line reaches it (globals.css, "The
 * steps' path"). Until then the steps were four columns across, each over a
 * picture 112px tall.
 *
 * EACH STEP SHOWS ITS ARTIFACT (2026-12-04, when Josh found the home "too
 * bland and unprofessional" and chose product demos), on the page itself
 * with no card round it (Josh, the same day: "remove the segmenting /
 * carding of the graphics"). The choice you start with; the fact sheet you
 * approve, whose fields are the six facts the engines get wrong in the
 * sample (SAMPLE_FACT_FINDINGS); one answer graded for presence, prominence
 * and accuracy (the brand-question excerpt in SAMPLE_EXCERPTS, which
 * contradicts the fact sheet); and the fix list you are walked through
 * (SAMPLE_FIXES). Step three showed the twenty-five runs until the rhythm
 * pass, which repeated the run panel a few screens up. The pictures repeat
 * what the words say, so they are aria-hidden. The words come first in the
 * markup, so a phone, a screen reader and a crawler read them first.
 *
 * Before the path they were four open columns (2026-12-04), for one night
 * cells in a grid of shared lines after Attio and Profound, before that the
 * reference's sticky notes (the sky rework, 2026-11-30): tilted notes on a
 * dashed path, and before that Daydream's stacking cards (StepStack,
 * 2026-11-29). The name is kept from the notes.
 */

function Check() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className="shrink-0 text-ok">
      <path d="M2.5 6.4 5 8.8 9.6 3.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Choice({ on = false, title, sub }: { on?: boolean; title: string; sub: string }) {
  return (
    <span className="flex items-start gap-3">
      <span
        className={`mt-[3px] size-[15px] shrink-0 rounded-full ${on ? "border-[4.5px] border-sky" : "border border-field"}`}
      />
      <span className="min-w-0">
        <span className={`block text-[15px] leading-snug ${on ? "font-semibold text-ink" : "text-ink-soft"}`}>
          {title}
        </span>
        <span className="mt-1 block text-[13px] text-ink-faint">{sub}</span>
      </span>
    </span>
  );
}

/** Start: the audit, or a call first. */
function StartArt() {
  return (
    <span className="flex flex-col gap-5">
      <Choice on title={AUDIT_TITLE} sub={HERO.terms} />
      <Choice title={`A ${CALL_LENGTH} call first`} sub="With a founder. No deck." />
    </span>
  );
}

/* The fact sheet's fields: one for each statement the engines get wrong in
   the sample, in the order SAMPLE_FACT_FINDINGS lists them. */
const FACT_FIELDS = ["Services", "Minimum engagement", "Ownership", "Founding year", "Service area", "Team size"];
if (FACT_FIELDS.length !== SAMPLE_FACT_FINDINGS.length) {
  throw new Error("StepNotes: one fact-sheet field per finding in SAMPLE_FACT_FINDINGS");
}

/** Approve the facts: the fact sheet the answers are checked against. */
function FactsArt() {
  return (
    <span className="block">
      <span className="flex items-center justify-between gap-4 text-[13px] text-ink-faint">
        <span className="truncate">{`Fact sheet, ${SAMPLE_CLIENT}`}</span>
        <span className="heel shrink-0 bg-ok-bg px-2.5 py-0.5 text-[11.5px] font-semibold text-ok">Approved</span>
      </span>
      <span className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
        {FACT_FIELDS.map((field) => (
          <span key={field} className="flex items-center gap-2 text-[14px] text-ink-soft">
            <Check />
            {field}
          </span>
        ))}
      </span>
    </span>
  );
}

/* The answer step three grades: the brand question's excerpt, the one that
   contradicts the fact sheet. Fails the build if the excerpt goes. */
const GRADED =
  SAMPLE_EXCERPTS.find((e) => e.rule === "Carries an urgent finding") ??
  (() => {
    throw new Error("StepNotes: no excerpt in SAMPLE_EXCERPTS carries an urgent finding");
  })();

function Grade({ term, value, tone }: { term: string; value: string; tone: "ok" | "risk" }) {
  return (
    <span className="flex items-center gap-2 text-[13px] text-ink-faint">
      {term}
      <span
        className={`heel whitespace-nowrap px-2.5 py-0.5 text-[12px] font-semibold ${
          tone === "ok" ? "bg-ok-bg text-ok" : "bg-risk-bg text-risk"
        }`}
      >
        {value}
      </span>
    </span>
  );
}

/** We run it: one answer, graded for presence, prominence and accuracy. */
function GradeArt() {
  return (
    <span className="block">
      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px] text-ink-faint">
        <span>{`${GRADED.engine}, ${GRADED.run}`}</span>
        <span className="font-mono text-[12px] text-ink-soft">{GRADED.question}</span>
      </span>
      <span className="mt-3 block text-[15px] leading-[1.55] text-ink">{`“${GRADED.text}”`}</span>
      <span className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
        <Grade term="Presence" value="Named" tone="ok" />
        <Grade term="Prominence" value="First" tone="ok" />
        <Grade term="Accuracy" value="Contradicts the fact sheet" tone="risk" />
      </span>
    </span>
  );
}

/** Walk through it: the fix list, ranked, each fix with where it lives. */
function FixArt() {
  return (
    <span className="block">
      <span className="block text-[13px] text-ink-faint">Fix list</span>
      <span className="mt-4 flex flex-col gap-3">
        {SAMPLE_FIXES.map((fix, i) => (
          <span key={fix.fix} className="grid grid-cols-[16px_minmax(0,1fr)_auto] items-baseline gap-x-3">
            <span className="font-mono text-[12px] text-ink-faint">{i + 1}</span>
            <span className="text-[14px] leading-[1.45] text-ink-soft">{fix.fix}</span>
            <span className="heel whitespace-nowrap bg-note-bg px-2.5 py-0.5 text-[11.5px] font-semibold text-note">
              {fix.where}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

const ART = [StartArt, FactsArt, GradeArt, FixArt];

export default function StepNotes() {
  if (ART.length !== STEPS.steps.length) {
    throw new Error("StepNotes: one artifact per step in lib/home.ts STEPS");
  }
  return (
    <div className="steps-path">
      {/* The line, and the Sky line that draws down it with the scroll. */}
      <span aria-hidden="true" className="steps-line" />
      <span aria-hidden="true" className="steps-line steps-line-fill" />
      <ol className="steps-list">
        {STEPS.steps.map((step, i) => {
          const Art = ART[i];
          return (
            <li key={step.no} className="steps-row" data-art={i % 2 === 0 ? "left" : "right"}>
              <span aria-hidden="true" className="steps-node heel">
                <span className="steps-node-lit heel" />
                {step.no}
              </span>
              <div className="steps-words reveal">
                <h3 className={`${TYPE.h3} text-ink`}>{step.name}</h3>
                <p className="mt-2 max-w-[38ch] text-[15px] leading-[1.6] text-ink-soft">{step.body}</p>
              </div>
              <div aria-hidden="true" className="steps-art reveal-side">
                <Art />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
