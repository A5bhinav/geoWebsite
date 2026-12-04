import { PROBLEM } from "@/lib/home";

/**
 * The questions customers ask AI, under the problem's heading. The reference
 * floats round portraits with a label pill on each; we have no photographs
 * and ship no stock people, so the slot carries the thing the section is
 * about: the questions themselves, each in a speech bubble (the plume's
 * teardrop: a square heel where a bubble has its tail) with the kind of
 * business asking under it.
 *
 * A plain grid since 2026-12-03: three across from 1024px, two from 640px,
 * told apart by the room between them. For one night they sat in cells that
 * shared their lines, after Attio and Profound, until Josh asked for that
 * framing to go (2026-12-04); before that the bubbles floated, tilted, round
 * a centred heading. Every question is plain text in the raw HTML.
 */
export default function QuestionBubbles() {
  return (
    <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {PROBLEM.questions.map((item, i) => (
        <li
          key={item.q}
          className="reveal flex flex-col items-start gap-3"
          style={{ "--i": i % 3 } as React.CSSProperties}
        >
          <p className="rounded-[18px_18px_18px_0] border border-line-dark bg-paper-dim px-4 py-3 text-[15.5px] font-medium leading-[1.45] tracking-[-0.01em] text-ink">
            {item.q}
          </p>
          <span className="pl-1 text-[13px] text-ink-faint">{item.who}</span>
        </li>
      ))}
    </ul>
  );
}
