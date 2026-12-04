import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Eyebrow from "@/components/Eyebrow";
import PageSchema from "@/components/PageSchema";
import ReportTour, { type TourStep } from "@/components/ReportTour";
import {
  CitationsBody,
  CoverBody,
  ExcerptsBody,
  FactSheetBody,
  FixListBody,
  JourneyBody,
  LedgerBody,
  MatrixBody,
  MethodBody,
  RetrievalBody,
  ShareBody,
  VisibilityBody,
  engineProse,
} from "@/components/ReportSections";
import { EYEBROW_GAP, HEAD_SPLIT, SECTION_X } from "@/lib/layout";
import {
  SAMPLE_BY_ENGINE,
  SAMPLE_BY_TYPE,
  SAMPLE_CITATIONS,
  SAMPLE_CLIENT,
  SAMPLE_CYCLE,
  SAMPLE_FACT_FINDINGS,
  SAMPLE_FIXES,
  SAMPLE_MATRIX,
  SAMPLE_SHARE,
} from "@/lib/sample";
import { crumb } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sample AI Visibility Report",
  description:
    "Walk the whole report: mention rate by engine, share of model, the buying-journey split, cited sources, fact-sheet contradictions and verbatim answers.",
  path: "/sample-report/",
});

/**
 * THE REPORT, AS THE PDF (Josh, 2026-12-01: "have the visual be a persistent
 * graphic of the sample report starting with the top of the first page, with
 * it being annotated / notes on the sides of the graphic talking about each
 * section", then "make the page the blue, and have the graphic white / make
 * the sample audit look like an actual pdf and actual areport though. Remove
 * scroll snapping"). The blue went on 2026-12-03 ("return the sample report
 * page to the same theme and colours as the other pages. The complete blue
 * feels weird"), so the page is white like every other, and the report sits
 * on a viewer panel inside it ("the white on white looks weird", the same
 * day), grey at first and then navy ("make the backgorudn around the sample
 * report be ark blue"). On the panel, the report is a white PDF from the top
 * of its cover to its fix list, and the notes beside each page say what it
 * answers and how to read it (components/ReportTour.tsx).
 *
 * Before that (2026-09-16, "show the reader the page") the page walked the
 * sections as separate blocks, copy on the left and the section's card on
 * the right. The notes keep that walkthrough's approved copy. New, for Josh's
 * sign-off (website-plan §6): the cover's two notes, the ledger's and the fix
 * list's right-hand notes, and everything printed on the pages themselves
 * that the cards did not carry (headings, ledes, captions, figure notes).
 *
 * The figures are the illustrative cycle in lib/sample.ts: 100 questions on
 * five engines at five runs, 2,500 answers, one business that is named when a
 * buyer already knows it and almost never when the buyer describes a problem.
 * Every sentence on a page that carries a number computes it from there, and
 * every page carries the illustrative label; nothing here is a real client.
 *
 * Sections 1 to 7 and the two appendices are the measurement report. The
 * retrieval checks and the fix list are what the audit adds on top.
 */

const n = (value: number) => value.toLocaleString("en-US");
const pct = (part: number, whole: number) => Math.round((part / whole) * 100);
/** A count that opens a sentence is spelled out, the way a report sets it. */
const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const opening = (value: number) => WORDS[value] ?? n(value);

const RATE = pct(SAMPLE_CYCLE.named, SAMPLE_CYCLE.answers);
const URGENT = SAMPLE_FACT_FINDINGS.filter((f) => f.severity === "Urgent").length;

/* The facts the ledes cite, each read off the dataset rather than typed. */
const byNamed = [...SAMPLE_BY_ENGINE].sort((a, b) => b.named - a.named);
const MOST = byNamed[0].engine;
const LEAST = byNamed[byNamed.length - 1].engine;

const YOU_SHARE = SAMPLE_SHARE.find((row) => row.you)!;
const TOP_SHARE = SAMPLE_SHARE[0];

const typeRate = (type: string) => {
  const row = SAMPLE_BY_TYPE.find((r) => r.type === type)!;
  return pct(row.named, row.answers);
};

const YOU_ROW = SAMPLE_MATRIX.find((row) => row.you)!;
const RIVAL_ROW = SAMPLE_MATRIX.find((row) => row.name === TOP_SHARE.name)!;
const GAPS = SAMPLE_BY_ENGINE.map((engine, i) => ({
  engine: engine.engine,
  rival: RIVAL_ROW.byEngine[i],
  you: YOU_ROW.byEngine[i],
}));
const AHEAD_EVERYWHERE = GAPS.every((gap) => gap.rival > gap.you);
const WIDEST = [...GAPS].sort((a, b) => b.rival - b.you - (a.rival - a.you))[0];

