import AccordionClose from "./AccordionClose";
import JsonLd from "./JsonLd";
import { faq, type Faq } from "@/lib/schema";

/**
 * THE key GEO pattern (scaffold §3): one {question, answer}[] renders both the
 * visible question-form H2s + answer-first paragraphs AND the FAQPage JSON-LD,
 * so schema can never drift from visible text (the Cat 5 drift check).
 *
 * `detail` holds elaboration beyond the standalone answer — visible but
 * deliberately NOT in the schema, which carries only the quotable answer.
 */
export default function FaqSection({
  faqs,
  detail = {},
  withSchema = true,
  compact = false,
  columns = 1,
  accordion = false,
}: {
  faqs: readonly Faq[];
  detail?: Record<string, React.ReactNode>;
  withSchema?: boolean;
  /**
   * Each question as a native <details> disclosure (the home page, 2026-11-29,
   * after Claude's and Acctual's FAQs). No JavaScript: the browser opens and
   * closes them, and every answer is in the raw HTML whether open or not, so
   * a crawler and the FAQPage JSON-LD read the same words. The first one
   * starts open so the pattern is visible. Questions are h3s here, under the
   * section's own h2. Each answer unrolls as it opens and rolls up as it
   * closes (Josh, 2026-11-30), in CSS on `::details-content`, so the browser
   * still does the opening. The behavior-only AccordionClose island holds a
   * close until the answer has rolled up, which WebKit needs.
   */
  accordion?: boolean;
  /**
   * Smaller type for a half-width column. Same markup and same schema: only
   * the scale drops, because a large question set in a narrow column reads as
   * a stack of headlines rather than a list of questions.
   */
  compact?: boolean;
  /**
   * Lay the questions out as a grid from lg up, so a set fills the width of
   * the page instead of running down its left side (2026-09-14). Each answer
   * keeps its own reading measure inside its column.
   */
  columns?: 1 | 2 | 3;
}) {
  if (accordion) {
    return (
      <section>
        {withSchema && <JsonLd data={faq(faqs)} />}
        <div className="border-t border-line-dark">
          {faqs.map((f, i) => (
            <details
              key={f.question}
              open={i === 0 ? true : undefined}
              className="faq-item border-b border-line-dark"
            >
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 wide:py-7">
                <h3 className="text-[clamp(17px,1.2vw,22px)] font-medium leading-[1.35] tracking-[-0.01em] text-ink text-pretty">
                  {f.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="faq-icon mt-[0.15em] flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-dark text-ink"
                >
                  <svg viewBox="0 0 12 12" width="12" height="12" fill="none">
                    <path
                      d="M6 1.5v9M1.5 6h9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              {/* The clip the answer unrolls through (globals.css, "The FAQ
                  accordion"). The padding lives on the <p> inside it, so a
                  closed item keeps none of it. */}
              <div className="faq-body">
                <p className="max-w-[66ch] pb-7 pr-12 text-[clamp(16px,1.111vw,19.5px)] leading-[1.7] text-ink-soft">
                  {f.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
        <AccordionClose />
      </section>
    );
  }

  const grid =
    columns === 3
      ? "grid gap-x-16 lg:grid-cols-3"
      : columns === 2
        ? "grid gap-x-16 lg:grid-cols-2"
        : "";
  const item =
    columns > 1
      ? "border-t border-line-dark py-8"
      : "border-t border-line-dark py-8 first:border-t-0 first:pt-0 last:pb-0";

  return (
    <section>
      {withSchema && <JsonLd data={faq(faqs)} />}
      <div className={compact ? "border-t border-line-dark" : grid}>
        {faqs.map((f) => (
          <div
            key={f.question}
            className={compact ? "border-b border-line-dark py-6" : item}
          >
            <h2
              className={
                compact
                  ? "display text-[19px] leading-[1.3] text-ink text-pretty"
                  : "display max-w-[30ch] text-[clamp(24px,1.667vw,32px)] leading-[1.25] text-ink text-pretty"
              }
            >
              {f.question}
            </h2>
            <p
              className={
                compact
                  ? "mt-2.5 text-[14.5px] leading-[1.7] text-ink-soft text-pretty"
                  : "mt-3 max-w-[64ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft"
              }
            >
              {f.answer}
            </p>
            {detail[f.question] && (
              <div className="mt-3 max-w-[64ch] text-[clamp(16px,1.111vw,20px)] leading-[1.7] text-ink-soft">
                {detail[f.question]}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
