import Link from "next/link";
import { TYPE } from "@/lib/layout";

/**
 * One of the home's two artifacts (the Attio and Profound pass, 2026-12-03):
 * a page of the report in a well, the deep night inside a hairline, with its
 * caption under it and the way to more. The reference sets a captioned
 * photograph here; we have none, so the slot shows the work. Until then the
 * well was a sky panel with a generated dusk sky behind the artifact.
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
    <article className="flex h-full min-w-0 flex-col">
      <div className="well flex min-h-[clamp(320px,30vw,400px)] items-center justify-center rounded-[12px] p-[clamp(16px,2.4vw,32px)]">
        {art}
      </div>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        <div className="min-w-0 max-w-[52ch]">
          <h3 className={`${TYPE.h3} text-ink`}>{title}</h3>
          <p className="mt-1.5 text-[15px] leading-[1.6] text-ink-soft">{body}</p>
        </div>
        <Link href={link.href} className="btn btn-outline shrink-0 px-3.5 py-[7px] text-[13.5px]">
          {link.label}
        </Link>
      </div>
    </article>
  );
}
