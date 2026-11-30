/**
 * The check mark beside a term or an inclusion. Decorative: the words beside
 * it carry the meaning, so it is aria-hidden. Colour comes from the parent
 * (`text-cobalt` on light, `text-sky` on dark), and on the grey ground cobalt
 * is legal here because it is a mark, not text (CLAUDE.md, "Tokens").
 */
export default function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M3.5 8.5l3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
