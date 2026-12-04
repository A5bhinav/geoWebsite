import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Eyebrow from "@/components/Eyebrow";
import PageSchema from "@/components/PageSchema";
import { EYEBROW_GAP, SECTION_X } from "@/lib/layout";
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
  title: "Contact: start your audit or book a call",
  description: `Start the ${AUDIT_TITLE}, book a ${CALL_LENGTH} call, or ask a question. One short form, and we reply within one business day.`,
  path: "/contact/",
});

/**
 * What follows a request, in order (a sequence, so it is numbered). The call's
 * length is kept on one line: a browser may break after a hyphen, which set
 * "20-" and "minute call" on two lines at phone width.
 */
const NEXT_STEPS: { key: string; text: React.ReactNode }[] = [
  { key: "reply", text: "We reply within one business day." },
  {
    key: "call",
    text: (
      <>
        If you&rsquo;d like to talk first, we set up a{" "}
        <span className="whitespace-nowrap">{`${CALL_LENGTH} call`}</span>.
      </>
    ),
  },
  { key: "pay", text: "You pay for the audit and approve a short fact sheet." },
  { key: "run", text: "We run the audit and walk you through the report on a call." },
];

const LINK_CLASS =
  "font-semibold text-ink underline decoration-line-dark underline-offset-4 transition-colors hover:decoration-ink";

/**
 * Rebuilt 2026-11-30 (Josh: "rework the contact page, it should be a lot more
 * streamlined ... an integrated form / booking link / other things for less
 * friction to inquire"). It was three columns of mailto buttons; it is now one
 * form that sends straight to the leads queue (ContactForm), with what happens
 * next and the direct routes beside it.
 *
 * Both conversion buttons land on the form while their real destinations do
 * not exist (AUDIT_HREF is /contact/#audit, CALL_HREF /contact/#call), and the
 * hash chooses the matching option. The ids sit on the card's two wrappers, so
 * either one scrolls to the top of the form. The day BOOKING_URL or
 * AUDIT_CHECKOUT_URL is set, the header goes straight there and this page
 * offers the link beside the form.
 *
 * The composition is /free-check's, so the site's two forms read as one
 * system: the head on the left, the form in a white card on the right from lg
 * up, and the supporting lines under the head. Below lg the order is head,
 * form, then the rest, by grid placement, so the raw HTML carries every line
 * once and the form comes before anything a phone would scroll past.
 */
export default function Contact() {
  return (
    <div
      className={`${SECTION_X} grid items-start gap-12 pb-16 pt-12 md:pb-[100px] md:pt-[68px] lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 wide:grid-cols-[minmax(0,1fr)_minmax(0,640px)] wide:gap-x-24`}
    >
      <PageSchema
        meta={metadata}
        path="/contact/"
        type="ContactPage"
        trail={[crumb("/contact/")]}
      />

      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <Eyebrow>Contact</Eyebrow>
        <h1
          className={`display ${EYEBROW_GAP} max-w-[14ch] text-[clamp(34px,4.4vw,96px)] leading-[1.05] text-ink text-balance`}
        >
          Start your audit or book a call
        </h1>
        <p className="mt-5 max-w-[44ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft">
          Tell us where to look and what you need. We reply within one business
          day.
        </p>
      </div>

      <div id="audit" className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div id="call" className="rounded-2xl border border-line bg-paper-dim p-6 shadow-card sm:p-8">
          <ContactForm />
          <noscript>
            <p className="mt-4 text-sm font-medium leading-6 text-ink">
              This form needs JavaScript. Email{" "}
              <a href={`mailto:${EMAIL}`} className={LINK_CLASS}>
                {EMAIL}
              </a>{" "}
              instead, and we&rsquo;ll reply within one business day.
            </p>
          </noscript>
        </div>
      </div>

      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <h2 className="text-[15px] font-semibold text-ink">What happens next</h2>
        {/* The type size sits on the list, so its `ch` measure is counted in
            the size the steps are set in. */}
        <ol className="mt-4 max-w-[60ch] text-[clamp(15px,1.042vw,19px)]">
          {NEXT_STEPS.map((step, i) => (
            <li
              key={step.key}
              className="grid grid-cols-[22px_minmax(0,1fr)] items-baseline gap-2.5 border-t border-line-dark py-3 leading-[1.55] text-ink text-pretty"
            >
              <span aria-hidden="true" className="text-[14px] font-semibold text-ink-faint">
                {i + 1}
              </span>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-10 text-[15px] font-semibold text-ink">Or reach us directly</h2>
        <dl className="mt-4 max-w-[52ch]">
          <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-2.5 border-t border-line-dark py-3">
            <dt className="text-[14px] font-semibold text-ink-faint">Email</dt>
            <dd className="text-[clamp(15px,1.042vw,19px)]">
              <a href={`mailto:${EMAIL}`} className={LINK_CLASS}>
                {EMAIL}
              </a>
            </dd>
          </div>
          {BOOKING_URL ? (
            <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-2.5 border-t border-line-dark py-3">
              <dt className="text-[14px] font-semibold text-ink-faint">Calendar</dt>
              <dd className="text-[clamp(15px,1.042vw,19px)]">
                <a href={BOOKING_URL} className={LINK_CLASS}>
                  {`Pick a time for a ${CALL_LENGTH} call`}
                </a>
              </dd>
            </div>
          ) : null}
          {AUDIT_CHECKOUT_URL ? (
            <div className="grid grid-cols-[96px_minmax(0,1fr)] items-baseline gap-2.5 border-t border-line-dark py-3">
              <dt className="text-[14px] font-semibold text-ink-faint">Checkout</dt>
              <dd className="text-[clamp(15px,1.042vw,19px)]">
                <a href={AUDIT_CHECKOUT_URL} className={LINK_CLASS}>
                  {`Pay ${PRICING.audit} by card`}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>

        <p className="mt-8 max-w-[52ch] text-sm leading-6 text-ink-soft">
          Prefer a first look before you buy?{" "}
          <Link href="/free-check/" className={LINK_CLASS}>
            {`Run the ${OFFER}`}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
