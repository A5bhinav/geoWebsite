/**
 * Shared page fixture for the QA suite: every route, a copy string that must
 * exist in the RAW HTML (the JS-disabled check), and the JSON-LD @types
 * expected per the scaffold §3 table. Organization + WebSite +
 * ProfessionalService come from the root layout on every page; the WebPage (or
 * its subtype) and the BreadcrumbList come from components/PageSchema.tsx.
 */

export type PageSpec = {
  path: string;
  mustContain: string[];
  schemaTypes: string[]; // beyond SITE_WIDE_SCHEMA
};

export const SITE_WIDE_SCHEMA = ["Organization", "WebSite", "ProfessionalService"];

export const PAGES: PageSpec[] = [
  {
    path: "/",
    /* Re-pinned 2026-11-29 for the conversion redesign (website-plan §6).
       The live customer questions, the shift chart, the capabilities and the
       comparison left the page; these pin what replaced them, one string per
       section that carries the sale: the headline, the definition, the
       report card, what our audit tells you, the steps, the problem, the
       cited stats, and an FAQ answer (proof that a closed accordion still
       ships its text). The three section heads were reworded 2026-11-30
       (Josh, website-plan §6). */
    /* mustContain[0] is load-bearing beyond this file: geo.spec and
       security.spec both use it as the "did a crawler get real content"
       probe, so it has to be the page's headline proposition. */
    mustContain: [
      "Get your business", // the headline's first line (2026-11-30)
      "shows you what AI tells your customers about you",
      /* The report cover's title, and the price card's: the product. */
      "AI visibility audit",
      "Full AI Visibility Audit",
      "What our audit tells you",
      "How the audit works",
      "Your customers are asking AI for recommendations.",
      /* The run panel (2026-12-03): the method, after the showcase cards. */
      "Five engines, five runs each",
      /* The field (the rhythm pass, 2026-12-04): 2,500 marks drawn by CSS,
         so its counts must ship as text beside them, in the raw HTML. */
      "Where AI names you",
      "341 of 375",
      "of U.S. consumers used AI tools to find local businesses",
      "BrightLocal, 2026",
      "Can you guarantee ChatGPT will recommend me?",
      "No, and neither can anyone else.",
      /* The headline names the end result (2026-11-30), so the page's two
         no-guarantee lines answer for it: the FAQ's, above, and the price
         card's. Neither may be cut while the headline names a result. */
      "No plan, at any price, promises rankings.",
    ],
    // No BreadcrumbList: home is the root of every trail, so a one-rung
    // breadcrumb would say nothing. The Service carries the audit's Offer,
    // because the price is on the page; the FAQPage comes from the accordion.
    schemaTypes: ["WebPage", "Service", "FAQPage"],
  },
  {
    path: "/free-check/",
    mustContain: [
      "What does AI say when customers ask about businesses like yours?",
      "Run my free AI visibility check",
      "you", // sanity
    ],
    schemaTypes: ["WebPage", "BreadcrumbList"],
  },
  {
    path: "/sample-report/",
    mustContain: [
      "The whole report", // the Sable head (2026-09-14)
      "The prioritized fix list",
      "mention rate", // a page's machine line is lowercase mono
      /* Deep in the report: proves the whole report ships as text, not as a
         picture of a report (2026-09-16), every page and every note of it,
         though only one page shows at a time once the tour pins
         (2026-12-01). A note's heading, then a page's own heading. */
      "Statements that contradict the fact sheet",
      "Verbatim excerpts",
    ],
    schemaTypes: ["WebPage", "BreadcrumbList"],
  },
  {
    path: "/how-it-works/",
    mustContain: [
      "One system, running on", // the Sable hero (2026-09-14)
      "Why every question runs five times",
      /* A stage that is not the default tab: it is hidden until chosen, so
         this proves every stage's copy ships in the raw HTML, not just the
         one on show. */
      "We find what keeps you out.",
      "What we won", // honesty heading; apostrophe HTML-escaped
      /* The Track stage's card, hidden until chosen: proves every stage's
         card ships in the raw HTML, not only the one on show. */
      "Same 25 answers, re-run",
    ],
    schemaTypes: ["WebPage", "BreadcrumbList", "FAQPage"],
  },
  {
    path: "/pricing/",
    mustContain: [
      "Free AI Visibility Check",
      "Full AI Visibility Audit",
      "Ongoing GEO",
      "Do you do the fixes too?",
    ],
    schemaTypes: ["WebPage", "BreadcrumbList", "Service", "Service", "FAQPage"],
  },
  {
    /* Added 2026-08-03 with the page itself. Every route on the site carries
       the same geo/security coverage, and a new page that skips it is a page
       nobody notices going dark to crawlers. */
    path: "/faq/",
    mustContain: [
      "The questions we get, answered directly.",
      "Can you guarantee ChatGPT will recommend me?",
      "No, and neither can anyone else.",
    ],
    schemaTypes: ["WebPage", "BreadcrumbList", "FAQPage"],
  },
  {
    path: "/learn/",
    mustContain: ["Learn", "What is GEO"],
    schemaTypes: ["CollectionPage", "BreadcrumbList"],
  },
  {
    path: "/learn/what-is-geo/",
    mustContain: ["GEO", "Generative Engine Optimization"],
    schemaTypes: ["WebPage", "BreadcrumbList", "Article"],
  },
  {
    path: "/learn/why-doesnt-chatgpt-mention-my-business/",
    mustContain: ["three measurable reasons"],
    schemaTypes: ["WebPage", "BreadcrumbList", "Article"],
  },
  {
    path: "/learn/which-sources-do-ai-engines-cite/",
    mustContain: ["consistent set of sources"],
    schemaTypes: ["WebPage", "BreadcrumbList", "Article"],
  },
  {
    path: "/learn/is-your-website-invisible-to-ai-crawlers/",
    mustContain: ["challenge pages"],
    schemaTypes: ["WebPage", "BreadcrumbList", "Article"],
  },
  {
    path: "/learn/ai-search-vs-traditional-seo/",
    mustContain: ["the answer replaced the list"],
    schemaTypes: ["WebPage", "BreadcrumbList", "Article"],
  },
  {
    path: "/about/",
    /* Unnamed since 2026-11-30: the cards lead with what each founder does,
       and the Person nodes left with the names. */
    mustContain: [
      "Two founders",
      "Built the measurement platform",
      "Works directly with every client",
    ],
    schemaTypes: ["AboutPage", "BreadcrumbList"],
  },
  {
    path: "/contact/",
    /* Re-pinned 2026-11-30 with the form. The choices and labels come from
       the ContactForm island, so these also prove its server render ships. */
    mustContain: [
      "Start your audit or book a call",
      "What happens next",
      "20-minute call",
      "What would you like to do?",
      "Start the audit",
    ],
    schemaTypes: ["ContactPage", "BreadcrumbList"],
  },
  {
    path: "/our-score/",
    mustContain: [
      "We ran our own audit on this website",
      "Cat 1: Bot access",
      "Cat 6: Hygiene",
    ],
    schemaTypes: ["WebPage", "BreadcrumbList"],
  },
  {
    path: "/privacy/",
    mustContain: [
      "What does the free check collect?",
      "Does this site use cookies or trackers?",
      "How do I get my data deleted?",
    ],
    // No FAQPage here on purpose: these are a legal notice, not the site's FAQs.
    schemaTypes: ["WebPage", "BreadcrumbList"],
  },
];

/**
 * User agents the bot-access checks fetch as.
 *
 * Deliberately includes the LIVE-ANSWER fetchers, not just the training
 * crawlers: OAI-SearchBot and ChatGPT-User are what decide whether a page can
 * appear in a ChatGPT answer, and Googlebot is what AI Overviews read. A suite
 * that only tested GPTBot and Google-Extended was testing the bots that matter
 * least to the product.
 */
export const AI_USER_AGENTS = [
  "GPTBot/1.0 (+https://openai.com/gptbot)",
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot",
  "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot",
  "ClaudeBot/1.0 (+claudebot@anthropic.com)",
  "PerplexityBot/1.0 (+https://perplexity.ai/perplexitybot)",
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "Mozilla/5.0 (compatible; Google-Extended)",
] as const;
