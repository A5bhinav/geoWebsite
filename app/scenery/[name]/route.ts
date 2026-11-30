import { drawScene, SCENE_NAMES, type SceneName } from "@/lib/scenery";

export const dynamic = "force-static";
export const dynamicParams = false;

/**
 * The generated landscapes (lib/scenery.ts), one static .svg file per scene,
 * written at build time like feed.xml and security.txt: /scenery/dusk.svg and
 * the rest. A file rather than inline markup, so the paths ship once, cache
 * across pages, and stay out of every page's RSC payload.
 *
 * The param carries the extension, so the exported file is named for what it
 * is and the CDN serves it as image/svg+xml.
 */
export function generateStaticParams() {
  return SCENE_NAMES.map((name) => ({ name: `${name}.svg` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const scene = name.replace(/\.svg$/, "") as SceneName;
  return new Response(drawScene(scene), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
