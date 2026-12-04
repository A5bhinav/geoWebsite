import { Lockup } from "./Plume";
import RunStrip from "./RunStrip";
import { FINDING_CHIP, type FindingTone } from "./FindingsPanel";
import {
  SAMPLE_BY_ENGINE,
  SAMPLE_BY_TYPE,
  SAMPLE_CITATIONS,
  SAMPLE_CLIENT,
  SAMPLE_CYCLE,
  SAMPLE_EXCERPTS,
  SAMPLE_FACT_FINDINGS,
  SAMPLE_FIXES,
  SAMPLE_GRID,
  SAMPLE_MATRIX,
  SAMPLE_METHOD,
  SAMPLE_SHARE,
  SAMPLE_SOURCES,
} from "@/lib/sample";
import { BRAND } from "@/lib/site";

/**
 * The pages of the sample report, set the way the PDF prints them (Josh,
 * 2026-12-01: "make the sample audit look like an actual pdf and actual
 * report"). Each export is the body of one page of the /sample-report tour
 * (ReportTour.tsx): the cover, eight sections, two appendices and the
 * recommended fixes. ReportTour sets the page around each body: the running
 * head, the section label, the heading and lede, and the folio.
 *
 * A page is a fixed sheet, US Letter at 680 by 880 px, scaled whole to fit
 * its column (`--tour-zoom`, globals.css), the way a PDF viewer scales a
 * page. So every size in here is a fixed pixel of the sheet, figures and
 * tables are numbered and captioned, and each figure says what it counts.
 * Below 768px the sheet gives up its fixed size and reflows to the phone.
 *
 * Server components with no SVG: every bar is a div and every figure is text
 * beside its bar, so all of it is in the exported HTML with JavaScript off.
 * Every figure is computed from the one illustrative cycle in lib/sample.ts;
 * nothing here is a real client.
 */

const pct = (part: number, whole: number) => Math.round((part / whole) * 100);
const n = (value: number) => value.toLocaleString("en-US");

/** The tables say "AI Overviews"; a sentence says the product's name. */
export const engineProse = (engine: string) =>
  engine === "AI Overviews" ? "Google AI Overviews" : engine;

/* The client is the bright note; the businesses beating it step down through
   the navy ramp, per the comparison rule in CLAUDE.md. */
const SHARE_FILL = ["bg-ink", "bg-accent", "bg-slate", "bg-cobalt", "bg-track"];

export const SEVERITY_TONE: Record<string, FindingTone> = {
  Urgent: "risk",
  High: "caution",
  Medium: "note",
  Low: "note",
};

const URGENT = SAMPLE_FACT_FINDINGS.filter((f) => f.severity === "Urgent").length;

function Caption({ children }: { children: React.ReactNode }) {
  return <figcaption className="text-[11px] font-semibold text-ink">{children}</figcaption>;
}

/** What a figure counts, under it: a document's figure note. */
function FigureNote({ children }: { children: React.ReactNode }) {
  return <p className="mt-2.5 text-[10px] leading-[1.5] text-ink-faint">{children}</p>;
}

const TH = "py-2 text-[10px] font-semibold text-ink-faint";

