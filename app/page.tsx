import type { Metadata } from "next";
import Link from "next/link";
import ActionLink from "@/components/ActionLink";
import ActionPair from "@/components/ActionPair";
import AnswerDemo from "@/components/AnswerDemo";
import AnswerField from "@/components/AnswerField";
import Check from "@/components/Check";
import Cta from "@/components/Cta";
import FaqSection from "@/components/FaqSection";
import FindingsTour from "@/components/FindingsTour";
import HeroReport from "@/components/HeroReport";
import JsonLd from "@/components/JsonLd";
import PageSchema from "@/components/PageSchema";
import RunPanel from "@/components/RunPanel";
import RunStrip from "@/components/RunStrip";
import StatTile from "@/components/StatTile";
import StepNotes from "@/components/StepNotes";
import {
  AUDIT_FAQS,
  CLOSING,
  DELIVERABLES,
  FIELD,
  HERO,
  PRICE,
  PROBLEM,
  RUNS,
  STEPS,
} from "@/lib/home";
import {
  ACT_BOTTOM,
  ACT_TOP,
  SECTION_IN_BOTTOM,
  SECTION_IN_TOP,
  SECTION_TOP,
  SECTION_X,
  TYPE,
} from "@/lib/layout";
import { AUDIT_SCHEMA_DESCRIPTION } from "@/lib/offers";
import { service } from "@/lib/schema";
import { PROBLEM_STATS } from "@/lib/stats";
import {
  AUDIT_PRICE_USD,
  AUDIT_TITLE,
  BRAND,
  CALL_CTA,
  CALL_HREF,
  EMAIL,
  PRICING,
} from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: `${BRAND}: the AI visibility audit for your business`,
  description: `We audit how ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews answer your customers, then hand you a ranked fix list. ${PRICING.audit}, one-time.`,
  path: "/",
  absoluteTitle: true,
});

/* Every section head is one stack on the column's left edge: the heading,
   then its copy under it, as Attio and Profound set theirs (2026-12-03). */
const HEAD = "reveal max-w-[640px]";
const H2 = `${TYPE.h2} text-ink text-balance`;
const LEDE = `${TYPE.lede} mt-4 max-w-[52ch] text-ink-soft`;

/* The room around each section, in acts (the rhythm pass, 2026-12-04;
   lib/layout.ts): close together inside an act, a long pause where the next
   one starts. OPENS starts an act, CLOSES ends one, IN is between. */
const OPENS = `${SECTION_X} ${ACT_TOP} ${SECTION_IN_BOTTOM}`;
const IN = `${SECTION_X} ${SECTION_IN_TOP} ${SECTION_IN_BOTTOM}`;
const CLOSES = `${SECTION_X} ${SECTION_IN_TOP} ${ACT_BOTTOM}`;

