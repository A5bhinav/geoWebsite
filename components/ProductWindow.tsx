import Icon, { type IconName } from "./Icon";
import Plume from "./Plume";
import RunStrip from "./RunStrip";
import {
  SAMPLE_BY_ENGINE,
  SAMPLE_CLIENT,
  SAMPLE_CYCLE,
  SAMPLE_FACT_FINDINGS,
  SAMPLE_FIXES,
  SAMPLE_GRID,
  SAMPLE_LABEL,
} from "@/lib/sample";

/**
 * THE HERO'S PRODUCT WINDOW (the sky rework, 2026-11-30): the report's
 * Questions screen, rising out of the fold's sky panel where the reference
 * sets its product screenshot. It is the product's most characteristic view:
 * each question a customer asks, run five times on each engine, with the runs
 * that named the business filled. One look says what the audit measures and
 * why five runs, which is the claim + artifact rule at the top of the page.
 *
 * Real HTML, not a picture: a <table> of real text, so every figure is in the
 * exported page with JavaScript off and a crawler reads the same numbers a
 * buyer sees. It reads the illustrative cycle in lib/sample.ts (SAMPLE_GRID)
 * and says so in the sidebar under the client's name, where a real workspace
 * shows its own (CLAUDE.md, "Sample data honesty").
 *
 * The two cursors are the reference's floating labels, each naming what it
 * points at: the fix list the report ends on, and the walkthrough call. They
 * carried the founders' names until the founders' section left the home
 * (2026-11-30), when a name with no one behind it would only puzzle a
 * visitor. Decoration, so aria-hidden; both things are named in words below.
 * From xl the window leaves 130px each side for them.
 *
 * Below md the sidebar and three engine columns go: a phone gets the
 * questions with ChatGPT, Gemini and the total, which still tells the story.
 */

const NAV: readonly { label: string; icon: IconName; count?: number; on?: boolean }[] = [
  { label: "Overview", icon: "report" },
  { label: "Questions", icon: "quote", count: SAMPLE_CYCLE.questions, on: true },
  { label: "Engines", icon: "rate", count: SAMPLE_CYCLE.engines },
  { label: "Competitors", icon: "rivals" },
  { label: "Sources", icon: "source" },
  { label: "Accuracy", icon: "flag", count: SAMPLE_FACT_FINDINGS.length },
  { label: "Crawlers", icon: "crawler" },
  { label: "Fix list", icon: "list", count: SAMPLE_FIXES.length },
];

/** Engine columns a phone keeps (ChatGPT and Gemini); the rest are md and up. */
const PHONE_COLUMNS = new Set([0, 2]);

const RUNS_PER_ROW = SAMPLE_CYCLE.runs * SAMPLE_CYCLE.engines;

