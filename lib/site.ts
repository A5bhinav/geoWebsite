/**
 * Single source of truth for brand, domain, NAP, founders, pricing, and links.
 * When the real brand name / domain / prices land, they change HERE and nowhere else.
 */

export const BRAND = "Sable"; // locked 2026-08-02 (Josh). Was "[Brand]".

/**
 * sableagency.co is bought (Josh, 2026-09-16) and does NOT point here yet, so
 * this stays the Vercel URL. Every canonical, the sitemap, the feed and the OG
 * image URL are built from it, and the hourly lead canary fetches it, so
 * pointing it at a host that does not resolve breaks all of them. Flip it the
 * day DNS lands, then rebuild. See launch-checklist.md.
 */
export const DOMAIN = "https://geo-website-sepia.vercel.app";

export const TAGLINE = "AI visibility measurement for your business";

export const EMAIL = "hello@sableagency.co"; // live inbox (Josh, 2026-09-16)

export const NAP = {
  businessName: BRAND,
  city: "Berkeley",
  region: "CA",
  country: "US",
} as const;

/**
 * The two founders, UNNAMED (Josh, 2026-11-30: "remove names Josh and Abhi
 * from the site", after removing the LinkedIn links). No name ships anywhere:
 * not in copy, bylines, the feed, the schema or a file name. The site says
 * "we" or "a founder", and /about's cards lead with what each one does.
 * geo.spec.ts fails the build's tests if a name comes back. The named
 * versions, with LinkedIn and Person schema, are in git before that commit.
 *
 * `key` names the card and its photo file (public/team/<key>.jpg).
 */
export const FOUNDERS = [
  {
    key: "platform",
    focus: "Built the measurement platform",
    bio: "He built the query runner, the sampling method, and the pipeline that grades every AI answer for presence, prominence, and accuracy. He started this because every 'AI rank tracker' he tested was measuring single-run noise and calling it data.",
  },
  {
    key: "clients",
    focus: "Works directly with every client",
    bio: "He works with every client, from the first call through the audit walkthrough. He started this after watching small businesses pay for SEO reports that never mentioned the AI answers their customers were reading.",
  },
] as const;

/**
 * THE PAID OFFER, and the thing the home page sells (conversion redesign,
 * 2026-11-29, Josh: "the flow should be centered around getting them to pay
 * for an audit / book a call"). One name, like the free check's: every
 * button, card and schema node reads it from here.
 *
 * The price is the standalone audit from the v1 price list
 * (launch-checklist.md §2). Published as a number so the Service schema can
 * carry a machine-readable Offer that matches the visible price exactly.
 */
export const AUDIT_TITLE = "Full AI Visibility Audit";
export const AUDIT_PRICE_USD = 1197;

/**
 * The Ongoing GEO plans, shown as ONE RANGE beside the audit (Josh,
 * 2026-11-30: "indicating that there are other services ranging from x to
 * y", then "yeah just the GEO plans"). The ends come from the v1 price list
 * (launch-checklist §2): Essential at $597 a month at the low end, Authority
 * at $2,497 a month at the top, Growth between. Every plan adds a one-time
 * onboarding fee in its first month. Change these with the price list,
 * nowhere else.
 */
export const GEO_PLANS_FROM_USD = 597;
export const GEO_PLANS_TO_USD = 2497;

export const PRICING = {
  audit: `$${AUDIT_PRICE_USD.toLocaleString("en-US")}`, // "$1,197", one-time
  /* The GEO plans as one range, with an en dash as the voice rules allow for
     ranges: "$597–$2,497", a month. */
  geo: `$${GEO_PLANS_FROM_USD}–$${GEO_PLANS_TO_USD.toLocaleString("en-US")}`,
  /* The same range for running prose, where a dash can break a line in two. */
  geoInWords: `from $${GEO_PLANS_FROM_USD} to $${GEO_PLANS_TO_USD.toLocaleString("en-US")}`,
} as const;

/**
 * Where the two conversion buttons go.
 *
 * AUDIT_CHECKOUT_URL is a Stripe Payment Link (https://buy.stripe.com/...)
 * once one exists, and BOOKING_URL the Cal.com or Calendly page. Both are
 * plain navigations, so neither needs a CSP change or a script. An EMBEDDED
 * scheduler would: that means `frame-src` and `script-src` in vercel.json
 * first (CLAUDE.md, "The CSP is two layers").
 *
 * EMPTY UNTIL THEY EXIST, and an empty one falls back to the form on
 * /contact (2026-11-30), which opens with the matching option already chosen:
 * `#audit` picks "Start the audit", `#call` picks "Book a call". The request
 * lands in the leads queue and we reply by email. Filling either one is the
 * whole launch swap: every button on the site reads AUDIT_HREF and CALL_HREF,
 * never these, and /contact then offers the link beside its form.
 */
export const AUDIT_CHECKOUT_URL = "";
export const BOOKING_URL = "";
export const AUDIT_HREF = AUDIT_CHECKOUT_URL || "/contact/#audit";
export const CALL_HREF = BOOKING_URL || "/contact/#call";

/** The two button labels. Short enough for the header pill at 390px. */
export const AUDIT_CTA = "Get your audit";
export const CALL_CTA = "Book a call";
/** The call is 20 minutes with Josh (the /contact copy since 2026-07-20). */
export const CALL_MINUTES = 20;
export const CALL_LENGTH = `${CALL_MINUTES}-minute`;

/**
 * Manual-queue backend (scaffold §6, CLAUDE.md forms invariant): submissions
 * INSERT into the Supabase `leads` table. RLS allows anon INSERT only — the
 * publishable key below is the one browser-facing credential and cannot read
 * the queue back. While the key is unset the form validates and confirms
 * without POSTing, so the funnel stays testable.
 */