/** Page 1: the title block, who it is for, and the cycle at a glance. */
export function CoverBody() {
  const facts = [
    { term: "Prepared for", value: SAMPLE_CLIENT },
    { term: "Prepared by", value: BRAND },
    { term: "Measurement window", value: SAMPLE_CYCLE.window },
    { term: "Question set", value: SAMPLE_CYCLE.questionSet },
  ];
  const glance = [
    { label: "Questions", value: n(SAMPLE_CYCLE.questions) },
    { label: "Engines", value: String(SAMPLE_CYCLE.engines) },
    { label: "Runs per question", value: String(SAMPLE_CYCLE.runs) },
    { label: "Answers read", value: n(SAMPLE_CYCLE.answers) },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <Lockup u={5} size={15} className="text-ink" />
      <h3 className="display mt-[72px] text-[46px] leading-[1.02] text-ink md:mt-[112px]">
        AI Visibility Audit
      </h3>
      <p className="mt-3 text-[19px] font-medium tracking-[-0.015em] text-ink">{SAMPLE_CLIENT}</p>

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-line-dark pt-5">
        {facts.map((fact) => (
          <div key={fact.term} className="min-w-0">
            <dt className="text-[10px] font-semibold text-ink-faint">{fact.term}</dt>
            <dd className="mt-1 text-[12px] text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 md:mt-auto">
        <p className="text-[11px] font-semibold text-ink">At a glance</p>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
          {glance.map((figure) => (
            <div key={figure.label} className="border-t border-line-dark pt-2.5">
              <dt className="text-[10px] font-semibold text-ink-faint">{figure.label}</dt>
              <dd className="mt-1.5 text-[26px] font-light leading-none tracking-[-0.04em] text-ink tabular-nums">
                {figure.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[13.5px] leading-[1.6] text-ink">
          {`${SAMPLE_CLIENT} was named in `}
          <strong className="font-semibold">
            {`${n(SAMPLE_CYCLE.named)} of ${n(SAMPLE_CYCLE.answers)} answers`}
          </strong>
          {`. It holds ${pct(SAMPLE_CYCLE.named, SAMPLE_CYCLE.mentions)}% of every brand mention in its category, and ${SAMPLE_FACT_FINDINGS.length} statements contradict its fact sheet, ${URGENT} of them urgent.`}
        </p>
      </div>
    </div>
  );
}

/** Section 1: the headline rate, then the same rate by engine. */
/* One question of each type from the hero's grid, in the order the types
   run: every row of Figure 2 sits where its type lands in Figure 4. */
const GRID_BY_TYPE = SAMPLE_GRID.filter(
  (row, i) => SAMPLE_GRID.findIndex((other) => other.type === row.type) === i,
);

export function VisibilityBody() {
  return (
    <div>
      <figure>
        <Caption>{`Figure 1. Mention rate by engine, of ${n(SAMPLE_BY_ENGINE[0].answers)} answers each`}</Caption>
        <ul className="mt-2.5 border-t border-ink">
          {SAMPLE_BY_ENGINE.map((row, i) => (
            <li
              key={row.engine}
              style={{ "--stagger": `${i * 70}ms` } as React.CSSProperties}
              className="grid grid-cols-[96px_minmax(0,1fr)_38px_58px] items-center gap-3 border-b border-line py-2 text-[12px]"
            >
              <span className="text-ink">{row.engine}</span>
              <span aria-hidden="true" className="block h-[7px] overflow-hidden bg-track">
                <span
                  className="bar-fill block h-full bg-cobalt"
                  style={{ width: `${pct(row.named, row.answers)}%` }}
                />
              </span>
              <span className="text-right font-semibold tabular-nums text-ink">
                {`${pct(row.named, row.answers)}%`}
              </span>
              <span className="text-right tabular-nums text-ink-faint">{`${row.named}/${row.answers}`}</span>
            </li>
          ))}
        </ul>
      </figure>

      {/* The rate, one question at a time: the five-run marker, the
          product's unit (CLAUDE.md, "Own the device"). SAMPLE_GRID reads
          SAMPLE_ROWS for its category row, so the two can never disagree. */}
      <figure className="mt-7">
        <Caption>Figure 2. Runs naming the business, one question of each type</Caption>
        {/* On a phone the five engine columns need more room than the page
            has, so the table scrolls sideways there, as Table 1 does. */}
        <div className="mt-2.5 overflow-x-auto">
          <table className="w-full min-w-[520px] table-fixed border-collapse text-[11.5px]">
            <thead>
              <tr className="border-y border-ink">
                <th scope="col" className={`${TH} w-[34%] text-left`}>
                  Question
                </th>
                {SAMPLE_BY_ENGINE.map((engine) => (
                  <th key={engine.engine} scope="col" className={`${TH} px-1 text-center leading-tight`}>
                    {engine.engine}
                  </th>
                ))}
                <th scope="col" className={`${TH} w-[11%] text-right`}>
                  Named
                </th>
              </tr>
            </thead>
            <tbody>
              {GRID_BY_TYPE.map((row) => (
                <tr key={row.q} className="border-b border-line">
                  <th scope="row" className="py-1.5 pr-2 text-left font-normal">
                    <span className="block truncate text-ink">{row.q}</span>
                    <span className="block text-[10px] text-ink-faint">{row.type}</span>
                  </th>
                  {row.byEngine.map((named, i) => (
                    <td key={SAMPLE_BY_ENGINE[i].engine} className="px-1 py-1.5 text-center">
                      <RunStrip
                        named={named}
                        size={6}
                        label={`${SAMPLE_BY_ENGINE[i].engine}: named in ${named} of ${SAMPLE_CYCLE.runs} runs`}
                      />
                    </td>
                  ))}
                  <td className="py-1.5 text-right tabular-nums text-ink">
                    {`${row.byEngine.reduce((sum, v) => sum + v, 0)}/${SAMPLE_CYCLE.runs * SAMPLE_CYCLE.engines}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <FigureNote>
          {`Each mark is one run of the question, filled where the answer named ${SAMPLE_CLIENT}.`}
        </FigureNote>
      </figure>
    </div>
  );
}

/** Section 2: one bar, split by who got named. */
export function ShareBody() {
  return (
    <figure>
      <Caption>Figure 3. Share of model</Caption>
      {/* A hairline between segments: the third competitor and the client
          are a point apart, and two tints alone read as a tie. */}
      <div aria-hidden="true" className="mt-3 flex h-7 gap-[2px] overflow-hidden">
        {SAMPLE_SHARE.map((row, i) => (
          <span
            key={row.name}
            className={SHARE_FILL[i] ?? "bg-track"}
            style={{ width: `${(row.mentions / SAMPLE_CYCLE.mentions) * 100}%` }}
          />
        ))}
      </div>
      <table className="mt-5 w-full border-collapse text-[12px]">
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className={`${TH} text-left`}>
              Brand
            </th>
            <th scope="col" className={`${TH} text-right`}>
              Mentions
            </th>
            <th scope="col" className={`${TH} w-16 text-right`}>
              Share
            </th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE_SHARE.map((row, i) => (
            <tr key={row.name} className="border-b border-line">
              <th scope="row" className="py-2.5 text-left font-normal">
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 ${SHARE_FILL[i] ?? "bg-track"}`} />
                  <span className={row.you ? "font-semibold text-ink" : "text-ink"}>{row.name}</span>
                </span>
              </th>
              <td className="py-2.5 text-right tabular-nums text-ink-soft">{n(row.mentions)}</td>
              <td className="py-2.5 text-right font-semibold tabular-nums text-ink">
                {`${pct(row.mentions, SAMPLE_CYCLE.mentions)}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <FigureNote>
        {`Every brand mention in the ${n(SAMPLE_CYCLE.answers)} answers, ${n(SAMPLE_CYCLE.mentions)} in all. One answer can name several businesses.`}
      </FigureNote>
    </figure>
  );
}

/** Section 3: the split that explains the headline rate. */
export function JourneyBody() {
  return (
    <figure>
      <Caption>Figure 4. Mention rate by question type</Caption>
      <ul className="mt-2.5 border-t border-ink">
        {SAMPLE_BY_TYPE.map((row, i) => (
          <li
            key={row.type}
            style={{ "--stagger": `${i * 70}ms` } as React.CSSProperties}
            className="border-b border-line py-3"
          >
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[12.5px] font-semibold text-ink">{row.type}</p>
              <p className="tabular-nums text-[12px] text-ink-soft">
                <span className="font-semibold text-ink">{`${pct(row.named, row.answers)}%`}</span>
                {`, ${row.named} of ${row.answers}`}
              </p>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-ink-faint">{`“${row.example}”`}</p>
            <span aria-hidden="true" className="mt-2 block h-[7px] overflow-hidden bg-track">
              <span
                className="bar-fill block h-full bg-cobalt"
                style={{ width: `${pct(row.named, row.answers)}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <FigureNote>
        Each question is tagged by what the buyer was doing when they asked it, from naming the
        business to describing a problem.
      </FigureNote>
    </figure>
  );
}

/** Section 4: the same mentions, brand by engine. */
export function MatrixBody() {
  const you = SAMPLE_MATRIX.find((row) => row.you)!;
  const rival = SAMPLE_MATRIX.find((row) => row.name === SAMPLE_SHARE[0].name)!;
  return (
    <div>
      <MatrixTable />
      {/* Head to head with the most-named competitor. Each bar is a share of
          that engine's answers, on the full track, never scaled to the
          longest bar: the empty track is the finding. The client is the
          bright note and the competitor steps down to slate (CLAUDE.md,
          "Absence has two directions"). */}
      <figure className="mt-6">
        <Caption>{`Figure 5. ${you.name} and ${rival.name}, by engine`}</Caption>
        <ul className="mt-2.5 border-t border-ink">
          {SAMPLE_BY_ENGINE.map((engine, i) => (
            <li
              key={engine.engine}
              style={{ "--stagger": `${i * 70}ms` } as React.CSSProperties}
              className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 border-b border-line py-1.5"
            >
              <span className="text-[12px] text-ink">{engine.engine}</span>
              <span className="flex flex-col gap-1">
                {[
                  { row: you, fill: "bg-cobalt", text: "text-ink" },
                  { row: rival, fill: "bg-slate", text: "text-ink-soft" },
                ].map(({ row, fill, text }) => (
                  <span key={row.name} className="grid grid-cols-[minmax(0,1fr)_30px] items-center gap-3">
                    <span aria-hidden="true" className="block h-[6px] overflow-hidden bg-track">
                      <span
                        className={`bar-fill block h-full ${fill}`}
                        style={{ width: `${pct(row.byEngine[i], engine.answers)}%` }}
                      />
                    </span>
                    <span className={`text-right text-[10.5px] tabular-nums ${text}`}>{row.byEngine[i]}</span>
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
        <ul className="mt-2.5 flex gap-5 text-[10.5px] text-ink-soft">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 bg-cobalt" />
            {you.name}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 bg-slate" />
            {rival.name}
          </li>
        </ul>
        <FigureNote>{`Mentions out of each engine's ${n(SAMPLE_BY_ENGINE[0].answers)} answers.`}</FigureNote>
      </figure>
    </div>
  );
}

function MatrixTable() {
  return (
    <figure>
      <Caption>Table 1. Brand mentions by engine</Caption>
      <div className="mt-2.5 overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-[12px]">
          <thead>
            <tr className="border-y border-ink">
              <th scope="col" className={`${TH} pr-2 text-left`}>
                Brand
              </th>
              {SAMPLE_BY_ENGINE.map((engine) => (
                <th key={engine.engine} scope="col" className={`${TH} px-1.5 text-right`}>
                  {engine.engine}
                </th>
              ))}
              <th scope="col" className={`${TH} pl-1.5 text-right`}>
                All five
              </th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_MATRIX.map((row) => {
              const total = row.byEngine.reduce((sum, value) => sum + value, 0);
              return (
                <tr key={row.name} className={`border-b border-line ${row.you ? "bg-cobalt/[0.05]" : ""}`}>
                  <th
                    scope="row"
                    className={`py-2 pr-2 text-left ${row.you ? "font-semibold text-ink" : "font-normal text-ink-soft"}`}
                  >
                    {row.name}
                  </th>
                  {row.byEngine.map((value, i) => (
                    <td
                      key={SAMPLE_BY_ENGINE[i].engine}
                      className={`px-1.5 py-2 text-right tabular-nums ${row.you ? "text-ink" : "text-ink-soft"}`}
                    >
                      {value}
                    </td>
                  ))}
                  <td
                    className={`py-2 pl-1.5 text-right font-semibold tabular-nums ${row.you ? "text-cobalt" : "text-ink"}`}
                  >
                    {n(total)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/** Section 5: what the engines were reading while they answered. */
export function CitationsBody() {
  const owned = SAMPLE_CITATIONS.top.find((row) => row.you);
  const most = SAMPLE_CITATIONS.top[0].citations;
  return (
    <div>
      <figure>
        <Caption>Figure 6. Most-cited domains</Caption>
        <ul className="mt-2.5 border-t border-ink">
          {SAMPLE_CITATIONS.top.map((row, i) => (
            <li
              key={row.domain}
              style={{ "--stagger": `${i * 70}ms` } as React.CSSProperties}
              className="grid grid-cols-[148px_minmax(0,1fr)_44px] items-center gap-3 border-b border-line py-2 text-[12px]"
            >
              <span className={row.you ? "font-semibold text-ink" : "text-ink"}>{row.domain}</span>
              <span aria-hidden="true" className="block h-[7px] overflow-hidden bg-track">
                <span
                  className={`bar-fill block h-full ${row.you ? "bg-cobalt" : "bg-ink"}`}
                  style={{ width: `${pct(row.citations, most)}%` }}
                />
              </span>
              <span className="text-right tabular-nums text-ink-soft">{n(row.citations)}</span>
            </li>
          ))}
        </ul>
        <FigureNote>{`Citations across the cycle, of ${n(SAMPLE_CITATIONS.total)} to ${SAMPLE_CITATIONS.domains} domains.`}</FigureNote>
      </figure>

      <figure className="mt-7">
        <Caption>Figure 7. Citations by source type</Caption>
        <div aria-hidden="true" className="mt-3 flex h-5 gap-[2px] overflow-hidden">
          {SAMPLE_CITATIONS.byType.map((row, i) => (
            <span
              key={row.type}
              className={SHARE_FILL[i] ?? "bg-track"}
              style={{ width: `${row.share * 100}%` }}
            />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] text-ink-soft">
          {SAMPLE_CITATIONS.byType.map((row, i) => (
            <li key={row.type} className="flex items-center gap-2">
              <span aria-hidden="true" className={`h-2 w-2 ${SHARE_FILL[i] ?? "bg-track"}`} />
              {`${row.type} ${Math.round(row.share * 100)}%`}
            </li>
          ))}
        </ul>
        {owned && (
          <FigureNote>
            {`${SAMPLE_CLIENT}'s own site, ${owned.domain}, was cited ${owned.citations} times: ${pct(owned.citations, SAMPLE_CITATIONS.total)}% of all citations.`}
          </FigureNote>
        )}
      </figure>
    </div>
  );
}

/** Section 6: contradictions of the fact sheet, by consequence. */
export function FactSheetBody() {
  return (
    <figure>
      <Caption>Table 2. Statements that contradict the fact sheet</Caption>
      <table className="mt-2.5 w-full border-collapse text-[12px]">
        <thead>
          <tr className="border-y border-ink">
            <th scope="col" className={`${TH} text-left`}>
              Statement
            </th>
            <th scope="col" className={`${TH} px-2 text-left`}>
              Engines
            </th>
            <th scope="col" className={`${TH} px-2 text-right`}>
              Answers
            </th>
            <th scope="col" className={`${TH} text-right`}>
              Severity
            </th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE_FACT_FINDINGS.map((finding) => (
            <tr key={finding.statement} className="border-b border-line">
              <th scope="row" className="py-3 pr-2 text-left font-normal leading-[1.4] text-ink">
                {finding.statement}
              </th>
              <td className="px-2 py-3">
                <span className="flex items-center gap-1">
                  {finding.engines.map((seen, i) => (
                    <span
                      key={SAMPLE_BY_ENGINE[i].engine}
                      aria-hidden="true"
                      className={`h-1.5 w-3.5 ${seen ? "bg-ink" : "bg-track"}`}
                    />
                  ))}
                  <span className="sr-only">
                    {`Seen on ${finding.engines.filter(Boolean).length} of ${SAMPLE_CYCLE.engines} engines.`}
                  </span>
                </span>
              </td>
              <td className="px-2 py-3 text-right tabular-nums text-ink-soft">{n(finding.answers)}</td>
              <td className="py-3 text-right">
                <span
                  className={`heel inline-block whitespace-nowrap px-2.5 py-0.5 text-[10.5px] font-semibold ${FINDING_CHIP[SEVERITY_TONE[finding.severity] ?? "note"]}`}
                >
                  {finding.severity}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <FigureNote>
        {`Engines, in order: ${SAMPLE_BY_ENGINE.map((row) => engineProse(row.engine)).join(", ")}. A filled mark means the statement appeared on that engine. Answers count every answer that carried it, of ${n(SAMPLE_CYCLE.answers)}.`}
      </FigureNote>
    </figure>
  );
}

/** Section 7: the answers themselves, picked by rule rather than by hand. */
export function ExcerptsBody() {
  return (
    <ol>
      {SAMPLE_EXCERPTS.map((excerpt, i) => (
        <li key={excerpt.rule} className="border-t border-line py-4 first:border-t-ink first:pt-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <p className="text-[11px] font-semibold text-ink">{`Excerpt ${i + 1}. ${excerpt.rule}`}</p>
            <p className="text-[10.5px] text-ink-faint">{`${engineProse(excerpt.engine)}, ${excerpt.run}`}</p>
          </div>
          <p className="mt-1 text-[10.5px] text-ink-faint">{`Question: “${excerpt.question}”, ${excerpt.type}`}</p>
          <blockquote className="mt-2.5 border-l-2 border-sky pl-3.5 text-[12.5px] leading-[1.6] text-ink">
            {`“${excerpt.text}”`}
          </blockquote>
          <p className="mt-2 text-[10.5px] leading-[1.5] text-ink-soft">{excerpt.note}</p>
          <p className="mt-0.5 text-[10px] text-ink-faint">{`Cited: ${excerpt.cited}`}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * Section 8: what the audit adds about the reader's own site. A FLAGGED
 * FAILURE (CLAUDE.md, "Absence has two directions"): each result carries a
 * status chip, and the blocked crawler is risk-tinted, the treatment the
 * home's findings give it.
 */
const RETRIEVAL_CHECKS: readonly { label: string; result: string; status: string; tone: FindingTone }[] = [
  {
    label: "AI crawlers can read the site",
    result: "GPTBot and PerplexityBot get a challenge page",
    status: "Fails",
    tone: "risk",
  },
  {
    label: "Listed on the sources AI cites",
    result: `On ${SAMPLE_SOURCES.listed} of the ${SAMPLE_SOURCES.cited} best-agency lists the engines cite`,
    status: "Partial",
    tone: "caution",
  },
  {
    label: "Content readable without JavaScript",
    result: "Pages render their text with JavaScript off",
    status: "Passes",
    tone: "ok",
  },
];

export function RetrievalBody() {
  return (
    <figure>
      <Caption>Table 3. Retrieval checks</Caption>
      <table className="mt-2.5 w-full border-collapse text-[12px]">
        <thead>
          <tr className="border-y border-ink">
            <th scope="col" className={`${TH} text-left`}>
              Check
            </th>
            <th scope="col" className={`${TH} px-2 text-left`}>
              Result
            </th>
            <th scope="col" className={`${TH} text-right`}>
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {RETRIEVAL_CHECKS.map((check) => (
            <tr key={check.label} className="border-b border-line">
              <th scope="row" className="py-3 pr-2 text-left font-semibold leading-[1.4] text-ink">
                {check.label}
              </th>
              <td className="px-2 py-3 leading-[1.45] text-ink-soft">{check.result}</td>
              <td className="py-3 text-right">
                <span
                  className={`heel inline-block whitespace-nowrap px-2.5 py-0.5 text-[10.5px] font-semibold ${FINDING_CHIP[check.tone]}`}
                >
                  {check.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <FigureNote>
        Checked on the live site during the measurement window, as each engine&apos;s crawler.
      </FigureNote>
    </figure>
  );
}

/** Appendix A: every domain, so a claim about sources can be checked. */
export function LedgerBody() {
  return (
    <figure>
      <Caption>{`Table 4. Citation ledger, top ${SAMPLE_CITATIONS.top.length} of ${SAMPLE_CITATIONS.domains} domains`}</Caption>
      <div className="mt-2.5 overflow-x-auto">
        <table className="w-full min-w-[400px] border-collapse text-[12px]">
          <thead>
            <tr className="border-y border-ink">
              <th scope="col" className={`${TH} pr-2 text-left`}>
                Domain
              </th>
              <th scope="col" className={`${TH} px-1.5 text-left`}>
                Type
              </th>
              <th scope="col" className={`${TH} px-1.5 text-right`}>
                Citations
              </th>
              <th scope="col" className={`${TH} px-1.5 text-right`}>
                Answers
              </th>
              <th scope="col" className={`${TH} pl-1.5 text-right`}>
                Share
              </th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_CITATIONS.top.map((row) => (
              <tr key={row.domain} className={`border-b border-line ${row.you ? "bg-cobalt/[0.05]" : ""}`}>
                <th
                  scope="row"
                  className={`py-2.5 pr-2 text-left ${row.you ? "font-semibold text-ink" : "font-normal text-ink"}`}
                >
                  {row.domain}
                </th>
                <td className="px-1.5 py-2.5 text-ink-faint">{row.type}</td>
                <td className="px-1.5 py-2.5 text-right tabular-nums text-ink-soft">{n(row.citations)}</td>
                <td className="px-1.5 py-2.5 text-right tabular-nums text-ink-soft">{n(row.answers)}</td>
                <td className="py-2.5 pl-1.5 text-right tabular-nums text-ink-soft">
                  {`${((row.citations / SAMPLE_CITATIONS.total) * 100).toFixed(1)}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <FigureNote>
        {`Share is a domain's citations out of all ${n(SAMPLE_CITATIONS.total)}. Answers counts the answers that cited the domain at least once.`}
      </FigureNote>
    </figure>
  );
}

/** Appendix B: the terms, the window, and what the numbers cannot say. */
export function MethodBody() {
  const rows = [
    { term: "Window", value: SAMPLE_CYCLE.window },
    { term: "Geography", value: SAMPLE_CYCLE.geography },
    { term: "Question set", value: SAMPLE_CYCLE.questionSet },
    {
      term: "Runs",
      value: `${SAMPLE_CYCLE.runs} per question, per engine, so ${n(SAMPLE_CYCLE.answers)} answers`,
    },
    ...SAMPLE_METHOD,
  ];
  return (
    <figure>
      <Caption>Table 5. Terms and settings</Caption>
      <dl className="mt-2.5 border-t border-ink">
        {rows.map((row) => (
          <div
            key={row.term}
            className="grid gap-1 border-b border-line py-2.5 @[480px]:grid-cols-[132px_minmax(0,1fr)] @[480px]:gap-4"
          >
            <dt className="text-[11px] font-semibold text-ink">{row.term}</dt>
            <dd className="text-[12px] leading-[1.55] text-ink-soft">{row.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** The audit's last page: the fixes, in the order the evidence ranks them,
    and what happens next (the walkthrough the audit ends with). */
export function FixListBody() {
  return (
    <div>
      <FixList />
      <div className="mt-8 bg-sky-pale px-4 py-3.5">
        <p className="text-[11px] font-semibold text-ink">Next step</p>
        <p className="mt-1 text-[12px] leading-[1.6] text-ink-soft">
          The walkthrough call takes these fixes in order, with the evidence for each.
        </p>
      </div>
    </div>
  );
}

function FixList() {
  return (
    <ol className="border-t border-ink">
      {SAMPLE_FIXES.map((item, i) => (
        <li key={item.fix} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 border-b border-line py-4">
          <span className="pt-0.5 text-[12px] font-semibold tabular-nums text-cobalt">{i + 1}</span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
              <p className="min-w-0 max-w-[36ch] text-[14px] font-semibold leading-[1.35] text-ink">{item.fix}</p>
              <span className="heel whitespace-nowrap bg-note-bg px-2.5 py-0.5 text-[10.5px] font-semibold text-note">
                {item.where}
              </span>
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.6] text-ink-soft">{item.why}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
