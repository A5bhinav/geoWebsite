import ActionPair from "./ActionPair";
import Scenery from "./Scenery";
import { SECTION_TOP, SECTION_X } from "@/lib/layout";
import { AUDIT_TITLE, CALL_LENGTH, PRICING } from "@/lib/site";

/**
 * The closing band on every page, the home's included. Since the
 * night-to-dawn redesign (2026-12-03) it is the night, starred and edge to
 * edge (lib/scenery.ts `night`), running on into the navy footer, where the
 * dawn's glow rises behind the wordmark: the home begins at dawn and every
 * page ends at night. It was a sky panel from 2026-11-30. One heading, one
 * line, the conversion pair and the terms, rising in as the band arrives.
 *
 * It asks for the audit, with a call as the alternative, through ActionPair,
 * so the funnel rule funnel.spec.ts enforces holds on every page that ends
 * with this band. White on the night: 75% white measures above 9:1 on its
 * lightest stop, and the fine print holds 70%.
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
    <section className="relative isolate overflow-hidden text-white">
      <Scenery scene="night" position="center" />
      <div className={`${SECTION_X} ${SECTION_TOP} pb-[clamp(64px,7vw,150px)] text-center`}>
        <div className="reveal">
          <h2 className="display mx-auto max-w-[17ch] text-[clamp(32px,3.6vw,70px)] leading-[1.05] text-white text-balance">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-[clamp(16px,1.15vw,19.5px)] leading-[1.6] text-white/75 text-pretty">
            {sub}
          </p>
          <ActionPair tone="dark" size="md" align="center" className="mt-9" />
          <p className="mt-6 text-[14px] font-medium text-white/70">{fineprint}</p>
        </div>
      </div>
    </section>
  );
}
