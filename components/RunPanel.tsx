import RunStrip from "./RunStrip";
import { RUNS } from "@/lib/home";
import {
  SAMPLE_CLIENT,
  SAMPLE_COMPETITORS,
  SAMPLE_LABEL,
  SAMPLE_QUERY,
  SAMPLE_ROWS,
} from "@/lib/sample";

/**
 * THE RUN PANEL (2026-12-03, the home benchmark): one question, asked five
 * times on each of the five engines, drawn large. The five-run strip is the
 * product's unit and the site's one device of its own (CLAUDE.md, "Own the
 * device"); the benchmark found it only ever at the size of a dot, where the
 * best sites draw their own product's unit big (Profound's map of cited
 * sources, Ramp's live counters).
 *
 * It comes after the showcase cards (2026-12-03, the same night, Josh: "Does
 * it make sense to go from the intial page to five engines five runs each?
 * ... the user doesn't know what that means"): by then the visitor knows the
 * problem, what the audit finds and the report it ends in, so this is the
 * method behind numbers they have already seen. It opened the sheet for a
 * day, in the reference's client-logo slot, where the coverage grid stood
 * from 2026-11-30. The engines keep their makers and crawler tokens, so that
 * grid's job rides along.
 *
 * IT LEADS WITH THE RESULT (the rhythm pass, 2026-12-04, Josh: "The site
 * feels too boring and uniform", then "build"). The totals, 5 of 25 against
 * 17, stand over their own columns as the largest figures on the page, and
 * the five engines' rows under them are the proof. Until then the totals
 * were one 15px sentence under the table, the punchline after the evidence.
 * The totals carry each column's name and key, so the table's head row went.
 *
 * Every mark is read from SAMPLE_ROWS, the category question's runs: the
 * client in cobalt, the bright note on light, and its top competitor stepping
 * down to slate (CLAUDE.md, "Absence has two directions"). Those rows also
 * make the share-of-voice table, so the panel cannot disagree with the report.
 * Illustrative, and labelled so. A real <ul> of text, every count in the HTML.
 */

const RIVAL = SAMPLE_COMPETITORS[0];

const ROWS = RUNS.engines.map((engine) => {
  // lib/home.ts fails the build if an engine has no row.
  const row = SAMPLE_ROWS.find((r) => r.engine === engine.sample)!;
  return { ...engine, you: row.you, rival: row.competitor, runs: row.runs };
});

const sum = (key: "you" | "rival" | "runs") => ROWS.reduce((total, row) => total + row[key], 0);
const YOU_TOTAL = sum("you");
const RIVAL_TOTAL = sum("rival");
const RUNS_TOTAL = sum("runs");

/* The marks scale with the screen: 14px on a phone, 22px from 1280px (fixed
   past it since the Attio and Profound pass, 2026-12-03; 30px before). */
const MARK = "clamp(14px, 1.72vw, 22px)";
const GAP = "clamp(4px, 0.4vw, 6px)";

/* One column template for the totals and every row, so a total stands over
   its own column of marks. */
const COLUMNS = "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-8 xl:gap-x-[3vw]";
const ROW_GRID = `grid gap-y-4 ${COLUMNS} lg:items-center`;

function Runs({
  name,
  engine,
  named,
  runs,
  tone,
  delay,
}: {
  name: string;
  engine: string;
  named: number;
  runs: number;
  tone: "light" | "slate";
  delay: number;
}) {
  return (
    <div className="min-w-0">
      {/* The totals carry the name from lg; below it, each strip does. */}
      <p className="mb-2 truncate text-[12.5px] font-semibold text-ink-faint lg:sr-only">{name}</p>
      <div className="flex items-center gap-3 lg:gap-4">
        <RunStrip
          named={named}
          runs={runs}
          tone={tone}
          size={MARK}
          gap={GAP}
          animate
          delay={delay}
          label={`${engine} named ${name} in ${named} of ${runs} runs`}
        />
        <span className="whitespace-nowrap font-mono text-[12.5px] tabular-nums text-ink">
          {`${named} of ${runs}`}
        </span>
      </div>
    </div>
  );
}

/** A column's total: its business and key, then the count of runs that
    named it, large. Cobalt for the client, slate for its rival, as their
    marks are. */
function Total({
  name,
  named,
  tone,
  index,
}: {
  name: string;
  named: number;
  tone: "light" | "slate";
  index: number;
}) {
  return (
    <div className="reveal min-w-0" style={{ "--i": index } as React.CSSProperties}>
      <p className="flex min-w-0 items-center gap-2 text-[13.5px] font-semibold text-ink-soft">
        <RunStrip named={1} runs={1} tone={tone} size={10} label={false} />
        <span className="truncate">{name}</span>
      </p>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span
          className={`display display-light text-[clamp(64px,8.1vw,104px)] leading-[0.92] ${
            tone === "light" ? "text-cobalt" : "text-slate"
          }`}
        >
          {named}
        </span>
        <span className="text-[15px] text-ink-soft">{`of ${RUNS_TOTAL} runs`}</span>
      </p>
    </div>
  );
}

export default function RunPanel() {
  return (
    /* On the page itself since 2026-12-04 (Josh: "remove the segmenting /
       carding of the graphics. and have them fit more seamlessly onto the
       page"): no card and no rules between rows; the rows share one grid,
       so the alignment carries the table. A card on the night before.

       Each row fills its own marks as it comes into view (`data-fill` on
       the row, BarFill), so the engines light one after another down the
       table as it scrolls up the screen; they all filled at once until the
       rhythm pass. The figure keeps `data-fill` too: BarFill marks it as
       soon as it shows, and motion.spec.ts reads that as the sign the
       island is listening. */
    <figure data-fill className={`grid ${COLUMNS}`}>
      <figcaption className="min-w-0 lg:self-end">
        <span className="block text-[13.5px] font-semibold text-ink-faint">{RUNS.questionLabel}</span>
        <span className="mt-2 block font-mono text-[16px] leading-snug text-ink">{SAMPLE_QUERY}</span>
        <span className="mt-3 block text-[13px] text-ink-faint">{SAMPLE_LABEL}</span>
      </figcaption>

      <div className="mt-10 grid grid-cols-2 gap-x-4 lg:contents">
        <Total name={SAMPLE_CLIENT} named={YOU_TOTAL} tone="light" index={0} />
        <Total name={RIVAL} named={RIVAL_TOTAL} tone="slate" index={1} />
      </div>

      <ul className="mt-8 lg:col-span-3 lg:mt-[clamp(32px,3.4vw,48px)]">
        {ROWS.map((row) => (
          <li key={row.name} data-fill className={`${ROW_GRID} py-[clamp(14px,1.4vw,20px)]`}>
            <div className="min-w-0">
              <p className="text-[17px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                {row.name}
              </p>
              <p className="mt-1 text-[13px] text-ink-faint">
                {row.maker}
                {/* One span per token, so a token never breaks at its hyphen. */}
                <span className="ml-2 font-mono text-[11px] text-ink-soft">
                  {row.bots.map((bot, i) => (
                    <span key={bot} className="whitespace-nowrap">
                      {i < row.bots.length - 1 ? `${bot}, ` : bot}
                    </span>
                  ))}
                </span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 lg:contents">
              {/* The client's marks a beat before the rival's. */}
              <Runs name={SAMPLE_CLIENT} engine={row.name} named={row.you} runs={row.runs} tone="light" delay={0} />
              <Runs name={RIVAL} engine={row.name} named={row.rival} runs={row.runs} tone="slate" delay={140} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
