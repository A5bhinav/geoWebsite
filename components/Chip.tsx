/**
 * The label chip: a small capsule in the plume's shape, sentence case, in the
 * body face (the sky rework, 2026-11-30; it was mono, tracked and uppercase,
 * one of the template tells the 2026-11-30 audit counted).
 *
 * Three tones:
 *
 *   solid   (default) ink fill, white text.
 *   outline white fill, a hairline, soft ink text.
 *   sky     Sky fill, ink text.
 */
export default function Chip({
  children,
  tone = "solid",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "solid" | "outline" | "sky";
  className?: string;
}) {
  const tones = {
    solid: "bg-ink text-paper",
    outline: "border border-line-dark bg-paper-dim text-ink-soft",
    sky: "bg-sky text-navy",
  } as const;

  return (
    <span
      className={`heel inline-block px-3.5 py-1.5 text-[13px] font-semibold tracking-[-0.005em] ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