/**
 * THE HOME PAGE. Rebuilt 2026-11-29 to sell the audit (website-plan §2), and
 * re-laid out 2026-11-30 in the sky rework (Josh: "Overhaul the current
 * design, imitating the site of the screenshots attached and when rebuilding
 * use the principles you just established").
 *
 * The order is the story a first-time visitor needs, each section using only
 * what the ones above it have said (Josh, 2026-12-03: "check the UI order
 * sanity"). Each slot keeps the reference's composition, with Sable's own
 * content in it:
 *   fold        what it is: its centred hero, and under it the product,
 *               the report itself, three pages of the PDF standing on the
 *               page (HeroReport)
 *   problem     why it matters: one customer's question, answered by an AI
 *               without the client, with the audit reading it (AnswerDemo)
 *   evidence    how much: the big statement over the cited figures, two of
 *               them drawn (StatTile)
 *   the tour    what the audit finds and what you get: each finding beside
 *               the sample report's page that answers it, the fix list last
 *               (FindingsTour)
 *   runs        how it is measured: one question run five times on each of
 *               the five engines, its totals first and large (RunPanel)
 *   the field   the whole sample audit: every answer a mark, lit where it
 *               named the client, by what the customer asked (AnswerField)
 *   steps       what happens after you pay: the four real steps down one
 *               line, each across from a picture of its artifact (StepNotes)
 *   pricing     what it costs: the audit as the lead card, the Ongoing GEO
 *               plans as one range beside it
 *   then the buying questions, and the close. The
 *   founders' section left the home on 2026-11-30 (Josh); the founders are
 *   on /about.
 *
 * THE RHYTHM PASS (2026-12-04, Josh: "The site feels too boring and
 * uniform. brainstorm ways to make scrolling it not as boring and
 * repetitiv", then "build"). Every section had the same shape, sat the same
 * 192px from the next, and stayed inside the column, so the page beat one
 * even rhythm. Now the sections fall into three acts, close together inside
 * an act and a long pause between: the problem (the answer demo and the
 * figures), the audit (the tour, the runs, the field and the steps), and
 * buying (the price, the questions and the close). The run panel leads
 * with its totals, the field is the one graphic wider than the column, and
 * the steps read down a line where every other section reads across.
 *
 * The principles from the 2026-11-30 audit hold throughout: no label over a
 * heading that restates it, no `·` strings, no arrows on buttons, no coloured
 * phrase in a headline, no "X, not Y" sentences, mono only for machine output,
 * every product figure computed from lib/sample.ts and labelled illustrative
 * where it renders.
 *
 * The look since 2026-12-03 draws on Attio and Profound (Josh: "I really
 * like Attio and profound. Please draw more inspiration from those"): one
 * fixed column, headings at fixed sizes far smaller than before, compact
 * buttons, every head on the left edge, the report in a viewer that fades
 * into the page. Sections are told apart by the room between them. Their
 * frame of hairlines (rails, rules between sections, grids of shared lines)
 * lasted one night: Josh, 2026-12-04, "revert the profound segmenting thing.
 * That seems uniquely theres and imitating it would feel too unoriginal".
 * Nothing pins. Things fade and rise in as they arrive (globals.css,
 * "Arrival").
 *
 * PRODUCT DEMOS (2026-12-04). Josh: "The entire thing being navy blue feels
 * too bland. Needs either texture, or some like graphics / demos or
 * something", and he chose demos over texture. So the sections show the
 * work instead of describing it in cards: the answer demo, the drawn
 * figures, the tour of the report and the steps' windows. The engines are
 * named in our chips, never shown by their logos.
 *
 * Copy lives in lib/home.ts; figures in lib/sample.ts and lib/stats.ts. Every
 * word is server-rendered, the FAQ answers included, so the page reads the
 * same to a crawler with JavaScript off as it does to a buyer.
 */
