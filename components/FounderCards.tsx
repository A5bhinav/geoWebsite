import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { FOUNDERS } from "@/lib/site";

/**
 * The two founders as the reference's pair of captioned cards (the sky
 * rework, 2026-11-30), on /about.
 *
 * UNNAMED since 2026-11-30 (Josh: "remove names Josh and Abhi from the site").
 * Each card leads with what that founder does, then "Co-founder", then their
 * own reason for building this (FOUNDERS[].bio in lib/site.ts), which is the
 * most human thing the site has.
 *
 * REAL PHOTOS ONLY. The reference runs a photograph on each card; we have none
 * yet, and a generated or stock face would be exactly the stand-in the
 * 2026-11-30 audit warned about. So a photo appears the day its file exists:
 * drop `public/team/platform.jpg` or `public/team/clients.jpg` (4:3, at least
 * 1200px wide) and rebuild. Checked at build time, so nothing on the page
 * waits on it.
 */

function photoFor(key: string): string | null {
  const file = `team/${key}.jpg`;
  return existsSync(path.join(process.cwd(), "public", file)) ? `/${file}` : null;
}

export default function FounderCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 wide:gap-6">
      {FOUNDERS.map((f) => {
        const photo = photoFor(f.key);
        return (
          <article key={f.key} className="flex min-w-0 flex-col">
            {photo && (
              <Image
                src={photo}
                alt={`The co-founder who ${f.focus.toLowerCase()}`}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full rounded-[clamp(20px,1.8vw,30px)] object-cover"
              />
            )}
            <div
              className={
                photo
                  ? "mt-5 px-1"
                  : "flex h-full flex-col rounded-[clamp(20px,1.8vw,30px)] bg-paper-dim p-[clamp(24px,2.6vw,44px)]"
              }
            >
              <h3 className="text-[clamp(22px,1.8vw,32px)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                {f.focus}
              </h3>
              <p className="mt-1.5 text-[clamp(14.5px,1vw,16.5px)] text-ink-faint">Co-founder</p>
              <p className="mt-5 max-w-[60ch] text-[clamp(15.5px,1.1vw,18.5px)] leading-[1.65] text-ink-soft">
                {f.bio}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
