import type { Metadata } from "next";
import ActionLink from "@/components/ActionLink";
import Cta from "@/components/Cta";
import Eyebrow from "@/components/Eyebrow";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageSchema from "@/components/PageSchema";
import { EYEBROW_GAP, HEAD_SPLIT, SECTION_X } from "@/lib/layout";
import { crumb, service, type Faq } from "@/lib/schema";
import { AUDIT_SCHEMA_DESCRIPTION, PRICING_COPY, SERVICE_TIERS } from "@/lib/offers";
import { pageMeta } from "@/lib/seo";
import { AUDIT_PRICE_USD, AUDIT_TITLE, PRICING } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Pricing: the audit and ongoing GEO",
  description: `The ${AUDIT_TITLE} is ${PRICING.audit}, one-time. Ongoing GEO runs ${PRICING.geoInWords} a month. Every report shows sampled rates.`,
  path: "/pricing/",
});

/**
 * Rebuilt 2026-09-14 from the Sable design (mockup/sable-site.dc.html): the
 * head and the three tier cards, the middle one in navy. It keeps the FAQ and
 * both Service nodes it had before, and the old head's no-rankings line now
 * sits under the tiers.
 */

const FAQS: Faq[] = [
  {
    question: "Do you do the fixes too?",
    answer:
      "Yes, on the ongoing tier. We implement the roadmap on your site and off it, then re-measure so you can see what each change did. It's the newest part of what we do and we're booking our first implementation clients now. If you'd rather your own web team execute, every fix is written so a competent developer can pick it up.",
  },
  {
    question: "How long until AI answers change?",
    answer:
      "Weeks to months, and it varies by engine and by fix. We measure the change, which is why the ongoing tier pairs the work with a re-run of the audit.",
  },
  {
    question: "What do you need from me?",
    answer:
      "A fact sheet about your business (we send a template) and 30 minutes to approve it. Everything else runs on our side.",
  },
];

export default function Pricing() {
  return (
    <>
      <PageSchema meta={metadata} path="/pricing/" trail={[crumb("/pricing/")]} />
      <JsonLd
        data={service({
          name: AUDIT_TITLE,
          priceUsd: AUDIT_PRICE_USD,
          description: AUDIT_SCHEMA_DESCRIPTION,
        })}
      />
      <JsonLd
        data={service({
          name: "Ongoing GEO",
          description:
            "Recurring generative engine optimization: we implement the audit's prioritized fixes on-site and off-site, then re-run the audit to measure what each change did, reporting before and after mention rates, new competitors, and new sources.",
        })}
      />

      <section className={`${SECTION_X} ${HEAD_SPLIT} pb-12 pt-14 md:pb-14 md:pt-[68px]`}>
        <div className="min-w-0">
          <Eyebrow>{PRICING_COPY.eyebrow}</Eyebrow>
          <h1 className={`display ${EYEBROW_GAP} max-w-[18ch] text-[clamp(42px,5.4vw,116px)] leading-[1.03] text-ink text-pretty`}>
            {`${PRICING_COPY.heading} ${PRICING_COPY.headingAccent}`}
          </h1>
        </div>
        <p
          className="max-w-[52ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft"
        >
          {PRICING_COPY.body}
        </p>
      </section>

      <section className={`${SECTION_X} pb-16 md:pb-[100px]`}>
        <div className="grid items-stretch gap-4 lg:grid-cols-3 wide:gap-6">
          {SERVICE_TIERS.map((tier) => {
            const dark = tier.featured;
            return (
              <div
                key={tier.name}
                className={`flex min-w-0 flex-col rounded-[clamp(20px,1.8vw,30px)] p-7 sm:p-8 wide:p-10 ${
                  dark ? "navy-panel text-white" : "bg-paper-dim"
                }`}
              >
                <h2
                  className={`text-[clamp(17px,1.2vw,21px)] font-semibold tracking-[-0.02em] ${
                    dark ? "text-white" : "text-ink"
                  }`}
                >
                  {tier.name}
                </h2>
                {/* A figure at price size; words (the unpriced retainer's
                    "Scoped on your walkthrough call") a size down, so they
                    sit in two lines instead of three. */}
                <p
                  className={`mt-[22px] font-light leading-[1.05] tracking-[-0.04em] ${
                    /\d/.test(tier.price) ? "text-[clamp(38px,3.4vw,72px)]" : "text-[clamp(28px,2.3vw,46px)]"
                  } ${dark ? "text-white" : "text-ink"}`}
                >
                  {tier.price}
                </p>
                <p
                  className={`mt-2.5 text-[clamp(14px,0.972vw,17px)] ${
                    dark ? "text-white/72" : "text-ink-faint"
                  }`}
                >
                  {tier.priceNote}
                </p>
                <p
                  className={`mt-5 text-[clamp(15.5px,1.076vw,19px)] leading-[1.65] ${
                    dark ? "text-white/88" : "text-ink-soft"
                  }`}
                >
                  {tier.description}
                </p>
                {/* Ongoing GEO has no list on purpose: its plans are one
                    range, never a menu (Josh, 2026-11-30). */}
                {tier.includes.length > 0 && (
                  <ul className="mb-[30px] mt-[26px] flex flex-col gap-3">
                    {tier.includes.map((item) => (
                      <li
                        key={item}
                        className={`grid grid-cols-[16px_minmax(0,1fr)] items-start gap-2.5 text-[clamp(15px,1.042vw,19px)] leading-[1.55] ${
                          dark ? "text-white" : "text-ink"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-[0.5em] h-1.5 w-1.5 rounded-full ${dark ? "bg-sky" : "bg-cobalt"}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {tier.fineprint && (
                  <p
                    className={`mb-[30px] mt-6 border-t pt-5 text-[14px] leading-[1.6] ${
                      dark ? "border-white/[0.14] text-white/70" : "border-line-dark text-ink-faint"
                    }`}
                  >
                    {tier.fineprint}
                  </p>
                )}
                <ActionLink
                  href={tier.cta.href}
                  className={`btn mt-auto w-full py-[14px] text-[15px] ${
                    dark ? "btn-white" : "btn-ink"
                  }`}
                >
                  {tier.cta.label}
                </ActionLink>
              </div>
            );
          })}
        </div>
        <p
          className="mt-6 max-w-[60ch] text-[clamp(14px,0.972vw,17px)] leading-[1.6] text-ink-faint"
        >
          {PRICING_COPY.honesty}
        </p>
      </section>

      <section className="border-t border-line-dark">
        <div className={`${SECTION_X} py-16 md:py-[100px]`}>
          <Eyebrow>Questions</Eyebrow>
          {/* Three across from lg, so the questions fill the page's width. */}
          <div className="mt-8">
            <FaqSection faqs={FAQS} columns={3} />
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
