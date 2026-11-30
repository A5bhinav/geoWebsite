import type { Metadata } from "next";
import Link from "next/link";
import ActionLink from "@/components/ActionLink";
import ActionPair from "@/components/ActionPair";
import Check from "@/components/Check";
import CoverageGrid from "@/components/CoverageGrid";
import Cta from "@/components/Cta";
import FaqSection from "@/components/FaqSection";
import FoldPin from "@/components/FoldPin";
import FounderCards from "@/components/FounderCards";
import JsonLd from "@/components/JsonLd";
import PageSchema from "@/components/PageSchema";
import ProductWindow from "@/components/ProductWindow";
import QuestionBubbles from "@/components/QuestionBubbles";
import { FixListPanel, VisibilityPanel } from "@/components/ReportPanels";
import RunStrip from "@/components/RunStrip";
import Scenery from "@/components/Scenery";
import ShowcaseCard from "@/components/ShowcaseCard";
import StatTile from "@/components/StatTile";
import StepNotes from "@/components/StepNotes";
import {
  AUDIT_FAQS,
  CLOSING,
  DELIVERABLES,
  HERO,
  PRICE,
  PROBLEM,
  STEPS,
  TEAM,
} from "@/lib/home";
import { SECTION, SECTION_X } from "@/lib/layout";
import { AUDIT_SCHEMA_DESCRIPTION } from "@/lib/offers";
import { SAMPLE_LABEL } from "@/lib/sample";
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

/* The heads share one scale and one two-column split down the page, so every
   heading starts on the same left edge and every lede on the same line. */
const H2 = "display text-[clamp(34px,3.8vw,72px)] leading-[1.04] text-ink text-balance";
const HEAD_SPLIT_ROW =
  "grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end xl:gap-x-[4.444vw]";
const LEDE = "max-w-[46ch] text-[clamp(16px,1.15vw,19.5px)] leading-[1.6] text-ink-soft text-pretty";

