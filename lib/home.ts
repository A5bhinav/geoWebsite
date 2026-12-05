/**
 * Home-page copy for the conversion redesign (2026-11-29, Josh: "reimagine the
 * entire landing page ... the goal is not necessarily to inform about every
 * bit of AI seo and why it's important, but the flow should be centered
 * around getting them to pay for an audit / book a call").
 *
 * So the page sells one thing, the Full AI Visibility Audit, and offers one
 * alternative, a 20-minute call. Every section either shows what the audit
 * delivers or removes a reason not to buy it.
 *
 * RE-LAID OUT 2026-11-30 in the sky rework (Josh: "Overhaul the current
 * design, imitating the site of the screenshots attached and when rebuilding
 * use the principles you just established"). The words and their order mostly
 * stayed; the slots the new composition needed are marked NEW (sky rework)
 * below and wait on Josh's sign-off like the rest of this file did. The
 * principles shaped the copy too: no `·` strings, no arrows on buttons, no
 * label that restates the heading under it, and every slot filled with
 * something true of ours (CLAUDE.md, "Design system").
 *
 * Copy lives here rather than in JSX so it stays greppable against the copy
 * rules in CLAUDE.md (no em dashes, two clauses a sentence, no guarantees,
 * sourced numbers). The decision log is website-plan.md §6.
 *
 * HOME_FAQS at the bottom renders /faq. AUDIT_FAQS renders the home page's own
 * buying questions and borrows four answers from HOME_FAQS by question, so the
 * two pages can never give different answers to the same question.
 */

import { AI_BOTS } from "@/lib/crawlers";
import { SERVICE_TIERS } from "@/lib/offers";
import type { Faq } from "@/lib/schema";
import { SAMPLE_BY_TYPE, SAMPLE_CLIENT, SAMPLE_CYCLE, SAMPLE_ROWS } from "@/lib/sample";
import { BRAND, CALL_LENGTH, OFFER, PRICING } from "@/lib/site";

/* Ongoing GEO, one tier with one range (lib/offers.ts). The home reads it
   rather than retyping it, so the two pages can never disagree. */
const GEO_TIER = (() => {
  const tier = SERVICE_TIERS.find((t) => t.name === "Ongoing GEO");
  if (!tier) throw new Error("lib/home.ts: no Ongoing GEO tier in lib/offers.ts");
  return tier;
})();

/**
 * The fold. `heading` and `headingAccent` are also read by
 * scripts/make-brand-assets.py for the social card, by regex, so both stay
 * plain double-quoted strings on their own lines.
 *
 * CUT TO THE REFERENCES' WEIGHT (Josh, 2026-11-29: "still too much
 * information on the initial screen"). The fold is the reference's: the terms
 * in its pill, a six-word headline in two lines, one line, the pair, the
 * proof line where it runs a star rating, and the product rising out of a sky
 * panel below. About 45 words above a 1440x900 fold. Do not add a sixth thing.
 *
 * THE HEADLINE NAMES THE END RESULT (Josh, 2026-11-30). He first asked it to
 * "lead with what we can do for you, not what may be happening rn", which
 * retired the question "Is AI recommending your competitors?", then for
 * "something like get mentioned by ai ... talking about the end result", and
 * chose the words himself: "get recommended by ai I think", then "maybe get
 * your business recommended by ai?". That reinstates, nearly word for word,
 * the line he softened on 2026-09-14 (website-plan §6), on his call. It
 * states the result and promises nothing about it: no "guaranteed", no rank
 * or "#1", no number, no timeframe. The no-guarantee lines beside the price
 * and in the buying FAQ answer for it, so both stay (tests/pages.ts pins
 * them).
 */
export const HERO = {
  heading: "Get your business",
  headingAccent: "recommended by AI.",
  /* One line. The name is in it, so the first sentence an engine reads on
     this page says what the company does. */
  lede: `${BRAND} shows you what AI tells your customers about you, and what to fix first.`,
  /* The terms of the purchase, in the reference's pill above the headline,
     linked to the pricing section. */
  terms: `${PRICING.audit} one-time, walkthrough call included`,
  /* NEW (sky rework): the line under the buttons, where the reference runs
     five stars and a total. We have no ratings, so the five marks are a full
     five-run strip and the line is the method they stand for. */
  proof: "Every question runs five times on each engine",
} as const;

