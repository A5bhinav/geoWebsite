import type { Stat } from "@/lib/stats";

/**
 * A cited statistic, as the reference's stat card (the sky rework,
 * 2026-11-30; a card on the night since 2026-12-03): the sentence and its
 * named source at the top, the figure large
 * at the foot. Every number on this site has to be checkable, so the source
 * is linked wherever lib/stats.ts has a URL.
 *
 * The figure comes first in the markup and is moved to the foot with flex
 * order, so a crawler and a screen reader get "45% of U.S. consumers ..." in
 * the order a person would say it.
 */
export default function StatTile({ stat }: { stat: Stat }) {
  return (
    <figure className="flex h-full min-h-[clamp(250px,21vw,380px)] flex-col rounded-[22px] border border-line bg-paper-dim p-[clamp(22px,2vw,36px)] shadow-[var(--shadow-card)]">
      <p className="order-3 mt-auto pt-10 text-[clamp(48px,4.6vw,100px)] font-normal leading-none tracking-[-0.05em] text-ink">
        {stat.value}
      </p>
      <blockquote className="order-1 max-w-[32ch] text-[clamp(15px,1.04vw,18px)] leading-[1.55] text-ink-soft">
        {stat.text}
      </blockquote>
      <figcaption className="order-2 mt-3 text-[13.5px] text-ink-faint">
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
