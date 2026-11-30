import { LEAD_LIMITS } from "./leads";
import { AUDIT_CHECKOUT_URL, CALL_MINUTES, CONTACT_SOURCE_PREFIX, PRICING } from "./site";

/**
 * /contact's copy and its contract with the leads queue (2026-11-30, Josh:
 * "rework the contact page, it should be a lot more streamlined ... an
 * integrated form / booking link / other things for less friction").
 *
 * The page is one form with three choices. Both conversion buttons land on it
 * while AUDIT_CHECKOUT_URL and BOOKING_URL are empty (`/contact/#audit`,
 * `/contact/#call`), and the hash picks the matching choice, so a visitor who
 * pressed "Book a call" finds "Book a call" already chosen.
 *
 * NEW COPY for Josh's sign-off (CLAUDE.md copy rule): everything in this file,
 * and the head and the steps in app/contact/page.tsx.
 */

export type Intent = "audit" | "call" | "question";

type Option = {
  id: Intent;
  /** The choice, and the one fact under it that helps someone pick. */
  label: string;
  detail: string;
  /** What the button says once this choice is made. */
  submit: string;
  /** The note field's label and example. A question needs its question. */
  noteLabel: string;
  notePlaceholder: string;
  noteRequired: boolean;
  /** How the row reads in the queue: "Contact form: wants to book a call." */
  summary: string;
  done: { heading: string; body: string };
};

export const INTENTS: readonly Option[] = [
  {
    id: "audit",
    label: "Start the audit",
    detail: `${PRICING.audit}, one-time`,
    submit: "Request the audit",
    noteLabel: "Anything we should know?",
    /* The Sable design's own example for this field (mockup/sable-site.dc.html). */
    notePlaceholder: "Where you want to show up, and who's beating you there.",
    noteRequired: false,
    summary: "wants to start the audit",
    /* With a checkout link the invoice step goes away, so the promise changes
       with it. The form then offers the link (ContactForm). */
    done: AUDIT_CHECKOUT_URL
      ? {
          heading: "Got it. We'll be in touch.",
          body: "We reply within one business day. If you're ready now, you can pay by card.",
        }
      : {
          heading: "Got it. Your invoice is next.",
          body: "We'll email the invoice and the fact-sheet template within one business day.",
        },
  },
  {
    id: "call",
    label: "Book a call",
    detail: `${CALL_MINUTES} minutes`,
    submit: "Request a call",
    noteLabel: "Anything we should know?",
    notePlaceholder: "What you'd like to cover, and times that suit you.",
    noteRequired: false,
    summary: "wants to book a call",
    done: {
      heading: "Got it. We'll find a time.",
      body: "We'll email you within one business day to set up the call.",
    },
  },
  {
    id: "question",
    label: "Ask a question",
    detail: "We reply by email",
    submit: "Send my question",
    noteLabel: "Your question",
    notePlaceholder: "Ask about the audit, the method or your results.",
    noteRequired: true,
    summary: "has a question",
    done: {
      heading: "Got it. Your question is with us.",
      body: "We reply within one business day.",
    },
  },
];

/**
 * The choice when the URL names none (the footer's Contact link, a typed
 * URL). A call is the smallest step, so it is the default; "Get your audit"
 * arrives as `#audit` and picks the audit.
 */
export const DEFAULT_INTENT: Intent = "call";

export function intentById(id: Intent): Option {
  return INTENTS.find((o) => o.id === id) ?? INTENTS[1];
}

/** `#audit`, `#call` or `#question` to its choice; anything else to null. */
export function intentFromHash(hash: string): Intent | null {
  const id = hash.replace(/^#/, "");
  return INTENTS.some((o) => o.id === id) ? (id as Intent) : null;
}

/**
 * The leads table was built for the free check, so `area` (city or service
 * area) is NOT NULL. The contact form does not ask for it, because a reply
 * does not need it and every field costs replies; the audit's fact sheet
 * collects it later. The row says so in words rather than carrying a guess.
 */
export const CONTACT_AREA = "Not asked (contact form)";

/**
 * Room the description's first line needs, so a note at its own limit still
 * fits the 2,000-character bound on `description`.
 */
export const NOTE_MAX = LEAD_LIMITS.description - 100;

/** The row's `description`: what they chose, then their note in their words. */
export function inquiryDescription(intent: Intent, note: string): string {
  const head = `Contact form: ${intentById(intent).summary}.`;
  return note ? `${head}\n\n${note}` : `${head} No note.`;
}

/**
 * The row's `source`: `contact:<choice>`, then `:<campaign code>` when the
 * visitor arrived with `?src=`, so a cold-email link to /contact keeps its
 * attribution. scripts/contact-inquiries.sql matches the prefix.
 */
export function inquirySource(intent: Intent, campaign: string | null): string {
  const base = `${CONTACT_SOURCE_PREFIX}${intent}`;
  const code = campaign?.trim();
  return (code ? `${base}:${code}` : base).slice(0, LEAD_LIMITS.source);
}
