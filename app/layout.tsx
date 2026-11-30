import type { Metadata } from "next";
import { JetBrains_Mono, Libre_Franklin, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import BarFill from "@/components/BarFill";
import { org, professionalService, website } from "@/lib/schema";
import { BRAND, DOMAIN, GOOGLE_SITE_VERIFICATION, TAGLINE } from "@/lib/site";

// Self-hosted at build time by next/font — no external CDN request, so the
// static export stays self-contained. A CDN <link> would break that.
//
// Three families since the sky rework (2026-11-30), each with one job.
// Manrope carries everything a person reads, headlines to footnotes: the
// reference's geometric sans, loaded as the variable font so a headline can
// sit at 460 and a label at 600 with no extra files. Libre Franklin is the
// wordmark and nothing else (the lockup is canonical, brand sheet §07).
// JetBrains Mono is machine output only: rates, run counts, queries, crawler
// tokens (CLAUDE.md, "Design system"). Newsreader, the Giga rework's serif,
// left with it: a serif display over a warm ground was the first of the 2026
// AI-default looks the audit matched.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const franklin = Libre_Franklin({
  variable: "--font-franklin",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal"],
});
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default: `${BRAND}: ${TAGLINE}`,
    template: `%s · ${BRAND}`,
  },
  description:
    "Do the AI engines name your business? We measure ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews: sampled rates, named competitors, sources.",
  openGraph: {
    siteName: BRAND,
    type: "website",
  },
  /**
   * Snippet permissions, stated rather than defaulted.
   *
   * Engines cap how much of a page they will quote unless told otherwise, and
   * a company whose product is "get quoted in AI answers" should not be
   * shipping the default cap on its own pages. `-1` means no limit.
   *
   * This is index/follow for the whole site. `app/not-found.tsx` overrides it
   * with noindex, which geo.spec.ts asserts: a dead URL must never compete in
   * search or surface in an AI answer.
   */
  /* Emitted only once a token exists, so the site never ships an empty or
     placeholder verification tag. See lib/site.ts for how to obtain one. */
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${franklin.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        {/* Arms the empty state of the rate bars before first paint, so a bar
            already on screen never flashes full and then drops to empty on
            hydration (globals.css, "Data fills"). Synchronous and first in
            <body> on purpose. The failsafe strips the class if BarFill never
            mounts: a JS error must never leave the data drawn empty.

            The class is still called `js-reveal` from when copy faded in too
            (retired 2026-11-29). Renaming it changes this script's bytes,
            which harden-export.mjs pins by shape, so it keeps the name. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js-reveal');" +
              "window.__revealFailsafe=setTimeout(function(){d.classList.remove('js-reveal')},2500)})()",
          }}
        />
        {/* The three site-wide entity nodes, @id-linked: WebSite is published
            by Organization, and ProfessionalService names Organization as its
            parent. Per-page WebPage nodes hang off SITE_ID from PageSchema. */}
        <JsonLd data={org()} />
        <JsonLd data={website()} />
        <JsonLd data={professionalService()} />
        <BarFill />
        {/* The floating pills, outside the frame: they ride over the page
            and must never be clipped by its rounded corners. */}
        <Header />
        {/* The frame: the whole page as one white sheet on the sky, the
            reference's signature (globals.css, "The gutter and the frame").
            `site-main` clears the floating header. */}
        <div className="site-frame">
          <main className="site-main flex-1">{children}</main>
          <Footer />
        </div>
        {/* Vercel Web Analytics. Cookieless and first-party: the script and the
            beacon both live under /_vercel/insights on our own origin, so the
            CSP's `script-src 'self'` and `connect-src 'self'` already cover it
            and no directive changes.

            It measures HUMANS ONLY. It is a JS beacon, and AI crawlers do not
            execute JavaScript (Vercel + MERJ, 500M GPTBot fetches, zero JS
            executions — cited in content/learn/is-your-website-invisible-to-ai-crawlers.md).
            So this answers "did visitors convert", never "is GPTBot fetching
            us". That second question needs request logs, not a beacon.

            Gated on VERCEL, which only Vercel's builder sets. /_vercel/insights
            exists solely on Vercel's edge, so in a local build the script 404s
            on every page load: it took the Playwright suite from 44s to 11
            minutes of waiting on a request that can never succeed, and a gate
            that slow is a gate people stop running. Production is unaffected;
            the branch resolves at build time, so nothing ships to decide it. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