/**
 * The five engines the audit asks, each with the crawlers that feed it, which
 * the audit checks, as their own user-agent tokens: machine identifiers, so
 * they are set in mono. Names as words, never logos: we borrow no marks.
 * `sample` is the engine's label in lib/sample.ts, where the tables say "AI
 * Overviews". The run panel (RUNS, below) carries them since 2026-12-03; the
 * coverage grid that held them from 2026-11-30 is in git at 2e193a1.
 */
const ENGINE_COVERAGE = [
  { name: "ChatGPT", sample: "ChatGPT", maker: "OpenAI", bots: ["GPTBot", "OAI-SearchBot", "ChatGPT-User"] },
  { name: "Claude", sample: "Claude", maker: "Anthropic", bots: ["ClaudeBot", "Claude-SearchBot", "Claude-User"] },
  { name: "Gemini", sample: "Gemini", maker: "Google", bots: ["Google-Extended"] },
  { name: "Perplexity", sample: "Perplexity", maker: "Perplexity", bots: ["PerplexityBot", "Perplexity-User"] },
  { name: "Google AI Overviews", sample: "AI Overviews", maker: "Google Search", bots: ["Googlebot"] },
] as const;

/* Every token must be one the crawler roster tracks (lib/crawlers.ts), so the
   grid can never name a bot the audit does not check. Fails the build. */
const KNOWN_BOTS = new Set<string>(AI_BOTS.map((b) => b.token));
for (const engine of ENGINE_COVERAGE) {
  for (const bot of engine.bots) {
    if (!KNOWN_BOTS.has(bot)) {
      throw new Error(`lib/home.ts: ${bot} is not in AI_BOTS (lib/crawlers.ts)`);
    }
  }
}

/* Every engine must have its row in the illustrative cycle, so the run panel
   can never draw an engine the sample does not measure. Fails the build. */
for (const engine of ENGINE_COVERAGE) {
  if (!SAMPLE_ROWS.some((row) => row.engine === engine.sample)) {
    throw new Error(`lib/home.ts: no SAMPLE_ROWS row for ${engine.sample} (lib/sample.ts)`);
  }
}

/**
 * THE FIVE RUNS, DRAWN LARGE (2026-12-03, the home benchmark), in the slot
 * after the fold where the reference runs its client logos. One question from
 * the illustrative cycle, the category question, asked five times on each
 * engine: the client's runs in cobalt, its top competitor's in slate. The
 * five-run strip is the product's unit (CLAUDE.md, "Own the device"), and
 * until today it showed only at the size of a dot. The engines keep their
 * crawler tokens, so the coverage grid's job rides along.
 *
 * The heading is the coverage grid's approved note. The lede and the
 * question's label are NEW, awaiting Josh's sign-off (website-plan §6).
 */
export const RUNS = {
  heading: "Five engines, five runs each",
  lede: "AI answers change from one run to the next. So we ask every question five times on each engine, and count the runs that name you.",
  questionLabel: "Category question",
  engines: ENGINE_COVERAGE,
} as const;

/**
 * EVERY ANSWER IN THE SAMPLE AUDIT (the rhythm pass, 2026-12-04, Josh: "The
 * site feels too boring and uniform", then "build"). After one question's
 * twenty-five runs, the whole illustrative cycle: each of its answers drawn
 * as one mark, lit where it named the client, grouped by what the customer
 * asked (AnswerField, from SAMPLE_BY_TYPE). It is the page's one graphic
 * wider than the column, and the step up from one question to a whole audit.
 *
 * Every count is read from lib/sample.ts. How many questions a paid audit
 * runs is not published (website-plan §6, item 14), so the lede says it of
 * the sample.
 *
 * NEW, awaiting Josh's sign-off (website-plan §6, "The rhythm pass"): the
 * heading, the lede, the five labels and the closing line. The labels say
 * what the customer did in plain words, because the report's names for the
 * question types ("problem-aware", "adjacent") mean nothing to a stranger.
 */
const byType = (type: string) => {
  const row = SAMPLE_BY_TYPE.find((t) => t.type === type);
  if (!row) throw new Error(`lib/home.ts: no SAMPLE_BY_TYPE row for ${type} (lib/sample.ts)`);
  return row;
};
const ASKED_BY_NAME = byType("Brand");
const DESCRIBED_A_PROBLEM = byType("Problem-aware");
const count = (value: number) => value.toLocaleString("en-US");