/**
 * THE HOME PAGE. Rebuilt 2026-11-29 to sell the audit (website-plan §2), and
 * re-laid out 2026-11-30 in the sky rework (Josh: "Overhaul the current
 * design, imitating the site of the screenshots attached and when rebuilding
 * use the principles you just established").
 *
 * The reference's order, with Sable's own content in every slot:
 *   fold        its centred hero over a sky panel; the product rising out of
 *               it is the report's Questions screen (ProductWindow)
 *   coverage    its client-logo grid: the five engines and their crawlers
 *   problem     its portraits around a headline: the questions customers ask
 *   evidence    its big statement over three grey stat cards (cited figures)
 *   the list    its navy service list: the six things the audit tells you
 *   artifacts   its captioned photo cards: two pages of the report on a sky
 *   steps       its sticky notes on a dashed path: the four real steps
 *   pricing, the founders, the buying questions, and the close on a sky.
 *
 * The principles from the 2026-11-30 audit hold throughout: no label over a
 * heading that restates it, no `·` strings, no arrows on buttons, no coloured
 * phrase in a headline, mono only for machine output, every product figure
 * computed from lib/sample.ts and labelled illustrative where it renders.
 *
 * Spacing and the pinned fold follow withdaydream.com (2026-11-29): the scaled
 * column and section rhythm (lib/layout.ts), and the fold held by its foot
 * while the rest of the page rides up over it as one sheet. Nothing fades in.
 *
 * Copy lives in lib/home.ts; figures in lib/sample.ts and lib/stats.ts. Every
 * word is server-rendered, the FAQ answers included, so the page reads the
 * same to a crawler with JavaScript off as it does to a buyer. The skies are
 * CSS backgrounds and carry no words.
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
          The reference's hero, five things and about 45 words: the terms in
          its pill, a five-word headline in two lines, one line, the pair, and
          the proof line where it runs five stars (ours is a full five-run
          strip, the method, since we have no ratings to show). Then the sky
          panel with the product rising out of it.

          `fold-pin` (after withdaydream.com, 2026-11-29): the fold holds by
          its foot while the sheet below rides up over the product window, and
          its copy lifts away as it is covered. FoldPin measures where it pins.
          Never pinned for reduced motion or with JavaScript off. */}
      <FoldPin />
      <section className="fold-pin relative bg-paper">
        <div
          className={`hero-copy ${SECTION_X} flex flex-col items-center pb-[clamp(40px,4.4vw,76px)] pt-[clamp(36px,4.4vw,84px)] text-center`}
        >
          <a
            href="#pricing"
            className="heel bg-paper-dim px-4 py-2 text-[13.5px] font-semibold text-ink-soft transition-colors hover:bg-line-dark hover:text-ink wide:text-[14.5px]"
          >
            {HERO.terms}
          </a>

          {/* 40px floor: "Is AI recommending" holds one line in a 350px phone
              column at Manrope's widths. */}
          <h1 className="display display-light mt-7 text-[clamp(40px,5.7vw,120px)] leading-[1.02] text-ink wide:mt-9">
            <span className="block">{HERO.heading}</span>
            <span className="block">{HERO.headingAccent}</span>
          </h1>

          <p className="mt-6 max-w-[40ch] text-[clamp(16.5px,1.25vw,21px)] leading-[1.55] text-ink-soft text-pretty">
            {HERO.lede}
          </p>

          <ActionPair align="center" className="mt-9 w-full max-w-[420px] sm:max-w-none" />

          <p className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14.5px] font-medium text-ink-soft wide:text-[15.5px]">
            <RunStrip named={5} tone="ink" size={9} label={false} />
            {HERO.proof}
          </p>
        </div>

        <div className="px-[clamp(8px,1.1vw,18px)]">
          {/* The window hangs from a fixed offset under the cloud and runs off
              the panel's foot, as the reference crops its screenshot: its
              header (and the illustrative label in it) is always on show,
              and only the last row is cut. */}
          <div className="sky-panel flex h-[clamp(420px,38vw,700px)] items-start justify-center rounded-[clamp(20px,2vw,34px)] px-3 pt-[clamp(56px,9vw,170px)] sm:px-8">
            <Scenery scene="sky" priority position="center 30%" />
            <ProductWindow />
          </div>
        </div>
      </section>

      {/* ---- THE SHEET -----------------------------------------------------
          Everything after the fold, in one opaque box that rides up over it
          (globals.css, "The pinned fold"). Every section below lives inside
          it, so none can let the fold show through. */}
      <div className="fold-sheet">
        {/* ---- COVERAGE (the reference's client grid) ---------------------- */}
        <section className={`${SECTION_X} pb-[clamp(16px,2vw,32px)] pt-[clamp(40px,4.4vw,80px)]`}>
          <CoverageGrid />
        </section>

        {/* ---- THE PROBLEM, among the questions customers ask --------------- */}
        <section className={SECTION}>
          <div className="relative xl:min-h-[clamp(600px,48vw,760px)]">
            <div className="relative z-10 mx-auto flex max-w-[620px] flex-col items-center text-center xl:absolute xl:inset-x-0 xl:top-1/2 xl:-translate-y-1/2">
              <h2 className={`${H2} max-w-[17ch]`}>
                {/* One sentence a line from sm, so neither breaks mid-thought. */}
                {PROBLEM.heading.split(/(?<=\.) /).map((sentence) => (
                  <span key={sentence} className="sm:block">
                    {`${sentence} `}
                  </span>
                ))}
              </h2>
              <Link
                href={PROBLEM.link.href}
                className="btn btn-ink mt-8 px-6 py-3 text-[15px] wide:text-[16px]"
              >
                {PROBLEM.link.label}
              </Link>
            </div>
            <div className="mt-16 xl:mt-0">
              <QuestionBubbles />
            </div>
          </div>
        </section>

        {/* ---- THE EVIDENCE: the statement over three cited figures --------- */}
        <section className={`${SECTION_X} pb-[clamp(56px,6.67vw,170px)]`}>
          <h2 className="max-w-[31ch] text-[clamp(26px,2.6vw,50px)] font-normal leading-[1.18] tracking-[-0.03em] text-ink text-pretty">
            {PROBLEM.body}
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-3 md:mt-14 wide:gap-4">
            {PROBLEM_STATS.map((stat) => (
              <StatTile key={stat.source + stat.value} stat={stat} />
            ))}
          </div>
        </section>

        {/* ---- WHAT THE AUDIT TELLS YOU (the reference's navy list) --------
            All six findings, each with one line of the illustrative report in
            mono where the reference puts a tag, so every claim shows its
            artifact in miniature. */}
        <section className={SECTION_X}>
          <div className="navy-panel rounded-[clamp(22px,2vw,34px)] px-[clamp(24px,4.4vw,88px)] pb-[clamp(32px,3.6vw,64px)] pt-[clamp(48px,5.6vw,112px)] text-white">
            <h2 className="display max-w-[13ch] text-[clamp(34px,3.8vw,72px)] leading-[1.04] text-white">
              {DELIVERABLES.heading}
            </h2>
            <ul className="mt-[clamp(40px,4.4vw,88px)] border-t border-white/[0.14]">
              {DELIVERABLES.items.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-x-16 gap-y-3 border-b border-white/[0.14] py-[clamp(22px,2.2vw,38px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-x-[4.444vw]"
                >
                  <h3 className="max-w-[22ch] text-[clamp(22px,2vw,38px)] font-light leading-[1.15] tracking-[-0.035em] text-white">
                    {item.title}
                  </h3>
                  <div className="min-w-0">
                    <p className="max-w-[50ch] text-[clamp(15px,1.04vw,17.5px)] leading-[1.6] text-white/75">
                      {item.body}
                    </p>
                    <p className="mt-3 font-mono text-[12px] text-white/70 wide:text-[13px]">{item.sample}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[13px] text-white/65">{`Sample lines: ${SAMPLE_LABEL.toLowerCase()}`}</p>
          </div>
        </section>

        {/* ---- THE ARTIFACTS (the reference's captioned photo cards) ------- */}
        <section className={`${SECTION_X} pt-4 md:pt-6`}>
          <div className="grid gap-x-4 gap-y-12 lg:grid-cols-2 wide:gap-x-6">
            <ShowcaseCard
              title={DELIVERABLES.card.title}
              body={DELIVERABLES.body}
              link={DELIVERABLES.card.link}
              art={<VisibilityPanel />}
            />
            <ShowcaseCard
              title={DELIVERABLES.payoff.title}
              body={DELIVERABLES.payoff.body}
              link={DELIVERABLES.payoff.link}
              art={<FixListPanel />}
            />
          </div>
        </section>

        {/* ---- HOW IT WORKS (the reference's sticky notes) -----------------
            What happens after you pay, so the purchase has no "and then what".
            A real sequence, so the notes are numbered and a dashed path joins
            them in order. */}
        <section className={SECTION}>
          <div className="mx-auto max-w-[760px] text-center">
            <h2 className={`${H2} mx-auto max-w-[16ch]`}>{STEPS.heading}</h2>
            <p className={`${LEDE} mx-auto mt-5`}>{STEPS.body}</p>
          </div>
          <div className="mt-16 md:mt-20">
            <StepNotes />
          </div>
        </section>

        {/* ---- PRICING -------------------------------------------------------
            On the page, not a click away. The audit is the navy card; the
            ongoing work is named and not priced, because its public price is
            still an open decision (launch-checklist §2). The no-rankings line
            sits beside the price, where the decision is made, and the free
            check is the quiet way out for anyone not ready. */}
        <section id="pricing" className={SECTION}>
          <div className={HEAD_SPLIT_ROW}>
            <h2 className={`${H2} max-w-[12ch]`}>{PRICE.heading}</h2>
            <p className={LEDE}>{PRICE.body}</p>
          </div>

          <div className="mt-12 grid items-stretch gap-4 md:mt-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] wide:gap-6">
            <article className="navy-panel flex min-w-0 flex-col rounded-[clamp(22px,2vw,34px)] p-7 text-white sm:p-10 wide:p-14">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[clamp(18px,1.3vw,24px)] font-semibold tracking-[-0.02em] text-white">
                  {AUDIT_TITLE}
                </h3>
                <span className="heel bg-white/[0.12] px-3 py-1.5 text-[13px] font-semibold text-white">
                  {PRICE.audit.badge}
                </span>
              </div>
              <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="display display-light text-[clamp(64px,6.4vw,136px)] leading-none text-white">
                  {PRICING.audit}
                </span>
                <span className="text-[clamp(15px,1.04vw,18px)] text-white/75">{PRICE.audit.unit}</span>
              </p>
              <p className="mt-6 max-w-[50ch] text-[clamp(15.5px,1.08vw,19px)] leading-[1.6] text-white/75">
                {PRICE.audit.description}
              </p>
              <ul className="mt-8 grid gap-x-8 gap-y-3.5 border-t border-white/[0.14] pt-8 sm:grid-cols-2">
                {PRICE.audit.includes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-[clamp(15px,1.04vw,18px)] leading-[1.5] text-white/90"
                  >
                    <Check className="mt-[0.2em] h-4 w-4 text-sky" />
                    {item}
                  </li>
                ))}
              </ul>
              <ActionPair tone="dark" size="md" className="mt-10" />
            </article>

            <article className="flex min-w-0 flex-col rounded-[clamp(22px,2vw,34px)] bg-paper-dim p-7 sm:p-10 wide:p-14">
              <h3 className="text-[clamp(18px,1.3vw,24px)] font-semibold tracking-[-0.02em] text-ink">
                {PRICE.ongoing.name}
              </h3>
              <p className="mt-1.5 text-[clamp(14.5px,1vw,17px)] text-ink-faint">{PRICE.ongoing.lead}</p>
              <p className="display mt-8 text-[clamp(28px,2.4vw,46px)] leading-[1.1] text-ink">
                {PRICE.ongoing.price}
              </p>
              <p className="mt-5 max-w-[44ch] text-[clamp(15.5px,1.08vw,19px)] leading-[1.6] text-ink-soft">
                {PRICE.ongoing.description}
              </p>
              <ul className="mt-7 flex flex-col gap-3.5 border-t border-line-dark pt-7">
                {PRICE.ongoing.includes.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-[clamp(15px,1.04vw,18px)] leading-[1.5] text-ink"
                  >
                    <Check className="mt-[0.2em] h-4 w-4 text-cobalt" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-[14px] font-medium text-ink-soft">{PRICE.ongoing.note}</p>
              <div className="mt-auto pt-10">
                <ActionLink
                  href={CALL_HREF}
                  className="btn btn-outline px-6 py-3 text-[15px] wide:px-7 wide:py-3.5 wide:text-[16px]"
                >
                  {CALL_CTA}
                </ActionLink>
              </div>
            </article>
          </div>

          <div className="mt-7 flex flex-wrap justify-between gap-x-10 gap-y-3 text-[clamp(14px,0.97vw,16.5px)] leading-[1.6]">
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

        {/* ---- WHO YOU WORK WITH ---------------------------------------------
            The reference's pair of captioned cards, one per founder, in place
            of testimonials we cannot publish yet. A photo lands on each card
            the day its file is in public/team/ (FounderCards). Under them, the
            one proof we own: our own audit. */}
        <section className={SECTION}>
          <div className={HEAD_SPLIT_ROW}>
            <h2 className={`${H2} max-w-[15ch]`}>{TEAM.heading}</h2>
            <p className={LEDE}>{TEAM.body}</p>
          </div>
          <div className="mt-12 md:mt-16">
            <FounderCards />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[clamp(22px,2vw,34px)] border border-line-dark px-6 py-5 sm:px-8 wide:mt-6">
            <p className="text-[clamp(17px,1.25vw,21px)] font-semibold tracking-[-0.02em] text-ink">
              {TEAM.proof.label}
            </p>
            <Link href={TEAM.proof.href} className="btn btn-ink px-5 py-2.5 text-[14.5px] wide:text-[15.5px]">
              {TEAM.proof.cta}
            </Link>
          </div>
        </section>

        {/* ---- BEFORE YOU BUY ------------------------------------------------
            The objections a buyer raises before paying, as an accordion with
            its own FAQPage JSON-LD (FaqSection). Native <details>: no script,
            and every answer is in the raw HTML whether it is open or not. */}
        <section className={SECTION}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 wide:gap-24">
            <div className="min-w-0">
              <h2 className={`${H2} max-w-[12ch]`}>Before you buy</h2>
              <p className={`${LEDE} mt-5`}>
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
            <div className="min-w-0">
              <FaqSection faqs={AUDIT_FAQS} accordion />
            </div>
          </div>
        </section>

        {/* ---- THE ASK, AGAIN: the close on a sky, as the page began -------- */}
        <Cta
          heading={`${CLOSING.heading} ${CLOSING.headingAccent}`}
          sub={CLOSING.body}
          fineprint={CLOSING.fineprint}
        />
      </div>
    </>
  );
}
