"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CONTACT_AREA,
  DEFAULT_INTENT,
  INTENTS,
  NOTE_MAX,
  inquiryDescription,
  inquirySource,
  intentById,
  intentFromHash,
  type Intent,
} from "@/lib/contact";
import {
  EMAIL_SHAPE,
  INPUT_CLASS,
  LABEL_CLASS,
  LEAD_LIMITS,
  normalizeSite,
  postLead,
  referrer,
  siteFromQuery,
  type Lead,
} from "@/lib/leads";
import { SAMPLE_CLIENT } from "@/lib/sample";
import { AUDIT_CHECKOUT_URL, BOOKING_URL, EMAIL, PRICING } from "@/lib/site";

/**
 * /contact's form (2026-11-30): the second form island beside FreeCheckForm,
 * writing to the same leads queue through lib/leads.ts. Three choices, three
 * fields and an optional note, so asking costs about thirty seconds.
 *
 * The row it writes uses only the columns the anon grant allows
 * (harden-leads-rls.sql) and marks itself with `source = contact:<choice>`
 * (lib/contact.ts). funnel.spec.ts checks both against the SQL.
 *
 * It needs JavaScript to send, like the free check. Without it the button stays
 * disabled and the page's <noscript> line gives the address, so a submit never
 * silently reloads the page with the visitor's details in the URL.
 */

/* ---- Which choice the URL asks for --------------------------------------
   Both conversion buttons land here as /contact/#audit and /contact/#call.
   The export cannot know the hash, so it is read after hydration, and again
   whenever something asks for a choice:
   - a click on a same-page link: the header's pair points here too, and Next
     moves the hash with pushState, which fires no hashchange;
   - hashchange, which back and forward do fire.
   The snapshot is a string, "<hash>|<n>", read live from location unless a
   click is ahead of Next's pushState. A string compares by value, so React's
   re-check after subscribing sees a URL that Next only pushed at commit (a
   soft navigation from another page renders this before the URL changes).
   Every request bumps `n`, so pressing the same button again still overrides
   a choice made since. */
let clicked: string | null = null;
let asks = 0;

const askedSnapshot = () => `${clicked ?? window.location.hash}|${asks}`;

function subscribeAsked(onChange: () => void) {
  const onHash = () => {
    clicked = null;
    asks += 1;
    onChange();
  };
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element | null)?.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    const url = new URL(link.href, window.location.href);
    if (url.pathname !== window.location.pathname || !intentFromHash(url.hash)) return;
    clicked = url.hash;
    asks += 1;
    onChange();
  };
  window.addEventListener("hashchange", onHash);
  document.addEventListener("click", onClick);
  return () => {
    clicked = null;
    window.removeEventListener("hashchange", onHash);
    document.removeEventListener("click", onClick);
  };
}

function parseAsked(snapshot: string) {
  const cut = snapshot.lastIndexOf("|");
  return { hash: snapshot.slice(0, cut), n: Number(snapshot.slice(cut + 1)) };
}

/* True once hydrated: the button is disabled in the exported HTML. */
const noop = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false
  );

type Sent = { intent: Intent; business: string; website: string; email: string; note: string };

