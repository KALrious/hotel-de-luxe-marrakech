import type { ElementType } from "react";

interface SplitTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Words light up on scroll instead of rising once. */
  scrub?: boolean;
}

/**
 * Renders text as masked words for the GSAP reveal.
 * Wrap words in *asterisks* to set them in the accent colour.
 * Assistive tech reads the unsplit sentence; split words are aria-hidden.
 * Without JavaScript every word is simply visible.
 */
export default function SplitText({ text, as: Tag = "h2", className, id, scrub }: SplitTextProps) {
  const plain = text.replace(/\*/g, "");
  const words: { w: string; accent: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((chunk) => {
    const accent = chunk.startsWith("*") && chunk.endsWith("*");
    chunk
      .replace(/\*/g, "")
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ w, accent }));
  });

  return (
    <Tag className={className} id={id} data-split="" {...(scrub ? { "data-scrub-words": "" } : {})}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((item, i) => (
          <span key={i}>
            <span className="split-w">
              <span className={`split-wi${item.accent ? " text-clay" : ""}`}>{item.w}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
