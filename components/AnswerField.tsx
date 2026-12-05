import { FIELD } from "@/lib/home";
import { GUTTER } from "@/lib/layout";
import { SAMPLE_BY_TYPE, SAMPLE_CLIENT, SAMPLE_CYCLE, SAMPLE_LABEL } from "@/lib/sample";

/**
 * EVERY ANSWER IN THE SAMPLE AUDIT (the rhythm pass, 2026-12-04, Josh: "The
 * site feels too boring and uniform", then "build"). The run panel above it
 * shows one question's twenty-five answers; this shows the whole
 * illustrative cycle, 2,500 answers, each one a mark, lit where it named the
 * client, in five blocks by what the customer asked (SAMPLE_BY_TYPE). The
 * block for questions that name the business is nearly all lit, and the one
 * for customers describing a problem nearly dark: the finding a buyer most
 * needs, drawn at the scale the audit reads it.
 *
 * It is the page's one graphic wider than the column. The field takes the
 * window's width less a margin, up to 1430px, while its heading and its
 * closing line keep the column's left edge.
 *
 * 2,500 marks are never 2,500 elements, which would ship every one twice
 * (the HTML and the RSC payload). Each block is one box masked with the
 * plume mark repeated, and two gradients paint it: the track colour over
 * every answer, cobalt over the ones that named the client (globals.css,
 * "The 2,500 answers"). Each block's layout is worked out here, at build,
 * for each of the field's three layouts, and handed to the CSS as custom
 * properties. The marks repeat the counts printed beside them, so they are
 * aria-hidden, and every count is text in the HTML.
 *
 * The marks fill from the bottom row up, left to right: `f` full rows and
 * `r` marks in the row above them, and the lit marks the same way, `lf` and
 * `lr`. So a block reads as a bar whose height is the rate.
 */

/** From 880px of field: side by side, every block 25 marks tall. */
const ROWS_WIDE = 25;
/** Under 600px: stacked, 50 marks a row. */
const ACROSS_NARROW = 50;
/** 600 to 879px: stacked, 75 marks a row. */
const ACROSS_MEDIUM = 75;

function layout(total: number, lit: number, across: number) {
  return {
    c: across,
    f: Math.floor(total / across),
    r: total % across,
    lf: Math.floor(lit / across),
    lr: lit % across,
  };
}

const BLOCKS = SAMPLE_BY_TYPE.map((t, i) => {
  if (t.answers % ROWS_WIDE !== 0) {
    throw new Error(
      `AnswerField: the ${t.type} questions have ${t.answers} answers, which do not fill whole columns ${ROWS_WIDE} marks tall`,
    );
  }
  const layouts = {
    n: layout(t.answers, t.named, ACROSS_NARROW),
    m: layout(t.answers, t.named, ACROSS_MEDIUM),
    w: layout(t.answers, t.named, t.answers / ROWS_WIDE),
  };
  const vars: Record<string, number> = { "--i": i };
  for (const [key, values] of Object.entries(layouts)) {
    for (const [name, value] of Object.entries(values)) vars[`--${key}${name}`] = value;
  }
  return { type: t.type, answers: t.answers, named: t.named, label: FIELD.labels[t.type], vars };
});

/* The five blocks are the whole cycle, nothing left out or counted twice.
   Fails the build. */
const total = (key: "answers" | "named") => BLOCKS.reduce((sum, b) => sum + b[key], 0);
if (total("answers") !== SAMPLE_CYCLE.answers || total("named") !== SAMPLE_CYCLE.named) {
  throw new Error("AnswerField: SAMPLE_BY_TYPE does not add up to SAMPLE_CYCLE (lib/sample.ts)");
}

export default function AnswerField() {
  return (
    <figure>
      <div className="afield">
        <ul className="afield-grid">
          {BLOCKS.map((block) => (
            <li
              key={block.type}
              data-fill
              className="afield-block"
              style={block.vars as React.CSSProperties}
            >
              <p className="afield-label">
                <span className="text-[13.5px] font-semibold leading-[1.35] text-ink">{block.label}</span>
                <span className="whitespace-nowrap font-mono text-[12.5px] tabular-nums text-ink-soft">
                  {`${block.named} of ${block.answers}`}
                  <span className="sr-only">{` answers named ${SAMPLE_CLIENT}`}</span>
                </span>
              </p>
              <div aria-hidden="true" className="afield-marks">
                <div className="afield-dim" />
                <div className="afield-lit" />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className={`${GUTTER} mt-10 md:mt-12`}>
        <p className="max-w-[62ch] text-[16px] leading-[1.6] text-ink text-pretty">{FIELD.closing}</p>
        <p className="mt-2 text-[13px] text-ink-faint">{SAMPLE_LABEL}</p>
      </figcaption>
    </figure>
  );
}
