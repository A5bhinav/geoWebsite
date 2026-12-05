# geoWebsite — root guide

Marketing website for the GEO measurement service (Sable). Goal: get visitors
to **pay for the Full AI Visibility Audit or book a call** (conversion
redesign, 2026-11-29, Josh). Both buttons read their destinations from
`AUDIT_HREF` / `CALL_HREF` in `lib/site.ts`, which fall back to /contact until a
Stripe Payment Link and a booking page exist. `/free-check` (feeds the teaser
pipeline in `geoPromptRunner`) is now the quiet fallback, not the primary CTA.
Founders: Abhi (technical), Josh (sales/clients).

**Before non-trivial work, read `website-plan.md`** (sitemap + approved copy +
decisions) **and `scaffold.md`** (structure, component inventory, GEO wiring,
test suite, build sequence). Don't invent pages, copy, or structure that
contradicts them — change the doc first, then the code.

## Stack & commands

Next.js (App Router) + TypeScript + Tailwind, **static export** (`output:
'export'`), deployed on Vercel. **Design reference since 2026-11-30: a light fintech
landing page Josh supplied as screenshots** (Josh: "Overhaul the current
design, imitating the site of the screenshots attached and when rebuilding use
the principles you just established"), the same morning he called the Giga
rework (2026-11-29, giga.ai) "very boring and definitely vibe coded".
**Since late on 2026-12-03 the look is Attio's and Profound's** (Josh: "I
think one issue is how big the title text is. The other ones are way smaller
and cleaner ... I really like Attio and profound. Please draw more
inspiration from those as far as how they designed their site"): one fixed
1200px column, type at fixed sizes far smaller than before, compact
buttons, the report in a viewer that fades into the page, and nothing
pinned. It took the place of withdaydream.com's scaled column and pinned
fold (2026-11-29). Their frame of hairlines lasted one night (Josh,
2026-12-04: "revert the profound segmenting thing. That seems uniquely
theres and imitating it would feel too unoriginal"). **Earlier on
2026-12-03 the home became "night to dawn", after mercury.com** (Josh, after a
benchmark against Profound, Attio, Mercury and others: "it just feels too
bland ... I don't like the all white sterile look", then he picked "Night to
dawn" and "Fades plus a few scroll moments"): a dawn sky for the hero, a
starred close, and fades as things arrive. **The same evening the whole site
went to one night theme** (Josh: "all the white still feels way too bright
and harsh, and the top bar feels disconnected and weird / need to pick a
cohesive theme"): the night is the ground of every page, cards sit a step
lighter, the report's own pages are the one light thing, and the header is
one bar. **The principles from the 2026-11-30 audit of AI-default tells bind
every change.** The system that came out of all of these is written down in "Design system"
below; read that before styling anything. We imitate the reference's
composition, type and rhythm, never its brand: none of its copy, name, marks,
photographs or logos. `mockup/sable-site.dc.html` (the "Sable"
system, imported from Claude Design 2026-09-14) still documents the parts the
rework kept: the /how-it-works console, the artifact cards and the report
sections. It is a Design Components file: the markup and the data behind every
section read as source, but it needs the Claude Design runtime to render, so
treat it as the spec rather than a page to open. Its Google Fonts `<link>` is
fine because it is a local reference and never ships.
`mockup/sable-brand-sheet.html` (the "Berkeley" system, 2026-08-02) stays
canonical for the mark only: plume geometry, the reduction rule and the lockup
(§01–§03, §07). Its type and palette are superseded. `mockup/weir-style.html`
and `weir-*.jpg` are the 2026-07-20 system, kept only to read old commits
against. The IBM Plex mockups before that were deleted 2026-07-25; `git show
5ad0939:mockup/index.html` still has them.

```bash
npm run dev              # local dev
npm run build            # static export → out/ + harden-export.mjs — warning-free
npm test                 # geo + funnel + visual + security + motion — gate for every change
npm run lint             # eslint
npm run verify:leads     # PRE-DEPLOY: live check that /free-check still accepts a lead
npm run canary:leads     # the hourly probe, by hand (CANARY_TARGET=<url> for a preview)
```

`npm run verify:leads` needs network and writes to the live queue, so it is
deliberately not part of `npm test`. **Run it after any change to `lib/site.ts`,
the Supabase keys, or the form** — a dead key is invisible from inside this
repo, and shipping one loses leads silently until someone checks by hand.

`npm run build` runs `scripts/harden-export.mjs` after `next build`; `out/` is
not deployable without it (no meta CSP, no /.well-known/security.txt).

`npm test` runs three projects: **chromium, webkit (Desktop Safari) and
mobile-safari (iPhone)**. WebKit is not optional here: `Header` is a
`position: fixed` bar on every page, the home fold pins with `position:
sticky`, and the /how-it-works console runs on `:has()`, all of which Safari
handles differently. `visual.spec.ts`
writes chromium shots to `tests/screenshots/` (the design-critique loop) and
WebKit shots to `tests/screenshots/webkit/`; diff the pair when touching
anything fixed-position. Browsers install with
`./node_modules/.bin/playwright install chromium webkit`. After a Playwright
upgrade every browser test fails in 0ms with "Executable doesn't exist" until
you do; the ~390 checks that need no browser still pass, which makes the run
look half-green.

**Never put `upgrade-insecure-requests` in the `<meta>` CSP.** WebKit honours
it there and upgrades every subresource to https even on `http://127.0.0.1`,
where TLS fails and the page renders with no CSS and no JS. Chromium exempts
localhost, so it looks fine until you run WebKit. It is header-only in
`vercel.json`, and `META_INVALID` in `harden-export.mjs` keeps it out.

Gate for every change: `npm run build && npm test && npm run lint`.
**Never `npx playwright test`** — `npx` resolves from the registry at run time,
which defeats the lockfile. `npm test` uses the local binary.
A failing geo spec blocks merge/deploy — a GEO-audit company cannot ship a site
that fails its own audit.

## Layout

`app/` (one folder per route — see scaffold.md §2 for the full tree) ·
`components/` (Header, Footer, Cta, ActionPair, ActionLink, Scenery,
HeroReport, AnswerDemo, FindingsTour, RunPanel, AnswerField, RunStrip, StepNotes,
FounderCards, Icon, Eyebrow, StatTile, FindingsPanel, StageTabs,
HonestyBlock, FaqSection, ReportTour, ReportSections, ReportPages, FreeCheckForm,
ContactForm, and the render-nothing islands BarFill, StageAutoplay and
AccordionClose)
· `lib/`
(`site.ts` brand/NAP/pricing constants, `home.ts` home copy, `offers.ts`
tiers, `contact.ts` /contact's choices and its row in the queue, `leads.ts`
the one lead POST both forms share, `sample.ts` illustrative data, `scenery.ts` the generated skies,
`schema.ts` JSON-LD builders, `stats.ts` cited statistics) · `content/learn/`
(articles as markdown) · `tests/` (geo.spec.ts, funnel.spec.ts,
visual.spec.ts, security.spec.ts, motion.spec.ts) · `public/`.

## Hard invariants

- **Static export is sacred (our own Cat 2 check).** Never remove `output:
  'export'`. No server actions, no API routes, no runtime rendering. Every word
  of copy and every JSON-LD block must exist in the raw exported HTML with
  JavaScript disabled.
- **`'use client'` is allowed only for interactivity islands** (FreeCheckForm
  and ContactForm submit state, mobile nav toggle). Content-bearing components are server
  components, always. If a component renders copy, headings, or schema, it
  cannot be a client component.
- **`lib/site.ts` is the single source of truth** for brand name, domain, NAP,
  founder info, pricing. Placeholders (`[Brand]`, `[$X]`) live there and ONLY
  there — never hardcode them in a page. Launch swap must be a one-file change.
- **Schema never drifts from visible text.** JSON-LD comes only from
  `lib/schema.ts` builders, fed by the same data structures that render the
  visible content (the FaqSection pattern: one `{question, answer}[]` renders
  both the H2s and the FAQPage JSON-LD). Never hand-write a JSON-LD string in
  a page.
- **Bot access is a feature.** `app/robots.ts` explicitly allows GPTBot,
  ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Bingbot, CCBot.
  Never add a rule, middleware, or Vercel setting (e.g. Attack Challenge Mode)
  that challenges or blocks crawlers. `tests/geo.spec.ts` fetches every page as
  each bot UA and with JS disabled — keep those assertions green, never weaken
  them.
- **Copy rules are legal posture (from geoPromptRunner's gtm-legal-readiness +
  smb-pivot-plan):** never guarantee placement or rankings ("rank #1 in
  ChatGPT" is banned); visibility numbers are sampled rates ("3 of 5 runs": K=5 on
  every measurement, across five engines),
  never point-in-time ranks; every statistic carries a named source; no
  llms.txt (we'd flag it as theater in a client audit). New marketing copy
  follows website-plan.md or gets Josh's sign-off first.
- **Voice: plain and short (locked 2026-07-25, website-plan §6).** No em dashes
  in any visible copy, including metadata titles and card headers — use a
  period, comma or colon. `·` is for `<title>` separators only ("How it works
  · Sable"): in visible copy a `·` meta string is a template tell (the
  2026-11-30 audit, "Design system"). En dashes stay for ranges ("1–2 business days",
  "Cat 1–6"). Two clauses per sentence max; prefer two sentences to one long
  one. No filler intensifiers ("actually", "exactly") or "real X, real Y, real
  Z" triads. `npm run build && grep -r "—" out/` must return nothing.
- **Every stat lives in `lib/stats.ts`** with text + source + URL. No unsourced
  numbers anywhere on the site.
- **The conversion buttons are links, never islands.** "Get your audit" and
  "Book a call" (`ActionPair`, the header pair) are plain navigations to
  `AUDIT_HREF` / `CALL_HREF`, so the sale works with JavaScript off and needs no
  CSP change: a Stripe Payment Link or a Cal.com page is a navigation, not a
  fetch. An EMBEDDED checkout or scheduler would need `frame-src` /
  `script-src` in vercel.json first. The fold took a domain through a plain GET
  form to `/free-check/?site=…` until 2026-11-29; the free-check form still
  prefills from `?site=`, and if a domain field ever returns to the fold it
  stays a GET form, not client JavaScript.
- **Forms:** `/free-check` and `/contact` submissions go to the manual-queue
  backend (Supabase insert-only `leads` table — see scaffold.md §6). No
  client-side secrets; the anon key + RLS insert-only policy is the only
  browser-facing credential. Both forms POST through `lib/leads.ts` and nowhere
  else.
  - **A /contact inquiry is a `leads` row marked by `source`** (added
    2026-11-30, scaffold §6e): `contact:audit`, `contact:call` or
    `contact:question` (`CONTACT_SOURCE_PREFIX`), never a new column or status.
    The form may post only the columns in the anon INSERT grant
    (`harden-leads-rls.sql`); funnel.spec.ts reads that grant and fails on any
    other key, because an extra column fails the whole insert with 42501.
    `area` is NOT NULL and the form does not ask for it, so it sends
    `CONTACT_AREA` ("Not asked (contact form)"), never a guess.
    `scripts/contact-inquiries.sql` (optional) gives inquiries their own alert
    email; without it they mail as free checks.
  - **A broken form must never be silent again (added 2026-07-31, scaffold §6d).**
    A dead key makes PostgREST return 401: no row, no `lead_alert_log` entry, no
    email, and the prospect still sees "your report is on the way". The hourly
    `.github/workflows/leads-canary.yml` probe is the only thing that goes red.
    It reads the key out of the **deployed** bundle, not `lib/site.ts`, because
    testing the repo's key proves the repo is fine, which is not the question.
    Never point it at `lib/site.ts` as a fallback: that turns a red canary green.
  - **`scripts/lead-canary.sql` must stay applied.** Probe rows are real rows in
    `leads`. Without it the canary mails a fake lead every hour and spends the
    20/hour Resend cap real leads need, and unreaped probe rows raise "overdue"
    SLA alerts at 24h. It marks rows by `source`, never by a new `status` value:
    the anon INSERT policy asserts `status = 'new'` and RLS `WITH CHECK` runs
    after BEFORE-INSERT triggers, so tagging by status makes the insert fail.
    `LEAD_CANARY_SOURCE` in `lib/site.ts` and the literal in that SQL are two
    copies of one string. Change them together.
  - **No auto-triggering of the teaser pipeline.** A teaser is engine spend and
    a document we send a stranger; it stays behind a human. Unchanged.
  - **AMENDED 2026-07-31 — one narrow exception: Tier-1 fact-sheet generation
    may run automatically on an admitted lead.** It is not the teaser pipeline
    and does not start one: it crawls the lead's own website and extracts quoted
    claims (L0 + L1), calls no model, spends no engine budget, and produces a
    DRAFT nothing may send until a human reviews it. The rule it exists to
    preserve — nothing reaches a prospect without a person deciding — is
    untouched, because a fact sheet reaches no prospect.
    - It runs as a **polling worker in geoPromptRunner**, never as a trigger
      here: `factsheet_jobs` lives in the platform project, so this project's
      trigger could not write to it even if we wanted that (see
      `geoPromptRunner/docs/factsheet-autogen-plan.md` §12.1/§12.3).
    - **No prospect PII crosses projects.** The worker carries `leads.id` as
      `lead_ref` and nothing else — never email, never phone. The report is still
      sent from the queue that already holds the address.
    - Reads go through the `leads_reader` role from `scripts/leads-visibility.sql`
      (SELECT-only, RLS-scoped). The browser keeps the anon insert-only key.
    - Widening this to Tier 2 (which does call models and does spend) is a
      **separate amendment**, not covered here.
- **Security headers live in `vercel.json` — nowhere else.** `next.config.ts`
  `headers()` is inert under `output: 'export'` (Next lists Headers as an
  unsupported feature), so the CDN config is the only header layer. Every
  header there is browser-side and **none of them gate a crawler** — that is
  what keeps Cat 1 green, and `tests/security.spec.ts` re-checks bot fetches
  after every change.
- **The CSP is two layers, on purpose.** `vercel.json` carries the header
  policy (it reaches non-HTML responses and is the only place
  `frame-ancestors` works). `scripts/harden-export.mjs` then adds a stricter
  `<meta>` policy per page, listing sha256 hashes of that page's inline
  scripts instead of `'unsafe-inline'` — Next inlines ~16 hydration scripts per
  page and a static export has no request cycle in which to mint a nonce.
  Browsers enforce every policy they are given, so the intersection is
  hash-only. The meta policy is DERIVED from `vercel.json`; never write it out
  twice. **Adding any third-party script or fetch destination means editing
  `connect-src`/`script-src` in `vercel.json` first, or it silently fails.**
- **Markdown is untrusted input, not documentation.** `content/learn/*.md` is
  production copy served to GPTBot, ClaudeBot, PerplexityBot and CCBot, and
  anyone with commit access can edit it. `marked` does NOT sanitize: by default
  it passes raw HTML straight through, so an off-screen `<div>` in an article
  would be invisible in review and in the browser and fully readable by every
  crawler we invite — the exact prompt injection we'd flag in a client audit.
  The sanitising renderer in `lib/articles.ts` drops every raw-HTML token and
  rejects non-http(s)/mailto/relative link targets. **Never swap it for a plain
  `marked.parse`.** Gated by the hidden-text and raw-HTML tests in
  `tests/geo.spec.ts`, which check the RAW response bytes — React deletes
  injected nodes on hydration, so a DOM-based check is blind to this and
  crawlers read the bytes anyway.
- **`scripts/harden-export.mjs` is fail-closed.** It hashes inline scripts into
  the CSP allowlist, so it must only ever hash *vetted* ones — otherwise a
  planted `<script>` gets inspected, hashed, and granted an exemption by the
  control meant to stop it. `ALLOWED_INLINE` pins the three shapes this build
  legitimately emits (Next flight payload, Next bootstrap, the layout reveal
  failsafe) plus `ld+json`. Anything else fails the build. If a Next upgrade
  changes the shape, add it deliberately; never widen the pattern to "any".
- **Brand images are generated, not hand-drawn.** `app/opengraph-image.png`,
  `app/icon.png` and `app/favicon.ico` come from
  `scripts/make-brand-assets.py`, which reads `BRAND` and `AUDIT_TITLE` from
  `lib/site.ts`, the hero headline from `lib/home.ts`, and pulls Manrope and
  Libre Franklin out of the woff2 `next/font` already downloaded into `out/`
  (`face()` matches on family + weight + style, since matching weight alone
  returns whichever `@font-face` the CSS concatenation happened to put first;
  both may ship as one variable face with a weight range, which `face()`
  matches by range, and the script pins the weight axis, because a variable
  face's default instance is its thinnest).
  **Re-run it when the brand name, the hero headline, a scene or the palette
  moves**, or every link shared anywhere keeps the old card. Last regenerated
  2026-11-30 for the sky rework: the card is a still of the new fold, the
  headline in Manrope on white over `out/scenery/cloud.svg`, which it
  rasterises with the Playwright Chromium the test suite installs (Pillow
  cannot draw the sky's SVG blur and gradients), and again the same day for
  the headline "Get your business / recommended by AI.". **It is stale since
  the night theme (2026-12-03)**: the card still shows the light fold, so the
  script needs redrawing for the night (white headline on the `dawn` sky)
  once Josh has judged the theme. It needs a venv with Pillow, fontTools and brotli;
  the system Python has none of them.
  Next emits the `og:image`, `twitter:image` and icon
  tags from the file names alone, so nothing else needs editing. It is NOT in
  `npm run build` on purpose: Vercel's build image has no guaranteed Python,
  and `next/og` `ImageResponse` cannot be used here at all (it needs a
  request-time runtime and fails the static export).
- **Analytics is `process.env.VERCEL`-gated, and `/privacy` must track it.**
  `<Analytics />` in `app/layout.tsx` renders only on Vercel's builder.
  `/_vercel/insights` exists only on Vercel's edge, so an ungated local build
  404s on every page load and took the suite from 44s to 11 minutes. It counts
  HUMANS ONLY: a JS beacon cannot see AI crawlers, which never execute
  JavaScript, so it can never answer "is GPTBot fetching us" — that needs
  request logs. **`/privacy` states exactly what is collected; any change to
  analytics changes that page in the same commit.**
- **`.npmrc` sets `ignore-scripts=true`.** Note `min-release-age` makes
  `npm install <new-pkg>` fail with `ENOVERSIONS` for some packages; `npm ci`
  (what Vercel runs) is unaffected. Add new deps with
  `npm install <pkg> --min-release-age=0` after checking the release date. Install hooks are how essentially
  every recent npm worm executed, and this build needs none (verified: `npm ci
  && npm run build` passes with it set). Don't remove it to make a dependency
  install; use `npm rebuild <pkg>` for that one package.
- **No new dependencies without need.** This is a static marketing site: no UI
  kits, no animation libraries, no analytics beyond the one chosen lightweight
  option. If a feature seems to need a heavy dependency, it's probably the
  wrong feature.

## Design system (the sky rework of Sable, 2026-11-30; night to dawn, the night theme, and the Attio and Profound pass, 2026-12-03; product demos and the rhythm pass, 2026-12-04)

**The rhythm pass (2026-12-04, evening). How the page paces.** After the
product demos, Josh: "The site feels too boring and uniform. brainstorm
ways to make scrolling it not as boring and repetitiv". Measured at 1440:
seven of the eight sections under the fold opened the same way (a 40px
head on the left edge, one block across the column under it), every one
192px from the next, nothing wider than the column, nearly everything
13–20px type, the five-run marks in five of the first six sections, and
one fade-and-rise on all twenty blocks that moved. The demos had given the
page things to look at, but each went into the same section shape, so the
page kept one even beat. Offered a brainstorm (shape, scale, light, motion,
things to touch), he answered "build" to the four recommended. So, on the
home:
- **Three acts** (`ACT_TOP` / `ACT_BOTTOM`, `SECTION_IN_TOP` /
  `SECTION_IN_BOTTOM` in lib/layout.ts): the problem (the answer demo, the
  figures), the audit (the tour, the runs, the field, the steps), buying
  (the price, the questions, the close). Inside an act, sections are 128px
  apart from 1280px (96px on a phone); between acts, 288px (192px). The room
  is the act break; no rule, label or band marks it. Since later the same
  night each act also stands on its own ground, blended over about a screen
  so no edge marks it either ("The page and the grounds").
- **The run panel leads with its result** (`RunPanel`): 5 of 25 against
  17, display-light at up to 104px in the marks' own colours (cobalt for the
  client, slate for its rival), stand over their columns as the page's
  largest figures, with the engines' rows under them as the proof.
- **The field** (`AnswerField`): the sample audit's 2,500 answers, one plume
  mark each, lit where it named the client, in five blocks by what the
  customer asked. It is **the one graphic wider than the column**: the
  window less its margin, up to 1430px. Its head and closing line keep the
  column's edge. It is drawn as five masked boxes, never 2,500 elements.
- **The steps read down a line** (`StepNotes`): each number on one line, each
  picture across from its words, alternating sides from 1024px. Every other
  section reads across. Step three's picture is a graded answer; it showed
  the twenty-five runs, which repeated the run panel.
- **Each graphic moves its own way** ("Motion"): the run panel lights row
  by row, the field rises block by block, and a Sky line draws down the
  steps with the scroll. Text keeps the plain fade.
Not built, and each needs Josh's yes, because each reverses something he
chose: the page's ground warming from night toward dawn as it scrolls (a
cousin of the skies he removed, "The page and the grounds"), and the steps
as a sticky picture beside scrolling words (nothing has pinned since the
Attio and Profound pass). Also offered and not picked yet: the stats as a
centred rest, the tour opening on its page, the report's cover and fix list
beside the price card, one report page at full size, a run's answer on a
mark, and the answer demo's questions switching its conversation.

**Product demos (2026-12-04). What fills the page.** On the night theme
after the hairline frame went, Josh: "The entire thing being navy blue
feels too bland. Needs either texture, or some like graphics / demos or
something / the whole thing just feels too bland and unprofessional".
Measured screen by screen at 1440 against Profound, Attio and Mercury:
Profound is as dark as we are, and what keeps it from bland is its product
filling most of every screen; ours was eight screens of near-identical text
cards, the "SaaS card kit" Anthropic's frontend-design guidance lists among
the generated-page tells. Offered product demos, demos plus a grain, or
texture and light, he chose **product demos**, and the engines **by name in
our own chips, never their logos**. So, on the home:
- **The answer demo** (`AnswerDemo`) under "Your customers are asking AI
  for recommendations.": an AI's answer laid out on the page in three open
  columns (the questions customers ask, the one asked with the answer and
  the businesses it names marked, and the audit's readout of the same
  question's five runs beside it). Ours, never an engine's interface. It is the page's one orchestrated moment
  ("Motion", "Arrival").
- **The findings tour** (`FindingsTour`) for "What our audit tells you":
  each finding a tab, the sample report's own page beside it on paper, the
  fix list last. It absorbed the findings rows and the two showcase cards.
- **Pictures of the figures** (`StatTile` `chart`): a stat is drawn in
  plume marks where lib/stats.ts gives it numbers to draw; a projection
  stays words, as a strip under the drawn tiles.
- **Each step shows its artifact** (`StepNotes`): a picture of what the
  step involves, across from its words down a line since the rhythm pass
  (above); a small window over the words until then.
- No grain, no texture, no light pools: texture was offered and not chosen,
  and haze is still a tell. Colour comes from the product (the report's
  paper, cobalt, the status chips, the Sky line), never from decoration.
- Varied structures over a grid of cards: a window, a bento, a tour, a
  table. A new section takes the form its artifact needs; it does not
  default to a row of cards.
- **No card, well or rule round a graphic** (Josh, the same day: "remove
  the segmenting / carding of the graphics. and have them fit more
  seamlessly onto the page"). The home's graphics stand on the night
  itself: the hero's report pages, the answer demo (its questions, its
  conversation and the audit's readout as three open columns), the drawn
  figures, the findings tour's page, the run panel's table (no card, no
  rules between rows) and the steps' pictures. Alignment and the room
  between things group them; where a graphic would end in a hard edge, it
  fades into the page instead (the hero's sheets, the tour's page). The
  report's pages stay paper, because a sheet is the artifact. Cards remain
  for what is not a graphic: the price cards and the FAQ. Without a card,
  proximity is the only grouping, so a graphic sits nearer its own words
  than anything else (the 45% field beside its figure, never midway to
  the next stat).

**The Attio and Profound pass (2026-12-03, late). How the page is built.**
On the night theme, Josh: "I think one issue is how big the title text is.
The other ones are way smaller and cleaner. Also the blue section below it
the fact taht it's visible on the initial screen makes it feel like
disconnected and weird. I really like Attio and profound. Please draw more
inspiration from those as far as how they designed their site". Measured at
1440 and 1920 (both sites hold every size at every width): Attio's headline
64px in one line at 600, its section heads 40px at 500, its card heads 24px,
its buttons 36px tall; Profound's headline and section heads 48px at 500,
its buttons 32px; both set copy at 14 to 18px. Ours grew with the screen:
the headline 64px at 1440 and 85px at 1920, a section head 55px and 72px. So:
- **Type at fixed sizes** (`TYPE` in lib/layout.ts): the hero's headline
  52px in two lines, an inner page's headline 52px, a section head 40px, a
  card head 18 to 20px, a lede 17px, card copy 15px; each fixed from 1280px
  and stepping down with the screen below it. `.display` is Manrope 500 at
  -0.025em (it was 460 at -0.035em). Never a size that grows past 1280px
  with the viewport again.
- **One column, fixed**: 1200px from 1280px up, centred at any width past it
  (`--gutter`). One graphic leaves it on purpose: the home's field of 2,500
  answers (the rhythm pass, above). A second needs a reason as strong.
- **No frame of hairlines, ever** (Josh, 2026-12-04: "revert the profound
  segmenting thing. That seems uniquely theres and imitating it would feel
  too unoriginal"). For one night the page had Profound's and Attio's
  blueprint: two rails down the column's edges, a rule across the window
  between sections, and grids of cells that shared their lines
  (`.lattice`). It went the next morning. Sections are told apart by the
  room between them; a grid is cards or plain columns with gaps. A
  reference's signature device stays its own, even where the rest of its
  manner is borrowed.
- **The product sits under the copy.** The hero's report is three pages
  standing on the page (`.hero-frame`) whose last fifth fades into it, so
  it rises out of the page and never reads as a block laid under the copy.
  They sat in a well, the deep night inside a hairline, until the
  product-demos pass took the boxes off the home's graphics (2026-12-04,
  above). No sky behind it: the dawn band that brightened behind the report
  is what read as a disconnected blue section. The /how-it-works console
  and the /sample-report viewer still sit in wells. No page shows a
  generated sky any more.
- **Nothing pins.** The fold no longer holds by its foot under a sheet.
- **The header** is a solid bar with a hairline, the nav beside the lockup,
  "Book a call" outlined beside "Get your audit" ("Header").
- **Buttons are compact**: 36 to 42px tall at 14 to 15px, the plume's heel
  kept.
- **Heads stack on the left edge**: the heading, then its copy under it.
  Only the hero and the close centre theirs.
The night theme's colours hold, and so do the principles. Never bring back
growing type, the scaled column, a sky behind the product, the pinned fold
or the frame of hairlines without asking.

**The night theme (2026-12-03, evening). One theme, every page.** The
night-to-dawn home (next paragraph) went up with frost sections, white cards
and the white page on every inner page. Josh, the same evening: "all the
white still feels way too bright and harsh, and the top bar feels
disconnected and weird / need to pick a cohesive theme". So the site wears
one theme everywhere: the night (`--color-paper` #0b1628) from edge to edge
of the window, cards and tiles a step lighter (`paper-dim` #13223a) with a
hairline, text in three soft whites, and the report's own pages (`.rp`) as
the one light thing on the site, which is also what an audit buyer
receives. The header is one bar across the window, clear at the top of the
page and solid once it scrolls ("Header"). The dawn is where the light comes
from: its warm horizon behind the hero's report, the dusk low in the product
panels, its haze behind the footer's wordmark. It is not the AI default the
principles ban (a near-black page with one bright accent): the ground is the
brand's navy, and the light is the dawn's own colours and Sky. The tokens
are re-valued for the night and a report page sets their light values back
("Tokens"), so one set of classes reads right on both. Never bring back a
white or frost ground, white cards or the floating pills without asking.

**Night to dawn (2026-12-03).** After a benchmark of nine home pages
(website-plan §6, "The home benchmark"), Josh: "overall it just feels too
bland. I don't like the all white sterile look of the site ... it just
generally needs a redesign. Also all these other sites have good scroll
animations and segment spacing / fading". Offered three looks, he chose
"Night to dawn, like Mercury", and of two motion levels "Fades plus a few
scroll moments" (nothing holds the scroll). So the home now opens on a
generated dawn sky (`dawn` in lib/scenery.ts): night and stars where the
copy sits in white, twilight, then the dawn on the horizon behind the
report's pages, and every page ends on a starred night (`Cta`, scene
`night`) that runs into the navy footer, where the dawn's colours glow
behind the wordmark. Its frost sections, white cards and white inner pages
lasted one evening, until the night theme (above), and its skies went in the
Attio and Profound pass the same night (above). Everything below binds;
"The page, the grounds and the sheet", "Header" and "Motion" are written
for the night theme and the fades.

Josh, 2026-11-30, the morning after the Giga rework: "The current site feels
very boring and definitely vibe coded". After an audit of what makes a page
read as generated (the principles below), he asked: "Overhaul the current
design, imitating the site of the screenshots attached and when rebuilding use
the principles you just established", with four screenshots of a light
fintech landing page (a fictional "Ledger & Co." template). So the site now
wears that page's look: a floating pill nav, a centred hero over a sky panel
with the product rising out of it, grey tiles, captioned cards, a navy list
panel and tilted sticky notes on a dashed path. The reference's white rounded
frame on a pale sky came too, and went on 2026-12-03 at Josh's ask ("The
page, the grounds and the sheet"). It keeps the Sable name, the plume mark, Sky, the copy
and every rule below that is not a colour or a font. It replaces the Giga
rework (2026-11-29: dark bands over generated landscapes, Newsreader, mono
eyebrows behind a dot). Giga was never committed on its own: `33359c4` holds
it and the sky rework together, so its code survives only in the 2026-11-29
Claude Code session transcripts (that is where the footer below came back
from). Before
that came the 2026-09-14 "Sable" look, the "Berkeley" system and the "weir"
system. What each page shows is a product decision, recorded in
website-plan.md §2 and §6.

**withdaydream.com set spacing and motion from 2026-11-29 to 2026-12-03**
(Josh: "see how they do spacing and scroll animations ... and then
implement"): the scaled column, the section rhythm and the fold pinned by
its foot under one sheet. Its "no fade-ins" went on 2026-12-03, when Josh
asked for fades ("Motion"), and the scaled column, the rhythm and the pin
went in the Attio and Profound pass the same night. The Daydream stacking
steps left with the sky rework.

**The principles (the 2026-11-30 audit). They bind every change.** The audit
measured the Giga rework against the 2026 AI-default looks, which Anthropic's
own frontend-design guidance lists and the design press calls "the Claude
look". It matched them almost item for item, and nothing on it was real. So:
- **Never ship the defaults.** No warm cream ground under a serif display;
  no near-black page with one bright accent; no tracked all-caps mono label
  over every heading; no `·` meta strings in visible copy; no arrow appended
  to a button or link label; no single phrase of a headline in another colour;
  no frosted glass; no gradient haze as decoration; no giant faint wordmark
  (the footer's haze and wordmark are the one exception, restored by Josh:
  see "Footer"); no icon over every feature; no numbers on content that is
  not a sequence.
  Before shipping a section, count them from the computed styles (mono plus
  uppercase, `·`, `→`, `backdrop-filter`, a coloured `<span>` in an `h1` or
  `h2`).
- **Mono means a machine produced it**: rates, run counts, query strings,
  crawler tokens, report headers. Never a marketing label, a source, a button
  or fine print.
- **A label goes over a heading only when it says something the heading does
  not**: the page's name over an inner page's headline, the terms over the
  home's. Never a restatement (no "Pricing" over "One price").
- **Every slot carries something true of ours.** No placeholder may render
  (`[$X]`, `[agency]`, "Pending first deploy"). No generated picture may claim
  to be a place or a person, and no stock face ships. Where the reference has
  a photograph or a logo we lack, the slot holds our own material instead.
- **Own the device.** The five-run marker (`RunStrip`: five plume-shaped
  marks, filled where the business was named) is the product's unit, K=5,
  and the site's recurring graphic. The plume's square heel is the shape of
  everything that speaks.
- **Copy: no "X, not Y" sentences** (Josh, 2026-11-30: "Still doing the x
  not y bit"), and none of their cousins: "rather than" or "instead of" used
  as rhetoric, "No X, just Y", "isn't X, it's Y", "X is just Y". Say the
  positive thing plainly ("Every question runs five times", never "Five runs,
  not one screenshot"). A literal contrast that carries data stays ("named in
  your place"), and the quoted engine answers in lib/sample.ts are the
  engines' voice, so they are exempt. The voice rules in "Hard invariants"
  hold as well.

**Imitate the design, never the brand.** No copy, name, marks, photographs
or logos from the reference, and nothing that could read as its brand. Where
it shows something we do not have, the slot carries something true of ours:
the five engines and the crawlers behind them for its client logos, the
questions customers ask AI for its portraits, a full five-run strip and the
method for its star rating, pages of the report for its photographs, and the
Ongoing GEO plans as one price range for the tiers it lists.

**The mark** (`components/Plume.tsx`, geometry from brand sheet §01). Three
rising plumes. Each is a teardrop — `border-radius: 60% 60% 60% 0`, three
rounded corners and one square heel — and all three sit on a shared baseline.
Every dimension derives from one unit `u`: heights `1.7u · 2.3u · 2.9u`, gap
`0.3u`. `Plume` takes `u` and nothing else, because brand sheet §07 forbids
stretching, squashing and re-proportioning. **§03 reduction rule:** under 20px
tall the mark drops to two plumes, under 16px to one; `Plume` applies it
itself, so callers just pass a smaller `u`. The two short plumes are the
ground's ink at two strengths and the tallest is Sky, on light and on dark
alike (`tone`: `light` | `dark` | `mono`). `Lockup` = mark + wordmark in
Libre Franklin 500 (`font-brand`, whatever the page is set in) + optional
tracked subline, on the wordmark's baseline (`layout="row"`) or under it
(`layout="stack"`). The wordmark renders `BRAND` from `lib/site.ts`, never a
literal. **The header lockup carries the "AI SEO" subline** (Josh,
2026-08-02); its tracked capitals are part of the mark, the one place the site
sets capitals.

**Typography.** Three families, all via `next/font/google` (self-hosted at
build; never a fonts CDN `<link>`, which would break the static export).
**Manrope** carries everything a person reads, headlines to footnotes, loaded
as the variable font: `.display` sets it at 500 and tracks it to -0.025em, and
`.display-light` (420, -0.03em) is the prices and an inner page's lighter
headline. Sizes are `TYPE` in lib/layout.ts, fixed from 1280px (the Attio
and Profound pass).
**Libre Franklin** is the wordmark and nothing else (the lockup is canonical,
brand sheet §07). **JetBrains Mono** is machine output only (the principles).
Labels are sentence case in Manrope semibold. Nothing is heavier than
Manrope's 650.
- `.display` in globals.css is **deliberately unlayered**, so it beats the
  `font-bold` and `tracking-*` utilities on headings across the site without
  touching any of them. `.display-light` comes after it and wins when both
  are set.

**Tokens** (`app/globals.css` `@theme`, NOT inline, so every colour utility
reads a variable). The night, edge to edge. ink `#e8edf5` (headings and the
strongest text: a soft white, never `#fff`, which glares on navy) · accent
`#ffffff` (hover on ink fills) · ink-soft `#b4bfcf` (body) · ink-faint
`#8e9ab0` (labels, meta, sources) · ink-dim `#4d5c76` (**non-text only**) ·
slate `#7d8daf` (second chart series, the stepped-down side of a comparison)
· navy `#0d1b2e` (the brand's ink: words on a light fill, in any scope) ·
paper `#0b1628` (the ground) · paper-dim `#13223a` (cards and tiles) · inset
`#0f1c31` · frost / frost-dim (the cards inside the console) · night
`#08111f` (the deep night: the findings band, the console, the sample
report's viewer, the footer) · night-raised · the note fills paper-sky,
paper-lilac, paper-peach and paper-mint (the dawn's hues, faint on the
night; peach is a warm plum and mint a sea blue there, since a true peach or
mint turns brown or green that dark; fills only) · sky `#7fa6d9` · sky-soft
· sky-pale (a sky-tinted fill) · cobalt `#82b4f7` · line / line-dark · track
· field · the status pairs risk, caution, ok and note (text on its own tint,
chips only) · shadows `card`, `float` and `pill` (black and deep on the
night), and no fourth.
- **The report is paper.** `.rp` (and `.paper`) re-declares every colour
  token at its light value, the values the site wore before the night theme
  (ink `#0d1b2e` on white, cobalt `#2f6fd0`, the pastels), so ReportSections
  and everything else drawn on a page reads ink on paper with the same
  classes, and `color-scheme` goes back to light there. The sheet is a soft
  white (`#f7f9fc`), never `#fff`, and on the hero the two sheets behind
  stand out of the light (`brightness(0.8)`). Nothing else on the site is
  light: a new card is paper-dim with a hairline, never `bg-white`, and
  words on a light fill (a white button, a sky chip, the "Fix list" label
  over a page) are `navy`, which no scope changes.
- **The contrast ratios are the invariant, not the hex values.** On the
  ground ink is 15:1, ink-soft 9.7:1 and ink-faint 6.4:1. On paper-dim, the
  harder dark surface, ink-faint is 5.6:1, and 4.5:1 is the floor for any
  small text on whatever it sits on. Slate is 4.78:1 on a card and cobalt
  7.5:1. Each status pair is at least 7.9:1, and ink-soft on every note fill
  at least 7.4:1. On the report's paper the light ratios hold (ink-faint
  4.9:1 on the sheet, 4.77:1 on paper-dim). On the deep night and the navy
  panels white at 60% is the floor for small text. The footer's text is
  white at 60–70% (above 7:1 under the haze's brightest point).
  Re-measure before changing any of them.
- **Text on the dawn is white** and stays above 63% of the fold's height,
  where the sky is no lighter than `#253c70` and 75% white holds above 6:1.
  Re-measure from the pixels if the sky or the copy on it moves.

**The bright notes.** **Sky** is the brand's own (the plume's tallest): the
checks, the hero's five-run proof line, the stage bar, the selection.
**Cobalt** is the bright note on the night, a light blue (`#82b4f7`): the
client's run marks and bars, a link in long copy. Inside a report page it is
the old cobalt (`#2f6fd0`), the bright note on paper. The PRIMARY BUTTON is
neither: a soft white with navy words on the night (`.btn-ink`,
`.btn-white`), and navy with white words inside a report page.

**The page and the grounds.** Since the night theme (2026-12-03) every
page's ground is the night, from edge to edge of the window (`.site-page`,
`overflow: clip`, which holds the footer at the foot of a short page and
stops anything wider than the column from scrolling the page sideways;
`color-scheme: dark`, so form controls come up dark). Sections are told
apart by the room between them, never by rules or rails (the frame of
hairlines lasted one night, "The Attio and Profound pass"). On the ground,
a card is paper-dim with a hairline and a form field is a well of the ground
in its card. On the home the product stands on the page itself, with no
box (2026-12-04, "Product demos"). A **well** (`.well`, the deep night
inside a hairline) holds the product elsewhere: the /how-it-works console,
and the sample report's viewer is one in all but name. A **navy panel** (`.navy-panel`, flat, a step
lighter than a card, with a Sky-tinted hairline) is the card that leads:
the audit's price card on the home and the audit's tier on /pricing. The
**deep night** (`night`, #08111f) is the wells, the sample report's viewer
and the footer. Every page ends on `Cta`, a centred close, which runs into
the footer.
- **The home's acts each stand on a ground** (2026-12-04, late; Josh, after
  a background brainstorm: "try 5 but make it a smoother transtiion of
  colour than hard"). The problem is on the navy, the audit on the deep
  night, and buying on the lift (`--act-lift`, #151b3c, darker than a card
  so cards still stand out of it). Each act's `::before` lies under every
  section (`.site-main` isolates on the home), never a background on a
  section, since a blend reaches into the act before it. Each blend runs
  about a screen (`--act-blend`, 560 to 900px), centred on the act break,
  on a smoothstep curve in nine stops mixed in Oklab. The brainstorm's
  220px straight ramp read as a hard band. The header's bar takes the
  ground under its foot on the acts' view timelines (a colour, so it runs
  under reduced motion too). The steps' chips read `--ground`, and the
  footer's fade starts from the lift (`--ground-foot`) and runs longer.
  Inner pages keep the one navy. Never shorten a blend or give an act a
  hard edge without asking.

The history,
so none of it comes back by accident: the sky rework set the page in a
white rounded sheet inset on a pale sky (2026-11-30); it went white from
edge to edge on the morning of 2026-12-03 (Josh: "just make tahe whoel
thing white"); the home's frost sections and white cards lasted that
evening; the dawn sky behind the hero's report, the dusk skies behind the
product, the starred close and the pinned fold's rounded sheet went in the
Attio and Profound pass, and its frame of hairlines the morning after. Never
bring the white, the frost, the skies, the sheet or the frame back without
asking.
- **/sample-report** is the report as the PDF on a dark viewer: the pages,
  paper with a hairline, on one well of the deep night inset and rounded
  like the console, and the notes beside them as cards on the night on dashed
  Sky leaders. The well carries no text of its own. Before the night theme
  the page went through a flat sky (2026-12-01), white sheets on the white
  page ("the white on white looks weird"), a grey panel and a navy panel
  ("make the backgorudn around the sample report be ark blue"), the last
  three on 2026-12-03.
- The skies (`lib/scenery.ts`, served as .svg files by
  `app/scenery/[name]/route.ts`, laid by `Scenery`) are on no page since the
  Attio and Profound pass. The generator and its scenes stay: `cloud` is
  still under the social card until the card is redrawn, and `dawn`, `dusk`
  and `night` are what the night-to-dawn home wore. A sky depicts no place
  and carries no words; it is a CSS background, never inline SVG, which
  would ship every path twice through the RSC payload. The four Giga
  landscapes were removed with the sky rework, one of them because it was
  captioned "Berkeley, CA" and was not Berkeley.

**Header.** One solid bar across the window, 64px tall, with a hairline
under it, after Attio and Profound (2026-12-03): the lockup on the column's
left edge (`tone="dark"`) with the nav right beside it, and on the right
"Book a call" outlined (`.btn-outline`) beside the one filled `.btn-white`
"Get your audit", the way Attio sets "Sign in" beside "Start for free".
Earlier that night it was one bar with the nav dead centre, clear over the
home's sky and solid on scroll, and before that the reference's three
floating white pills, which read as stickers on the night; never bring them
back without asking. One dress on every page; on the home its colour
follows the act's ground under it ("The page and the grounds"). `.site-main` pads 64px to
clear it. Below 1024px: the lockup, the button and a round outlined menu
button (`.nav-cta`), with "Book a call" moved into the MobileNav card
(`.nav-panel`). The current page's link carries a faint fill (`.nav-on`, set
by NavHighlighter). There is no bottom CTA bar (removed 2026-09-14).

**Footer.** A band across the whole page, under "Sable" set enormous and
faint over a pastel haze; since 2026-12-03 the band is the night (#08111f),
which the page fades into, the haze is the dawn's colours and the letters
are white at 9%, and the text is white at 60–70% (above 7:1 under the
haze's brightest point). The lockup and one line, NAP and the inbox, the
links in three columns, then the rights line. No LinkedIn links, here or
anywhere (Josh, 2026-11-30). The columns are built from `ALL_PAGES`, and the build
fails if a page in `ALL_PAGES` lands in no column: every page stays one link
from every other (website-plan §1).
- **The wordmark and the haze are Giga's**, and the one exception to the
  principles' ban on both. The sky rework removed them as audit tells; Josh
  asked for them back the same day (2026-11-30: "restore the SABLE footing
  design from the previous UI design"). They stay in the footer and appear
  nowhere else. The word is CSS content from `data-mark` (BRAND), so it is
  never page text. Its sizes are Giga's last, capped at `38cqi` of the band
  (`.footer-band` is the size container) so it keeps both edges on the
  narrowest phones. Text on the haze is white at 60–70% ("Tokens"). What came
  back is the look; Giga's footer words (`·`, LinkedIn, "We report
  measurements, not promises") did not.
- **The glow runs the full width** (Josh, the same day: "extend the pastel
  glow to the entire width of the footer rather than contained as a rounded
  rectangle"). So the footer is the site's one band: its ground and haze run
  edge to edge of the window. The copy keeps the page's column
  (`SECTION_X`).
- **The band has no top edge** (Josh, 2026-12-04: "have the bottom sable
  footer blend into the page instead of having a harsh line"). Since the
  close sits on the page's ground, the band's top is the page's own colour
  laid over it (`.footer-band::before`), fading out on an eased curve by
  the middle of the wordmark, so the letters and the glow rise out of the
  page. The fade ends above the first line of text at every width
  (`clamp(96px, 13vw, 300px)` against the wordmark's `clamp(130px, 22vw,
  500px)`), so the footer's contrast is measured on the night alone. On the
  home the fade starts from the act lift (`--ground-foot`) and runs to
  `clamp(110px, 19vw, 440px)`, still above the text. Never give the band a
  hard top edge without asking.

**Shapes and buttons.** **The plume's heel:** everything that speaks
(buttons, label capsules, chips, the question bubbles, the note and cursor
pills, the run marks) has three round corners and one square bottom-left
corner, the mark's own teardrop. On a button that is `border-radius: 999px
999px 999px 0`, which the browser scales to a true pill end on three corners
and a square heel on the fourth at any height (`.heel`, and built into
`.btn`). Containers stay rounded and small: 12–16px the wells, panels and
cards. Buttons are compact (36 to 42px tall, 14 to 15px), as Attio's and
Profound's are. **Buttons are `.btn` plus one tone:** `.btn-ink` (the
primary: a soft white with navy words on the night, navy with white words on
a report page), `.btn-white` (the same soft white, written out so it holds
in any scope: the header, the close, the price card), `.btn-soft` (the quiet
secondary, a card-coloured button with a hairline), `.btn-outline` (the
outlined secondary, on a card or over a sky), `.btn-ghost` (the secondary
over a sky or the deep night), `.btn-sky` and `.btn-cobalt`. Each tone reads
its colours from the scope it sits in.
**No arrow is ever appended to a label**: the shape says "press" and the
words say what happens. Radius, weight and tracking live in globals.css and
are unlayered, so a `rounded-*` or `tracking-*` utility at the call site loses
silently; padding and font size stay at the call site. Every `.btn` carries a
1px border (transparent on the filled tones), so a filled and an outlined
button side by side are one height. **The sale is always `ActionPair`**
("Get your audit" filled, "Book a call" beside it; `tone` light, sky or
dark): never hand-build the pair at a call site, or a page can drift from the
destinations in lib/site.ts. The header pair is its own markup.

**Motion** (2026-11-29 after withdaydream.com, trimmed by the sky rework,
and given fades on 2026-12-03). Until 2026-12-03 the page moved by structure
and never faded anything in. Josh then asked for "good scroll animations and
segment spacing / fading" and chose "Fades plus a few scroll moments", so
things now arrive (globals.css, "Arrival"). What still holds: no library;
pure CSS, so no script ever hides a word and every word is in the raw HTML
and on screen with JavaScript off; nothing for reduced motion; copy at full
strength by the time it reaches the upper 40% of the screen, which
motion.spec.ts checks by scrolling every page; and the scroll is the
reader's: nothing pins (the fold did until the Attio and Profound pass),
nothing snaps or holds. The kinds, and a new one needs a reason, not a
preference:
- **Arrival** (2026-12-03): the hero's copy rises in line by line on load
  and the report rises into its viewer after it; the report's side pages
  spread and tilt apart over the first 520px of scroll (a `scroll(root)`
  timeline); and `.reveal` blocks fade and rise in as they enter, scrubbed
  with the scroll by a `view()` timeline, `--i` staggering siblings in one
  row. A `.reveal` never goes on an element that sets its own translate or
  that positions absolute children: the reveal's translate overrides the
  one and becomes the other's containing block mid-move, so it sits on an
  inner wrapper or on each item instead. Nor on a block much taller than a
  phone's screen: its range would leave copy still faint in the upper 40%,
  so the run panel's totals arrive and its rows do not (the rhythm pass).
  The steps' pictures arrive from their own side (`.reveal-side`, the same
  range, a horizontal start from 1024px).
- **The answer demo's arrival** (2026-12-04, globals.css "The answer
  demo"): the home's one orchestrated moment. One `view()` timeline on the
  figure drives it all: the question rises, the answer streams down under
  a moving mask (never opacity), the named businesses are marked in turn,
  then the verdict and the audit's readout arrive. Each part plays in the
  lower half of the screen and is whole before its own top can reach the
  upper 40%; the ranges were worked out for a phone (393 by 659), the
  tightest case, so re-measure them if the demo's height or the order of
  its parts changes. A demo that plays on a timer would leave words half
  shown wherever someone had scrolled to, so a demo's words move with the
  scroll and only its graphics (marks, bars) run on a clock.
- **Data fills**: rate bars (`.bar-fill`) fill once their panel is in view.
  The panel carries `data-fill` and the `BarFill` island puts `.is-in` on it
  once; each row's delay is its inline `--stagger`. The run panel's marks fill
  the same way, in turn (RunStrip `animate`), each engine's row as it comes
  into view, since every row carries its own `data-fill` (the rhythm pass).
  The field's lit marks rise into place from below once its block is in
  view, block by block where the blocks stand side by side; a fill always
  runs to the end, so a count is never shown part drawn. No script-gated hook ever hides
  copy: motion.spec.ts fails on any `data-reveal` in the export. The bars'
  empty state hangs off `html.js-reveal`, a name kept because the inline
  script that sets it is hash-pinned in harden-export.mjs.
- **Scroll depth** (scroll-linked, inside `@supports (animation-timeline:
  view())`): `.depth-in` objects (the console) settle from 94%. The steps'
  Sky line draws down their grey one (the rhythm pass): its tip holds at 60%
  of the screen's height (an `entry-crossing` range offset by 40vh), and
  each step's number lights as it crosses the same height. It stops where
  the hand stops, which is allowed because it carries no data; marks and
  bars never stop part way. The hero's
  copy lifted away under the pinned fold's sheet, and the header turned from
  clear to solid on the scroll, until the Attio and Profound pass took both
  with the pin.
- **The accordion**: the FAQ's answer unrolls as its `<details>` opens and
  rolls up as it closes, and the plus turns to a cross on the same clock
  (Josh, 2026-11-30: "a smooth opening dropdown animation", then "a smooth
  closing dropdown animation ... currently it all feels very violent").
  `::details-content` is a one-row grid whose row runs 0fr to 1fr (WebKit has
  no `interpolate-size`, so `height: auto` cannot be animated there), and
  `.faq-body` clips the answer. The pace is `--faq-dur` (440ms) on the
  standard curve, `cubic-bezier(0.4, 0, 0.2, 1)`: gentle out, gentle in.
  Never expo-out here; it does three quarters of the move in the first 100ms,
  which is what read as violent. The browser still does the opening, and the
  answer never fades. Closing takes the behavior-only `AccordionClose` island,
  because WebKit hides a `<details>` the moment `open` goes: it holds the
  click, sets `data-closing` (the row runs back to 0fr while the item is still
  open) and lets `open` go on the clock, since neither engine sends
  transition events from `::details-content`. It stands aside for reduced
  motion and where `::details-content` is unknown. motion.spec.ts proves both
  directions in all three engines.
- **The console's stage bar** on /how-it-works: the checked tab's bar fills and
  hands on to the next stage, and the panels crossfade. The timing is CSS; the
  one script is the behavior-only `StageAutoplay` island that moves the radio
  on ("Interactive without JavaScript" below).
- **The findings tour** on the home (2026-12-04) runs on the same island
  (`input` and `fill` name its inputs and its `finding-fill`): the checked
  tab's Sky line fills down its edge over `--finds-dwell` and hands on to
  the next. Its pages never crossfade: the one on show is visible, the rest
  hidden, and a new sheet only slides up 14px, so no text is ever caught
  half-faded. The same rules as the console: paused off screen, in a hidden
  tab or with focus inside, stopped for good by the reader's first pick,
  never started with reduced motion.
Everything animates opacity, translate, scale or rotate, never a layout
property, using the individual `translate` / `scale` / `rotate` properties so
they compose. The one exception is the accordion's answer row, because a
disclosure is a change of height. The only pin is the fold; nothing snaps,
hijacks or smooths the scroll.
- **Not motion: the sample report's margin notes** (2026-12-01).
  /sample-report's notes are `position: sticky`, which is layout: the page
  scrolls natively and the pages move one for one with it, with reduced
  motion and without JavaScript alike, and no script runs there. A pinned
  viewer that HELD each page for a stretch of scroll and then GLIDED the next
  into place was built and removed the same day: Josh read it as scroll
  snapping ("Remove scroll snapping"). Never map the scroll onto content
  again, eased or not, without asking; motion.spec.ts checks the pages move
  exactly 40px for every 40px of scroll. A sticky PDF toolbar over the pages
  (the file name and a page counter) went the same day too ("remove the
  persistent pdf name bar at the top").

**Interactive without JavaScript.** The /how-it-works console (`StageTabs`) is
four visually hidden radio inputs and `:has()` selectors: every stage's copy is
in the raw HTML, the tabs are a keyboard radio group, and the console needs no
script to work. The first panel shows by default, so a browser without `:has()`
still shows stage one. The selectors are written for four stages, and
`StageTabs` throws at build time if the count changes.
- **Autoplay is an enhancement on top** (Josh, 2026-09-14). `StageAutoplay` is
  a behavior-only island like `BarFill` and renders nothing. The checked
  tab's bar fills over `--stage-dwell` (6.4s, in `globals.css`), and on
  `animationend` the island checks the next stage, looping. It only ever sets
  `checked`, so the radio group always names the stage on show. The first
  click or arrow key on a stage stops it for good: script-set `checked` fires
  no event, which is how the two are told apart. Keyboard focus in the
  console, the console off screen and a hidden tab pause it; reduced motion
  never starts it. The panels share one grid cell and crossfade, so nothing
  below the console moves when a stage changes. `security.spec.ts` proves the
  island runs under the hash-pinned CSP and that a click stops it.
- **Each stage shows its own card** (Josh, 2026-09-14): the question set on
  Measure, the audit findings on Diagnose, the fix list on Improve and the
  re-run on Track (`ConsoleCards`). The copy and the cards are two stacks
  (`.stage-stack` > `.stage-slot`) that switch together, and every card is in
  the raw HTML whichever stage is showing; `tests/pages.ts` pins the Track
  card's title to prove it.

**A chart is a measurement artifact.** Server-rendered inline SVG only: every
value must survive JS-off, which is both the static-export invariant and how
the engines we audit will read it. No charting library. Real `<text>` nodes,
never paths, so the numbers stay quotable. Measured data is solid; anything
extrapolated is dashed inside a tinted zone and labelled as a projection.
Methodology caveats ship next to the chart, not behind a link.
- **The home shift chart was retired 2026-11-29** with the rest of the old
  home (the conversion redesign, website-plan §6). `SearchShiftChart.tsx` and
  the full history of its rules are in git at `ca08027`; its series, with their
  sourcing notes, stay in `lib/stats.ts` (`AGENTIC_SHARE`, `SEARCH_CLICKS`,
  `AGENTIC_2030`). If it comes back, its rules come back with it, and four of
  them bind any chart on this site:
  - **Our own extrapolation may shape a curve and may never be a figure.** A
    point flagged `ours` in lib/stats.ts is drawn dashed inside the tinted zone
    and carries no number, so every figure on a card is attributable to the
    organisation named beside it. A `projected` point without the flag is a
    source projecting its own data, and is citable.
  - **Make the reading stark, never the data.** Ceilings, strokes, fills and
    label sizes are fair game. Re-basing, re-indexing or extending past what a
    source published is not.
  - **Two levers are off the table, permanently.** A baseline above zero, and
    moving a measured reading. Both make a line steeper by lying about it, and
    a chart that overstates its own evidence is the exact failure this company
    sells an audit of.
  - **The caveat outranks the drama.** Forrester's own commentary says most
    agentic behaviour today is assistive (research-validation.md §5). A steeper
    curve never licenses quieting the line that says so.
- **The source links and the caveats are the floor, not part of the strip.**
  On a chart they are the last thing to cut, and the answer is "not these". A
  company that audits other people's evidence does not get to hide the
  methodology break in its own.

**Absence has two directions.**
- **Comparison** (you vs competitor, sampling dot rows, crawler seen/not-seen):
  a quantity shown as *less*, so it steps **DOWN** to slate text and paler
  dots. See `SamplingCard`.
- **Flagged finding** (a blocked crawler, absence from a cited source, a
  failing check): a **status chip** in the design's hues, `risk`, `caution`,
  `ok` or the neutral `note`, text on its own tint. See `FindingsPanel` and
  `RetrievalBody` in `ReportSections`. The hues are chips only: never a text colour on their own,
  never a section fill. (The Berkeley "never red" rule went with that system,
  by design.)

**Recurring components** (in `components/`, reuse — never fork): Plume / Lockup
· Eyebrow (the sentence-case capsule over a head, only where it adds
something) · Chip (`solid` | `outline` | `sky`) · Scenery (a generated sky;
on no page since the Attio and Profound pass) · RunStrip (the five-run marker) · Icon (ten line icons,
drawn here, no library) · ArtifactCard (a card with a deep-night mono header strip) ·
SamplingCard · FindingsPanel (a titled panel of finding rows, each with a bar
or a note and a status chip) · StatTile (the figure on top, the sentence
under it, the named source at the foot, on the page with no card since
2026-12-04; `chart` draws it, `strip` sets it in one row) · HonestyBlock · FaqSection (`columns`, or `accordion` for native
`<details>`) · Cta (the close on every page, the home included: a centred
heading, line and pair since the Attio and Profound pass; a starred night
for an evening before) · ActionPair (THE conversion pair) · ActionLink (a link that may
leave the site, for the checkout and booking URLs) · Check · StageTabs (with
`ConsoleCards`, one card per stage) · FounderCards (/about only since
2026-11-30, when the home's founders section was removed at Josh's ask;
UNNAMED since the same day: each card leads with what that founder does, a
photo the day `public/team/<key>.jpg` exists, the founder's own reason until
then; never a generated or stock face). **No founder name ships anywhere**
(Josh, 2026-11-30): not in copy, bylines, the feed, schema or a file name.
Copy says "we" or "a founder", articles credit the Organization, and
geo.spec.ts scans the export for the names. Home only: HeroReport (three
pages of the sample report in the fold's viewer, the verbatim answers in
front, the cover and the fix list behind, with one floating label, "Fix
list"), RunPanel (one question, five runs on each engine, the client's marks
in cobalt beside its top competitor's in slate, with each engine's
crawlers; since the rhythm pass its totals lead, large, over their
columns, and each row fills as it arrives), AnswerField (the rhythm pass,
2026-12-04: the sample audit's 2,500 answers as one plume mark each, lit
where they named the client, in five blocks by what the customer asked;
five masked boxes, three layouts by its own width, the one graphic wider
than the column), AnswerDemo (2026-12-04: one customer question asked and
answered, beside the list of questions customers ask and the audit's readout
of its five runs, three open columns on the page; `SAMPLE_ANSWER`), FindingsTour (2026-12-04: the six
findings and the fix list as tabs beside the sample report's own page for
each, radio inputs and `:has()` like the console, autoplay through
`StageAutoplay`), StepNotes (the four steps down one line since the rhythm
pass, each number on it and each picture across from its words, sides
alternating from 1024px; four columns over small windows before it; the
name is kept from when they were sticky notes)
and StatTile's charts. QuestionBubbles, ReportPanels (`VisibilityPanel`,
`FixListPanel`) and ShowcaseCard were deleted in the product-demos pass
(2026-12-04) and are in git before it. FoldPin was deleted with the pinned fold (2026-12-03). BarFill (fills the bars in any `data-fill` panel) is
site-wide, in the layout. AccordionClose (holds a FAQ close until the answer
has rolled up) mounts with FaqSection's accordion. Deleted in the sky rework and in git at the commit
before it: GlassPanels, Showcase, FeatureColumns, FoldList, StepStack and the
four landscapes. /sample-report only (2026-12-01): `ReportTour` (the report
as the PDF on a deep-night viewer: US Letter pages, 680 by 880 px scaled
whole by `--tour-zoom`, each with its notes in the margins on dashed
leaders, sticky beside the page from 1280px; the notes are the site's voice,
the pages the report's; no toolbar and no script) and
`ReportSections` (the page bodies: the cover, eight sections, two appendices
and the fix list, with numbered figures and tables, all reading the
illustrative cycle in `lib/sample.ts`). `ReportPreview` folded into
`ReportSections` the same day. A report page is a fixed sheet from 768px, so
its content must fit 880 px; a page that runs long grows instead of
clipping, which reads as a broken PDF, so measure all twelve after any change
to a page. `--tour-zoom` never goes under 0.8: the sheets' smallest type is
10px, and it must not render under 8px. **The sheet is big** (Josh,
2026-12-04: "on the sample report page, make the sample report pages way
bigger"): it takes the width its notes leave, as a PDF viewer at
fit-to-width does, 748 by 968 at 1440 and, from 1500px, 816 by 1056, US
Letter at its true size, where it stops growing. A page runs taller than a
laptop screen, and the sticky notes hold beside it. For one day
(2026-12-03, "everything feels slightly too large ... When I zoom out a few
times then it feels nicer") a sheet was 558 by 722 from 1440 up, so a whole
page fitted a laptop screen, but its lede rendered at 10.7px. Never shrink
the sheet to fit the screen again without asking. The notes keep at least
245px beside it (1280px is the tightest case).
/contact only: `ContactForm`
(2026-11-30: three choices as heel-shaped radios, three fields and a note,
the choice read from `#audit` / `#call` after hydration and from same-page
link clicks, since Next moves the hash with pushState). Home copy lives in
`lib/home.ts`, tier copy in `lib/offers.ts` and the contact choices in
`lib/contact.ts`, never in the page.

**Width and alignment (one fixed column, the Attio and Profound pass,
2026-12-03).** `--gutter` (globals.css, read through `GUTTER` in
lib/layout.ts) is 20px on phones, 32px from sm and 40px from md, and from
1280px it centres a 1200px column, at every width past it. Type holds one
size with it (`TYPE`). From 2026-11-29 the column was Daydream's 1200px at
1440 and grew past it (8.333vw a side) with type that grew too, Josh's pick
then; on a big screen that set the headline at 85px, and Attio and Profound
hold one size everywhere. Reading copy keeps a
`ch` measure, so a paragraph is never stretched across a row. A head
stacks, its heading over its copy on the column's left edge (`HEAD_SPLIT`,
`HEAD` in app/page.tsx); FAQ sets run two across (`FaqSection columns`). The
home and /how-it-works centre their heroes; every section head and the rest
of the pages are left-aligned, and the close is centred.
- **Vertical rhythm** (`SECTION_Y`, from `SECTION_TOP` and
  `SECTION_BOTTOM`): 64px above and below on phones, 80px from md, 96px from
  1280px, the same past it, so two sections sit 192px apart on a laptop and
  the room alone tells them apart. The home spaces its sections in three
  acts instead (the rhythm pass): 128px apart inside an act, 288px between
  acts, from 1280px (96px and 192px on a phone). A label capsule sits
  `EYEBROW_GAP` (16px) over its heading, so the room goes around the group,
  not inside it.
- **The `wide:` (1600px) and `ultra:` (2200px) theme breakpoints** are still
  declared in `globals.css` but no call site uses them since the column
  stopped growing. If one is ever needed, use them, never arbitrary
  `min-[1600px]:` variants: Tailwind v4 cannot sort a px breakpoint against
  its rem ones, so an arbitrary px override is emitted before `sm:`/`md:`/`lg:`
  and silently loses to them.
- **The home fold is five things over the product** (the sky rework, keeping
  the weight Josh set on 2026-11-29: "still too much information on the
  initial screen"; Acctual shows 62 words above the fold, Claude 48, Dovetail
  57). The audit's terms in the reference's pill (linked to the pricing below),
  a six-word headline in two lines that names the end result ("Get your
  business / recommended by AI.", Josh, 2026-11-30), one line, ActionPair,
  and the proof line
  (a full five-run strip and "Every question runs five times on each engine")
  where the reference runs five stars. Then the report (`.hero-frame`):
  three pages of the PDF standing on the page, hung a short way under the
  proof line, their last fifth fading into the page, so each sheet's head
  is always on show and nothing ends in a hard edge. The fold shows the report because the PDF and a walkthrough call are
  what an audit buyer receives; the dashboard comes only with the monthly
  plans (Josh, 2026-12-03). About 45 words above a 1440x900 fold. **Adding a sixth thing to the fold
  needs a reason, not a preference**, and so does lengthening any of the five.
  - "recommended by AI." is 341px at the headline's 40px floor, wider than
    the column of any phone under 400px. So below `sm` the size follows the
    screen (`clamp(30px,9.5vw,40px)`) and both lines hold down to a 320px
    screen with 9px to spare; from `sm` it is the 40px floor rising to 52px
    at 1268px, and 52px past it (the Attio and Profound pass, 2026-12-03:
    Josh, "how big the title text is. The other ones are way smaller and
    cleaner"). It was 5.7vw, 82px at 1440, until the home benchmark that
    morning, then 4.45vw, 64px at 1440 and 85px at 1920. Re-measure if the
    words change.
  - **The headline states the end result and promises nothing about it**
    (Josh, 2026-11-30: "talking about the end result", then "maybe get your
    busienss recommended by ai?"). That is his call, and it reinstates, nearly
    word for word, the line he softened on 2026-09-14, "Get your brand
    recommended by AI" (website-plan §6). So
    the guardrail sits in its words: no "guaranteed", no rank or "#1", no
    number, no timeframe. The page's two no-guarantee lines answer for it,
    the price card's and the buying FAQ's, and tests/pages.ts pins both.
    Neither may be cut while the headline names a result.
  - Below 1024px the report is its front page alone, and below 768px that
    page reflows to the phone, as /sample-report's pages do.

**Section rhythm (home).** The order is the story a first-time visitor needs,
and **each section may use only what the sections above it have said**
(Josh, 2026-12-03: "check the UI order sanity. Does it make sense to go from
the intial page to five engines five runs each? ... the user doesn't know
what that means"). What it is (the fold) · why it matters (the problem
heading over the answer demo: one customer's question, answered without
the client) · how much (the statement over the drawn figures) · what the
audit finds and what you get (the findings tour: each finding beside the
report page that answers it, the fix list last) · how it is measured (the
run panel, its totals first) · what the whole audit reads (the field: one
question was 25 answers, the sample audit is 2,500) · what happens after
you pay (the four steps) · what it costs (the pricing) · the buying
questions · the close. Since the rhythm pass these fall into three acts,
told apart by a longer pause: the problem (the answer demo, the figures),
the audit (the tour, the runs, the field, the steps), buying (the price,
the questions, the close). Until 2026-12-04 the
problem heading stood over a grid of question bubbles, the findings were
rows with a mono line each, and two showcase cards (the visibility page
and the fix list) followed them. The run
panel opened the sheet for a day, in the reference's client-logo slot; the
method came before the problem, so it moved. Before adding or moving a
section, read the page top to bottom as a stranger and check it.
- **The pricing leads with the audit and shows Ongoing GEO as one range**
  (Josh, 2026-11-30: "indicating that there are other services ranging from
  x to y", then "yeah just the GEO plans"). On the home the audit is the
  navy card and Ongoing GEO the outlined one beside it (on /pricing the
  audit is the navy panel among three tiers); Ongoing GEO shows `PRICING.geo` ("$597–$2,497", a month: Essential
  to Authority) from `GEO_PLANS_FROM_USD` / `_TO_USD` in lib/site.ts, with
  the plans' one-time onboarding fee stated in its small print. Never a list
  of the plans on the home or /pricing; the ends move with the price list
  (launch-checklist §2), in lib/site.ts only.
- **No founders' section on the home** (removed 2026-11-30, Josh). The
  founders are on /about.
- **Every head stacks on the left edge** (`HEAD` in app/page.tsx: the
  heading, then its copy under it), so the headings line up down the page,
  as Attio and Profound set theirs. Only the hero and the close centre.
- **One ground** ("The page and the grounds"): the hero's copy over the
  report's pages, then the sections on the night, told apart by the room
  between them, every graphic on the ground itself: the answer demo in
  three open columns, the drawn figures, the findings tour with its page
  fading into the night, the run panel's table, the field, the steps down
  their line; the prices as cards, and the close over the footer.
- The grids reflow by columns only (three, two, one across), so the markup
  order never changes and the copy comes first for phones, screen readers
  and crawlers.

**Claim + artifact rule.** No section ships as text-only. Every claim is paired
with a concrete artifact (the hero's report pages, the answer demo, the
run panel, the field of 2,500 answers, the findings tour's pages, the drawn
figures, the steps' pictures, the console's stage cards, the query set
card, the judge verdict).
Every page gets one signature element (home: the report in its viewer;
/how-it-works: the console; /sample-report: the report viewer). On the home
every one of the six findings shows the whole report page that answers it
(the findings tour, 2026-12-04); until then each carried one mono line from
the report in miniature.

**Sample data honesty.** All illustrative mention-rate numbers come from
`lib/sample.ts` and are labeled "illustrative example" wherever they render
(`SAMPLE_LABEL`, "Illustrative example, not a real client"). The Bluequarry
dataset is ONE canonical set, and every panel that shows it computes from it
rather than retyping it (the hero's report pages, the answer demo, the run
panel, the field, the findings tour's pages, the steps' pictures, the
/how-it-works console's stage cards, the /sample-report pages). The field
reads `SAMPLE_BY_TYPE` and checks at build time that it adds up to
`SAMPLE_CYCLE`, and its copy says the 100 questions of the sample, because
how many questions a paid audit runs is not published (website-plan §6,
item 14). The answer demo's answer
(`SAMPLE_ANSWER`, 2026-12-04) is the one engine answer written for the
home: ChatGPT's first run of the category question, checked at build time
against `SAMPLE_ROWS` and the excerpts (the client is named once on ChatGPT,
in run 2, so run 1 leaves it out). The report's
question grid (`SAMPLE_GRID`, its Figure 2) is part of that set: its category row IS
`SAMPLE_ROWS`, and every row sits where its question type lands in
`SAMPLE_BY_TYPE`. The Track card's second run (`SAMPLE_RERUN_ROWS`) is the only
figure set not derived from `SAMPLE_ROWS`: modest and mixed on purpose, with
Google AI flat, so it cannot read as a promised result. Each report page
carries `SAMPLE_LABEL` in its footer, on the hero and on /sample-report alike,
the run panel in its caption, the field under it, and the answer demo
under it (one caption for the window and the card). The competitors are the fictional cast already verified for
/sample-report, never a real business. Never label invented data as a real or
anonymized client — swap in a real run via lib/sample.ts when one is cleared
(website-plan §6).

## Process

- Validation loop for every change: write → `npm run build` → `npm test` → screenshot review (visual.spec.ts emits 390/768/1440/1920px full-page
  shots to `tests/screenshots/`) → commit.
- Build order follows scaffold.md §7. Steps 1–5 have no open-item
  dependencies; `/sample-report`, `/learn` content, and the launch pass wait on
  the open items in website-plan.md §6.
- Vercel: every branch gets a preview deploy; run the Playwright suite against
  the preview URL before promoting to production.
- Keep `website-plan.md` §6 (decisions & open items) current — when a
  placeholder resolves (brand, pricing, sample run), update the doc in the same
  commit as the code change.
