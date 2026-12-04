/**
 * THE SKIES: the generated backgrounds of the sky panels (the sky rework,
 * 2026-11-30), where the reference Josh supplied sets its product screenshot
 * on a pale blue sky with one cumulus cloud.
 *
 * Until that day this file drew four landscapes (dusk, lake, canyon, morning)
 * for the Giga rework; they left with it, because a picture of a place that
 * is not ours was one of the generated stand-ins the 2026-11-30 audit named
 * (one was captioned "Berkeley, CA" and was not Berkeley). A sky depicts
 * nothing and claims nothing: it is the colour the brand is named for in its
 * mark (Sky) and a place for the product to sit. The ridge generator is in
 * git at the commit before the sky rework if a landscape ever returns.
 *
 * Each sky is a vertical gradient, a few faint stratus streaks, and one
 * cumulus built from overlapping puffs over a flat base, lit from above. A
 * seeded generator draws it, so every build draws the same picture and a sky
 * is reviewed like any other asset, in the screenshots.
 *
 * Served as static .svg files by app/scenery/[name]/route.ts, never inlined:
 * an inline SVG would also be serialised into the page's RSC payload, so every
 * path would ship twice. As a file it ships once and caches across pages.
 *
 * Decorative only. A sky carries no words and no data, and nothing on the page
 * depends on it loading: every panel has the same gradient as its CSS
 * background colour underneath.
 */

type Stop = readonly [offset: number, color: string];

type Scene = {
  seed: number;
  sky: readonly Stop[];
  /** Faint horizontal streaks, high and thin. */
  streaks?: { count: number; opacity: number; top: number; bottom: number };
  /** The one cloud: centre x and base y as fractions of the canvas. */
  cumulus?: { x: number; y: number; w: number; h: number; puffs: number };
};

const W = 1600;
const H = 1000;

/* ---- The skies ----------------------------------------------------------
   Kept light enough that ink text sits on them at contrast wherever copy
   lands (the close and the inner heroes): the darkest stop, at the top, is
   #9cc9ee, where ink measures 10:1. */

export const SCENES = {
  /** The hero panel: the cloud high and centred, so its crown shows above
      the report's front page and the page covers its base, as the reference
      layers its screenshot over its cloud. */
  sky: {
    seed: 11,
    sky: [
      [0, "#9cc9ee"],
      [0.45, "#bfdef6"],
      [0.8, "#dcedfa"],
      [1, "#e9f3fc"],
    ],
    streaks: { count: 9, opacity: 0.32, top: 0.06, bottom: 0.3 },
    cumulus: { x: 0.5, y: 0.36, w: 0.34, h: 0.17, puffs: 9 },
  },

  /** The close: the cloud large and central, behind the ask. */
  cloud: {
    seed: 11,
    sky: [
      [0, "#9cc9ee"],
      [0.45, "#bfdef6"],
      [0.8, "#dcedfa"],
      [1, "#e9f3fc"],
    ],
    streaks: { count: 9, opacity: 0.32, top: 0.1, bottom: 0.46 },
    cumulus: { x: 0.5, y: 0.6, w: 0.36, h: 0.2, puffs: 9 },
  },

  /** The showcase cards: paler, the cloud low and to one side. */
  haze: {
    seed: 23,
    sky: [
      [0, "#b3d6f3"],
      [0.6, "#d6eaf9"],
      [1, "#eef6fd"],
    ],
    streaks: { count: 11, opacity: 0.4, top: 0.08, bottom: 0.6 },
    cumulus: { x: 0.3, y: 0.92, w: 0.44, h: 0.17, puffs: 8 },
  },
} as const satisfies Record<string, Scene>;

export type SceneName = keyof typeof SCENES;
export const SCENE_NAMES = Object.keys(SCENES) as SceneName[];

/** The URL a scene is served at (app/scenery/[name]/route.ts). */
export const sceneUrl = (name: SceneName) => `/scenery/${name}.svg`;

