/**
 * The five-run marker (the sky rework, 2026-11-30): the product's unit of
 * measurement drawn as five marks, one per run, filled where the business was
 * named. "Named in 2 of 5 runs" is the only claim the site makes about a
 * single question on a single engine (K=5 on every measurement), so this is
 * the one graphic device only Sable could have, and it is data, not
 * decoration.
 *
 * Each mark is a plume: three round corners and a square heel, the mark's own
 * teardrop (brand sheet §01) at the size of a dot.
 *
 * Accessible as one image with its sentence as the label. `label={false}`
 * makes it decorative, for where the words beside it already say it (the
 * hero's proof line).
 *
 * `slate` is the stepped-down side of a comparison (CLAUDE.md, "Absence has
 * two directions"): the competitor beside the client's cobalt, on the home's
 * run panel. `size` and `gap` take a CSS length for a mark that scales with
 * the screen there; a number is pixels.
 *
 * `animate` (2026-12-03): inside a `data-fill` panel, the filled marks wait
 * in the empty colour and fill in turn once BarFill marks the panel in view,
 * each `delay` + 90ms after the last (globals.css, "Arrival"). Without the
 * script, or with reduced motion, they are simply filled.
 */
export default function RunStrip({
  named,
  runs = 5,
  tone = "light",
  size = 8,
  gap = 3,
  animate = false,
  delay = 0,
  label,
  className = "",
}: {
  named: number;
  runs?: number;
  tone?: "light" | "dark" | "ink" | "slate";
  size?: number | string;
  gap?: number | string;
  /** Fill the marks in turn once the surrounding `data-fill` panel is in view. */
  animate?: boolean;
  /** With `animate`: ms before this strip's first mark fills. */
  delay?: number;
  /** The accessible sentence; false when the text beside it says it. */
  label?: string | false;
  className?: string;
}) {
  const on =
    tone === "dark" ? "bg-sky" : tone === "ink" ? "bg-ink" : tone === "slate" ? "bg-slate" : "bg-cobalt";
  const off = tone === "dark" ? "bg-white/[0.16]" : "bg-track";
  const a11y =
    label === false
      ? { "aria-hidden": true as const }
      : { role: "img", "aria-label": label ?? `Named in ${named} of ${runs} runs` };

  return (
    <span {...a11y} className={`inline-flex items-end ${animate ? "run-anim" : ""} ${className}`} style={{ gap }}>
      {Array.from({ length: runs }, (_, i) => (
        <span
          key={i}
          className={`block ${i < named ? `${on} ${animate ? "run-on" : ""}` : off}`}
          style={{
            width: size,
            height: size,
            borderRadius: "60% 60% 60% 0",
            ...(animate && i < named ? { transitionDelay: `${delay + i * 90}ms` } : {}),
          }}
        />
      ))}
    </span>
  );
}