export const FIELD = {
  heading: "Where AI names you",
  lede: `The sample audit asked ${SAMPLE_CYCLE.questions} questions, five times on each engine: ${count(SAMPLE_CYCLE.answers)} answers. Each mark is one answer, lit where it named ${SAMPLE_CLIENT}.`,
  labels: {
    Brand: "Asked about the business by name",
    Category: "Asked for the best in its category",
    Comparison: "Compared options",
    "Problem-aware": "Described a problem",
    Adjacent: "Asked a related question",
  } as Readonly<Record<string, string>>,
  closing: `When customers asked about ${SAMPLE_CLIENT} by name, ${ASKED_BY_NAME.named} of ${ASKED_BY_NAME.answers} answers named it. When they described a problem, ${DESCRIBED_A_PROBLEM.named} of ${DESCRIBED_A_PROBLEM.answers} did.`,
};

/* Every question type in the sample needs its plain label, so the field can
   never draw a block without words under it. Fails the build. */
for (const t of SAMPLE_BY_TYPE) {
  if (!FIELD.labels[t.type]) {
    throw new Error(`lib/home.ts: FIELD has no label for the ${t.type} questions`);
  }
}

/**
 * The problem: the heading among the questions customers ask (the reference's
 * portraits around a headline), then the sentence as the big statement over
 * the three cited figures (PROBLEM_STATS in lib/stats.ts).
 *
 * The heading says plainly what the bubbles around it show (Josh, 2026-11-30:
 * "it's best to be more straightforward"). It was "Two or three names per
 * answer. Is yours one of them?". The short list and what it costs are the
 * statement's job, one block down.
 */
export const PROBLEM = {
  heading: "Your customers are asking AI for recommendations.",
  body: "When a customer asks AI who to hire, it answers with a short list. If you're not on it, you never hear about that customer.",
  /* NEW (sky rework): kinds of question real customers ask, across the mix
     of businesses the site serves (website-plan §6, audience-general), and
     no business is named in any of them. `who` is the label on each. Since
     2026-12-04 they are the list down the side of the answer demo's window
     (AnswerDemo), which opens the Agencies one; they floated round the
     heading as the reference's portraits, then sat in a grid of bubbles. */
  questions: [
    { q: "Who's the best emergency plumber in Oakland?", who: "Home services" },
    { q: "Best B2B marketing agency for a seed-stage startup?", who: "Agencies" },
    { q: "Which dentist near me takes new patients on Saturdays?", who: "Dental" },
    { q: "What's the easiest CRM for a ten-person sales team?", who: "Software" },
    { q: "Is a fee-only financial advisor worth it?", who: "Financial advice" },
    { q: "Where should we host a 40-person team dinner in SF?", who: "Restaurants" },
  ],
} as const;

export type Deliverable = {
  title: string;
  body: string;
  /** The page of the sample report that answers it (an id in REPORT_STEPS,
      components/ReportPages.tsx), shown beside it in the findings tour. */
  page: string;
};

/**
 * What our audit tells you. Six findings, then the payoff: the fix list the
 * report ends on. The heading said "the audit" until Josh made it "our
 * audit" (2026-11-30).
 *
 * A TOUR OF THE REPORT since 2026-12-04 (FindingsTour). Josh found the home
 * "too bland and unprofessional" and chose product demos, so each finding is
 * a tab and the panel beside it is the sample report's own page that answers
 * it. Until then the findings were rows, each with one mono line from the
 * report, and two showcase cards followed them (the visibility page and the
 * fix list); the tour shows the whole page instead, so the lines and the
 * cards went. FindingsTour fails the build if a `page` is not a page of the
 * sample report.
 */
