"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  INPUT_CLASS,
  LABEL_CLASS,
  postLead,
  referrer,
  siteFromQuery,
  type Lead,
} from "@/lib/leads";
import { SAMPLE_CLIENT } from "@/lib/sample";
import { EMAIL, OFFER } from "@/lib/site";

/**
 * One of the two form islands (with ContactForm, since 2026-11-30) beside the
 * nav toggle (scaffold §1 rule).
 * Submissions go to the manual-review queue (scaffold §6): POST to
 * FORM_ENDPOINT when configured. While the endpoint is unset the form still
 * validates and confirms, so the funnel is testable end-to-end.
 *
 * Invisible extras (leads-table.sql):
 * - `source`/`referrer` attribution: ?src= campaign code + document.referrer,
 *   read at submit time — never visible fields.
 * - Honeypot: a visually hidden "company website" field real users never see;
 *   if filled, we pretend to succeed and never POST.
 * - Post-submit phone ask: OPTIONAL, on the confirmation screen only — RLS is
 *   insert-only, so the opt-in lands as a second row Josh merges in the queue.
 */

const FIELDS = [
  { name: "business", label: "Business name", type: "text", placeholder: SAMPLE_CLIENT },
  { name: "website", label: "Website", type: "url", placeholder: "https://bluequarrygrowth.com" },
  { name: "area", label: "City / service area", type: "text", placeholder: "Berkeley, CA" },
] as const;

/* The POST, the `?site=` handling and the field style are shared with
   ContactForm through lib/leads.ts, so the two forms cannot drift apart. */

export default function FreeCheckForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [phoneStatus, setPhoneStatus] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const submitted = useRef<Lead | null>(null);
  const websiteRef = useRef<HTMLInputElement>(null);

  /* Prefill runs after mount, never during render. This component is
     server-rendered into the static export, so reading location.search during
     render would hydrate a value the exported HTML does not contain. Writing
     .value on a real input keeps the field uncontrolled and editable. */
  useEffect(() => {
    const input = websiteRef.current;
    if (!input || input.value) return;
    const site = siteFromQuery();
    if (site) input.value = site;
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = new FormData(e.currentTarget);

    // Honeypot: real users never see this field. Bots that fill it get a
    // convincing "success" and nothing is stored.
    if (form.get("company_website")) {
      setStatus("done");
      return;
    }
    form.delete("company_website");

    const data: Lead = Object.fromEntries(form.entries());
    data.source = new URLSearchParams(window.location.search).get("src");
    data.referrer = referrer();

    try {
      await postLead(data);
      submitted.current = data;
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  async function handlePhone(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const phone = new FormData(e.currentTarget).get("phone");
    if (!phone || !submitted.current) {
      setPhoneStatus("done");
      return;
    }
    setPhoneStatus("sending");
    try {
      // RLS is insert-only, so the opt-in is a second row (same email) that
      // the manual queue merges. A non-null `phone` IS the marker: the first
      // row never carries one.
      //
      // Deliberately does NOT set `notes`. That column is Josh's vetting field
      // and staff read it as staff-authored, so harden-leads-rls.sql keeps it
      // out of the anon grant. Sending it here would fail with 42501, and the
      // catch below would swallow it — the opt-in would break silently and
      // look like nobody wanted a call.
      await postLead({ ...submitted.current, phone });
    } catch {
      // Still non-blocking — the lead itself already landed — but say so.
      // Silently showing "Josh will call" after a failed write promises a call
      // nobody scheduled, and it is how a broken opt-in stays invisible: the
      // symptom is Josh concluding that nobody wants one.
      setPhoneStatus("error");
      return;
    }
    setPhoneStatus("done");
  }

  if (status === "done") {
    return (
      <div data-testid="free-check-confirmation" className="border-t-2 border-field pt-6">
        <h2 className="display text-[27px] text-ink">
          Got it. We&rsquo;re running your check.
        </h2>
        <p className="mt-3 text-base leading-7 text-ink-soft">
          Your report will land in your inbox within 1–2 business days.
        </p>

        {phoneStatus === "error" ? (
          <p className="mt-6 text-sm font-medium leading-6 text-ink">
            We couldn&rsquo;t save that number, so reply to your report if
            you&rsquo;d like a call. Your check is running either way.
          </p>
        ) : phoneStatus === "done" ? (
          <p className="mt-6 text-sm leading-6 text-ink-soft">
            Noted. We&rsquo;ll call once your report is ready.
          </p>
        ) : (
          <form onSubmit={handlePhone} className="mt-6 max-w-sm">
            <label htmlFor="phone" className="block text-sm font-semibold text-ink">
              Want a walkthrough of the report? (optional)
            </label>
            <p className="mt-1 text-xs leading-5 text-ink-faint">
              Leave a number and we&rsquo;ll call once, when it&rsquo;s ready.
              No texts, no dialler, no sales calls otherwise.
            </p>
            <div className="mt-2 flex gap-2">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="(510) 555-0100"
                className="w-full rounded-[10px] border border-field bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-cobalt focus:outline-none"
              />
              <button
                type="submit"
                disabled={phoneStatus === "sending"}
                className="btn btn-ink shrink-0 px-4 py-2 text-[13px] disabled:opacity-60"
              >
                {phoneStatus === "sending" ? "…" : "Add"}
              </button>
            </div>
          </form>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" data-testid="free-check-form">
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {FIELDS.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className={LABEL_CLASS}>
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            ref={field.name === "website" ? websiteRef : undefined}
            type={field.type}
            required
            placeholder={field.placeholder}
            className={INPUT_CLASS}
          />
        </div>
      ))}

      <div>
        <label htmlFor="description" className={LABEL_CLASS}>
          What do you do?
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={3}
          placeholder="B2B marketing for seed-stage startups: positioning, content, demand gen."
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="email" className={LABEL_CLASS}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@yourbusiness.com"
          className={INPUT_CLASS}
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-ink w-full px-4 py-[15px] text-[15.5px] disabled:opacity-60 sm:px-6"
      >
        {status === "submitting" ? "Submitting…" : `Run my ${OFFER}`}
      </button>

      {/* Notice at the point of collection. Kept to one sentence so it informs
          without reading as a legal wall; /privacy carries the detail. */}
      <p className="text-xs leading-5 text-ink-faint">
        We use these details only to run your check and email the report. No
        marketing list, no cookies, nothing sold.{" "}
        <Link href="/privacy/" className="font-semibold text-ink-soft hover:text-accent">
          How we handle your data
        </Link>
        .
      </p>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-ink">
          That didn&rsquo;t send. Email{" "}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-2 hover:text-accent">
            {EMAIL}
          </a>{" "}
          and we&rsquo;ll run your check.
        </p>
      )}
    </form>
  );
}
