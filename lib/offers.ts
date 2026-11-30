import {
  AUDIT_CTA,
  AUDIT_HREF,
  AUDIT_TITLE,
  CALL_CTA,
  CALL_HREF,
  OFFER_TITLE,
  PRICING,
} from "@/lib/site";

/**
 * The three commercial options, in one place so no price on the site can
 * silently disagree with another. /pricing renders them, and the home's
 * pricing section reads the audit and Ongoing GEO from here.
 *
 * The audit's price is real since 2026-11-29 (`PRICING.audit`, from the v1
 * price list). Since 2026-11-30 Ongoing GEO shows its plans as one range,
 * `PRICING.geo` (Josh: "just the GEO plans"), and carries no inclusions list:
 * a range, never a menu of plans.
 *
 * The paid tiers' buttons use AUDIT_HREF and CALL_HREF, so they follow the
 * checkout and booking links the day those exist. A `cta.href` may therefore
 * be an absolute URL: render it with ActionLink, never next/link.
 */
export type ServiceTier = {
  name: string;
  price: string;
  /** The one line under the price. */
  priceNote: string;
  description: string;
  /** What the tier includes. Confirmed inclusions only; may be empty. */
  includes: readonly string[];
  /** Small print under the description, where a tier needs it. */
  fineprint?: string;
  cta: { label: string; href: string };
  featured: boolean;
};

/**
 * The audit's Service description, for the JSON-LD on the home page and on
 * /pricing alike. One string, so the two nodes describe one service.
 */
export const AUDIT_SCHEMA_DESCRIPTION =
  "One-time audit of how ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews answer a business's customers: mention rates per engine from repeated runs, share of voice, verbatim answers, cited sources, accuracy against an approved fact sheet, a crawler and site audit, and a ranked fix list with a walkthrough call.";

export const SERVICE_TIERS: readonly ServiceTier[] = [
  {
    name: OFFER_TITLE,
    price: "$0",
    priceNote: "No card, no call required",
    description:
      "The short report: where you stand on all five engines, and who is named in your place.",
    includes: [
      "Mention rate across five engines",
      "The competitors named in your place",
      "Crawler access findings",
    ],
    cta: { label: "Run my free check", href: "/free-check/" },
    featured: false,
  },
  {
    name: AUDIT_TITLE,
    price: `${PRICING.audit} one-time`,
    priceNote: "Report and a walkthrough call",
    description:
      "Full query set across all engines, sampled runs, judged answers, accuracy findings, and a site and off-site audit.",
    includes: [
      "Full query set, sampled and judged",
      "Accuracy checked against your facts",
      "Site and off-site audit",
      "Prioritized roadmap and a walkthrough call",
    ],
    cta: { label: AUDIT_CTA, href: AUDIT_HREF },
    featured: true,
  },
  {
    /* The three GEO plans (launch-checklist §2: Essential, Growth and
       Authority) as one range, never listed one by one. */
    name: "Ongoing GEO",
    price: PRICING.geo,
    priceNote: "A month, depending on the plan",
    description:
      "We work your fix list every month, on your site and off it, then re-measure what changed. We pick the plan with you on your walkthrough call.",
    includes: [],
    /* Every plan's first invoice carries a one-time onboarding fee
       (launch-checklist §2), so a monthly range says so up front. Implementation
       is the newest part of the offering, so it says that too (website-plan §6,
       2026-07-25). */
    fineprint:
      "Each plan adds a one-time onboarding fee in the first month. We're booking our first implementation clients now.",
    cta: { label: CALL_CTA, href: CALL_HREF },
    featured: false,
  },
];

/** The /pricing head. Rewritten 2026-11-30 for the audit-first funnel and the
    range (it said "Start free", from before the conversion redesign). */
export const PRICING_COPY = {
  eyebrow: "Services and pricing",
  heading: "Start with the audit,",
  headingAccent: "or start smaller.",
  body: `The audit is ${PRICING.audit}, one-time, and ends with a ranked fix list. The free check is a shorter version at no cost, and Ongoing GEO runs ${PRICING.geoInWords} a month.`,
  /* The previous head's promise, kept under the tiers: the design dropped it,
     and it is the line that says no price buys a ranking. */
  honesty:
    "Every tier reports sampled rates with named sources. None of them, at any price, promises rankings.",
} as const;
