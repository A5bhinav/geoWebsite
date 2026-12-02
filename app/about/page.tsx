import type { Metadata } from "next";
import Link from "next/link";
import ActionLink from "@/components/ActionLink";
import FounderCards from "@/components/FounderCards";
import Cta from "@/components/Cta";
import Eyebrow from "@/components/Eyebrow";
import PageSchema from "@/components/PageSchema";
import { EYEBROW_GAP, HEAD_SPLIT, SECTION, SECTION_X } from "@/lib/layout";
import { crumb } from "@/lib/schema";
import { BRAND, CALL_CTA, CALL_HREF, CALL_LENGTH, EMAIL, NAP } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About: the two founders behind Sable",
  description: `Two founders in ${NAP.city}, ${NAP.region}. One built the measurement platform, one works with every client. We measure, we do the work, and we sell no guarantees.`,
  path: "/about/",
});

/**
 * Rebuilt 2026-09-14 from the Sable design (mockup/sable-site.dc.html), and
 * re-dressed 2026-11-30 in the sky rework: a light hero with the story on the
 * left and a booking panel on the right, then the founders' cards.
 *
 * THE DESIGN'S PANEL WAS A FORM (name, work email, domain, goal). Nothing on
 * the backend accepts one, and a form that swallows submissions is worse than
 * no form, so it is a panel that sends people to /contact instead (Josh). The
 * lead path is untouched.
 *
 * The founders section stays, UNNAMED since 2026-11-30 (Josh: "remove names
 * Josh and Abhi from the site"). The two Person nodes this page carried left
 * with the names: a Person needs one, and schema never states what the page
 * does not show.
 */
export default function About() {
  return (
    <>
      <PageSchema
        meta={metadata}
        path="/about/"
        type="AboutPage"
        trail={[crumb("/about/")]}
      />

      {/* The reference's hero on the white page (the sky rework,
          2026-11-30): the story on the left, the booking panel on the right
          as a grey card. */}
      <section>
        <div
          className={`${SECTION_X} grid items-start gap-12 pb-16 pt-[clamp(36px,4.4vw,84px)] md:pb-[100px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] wide:gap-24`}
        >
          <div className="min-w-0">
            <Eyebrow>About</Eyebrow>
            <h1 className={`display display-light ${EYEBROW_GAP} max-w-[15ch] text-[clamp(40px,5vw,104px)] leading-[1.03] text-ink text-pretty`}>
              We measure first, then we do the work
            </h1>
            <p className="mt-6 max-w-[54ch] text-[clamp(16px,1.15vw,20px)] leading-[1.7] text-ink-soft">
              {BRAND} is a small team working on one problem: getting businesses
              named in the answers their customers read. We run the same query
              set every month, publish what moved, and implement the fixes
              ourselves when you want us to.
            </p>
            <p className="mt-5 max-w-[54ch] text-[clamp(16px,1.15vw,20px)] leading-[1.7] text-ink-soft">
              Before you buy, you can read an{" "}
              <Link
                href="/sample-report/"
                className="border-b border-ink/30 font-semibold text-ink transition-colors hover:border-ink"
              >
                example report
              </Link>
              , every page of it.
            </p>
            <div className="mt-8 flex flex-col items-start gap-2.5">
              <a
                href={`mailto:${EMAIL}`}
                className="text-[clamp(16px,1.15vw,20px)] font-semibold text-ink transition-colors hover:text-cobalt"
              >
                {EMAIL}
              </a>
              <p className="text-[14.5px] font-medium text-ink-soft">
                Now booking our first implementation clients
              </p>
            </div>
          </div>

          <div className="min-w-0 rounded-[clamp(22px,2vw,34px)] bg-paper-dim p-7 text-ink sm:p-8 wide:p-10">
            <h2 className="text-[clamp(19px,1.4vw,24px)] font-semibold tracking-[-0.02em] text-ink">Book a call</h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft">
              {`A ${CALL_LENGTH} call with a founder about your business and the audit. Bring your questions.`}
            </p>
            <dl className="mt-6 flex flex-col gap-[18px]">
              <div>
                <dt className="text-[13px] font-semibold text-ink-faint">Email</dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[15px] text-ink transition-colors hover:text-accent"
                  >
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-semibold text-ink-faint">Based in</dt>
                <dd className="mt-1.5 text-[15px] text-ink">
                  {NAP.city}, {NAP.region}
                </dd>
              </div>
            </dl>
            <ActionLink href={CALL_HREF} className="btn btn-ink mt-7 w-full py-[14px] text-[15px]">
              {CALL_CTA}
            </ActionLink>
            <p className="mt-3 text-center text-[13px] text-ink-faint">
              We reply within one business day.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className={SECTION}>
          <div className={HEAD_SPLIT}>
            <div className="min-w-0">
              <h2 className="display max-w-[26ch] text-[clamp(30px,3.4vw,72px)] leading-[1.06] text-ink text-pretty">
                Two founders who run every audit themselves.
              </h2>
            </div>
            <p className="max-w-[56ch] text-[clamp(16px,1.15vw,20px)] leading-[1.7] text-ink-soft">
              We&rsquo;re based in {NAP.city}, {NAP.region}. One of us builds
              the measurement platform, and the other works with every client
              who uses it.
            </p>
          </div>

          {/* FounderCards: what each founder does, their own reason, and a
              photo the day one exists. No names (2026-11-30). */}
          <div className="mt-12">
            <FounderCards />
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