export default function Home() {
  return (
    <>
      {/* No breadcrumb: the home page is the root of every trail. */}
      <PageSchema meta={metadata} path="/" />
      {/* The audit as a Service with its Offer, because the price is visible
          on this page. Same name and description as /pricing's node. */}
      <JsonLd
        data={service({
          name: AUDIT_TITLE,
          description: AUDIT_SCHEMA_DESCRIPTION,
          priceUsd: AUDIT_PRICE_USD,
        })}
      />

      {/* ---- THE FOLD ------------------------------------------------------
          What it is, in five things and about 45 words: the terms in a pill,
          a six-word headline in two lines, one line, the pair, and the proof
          line. Then the product: the report itself, three pages of the PDF
          standing on the page, their foot fading into it (2026-12-04; in a
          well, a viewer of the deep night, from 2026-12-03). It sat on a
          dawn sky that
          brightened behind the report until Josh, the same night: "the blue
          section below it the fact taht it's visible on the initial screen
          makes it feel like disconnected and weird". The headline is 52px,
          two lines, fixed past 1280px ("how big the title text is. The other
          ones are way smaller and cleaner"; Profound sets 48px, Attio 64px
          in one line); it was 64px at 1440 and 85px at 1920.

          "recommended by AI." sets at 341px at 40px, wider than the column of
          a 320–390px phone, so below sm the size follows the screen (9.5vw,
          30–40px) and both lines hold down to a 320px screen. The copy
          arrives line by line and the report rises after it (globals.css,
          "Arrival"). */}
      <section className={`${SECTION_X} pt-[clamp(56px,7vw,104px)]`}>
        <div className="hero-copy flex flex-col items-center text-center">
          <a
            href="#pricing"
            className="heel border border-line-dark bg-paper-dim px-3.5 py-1.5 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {HERO.terms}
          </a>

          <h1 className="display mt-6 text-[clamp(30px,9.5vw,40px)] leading-[1.06] text-ink sm:text-[clamp(40px,4.1vw,52px)]">
            <span className="block">{HERO.heading}</span>
            <span className="block">{HERO.headingAccent}</span>
          </h1>

          <p className="mt-5 max-w-[42ch] text-[clamp(16px,1.3vw,18px)] leading-[1.55] text-ink-soft text-pretty">
            {HERO.lede}
          </p>

          <ActionPair align="center" className="mt-8 w-full max-w-[400px] sm:max-w-none" />

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14px] font-medium text-ink-soft">
            <RunStrip named={5} tone="dark" size={8} label={false} />
            {HERO.proof}
          </p>
        </div>

        <div className="hero-frame mt-10 md:mt-12">
          <HeroReport />
        </div>
      </section>

      {/* ---- WHY IT MATTERS: one customer's question, answered ------------
          The answer demo (2026-12-04, Josh: "the whole thing just feels too
          bland and unprofessional", and he chose product demos), open on
          the page with no window round it ("remove the segmenting / carding
          of the graphics"): the questions customers ask, one asked and the
          answer naming three competitors and leaving the client out, and the
          audit's readout of the same question's five runs beside it.
          The page's one orchestrated moment: it assembles as it scrolls in
          (globals.css, "The answer demo"). The six questions sat here as a
          grid of bubbles until then.

          ACT ONE, the problem: this and the figures under it. */}
      <section className={`${SECTION_X} ${SECTION_TOP} ${SECTION_IN_BOTTOM}`}>
        <div className={HEAD}>
          <h2 className={H2}>{PROBLEM.heading}</h2>
        </div>
        <div className="mt-12 md:mt-14">
          <AnswerDemo />
        </div>
      </section>

      {/* ---- HOW MUCH: the statement over three cited figures -------------
          The figure that leads is drawn as well as stated (2026-12-04): 45%
          as 45 of 100 marks, beside its words, and "3× fewer" as nine marks
          over three. The projection stays words: nothing measured to draw.
          It closes act one. */}
      <section className={CLOSES}>
        <h2 className="reveal max-w-[34ch] text-[clamp(22px,2.4vw,30px)] font-normal leading-[1.3] tracking-[-0.02em] text-ink text-pretty">
          {PROBLEM.body}
        </h2>
        {/* The two drawn figures share a row, the one that leads wider; the
            projection runs under them as one strip. */}
        <div className="mt-12 grid gap-x-16 gap-y-14 md:mt-14 md:grid-cols-2 lg:grid-cols-12">
          {PROBLEM_STATS.map((stat, i) => (
            <div
              key={stat.source + stat.value}
              className={`reveal ${
                i === 0 ? "md:col-span-2 lg:col-span-7" : stat.chart ? "lg:col-span-5" : "lg:col-span-12"
              }`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <StatTile stat={stat} wide={i === 0} strip={!stat.chart} />
            </div>
          ))}
        </div>
      </section>

      {/* ACT TWO stands on the deep night, blended in from the navy over
          about a screen centred on the act break (globals.css, "The home's
          grounds", 2026-12-04, Josh: "try 5 but make it a smoother
          transtiion of colour than hard"). */}
      <div className="act act-audit">
        {/* ---- WHAT THE AUDIT FINDS, AS THE REPORT SHOWS IT -------------------
            The findings tour (2026-12-04): each finding a tab, the sample
            report's own page beside it, and the fix list last. It took the
            place of six rows of copy and the two showcase cards that followed
            them (the visibility page and the fix list), so the page shows each
            figure once.

            ACT TWO, the audit: this, the runs, the field and the steps. */}
        <section className={OPENS}>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className={HEAD}>
              <h2 className={H2}>{DELIVERABLES.heading}</h2>
              <p className={LEDE}>{DELIVERABLES.body}</p>
            </div>
            <Link
              href={DELIVERABLES.link.href}
              className="reveal btn btn-soft px-4 py-[8px] text-[14.5px]"
            >
              {DELIVERABLES.link.label}
            </Link>
          </div>
          <div className="mt-10 md:mt-12">
            <FindingsTour />
          </div>
        </section>

        {/* ---- HOW IT IS MEASURED: the five runs ------------------------------
            One question, five runs on each of the five engines, drawn large
            (2026-12-03, the home benchmark). It opened the page, in the
            reference's client-logo slot, until Josh read the page in order the
            same night: "Does it make sense to go from the intial page to five
            engines five runs each? ... the user doesn't know what that means".
            So it comes once the visitor knows the problem, what the audit
            finds and the report it ends in: the method behind the numbers they
            have just seen, before the steps and the price.

            The panel leads with its totals, 5 of 25 against 17, set large over
            their columns (the rhythm pass). It is too tall to fade in as one
            block: its totals arrive, and each engine's row fills its marks as
            it comes into view. */}
        <section className={IN}>
          <div className={HEAD}>
            <h2 className={H2}>{RUNS.heading}</h2>
            <p className={LEDE}>{RUNS.lede}</p>
          </div>
          <div className="mt-12 md:mt-14">
            <RunPanel />
          </div>
        </section>

        {/* ---- WHERE AI NAMES YOU: the whole sample audit --------------------
            The step up from one question to the whole audit (the rhythm pass,
            2026-12-04): the sample's 2,500 answers, one mark each, lit where
            they named the client, in five blocks by what the customer asked.
            The field is wider than the column (AnswerField), so this section
            has no gutter of its own: the head and the closing line keep the
            column's edge, and the field takes the window. */}
        <section className={`${SECTION_IN_TOP} ${SECTION_IN_BOTTOM}`}>
          <div className={SECTION_X}>
            <div className={HEAD}>
              <h2 className={H2}>{FIELD.heading}</h2>
              <p className={LEDE}>{FIELD.lede}</p>
            </div>
          </div>
          <div className="mt-12 md:mt-14">
            <AnswerField />
          </div>
        </section>

        {/* ---- WHAT HAPPENS AFTER YOU PAY -------------------------------------
            A real sequence, so the steps are numbered, down one line (the
            rhythm pass, 2026-12-04). It closes act two. */}
        <section className={CLOSES}>
          <div className={HEAD}>
            <h2 className={H2}>{STEPS.heading}</h2>
            <p className={LEDE}>{STEPS.body}</p>
          </div>
          <div className="mt-12 md:mt-16">
            <StepNotes />
          </div>
        </section>
      </div>

      {/* ACT THREE is lifted toward indigo, the same blend again, and the
          footer's fade starts from it. */}
      <div className="act act-buying">
        {/* ---- WHAT IT COSTS --------------------------------------------------
            On the page. The audit leads, as the navy card. Beside it, the
            Ongoing GEO plans as one range (Josh, 2026-11-30: "just the GEO
            plans"), so a buyer sees what the work after the audit costs and
            nobody reads a price list. The no-rankings line sits beside the
            prices, where the decision is made, and the free check is the quiet
            way out for anyone not ready.

            ACT THREE, buying: this, the buying questions and the close. */}
        <section id="pricing" className={OPENS}>
          <div className={HEAD}>
            <h2 className={H2}>{PRICE.heading}</h2>
            <p className={LEDE}>{PRICE.body}</p>
          </div>

          <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <article className="navy-panel flex min-w-0 flex-col rounded-[16px] p-6 sm:p-8">
              <div className="reveal flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className={`${TYPE.h3} text-ink`}>{AUDIT_TITLE}</h3>
                  <span className="heel border border-line-dark bg-paper px-3 py-1 text-[12.5px] font-semibold text-ink-soft">
                    {PRICE.audit.badge}
                  </span>
                </div>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="display display-light text-[clamp(44px,4.4vw,56px)] leading-none text-ink">
                    {PRICING.audit}
                  </span>
                  <span className="text-[15px] text-ink-soft">{PRICE.audit.unit}</span>
                </p>
                <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.6] text-ink-soft">
                  {PRICE.audit.description}
                </p>
                <ul className="mt-6 grid gap-x-8 gap-y-3 border-t border-line-dark pt-6 sm:grid-cols-2">
                  {PRICE.audit.includes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink">
                      <Check className="mt-[0.2em] h-4 w-4 text-sky" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ActionPair size="md" className="mt-8" />
              </div>
            </article>

            <article className="flex min-w-0 flex-col rounded-[16px] border border-line-dark p-6 sm:p-8">
              <div className="reveal flex h-full flex-col" style={{ "--i": 1 } as React.CSSProperties}>
                <h3 className={`${TYPE.h3} text-ink`}>{PRICE.geo.name}</h3>
                <p className="mt-1 text-[14.5px] text-ink-faint">{PRICE.geo.lead}</p>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="display display-light text-[clamp(32px,3.2vw,40px)] leading-none text-ink">
                    {PRICE.geo.range}
                  </span>
                  <span className="text-[15px] text-ink-soft">{PRICE.geo.unit}</span>
                </p>
                <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.6] text-ink-soft">
                  {PRICE.geo.description}
                </p>
                {PRICE.geo.fineprint && (
                  <p className="mt-5 max-w-[46ch] border-t border-line-dark pt-5 text-[13.5px] leading-[1.6] text-ink-faint">
                    {PRICE.geo.fineprint}
                  </p>
                )}
                <div className="mt-auto pt-8">
                  <ActionLink href={CALL_HREF} className="btn btn-outline px-4 py-[8px] text-[14.5px]">
                    {CALL_CTA}
                  </ActionLink>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-x-10 gap-y-3 text-[14px] leading-[1.6]">
            <p className="max-w-[62ch] text-ink-faint">{PRICE.honesty}</p>
            <p className="text-ink-soft">
              {`${PRICE.fallback.lead} `}
              <Link
                href="/free-check/"
                className="border-b border-ink/30 pb-px font-semibold text-ink transition-colors hover:border-ink"
              >
                {PRICE.fallback.link}
              </Link>
            </p>
          </div>
        </section>

        {/* ---- BEFORE YOU BUY ------------------------------------------------
            The objections a buyer raises before paying, as an accordion with
            its own FAQPage JSON-LD (FaqSection). Native <details>: no script,
            and every answer is in the raw HTML whether it is open or not. The
            answers unroll as they open and roll up as they close (globals.css
            "The FAQ accordion", with the AccordionClose island). */}
        <section className={IN}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="reveal min-w-0">
              <h2 className={`${H2} max-w-[12ch]`}>Before you buy</h2>
              <p className={LEDE}>
                {"Something else? Email "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="border-b border-ink/30 font-semibold text-ink transition-colors hover:border-ink"
                >
                  {EMAIL}
                </a>
                {". We reply within one business day."}
              </p>
            </div>
            <div className="reveal min-w-0" style={{ "--i": 1 } as React.CSSProperties}>
              <FaqSection faqs={AUDIT_FAQS} accordion />
            </div>
          </div>
        </section>

        {/* ---- THE ASK, AGAIN ------------------------------------------------- */}
        <Cta
          heading={`${CLOSING.heading} ${CLOSING.headingAccent}`}
          sub={CLOSING.body}
          fineprint={CLOSING.fineprint}
        />
      </div>
    </>
  );
}
