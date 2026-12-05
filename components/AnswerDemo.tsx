import RunStrip from "./RunStrip";
import { PROBLEM, RUNS } from "@/lib/home";
import {
  SAMPLE_ANSWER,
  SAMPLE_CLIENT,
  SAMPLE_COMPETITORS,
  SAMPLE_LABEL,
  SAMPLE_ROWS,
} from "@/lib/sample";

/**
 * THE ANSWER DEMO (2026-12-04). Josh, of the all-navy home: "Needs either
 * texture, or some like graphics / demos or something ... the whole thing
 * just feels too bland and unprofessional", and of the three directions
 * offered he chose "Product demos", the engines named in our own chips (no
 * logos). Profound is as dark as we are; what keeps it from bland is its
 * product filling the screen. So under "Your customers are asking AI for
 * recommendations." the page shows one: a customer's question, the answer an
 * engine gives, and the audit reading it.
 *
 * ON THE PAGE ITSELF, no window (Josh, the same day: "remove the segmenting
 * / carding of the graphics. and have them fit more seamlessly onto the
 * page"). It first stood in a well with a hairline, a sidebar ruled off and
 * the audit's card floating over its corner. Now the parts sit on the night
 * with nothing round them, held together by alignment alone: the questions
 * customers ask in a column on the left, the open one marked by a Sky line;
 * the engines, the question and the answer beside it; and along the foot
 * what the audit reads off it, the verdict for this answer and the same
 * question's five runs. No fill, no border, no rule.
 *
 * It replaced QuestionBubbles, the six questions in a grid of bubbles. Every
 * word is server-rendered: the answer is SAMPLE_ANSWER (lib/sample.ts, which
 * checks it against the run counts), the strips are SAMPLE_ROWS, and the
 * label is SAMPLE_LABEL. No engine's logo or interface is drawn: the parts
 * are ours, in the site's shapes.
 *
 * THE ONE ORCHESTRATED MOMENT on the page (globals.css, "The answer demo"):
 * as the demo scrolls in, the question rises, the answer streams down, the
 * names are marked in turn and the verdict and the five runs arrive, all on
 * one scroll timeline and done before any of it reaches the upper part of
 * the screen, where copy must be at full strength (motion.spec.ts). The
 * strips' marks fill once they are in view, as the run panel's do. Reduced
 * motion, no scroll timelines or no JavaScript: the finished demo, still.
 */

const ROW = SAMPLE_ROWS.find((r) => r.engine === SAMPLE_ANSWER.engine)!;
const RIVAL = SAMPLE_COMPETITORS[0];

/* The open conversation: the customer question about agencies, the one the
   illustrative cycle measured. */
const ASKED = (() => {
  const found = PROBLEM.questions.find((q) => q.who === "Agencies");
  if (!found) throw new Error("AnswerDemo: lib/home.ts has no Agencies question to open");
  return found;
})();

/** The answer as plain runs and named businesses, so each name can be marked. */
function segments(): { text: string; named: number | null }[] {
  const out: { text: string; named: number | null }[] = [];
  let rest: string = SAMPLE_ANSWER.text;
  SAMPLE_ANSWER.named.forEach((name, k) => {
    const at = rest.indexOf(name);
    out.push({ text: rest.slice(0, at), named: null }, { text: name, named: k });
    rest = rest.slice(at + name.length);
  });
  out.push({ text: rest, named: null });
  return out;
}

function Tally({ name, named, tone }: { name: string; named: number; tone: "light" | "slate" }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3">
      <span className="truncate text-[13.5px] text-ink-soft">{name}</span>
      <RunStrip
        named={named}
        runs={ROW.runs}
        tone={tone}
        size={13}
        gap={4}
        animate
        delay={tone === "light" ? 500 : 700}
        label={`${SAMPLE_ANSWER.engine} named ${name} in ${named} of ${ROW.runs} runs`}
      />
      <span className="w-[48px] whitespace-nowrap text-right font-mono text-[12px] tabular-nums text-ink-soft">
        {`${named} of ${ROW.runs}`}
      </span>
    </li>
  );
}

