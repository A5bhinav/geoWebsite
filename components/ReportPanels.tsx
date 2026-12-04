import {
  SAMPLE_BY_ENGINE,
  SAMPLE_CLIENT,
  SAMPLE_CYCLE,
  SAMPLE_FIXES,
  SAMPLE_LABEL,
} from "@/lib/sample";

/**
 * The two report pages on the home's showcase cards (the sky rework,
 * 2026-11-30), where the reference sets a photograph above each caption. They
 * replace the Giga rework's glass panels: a white page on a sky, crisp, the
 * way the report itself prints, with no frosted blur (one of the template
 * tells the 2026-11-30 audit counted).
 *
 * Both read the one illustrative cycle in lib/sample.ts and say so in their
 * own header (CLAUDE.md, "Sample data honesty"). Every figure is text, so it
 * is in the exported HTML with JavaScript off. Bars sit on a 0 to 100 track,
 * never normalised to the longest: the empty track is the finding.
 */

const pct = (part: number, whole: number) => Math.round((part / whole) * 100);
const n = (value: number) => value.toLocaleString("en-US");

function Head({ title }: { title: string }) {
  return (
    <figcaption className="border-b border-line-dark px-5 py-3.5 wide:px-6">
      <span className="block text-[13.5px] font-semibold text-ink">{title}</span>
      <span className="mt-0.5 block text-[11.5px] text-ink-faint">{`${SAMPLE_CLIENT}. ${SAMPLE_LABEL}`}</span>
    </figcaption>
  );
}

/** The report's headline: how often each engine names the business. */
export function VisibilityPanel() {
  const rate = pct(SAMPLE_CYCLE.named, SAMPLE_CYCLE.answers);
  return (
    <figure
      data-fill
      className="relative w-full max-w-[460px] rounded-[16px] border border-line-dark bg-paper-dim text-left shadow-[var(--shadow-float)] wide:max-w-[520px]"
    >
      <Head title="AI visibility audit" />
      <div className="px-5 pb-6 pt-5 wide:px-6 wide:pb-7">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[clamp(40px,3.4vw,58px)] font-normal leading-none tracking-[-0.05em] text-ink">
            {`${rate}%`}
          </span>
          <span className="text-[13px] text-ink-soft">{`of answers name ${SAMPLE_CLIENT}`}</span>
        </p>
        <p className="mt-2 font-mono text-[11px] text-ink-faint">
          {`${n(SAMPLE_CYCLE.named)} of ${n(SAMPLE_CYCLE.answers)} answers, ${SAMPLE_CYCLE.questions} questions, ${SAMPLE_CYCLE.engines} engines`}
        </p>
        <ul className="mt-6 flex flex-col gap-3.5">
          {SAMPLE_BY_ENGINE.map((row, i) => {
            const r = pct(row.named, row.answers);
            return (
              <li
                key={row.engine}
                style={{ "--stagger": `${i * 70}ms` } as React.CSSProperties}
                className="grid grid-cols-[minmax(0,92px)_minmax(0,1fr)_40px] items-center gap-3"
              >
                <span className="truncate text-[12.5px] text-ink-soft">{row.engine}</span>
                <span aria-hidden="true" className="relative h-[6px] overflow-hidden rounded-full bg-track">
                  <span
                    className="bar-fill absolute inset-y-0 left-0 rounded-full bg-cobalt"
                    style={{ width: `${r}%` }}
                  />
                </span>
                <span className="text-right font-mono text-[12px] tabular-nums text-ink">{`${r}%`}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </figure>
  );
}

/** The page the report ends on: the fixes, ranked, and where each one lives. */
export function FixListPanel() {
  return (
    <figure className="relative w-full max-w-[460px] rounded-[16px] border border-line-dark bg-paper-dim text-left shadow-[var(--shadow-float)] wide:max-w-[520px]">
      <Head title="Fix list, ranked by evidence" />
      <ol className="px-5 pb-3 pt-1 wide:px-6">
        {SAMPLE_FIXES.map((fix, i) => (
          <li key={fix.fix} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3 border-b border-line-dark py-4 last:border-b-0">
            <span className="pt-px font-mono text-[12px] text-ink-faint">{i + 1}</span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                <span className="text-[13.5px] font-semibold leading-snug text-ink">{fix.fix}</span>
                <span className="heel shrink-0 bg-track px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft">
                  {fix.where}
                </span>
              </span>
              <span className="mt-1.5 block text-[12.5px] leading-[1.5] text-ink-soft">{fix.why}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
