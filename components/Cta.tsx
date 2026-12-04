import ActionPair from "./ActionPair";
import { SECTION, TYPE } from "@/lib/layout";
import { AUDIT_TITLE, CALL_LENGTH, PRICING } from "@/lib/site";

/**
 * The closing section on every page, the home's included: one heading, one
 * line, the conversion pair and the terms, centred in the frame between two
 * rules, as Profound closes its page (the Attio and Profound pass,
 * 2026-12-03). It was a starred night sky from the night-to-dawn redesign
 * (2026-12-03) and a sky panel from 2026-11-30.
 *
 * It asks for the audit, with a call as the alternative, through ActionPair,
 * so the funnel rule funnel.spec.ts enforces holds on every page that ends
 * with it.
 */
export default function Cta({
  heading = "Find out what AI tells your customers about you.",
  sub = `The ${AUDIT_TITLE} ends with a walkthrough call. Not sure yet? Book a ${CALL_LENGTH} call first.`,
  fineprint = `${PRICING.audit} one-time. No retainer required.`,
}: {
  heading?: string;
  sub?: string;
  fineprint?: string;
}) {
  return (
    <section className={`${SECTION} text-center`}>
      <div className="reveal">
        <h2 className={`${TYPE.h2} mx-auto max-w-[20ch] text-ink text-balance`}>{heading}</h2>
        <p className={`${TYPE.lede} mx-auto mt-4 max-w-[48ch] text-ink-soft`}>{sub}</p>
        <ActionPair size="md" align="center" className="mt-8" />
        <p className="mt-5 text-[13.5px] text-ink-faint">{fineprint}</p>
      </div>
    </section>
  );
}
