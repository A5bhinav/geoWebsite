import { PROBLEM } from "@/lib/home";

/**
 * The questions customers ask AI, floating around the problem's heading (the
 * sky rework, 2026-11-30), where the reference floats round portraits with a
 * label pill on each. We have no photographs and ship no stock people, so the
 * slot carries the thing the section is about: the questions themselves, each
 * in a speech bubble (the plume's teardrop: a square heel where a bubble has
 * its tail) with the kind of business asking as its pill.
 *
 * From xl up they sit around the centred heading at fixed spots; below that
 * they run as a grid under it. Same markup either way, and every question is
 * plain text in the raw HTML.
 */

const SPOTS = [
  { place: "xl:left-[0%] xl:top-[4%]", tilt: "-3deg", fill: "bg-paper-sky" },
  { place: "xl:right-[1%] xl:top-[0%]", tilt: "2.5deg", fill: "bg-paper-lilac" },
  { place: "xl:left-[3%] xl:top-[43%]", tilt: "2deg", fill: "bg-paper-peach" },
  { place: "xl:right-[0%] xl:top-[40%]", tilt: "-2deg", fill: "bg-paper-mint" },
  { place: "xl:left-[13%] xl:bottom-[1%]", tilt: "-1.5deg", fill: "bg-paper-lilac" },
  { place: "xl:right-[11%] xl:bottom-[3%]", tilt: "3deg", fill: "bg-paper-sky" },
] as const;

export default function QuestionBubbles() {
  return (
    <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 xl:contents">
      {PROBLEM.questions.map((item, i) => {
        const spot = SPOTS[i % SPOTS.length];
        return (
          <li
            key={item.q}
            className={`reveal relative xl:absolute xl:w-[clamp(230px,19vw,300px)] ${spot.place}`}
            style={{ rotate: spot.tilt, "--i": i % 2 } as React.CSSProperties}
          >
            <p
              className={`rounded-[22px_22px_22px_0] px-5 pb-7 pt-4 text-[clamp(15px,1.1vw,17.5px)] font-medium leading-[1.4] tracking-[-0.01em] text-ink ${spot.fill}`}
            >
              {item.q}
            </p>
            <span className="heel absolute -bottom-3 left-5 border border-line-dark bg-night px-3 py-1.5 text-[12px] font-semibold text-ink-soft shadow-[var(--shadow-pill)]">
              {item.who}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
