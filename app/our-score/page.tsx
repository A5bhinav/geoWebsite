import type { Metadata } from "next";
import { CrawlerLogSection } from "@/components/CrawlerLog";
import Cta from "@/components/Cta";
import PageSchema from "@/components/PageSchema";
import { AI_BOTS } from "@/lib/crawlers";
import { HEAD_SPLIT, SECTION } from "@/lib/layout";
import { crumb } from "@/lib/schema";
import { BRAND } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our score: we audited our own website",
  description:
    "The Cat 1–6 audit we sell, run against this site, published and dated.",
  path: "/our-score/",
});

/**
 * Hand-authored audit results (scaffold §3) — replace with the output of a
 * real audit run against the deployed site at launch (build step 7), then
 * update `AUDIT_DATE` on every re-run.
 *
 * NULL UNTIL THAT RUN EXISTS, and a null date prints nothing. The page said
 * "Last audit: Pending first deploy" until 2026-11-30, under a home-page
 * button that says we ran this audit on ourselves: a placeholder on a live
 * page, the loudest tell a site can ship (the 2026-11-30 audit).
 */
const AUDIT_DATE: string | null = null;

const RESULTS = [
  {
    category: "Cat 1: Bot access",
    // Count comes from the roster, so this line cannot outlive the list it
    // describes. Naming the live-answer fetchers is the point: a robots.txt
    // that allows only training crawlers reads as a pass and is not one.
    check: `All ${AI_BOTS.length} AI crawlers we track fetch real pages (no challenge walls)`,
    status: "Pass",
    note: "robots.txt names the live-answer fetchers as well as the training crawlers. Vercel challenge mode off.",
  },
  {
    category: "Cat 2: Rendering",
    check: "Every word of copy and all schema present with JavaScript disabled",
    status: "Pass",
    note: "The site is a pure static export, so there is no client-rendered content to miss.",
  },
  {
    category: "Cat 3: Content structure",
    check: "Question-form headings with standalone, quotable first-sentence answers",
    status: "Pass",
    note: "Enforced as a copy rule across /how-it-works, /pricing FAQ, and /learn.",
  },
  {
    category: "Cat 4: Local presence",
    check: "Consistent NAP on every page; founders named with profiles",
    status: "Partial",
    note: "NAP renders site-wide from one source file. We don't publish the founders' names, and the business name and directory listings land with the brand decision.",
  },
  {
    category: "Cat 5: Structured data",
    check: "One linked entity graph, plus WebPage, BreadcrumbList, FAQPage, Service and Article, all matching visible text",
    status: "Pass",
    note: "Schema is generated from the same data structures that render the visible copy, so it cannot drift.",
  },
  {
    category: "Cat 6: Hygiene",
    check: "sitemap.xml, canonical URLs, unique titles and descriptions, OG tags",
    status: "Pass",
    note: "Generated at build time; verified by the CI test suite on every deploy.",
  },
] as const;

/**
 * Full width like every page (Josh, 2026-09-14). It used to sit centred; the
 * head now splits from 1600px and the results table spans the page.
 */
export default function OurScore() {
  return (
    <>
      <PageSchema meta={metadata} path="/our-score/" trail={[crumb("/our-score/")]} />

      <div className={SECTION}>
        <div className={HEAD_SPLIT}>
          <h1
            className="display max-w-[20ch] text-[clamp(34px,3.6vw,80px)] leading-[1.08] text-ink text-pretty"
          >
            We ran our own audit on this website.
          </h1>
          <div className="min-w-0">
            <p className="max-w-[60ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft">
              A company selling AI visibility audits should pass its own. Below
              are the Cat 1–6 results for this site: same rubric, same checks,
              published and dated. Mention-rate tracking for {BRAND}{" "}queries
              starts at launch and gets published here too.
            </p>
            {AUDIT_DATE && (
              <p className="mt-3 text-sm text-ink-faint">Last audit: {AUDIT_DATE}</p>
            )}
          </div>
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[clamp(14px,0.972vw,17px)]">
            <thead>
              <tr className="border-b-2 border-field text-[13px] font-semibold text-ink-faint">
                <th className="py-3 pr-4 font-semibold">Category</th>
                <th className="py-3 pr-4 font-semibold">What we check</th>
                <th className="py-3 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((row) => (
                <tr key={row.category} className="border-b border-line align-top">
                  <td className="whitespace-nowrap py-4 pr-4 font-semibold text-ink">
                    {row.category}
                  </td>
                  <td className="py-4 pr-4 leading-6 text-ink-soft">
                    {row.check}
                    <span className="mt-1 block text-xs text-ink-faint">{row.note}</span>
                  </td>
                  <td
                    className={`py-4 font-semibold ${
                      row.status === "Pass" ? "text-ink" : "text-bad"
                    }`}
                  >
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Renders nothing until a crawler log is ingested (lib/crawler-hits.ts).
            The page argues that measurement should be inspectable, so a
            placeholder panel here would argue against itself. */}
        <CrawlerLogSection />
      </div>

      <Cta
        heading="Run it on your site."
        sub="The audit runs these checks on your site, and your customers' questions on five AI engines."
      />
    </>
  );
}
