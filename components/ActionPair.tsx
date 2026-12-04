import ActionLink from "./ActionLink";
import { AUDIT_CTA, AUDIT_HREF, CALL_CTA, CALL_HREF } from "@/lib/site";

/**
 * THE conversion pair, used everywhere the site asks for the sale (conversion
 * redesign, 2026-11-29): "Get your audit" as the filled primary, "Book a call"
 * as the quiet alternative. Labels and destinations come from lib/site.ts, so
 * the day a checkout link or a booking page exists, every pair on the site
 * follows it from one constant.
 *
 * Since the sky rework (2026-11-30): the reference's dark button on light and
 * a grey one beside it, both in the plume's shape (`.btn`, three round
 * corners and a square heel). The reference hangs an arrow in a circle off
 * its button; ours carries no arrow (CLAUDE.md, "Design system"), so the
 * shape is the signature and the label says what happens.
 *
 * `tone`: light (on the night's ground), sky (over a sky panel), or dark (on
 * the deep night and the navy panels). Since the night theme (2026-12-03)
 * every primary is the soft white; the secondaries differ only in how they
 * sit on what is under them. The pair wraps on a phone with the primary
 * first and full width, so the thing to press is never the second.
 */
export default function ActionPair({
  tone = "light",
  size = "lg",
  align = "start",
  className = "",
}: {
  tone?: "light" | "sky" | "dark";
  size?: "lg" | "md";
  align?: "start" | "center";
  className?: string;
}) {
  /* Compact, as Attio's and Profound's are (36 to 40px tall at 14 to 15px;
     the Attio and Profound pass, 2026-12-03). They were 52px at 16px. */
  const sizing =
    size === "lg"
      ? "px-5 py-[10px] text-[15px]"
      : "px-4 py-[8px] text-[14.5px]";
  const primary = tone === "dark" ? "btn-white" : "btn-ink";
  const secondary = tone === "dark" ? "btn-ghost" : tone === "sky" ? "btn-outline" : "btn-soft";

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        align === "center" ? "justify-center" : ""
      } ${className}`}
    >
      <ActionLink href={AUDIT_HREF} className={`btn ${primary} ${sizing} w-full sm:w-auto`}>
        {AUDIT_CTA}
      </ActionLink>
      <ActionLink href={CALL_HREF} className={`btn ${secondary} ${sizing} w-full sm:w-auto`}>
        {CALL_CTA}
      </ActionLink>
    </div>
  );
}
