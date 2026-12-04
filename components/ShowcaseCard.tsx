import Link from "next/link";
import Scenery from "./Scenery";

/**
 * The reference's captioned card (the sky rework, 2026-11-30): a tall art
 * well on top, a title, one line and a link underneath. Where the reference
 * sets a photograph in the well, ours sets a page of the report on a sky, so
 * the card is a claim with its artifact (CLAUDE.md, "Claim + artifact").
 * Replaces Showcase, the Giga rework's bordered copy-beside-scene card.
 */
export default function ShowcaseCard({
  title,
  body,
  link,
  art,
}: {
  title: string;
  body: string;
  link: { href: string; label: string };
  art: React.ReactNode;
}) {
  return (
    <article className="flex min-w-0 flex-col">
      <div className="sky-panel flex min-h-[clamp(380px,33vw,560px)] items-center justify-center rounded-[clamp(20px,1.8vw,30px)] p-[clamp(20px,3vw,56px)]">
        <Scenery scene="dusk" />
        {art}
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-x-8 gap-y-4 px-1">
        <div className="min-w-0 max-w-[52ch]">
          <h3 className="text-[clamp(18px,1.3vw,22px)] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
          <p className="mt-1.5 text-[clamp(15px,1.04vw,17px)] leading-[1.6] text-ink-soft">{body}</p>
        </div>
        <Link href={link.href} className="btn btn-outline shrink-0 px-4 py-2.5 text-[14px]">
          {link.label}
        </Link>
      </div>
    </article>
  );
}
