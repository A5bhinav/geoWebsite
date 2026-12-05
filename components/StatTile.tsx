import type { Stat } from "@/lib/stats";

/**
 * A cited statistic, on the page itself: the figure large on top, the
 * sentence under it, the named source at the foot. No card since 2026-12-04
 * (Josh: "remove the segmenting / carding of the graphics. and have them fit
 * more seamlessly onto the page"): the room between stats groups them. It
 * was a card on the night from 2026-12-03, the reference's grey stat card
 * before, and for one night a cell in a grid of shared lines. Every number
 * on this site has to be checkable, so the source is linked wherever
 * lib/stats.ts has a URL.
 *
 * A PICTURE OF THE FIGURE (2026-12-04, when Josh found the home "too bland
 * and unprofessional" and chose product demos): where lib/stats.ts gives a
 * stat a `chart`, the tile draws it in plume marks, the five-run marker's
 * shape. 45% is 45 of 100 marks lit; "3× fewer" is a row of nine over a row
 * of three. The picture is drawn from the stat's own numbers and says
 * nothing the sentence does not, so it is aria-hidden. The marks fill in
 * turn once the tile is in view (`data-fill`, as the run marks do). A
 * projection gets no picture: nothing measured to draw. `wide` sets the
 * picture beside the words, for the tile that leads its row.
 *
 * The figure comes first in the markup, so a crawler and a screen reader
 * get "45% of U.S. consumers ..." in reading order.
 */

const PLUME = "60% 60% 60% 0";

function Marks({
  count,
  lit,
  tone,
  size,
  gap,
  across,
  stagger,
}: {
  count: number;
  lit: number;
  tone: string;
  size: number;
  gap: number;
  across: number;
  stagger: number;
}) {
  return (
    <span
      className="run-anim grid w-max"
      style={{ gridTemplateColumns: `repeat(${across}, ${size}px)`, gap }}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`block ${i < lit ? `${tone} run-on` : "bg-track"}`}
          style={{
            width: size,
            height: size,
            borderRadius: PLUME,
            ...(i < lit ? { transitionDelay: `${240 + i * stagger}ms` } : {}),
          }}
        />
      ))}
    </span>
  );
}

function Chart({ chart, wide }: { chart: NonNullable<Stat["chart"]>; wide: boolean }) {
  if (chart.kind === "share") {
    return (
      <Marks
        count={100}
        lit={chart.percent}
        tone="bg-cobalt"
        size={wide ? 15 : 10}
        gap={wide ? 6 : 5}
        across={10}
        stagger={14}
      />
    );
  }
  const fewer = 3;
  const more = chart.times * fewer;
  return (
    <span className="grid w-max grid-cols-[auto_auto] items-center gap-x-5 gap-y-3 text-[12.5px] text-ink-faint">
      <span>Search results</span>
      <Marks count={more} lit={more} tone="bg-slate" size={12} gap={5} across={more} stagger={40} />
      <span>AI answers</span>
      <Marks count={more} lit={fewer} tone="bg-cobalt" size={12} gap={5} across={more} stagger={120} />
    </span>
  );
}

export default function StatTile({
  stat,
  wide = false,
  strip = false,
}: {
  stat: Stat;
  wide?: boolean;
  /** One row from 1024px: the figure, its sentence and the source side by
      side, for a stat with no picture under a row of tiles that have one. */
  strip?: boolean;
}) {
  if (strip) {
    return (
      <figure className="flex h-full flex-col lg:flex-row lg:items-baseline lg:gap-10">
        <p className="shrink-0 text-[clamp(38px,3.75vw,48px)] font-normal leading-none tracking-[-0.04em] text-ink">
          {stat.value}
        </p>
        <blockquote className="mt-5 max-w-[48ch] text-[15px] leading-[1.6] text-ink-soft lg:mt-0">
          {stat.text}
        </blockquote>
        <figcaption className="mt-6 text-[13px] text-ink-faint lg:ml-auto lg:mt-0 lg:shrink-0">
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
  return (
    <figure
      data-fill={stat.chart ? "" : undefined}
      className={`flex h-full flex-col ${
        /* The picture sits right beside its own words, so with no card
           round it the gap to the next stat stays the widest in the row. */
        wide ? "lg:grid lg:grid-cols-[auto_auto] lg:grid-rows-[auto_auto_1fr] lg:justify-start lg:gap-x-12" : ""
      }`}
    >
      <p
        className={`font-normal leading-none tracking-[-0.04em] text-ink lg:col-start-1 ${
          wide ? "text-[clamp(44px,4.6vw,60px)]" : "text-[clamp(38px,3.75vw,48px)]"
        }`}
      >
        {stat.value}
      </p>
      <blockquote className="mt-5 max-w-[34ch] text-[15px] leading-[1.6] text-ink-soft lg:col-start-1">
        {stat.text}
      </blockquote>
      {stat.chart && (
        <div
          aria-hidden="true"
          className={wide ? "mt-8 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center" : "mt-7"}
        >
          <Chart chart={stat.chart} wide={wide} />
        </div>
      )}
      <figcaption className={`mt-auto pt-6 text-[13px] text-ink-faint ${wide ? "lg:col-start-1 lg:self-end" : ""}`}>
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
