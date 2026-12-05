/**
 * The page grid. One gutter, one vertical rhythm, used by every section on
 * every route.
 *
 * WHY THIS FILE EXISTS (2026-08-03). The home page had drifted to FIVE content
 * widths and six left edges, so the left margin jumped as you scrolled. Every
 * individual section was fine and the page still read as unstructured, because
 * the eye tracks the left edge and that edge never held still.
 *
 * ONE FIXED COLUMN (the Attio and Profound pass, 2026-12-03, Josh: "I think
 * one issue is how big the title text is. The other ones are way smaller and
 * cleaner ... I really like Attio and profound"). The content sits in a
 * 1200px column from 1280px up, centred, at every width past it, and the type
 * holds one size with it: Attio and Profound measured the same at 1440 and
 * 1920, while ours grew with the screen until the hero's headline set at 85px
 * and a section head at 72px on a 1920 screen. From 2026-11-29 the column
 * was Daydream's 1200px at 1440 and grew past it (8.333vw a side, Josh's
 * pick then, after withdaydream.com). The function lives once, as `--gutter`
 * in globals.css, and the page's frame (two rails and the rules between
 * sections, "The frame" there) hangs off it.
 *
 * Reading copy keeps a measure in `ch`, so a paragraph is never stretched
 * across a row.
 *
 * Import these. Do not retype the classes at a call site.
 */

/**
 * Side padding: `--gutter` (globals.css). 20px on phones, 32px from sm, 40px
 * from md, and from 1280px whatever centres a 1200px column.
 */
export const GUTTER = "px-[var(--gutter)]";

/** The content column: the whole width of the page, inside the gutter. */
export const SECTION_X = `w-full ${GUTTER}`;

/**
 * The vertical rhythm: 64px above and below on phones, 80px from md and 96px
 * from 1280px, the same at every width past it, so every inner page's
 * sections sit an even distance apart. The two halves are exported for the
 * sections that end somewhere else. The home spaces its sections in acts
 * instead (below).
 */
export const SECTION_TOP = "pt-16 md:pt-20 xl:pt-24";
export const SECTION_BOTTOM = "pb-16 md:pb-20 xl:pb-24";
export const SECTION_Y = `${SECTION_TOP} ${SECTION_BOTTOM}`;

/** Both, which is what almost every call site wants. */
export const SECTION = `${SECTION_X} ${SECTION_Y}`;

/**
 * THE HOME IN ACTS (the rhythm pass, 2026-12-04, Josh: "The site feels too
 * boring and uniform. brainstorm ways to make scrolling it not as boring and
 * repetitiv", then "build"). Every section sat the same 192px from the next,
 * so the page beat one even rhythm from top to bottom. The home now groups
 * its sections into three acts (the problem, the audit, buying): the
 * sections of one act sit closer, and a long pause marks the start of the
 * next. Inside an act two sections are 96px apart on a phone and 128px
 * from 1280px; between acts, 192px and 288px. Only the home uses these.
 */
export const SECTION_IN_TOP = "pt-12 md:pt-14 xl:pt-16";
export const SECTION_IN_BOTTOM = "pb-12 md:pb-14 xl:pb-16";
export const ACT_TOP = "pt-24 md:pt-28 xl:pt-36";
export const ACT_BOTTOM = "pb-24 md:pb-28 xl:pb-36";

/**
 * The eyebrow sits 16px over its heading, so the label and the heading read
 * as one unit and the room goes around the group instead of inside it.
 */
export const EYEBROW_GAP = "mt-4";

/**
 * A text-only head (a heading and its copy), stacked: the heading, then its
 * copy under it, both on the column's left edge, as Attio and Profound set
 * every section head. It split across the page from 1600px while the column
 * grew; one fixed column has no room to fill.
 */
export const HEAD_SPLIT = "grid gap-y-5";

/**
 * The type scale (the Attio and Profound pass, 2026-12-03). Fixed from
 * 1280px; below it each size steps down with the screen. The hero's headline
 * is its own (app/page.tsx). Attio sets its section heads at 40px and its
 * card heads at 24px, Profound its heads at 48px and its copy at 16 to 18px.
 */
export const TYPE = {
  /** A page's headline (h1) on an inner page. */
  h1: "display text-[clamp(34px,4.1vw,52px)] leading-[1.06]",
  /** A section head (h2). */
  h2: "display text-[clamp(28px,3.2vw,40px)] leading-[1.1]",
  /** A card or row head (h3). */
  h3: "text-[clamp(18px,1.5vw,20px)] font-semibold leading-snug tracking-[-0.015em]",
  /** The copy under a head. */
  lede: "text-[clamp(16px,1.3vw,17px)] leading-[1.6] text-pretty",
  /** Body copy in a card. */
  body: "text-[15px] leading-[1.6]",
} as const;
