/**
 * The page grid. One gutter, one vertical rhythm, used by every section on
 * every route.
 *
 * WHY THIS FILE EXISTS (2026-08-03). The home page had drifted to FIVE content
 * widths and six left edges, so the left margin jumped as you scrolled. Every
 * individual section was fine and the page still read as unstructured, because
 * the eye tracks the left edge and that edge never held still.
 *
 * THE SCALED COLUMN (2026-11-29, Josh, after withdaydream.com: "see how they
 * do spacing ... and then implement"). Daydream sets its content in a 1200px
 * column, 120px from each edge of a 1440 screen. Josh chose that column, scaled:
 * the gutter is Daydream's 40px up to 1280, opens to Daydream's 120px at 1440,
 * and past 1440 grows in step with the screen (8.333vw a side), so a 1728 or
 * 2560 screen gets the same composition larger, never a fixed box with empty
 * sides. That keeps the point of the 2026-09-14 rule ("make sure it fills the
 * entire width of the page when fullscreen"): the composition still scales
 * with the screen, and headings keep growing past 1440 with it. The function
 * lives once, as `--gutter` in globals.css.
 *
 * What still has a measure is reading copy, set in `ch`: a line stays legible
 * to roughly 75 characters however wide the screen is, so a paragraph is never
 * stretched to fill a row. Width is filled by the grid instead: from 1600px up
 * a text-only head splits into its heading on the left and its copy on the
 * right (`HEAD_SPLIT`), and lists become grids.
 *
 * Import these. Do not retype the classes at a call site.
 */

/**
 * Side padding: `--gutter` (globals.css). 20px on phones, 32px from sm,
 * Daydream's 40px from md, Daydream's 1200px column at 1440, then 8.333vw a
 * side.
 */
export const GUTTER = "px-[var(--gutter)]";

/** The content column: the whole width of the page, inside the gutter. */
export const SECTION_X = `w-full ${GUTTER}`;

/**
 * Daydream's vertical rhythm (2026-11-29): more room above a section's head
 * than below its last block, so each section reads as its own room. 64 / 56
 * on phones, 96 / 80 from md, 112 / 96 at 1440 (Daydream's home measures 96 to
 * 112 above and 80 below), then growing with the screen like the type does.
 * The two halves are exported for the sections that end somewhere else, such
 * as the home's close, which runs straight into the footer.
 */
export const SECTION_TOP = "pt-16 md:pt-24 xl:pt-[clamp(96px,7.78vw,200px)]";
export const SECTION_BOTTOM = "pb-14 md:pb-20 xl:pb-[clamp(80px,6.67vw,170px)]";
export const SECTION_Y = `${SECTION_TOP} ${SECTION_BOTTOM}`;

/** Both, which is what almost every call site wants. */
export const SECTION = `${SECTION_X} ${SECTION_Y}`;

/**
 * Daydream's head stack: the eyebrow sits 16px over its heading (Daydream
 * sets 14px), so the label and the heading read as one unit and the room
 * goes around the group instead of inside it.
 */
export const EYEBROW_GAP = "mt-4 wide:mt-5";

/**
 * A text-only head (a heading and its copy) that stacks below 1600px and
 * splits across the page from there up: heading left, copy right,
 * bottom-aligned. Children space themselves with this grid's gap rather than
 * margins, so the stacked and the split layouts share one markup.
 */
export const HEAD_SPLIT =
  "grid gap-y-5 wide:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] wide:items-end wide:gap-x-24";
