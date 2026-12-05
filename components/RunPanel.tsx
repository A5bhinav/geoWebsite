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

const ROW_GRID = "grid gap-x-8 gap-y-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:items-center xl:gap-x-[3vw]";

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
      {/* The column heads carry the name from lg; below it, each strip does. */}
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

function Key({ name, tone }: { name: string; tone: "light" | "slate" }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <RunStrip named={1} runs={1} tone={tone} size={10} label={false} />
      <span className="truncate">{name}</span>
    </span>
  );
}

export default function RunPanel() {
  return (
    /* On the page itself since 2026-12-04 (Josh: "remove the segmenting /
       carding of the graphics. and have them fit more seamlessly onto the
       page"): no card and no rules between rows; the rows share one grid,
       so the alignment carries the table. A card on the night before.
       `data-fill` lets BarFill fill the marks in turn as it comes into
       view. */
    <figure data-fill>
      <figcaption className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <span className="min-w-0">
          <span className="block text-[13.5px] font-semibold text-ink-faint">
            {RUNS.questionLabel}
          </span>
          <span className="mt-2 block font-mono text-[16px] leading-snug text-ink">
            {SAMPLE_QUERY}
          </span>
        </span>
        <span className="text-[13px] text-ink-faint">{SAMPLE_LABEL}</span>
      </figcaption>

      <div
        aria-hidden="true"
        className={`${ROW_GRID} mt-[clamp(28px,3vw,43px)] hidden pb-3 text-[13.5px] font-semibold text-ink-faint lg:grid`}
      >
        <span>Engine</span>
        <Key name={SAMPLE_CLIENT} tone="light" />
        <Key name={RIVAL} tone="slate" />
      </div>

      <ul className="mt-4 lg:mt-0">
        {ROWS.map((row, r) => (
          <li key={row.name} className={`${ROW_GRID} py-[clamp(14px,1.4vw,20px)]`}>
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
              {/* Row by row, the client's marks a beat before the rival's. */}
              <Runs name={SAMPLE_CLIENT} engine={row.name} named={row.you} runs={row.runs} tone="light" delay={r * 160} />
              <Runs name={RIVAL} engine={row.name} named={row.rival} runs={row.runs} tone="slate" delay={r * 160 + 80} />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[15px] font-semibold leading-[1.5] text-ink">
        {`${SAMPLE_CLIENT} was named in ${YOU_TOTAL} of ${RUNS_TOTAL} runs. ${RIVAL} was named in ${RIVAL_TOTAL}.`}
      </p>
    </figure>
  );
}