export const SUPABASE_URL = "https://satjbyfjzrwocwwonsxz.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_-eUBJsJhX_-TCJXvj8TeoQ_h7PGeQc7"; // browser-safe: RLS insert-only
export const FORM_ENDPOINT = `${SUPABASE_URL}/rest/v1/leads`;

/**
 * The `source` value that marks a row as an automated liveness probe rather
 * than a prospect. ONE writer of this string: `scripts/canary-leads.mjs` and
 * `scripts/verify-leads-backend.mjs` post it, and `scripts/lead-canary.sql`
 * matches on it to suppress the alert email and to reap the row.
 *
 * It is deliberately not a plausible `?src=` campaign code. The publishable
 * key is public, so anyone can POST this value and have their row hidden from
 * the queue — but anyone who wants their submission ignored can simply not
 * submit it, so that buys an attacker nothing. What the odd shape does buy is
 * that a REAL visitor can never arrive carrying it by accident, which is the
 * failure that would actually cost us a lead.
 *
 * Changing this string means changing lead-canary.sql in the same commit, or
 * the canary starts emailing Abhi a fake lead every hour.
 */
export const LEAD_CANARY_SOURCE = "canary:leads-probe";

/**
 * The `source` prefix that marks a row as a /contact inquiry rather than a
 * free check (2026-11-30). ContactForm posts `contact:audit`, `contact:call`
 * or `contact:question`, then `:<campaign code>` when the visitor arrived with
 * `?src=`. Inquiries share the leads table, its RLS and its alerts, and are
 * told apart the way the canary is: by `source`, never by a new column or
 * status (harden-leads-rls.sql scopes the anon grant to the existing columns).
 *
 * scripts/contact-inquiries.sql matches `'contact:%'` to give inquiries their
 * own alert email (optional: without it they mail as free checks). Two copies
 * of one string, like LEAD_CANARY_SOURCE: change them together.
 */
export const CONTACT_SOURCE_PREFIX = "contact:";

/**
 * THE name of the FREE offer. It was the primary call to action until the
 * conversion redesign (2026-11-29), which moved every primary button to the
 * paid audit and a call. The free check still runs and still feeds the teaser
 * pipeline; it is now the quiet fallback for a visitor who will not buy yet,
 * linked from the footer, the pricing section and /contact.
 *
 * Six competing strings used to ship at once
 * ("Free check", "free AI check", "free visibility check", "Free AI Visibility
 * Check", "Get your free check", "Run my free check"), so a reader could not
 * tell whether the header button, the bottom bar and the closing CTA were the
 * same thing. They are.
 *
 * `OFFER_SHORT` exists only because the full name physically cannot fit in the
 * header pill beside the logo and the menu button at 390px. Both forms keep
 * the distinctive words ("free AI ... check") so they read as one offer.
 * Use the long form everywhere else, including every primary button.
 */
export const OFFER = "free AI visibility check";
export const OFFER_TITLE = "Free AI Visibility Check";
export const OFFER_SHORT = "Free AI check";
export const OFFER_CTA = "Get your free AI visibility check";

/**
 * Google Search Console verification token, for the `google-site-verification`
 * meta tag. EMPTY UNTIL SOMEONE VERIFIES THE PROPERTY: an empty string emits
 * no tag at all, which is correct, because a wrong token is worse than none.
 *
 * HOW TO FILL IT. In Search Console, add a property for the live domain, pick
 * the "HTML tag" method, copy the `content` value (the token only, not the
 * whole tag) in here, deploy, then press Verify. The DNS TXT method works too
 * and needs nothing in this repo; prefer it if you own the DNS, because it
 * verifies the whole domain rather than one origin.
 *
 * Verification is NOT indexing. It grants access to the reports; discovery
 * still comes from the sitemap and internal links, both of which already ship.
 */
export const GOOGLE_SITE_VERIFICATION = "";

/**
 * The header nav, per the Sable design (2026-09-14): four links plus Home for
 * the mobile menu. /learn left the header then, and stays one click from every
 * page through ALL_PAGES in the footer (website-plan §1).
 */
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/sample-report/", label: "Sample report" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/about/", label: "About" },
] as const;

export const ALL_PAGES = [
  { href: "/", label: "Home" },
  { href: "/free-check/", label: OFFER_TITLE },
  { href: "/sample-report/", label: "Sample report" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/faq/", label: "FAQ" },
  { href: "/learn/", label: "Learn" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/our-score/", label: "Our score" },
  { href: "/privacy/", label: "Privacy" },
] as const;

/**
 * The no-guarantees block, reused verbatim wherever honesty is stated.
 * Split into parts so HonestyBlock can render the pull-quote pattern (bold
 * ink opener, one accent phrase) without the visible text ever differing
 * from `body` — which is the exact concatenation of the parts.
 */
const HONESTY_PARTS = {
  opener: "Nobody controls what ChatGPT says",
  mid: ". Anyone who guarantees you a #1 spot in AI answers is selling something they can't deliver. ",
  accent: "What we deliver is the work, and honest measurement of what it changed",
  rest: ": where you stand, which fixes the evidence supports, and what moved after we made them. Our reports show sampled rates, because that's the only claim we can stand behind.",
} as const;

export const HONESTY_COPY = {
  heading: "What we won't promise",
  parts: HONESTY_PARTS,
  body: `${HONESTY_PARTS.opener}${HONESTY_PARTS.mid}${HONESTY_PARTS.accent}${HONESTY_PARTS.rest}`,
} as const;
