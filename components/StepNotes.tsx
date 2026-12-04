import { STEPS } from "@/lib/home";

/**
 * The four steps as sticky notes on a dashed path (the sky rework,
 * 2026-11-30), the reference's "core protocols": notes in the dawn's hues
 * (pastels on white until the night theme, 2026-12-03, faint tints on the
 * night since), each tilted and clipped to the page, joined in order by a
 * dashed line. They are a real
 * sequence (buy, approve, run, walk through), which is why they are numbered
 * (CLAUDE.md: numbers only on a real sequence), and the dashed line carries
 * that order, not decoration.
 *
 * Replaces StepStack, the Daydream stacking cards (2026-11-29). From xl up the
 * notes zigzag across the section at fixed spots and an SVG path joins their
 * centres; below that they run down the page, still tilted, in order. It is
 * an ordered list either way, so the order is in the markup too.
 */

const NOTES = [
  { place: "xl:left-[5%] xl:top-[0%]", tilt: "-4deg", fill: "bg-paper-sky" },
  { place: "xl:left-[53%] xl:top-[17%]", tilt: "3deg", fill: "bg-paper-lilac" },
  { place: "xl:left-[15%] xl:top-[46%]", tilt: "-2.5deg", fill: "bg-paper-peach" },
  { place: "xl:left-[59%] xl:top-[63%]", tilt: "3.5deg", fill: "bg-paper-mint" },
] as const;

function Paperclip() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 14 32"
      width="14"
      height="32"
      fill="none"
      className="absolute -top-4 left-1/2 -translate-x-1/2 rotate-[8deg] text-ink-faint"
    >
      <path
        d="M10 10v13.5a4 4 0 0 1-8 0V6.5a3 3 0 0 1 6 0V22a1.5 1.5 0 0 1-3 0V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function StepNotes() {
  if (STEPS.steps.length !== NOTES.length) {
    throw new Error(
      `StepNotes: ${STEPS.steps.length} steps but ${NOTES.length} note spots. Add a spot and re-route the path.`
    );
  }

  return (
    <div className="relative xl:h-[clamp(820px,64vw,1060px)]">
      {/* The order, drawn: centre to centre, behind the notes. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 hidden h-full w-full text-ink-dim xl:block"
      >
        <path
          d="M18 14 C 38 6, 54 22, 66 31 S 42 52, 28 60 S 58 88, 72 77"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="5 7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* xl:h-full: every note is absolute from xl, so without it the list
          has no height and each note's percentage top resolves to zero. */}
      <ol className="relative grid gap-12 sm:grid-cols-2 xl:block xl:h-full">
        {STEPS.steps.map((step, i) => {
          const note = NOTES[i];
          return (
            <li
              key={step.no}
              className={`step-note reveal relative flex min-h-[clamp(230px,19vw,290px)] flex-col border border-white/[0.06] p-6 xl:absolute xl:w-[clamp(250px,24vw,350px)] wide:p-8 ${note.fill} ${note.place} rounded-[6px]`}
              style={{ "--tilt": note.tilt, "--i": i % 2 } as React.CSSProperties}
            >
              <Paperclip />
              <span className="text-[15px] font-semibold tabular-nums text-ink-soft">{step.no}</span>
              <h3 className="mt-auto pt-10 text-[clamp(20px,1.6vw,27px)] font-semibold leading-tight tracking-[-0.025em] text-ink">
                {step.name}
              </h3>
              <p className="mt-2.5 text-[clamp(15px,1.04vw,17px)] leading-[1.55] text-ink-soft">{step.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
