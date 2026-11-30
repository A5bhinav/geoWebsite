import type { Metadata } from "next";
import Link from "next/link";
import ActionLink from "@/components/ActionLink";
import PageSchema from "@/components/PageSchema";
import { HEAD_SPLIT, SECTION } from "@/lib/layout";
import { crumb } from "@/lib/schema";
import {
  AUDIT_CHECKOUT_URL,
  AUDIT_TITLE,
  BOOKING_URL,
  CALL_LENGTH,
  EMAIL,
  OFFER,
  PRICING,
} from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact: book a call or start your audit",
  description:
    "Book a 20-minute call with Josh, or start the Full AI Visibility Audit. Or email us directly. We reply within one business day.",
  path: "/contact/",
});

/** A mailto with the subject filled in, so the message arrives already sorted. */
const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

/**
 * Where the conversion pair lands until the real destinations exist
 * (2026-11-29). "Book a call" points at #call and "Get your audit" at #audit
 * (CALL_HREF and AUDIT_HREF in lib/site.ts), so each lands on its own block.
 *
 * Each block shows the real button the day its link is set in lib/site.ts,
 * and until then says plainly that email is the route. A button that pretends
 * to take a payment or a booking it cannot take would be worse than none.
 *
 * Full width like every page (Josh, 2026-09-14): the three ways to reach us
 * stand side by side from lg up.
 */
export default function Contact() {
  return (
    <div className={SECTION}>
      <PageSchema
        meta={metadata}
        path="/contact/"
        type="ContactPage"
        trail={[crumb("/contact/")]}
      />

      <div className={HEAD_SPLIT}>
        <h1
          className="display text-[clamp(34px,4.4vw,96px)] leading-[1.05] text-ink"
        >
          Contact
        </h1>
        <p
          className="max-w-[52ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft"
        >
          {`Book a ${CALL_LENGTH} call with Josh if you have questions, or start the audit if you already want your numbers. No deck either way.`}
        </p>
      </div>

      <div
        className="mt-14 grid gap-x-10 lg:grid-cols-3 wide:gap-x-16"
      >
        <section id="call" className="border-t border-line-dark py-7">
          <h2 className="text-[clamp(16px,1.111vw,20px)] font-semibold text-ink">
            Book a call
          </h2>
          <p className="mt-2 max-w-[48ch] text-sm leading-6 text-ink-soft">
            {`A ${CALL_LENGTH} call with Josh. Bring your questions about your business and the audit.`}
          </p>
          {BOOKING_URL ? (
            <ActionLink href={BOOKING_URL} className="btn btn-ink mt-4 px-5 py-3 text-[15px]">
              {"Pick a time"}
            </ActionLink>
          ) : (
            <a
              href={mailto("Book a call")}
              className="btn btn-ink mt-4 px-5 py-3 text-[15px]"
            >
              {"Email us for times"}
            </a>
          )}
        </section>

        <section id="audit" className="border-t border-line-dark py-7">
          <h2 className="text-[clamp(16px,1.111vw,20px)] font-semibold text-ink">
            Start your audit
          </h2>
          <p className="mt-2 max-w-[48ch] text-sm leading-6 text-ink-soft">
            {`The ${AUDIT_TITLE}: ${PRICING.audit}, one-time, with a walkthrough call at the end.`}
          </p>
          {AUDIT_CHECKOUT_URL ? (
            <ActionLink
              href={AUDIT_CHECKOUT_URL}
              className="btn btn-ink mt-4 px-5 py-3 text-[15px]"
            >
              {`Pay ${PRICING.audit} `}
            </ActionLink>
          ) : (
            <>
              <p className="mt-2 max-w-[48ch] text-sm leading-6 text-ink-soft">
                Email us and we&rsquo;ll reply with an invoice and the
                fact-sheet template.
              </p>
              <a
                href={mailto("Start my audit")}
                className="btn btn-ink mt-4 px-5 py-3 text-[15px]"
              >
                {"Start by email"}
              </a>
            </>
          )}
        </section>

        <section className="border-t border-line-dark py-7">
          <h2 className="text-[clamp(16px,1.111vw,20px)] font-semibold text-ink">Email</h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-2 inline-block text-[clamp(16px,1.111vw,20px)] font-medium text-ink hover:text-accent"
          >
            {EMAIL}
          </a>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            We reply within one business day.
          </p>
          <p className="mt-6 max-w-[48ch] text-sm leading-6 text-ink-soft">
            {"Prefer a first look before you buy?"}
            <Link
              href="/free-check/"
              className="border-b border-line-dark font-medium text-ink transition-colors hover:border-ink"
            >
              {`Run the ${OFFER}`}
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
