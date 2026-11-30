import { COVERAGE } from "@/lib/home";

/**
 * The coverage grid (the sky rework, 2026-11-30), where the reference runs its
 * client logos in grey tiles under "Our clients". We have no clients we can
 * name, so the slot carries what is true of every audit: the five engines it
 * asks, each with the crawlers that feed it, which it checks.
 *
 * Words, never logos (we borrow no marks), and labelled for what it is, so it
 * cannot read as borrowed trust. The crawler tokens are user-agent strings,
 * machine identifiers, so they are the one thing here set in mono.
 */
export default function CoverageGrid() {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 text-[14.5px] text-ink-soft wide:text-[15.5px]">
        <h2 className="font-semibold text-ink">{COVERAGE.label}</h2>
        <p>{COVERAGE.note}</p>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 wide:gap-3">
        {COVERAGE.engines.map((engine) => (
          <li
            key={engine.name}
            className="flex min-h-[clamp(132px,11vw,180px)] flex-col rounded-[18px] bg-paper-dim px-5 pb-5 pt-6 last:col-span-2 sm:last:col-span-1 wide:px-6"
          >
            <p className="text-[clamp(17px,1.3vw,23px)] font-semibold leading-tight tracking-[-0.025em] text-ink">
              {engine.name}
            </p>
            <p className="mt-1 text-[13px] text-ink-faint">{engine.maker}</p>
            <p className="mt-auto pt-6 font-mono text-[11px] leading-[1.6] text-ink-soft">
              {engine.bots.join(", ")}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
