import type { Stat } from "@/lib/stats";

/**
 * A cited statistic, as a card on the night: the figure large on top, the
 * sentence under it, the named source at the foot (2026-12-03; the
 * reference's grey stat card before, then for one night a cell in a grid of
 * shared lines). Every number on this site has to be checkable, so the source
 * is linked wherever lib/stats.ts has a URL.
 *
 * The figure comes first in the markup, so a crawler and a screen reader
 * get "45% of U.S. consumers ..." in reading order.
 */
export default function StatTile({ stat }: { stat: Stat }) {
  return (
    <figure className="flex h-full min-h-[240px] flex-col rounded-[16px] border border-line bg-paper-dim p-6 md:p-7">
      <p className="text-[clamp(38px,3.75vw,48px)] font-normal leading-none tracking-[-0.04em] text-ink">
        {stat.value}
      </p>
      <blockquote className="mt-5 max-w-[34ch] text-[15px] leading-[1.6] text-ink-soft">
        {stat.text}
      </blockquote>
      <figcaption className="mt-auto pt-6 text-[13px] text-ink-faint">
        {stat.url ? (
          <a
            href={stat.url}
            rel="noopener noreferrer"
            className="border-b border-ink-faint/40 transition-colors hover:border-ink hover:text-ink"
          >
            {stat.source}
          </a>
        ) : (
          stat.source
        )}
      </figcaption>
    </figure>
  );
}