/* ---- Drawing ------------------------------------------------------------ */

/** mulberry32: small, fast, and the same sequence for the same seed on every build. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * A cumulus: big puffs along a bell, so it rises in the middle, then smaller
 * puffs on its crown for texture, all clipped flat at the base the way a
 * fair-weather cloud sits on its condensation level. Lit from above: white at
 * the crown to a cool shade at the base, with a soft shadow under it.
 */
function cumulus(rand: () => number, c: NonNullable<Scene["cumulus"]>) {
  const cx = c.x * W;
  const base = c.y * H;
  const width = c.w * W;
  const height = c.h * H;
  const circles: string[] = [];

  for (let i = 0; i < c.puffs; i++) {
    const t = (i + 0.5) / c.puffs;
    const bell = Math.sin(Math.PI * t);
    const x = cx - width / 2 + t * width + (rand() - 0.5) * width * 0.04;
    const r = height * (0.3 + 0.62 * bell) * (0.85 + rand() * 0.3);
    const y = base - r * (0.5 + 0.3 * bell);
    circles.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`);
  }
  for (let j = 0; j < c.puffs + 3; j++) {
    const t = 0.16 + rand() * 0.68;
    const bell = Math.sin(Math.PI * t);
    const x = cx - width / 2 + t * width;
    const r = height * (0.16 + 0.26 * rand()) * (0.6 + 0.6 * bell);
    const y = base - height * (0.45 + 0.55 * bell) + r * 0.5;
    circles.push(`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"/>`);
  }

  const top = base - height * 1.25;
  return {
    defs:
      `<linearGradient id="lit" gradientUnits="userSpaceOnUse" x1="0" y1="${r1(top)}" x2="0" y2="${r1(base)}">` +
      `<stop offset="0" stop-color="#ffffff"/><stop offset="0.62" stop-color="#f7fbfe"/><stop offset="1" stop-color="#d7e8f6"/></linearGradient>` +
      `<clipPath id="base"><rect x="0" y="0" width="${W}" height="${r1(base)}"/></clipPath>` +
      `<filter id="puff" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="3.2"/></filter>` +
      `<filter id="under" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="22"/></filter>`,
    body:
      `<ellipse cx="${r1(cx)}" cy="${r1(base + height * 0.08)}" rx="${r1(width * 0.46)}" ry="${r1(height * 0.12)}" fill="#a9c7e3" fill-opacity="0.35" filter="url(#under)"/>` +
      `<g clip-path="url(#base)" filter="url(#puff)" fill="url(#lit)">${circles.join("")}</g>`,
  };
}

/** The SVG document for one scene. */
export function drawScene(name: SceneName): string {
  const scene: Scene = SCENES[name];
  const rand = rng(scene.seed);
  const defs: string[] = [];
  const body: string[] = [];

  const stops = scene.sky.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
  defs.push(`<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>`);
  body.push(`<rect width="${W}" height="${H}" fill="url(#sky)"/>`);

  if (scene.streaks) {
    const s = scene.streaks;
    defs.push(`<filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="18"/></filter>`);
    const puffs: string[] = [];
    for (let i = 0; i < s.count; i++) {
      const cx = rand() * W;
      const cy = (s.top + rand() * (s.bottom - s.top)) * H;
      const rx = 140 + rand() * 280;
      const ry = 8 + rand() * 22;
      const op = s.opacity * (0.5 + rand() * 0.8);
      puffs.push(`<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="#ffffff" fill-opacity="${op.toFixed(3)}"/>`);
    }
    body.push(`<g filter="url(#soft)">${puffs.join("")}</g>`);
  }

  if (scene.cumulus) {
    const cloud = cumulus(rand, scene.cumulus);
    defs.push(cloud.defs);
    body.push(cloud.body);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs.join("")}</defs>${body.join("")}</svg>`;
}
