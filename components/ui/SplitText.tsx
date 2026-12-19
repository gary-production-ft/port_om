interface SplitTextProps {
  text: string;
  className?: string;
}

/**
 * Wraps words in stable inline-block spans so Phase 2 GSAP can animate
 * per-word reveals without DOM restructuring or layout shift.
 */
export function SplitText({ text, className }: SplitTextProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span className={className} data-split-root="">
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="split-word" data-split="word">
            {word}
          </span>
          {idx < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