export const DELIVERABLES = {
  heading: "What our audit tells you",
  body: "Built from the questions your customers ask. Every number is a rate from repeated runs, with the count beside it.",
  link: { href: "/sample-report/", label: "Read a full sample report" },
  items: [
    {
      title: "How often each engine names you",
      body: "Every question runs five times on each of the five engines. You get a rate per engine, and the count behind it.",
      page: "visibility",
    },
    {
      title: "Who gets named instead",
      body: "The competitors the engines pick in your place, and their share of every answer.",
      page: "share",
    },
    {
      title: "What the engines said, word for word",
      body: "Verbatim answers, picked by a fixed rule. You read what your customers read.",
      page: "excerpts",
    },
    {
      title: "The sources behind the answers",
      body: "The sites each engine read before it answered, and whether you appear on them.",
      page: "sources",
    },
    {
      title: "What AI gets wrong about you",
      body: "Every statement that contradicts the fact sheet you approve, ranked by how much it would mislead a buyer.",
      page: "fact-sheet",
    },
    {
      title: "Whether AI crawlers can read your site",
      body: "Robots rules, firewall challenges, pages that need JavaScript, and structured data. Checked the way the engines fetch.",
      page: "retrieval",
    },
  ] satisfies Deliverable[],
  /* The page the report ends on, the tour's last tab. */
  payoff: {
    title: "A ranked fix list, walked through on a call",
    body: "Each fix comes with the evidence behind it and where it lives: your site, your content, or off site. You keep the report and the list either way.",
    page: "fix-list",
  } satisfies Deliverable,
} as const;

/**
 * What happens after you pay. A service sale stalls on "and then what", so
 * the steps answer it. They ARE a sequence, which is why they are numbered
 * (CLAUDE.md, "Design system": numbers only on a real sequence). No turnaround
 * time is stated: none has been decided, and the site does not invent
 * operational promises (launch-checklist §2).
 *
 * The heading names the section and nothing more (Josh, 2026-11-30, of the
 * old "Four steps from kickoff to fix list": it "doesn't make sense", so make
 * it straightforward). The numbered notes already count the steps.
 */
export const STEPS = {
  heading: "How the audit works",
  /* NEW (sky rework): the line under the centred head. */
  body: "What happens after you pay, and how much of your time it takes.",
  steps: [
    {
      no: "01",
      name: "Start",
      body: `Buy the audit, or book a ${CALL_LENGTH} call first if you want to talk it through.`,
    },
    {
      no: "02",
      name: "Approve the facts",
      /* The /pricing FAQ's "a fact sheet ... and 30 minutes to approve it". */
      body: "We send a fact-sheet template and the draft question set. It takes about 30 minutes of your time.",
    },
    {
      no: "03",
      name: "We run it",
      body: "Each question runs five times on every engine. We grade every answer for presence, prominence and accuracy.",
    },
    {
      no: "04",
      name: "Walk through it",
      body: "We take you through the report on a call and hand over the ranked fix list. Want us to do the fixes? We can.",
    },
  ],
} as const;

/**
 * Pricing, on the page. The audit leads; beside it, the Ongoing GEO plans as
 * one range (Josh, 2026-11-30: "being able to just sort of preview a price
 * range of the other things", then "yeah just the GEO plans"), never as a
 * list of plans.
 */
export const PRICE = {
  heading: "Start with the audit",
  body: "Pay once and keep the report and the fix list, whether or not you work with us after.",
  audit: {
    badge: "Start here",
    unit: "one-time",
    description:
      "Your customers' questions, run across five AI engines, graded, and turned into a ranked fix list.",
    includes: [
      "Your full question set, five runs on each engine",
      "Mention rate and share of voice per engine",
      "Verbatim answers and the sources behind them",
      "Accuracy checked against your fact sheet",
      "Crawler and site audit",
      "Ranked fix list and a walkthrough call",
    ],
  },
  /* The /pricing tier, read rather than retyped. */
  geo: {
    name: GEO_TIER.name,
    lead: "After the audit, if you want it",
    range: GEO_TIER.price,
    unit: "a month",
    description: GEO_TIER.description,
    fineprint: GEO_TIER.fineprint,
  },
  /* The no-rankings line belongs beside the price, where the buying decision
     is made. */
  honesty: "Every number we report is a sampled rate. No plan, at any price, promises rankings.",
  fallback: {
    lead: "Not ready to buy?",
    link: `Start with the ${OFFER}`,
  },
} as const;

/* The founders' section left the home 2026-11-30 (Josh: "remove the existing
   founders / people section"). The founders stay on /about (FounderCards). */

