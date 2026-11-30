import {
  AUDIT_CTA,
  AUDIT_HREF,
  AUDIT_TITLE,
  CALL_CTA,
  CALL_HREF,
  OFFER_TITLE,
  PRICING,
  RETAINER_PRICE_LABEL,
} from "@/lib/site";

/**
 * The three commercial options, in one place so no price on the site can
 * silently disagree with another. /pricing renders them.
 *
 * The audit's price is real since 2026-11-29 (`PRICING.audit`, from the v1
 * price list). The retainer's is still "[$X]" in lib/site.ts, and nothing
 * here invents a number, an inclusion or a guarantee to cover for that.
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
  /** What the tier includes. Confirmed inclusions only. */
  includes: readonly string[];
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
      "The short report. Where you stand on all five engines, and who's named instead of you.",
    includes: [
      "Mention rate across five engines",
      "The competitors named instead of you",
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
    name: "Ongoing GEO",
    price: RETAINER_PRICE_LABEL,
    /* Implementation is the newest part of the offering, so it says so rather
       than implying a running book of clients (website-plan §6, 2026-07-25). */
    priceNote: "Now booking our first implementation clients",
    description:
      "We work the roadmap ourselves: implement the fixes on your site and off it, then re-run the audit so you can see what each change did.",
    includes: [
      "Implementation on your site and off it",
      "The audit re-run on the same query set",
      "Before and after rates, new competitors and sources",
    ],
    cta: { label: CALL_CTA, href: CALL_HREF },
    featured: false,
  },
];

/** The /pricing head, from the Sable design (2026-09-14). */
export const PRICING_COPY = {
  eyebrow: "Services and pricing",
  heading: "Start free.",
  headingAccent: "Pay when you want the whole picture.",
  body: "The free check is a real measurement, not a teaser with the numbers held back. The paid tiers add depth, the roadmap, and the work itself.",
  /* The previous head's promise, kept under the tiers: the design dropped it,
     and it is the line that says no price buys a ranking. */
  honesty:
    "Every tier reports sampled rates with named sources. None of them, at any price, promises rankings.",
} as const;
