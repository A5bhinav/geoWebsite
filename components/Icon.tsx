/**
 * The small line icons over the feature columns and the showcase titles (the
 * Giga rework, 2026-11-29). Drawn here rather than pulled from an icon
 * library: there are ten of them, and a dependency for ten paths is the
 * heavy-dependency smell CLAUDE.md warns about.
 *
 * Icons take their colour from the text beside them (currentColor), and are
 * always decorative: the title next to one carries the meaning.
 */

const PATHS = {
  /** A rate per engine: three bars on a baseline. */
  rate: "M3.5 16.5h13M6 14V9.5M10 14V5.5M14 14v-3",
  /** Who gets named instead: two people, one behind the other. */
  rivals:
    "M7.5 9.5a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM2.75 16c.5-2.7 2.4-4.2 4.75-4.2s4.25 1.5 4.75 4.2M13 9.3a2.4 2.4 0 1 0-.9-4.6M14.3 11.9c1.5.5 2.6 1.8 2.95 4.1",
  /** Word for word: a pair of quotation marks. */
  quote:
    "M4 10.5h3.25V14H4v-3.5Zm0 0C4 7.8 5 6.4 7 6M11.75 10.5H15V14h-3.25v-3.5Zm0 0c0-2.7 1-4.1 3-4.5",
  /** The sources behind the answers: a link. */
  source:
    "M8.5 11.5a3 3 0 0 0 4.24 0l2.5-2.5a3 3 0 0 0-4.24-4.24l-.75.75M11.5 8.5a3 3 0 0 0-4.24 0l-2.5 2.5a3 3 0 0 0 4.24 4.24l.75-.75",
  /** What AI gets wrong: a flag. */
  flag: "M5 17V3.5M5 4h9.5l-2 3.25 2 3.25H5",
  /** Whether crawlers can read the site: a bot. */
  crawler:
    "M5 7.5h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 15 15.5H5A1.5 1.5 0 0 1 3.5 14V9A1.5 1.5 0 0 1 5 7.5ZM10 7.5V4.5M8 11h.01M12 11h.01",
  report: "M5.5 2.75h6l3.25 3.25v11.25h-9.25V2.75ZM11.25 2.75V6.25h3.5M8 10h4.5M8 13h4.5",
  list: "M3.5 5.5l1.25 1.25L7 4.5M3.5 10.5l1.25 1.25L7 9.5M3.5 15.5l1.25 1.25L7 14.5M9.5 5.75h7M9.5 10.75h7M9.5 15.75h7",
  call: "M6.75 3.5h-2a1 1 0 0 0-1 1.1c.55 6.3 5.35 11.1 11.65 11.65a1 1 0 0 0 1.1-1v-2l-3-1.5-1.5 1.5a9 9 0 0 1-4.25-4.25L9.25 7.5Z",
  people:
    "M10 9.25a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4.25 17c.55-3.3 2.9-5.1 5.75-5.1s5.2 1.8 5.75 5.1",
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