export const CLOSING = {
  heading: "See what AI tells your customers",
  headingAccent: "about you.",
  body: `One audit, five engines, and a fix list you keep. ${PRICING.audit}, one-time.`,
  fineprint: "Walkthrough call included. No retainer.",
} as const;

/**
 * The /faq page's questions. Renders the visible questions AND the FAQPage
 * JSON-LD on /faq through FaqSection, so the two can never drift (the Cat 5
 * check). Kept under this name since 2026-08-03, when the block moved there.
 *
 * Two questions overlap /pricing's FAQ by design: they are the two things
 * people ask on both pages. The answers are kept consistent between them.
 */
export const HOME_FAQS: Faq[] = [
  {
    question: "Can you guarantee ChatGPT will recommend me?",
    answer:
      "No, and neither can anyone else. Nobody controls what these systems say. We measure where you stand, identify the gaps that have evidence behind them, and re-measure so you can see whether the work changed anything.",
  },
  {
    question: "How is this different from an SEO audit?",
    answer:
      "An SEO audit tells you about rankings on a results page. This measures whether you are named inside a generated answer. That draws on a different set of sources, uses different crawlers, and can go wrong while your rankings stay excellent.",
  },
  {
    question: "Why run the same question five times?",
    answer:
      "Because these systems are non-deterministic. Ask the same question twice and you can get two different shortlists. One run is a coin flip. A rate across five runs on each engine is a measurement you can compare against next month.",
  },
  {
    question: "How long until anything changes?",
    answer:
      "Crawler and accuracy fixes can show up in a re-measure within a few weeks, because they remove a hard blocker. Presence gaps that depend on off-site sources take longer, typically six to sixteen weeks, and sometimes not at all.",
  },
  {
    question: "Is the free check a real report or a teaser?",
    answer:
      "It is a real, shortened report: verbatim answers, mention rates per engine, the competitors named in your place, the sources cited, and the crawler-access findings. It runs fewer questions, and nothing in it is held back.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your business name, website, service area, and a plain description of what you do. That is enough to build a first question set. If you have a fact sheet or price list, accuracy scoring gets sharper.",
  },
];

/** One of HOME_FAQS by its question, so a shared answer is written once. */
function shared(question: string): Faq {
  const found = HOME_FAQS.find((f) => f.question === question);
  if (!found) {
    throw new Error(`lib/home.ts: no HOME_FAQS entry for "${question}"`);
  }
  return found;
}

/**
 * The home page's FAQ: the questions a buyer asks before paying. Rendered as
 * an accordion with its own FAQPage JSON-LD from this same array.
 */
export const AUDIT_FAQS: Faq[] = [
  {
    question: `What do I get for ${PRICING.audit}?`,
    answer:
      "A report on how ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews answer your customers' questions, with five runs on each engine. It covers how often you're named, who's named instead, the sources behind the answers, and what the engines get wrong. It ends with a ranked fix list and a walkthrough call.",
  },
  shared("Can you guarantee ChatGPT will recommend me?"),
  shared("How is this different from an SEO audit?"),
  {
    /* NEW (2026-12-03, the home benchmark), awaiting Josh's sign-off.
       AthenaHQ gives a "Free Audit (10m)" and Scrunch one in 30 seconds, so
       a buyer comparing reads our price against a free one. The answer says
       what we do and leaves the comparison to the reader. */
    question: "How is this different from a free AI visibility scan?",
    answer:
      "We start from the questions your customers ask. Each one runs five times on each of the five engines, and every answer is checked against a fact sheet you approve. Then we walk you through the ranked fix list on a call.",
  },
  {
    question: "What do you need from me?",
    answer:
      "Your website and a plain description of what you do. We send a fact-sheet template, and approving it takes about 30 minutes. Everything else runs on our side.",
  },
  {
    question: "Should I book a call first?",
    answer: `If you're not sure the audit fits, yes. It's a ${CALL_LENGTH} call with a founder, and there is no deck. If you already want your numbers, buy the audit and skip it.`,
  },
  {
    question: "Do you do the fixes too?",
    answer:
      "Yes, if you want us to. Ongoing GEO is the fix list worked for you, on your site and off it, with the audit re-run so you can see what changed. We scope it on your walkthrough call.",
  },
  shared("How long until anything changes?"),
  shared("Why run the same question five times?"),
];