export default function ContactForm() {
  const hydrated = useHydrated();
  const urlAsked = parseAsked(useSyncExternalStore(subscribeAsked, askedSnapshot, () => "|0"));
  /* A choice the visitor made stands until the URL asks again. */
  const [picked, setPicked] = useState<{ intent: Intent; n: number } | null>(null);
  const intent =
    picked && picked.n === urlAsked.n
      ? picked.intent
      : (intentFromHash(urlAsked.hash) ?? DEFAULT_INTENT);
  const option = intentById(intent);

  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [sent, setSent] = useState<Sent | null>(null);
  const websiteRef = useRef<HTMLInputElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  /* `?site=` from a link prefills the website, as on /free-check. Written to
     the DOM after mount, so the field stays uncontrolled and editable. */
  useEffect(() => {
    const input = websiteRef.current;
    if (!input || input.value) return;
    const site = siteFromQuery();
    if (site) input.value = site;
  }, []);

  /* The form unmounts on success, so focus would fall to the page. Put it on
     the confirmation, which is what a screen reader should read next. */
  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  function choose(next: Intent) {
    // "Add your question" belongs to the question choice. Left set, it would
    // block the form after switching away, since native validation runs first.
    noteRef.current?.setCustomValidity("");
    setPicked({ intent: next, n: urlAsked.n });
  }

  /** Native validation with our wording: the bubble shows on the field. */
  function refuse(field: HTMLInputElement | HTMLTextAreaElement, message: string) {
    field.setCustomValidity(message);
    field.reportValidity();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    const text = (name: string) => String(data.get(name) ?? "").trim();

    const chosen = intentFromHash(text("intent")) ?? intent;
    const business = text("business");
    const email = text("email");
    const note = text("note");

    // Honeypot: real visitors never see this field. A bot that fills it gets
    // a convincing confirmation and nothing is stored.
    if (text("company_website")) {
      setSent({ intent: chosen, business, website: text("website"), email, note });
      setStatus("done");
      return;
    }

    if (!business) return refuse(field("business"), "Enter your business name.");
    const website = normalizeSite(text("website"));
    if (!website) return refuse(field("website"), "Enter your website, like yourbusiness.com.");
    if (!EMAIL_SHAPE.test(email)) return refuse(field("email"), "Check your email address.");
    if (intentById(chosen).noteRequired && !note) {
      return refuse(field("note"), "Add your question so we can answer it.");
    }

    setStatus("sending");
    // Only columns the anon grant allows. `intent` is not one: it travels in
    // `source` and `description`.
    const lead: Lead = {
      business,
      website,
      area: CONTACT_AREA,
      description: inquiryDescription(chosen, note),
      email,
      source: inquirySource(chosen, new URLSearchParams(window.location.search).get("src")),
      referrer: referrer(),
    };

    try {
      await postLead(lead);
      setSent({ intent: chosen, business, website, email, note });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done" && sent) {
    const done = intentById(sent.intent).done;
    return (
      <div data-testid="contact-confirmation">
        <h2 ref={doneRef} tabIndex={-1} className="display text-[27px] leading-[1.15] text-ink outline-none">
          {done.heading}
        </h2>
        <p className="mt-3 text-base leading-7 text-ink-soft">{done.body}</p>

        {sent.intent === "call" && BOOKING_URL ? (
          <a href={BOOKING_URL} className="btn btn-ink mt-6 px-6 py-3 text-[15px]">
            Pick a time now
          </a>
        ) : null}
        {sent.intent === "audit" && AUDIT_CHECKOUT_URL ? (
          <a href={AUDIT_CHECKOUT_URL} className="btn btn-ink mt-6 px-6 py-3 text-[15px]">
            {`Pay ${PRICING.audit} by card`}
          </a>
        ) : null}

        <p className="mt-8 border-t border-line pt-5 text-sm leading-6 text-ink-soft">
          We&rsquo;ll reply to <span className="font-semibold text-ink">{sent.email}</span>.{" "}
          <button
            type="button"
            onClick={() => {
              choose(sent.intent);
              setStatus("idle");
            }}
            className="font-semibold text-ink underline decoration-line-dark underline-offset-4 transition-colors hover:decoration-ink"
          >
            Wrong address? Edit and resend
          </button>
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} data-testid="contact-form">
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset disabled={sending} className="min-w-0">
        <legend className={LABEL_CLASS}>What would you like to do?</legend>
        {/* Radios under the choices, so the group is one tab stop with arrow
            keys between choices, and the chosen look is the browser's own
            :checked state rather than a copy of it. */}
        <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
          {INTENTS.map((o) => (
            <label
              key={o.id}
              className="heel group relative flex cursor-pointer items-center justify-between gap-3 border border-field bg-paper-dim px-5 py-3 text-ink transition-colors hover:border-ink-faint has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cobalt has-[:focus-visible]:ring-offset-2 sm:flex-col sm:justify-center sm:gap-0.5 sm:px-3 sm:py-3.5 sm:text-center"
            >
              <input
                type="radio"
                name="intent"
                value={o.id}
                checked={intent === o.id}
                onChange={() => choose(o.id)}
                className="sr-only"
              />
              <span className="text-[15px] font-semibold leading-tight tracking-[-0.01em]">
                {o.label}
              </span>
              {/* Transitions with the pill, or it turns white a beat before
                  the pill turns navy and vanishes for that beat. */}
              <span className="text-[13px] leading-tight text-ink-faint transition-colors group-has-[:checked]:text-paper/75">
                {o.detail}
              </span>
            </label>
          ))}
        </div>

        {/* The day a booking page or a checkout exists, the matching choice
            offers it here as well as the request. */}
        {intent === "call" && BOOKING_URL ? (
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            Rather pick a time yourself?{" "}
            <a href={BOOKING_URL} className="font-semibold text-ink underline decoration-line-dark underline-offset-4 hover:decoration-ink">
              Open the calendar
            </a>
          </p>
        ) : null}
        {intent === "audit" && AUDIT_CHECKOUT_URL ? (
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            Ready now?{" "}
            <a href={AUDIT_CHECKOUT_URL} className="font-semibold text-ink underline decoration-line-dark underline-offset-4 hover:decoration-ink">
              {`Pay ${PRICING.audit} by card`}
            </a>
          </p>
        ) : null}

        <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-4">
          <div>
            <label htmlFor="business" className={LABEL_CLASS}>
              Business name
            </label>
            <input
              id="business"
              name="business"
              type="text"
              required
              autoComplete="organization"
              maxLength={LEAD_LIMITS.business}
              placeholder={SAMPLE_CLIENT}
              defaultValue={sent?.business}
              onInput={(e) => e.currentTarget.setCustomValidity("")}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="website" className={LABEL_CLASS}>
              Website
            </label>
            {/* Text, not type=url: url demands the https:// that people
                leave off. normalizeSite adds it on the way out. */}
            <input
              ref={websiteRef}
              id="website"
              name="website"
              type="text"
              inputMode="url"
              required
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={200}
              placeholder="yourbusiness.com"
              defaultValue={sent?.website}
              onInput={(e) => e.currentTarget.setCustomValidity("")}
              className={INPUT_CLASS}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="email" className={LABEL_CLASS}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={LEAD_LIMITS.email}
              placeholder="you@yourbusiness.com"
              defaultValue={sent?.email}
              onInput={(e) => e.currentTarget.setCustomValidity("")}
              className={INPUT_CLASS}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="note" className={LABEL_CLASS}>
              {option.noteLabel}
              {option.noteRequired ? null : (
                <span className="font-medium text-ink-faint"> (optional)</span>
              )}
            </label>
            <textarea
              ref={noteRef}
              id="note"
              name="note"
              rows={3}
              required={option.noteRequired}
              maxLength={NOTE_MAX}
              placeholder={option.notePlaceholder}
              defaultValue={sent?.note}
              onInput={(e) => e.currentTarget.setCustomValidity("")}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!hydrated || sending}
          className="btn btn-ink mt-6 w-full px-4 py-[15px] text-[15.5px] disabled:opacity-60 sm:px-6"
        >
          {sending ? "Sending…" : option.submit}
        </button>
      </fieldset>

      {status === "error" ? (
        <p role="alert" className="mt-4 text-sm font-medium leading-6 text-ink">
          That didn&rsquo;t send. Email{" "}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-2 hover:text-accent">
            {EMAIL}
          </a>{" "}
          and we&rsquo;ll pick it up from there.
        </p>
      ) : null}

      {/* Notice at the point of collection, as on /free-check. */}
      <p className="mt-4 text-xs leading-5 text-ink-faint">
        We use these details only to reply to you. No marketing list, no
        cookies, nothing sold.{" "}
        <Link href="/privacy/" className="font-semibold text-ink-soft hover:text-accent">
          How we handle your data
        </Link>
        .
      </p>
    </form>
  );
}
