import RunStrip from "./RunStrip";
import { STEPS } from "@/lib/home";
import { TYPE } from "@/lib/layout";
import { SAMPLE_FIXES, SAMPLE_ROWS } from "@/lib/sample";
import { AUDIT_TITLE, CALL_LENGTH, PRICING } from "@/lib/site";

/**
 * The four steps after you pay (buy, approve, run, walk through), as four
 * cards across from 1024px and two from 640px (2026-12-03). They are a real
 * sequence, which is why they are numbered (CLAUDE.md: numbers only on a
 * real sequence), and the row's reading order carries it.
 *
 * EACH STEP SHOWS ITS ARTIFACT (2026-12-04, when Josh found the home "too
 * bland and unprofessional" and chose product demos): a small picture over
 * the words, drawn from what the step really involves, on the page itself.
 * The same day the cards and the windows round the pictures went (Josh:
 * "remove the segmenting / carding of the graphics. and have them fit more
 * seamlessly onto the page"), so the four steps are open columns, told
 * apart by the room between them. The choice you start
 * with, the fact sheet you approve (its fields are the facts the engines get
 * wrong in the sample, SAMPLE_FACT_FINDINGS), the twenty-five runs of one
 * question (SAMPLE_ROWS, filling in turn as the run panel's do), and the
 * fix list you are walked through (SAMPLE_FIXES). The pictures repeat what
 * the words say, so they are aria-hidden.
 *
 * For one night they were cells in a grid of shared lines, after Attio and
 * Profound, until Josh asked for that framing to go (2026-12-04). Before that
 * they were the reference's sticky notes (the sky rework, 2026-11-30):
 * tilted notes on a dashed path, and before that Daydream's stacking cards
 * (StepStack, 2026-11-29). The name is kept from the notes.
 */

function Check() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className="shrink-0 text-ok">
      <path d="M2.5 6.4 5 8.8 9.6 3.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Start: the audit, or a call first. */
function StartArt() {
  return (
    <div className="flex flex-col gap-3">
      <span className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="size-3 shrink-0 rounded-full border-[3.5px] border-sky" />
          <span className="truncate text-[12.5px] font-semibold text-ink">{AUDIT_TITLE}</span>
        </span>
        <span className="shrink-0 font-mono text-[11.5px] text-ink">{PRICING.audit}</span>
      </span>
      <span className="flex items-center gap-2.5">
        <span className="size-3 shrink-0 rounded-full border border-field" />
        <span className="truncate text-[12.5px] text-ink-soft">{`A ${CALL_LENGTH} call first`}</span>
      </span>
    </div>
  );
}

/** Approve the facts: the fact sheet the answers are checked against. */
function FactsArt() {
  return (
    <div>
      <span className="flex items-center justify-between text-[12px] text-ink-faint">
        <span>Fact sheet</span>
        <span className="heel bg-ok-bg px-2 py-px text-[10.5px] font-semibold text-ok">Approved</span>
      </span>
      <span className="mt-3 flex flex-col gap-2">
        {["Services", "Minimum engagement", "Service area"].map((field) => (
          <span key={field} className="flex items-center gap-2 text-[12.5px] text-ink-soft">
            <Check />
            {field}
          </span>
        ))}
      </span>
    </div>
  );
}

/** We run it: one question, five runs on each of the five engines. */
function RunArt() {
  return (
    <div className="flex flex-col gap-[7px]">
      {SAMPLE_ROWS.map((row, r) => (
        <span key={row.engine} className="grid grid-cols-[78px_auto] items-center gap-3">
          <span className="truncate text-[11.5px] text-ink-faint">{row.engine}</span>
          <RunStrip named={row.you} runs={row.runs} size={11} gap={5} animate delay={r * 140} label={false} />
        </span>
      ))}
    </div>
  );
}

/** Walk through it: the fix list, ranked. */
function FixArt() {
  return (
    <ol className="flex flex-col gap-2">
      {SAMPLE_FIXES.map((fix, i) => (
        <li key={fix.fix} className="grid grid-cols-[14px_minmax(0,1fr)] items-baseline gap-2">
          <span className="font-mono text-[11px] text-ink-faint">{i + 1}</span>
          <span className="truncate text-[12.5px] text-ink-soft">{fix.fix}</span>
        </li>
      ))}
    </ol>
  );
}

const ART = [StartArt, FactsArt, RunArt, FixArt];

export default function StepNotes() {
  if (ART.length !== STEPS.steps.length) {
    throw new Error("StepNotes: one artifact per step in lib/home.ts STEPS");
  }
  return (
    <ol className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      {STEPS.steps.map((step, i) => {
        const Art = ART[i];
        return (
          <li
            key={step.no}
            data-fill
            className="reveal flex flex-col"
            style={{ "--i": i } as React.CSSProperties}
          >
            {/* One height from 640px, so the four pictures share a foot
                across the row; a phone stacks them at their own height. */}
            <div aria-hidden="true" className="flex flex-col justify-end sm:h-[112px]">
              <Art />
            </div>
            <div className="flex flex-1 flex-col pt-7">
              <span className="text-[13px] font-semibold tabular-nums text-sky">{step.no}</span>
              <h3 className={`${TYPE.h3} mt-1.5 text-ink`}>{step.name}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{step.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
