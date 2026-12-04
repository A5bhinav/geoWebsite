import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Eyebrow from "@/components/Eyebrow";
import PageSchema from "@/components/PageSchema";
import { REPORT_STEPS } from "@/components/ReportPages";
import ReportTour from "@/components/ReportTour";
import { EYEBROW_GAP, HEAD_SPLIT, SECTION_X } from "@/lib/layout";
import { SAMPLE_CLIENT, SAMPLE_CYCLE } from "@/lib/sample";
import { crumb } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sample AI Visibility Report",
  description:
    "Walk the whole report: mention rate by engine, share of model, the buying-journey split, cited sources, fact-sheet contradictions and verbatim answers.",
  path: "/sample-report/",
});

/**
 * THE REPORT, AS THE PDF (Josh, 2026-12-01: "have the visual be a persistent
 * graphic of the sample report starting with the top of the first page, with
 * it being annotated / notes on the sides of the graphic talking about each
 * section", then "make the page the blue, and have the graphic white / make
 * the sample audit look like an actual pdf and actual areport though. Remove
 * scroll snapping"). The blue went on 2026-12-03 ("return the sample report
 * page to the same theme and colours as the other pages. The complete blue
 * feels weird"), so the page is white like every other, and the report sits
 * on a viewer panel inside it ("the white on white looks weird", the same
 * day), grey at first and then navy ("make the backgorudn around the sample
 * report be ark blue"). On the panel, the report is a white PDF from the top
 * of its cover to its fix list, and the notes beside each page say what it
 * answers and how to read it (components/ReportTour.tsx).
 *
 * Before that (2026-09-16, "show the reader the page") the page walked the
 * sections as separate blocks, copy on the left and the section's card on
 * the right. The notes keep that walkthrough's approved copy. New, for Josh's
 * sign-off (website-plan §6): the cover's two notes, the ledger's and the fix
 * list's right-hand notes, and everything printed on the pages themselves
 * that the cards did not carry (headings, ledes, captions, figure notes).
 *
 * The figures are the illustrative cycle in lib/sample.ts: 100 questions on
 * five engines at five runs, 2,500 answers, one business that is named when a
 * buyer already knows it and almost never when the buyer describes a problem.
 * Every sentence on a page that carries a number computes it from there, and
 * every page carries the illustrative label; nothing here is a real client.
 *
 * Sections 1 to 7 and the two appendices are the measurement report. The
 * retrieval checks and the fix list are what the audit adds on top. The
 * pages themselves are defined in components/ReportPages.tsx, which the home
 * hero reads too.
 */


export default function SampleReport() {
  return (
    <>
      <PageSchema
        meta={metadata}
        path="/sample-report/"
        trail={[crumb("/sample-report/")]}
      />

      <section className={`${SECTION_X} ${HEAD_SPLIT} pb-12 pt-14 md:pb-[60px] md:pt-[68px]`}>
        <div className="min-w-0">
          <Eyebrow>Sample report</Eyebrow>
          {/* The inner pages' common size (2026-12-03, "everything feels
              slightly too large"): it led the report by too much. */}
          <h1 className={`display ${EYEBROW_GAP} max-w-[17ch] text-[clamp(34px,4.4vw,96px)] leading-[1.03] text-ink text-pretty`}>
            The whole report, before you pay for one
          </h1>
        </div>
        <p className="max-w-[54ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft">
          {`Every section, built from the same query set we would run for you. The
          figures below are one illustrative cycle for ${SAMPLE_CLIENT}, a
          fictional client.`}
        </p>
      </section>

      <ReportTour steps={REPORT_STEPS} />

      <Cta
        heading="Want yours?"
        sub={`The audit runs your customers' questions on the same ${SAMPLE_CYCLE.engines} engines, ${SAMPLE_CYCLE.runs} times each. It ends with a ranked fix list and a walkthrough call.`}
      />
    </>
  );
}