function Cursor({ fill, className }: { fill: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 20" width="16" height="20" className={className} aria-hidden="true">
      <path
        d="M1.5 1.5v14.2l3.9-3.6 2.6 6.1 2.4-1-2.6-6h5.6Z"
        fill={fill}
        stroke="#fff"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProductWindow() {
  return (
    <figure className="relative mx-auto w-full max-w-[1100px] text-left xl:max-w-[min(1100px,calc(100%_-_260px))]">
      <div className="grid overflow-hidden rounded-t-[18px] border border-white/70 bg-white shadow-[var(--shadow-float)] md:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[216px_minmax(0,1fr)]">
        {/* ---- Sidebar ---------------------------------------------------- */}
        <aside className="hidden bg-night px-4 pb-10 pt-5 text-white md:block">
          <div className="flex items-center gap-3 px-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.08]">
              <Plume u={5} tone="dark" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">{SAMPLE_CLIENT}</span>
              <span className="mt-0.5 block text-[10.5px] leading-snug text-white/60">{SAMPLE_LABEL}</span>
            </span>
          </div>
          <p className="mt-7 px-2 text-[11px] font-medium text-white/50">The audit</p>
          <ul className="mt-2 flex flex-col gap-0.5">
            {NAV.map((item) => (
              <li
                key={item.label}
                className={`flex items-center gap-2.5 rounded-[9px] px-2.5 py-[7px] text-[12.5px] ${
                  item.on ? "bg-white/[0.09] text-white" : "text-white/70"
                }`}
              >
                <Icon name={item.icon} size={15} className="shrink-0" />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.count !== undefined && (
                  <span className="font-mono text-[10.5px] tabular-nums text-white/50">{item.count}</span>
                )}
              </li>
            ))}
          </ul>
        </aside>

        {/* ---- The Questions screen --------------------------------------- */}
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink">
                <Icon name="quote" size={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-[14.5px] font-semibold text-ink">Questions</span>
                <span className="block truncate text-[12px] text-ink-faint">
                  {`${SAMPLE_CYCLE.questions} questions, five runs on each engine`}
                </span>
                {/* The sidebar carries the label from md up. */}
                <span className="block text-[11px] text-ink-faint md:hidden">{SAMPLE_LABEL}</span>
              </span>
            </div>
            <div aria-hidden="true" className="hidden shrink-0 items-center gap-2 sm:flex">
              <span className="heel border border-line-dark px-3 py-1.5 text-[12px] font-semibold text-ink">
                Download report
              </span>
              <span className="heel bg-sky-pale px-3 py-1.5 text-[12px] font-semibold text-ink">
                Book walkthrough
              </span>
            </div>
          </div>

          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="text-[11.5px] text-ink-faint">
                <th scope="col" className="w-[42%] px-4 py-2.5 font-medium sm:px-6 md:w-[36%]">
                  Question
                </th>
                {SAMPLE_BY_ENGINE.map((e, i) => (
                  <th
                    key={e.engine}
                    scope="col"
                    className={`px-1.5 py-2.5 font-medium ${PHONE_COLUMNS.has(i) ? "" : "hidden md:table-cell"}`}
                  >
                    {e.engine}
                  </th>
                ))}
                <th scope="col" className="w-[22%] whitespace-nowrap px-4 py-2.5 text-right font-medium sm:px-6 md:w-[12%]">
                  Named
                </th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_GRID.map((row) => {
                const named = row.byEngine.reduce((sum, n) => sum + n, 0);
                return (
                  <tr key={row.q} className="border-t border-line">
                    <td className="px-4 py-3 sm:px-6">
                      <span className="block truncate font-mono text-[12px] text-ink">{row.q}</span>
                      <span className="mt-0.5 block text-[11px] text-ink-faint">{row.type}</span>
                    </td>
                    {row.byEngine.map((n, i) => (
                      <td
                        key={SAMPLE_BY_ENGINE[i].engine}
                        className={`px-1 py-3 sm:px-1.5 ${PHONE_COLUMNS.has(i) ? "" : "hidden md:table-cell"}`}
                      >
                        <RunStrip
                          named={n}
                          size={6}
                          label={`${SAMPLE_BY_ENGINE[i].engine}: named in ${n} of ${SAMPLE_CYCLE.runs} runs`}
                        />
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-[12px] tabular-nums text-ink sm:px-6">
                      {`${named} of ${RUNS_PER_ROW}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* The reference's floating labels: a pill outside the window, its
          cursor pointing in. "Fix list" at the sidebar's Fix list row, the
          page the report ends on; "Walkthrough" at the button that books it.
          Decoration, so aria-hidden. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-88px] top-[330px] hidden items-start xl:flex"
      >
        <span className="heel mt-3.5 bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white shadow-[var(--shadow-pill)]">
          Fix list
        </span>
        <Cursor fill="#7fa6d9" className="-scale-x-100" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-116px] top-[40px] hidden items-start xl:flex"
      >
        <Cursor fill="#0d1b2e" />
        <span className="heel mt-3.5 bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-white shadow-[var(--shadow-pill)]">
          Walkthrough
        </span>
      </div>
    </figure>
  );
}
