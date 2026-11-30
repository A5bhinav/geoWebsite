/**
 * The small label above a head, after the reference's hero pill (the sky
 * rework, 2026-11-30): a grey capsule in the plume's shape, the words in
 * sentence case, in the body face.
 *
 * It used to be a mono, all-caps, tracked label behind a coloured dot over
 * every heading, which the 2026-11-30 audit named as the commonest tell of a
 * generated page. So two rules now: it is never mono and never capitals, and
 * it goes only where it carries something the heading under it does not (the
 * page's name above an inner page's headline, the terms above the home's).
 * Never as a restatement: no "Pricing" over "One price".
 */
export default function Eyebrow({
  children,
  onDark = false,
  className = "",
}: {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`heel inline-flex items-center px-3.5 py-1.5 text-[13px] font-semibold leading-none tracking-[-0.005em] wide:text-[14px] ${
        onDark ? "bg-white/10 text-white/90" : "bg-paper-dim text-ink-soft"
      } ${className}`}
    >
      {children}
    </p>
  );
}