export default function AnswerDemo() {
  return (
    <figure className="answer-demo">
      {/* Three columns from 1280px: the questions, the conversation, and
          the audit's readout in the right margin beside the answer, like a
          note on it. Below that the readout goes under the verdict. */}
      <div className="answer-window grid gap-x-14 gap-y-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_300px]">
        {/* The questions customers ask, the open one marked by a Sky line.
            From 1024px; a phone gets the open conversation alone. */}
        <div className="hidden lg:block">
          <p className="pb-4 text-[12.5px] font-semibold text-ink-faint">Questions customers ask</p>
          <ul className="flex flex-col gap-1">
            {PROBLEM.questions.map((item) => {
              const open = item === ASKED;
              return (
                <li key={item.q} className={`py-2 pl-4 ${open ? "answer-open" : ""}`}>
                  {/* The open one in full; the rest to one line, as a list
                      of chats shows them. Each is whole in the HTML. */}
                  <span className={`block text-[13.5px] leading-[1.4] ${open ? "text-ink" : "truncate text-ink-faint"}`}>
                    {item.q}
                  </span>
                  <span className="mt-0.5 block text-[12px] text-ink-faint">{item.who}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0">
          {/* The engine on show among the five the audit asks, and which run. */}
          <div className="flex items-center justify-between gap-4">
            <ul className="flex min-w-0 items-center gap-1.5 overflow-hidden">
              {RUNS.engines.map((engine) => {
                const on = engine.sample === SAMPLE_ANSWER.engine;
                return (
                  <li
                    key={engine.name}
                    className={
                      on
                        ? "heel shrink-0 bg-sky-pale px-3 py-1 text-[12.5px] font-semibold text-ink"
                        : "hidden shrink-0 px-2 py-1 text-[12.5px] text-ink-faint md:block"
                    }
                  >
                    {engine.name}
                  </li>
                );
              })}
            </ul>
            <span className="shrink-0 font-mono text-[12px] text-ink-faint">
              {`run ${SAMPLE_ANSWER.run} of ${ROW.runs}`}
            </span>
          </div>

          <p className="answer-ask ml-auto mt-8 max-w-[34ch] rounded-[18px_18px_18px_0] bg-sky-pale px-4 py-2.5 text-[15px] leading-[1.45] text-ink">
            {ASKED.q}
          </p>

          <p className="answer-text mt-6 max-w-[62ch] text-[16px] leading-[1.7] text-ink-soft">
            {segments().map((part, i) =>
              part.named === null ? (
                part.text
              ) : (
                <mark key={i} className="answer-name" style={{ "--k": part.named } as React.CSSProperties}>
                  {part.text}
                </mark>
              ),
            )}
          </p>

          <p className="answer-sources mt-5 flex flex-wrap items-center gap-2 text-[12.5px] text-ink-faint">
            <span className="mr-1">Sources</span>
            {SAMPLE_ANSWER.cited.map((domain) => (
              <span key={domain} className="heel border border-line-dark px-2.5 py-0.5 font-mono text-[11.5px] text-ink-soft">
                {domain}
              </span>
            ))}
          </p>

          {/* What the audit reads off this answer. */}
          <div className="answer-verdict mt-12 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
              <RunStrip named={1} runs={1} size={10} label={false} />
              {SAMPLE_CLIENT}
            </p>
            <p className="heel bg-risk-bg px-2.5 py-0.5 text-[12.5px] font-semibold text-risk">
              Not named in this answer
            </p>
          </div>
        </div>

        {/* And the same question's five runs on this engine: in the right
            margin beside the answer from 1280px, under the verdict below. */}
        <div data-fill className="answer-card max-w-[320px] lg:col-start-2 xl:col-start-3 xl:row-start-1 xl:max-w-none xl:self-center">
          <p className="text-[12.5px] font-semibold text-ink-faint">
            {`Five runs of this question, ${SAMPLE_ANSWER.engine}`}
          </p>
          <ul className="mt-3 flex flex-col gap-2.5">
            <Tally name={SAMPLE_CLIENT} named={ROW.you} tone="light" />
            <Tally name={RIVAL} named={ROW.competitor} tone="slate" />
          </ul>
        </div>
      </div>

      <figcaption className="mt-10 text-[13px] text-ink-faint">{SAMPLE_LABEL}</figcaption>
    </figure>
  );
}
