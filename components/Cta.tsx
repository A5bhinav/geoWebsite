import ActionPair from "./ActionPair";
import Scenery from "./Scenery";
import { SECTION_TOP, SECTION_X } from "@/lib/layout";
import { AUDIT_TITLE, CALL_LENGTH, PRICING } from "@/lib/site";

/**
 * The closing band on every page, the home's included (the sky rework,
 * 2026-11-30): a sky panel with the ask centred on it, the way the reference
 * sets its hero, so a page ends where the home begins. One heading, one line,
 * the conversion pair and the terms.
 *
 * It asks for the audit, with a call as the alternative, through ActionPair,
 * so the funnel rule funnel.spec.ts enforces holds on every page that ends
 * with this band. Text on the sky is ink, never ink-soft: the sky's darkest
 * stop takes ink at 10:1 and ink-soft at under 4.5:1.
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
    <section className={`${SECTION_X} ${SECTION_TOP} pb-6 md:pb-10`}>
      <div className="sky-panel rounded-[clamp(22px,2vw,34px)] px-6 py-[clamp(64px,7.5vw,140px)] text-center">
        <Scenery scene="cloud" position="center 45%" />
        <h2 className="display mx-auto max-w-[17ch] text-[clamp(32px,3.6vw,70px)] leading-[1.05] text-ink text-balance">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-[48ch] text-[clamp(16px,1.15vw,19.5px)] leading-[1.6] text-ink text-pretty">
          {sub}
        </p>
        <ActionPair tone="sky" size="md" align="center" className="mt-9" />
        <p className="mt-6 text-[14px] font-medium text-ink">{fineprint}</p>
      </div>
    </section>
  );
}
