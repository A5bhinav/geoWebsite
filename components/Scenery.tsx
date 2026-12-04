import { preload } from "react-dom";
import { sceneUrl, type SceneName } from "@/lib/scenery";

/**
 * A generated sky (lib/scenery.ts) laid behind a panel or a band: the
 * home's fold (`dawn`), the showcase cards and the /how-it-works console
 * (`dusk`), the close (`night`).
 *
 * Decorative: aria-hidden, no pointer events, no words. The picture is a CSS
 * background on a plain <div>, so it never enters the accessibility tree or
 * the text a crawler reads, and nothing on the page waits for it: the panel
 * underneath (`.sky-panel`) carries the same gradient as its own background.
 *
 * `priority` preloads the file, for the one sky that is above the fold.
 */
export default function Scenery({
  scene,
  position = "center",
  priority = false,
  className = "",
}: {
  scene: SceneName;
  position?: string;
  priority?: boolean;
  className?: string;
}) {
  const url = sceneUrl(scene);
  if (priority) preload(url, { as: "image", fetchPriority: "high" });

  return (
    <div
      aria-hidden="true"
      className={`scenery pointer-events-none absolute inset-0 -z-10 bg-cover bg-no-repeat ${className}`}
      style={{ backgroundImage: `url(${url})`, backgroundPosition: position }}
    />
  );
}
