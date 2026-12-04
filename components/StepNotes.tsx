import { STEPS } from "@/lib/home";
import { TYPE } from "@/lib/layout";

/**
 * The four steps after you pay (buy, approve, run, walk through), as four
 * cards across from 1024px and two from 640px (2026-12-03). They are a real
 * sequence, which is why they are numbered (CLAUDE.md: numbers only on a
 * real sequence), and the row's reading order carries it.
 *
 * For one night they were cells in a grid of shared lines, after Attio and
 * Profound, until Josh asked for that framing to go (2026-12-04). Before that
 * they were the reference's sticky notes (the sky rework, 2026-11-30):
 * tilted notes on a dashed path, and before that Daydream's stacking cards
 * (StepStack, 2026-11-29). The name is kept from the notes.
 */
export default function StepNotes() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {STEPS.steps.map((step, i) => (
        <li
          key={step.no}
          className="reveal flex min-h-[220px] flex-col rounded-[16px] border border-line bg-paper-dim p-6"
          style={{ "--i": i } as React.CSSProperties}
        >
          <span className="text-[13px] font-semibold tabular-nums text-sky">{step.no}</span>
          <h3 className={`${TYPE.h3} mt-auto pt-10 text-ink`}>{step.name}</h3>
          <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