const shareOf = (...types: string[]) =>
  Math.round(
    SAMPLE_CITATIONS.byType
      .filter((row) => types.some((type) => row.type.startsWith(type)))
      .reduce((sum, row) => sum + row.share, 0) * 100,
  );
const OWNED = SAMPLE_CITATIONS.top.find((row) => row.you)!;

const TOP_FINDING = SAMPLE_FACT_FINDINGS[0];

const STEPS: readonly TourStep[] = [
  {
    id: "cover",
    title: "How much was measured",
    body: `Before any rate, the cover counts what was measured: ${n(SAMPLE_CYCLE.questions)} questions on ${SAMPLE_CYCLE.engines} engines, ${SAMPLE_CYCLE.runs} runs each, ${n(SAMPLE_CYCLE.answers)} answers read.`,
    aside: `Every figure in the report counts answers. ${RATE}% means ${n(SAMPLE_CYCLE.named)} of the ${n(SAMPLE_CYCLE.answers)} answers named the business.`,
    cover: true,
    page: <CoverBody />,
  },
  {
    id: "visibility",
    title: "How often you come up",
    body: "The headline rate, and the same rate split by engine. It counts answers. People, searches and traffic are outside it.",
    aside:
      "A rise means the engines named you more often than last cycle. It does not claim that caused visits or sales.",
    label: "Section 1",
    heading: "AI visibility",
    lede: `${SAMPLE_CLIENT} was named in ${n(SAMPLE_CYCLE.named)} of the ${n(SAMPLE_CYCLE.answers)} answers this cycle, a mention rate of ${RATE}%. ${engineProse(MOST)} named it most often and ${engineProse(LEAST)} least.`,
    page: <VisibilityBody />,
  },
  {
    id: "share",
    title: "Your share of the conversation",
    body: "Of every brand mention in your category, how many were you. Visibility measures whether you appear. Share measures how crowded the answers are.",
    aside:
      "The two can move in opposite directions: an engine that goes from naming three businesses to six leaves your presence intact and your share smaller.",
    label: "Section 2",
    heading: "Share of model",
    lede: `The answers named a business ${n(SAMPLE_CYCLE.mentions)} times in all. ${SAMPLE_CLIENT} holds ${pct(YOU_SHARE.mentions, SAMPLE_CYCLE.mentions)}% of those mentions and ${TOP_SHARE.name} holds ${pct(TOP_SHARE.mentions, SAMPLE_CYCLE.mentions)}%.`,
    page: <ShareBody />,
  },
  {
    id: "journey",
    title: "Where in the buying journey you appear",
    body: "The same answers, tagged by what the buyer was doing. This is usually the section that changes what a business does next.",
    aside:
      "A single blended number hides this: a business can look moderately present everywhere when it is near-universal at one end of the journey and absent at the other.",
    label: "Section 3",
    heading: "Visibility by question type",
    lede: `The rate depends on what the buyer asks. ${SAMPLE_CLIENT} is named in ${typeRate("Brand")}% of answers to brand questions and ${typeRate("Problem-aware")}% of answers to problem-aware questions.`,
    page: <JourneyBody />,
  },
  {
    id: "engines",
    title: "Which engines name which brands",
    body: "Every tracked brand against every engine, on identical questions. When engines disagree, they are reading different sources.",
    aside:
      "Competitors are measured by the same method in the same cycle, so the columns are directly comparable. Naming a brand is not an endorsement by the engine or by us.",
    label: "Section 4",
    heading: "Brands by engine",
    lede: `${TOP_SHARE.name} is named more often than ${SAMPLE_CLIENT} on ${AHEAD_EVERYWHERE ? `all ${SAMPLE_CYCLE.engines} engines` : "most engines"}. The widest gap is on ${engineProse(WIDEST.engine)}: ${WIDEST.rival} mentions to ${WIDEST.you}.`,
    page: <MatrixBody />,
  },
  {
    id: "sources",
    title: "Where the engines got their information",
    body: "The domains cited across the cycle, and how much of it was your own site. For most businesses the answer is: almost none of it.",
    aside:
      "This reports which sources were cited and how often. A citation says nothing about a source's quality or accuracy.",
    label: "Section 5",
    heading: "Cited sources",
    lede: `The engines cited ${SAMPLE_CITATIONS.domains} domains ${n(SAMPLE_CITATIONS.total)} times. Editorial and directory sites carry ${shareOf("Editorial", "Directory")}% of all citations, and ${SAMPLE_CLIENT}'s own site carries ${pct(OWNED.citations, SAMPLE_CITATIONS.total)}%.`,
    page: <CitationsBody />,
  },
  {
    id: "fact-sheet",
    title: "Statements that contradict the fact sheet",
    body: "You sign a fact sheet before the cycle runs. Every answer is read against it, and a finding is a checkable fact stated differently.",
    aside:
      "Severity ranks each error by what it would cost a buyer who believed it. The five marks show which engines carried it.",
    label: "Section 6",
    heading: "Fact-sheet contradictions",
    lede: `The answers contain ${SAMPLE_FACT_FINDINGS.length} statements that contradict the fact sheet ${SAMPLE_CLIENT} signed, ${URGENT} of them urgent. The most common appeared in ${n(TOP_FINDING.answers)} answers on ${TOP_FINDING.engines.filter(Boolean).length} of the ${SAMPLE_CYCLE.engines} engines.`,
    page: <FactSheetBody />,
  },
  {
    id: "excerpts",
    title: "What the engines said",
    body: "Verbatim excerpts, chosen by a fixed rule so the examples stay comparable from cycle to cycle. Every answer is in the export.",
    aside:
      "The rule is printed in the appendix: earliest mention, latest mention, first answer naming nobody. Nothing here was picked to flatter or alarm.",
    label: "Section 7",
    heading: "Verbatim excerpts",
    lede: "Three answers from the cycle, selected by the rule in Appendix B and quoted as the engines wrote them.",
    page: <ExcerptsBody />,
  },
  {
    id: "retrieval",
    title: "What blocks retrieval on your own site",
    body: "The audit adds the part you control: whether the engines can reach your pages, read them without JavaScript, and find you on the sources they cite.",
    aside:
      "A crawler blocked at the firewall caps every number above it, which is why this is checked first and fixed first.",
    label: "Section 8",
    heading: "Retrieval checks",
    lede: "Whether the engines can reach and read the site, and whether the business appears on the sources they cite. One check fails: the firewall serves GPTBot and PerplexityBot a challenge page.",
    page: <RetrievalBody />,
  },
  {
    id: "ledger",
    title: "The citation ledger",
    body: "Every domain the engines cited, ranked, with the answer each citation came from in the export. So you can check any claim about sources yourself.",
    aside: `A domain's share is its citations out of all ${n(SAMPLE_CITATIONS.total)} the engines made this cycle.`,
    label: "Appendix A",
    heading: "Citation ledger",
    lede: `The ${SAMPLE_CITATIONS.top.length} most-cited of the ${SAMPLE_CITATIONS.domains} domains. The full ledger, with the answer behind every citation, is in the export.`,
    page: <LedgerBody />,
  },
  {
    id: "method",
    title: "How this was measured",
    body: "The window, the geography, the question set, and what each term means. The appendix exists so the rest of the report can be argued with.",
    aside:
      "These systems are non-deterministic, so the same question can return a different answer tomorrow. That is why every question runs five times and every figure counts the answers read.",
    label: "Appendix B",
    heading: "Method",
    lede: "How the cycle was run, and what each term in this report means.",
    page: <MethodBody />,
  },
  {
    id: "fix-list",
    title: "The prioritized fix list",
    body: "The full audit closes with fixes ordered by what moves AI answers. Each one ties back to a finding in the data.",
    aside: "Each fix says where the work happens: on your site, off it, or in your content.",
    label: "Recommendations",
    heading: "Fix list",
    lede: `${opening(SAMPLE_FIXES.length)} fixes, in the order the evidence ranks them. Each one ties back to a finding in this report.`,
    page: <FixListBody />,
  },
];

