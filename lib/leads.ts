import { FORM_ENDPOINT, SUPABASE_PUBLISHABLE_KEY } from "./site";

/**
 * The browser side of the leads queue (scaffold §6): the one place a form on
 * this site writes a row. Two forms use it, FreeCheckForm on /free-check and
 * ContactForm on /contact (2026-11-30), so the POST, the field limits and the
 * field style live here once and the two cannot drift apart.
 *
 * Every column a form sends must be in the anon INSERT grant in
 * scripts/harden-leads-rls.sql. A column outside it fails the whole insert with
 * 42501, and the visitor sees "That didn't send". funnel.spec.ts reads that
 * grant and fails if the contact form posts anything else.
 */

export type Lead = Record<string, FormDataEntryValue | null>;

/**
 * The length bounds in harden-leads-rls.sql, mirrored as `maxLength` on the
 * inputs. A value past a bound fails the insert, so the field stops the typing
 * first. Two copies of one set of numbers: change them with that file.
 */
export const LEAD_LIMITS = {
  business: 200,
  website: 500,
  area: 200,
  description: 2000,
  email: 320,
  source: 100,
  referrer: 500,
} as const;

/**
 * A hostname, or an http(s) URL to one. Used on anything a visitor did not
 * type into the field themselves (a `?site=` handed over by a link) and on what
 * they did type into /contact's website field. Anything that is not clearly a
 * domain is refused rather than cleaned up: a half-parsed value in a website
 * field is worse than an empty one, because the visitor assumes it is right.
 */
export const HOSTLIKE = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/[^\s]*)?$/i;

/** The database's own email shape check (harden-leads-rls.sql, §2). */
export const EMAIL_SHAPE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * A typed or handed-over site as the queue stores it: trimmed, with a scheme.
 * `leads_website_shape` requires http(s), and people type a bare hostname.
 * Returns null for anything HOSTLIKE refuses.
 */
export function normalizeSite(raw: string | null | undefined): string | null {
  const site = raw?.trim();
  if (!site || site.length > 200 || !HOSTLIKE.test(site)) return null;
  return /^https?:\/\//i.test(site) ? site : `https://${site}`;
}

/**
 * `?site=` from a link (an email, an ad), normalised for the website field.
 * Read after mount, never during render: both forms are server-rendered into
 * the static export, so reading location during render would hydrate a value
 * the exported HTML does not contain.
 */
export function siteFromQuery(): string | null {
  return normalizeSite(new URLSearchParams(window.location.search).get("site"));
}

/**
 * The visitor's referrer, bounded. `strict-origin-when-cross-origin` (vercel.json)
 * trims a cross-site referrer to its origin, but a same-site one is a whole
 * URL, query string included, and one past 500 characters would fail the
 * insert and lose the lead over a field the visitor never saw.
 */
export function referrer(): string | null {
  return document.referrer ? document.referrer.slice(0, LEAD_LIMITS.referrer) : null;
}

/** The one write. While the endpoint is unset it resolves without posting. */
export async function postLead(lead: Lead): Promise<void> {
  if (!FORM_ENDPOINT || !SUPABASE_PUBLISHABLE_KEY) return;
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new Error(`Submit failed: ${res.status}`);
}

/** The field style both forms share: a well of the night's ground in the
 *  form's card (the night theme, 2026-12-03). ink-faint placeholders measure
 *  6.4:1 on it. */
export const INPUT_CLASS =
  "mt-2 w-full rounded-[10px] border border-field bg-paper px-[15px] py-[13px] text-[15px] text-ink placeholder:text-ink-faint focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/25";

export const LABEL_CLASS = "block text-[13.5px] font-semibold text-ink";
