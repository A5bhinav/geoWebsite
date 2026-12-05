# Marketing Website — Sitemap & Copy Draft

Status: draft v1 (2026-07-20). Audience: general ("your business") — flexes between
local SMBs and startups via examples, per founder decision. **Conversion
(revised 2026-11-29, Josh): pay for the Full AI Visibility Audit, or book a
call.** The Free AI Visibility Check still runs and feeds the teaser pipeline,
but it is the quiet fallback now, not the primary CTA (§6, "Conversion
redesign").

Copy rules baked in throughout (from gtm-legal-readiness.md + smb-pivot-plan.md):
never guarantee placement or rankings; report sampled rates, not point-in-time ranks;
every statistic carries a named source; no "AI domination" language. Honesty is the
positioning, not just the legal posture.

**Brand name: `Sable`, locked 2026-08-02 (Josh).** It lives in `lib/site.ts`
as `BRAND`; occurrences of `[Brand]` below are historical and read as Sable.
`[$X]` = pricing placeholders, still open.

---

## 1. Sitemap

```
/                    Home
/free-check          Free AI Visibility Check  ← primary conversion page
/sample-report       Sample Report (anonymized real teaser)
/how-it-works        Methodology
/pricing             Pricing
/learn               Learn hub (FAQ-style articles)
/learn/<slug>        Individual articles
/about               About the founders
/contact             Contact / Book a call
/our-score           We audited ourselves (dogfood page)
```

Navigation: Home · How it works · Sample report · Pricing · Learn · About — with
"Free visibility check" as a persistent button-styled nav item. Footer: full page
list, business name + city (NAP), email. (The founders' LinkedIn links were
removed site-wide 2026-11-30, Josh; §6, Contact rework, item 9.)

**Revised 2026-09-14 (Sable redesign, §6):** the header nav is How it works ·
Sample report · Pricing · About, per the design. Learn is still linked from the
footer page list on every page, so no article loses an internal link. The
persistent bottom CTA bar is gone; the fixed header carries the CTA on every
page, which is what the rule below asks for.

Rule: every page has the primary CTA visible without scrolling back up (sticky
header button), and no page is more than one click from the sale. Since
2026-11-29 the sale is the audit or a call: the header carries "Book a call"
and "Get your audit" on every page, and `funnel.spec.ts` asserts a visible link
to `AUDIT_HREF` or `CALL_HREF` from every route.

---

## 2. Page-by-page copy

### Home (/)

**Rebuilt 2026-11-29 to sell the audit** (Josh: "reimagine the entire landing
page ... the flow should be centered around getting them to pay for an audit /
book a call"), re-laid out the same day in giga.ai's composition, and **re-laid
out again 2026-11-30 in the sky rework** (Josh: "Overhaul the current design,
imitating the site of the screenshots attached and when rebuilding use the
principles you just established"; §6, Sky rework). Copy lives in
`lib/home.ts`. The Giga home is in git at the commit before the sky rework; the
home before that at `ca08027`, and the long-form copy at `5ad0939`.

The order is the story a first-time visitor needs, each section using only
what the ones above it have said (§6, "The home's order"); each slot keeps
the reference's composition with Sable's own content in it. Every section
that ends in a decision ends in the same pair: **Get your audit** (filled)
and **Book a call**.

Since the rhythm pass (2026-12-04, §6) the sections after the fold fall
into three acts, close together inside an act and a long pause between:
**the problem** (items 2 and 3), **the audit** (items 4 to 7) and
**buying** (items 8 to 10). Since later that night each act also stands on
its own ground, blended over about a screen (§6, "A ground per act").

1. **Fold**, centred, five things and about 45 words, then the product in
   a viewer that fades into the page (§6, "The Attio and Profound pass" and
   "No frame of hairlines"; on the dawn sky from the morning of 2026-12-03
   until the pass):

   > [ $1,197 one-time, walkthrough call included ]  (links to #pricing)
   >
   > ## Get your business
   > ## recommended by AI.
   >
   > Sable shows you what AI tells your customers about you, and what to fix
   > first.
   >
   > [ Get your audit ] [ Book a call ]
   >
   > (five filled run marks) Every question runs five times on each engine

   Under it a sky panel with **the report** rising out of it (2026-12-03, §6,
   "The home benchmark"): three pages of the PDF from /sample-report, the
   verbatim answers in front, the cover behind on the left, the fix list
   behind on the right, and one floating label, "Fix list", where the
   reference floats its own. It shows the PDF because the PDF and a
   walkthrough call are what an audit buyer receives. The proof line stands
   where the reference runs a star rating: we have no ratings, so it carries
   the method.

2. **The problem**: "Your customers are asking AI for recommendations."
   over **the answer demo** (§6, "Product demos", 2026-12-04): on the page
   in three open columns, no window round it: the six questions customers
   ask (kinds of question across mixed businesses, no business named), the
   agency one asked and the answer naming three competitors and leaving
   the client out, and beside it the audit's readout, the same question's
   five runs. It assembles as it scrolls in. Until then the questions stood in a grid
   of bubbles with "Read a full sample report" under them.

3. **The evidence**: the sentence "When a customer asks AI who to hire, it
   answers with a short list. If you're not on it, you never hear about that
   customer." as the big statement, over the three cited figures
   (`PROBLEM_STATS`): BrightLocal's 45% drawn as 45 of 100 marks and
   Sterling Sky's 3× fewer as nine marks over three, side by side, and
   McKinsey's $750B projection as a strip under them (a projection is not
   drawn).

4. **What our audit tells you**, as **the findings tour** (2026-12-04):
   "Built from the questions your customers ask. Every number is a rate
   from repeated runs, with the count beside it." and "Read a full sample
   report", then the six findings as tabs, each beside the sample report's
   own page that answers it, and last "A ranked fix list, walked through on
   a call" beside the fix list. It steps through them on its own until the
   reader picks one. Until then the findings were rows with a mono sample
   line each, followed by two showcase cards ("The visibility report" and
   the fix list), which the tour absorbed.

5. **The five runs** (2026-12-03): "Five engines, five runs each" over "AI
   answers change from one run to the next. So we ask every question five
   times on each engine, and count the runs that name you." Then a panel:
   the category question from the illustrative report, then its totals,
   **5** of 25 runs for the client against **17** for its top competitor,
   set large over their own columns (the rhythm pass, 2026-12-04; they were
   one sentence under the table until then), then the five runs on each
   engine, the client's marks beside its competitor's. Each engine keeps
   its maker and crawler tokens (lib/crawlers.ts), so the coverage grid this
   replaced still has its job done. Words, never logos. It comes here, after
   the report, as the method behind the numbers the visitor has just seen;
   it opened the sheet for a day, where the reference runs client logos,
   until Josh read the page in order (§6, "The home's order").

6. **The whole sample audit** (the rhythm pass, 2026-12-04): "Where AI
   names you" over "The sample audit asked 100 questions, five times on
   each engine: 2,500 answers. Each mark is one answer, lit where it named
   Bluequarry Growth." Then the field: all 2,500 answers as marks, wider
   than the column, in five blocks by what the customer asked ("Asked about
   the business by name", "Asked for the best in its category", "Compared
   options", "Described a problem", "Asked a related question"), each with
   its count (341 of 375 down to 5 of 250), and under it: "When customers
   asked about Bluequarry Growth by name, 341 of 375 answers named it. When
   they described a problem, 19 of 625 did." Every number is computed from
   the illustrative cycle. The step up from one question (25 answers) to
   the whole audit.

7. **How it works**: "How the audit works" / "What happens after you pay, and
   how much of your time it takes." Start · Approve the facts · We run it ·
   Walk through it (they are a sequence, so they are numbered), down one
   line since the rhythm pass, each number on the line and each step's
   picture across from its words, alternating sides: the audit or a call
   first, the fact sheet approved (its six fields), one answer graded for
   presence, prominence and accuracy, the fix list with where each fix
   lives. Until then four columns, each over a small window, the third of
   them the twenty-five runs.

8. **Pricing**, on the page: "Start with the audit" / "Pay once and keep the
   report and the fix list, whether or not you work with us after." The
   audit's navy card at $1,197 one-time with its six inclusions and the pair.
   Beside it, **Ongoing GEO**: "After the audit, if you want it",
   **$597–$2,497 a month** (Essential to Authority), one line on the work,
   and the small print "Each plan adds a one-time onboarding fee in the first
   month. We're booking our first implementation clients now." No list of the
   plans, by design (Josh, 2026-11-30). Under the cards the
   no-rankings line and the quiet fallback to the free check.

9. **Before you buy**: the nine buying questions as an accordion with its own
   FAQPage schema. Four answers are shared verbatim with /faq. Each answer
   unrolls as it opens. The ninth (2026-12-03), "How is this different from a
   free AI visibility scan?", answers the competitors' free "audits".

10. **The close**: "See what AI tells your customers about you." /
    "One audit, five engines, and a fix list you keep. $1,197, one-time." and
    the pair, then the footer, which the page fades into: a band across the
    whole page, under the "Sable" wordmark and the dawn's glow.

No turnaround time is stated anywhere on the page: none has been decided, and
the site does not invent operational promises.

---

### Free AI Visibility Check (/free-check) — the free fallback (THE conversion page until 2026-11-29)

This is where cold-email links land. Minimal nav, zero distractions.

> ## What does AI say when customers ask about businesses like yours?
>
> We'll run real customer questions through ChatGPT, Claude, Gemini, Perplexity
> and Google AI Overviews, then email you a short report. Free, no call
> required.

**Form fields:** Business name · Website · City / service area · What do you do?
(short free text) · Email. One button: **Run my free check**.

**Under the form ("What you'll get"):** what the AI engines said, word for word ·
the competitors named instead of you · the sources the AI cited · whether AI
crawlers can read your website.

**Confirmation state:** "Got it. We're running your check. Your report will land
in your inbox within 1–2 business days." (Buys time for the teaser pipeline +
manual review; captures the email regardless.)

Ops note: submissions go to a queue you vet before spending API budget — protects
`MAX_AUDIT_COST_USD` from freebie floods and lets Josh prioritize real prospects.

---

### Sample Report (/sample-report)

> ## This is what you actually get.

An anonymized real teaser ("Berkeley plumbing company, May 2026" or an early
startup client), shown as rendered pages, annotated with margin notes:

- Verbatim AI answers with the client's absence highlighted
- The competitor names that appeared instead
- Mention-rate table ("mentioned in 2/10 runs on ChatGPT, 0/10 on Google AI")
- The cited-sources checklist (red/yellow/green)
- The prioritized fix list from the full audit

Close with: "Want yours? → Free visibility check."

**As built (2026-12-01):** "rendered pages, annotated with margin notes" is
now literally the page. On a navy viewer panel inside the site's white page
(the whole page was blue from 2026-12-01 to 2026-12-03, and the panel grey
before it went navy the same day), the illustrative
cycle's report is a white PDF, cover to fix list, twelve US Letter pages,
each with its notes in the margins. The scroll is native. The close became
the audit-or-call band with the conversion redesign. Decisions in §6, "The
sample report as one annotated document".

---

### How It Works (/how-it-works)

Transparency page = credibility page = GEO content. Question-form H2s throughout
(each is FAQPage-schema fodder):

- **Which AI engines do you measure?** ChatGPT, Google AI Overviews / AI Mode,
  Gemini, Perplexity, Claude — both what models "know" and what they find when
  they search live.
- **Why do you run every question multiple times?** AI answers change between
  runs — a single fetch is a coin flip. We sample repeatedly and report rates.
  Anyone showing you a single-run "AI rank" is measuring noise.
- **How do you judge the answers?** Every answer is graded for presence,
  prominence, and accuracy against a fact sheet about your business that you
  approve — so "the AI mentioned you but got your pricing/hours/services wrong"
  is a finding, not a blind spot.
- **What's in the audit?** Beyond visibility: can AI crawlers read your site at
  all (many firewalls silently block them), does your content exist without
  JavaScript, structured data, whether the sources AI cites in your category even
  know you exist.
- **Can you guarantee results?** No — and no one honest can. [Repeat the honesty
  block.]

---

### Pricing (/pricing)

**Rewritten 2026-11-30.** Head: "Start with the audit, or start smaller." /
"The audit is $1,197, one-time, and ends with a ranked fix list. The free
check is a shorter version at no cost, and Ongoing GEO runs from $597 to
$2,497 a month." Three tiers: the free check ($0), the audit ($1,197
one-time, featured), and **Ongoing GEO** ($597–$2,497 a month, no list of
plans; the small print carries the onboarding fee). The history below is the tiers as
first planned:

1. **Free Visibility Check — $0.** The short report. Where you stand on the big
   three engines, who's named instead of you. *[Get started]*
2. **Full AI Visibility Audit — [$X] one-time.** Full query set across all
   engines, sampled runs, judged answers, accuracy findings, and a site and
   off-site audit. You get a report and a walkthrough call.
3. **Ongoing GEO — [$X]/mo.** We work the roadmap ourselves: implement the fixes
   on-site and off-site, then re-run the audit so the client sees what each change
   did. Before/after mention rates, new competitors, new sources. Carries the line
   "Now booking our first implementation clients" until there is a book of them.
   This is the tier
   the business is actually aimed at (decision 2026-07-25, Josh): the audit is the
   way in, the implementation is the product. Copy still promises WORK, never an
   outcome — no tier may imply a ranking or placement result.

FAQ under pricing: "Do you do the fixes too?" (answer per your current service
scope) · "How long until AI answers change?" (honest: weeks-to-months, and we
measure rather than promise) · "What do you need from me?" (a fact sheet + 30 min).

---

### Learn (/learn) — the GEO content engine

Launch with 5 articles, each answer-first (first paragraph is the quotable
answer), each targeting a question AI engines themselves get asked:

1. What is GEO (Generative Engine Optimization)?
2. Why doesn't ChatGPT mention my business?
3. Which sources do AI engines actually cite? (category-by-category, with data)
4. Is your website invisible to AI crawlers? (the CDN/WAF-blocking problem)
5. AI search vs. traditional SEO: what actually changed?

These pages are how *[Brand]* itself gets cited by AI engines — your customers'
first question to ChatGPT is often "what is GEO / why am I not in AI results,"
and these are the pages that answer it.

---

### About (/about)

> ## Two founders, measuring the thing everyone else is guessing about.

Real names, real faces, real city. Abhi (technical — built the measurement
platform) and Josh (works directly with every client). Why you started it, one
paragraph each. E-E-A-T is a ranking input for the engines you sell visibility
in — practice what you preach: Person schema for both and Berkeley NAP in the
footer. (LinkedIn links left the site 2026-11-30, Josh.)

**SUPERSEDED 2026-11-30 (Josh): no founder names on the site** (§6, Contact
rework, item 10). The page keeps "Two founders" and both cards, led by what
each founder does, with no names and no Person schema.

---

### Our Score (/our-score) — the dogfood page

> ## We ran our own audit on this website.

Publish the actual Cat 1–6 results for the marketing site itself, and the mention
rates for "[Brand]"-related queries, updated on a cadence, dated. Close: "Run it
on your site.", with the conversion pair.

This page is the single most differentiating thing on the site — no competitor
publishes their own audit of themselves.

---

### Contact (/contact)

**Rebuilt 2026-11-30 as one form** (Josh: "it should be a lot more streamlined
... an integrated form / booking link / other things for less friction to
inquire"; §6, Contact rework). Both conversion buttons land here until their
real destinations exist, and the hash picks the matching choice (`#audit`,
`#call`). The composition is /free-check's: head left, the form in a white
card right, the supporting lines under the head.

> [ Contact ]
>
> ## Start your audit or book a call
>
> Tell us where to look and what you need. We reply within one business day.

**The form:** "What would you like to do?" with three choices, each with one
fact under it: Start the audit ($1,197, one-time) · Book a call (20 minutes) ·
Ask a question (We reply by email). Then Business name · Website (a bare
hostname is fine) · Email · "Anything we should know? (optional)", which
becomes "Your question" and turns required for a question. The button names
the choice: **Request the audit** / **Request a call** / **Send my question**.
The confirmation names what happens next and the address we will reply to,
with "Wrong address? Edit and resend".

**Beside it:** "What happens next" (we reply within one business day; a
20-minute call with Josh if you'd like to talk first; you pay and approve a
short fact sheet; we run the audit and walk you through it on a call), "Or
reach us directly" (the email, and the booking and checkout
links on the day they exist), then "Prefer a first look before you buy? Run
the free AI visibility check."

---

## 3. GEO rubric build checklist (dogfooding Cat 1–6)

- **Rendering (Cat 2):** Fully static / server-rendered HTML. Every word of copy
  and all schema present in the raw HTML response with JavaScript disabled. No
  client-only rendering for content.
- **Bot access (Cat 1):** robots.txt explicitly allows every roster crawler in
  `lib/crawlers.ts`. **Widened 2026-07-31.** The original seven named GPTBot,
  ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Bingbot and
  CCBot, which is a *training-crawler* list. The bots that fetch a page to
  answer a live question are different ones and none of them were named:
  **OAI-SearchBot** and **ChatGPT-User** (not GPTBot) are what put a page in a
  ChatGPT answer, **Googlebot** (not Google-Extended) is what fetches for AI
  Overviews, and Claude-User, Perplexity-User, Applebot-Extended,
  meta-externalagent, Amazonbot, DuckAssistBot, MistralAI-User and
  Google-CloudVertexBot cover the rest. Verify the host/CDN (Vercel) isn't
  challenge-blocking them. Add to CI (see §4).
- **Schema (Cat 5):** an `@id`-linked graph, not a pile of loose blocks.
  **Revised 2026-07-31.** Organization is the canonical entity node
  (`/#organization`), WebSite (`/#website`) names it publisher,
  ProfessionalService (`/#service`) points back at it via `parentOrganization`,
  and both founders get stable Person `@id`s so the founder in the org block
  and the one on /about are one entity, not two. Every page carries a WebPage
  node (ContactPage / AboutPage / CollectionPage where the subtype fits) plus a
  BreadcrumbList. Then: FAQPage on /how-it-works, /pricing FAQ; Service ×2 on
  /pricing; Person ×2 on /about; Article on /learn posts, **authored by the
  named founder in the markdown frontmatter, not by the Organization**. Schema
  content must match visible text (your own validator checks this), which is
  why the article byline had to become visible in the same change.
  **Revised 2026-11-30 (Josh): no founder names on the site**, so no Person
  nodes at all: the Organization has no `founder`, /about carries none, and
  each Article credits the Organization by `@id` under a visible "Sable"
  byline. geo.spec.ts checks the byline and fails if a name ships anywhere.
- **Content structure (Cat 3/4):** Question-form H2s; answer-first paragraphs
  (the first sentence under each heading is the standalone, quotable answer);
  cited statistics with named sources (citation bait); consistent NAP in the
  footer of every page.
- **Hygiene:** sitemap.xml, canonical URLs, unique titles/meta descriptions, OG
  tags, fast static pages. Per your own research discipline: no llms.txt (Google
  has said it doesn't use it — don't ship theater you'd flag in a client audit).
  - **Canonicals shipped 2026-07-31, and were genuinely missing before that.**
    Zero of 16 built pages carried a `<link rel="canonical">`. The old scaffold
    §4 line "canonical via `metadataBase`" was simply wrong: `metadataBase` only
    resolves *relative* metadata URLs and never emits the tag. Each page now
    sets `alternates.canonical`, and geo.spec.ts asserts every page's canonical
    equals `DOMAIN + path` so it cannot drift.
  - **Snippet permissions are explicit** (`max-snippet:-1`,
    `max-image-preview:large`, `max-video-preview:-1`, site-wide from the root
    layout). A company selling "get quoted in AI answers" should not leave the
    quotable length at the engine's default.
  - **`/feed.xml`** — an RSS 2.0 feed of /learn, built from the same
    `getAllArticles()` the index and the sitemap use. A machine-readable
    discovery surface that costs nothing and is not theater, unlike llms.txt:
    feeds are a format consumers actually poll.
  - **Sitemap `lastModified` stays OFF for the ten static pages, on purpose.**
    Articles carry it because `content/learn/*.md` has a real `date`. The static
    pages have no honest source for one: file mtimes on a fresh Vercel checkout
    are the build time, so emitting them would tell every engine that all ten
    pages change on every deploy. That is a fabricated freshness signal, which
    is exactly the kind of thing this rubric flags in a client audit. Revisit
    only if a real per-page edit date exists.

## 4. Playwright QA loop (build + CI)

1. **Design iteration:** screenshot every page at 390px / 768px / 1440px after
   each change; critique against the clean-and-conventional bar; fix; repeat.
2. **GEO self-check (the mini-audit, run on every deploy):** fetch each page with
   JS disabled → assert full copy + JSON-LD present in raw HTML; fetch as GPTBot/
   ClaudeBot/PerplexityBot user agents → assert 200s, no challenge pages; validate
   JSON-LD parses and required types exist per page.
3. **Funnel tests:** from every page, reach /free-check in ≤1 click; submit the
   form end-to-end; confirmation renders; queue receives the entry.
4. **Competitor reference shots:** Profound, Peec, Otterly, Local Falcon,
   BrightLocal — side-by-side screenshots for layout/tone reference (conventional
   and clean, not novel).

## 5. Conversion flow map

Revised 2026-11-29 (conversion redesign, §6). The audit is sold directly; the
free check is the fallback for a visitor who will not buy yet.

```
Cold email / LinkedIn / AI citation / word of mouth
        → Home (or any page; the header carries the pair)
        → "Get your audit"  → checkout (AUDIT_HREF)  → Full Audit $1,197
          "Book a call"     → booking (CALL_HREF)    → 20 min with Josh → audit
        → walkthrough call → Ongoing GEO [$X]/mo

Not ready to buy → /free-check → email report (1–2 days) → Josh follow-up
```

`AUDIT_HREF` and `CALL_HREF` point at the form on /contact (`#audit`, `#call`,
each choosing its option) until a Stripe Payment Link and a booking page exist
(`AUDIT_CHECKOUT_URL`, `BOOKING_URL` in lib/site.ts). Until then a purchase is
a request through that form, then an invoice by email.

Instrument each step (simple analytics: form submits, report-email link clicks,
call bookings) so you know where the funnel leaks.

## 6. Decisions & open items (updated 2026-07-20)

**Decided:**

- Audience (settled 2026-07-22, founders): **audience-general.** The company
  serves any business type; the site keeps neutral "your business" copy with
  mixed examples (local trade + software). Do NOT retilt the site to a single
  vertical. Operational note for outreach (not site copy): the teaser pipeline
  currently delivers end-to-end for consumer-product companies; B2B SaaS needs
  one validation run; local SMBs need the geoPromptRunner smb-pivot refactor.
  Aim outbound at what the pipeline can serve; inbound from any audience goes
  to the manual queue as usual.
- Stack: **Next.js static export, deployed on Vercel.** One framework across the
  repo; satisfies the Cat 2 SSR/static requirement.
- /free-check submissions: **manual queue at launch.** Vet each submission, then
  run the teaser and email the report ("within 1–2 business days" promise).
- Visual direction: **the "weir" system** (Poppins, fixed pastel gradient,
  Berkeley blue `#003262` ink/fills, California gold `#fdb515` as the single
  accent, pill buttons, persistent bottom CTA bar), imported from Claude Design
  on 2026-07-20 and applied as a pure restyle. Reference: `mockup/weir-style.html`;
  rules in CLAUDE.md "Design system". Superseded the IBM Plex / editorial
  mockups, which were deleted 2026-07-25 (recoverable at
  `git show 5ad0939:mockup/index.html`) once the copy pass below replaced the
  last thing they were being kept for. The restyle itself changed no copy; the
  prototype's reworded headlines (e.g. "When AI recommends a business…") were
  never adopted.
- Copy voice (settled 2026-07-25, Josh): **plain-language pass across every page.**
  Three standing rules, applied site-wide and binding on new copy: (1) **no em
  dashes anywhere in visible copy** — use a period, comma, colon, or `·`; en
  dashes stay for ranges ("1–2 business days", "Cat 1–6"). Metadata titles use
  `Page: subtitle`, and the layout title template is `%s · [Brand]`. (2) Sentences
  stay short; two clauses max, and prefer two sentences to one long one. (3) Cut
  filler intensifiers ("actually", "exactly", "properly" outside the locked H2,
  "real X, real Y, real Z" triads) and hedges. Section bodies are still ≤2
  sentences per the claim-and-artifact rule; the copy above reflects the pass.

- Message clarity pass (2026-07-28, Abhi): a reader outside the project could
  not tell what the company sells. Five fixes, all on the "is this for me / what
  do I get" axis:
  1. **The offer has ONE name.** Six competing strings shipped at once ("Free
     check", "free AI check", "free visibility check", "Free AI Visibility
     Check", "Get your free check", "Run my free check"). Canonical forms now
     live in `lib/site.ts` as `OFFER` / `OFFER_TITLE` / `OFFER_SHORT` /
     `OFFER_CTA`. **Never hardcode the offer name in a page.** `OFFER_SHORT`
     ("Free AI check") exists only for the header pills, where the full name
     cannot fit beside the logo and menu button at 390px.
  2. **Home section order now matches §2 above.** "The shortlist got smaller"
     shipped second-to-last, so the page explained the method before the
     problem. It now sits directly after the stat row.
  3. **The hero states the business model.** Added "Then we do the work the
     numbers point to." Previously the only plain statement that we do the
     work, not just the measuring, was one subordinate clause in step 3 and
     the footer tagline.
  4. **"We measure it. Properly." → "We measure your AI visibility. Properly."**
     "It" had no antecedent at that point in the page. This edits a locked H2;
     the locked word ("Properly.") is retained.
  5. **Mixed examples restored** in the shortlist paragraph (local trade +
     software), per the settled audience decision above. **Note for Josh:**
     this overrides `example-swap-plan.md` §2, which specified an agency
     example there. All three home stat tiles cite local-business research, so
     an agency-only home page contradicts both the stats and "do not retilt to
     a single vertical". The B2B-agency *scenario* (hero card, sample report,
     how-it-works) is untouched.

  Also fixed in the same pass: `/free-check` listed three engines (no Gemini)
  in both its metadata and body, and `/pricing` said "the big three engines",
  while the rest of the site says four. **Engine count is four everywhere.**

- Crawler log (2026-07-28, Abhi): `/our-score` can publish how often each AI
  crawler actually fetched this site. Pipeline and panel are built; the data
  source is not available yet. **Needs a Vercel Pro plan and a Log Drain** (a
  static export emits no runtime logs, so CDN access logs are the only source).
  Full setup and the reasoning in scaffold.md 6c. Until then the panel renders
  nothing, which is deliberate: invented crawler counts on the dogfood page
  would contradict the page. **Turning it on requires a `/privacy` edit in the
  same commit**, because a drain sends every request log to a new subprocessor.
  `/privacy` now answers "Do you keep server logs?" and promises to name any
  destination before forwarding begins, so activation means naming the drain
  there and removing that promise.

- Home rhythm pass (2026-08-03, Josh): the long-form home read as one module
  repeating. Every block below the fold was a bordered white box on the same
  paper, at the same measure, under the same eyebrow-and-H2 head, for roughly
  4,000 words. Three fixes, all structural. **The copy did not change and the
  section order did not change** apart from the revenue move noted above.
  1. **The card is spent once.** `FeatureCard` backed three grids (engines,
     sources, situations). Sources became a ruled ledger on the ground and
     situations lost their fill, so the four engines are now the page's only
     card set. Do not reach for a fourth grid of boxes without a reason that
     the other treatments cannot carry.
  2. **"Where search lives in 2026" is now a navy band**, the first one on the
     page. The other three sit in the last quarter, so the reader met a single
     unbroken surface for the whole first two thirds. This section has no
     artifact to invert and states the thesis every method section depends on,
     which is why it is the one that flips.
  3. **The situations read as alternatives, not a set.** A bordered box says
     "one of several equal things"; these are three different readers, so they
     get a rule, a numeral, and nothing else.

- **Sable redesign (2026-09-14, Josh).** The site now follows the "Sable" system
  from Claude Design, `mockup/sable-site.dc.html`: Libre Franklin and JetBrains
  Mono with no serif, a cool grey ground, near-black bands with light-beam
  gradients, and Sky as the primary fill on dark. It replaces the Berkeley
  brand-sheet system and the long-form home. Rules in CLAUDE.md "Design
  system". Decisions made while implementing it:
  1. **Home follows the design section for section**: hero with an answer card
     (the live customer questions panel, see 7), the problem and the shift chart, three capabilities,
     how it works, what you get, the comparison table, the closing band. The
     pricing tiers, the before/after scene and the reassurance line left the
     home page; /pricing and /faq still carry them.
  2. **Inner pages take the new look and keep some content** (Josh). The design
     draws /how-it-works, /sample-report, /pricing and /about as a hero plus one
     block. /how-it-works keeps its five method sections and the FAQPage schema
     under the new hero and stage console. /sample-report shows the real report
     artifacts and the fix list where the design had a placeholder preview.
     /pricing keeps its FAQ and Service schema. /about keeps both founder bios
     and the Person schema.
  3. **The About "Book a call" form is a booking panel that links to /contact**
     (Josh). Nothing on the backend accepted it, and a form that does nothing
     is worse than none. The lead path is unchanged.
  4. **Three lines softened** (Josh), because they came closer to an outcome
     promise than the no-guarantee rule allows: "Get your brand recommended by
     AI" is now "Give AI a reason to name you"; "From invisible to recommended
     in three steps" is now "Three steps, repeated every month"; the hero card's
     "After 90 days" became "After the fixes" (and then left with that card, see
     7).
  5. **Held back from the design because rules forbid them:** "results in 60
     seconds" (the queue is manual, and the promise is 1–2 business days); the
     "Trusted by" strip of placeholder client logos (the Home section of §2 rules
     out borrowed logos and unnamed "trusted by" copy); em dashes ("01 — Audit");
     the "exactly" and "actually" fillers; `hello@sable.ai` (`EMAIL` in
     lib/site.ts is the one address).
  6. **Colour contrast beats the design's hex where they disagree**, same as
     the Berkeley pass did: the design's `#8C9BB5` fails AA as text, so every
     text use of it moved to `#5E6E88`, and it survives only as a non-text tone.
  7. **The hero keeps the live customer questions from the previous home page**
     (Josh, same day), in place of the design's static before/after card. The
     query box types six customer questions in turn and each answer names three
     businesses whose names are withheld, drawn as redacted bars in the shape
     an engine answers, with the reader's slot empty under them (revised
     2026-09-16). It shows no
     rates, so there is no before/after number left to soften, and it is CSS
     only, so every question and answer is in the raw HTML. It sits in the
     design's glass card.
  8. **Scroll motion** (Josh, same day: "make it feel more premium"). Reveals
     are longer and softer and come into focus from a slight blur, short lists
     cascade, and rate bars fill as their panels arrive. The page also gained
     scroll-linked depth: dark heroes recede as they leave, the beams in dark
     bands drift, and the large panels settle as they come in. All CSS, all off
     for anyone who prefers reduced motion, and none of it hides copy from a
     crawler. Rules in CLAUDE.md "Motion".
  9. **Full width** (Josh, same day: "make sure it fills the entire width of
     the page when fullscreen"). The 1440px container is gone, so on a laptop
     screen the content no longer sits in the middle 80%. Sections run gutter
     to gutter at every size and headings keep scaling past 1440. From 1600px,
     text-only heads split into heading left and copy right, and FAQ sets run
     across in columns. /contact, /our-score and /404 are no longer centred.
     Reading copy keeps a legible line length inside that grid. Rules in
     CLAUDE.md "Width and alignment".
  10. **Hero composition** (Josh, same day, after the Cerebrium homepage): the
      headline anchors the bottom-left corner in three lines, the lede and the
      actions sit bottom-right with their last line level with it, and the
      live customer questions float in the open space above them. Placement is
      grid lines from 1024px up; the markup order is unchanged, so phones and
      crawlers still read headline, copy, then the panel. The headline is sized
      from its own column and always sets in the same three lines, the second
      sentence on its own line in Sky. In a browser window under 848px tall
      (most 1280, 1366 and 1536 laptops, and a 1440x900 one) the panel drops
      just below the copy
      instead, so the headline is never cut off at the fold. Refined the same
      day at Josh's request: the headline about 10% smaller, and lifted up and
      in from the corner, with the copy rising with it on the same baseline.
      AMENDED 2026-09-17 (Josh: "the live customer questions item be really
      big and sit translucently behind everything", "in the bottom right").
      The questions stop being a column in the fold and become a layer behind
      it: from 1024px up the card leaves the flow, fills the fold's right
      side and scales up 2.5x at 30% opacity, with the headline, the lede, the
      actions and the domain form all reading over it. Enlarged the same day
      ("make it way bigger"), which is also why it is anchored from the top
      and bleeds off the bottom rather than the reverse: at this size it has
      to bleed off one edge, and cropping the top would take the label and the
      question being typed. The
      form and the two proof links stay in flow and stay clickable; the layer
      is `pointer-events-none` so it cannot take their clicks. Below 1024px
      nothing changed: the card is still in flow at full strength, and the
      markup order is still headline, copy, panel. The headline did not move
      or change size. Rules in CLAUDE.md "Width and alignment".
  16. **Home text cut back** (Josh, 2026-09-17: "i feel like there is too much
      text on the home page. Take the 'The Problem' segment for example ...
      rather htan a whole explanation"). The problem section is now the
      heading "Your customers are searching differently", the chart, and three
      cited figures answering the three beats Josh asked for: AI search up
      (45% of U.S. consumers, from 6%, BrightLocal), the shortlist (3x fewer
      businesses in AI answers, Sterling Sky), and the money ($750B of U.S.
      revenue through AI search by 2028, McKinsey). Gone: the paragraph and
      the three prose points. The money figure is McKinsey's channel size, NOT
      a per-business number; the REVENUE_STATS note in lib/stats.ts explains
      why that one does not exist and must not be invented.
      The chart lost its projections in the same pass ("strip it down to just
      the bare minimum"). Its two source links and two methodology caveats
      stay, because a chart without them is the thing we audit other people
      for.
      REVISED 2026-09-18 (Josh: the graph "isn't extreme enough. It should
      really demonstrate and exaggerate the shift to agentic search and
      importnacei n sales"; "the statistics are good, but they aren't
      prominent enough"; "the problem graph and stats cards barely fit onto
      one screen"). Three things, and no number changed:
      - The chart reads as a takeover. The ceiling drops from 70 to 40, the
        rising series becomes a cobalt filled area rather than an ink line and
        carries a heavier stroke than the falling one, the value labels grow,
        and FORRESTER'S OWN 2027 projection comes back, dashed and labelled,
        because it is the point that carries the agentic line above where the
        click line ends. Our own 2028 figures stay out. Asked a third time the
        same day to "make the graph look more extreme", the plot went back to
        the box's full height and the one-screen fit was paid for out of
        padding instead. Asked then to "change the data in the graph", since
        "surely the expectation for agentic search + agentic commerce is
        parabolic to the upside": the forward curve came back to 2028, which
        bends the agentic line up past 2027 and sinks the click line away from
        it, and the ceiling rose 40 to 65 to hold it. Josh's premise checked
        out, and the cited 2030 forecasts are recorded in lib/stats.ts as
        AGENTIC_2030 (Bain: 15-25% of US e-commerce by 2030). None is plotted,
        because their denominators are not Forrester's and mixing them would
        draw a decline. The 2028 points are OURS: dashed, tinted, and carrying
        no number, so nothing quotable on the card is unattributed. The rules
        are in CLAUDE.md, including the two levers that stay off the table, a
        zero baseline and moving a measured reading.
      - The figures are bigger and sit in the reading column beside the
        chart rather than in a strip beneath it, which is also what makes the
        section fit.
      - The section is one row, 680px at 1440x900 against 1127px before, and
        fits one screen from 1280x800 to 2560x1300. A phone still stacks to
        about 1180px, which no layout avoids.
      STILL OPEN: Josh said "for example", so the other home sections are
      candidates for the same cut and have not had it.

  11. **Section variation** (Josh, same day: headings "in the same spot every
      single time" felt stale, and plain text read as generic). Subtle and home
      only: the solution and Why Sable heads centre over their sets, What you
      get mirrors with its head on the right, the three steps sit in glass
      cards on the beams, and the comparison table sits in a white card with
      our column tinted. No copy changed. Rules in CLAUDE.md "Section
      variation".
  12. **The /how-it-works console autoplays** (Josh, same day). On load the
      active stage's bar fills over 6.4 seconds, then the console moves to
      the next stage and loops. Clicking a stage selects it and stops
      autoplay, so the console never moves under someone reading it. It
      pauses while keyboard focus is in the console, while it is off screen
      and while the tab is hidden, and it never runs for anyone who prefers
      reduced motion. With JavaScript off the console works exactly as before.
      Rules in CLAUDE.md "Interactive without JavaScript".
  13. **Each console stage shows its own card** (Josh, same day). The design
      drew one scorecard beside every stage. Now Measure shows the question
      set and how many times each question runs, Diagnose the audit findings,
      Improve the fix list, and Track the same 40 answers re-run. Every fact
      comes from lib/sample.ts, and the question set and fix list moved there,
      so /how-it-works and /sample-report read them rather than retyping them.
  14. **Measurement claims corrected to the real method** (Josh, 2026-09-16,
      from the price list and the Track sample report). K=5 runs per question
      per engine, on five engines: ChatGPT, Claude, Gemini, Perplexity and
      Google AI Overviews. The site had said ten runs across four engines
      everywhere, including /how-it-works §2, the FAQ and the capability copy.
      The illustrative dataset moved with it: 25 answers a question, the client
      named in 5 of them, AI Overviews naming it in none. Still open: the sixth
      platform the full bundle adds, and which per-tier question counts to
      publish. Rules in launch-checklist.md §2.
  15. **The sample report shows the report** (Josh, 2026-09-16: "show the
      reader the page"). /sample-report walks all ten sections in the order the
      Track report prints them, each with that section's artifact rendered:
      mention rate by engine, share of model, the buying-journey split, the
      brand-by-engine matrix, cited sources, fact-sheet contradictions,
      verbatim excerpts, the retrieval checklist, the citation ledger and the
      method appendix. They read one illustrative cycle in lib/sample.ts: 100
      questions, five engines, five runs, 2,500 answers, labelled on every
      card. The "Nine pages" claim went with the rewrite, so that sign-off line
      is closed and "The whole report" is now literally what the page shows.

  **Open for Josh:** two lines that sat near the no-guarantee rule, the old hero
  lede ("so your company appears more often") and Grow's "We get you into the
  ones that matter", left the site with the old home on 2026-11-29. /sample-report's "Nine pages" went
  with the walkthrough rewrite (item 15), and "The whole report" now describes
  what the page actually renders, so neither needs a decision any more. The console's Track
  card shows a second illustrative run (15% to 25% named, Google AI flat).
  Those are the only new sample figures, modest and mixed on purpose; confirm
  them too.

- **Conversion redesign (2026-11-29, Josh).** "Reimagine the entire landing
  page. Essentially scrap everything we have right now. Going forward the goal
  is not necessarily to inform about every bit of AI seo and why it's
  importnat, but the flow should be centered around getting them to pay for an
  audit / book a call. draw inspiration from dovetail, acctual, claude." The
  home is rebuilt (§2, Home); decisions made while building it:
  1. **The sale is the audit, with a call as the alternative, on every page.**
     The header pair, the inner pages' closing band (`Cta`) and the 404 all
     moved from the free check to `ActionPair`. The rule in §1 and
     `funnel.spec.ts` moved with them.
  2. **The audit's price is published: $1,197 one-time**, the standalone
     figure from the v1 price list (launch-checklist §2), set once as
     `AUDIT_PRICE_USD` in lib/site.ts. It also fills /pricing's `[$X]` for the
     audit, and both pages carry it as a schema Offer. The retainer stays
     unpriced on the site; the home says "Scoped on your walkthrough call".
     **Josh to confirm the price should be public.**
  3. **No checkout or booking page exists yet**, so the buttons land on two
     blocks on /contact that say plainly how to buy or book by email. Filling
     `AUDIT_CHECKOUT_URL` (a Stripe Payment Link) and `BOOKING_URL` (Cal.com or
     Calendly) in lib/site.ts repoints every button on the site; both are
     plain links, so no CSP change.
  4. **The free check is the quiet fallback.** It still runs, the canary still
     watches it, and it is linked from the footer, under the home's pricing and
     from /contact. It is no longer a primary button anywhere.
  5. **Removed from the home:** the live customer questions, the shift chart
     (rules kept in CLAUDE.md, code in git at `ca08027`), the capability rows,
     the comparison table and the beams fold. The education they carried lives
     on /how-it-works and /learn.
  6. **Visual direction:** the Sable tokens, type and mark are unchanged; the
     composition is new. Light and centred at the fold (Acctual), the product
     as the hero image, pricing and an FAQ accordion on the page (Claude), one
     night band with numbered steps and the pair repeated after each decision
     point (Dovetail). Rules in CLAUDE.md, "Width and alignment" and "Section
     variation".
  7. **New copy needs Josh's sign-off** (CLAUDE.md copy rule): the headline,
     "One price. No retainer.", the six deliverables, the four steps, the
     "Start here" badge, and the buying FAQ. All of it is in lib/home.ts.
  8. **Inner pages:** only their closing bands, the /about booking panel and
     the /pricing tier buttons changed. /pricing's head still reads "Start
     free. Pay when you want the whole picture.", which no longer matches the
     funnel. It is the next page to align.
  9. **The fold was cut to the references' weight the same day** (Josh:
     "still too much information on the initial screen"): 127 words to about
     60, an 8-word headline to 5, a dashboard to a cover page, and the
     header's "Book a call" from an outlined pill to a text action. §2, Home,
     item 1 has the before and after.

- **Giga rework (2026-11-29, Josh).** "I don't like the existing, just rework
  and imitate giga", with screenshots of giga.ai's whole home page. The
  conversion redesign's copy and order stayed; the look and the composition
  changed, site-wide. Rules in CLAUDE.md, "Design system". Decisions made while
  building it:
  1. **Imitate the design, never the brand.** Giga's composition, serif
     headlines, dark bands, pills, ruled columns, showcase cards and footer;
     none of its copy, marks, photographs or customer logos. Where Giga shows
     something we do not have, the slot carries something true of ours: the
     five engines for its logo wall, our own audit and the founders for its
     customer story, the audit's terms for its funding pill.
  2. **Landscapes are generated, not photographed.** We have no photographs
     and ship no stock images, so `lib/scenery.ts` draws four scenes (dusk,
     lake, canyon, morning) from a seeded generator, served as static .svg
     files. They replace the Sable beams on /how-it-works and /about too.
     **Open: real photography** (licensed or generated) would bring the look
     closer to Giga's; the scenes are one file to swap.
  3. **Type:** Newsreader (variable, with optical sizes) for display
     headings; Libre Franklin stays for body, UI and the wordmark; JetBrains
     Mono for labels. **Palette:** neutral near-black ink over a warm
     off-white ground, near-black bands; Sky and cobalt stay as the bright
     notes. Primary buttons are white on dark and ink on light, all pills.
  4. **Kept from Sable:** the name, the plume mark and its colours, Sky, the
     copy rules, the motion rules, the console, the artifact cards and every
     honesty rule. Giga's orange eyebrow dot became Sky on dark and cobalt on
     light, so the dots and the mark are one blue.
  5. **The fold's terms moved into the pill** (measured 2.1:1 on the horizon
     under the buttons). Every dark hero was re-measured from rendered pixels
     at 360 to 2560 wide and passes AA.
  6. **The 2026-09-14 "Section variation" rule is retired** in favour of
     Giga's rhythm: heads left and facts right on every dark section, the
     variation carried by showcase cards that alternate sides.
  7. **New copy needs Josh's sign-off** (CLAUDE.md copy rule), all of it in
     lib/home.ts and marked NEW there: "The visibility report", "See our
     score", "Based in" and the closing eyebrow "Your audit" (also on every
     inner page's closing band, from components/Cta.tsx). Everything else on
     the page is the conversion redesign's copy, moved, not rewritten.
  8. **Removed:** ReportCard (the light home's report cover) and Beams. The
     report cover's figures live on in the first showcase's glass panel.

- **Copy tightening (2026-11-29, Josh).** An audit for filler, restated
  labels and stock phrasing, applied with Josh's approval. Nineteen edits, no
  layout or behaviour change:
  1. **Labels no longer restate the heading under them:** the home FAQ head is
     "Before you buy" under its "Questions" eyebrow; /faq's eyebrow is "FAQ".
  2. **Filler cut:** the report card's "One report," opener; /about's "The
     fastest route is" and "Then doing something about it."; /our-score's
     "Here's the report."; /faq's "We would rather you know now."; the 404's
     "Everything on the site is one click away below."; the /contact line
     that repeated its own "Email us for times" button.
  3. **The voice rule's banned intensifiers are gone from shipped copy:**
     "actually" (/how-it-works, /sample-report, the crawler log), "exact"
     (/our-score) and "really", "even".
  4. **Claims:** /our-score no longer says "No competitor publishes their own
     audit of themselves" (unverifiable), and its close no longer says "the
     exact report you'd get" (a client audit also runs the engines). "Moves
     the needle fastest" on /how-it-works became "the order the evidence ranks
     them", which promises no speed.
  5. **Facts:** /free-check's intro named four engines and left out Claude; it
     now names all five, and leaves the contents to the list under the form.
  6. **The inner pages' closing band** states the price once, in its fine
     print, instead of in the line above it too.
  7. **The form's send error gives the address** instead of "Email us".
  Comments that only narrated the next line were cut; the rationale comments
  stay. Not touched: legal and privacy copy, the honesty and illustrative
  labels, aria-labels, the /learn articles, and /pricing's head, which needs a
  rewrite rather than a trim (§6, Conversion redesign, item 8).

- **Daydream spacing and scroll motion (2026-11-29, Josh).** "analyze
  https://www.withdaydream.com to see how they do spacing and scroll animations
  and the such and then implement". Analysed live: rendered at 1440 and 390,
  every element's motion recorded while scrolling, its stylesheets and bundles
  read. Daydream runs Framer Motion, yet its home and /method fade nothing in.
  Its motion is structural: a sticky hero that the next section rides up over,
  and /method's principles as sticky cards stacking a tab apart. The rest is a
  drifting logo wall, self-animating illustrations and small hover moves. Its
  spacing: a 1280px container with 40px padding (a 1200px column at 1440),
  sections about 96 to 112px above and 80px below with 70px wave dividers
  between them, a tight head stack (eyebrow 14px over the heading, the lede
  18px under it), and 40 to 48px from head to content. Decisions:
  1. **The scaled column** (Josh chose it over keeping full width and over
     Daydream's fixed box): Daydream's margins at 1440, growing in step with
     the screen above it. Supersedes the 2026-09-14 full-bleed gutters, and
     keeps that rule's point: no fixed box with empty sides on a big screen.
  2. **No fade-ins** (Josh: match Daydream). The reveal is retired site-wide.
     The rate bars still fill as their panel arrives; the console autoplay and
     the scenery drift stay.
  3. **The home fold pins by its foot and the page rides over it as one
     sheet; the four steps stack as sticky cards.** Both are `position:
     sticky`. The fold's pin offset is measured by a small island (FoldPin),
     as Daydream measures its own, because the fold's copy runs past its 720px
     floor on small phones and short laptops.
  4. **Daydream's vertical rhythm:** 112 / 96px at 1440 (64 / 56 on phones),
     the eyebrow 16px over its heading.
  5. **Knock-ons, measured:** the problem row's stat figures went from 3.9vw
     to 3.5vw (the column is 13% narrower, and "3× fewer" wrapped at 1024 and
     1600); the left scene shade now follows the gutter (without it, /about's
     Sky accent fell to 2.87:1 at 2560). Every dark-hero run was re-measured
     from pixels, 360 to 2560: all pass AA, the tightest at 4.64:1.
  6. **A bug fixed on the way:** the dark heroes' view timelines inherited the
     page's 96px scroll-padding, so /about's hero copy had been loading at 88
     to 95% strength on desktop since 2026-09-14.
  7. **Not taken:** Daydream's palette, wave dividers, illustrations, logo
     marquee, centred heads and hover text roll. The Giga look is unchanged.
  8. **Open:** each step card carries only its existing copy and a large CSS
     numeral where Daydream draws an illustration. A small artifact per step
     (say, the five-by-five run grid on "We run it") would follow the claim +
     artifact rule, and is new content for Josh's sign-off.

- **Sky rework (2026-11-30, Josh).** First: "The current site feels very boring
  and definitely vibe coded. research what makes a UI feel vibe coded ... and
  then go over the current site and figure out how to improve." The audit
  (sources: Anthropic's frontend-design guidance and 2026 design press on
  AI-default looks) found the Giga rework matched the 2026 defaults almost item
  for item (cream ground and serif display, near-black with one accent, mono
  caps eyebrows over every heading, `·` strings, arrows on buttons, a coloured
  headline phrase, glass, a gradient haze, a giant faint wordmark) and that
  nothing on it was real (zero photographs, generated landscapes, every panel
  a fictional client, founders as initials, the engines posing as logos, and
  three visible placeholders). Then: "Overhaul the current design, imitating
  the site of the screenshots attached and when rebuilding use the principles
  you just established", with four screenshots of a light fintech landing page.
  Decisions made while building it:
  1. **Imitate the design, never the brand.** The reference's frame, floating
     nav, centred hero over a sky panel, grey tiles, navy list, captioned
     cards and sticky notes; none of its copy, name, marks, photos or logos.
     Its stock portraits became question bubbles, its logos the coverage grid,
     its stars the five-run strip, its photos pages of the report.
  2. **The principles bind the build** (CLAUDE.md, "Design system"): mono only
     for machine output, no restating labels, no `·` strings, no button
     arrows, no coloured headline phrase, no glass, no haze, no giant wordmark,
     and the plume's square heel as the shape of everything that speaks.
     Where the reference itself uses one of those (its caps badge, its
     arrow-in-a-circle button, its two-tone heading, its marquee), we kept its
     composition and dropped the tell.
  3. **Type and palette:** Manrope for everything a person reads (Newsreader
     is gone), Libre Franklin for the wordmark only, JetBrains Mono for
     machine output only. Navy ink on white in a sky frame; Sky and cobalt
     stay.
  4. **Placeholders fixed:** /pricing rendered `[$X]/mo` for the retainer and
     now shows "Scoped on your walkthrough call" (`RETAINER_PRICE_LABEL`,
     lib/site.ts); the sample question "is [agency] worth it" names the sample
     client; /our-score no longer prints "Last audit: Pending first deploy".
  5. **Removed:** the four generated landscapes (one was captioned "Berkeley,
     CA" and was not Berkeley), the dark heroes and `data-hero`, the glass
     panels, the stacking steps (StepStack: the reference's notes replace
     them, so motion.spec.ts lost its stack test), FeatureColumns, FoldList,
     Showcase, the footer haze and wordmark.
  6. **Kept:** the copy and its order, the Daydream spacing and the pinned
     fold, the console, every honesty rule, the plume, Sky.
  7. **New copy needs Josh's sign-off**, all marked NEW (sky rework) in
     lib/home.ts: the proof line, the coverage labels, the six example
     questions and their business labels, the steps' lede, "See how the work
     runs". Also changed: one deliverable line ("You get a rate per engine,
     and the count behind it", was "..., not a screenshot"), the honesty
     block's "Sampled rates. No theater." (was "·"), the footer's rights line
     (dropped "We report measurements, not promises").
  8. **Open, needs assets:** real photos of the founders (`public/team/
     platform.jpg`, `clients.jpg` since the names left, 4:3; FounderCards
     shows them the day they exist), and a real run of the audit on Sable to replace Bluequarry
     in the hero window and give /our-score a date.
  9. ~~Open, copy: nine "X, not Y" sentences remain~~ **Done the same day**
     (below).
- **Copy rework, founders, price range (2026-11-30, Josh, later the same
  day).** "Rework the writings. Still doing the x not y bit. Also remove the
  existing founders / people section, also add in to the pricing place
  something about the other services ... Not listing out individually the
  other services, but indicating that there are other services ranging from
  x to y." Decisions:
  1. **Every "X, not Y" sentence is gone from visible copy**, with its cousins
     ("rather than", "instead of" as rhetoric, "No deck, just...", "isn't
     fringe", "X is just marketing"): the home, /how-it-works (its sampling
     heading is now "Why every question runs five times"), /sample-report,
     /about, /pricing, /faq, /our-score, the honesty block and four /learn
     articles. The rule is in CLAUDE.md ("Design system", the principles).
     The quoted engine answers in lib/sample.ts keep their wording: they are
     the engines' voice.
  2. **The founders' section left the home.** /about keeps the founders
     (FounderCards). The hero window's cursors, which carried the founders'
     names, now name what they point at ("Fix list", "Walkthrough"). The "We
     ran this audit on our own site" bar went with the section; /our-score is
     still in the footer.
  3. **The pricing shows Ongoing GEO as one range: $597–$2,497 a month**,
     Essential to Authority, from the v1 price list (launch-checklist §2), in
     lib/site.ts (`GEO_PLANS_FROM_USD` / `_TO_USD`). Josh chose the GEO plans
     only ("yeah just the GEO plans") over the whole catalogue from $49. It
     replaces "Scoped on your walkthrough call" on the home and on /pricing.
     Its small print says each plan adds a one-time onboarding fee in month
     one, so a monthly range never hides the first invoice (launch-checklist
     §2, decision 3). **Josh to confirm the fee line is wanted.**
  4. **New copy for Josh's sign-off:** the home pricing head ("Start with the
     audit"), the /pricing head ("Start with the audit, or start smaller."),
     the Ongoing GEO card's lines and small print, and the rewrites in item 1.

- **Contact rework (2026-11-30, Josh).** "rework the contact page, it should
  be a lot more streamlined and stuff to get them to inquire / book. that
  means an integrated form / booking link / other things for less friction to
  inquire." /contact was three columns of mailto buttons ("Email us for times",
  "Start by email"), which hand the visitor to a mail client and lose everyone
  without one. Decisions:
  1. **One form on the page, into the queue we already watch.** It writes to
     the Supabase `leads` table through the same column-scoped anon grant as
     the free check, so an inquiry gets the RLS posture, the duplicate marker,
     the 24h SLA alert and the arrival email with no new vendor, no CSP change
     and no new subprocessor. Rows are told apart by `source`
     (`contact:<choice>`), the way the canary's are. The leads project is not
     on Josh's Supabase account, so nothing could be migrated; the form fits
     the live columns instead (scaffold §6e).
  2. **Three fields and a note.** Business name, website, email; the note is
     optional except for a question. No city: the table requires `area`, so
     the row says "Not asked (contact form)" in words. The Sable design's
     booking form asked for a person's name too; the table has no column for
     one, and every field costs replies.
  3. **The button that brought you picks the choice.** `#audit` chooses the
     audit, `#call` a call, and a plain visit a call (the smallest step). It is
     read after hydration and on same-page link clicks, so the header's pair
     works on /contact itself.
  4. **The booking link and the checkout light up when they exist.** Fill
     `BOOKING_URL` and the call choice offers "Open Josh's calendar", the side
     column a "Pick a time" row and the confirmation "Pick a time now"; the
     header's "Book a call" then skips /contact. `AUDIT_CHECKOUT_URL` does the
     same for "Pay $1,197 by card". Both stay plain links. An embedded
     scheduler still needs `frame-src`/`script-src` in vercel.json first.
  5. **A failure says so.** A failed send shows the address; with JavaScript
     off the button stays disabled and a line gives the address, so a submit
     never reloads the page with the visitor's details in the URL. A typo'd
     address is the quiet loss, so the confirmation shows it with "Edit and
     resend".
  6. **/privacy names the form** (what it collects, why), in the same commit.
  7. **New copy for Josh's sign-off:** the head ("Start your audit or book a
     call", "Tell us where to look and what you need."), the three choices and
     their facts, the button labels, the notes' examples, the three
     confirmations, "What happens next" and "Or reach us directly". All in
     lib/contact.ts and app/contact/page.tsx.
  8. **Open:** `scripts/contact-inquiries.sql` is written, not applied (it
     gives inquiries their own alert subject; until then they arrive titled
     "New free check"). Alerts still reach Abhi only (launch-checklist §6), so
     Josh hears about an inquiry when Abhi forwards it or from the queue.
  9. **No LinkedIn anywhere** (Josh, the same day: "remove linked in", then
     yes to the rest). Gone from /contact, the footer, the /about founder cards
     and the Person schema's `sameAs`; the URLs left `FOUNDERS` too. The
     founders' Person nodes keep their `@id`, role and `worksFor`.
  10. **No founder names on the site** (Josh, the same day: "remove names
     Josh and Abhi from the site"). Copy says "we" or "a founder" (the call
     is "a 20-minute call with a founder"); /about keeps both cards, led by
     what each does ("Built the measurement platform", "Works directly with
     every client"), with the bios starting "He"; the five /learn articles and
     the feed credit "Sable". Every Person node went with the names, item 9's
     included. /our-score keeps its "founders named with profiles" check and
     says we don't publish the names, rather than dropping the check to pass
     it. geo.spec.ts scans the whole export for the names. Code comments
     still attribute decisions to Josh and Abhi; they never ship.

- **The headline names the end result (2026-11-30, Josh).** First: "Don't
  lead with 'is AI recommending our competitors' It should lead with what we
  can do for you, not what may be happening rn". Then, shown "Give AI a reason
  / to name you." (his own 2026-09-14 line): "moreso something like get
  mentioned by ai ... something more like that taling about th end result".
  Shown "Get mentioned / in AI answers." with "Get recommended / by AI." as
  an option: "get recommended by ai I think", then "maybe get your busienss
  recommended by ai?". Decisions:
  1. **"Get your business / recommended by AI."** replaces "Is AI
     recommending / your competitors?". Josh chose it over "Get mentioned in
     AI answers", which matched the report's mention rate but claimed less,
     and over the bare "Get recommended by AI.". Six words, one over the
     fold's five, so the fold is about 46 words.
  2. **This reinstates, nearly word for word, the line softened on
     2026-09-14** (Sable redesign, item 4), on Josh's call. That day "Get your
     brand recommended by AI" became "Give AI a reason to name you" because it
     came close to an outcome promise. The headline now states the result, so
     the guardrail sits in its words: no "guaranteed", no rank or "#1", no
     number, no timeframe. The page's two
     no-guarantee lines answer for it, and tests/pages.ts pins both: the price
     card's "No plan, at any price, promises rankings." and the buying FAQ's
     "Can you guarantee ChatGPT will recommend me? No, and neither can anyone
     else."
  3. **The lede stays**: "Sable shows you what AI tells your customers about
     you, and what to fix first." It says what the audit does toward the
     result.
  4. **Below 640px the headline follows the screen.** "recommended by AI." is
     341px at the old 40px floor, wider than the column of any phone under
     400px, so it broke onto a third line there. Under `sm` it now sets at
     9.5vw between 30 and 40px (9px to spare at 320px); from `sm` up nothing
     changed.
  5. **The social card was regenerated** with the new headline
     (`scripts/make-brand-assets.py`).

- **Plainer heads, a smooth FAQ, the wordmark footer back (2026-11-30, Josh,
  later the same day).** "two or three names per answer, yours one of them?
  Doesn't make the most sense, it's best to be more straightforward"; "'What
  the audit tells you' -> 'What our audit tells you'"; "Four steps from
  kickoff to fix list doesn't make sense and screams. Again rework to make
  straightforward"; "Have the before you buy faqs have an smooth opening
  dropdown animation"; "restore the SABLE footing design from the previous UI
  design". Decisions:
  1. **The problem heading says what the bubbles around it show:** "Your
     customers are asking AI for recommendations." (was "Two or three names
     per answer. Is yours one of them?"). The short list and what it costs
     stay in the statement under it, unchanged.
  2. **"What our audit tells you"** (was "What the audit tells you").
  3. **The steps heading names the section:** "How the audit works" (was
     "Four steps from kickoff to fix list"). The numbered notes count the
     steps; the lede is unchanged.
  4. **The buying questions unroll.** Each answer's height animates as it
     opens and closes, in CSS on `::details-content`: no script, and every
     answer stays in the raw HTML and the FAQPage schema. Reduced motion gets
     no animation. It is the one layout property on the site that animates
     (CLAUDE.md, "Motion"). Safari opens smoothly and shuts at once, because
     WebKit cannot yet keep a closing `<details>` on screen. A smooth close
     there would take a script; left out until asked for (asked for: item
     8).
  5. **The Giga footer's look is back**: "Sable" set enormous and faint at
     Giga's last sizes over its pastel haze, then the lockup, the columns
     and the rights line. This reverses sky rework item 5 for the footer
     only; the ban on a gradient haze and a giant faint wordmark still holds
     everywhere else (CLAUDE.md, "Design system"). The words did not come
     back: no LinkedIn, no `·`, no "We report measurements, not promises".
     The haze takes ink-faint, the usual label tone, down to 4.14:1, so the
     footer's small text is ink-soft (5.92:1 at worst, measured from the
     pixels at 320–2560px in Chromium and WebKit).
  6. **New copy for Josh's sign-off:** the problem heading and the steps
     heading.
  7. **The glow runs the full width** (Josh, next: "extend the pastel glow to
     the entire width of the footer rather than contained as a rounded
     rectangle"). It first came back inside the sky rework's grey card; the
     card went. The footer is a band across the whole frame again, as Giga's
     was, and the site's one band. Its ground turns from the page's white to
     paper-dim over the wordmark's top room, so there is no top edge, and
     the frame's corners round its foot. The copy keeps the page's column.
  8. **The FAQ closes smoothly too, and calmer both ways** (Josh, next:
     "Have the before you buy faqs have an smooth closing dropdown animation
     / currently it all feels very violent"). The curve was expo-out over
     520ms, which does three quarters of the move in the first 100ms; it is
     now the standard curve, `cubic-bezier(0.4, 0, 0.2, 1)`, over 440ms in
     both directions, with the icon on the same clock. Closing rolls the
     answer up in every browser: the behavior-only `AccordionClose` island
     holds the click until the row has shut, which Safari needs. Reduced
     motion still opens and closes at once, and with JavaScript off the items
     still open and close. motion.spec.ts proves both directions in
     Chromium, WebKit and mobile Safari, and fails in all three without the
     island.

- **The sample report as one annotated document (2026-12-01, Josh).** First:
  "for the sample report, have the visual be a persistent graphic of the
  sample report starting with the top of the first page, with it being
  annotated / notes on the sides of the graphic talking about each section,
  then as user scrolls down, page remains persistent on the screen but also
  scrolls down to the next sections, with the information on the sides
  changing as well to annotate / describe the new information". Then, on the
  first build: "make the page the blue, and have the graphic white / make the
  sample audit look like an actual pdf and actual areport though. Remove
  scroll snapping". Then: "remove the persistent pdf name bar at the top".
  Then, on 2026-12-03: "return the sample report page to the same theme and
  colours as the other pages. The complete blue feels weird". Then, on
  seeing white pages on the white page: "now need to make it some way for it
  to stand out a little more, there isn't enough contrast, and thew hite on
  white looks weird". Then, on the grey panel that answered it: "make the
  backgorudn around the sample report be ark blue". Decisions, as they stand
  after the sixth:
  1. **The page is white, like every other page, and the report sits on a
     navy viewer panel.** One navy panel (`.navy-panel`, the site's dark
     ground), inset a hair from the window's edge and rounded like the
     /how-it-works console's, holds the pages and their notes, the way a
     dark PDF viewer sets pages on a dark ground. On it, each page is a white
     sheet with a hairline (`line`), and the notes are white cards with the
     plume's heel, joined to their page by dashed leaders in Sky, the brand's
     bright note on navy. The panel carries no text, so nothing has to meet
     the navy panel's contrast floor outside a note or a page. From
     2026-12-01 to 2026-12-03 the whole page was one flat sky (`sky-mid`,
     #bfdef6) from under the header to the end of the report; the blue and
     its token went on the fourth ask. The fourth ask's white sheets straight
     on white, with grey notes, lasted until the fifth, and the fifth's
     paper-dim panel until the sixth, the same day.
  2. **The report is the PDF.** Twelve US Letter pages (680 by 880 px,
     scaled whole by `zoom` to their column, the way a PDF viewer scales a
     page): a cover with a title block
     and the cycle at a glance, Sections 1 to 8, Appendices A and B, and the
     recommendations. Each page has a running head, a section label, a
     heading, an opening paragraph, numbered and captioned figures and
     tables, figure notes saying what each counts, and a folio with the
     illustrative label. Below 768px a page reflows to the phone.
  3. **The notes are the margins.** Each page carries two notes on dashed
     leaders: what it answers on the left (the walkthrough's approved titles
     and copy, unchanged), how to read it on the right (the walkthrough's
     asides). From 1280px each note is sticky beside its page while the page
     scrolls past, so the side information changes when the page does. At
     1024 to 1279 both notes sit left of the page; below 1024 they run above
     and below it. Nothing is hidden, faded or swapped: every page and note is
     in the raw HTML at full strength.
  4. **No snapping.** The first build pinned the viewer and mapped the
     scroll onto the pages, holding each page for a stretch and gliding to the
     next; Josh read that as scroll snapping, so it is gone. The scroll is
     native, the pages move one for one with it, and no script runs on the
     report. Rule in CLAUDE.md, "Motion".
  5. **No toolbar.** The second build had a sticky PDF viewer toolbar over
     the pages, the file name (`bluequarry-growth-ai-visibility-audit.pdf`)
     and a page counter kept by a small island (PageCounter). Both went at
     Josh's ask; the pages scroll under the site's floating header like every
     other page, and the notes hold just under it.
  6. **Removed:** the separate cycle strip (now the cover), the separate
     fix-list section (now the last page) and its "Run my free check"
     button, the one primary free-check button left after the conversion
     redesign made the free check a quiet fallback (§6, Conversion redesign,
     item 4). The footer still links it. `ReportPreview` folded into
     `ReportSections`.
  7. **New copy for Josh's sign-off.** In the notes: the cover's two ("How
     much was measured" / "Before any rate, the cover counts what was
     measured: 100 questions on 5 engines, 5 runs each, 2,500 answers read."
     and "Every figure in the report counts answers. 25% means 618 of the
     2,500 answers named the business.") and two new right-hand notes (the
     ledger's "A domain's share is its citations out of all 5,980 the engines
     made this cycle." and the fix list's "Each fix says where the work
     happens: on your site, off it, or in your content."). On the pages,
     everything the old cards did not print: the cover's title block, the
     section labels and headings, each section's opening paragraph, the
     figure and table captions and notes, the retrieval checks' results and
     statuses ("Fails", "Partial", "Passes"), the fix list's "Next step"
     ("The walkthrough call takes these fixes in order, with the evidence for
     each."). Every number in them is computed from lib/sample.ts.
  8. **New figures, from the same data:** Figure 2 sets one question of each
     type from the hero window's grid (SAMPLE_GRID) as five-run marks per
     engine, and Figure 5 sets the client against the most-named competitor,
     engine by engine, on each engine's full 500-answer track.
  9. **Smaller, with more room round it** (2026-12-03, Josh: "everything
     feels slightly too large, and the pages feel too tight and cramped.
     When I zoom out a few times then it feels nicer"). A sheet is now 558
     by 722 px at 1440, about what a 1440 window showed at 67% zoom, so a
     whole page fits a laptop screen under the header. Its scale never goes
     under 0.8, because the sheet's smallest type is 10px and must not
     render under 8px. The notes' type and padding are smaller, and there is
     more room between pages, between a note and its page, and inside the
     panel. The headline takes the inner pages' common size (4.4vw). The
     pages' own margins did not change: pages 2 and 5 have 15 to 22px to
     spare at 880px.
     **Superseded the next day: the sheet is way bigger** (2026-12-04,
     Josh: "on the sample report page, make the sample report pages way
     bigger"). At 558 px wide the sheet's lede rendered at 10.7px and its
     tables at 9px, and the Attio and Profound pass had stopped it growing
     on wide screens, so it was a third of a 1920 screen. It now takes the
     width its notes leave, like a PDF viewer at fit-to-width: 748 by 968
     px at 1440, and from 1500px 816 by 1056, US Letter at its true size,
     where it stops. A page runs taller than a laptop screen, and the
     sticky notes hold beside it. The margin inside the viewer and the gap
     from note to page are narrower so the notes keep 245px or more; the
     notes' type and the page-to-page gap did not change.
  10. **Open:** a phone gets the notes and pages in turn; a phone version of
     the sticky notes was not built.

- **An example report, and no self-audit claim (2026-12-01, Josh).** First:
  "Actually just make it for a random anonymized site ... we don't want to
  pay the upfront cost of running an audit." Invented figures can't be
  called an anonymized client (CLAUDE.md, "Sample data honesty"), so Josh
  settled it: "okay then we'll just call it an example report, but like
  invent the numbers and all that stuff". Decisions:
  1. **The report shown to prospects is an example.** It is the final audit
     template, filled in for an invented plumbing business in Berkeley,
     against four invented competitors. Every figure is invented. It says
     "Example report" on the cover, in every page's footer and in the fine
     print. **No business in it has a name** (2026-12-02, Josh: "don't call
     it foxglen plumbing, just anonymize it, remove names and stuff"). The
     text calls the client "you" and the rivals Competitor A to D. Inside a
     question or a quoted answer, a name shows in brackets: "[Client]" or
     "[Competitor A]". No domain or phone number appears; a number is given
     by its last four digits. The city and its service area stay, because
     every local question names one. The PDF lives in the internal folder,
     outside git.
  2. **It is never called a real or anonymized client** while its figures
     are invented. A real run, anonymized afterwards, could carry that label.
  3. **/about no longer says "We ran the audit on our own site before we
     sold it to anyone."** No full audit has been run on this site. The line
     now points to the example report: "Before you buy, you can read an
     example report, every page of it."
  4. **Open: /our-score.** It still says "We ran our own audit on this
     website." over results entered by hand. Retire it, or rebuild it from
     the site checks run on 2026-12-01, which were real: every AI crawler got
     a 200 on every live page, and every page read the same without
     JavaScript. Josh's call.

- **The frame is gone (2026-12-03, Josh).** "currently the whole white
  baackgorund is carded ina r ounded rectangel. just make tahe whoel thing
  white". The sky rework set every page in a white sheet with rounded
  corners, inset 6px (10px from md) from the window on a pale sky: the
  reference's signature (§6, Sky rework, item 1). Decisions:
  1. **The page is white from edge to edge of the window.** The pale sky
     around it and its token (`frame`, #d5e6f5) are gone. The sky shows only
     in the sky panels, which keep their insets.
  2. **Everything else keeps its place on the page.** The header pills ride
     12px from the top of the window, as they rode 12px inside the frame,
     and still sit on the content's edges. The footer's band runs to the
     window's edges, its foot is square, and the copy keeps the page's
     column. The fold's sheet keeps its rounded top: it is the sheet riding
     over the fold, not the frame.
  3. **The frame does not come back without asking** (CLAUDE.md, "Design
     system").

- **The home benchmark (2026-12-03, Josh).** "look at sites like profound,
  attio, mercury, etc. and compare to ours, and figure out how we can
  improve". Nine home pages were measured the same way: Sable, Profound, Peec
  AI, AthenaHQ and Scrunch (GEO), Attio, Mercury, Linear and Ramp (craft). The
  write-up is a private artifact,
  https://claude.ai/artifact/Fp4sFWNn6V2RWUdLYEp1P8. It found the fold in
  range on words and clean of the tells, and the gap in proof: the product
  sat 790px down a 1440x900 screen where the others start theirs at
  210–580px, nobody vouches for us where 7 of 8 show customer logos, and the
  GEO competitors publish research. Josh: "sounds good". Asked what a client
  receives: "clients get the pdf and a call, if they pay for monthly runs they
  get the dashboard as well". Decisions:
  1. **The fold shows the report** (HeroReport): three pages of the PDF, the
     sample report's own sheets, read from the one list in
     components/ReportPages.tsx. The verbatim answers stand in front and the
     fix list behind on the right, the lede's two halves; the cover is on the
     left. They replace the product window, an app window that implied a
     dashboard the audit does not include. The dashboard belongs only where
     the monthly plans are sold.
  2. **The product moves up.** The headline went from 5.7vw to 4.45vw (82px
     to 64px at 1440, the size four of the eight set), and the sky's room
     for the cloud from 9vw to 2.4vw. The report's top now sits at 623px on a
     1440x900 screen, and its head shows on an iPhone fold, which showed no
     product at all. Same five things, same words.
  3. **The five runs, drawn large, take the logo slot** (RunPanel), replacing
     the coverage grid. The five-run strip is the product's unit and our one
     device; the benchmark found it only at the size of a dot.
  4. **A ninth buying question** answers AthenaHQ's "Free Audit (10m)" and
     Scrunch's 30-second audit by saying what ours does.
  5. **The fold's buttons hold full strength** while its copy dims: dimmed,
     they read as disabled in the captures.
  6. **New copy, awaiting Josh's sign-off:** the run panel's lede, its
     question label ("Category question") and its totals sentence, and the
     ninth question and its answer. The run panel's heading is the coverage
     grid's approved note, and "Fix list" is the window's approved label.
  7. **Open from the benchmark:** one public study from the runner (a spend
     decision, the run deferred on 2026-12-01), Research in the header, three
     to five founding clients on the record for logos, quotes and outcomes,
     and people on the site (raised once; the no-names decision stands).

- **Night to dawn (2026-12-03, Josh, the same evening).** On the benchmark
  changes: "this is slightly better, overall it just feels too bland. I
  don't like the all white sterile look of the site for one, I think it just
  gernally needs a redesign. Also all these other sites have good scroll
  animations and segment spacing / fading". Offered three looks (night to
  dawn like Mercury, dark throughout like Linear and Profound, light but
  tinted like Attio and Peec) and two motion levels, he chose **"Night to
  dawn, like Mercury"** and **"Fades plus a few scroll moments"**. Decisions:
  1. **The home is a sequence of grounds, edge to edge.** A generated dawn
     sky for the fold (night and stars where the copy sits in white, then
     twilight and a dawn glow behind the report), the morning's frost for
     the sections with white cards, a full-width navy band for "What our
     audit tells you", and a starred night for the close that runs into a
     navy footer, where the dawn's colours glow behind the wordmark. The
     close is the shared `Cta`, so every page now ends on the night.
  2. **Things arrive.** The hero's copy rises in line by line on load and
     the report rises after it; the report's side pages spread apart as the
     page starts to scroll; sections fade and rise in as they enter; the run
     marks fill in turn. All CSS, nothing for reduced motion, and the scroll
     is never held. This reverses "nothing fades in" (2026-11-29), on his
     word; motion.spec.ts now checks that copy is at full strength wherever
     it is read, the upper part of the screen, on every scroll position.
  3. **The headline sets at Manrope 460 in white** (it was 380 in ink on
     white): light weights thin out on a dark ground.
  4. **Inner pages keep the white page for now**, with the new close and
     footer. The rollout to them waits on Josh's verdict on the home.
  5. **No new copy.** Every word is as before; the five-run panel's copy is
     still awaiting sign-off from the benchmark entry above.
  6. **The social card still shows the old white fold.** Regenerate it with
     scripts/make-brand-assets.py once the look is settled.
- **The night theme (2026-12-03, Josh, later the same evening).** On the
  night-to-dawn home: "all the white still feels way too bright and harsh,
  and the top bar feels disconnected and weird / need to pick a cohesive
  theme". Decisions (CLAUDE.md, "The night theme"):
  1. **One theme on every page: the night.** The ground is the brand's navy
     (#0b1628) from edge to edge, on the home and on every inner page; cards
     and tiles sit a step lighter with a hairline; text is a soft white in
     three tones. The frost sections, the white cards and the white inner
     pages are gone. This is close to the "dark throughout" look offered
     earlier that evening, with night to dawn's dawn hero and starred close
     kept; the "light but tinted" look is the alternative if the night is
     wrong.
  2. **The report is the one light thing.** Its pages (the hero's three,
     every page on /sample-report) are paper, a soft white, and keep their
     light colours through a scope (`.rp`); the two sheets behind the hero's
     front page stand out of the light. Everything else that was white (the
     run panel, the stat tiles, the report panels, the price cards, the
     forms, the sample report's notes) is a card on the night.
  3. **The header is one bar** across the window, clear over the top of the
     page and solid once it scrolls. The three floating white pills are gone.
  4. **The dawn stays the light.** The hero's sky ends in the night's blue
     under a warm horizon behind the report (it paled to frost before); the
     showcase cards and the /how-it-works console sit on a new `dusk` sky
     (the night with the dawn low in it); the close starts on the page's own
     ground, so it has no edge.
  5. **One legend changed with the colours.** The /how-it-works re-run card
     said "Dark is run one. Blue is what run two added."; run one is grey on
     the night, so it now says "Grey is run one." No other copy changed.
  6. **The social card is still the old light fold**, now two looks behind.
     Redraw it for the night once Josh has judged the theme.
- **The home's order (2026-12-03, Josh, the same night).** "check the UI
  order sanity. Does it make sense to go from the intial page to five engines
  five runs each? That doen'st seem to make much sense to me since the user
  doesn't know what that means... that's just oen example". The page now
  runs in the order a stranger needs, each section using only what the ones
  above it have said: what it is (the fold), why it matters (the problem
  among the questions), how much (the statement and the three figures), what
  the audit finds (the navy list), what you get (the report and the fix
  list), how it is measured (the five runs), what happens after you pay (the
  steps), what it costs (pricing), then the buying questions and the close.
  The only move: the five runs went from opening the sheet to after the
  showcase cards. No copy changed. Two lines in the fold carry the same
  problem and wait on Josh's word: the proof line "Every question runs five
  times on each engine" is the run panel's idea before anything has
  explained it, and no engine is named until the findings list.
- **The Attio and Profound pass (2026-12-03, Josh, later the same night).**
  "I think one issue is how big the title text is. The other ones are way
  smaller and cleaner. Also the blue section below it the fact taht it's
  visible on the initial screen makes it feel like disconnected and weird. I
  really like Attio and profound. Please draw more inspiration from those as
  far as how they designed their site". Measured: both sites hold every size
  at 1440 and 1920 (Attio's headline 64px in one line, section heads 40px;
  Profound's 48px for both), where ours grew with the screen to 85px and
  72px. Decisions (CLAUDE.md, "The Attio and Profound pass"):
  1. **Type at fixed sizes**, far smaller: the hero's headline 52px in two
     lines, section heads 40px, copy 15 to 17px, buttons 36 to 42px tall.
  2. **One fixed 1200px column**, centred past 1280px. The scaled column
     (Daydream, 2026-11-29) is gone.
  3. **A frame of hairlines**: two rails down the column's edges, a rule
     across the window between sections, and grids of cells that share
     their lines. The questions, the figures, the findings, the two
     artifacts, the steps and the prices are grids now; the tilted bubbles,
     the stat cards and the sticky notes on their dashed path are gone.
  4. **The report sits in a viewer inside the frame**, cropped by the
     section's foot. The dawn sky behind it, the "blue section", is gone,
     and so are the dusk skies behind the product panels and the starred
     close: no page shows a generated sky.
  5. **Nothing pins.** The fold no longer holds by its foot under a rising
     sheet (Daydream, 2026-11-29).
  6. **The header**: solid, the nav beside the lockup, "Book a call"
     outlined beside "Get your audit".
  7. **No copy changed.** The night theme's colours hold.
- **No frame of hairlines (2026-12-04, Josh, the next morning).** "revert the
  profound segmenting thing. That seems uniquely theres and imitating it
  would feel too unoriginal". Decisions:
  1. **The frame is gone**: no rails down the column's edges, no rule across
     the window between sections, no grids of cells sharing their lines.
     Sections are told apart by the room between them (96px above and below
     on a laptop).
  2. **The grids became cards and plain columns**: the figures and the four
     steps are cards, the questions a plain grid of bubbles, the findings
     rows with a hairline under each, the two artifacts wells side by side,
     the audit's price the navy card beside Ongoing GEO's outlined one.
  3. **The hero's viewer fades into the page** instead of being cropped by
     a rule, so it never ends in a hard edge.
  4. **The rest of the pass stays**: fixed type sizes, the fixed column, the
     compact buttons, the solid header, no skies, nothing pinned.
  5. **The rule for references, from here**: borrow a reference's manner
     (sizes, restraint, how it shows the product), never its signature
     device. Profound's blueprint frame read as theirs.
- **The footer blends into the page (2026-12-04, Josh, the same day).**
  "have the bottom sable footer blend into the page instead of having a
  harsh line". Since the close came onto the page's ground (the Attio and
  Profound pass), the footer's night had started on a hard edge, with the
  glow cut off along it. Now the page's colour fades out over the band's
  top, so the wordmark and the glow rise out of the page, the way the
  hero's viewer fades into it. The night is whole before the first line of
  the footer's text, so its contrast holds. No copy changed.
- **Product demos (2026-12-04, Josh, the same day).** "The entire thing
  being navy blue feels too bland. Needs either texture, or some like
  graphics / demos or something / the whole thing just feels too bland and
  unprofessional". Measured screen by screen at 1440 against Profound,
  Attio and Mercury: Profound is as dark as we are, but its product fills
  most of every screen; ours was eight screens of text cards. Offered
  product demos, demos with a grain, or texture and light, he chose
  **product demos**, with the engines **named in our own chips, no logos**
  (their brand rules limit logo use, and the copy rules are legal
  posture). Decisions (CLAUDE.md, "Product demos"):
  1. **The answer demo** replaces the question bubbles (§2, item 2).
  2. **The findings tour** replaces the findings rows and the two showcase
     cards (§2, item 4), so each figure shows once.
  3. **The figures are drawn** where they have numbers to draw; the
     projection stays words.
  4. **Each step shows its artifact.**
  5. **No texture, grain or light pools**; colour comes from the product.
  6. **NEW, awaiting Josh's read**: the demo's answer, written for the home
     in the engine's voice (`SAMPLE_ANSWER` in lib/sample.ts, checked
     against the run counts at build time), and its interface words:
     "Questions customers ask", "Five runs of this question", "Not named in
     this answer", "Sources"; the steps' window labels ("Fact sheet",
     "Approved", "A 20-minute call first" and the three fact-sheet fields).
     No marketing copy changed: every heading, lede and body is as approved,
     and "Read a full sample report" moved from the problem to the tour.
- **No cards round the graphics (2026-12-04, Josh, the same day).**
  "remove the segmenting / carding of the graphics. and have them fit more
  seamlessly onto the page". Decisions (CLAUDE.md, "Product demos"):
  1. **Every graphic on the home stands on the night itself**: no card, no
     well, no rule. The hero's report pages, the answer demo, the drawn
     figures, the findings tour's page, the run panel's table and the
     steps' pictures.
  2. **The answer demo became three open columns**: the questions, the
     conversation, and the audit's five-run readout beside the answer
     (under the verdict below 1280px). It had a window, a ruled-off sidebar
     and a card floating over its corner.
  3. **Fades where an edge would be**: the hero's sheets and the tour's page
     fade into the page at their foot.
  4. **Cards stay where the thing is not a graphic**: the two price cards
     and the FAQ.
  5. No copy changed.
- **The rhythm pass (2026-12-04, Josh, the same evening).** "The site feels
  too boring and uniform. brainstorm ways to make scrolling it not as
  boring and repetitiv". Measured at 1440: seven of the eight sections
  under the fold opened the same way, every one 192px from the next,
  nothing wider than the column, nearly all type 13 to 20px, the five-run
  marks in five of the first six sections, and one fade-and-rise on every
  block that moved. Brainstormed thirteen ideas (shape, scale, light,
  motion, things to touch) and recommended four; Josh: "build". Decisions
  (CLAUDE.md, "The rhythm pass"):
  1. **Three acts**: the problem, the audit and buying, 128px between
     sections inside an act and 288px between acts from 1280px (§2, the
     note before item 1).
  2. **The run panel leads with its totals**, set large over their columns
     (§2, item 5).
  3. **The field of 2,500 answers** after the run panel, the one graphic
     wider than the column (§2, item 6).
  4. **The steps down one line**, pictures alternating sides; step three
     shows a graded answer instead of repeating the run panel (§2, item 7).
  5. **Each graphic moves its own way**: the run panel fills row by row,
     the field rises block by block, a Sky line draws down the steps with
     the scroll.
  6. **NEW, awaiting Josh's sign-off**: the field's heading ("Where AI
     names you"), its lede, its five labels and its closing line (all in
     lib/home.ts `FIELD`); "of 25 runs" under the totals; the steps'
     picture words: "With a founder. No deck." under the call, the three
     new fact-sheet fields ("Ownership", "Founding year", "Team size"), the
     grades ("Presence", "Prominence", "Accuracy", and "Named", "First",
     "Contradicts the fact sheet") and "Fix list". The graded answer is the
     sample's existing Gemini excerpt. No heading, lede or body that was
     already approved changed.
  7. **Offered, waiting on Josh's yes** because each reverses one of his
     choices: the ground warming from night toward dawn down the page (a
     cousin of the skies removed on 2026-12-03) and the steps as a sticky
     picture beside scrolling words (nothing pins since the Attio and
     Profound pass). Also offered and not picked: the figures' statement as
     a centred rest, the tour opening on its page, the report beside the
     price card, one report page at full size, a run's answer on a mark,
     and the answer demo's questions switching its conversation.
- **A ground per act (2026-12-04, Josh, late).** "brainstorm some
  background changes or something. the existing feels far too boring".
  Seven ideas were rendered on the built home and compared in a private
  artifact: the dawn down the page, a rising horizon, stars, light from the
  paper, a ground per act, grain, and plume marks behind the wordmark. Dawn,
  stars and grain together were recommended. Josh: "try 5 but make it a
  smoother transtiion of colour than hard". Decisions (CLAUDE.md, "The page
  and the grounds"):
  1. **The problem on the navy, the audit on the deep night, buying lifted
     toward indigo** (#151b3c). Inner pages keep the one navy.
  2. **Every blend is about a screen long and eased**, centred on the act
     break. The mock-up's 220px straight ramp read as a hard band.
  3. **The header's bar and the footer's fade follow the ground**, so
     neither sits on it as a block.
  4. No copy changed. Still offered: the other six, notably the dawn down
     the page and the stars.

**Security launch checklist (added 2026-07-25) — must clear before go-live:**

- [ ] **Run `scripts/harden-leads-rls.sql`** in the Supabase SQL editor. Verify
      with `node scripts/verify-leads-hardening.mjs` (exit 0 = hardened; it
      creates no rows in either state). Confirmed STILL UNRUN on 2026-07-27:
      the probe returns 23514 leads_status_check, not 42501, so anon can still
      write status/notes/teaser_url/audit_run_id. The
      shipped policy is `with check (true)` with unbounded `text` columns, so
      anyone holding the (public by design) publishable key can POST rows of
      any size straight past the form and its honeypot. Verified still safe
      today: anon SELECT and DELETE both return 401.
- [x] **Re-run `scripts/make-brand-assets.py`** — done 2026-08-02 with the name
      lock and the Berkeley redesign. The OG image and favicon now read "Sable"
      in Cormorant with the plume mark. Re-run again if the palette or the name
      moves: needs pillow, fonttools and brotli (`python3 -m venv .venv &&
      .venv/bin/pip install pillow fonttools brotli`) and `npm run build` first
      so the woff2 is present.
- [ ] **Swap `EMAIL` in lib/site.ts** — `/security.txt` publishes it as the
      disclosure contact, and it is still `hello@example.com`.
- [ ] **SPF, DKIM and DMARC** on the sending domain before the first teaser
      email. Report delivery is the product; unauthenticated mail lands in
      spam and the domain gets burned for outbound.
- [ ] **DNS CAA record** once the domain is bought, so only the intended CA
      can issue for it.
- [ ] **HSTS preload**: the header ships `preload`, but the domain is only
      actually preloaded after submitting it at hstspreload.org. Do that only
      once the apex + subdomains are definitely HTTPS-only.
- [ ] Re-run `npm audit` at launch. As of 2026-07-25 the 9 remaining highs are
      all in the eslint dev chain and ship in nothing.

**Still open.** The full inventory, with a status for each item and what it
blocks, is `launch-checklist.md` (added 2026-09-16). The list below stays for
the history of the decisions behind it.

- **Apply `scripts/lead-canary.sql` in the Supabase SQL editor, then enable the
  hourly workflow** (added 2026-07-31, scaffold §6d). The probe and the workflow
  are built and verified green against production, but the SQL that keeps probe
  rows out of the alert email and the SLA sweep is NOT applied yet. Until it is,
  every canary run mails Abhi a fake lead and spends 1 of the 20 hourly Resend
  sends real leads need. Apply first, enable second. Josh does not need to do
  anything here; it is one paste.
- ~~Brand name~~ — **decided 2026-08-02: Sable.** Domain is still open and
  still blocks NAP, the sending-domain setup from the GTM doc, and `DOMAIN` in
  `lib/site.ts` (an interim Vercel URL today). `EMAIL` is still a placeholder.
- Pricing numbers for tiers 2 and 3. The audit's ($1,197) went public
  2026-11-29 (§6, Conversion redesign); the retainer is still `[$X]/mo` in
  lib/site.ts and shows as "Scoped on your walkthrough call" everywhere.
- ~~Which past run becomes the /sample-report content~~: **decided
  2026-12-01, none for now.** Prospects see an example report with invented
  figures (§6, "An example report, and no self-audit claim"). Anonymizing a
  real run stays open for later, at the cost of the run.