export default function SampleReport() {
  return (
    <>
      <PageSchema
        meta={metadata}
        path="/sample-report/"
        trail={[crumb("/sample-report/")]}
      />

      <section className={`${SECTION_X} ${HEAD_SPLIT} pb-12 pt-14 md:pb-[60px] md:pt-[68px]`}>
        <div className="min-w-0">
          <Eyebrow>Sample report</Eyebrow>
          {/* The inner pages' common size (2026-12-03, "everything feels
              slightly too large"): it led the report by too much. */}
          <h1 className={`display ${EYEBROW_GAP} max-w-[17ch] text-[clamp(34px,4.4vw,96px)] leading-[1.03] text-ink text-pretty`}>
            The whole report, before you pay for one
          </h1>
        </div>
        <p className="max-w-[54ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft">
          {`Every section, built from the same query set we would run for you. The
          figures below are one illustrative cycle for ${SAMPLE_CLIENT}, a
          fictional client.`}
        </p>
      </section>

      <ReportTour steps={STEPS} />

      <Cta
        heading="Want yours?"
        sub={`The audit runs your customers' questions on the same ${SAMPLE_CYCLE.engines} engines, ${SAMPLE_CYCLE.runs} times each. It ends with a ranked fix list and a walkthrough call.`}
      />
    </>
  );
}
