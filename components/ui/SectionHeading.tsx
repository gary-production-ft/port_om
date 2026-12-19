import { SplitText } from "./SplitText";

interface SectionHeadingProps {
  index: string;
  label: string;
  headline: string;
  subcopy?: string;
  headingId?: string;
}

export function SectionHeading({
  index,
  label,
  headline,
  subcopy,
  headingId,
}: SectionHeadingProps) {
  return (
    <div
      className="mb-12 grid gap-4 md:grid-cols-12 md:items-end"
      data-animate="section-header"
    >
      <div className="md:col-span-3">
        <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
          <span className="text-[var(--accent)]">{index}</span> / {label}
        </p>
      </div>
      <div className="md:col-span-9">
        <h2
          id={headingId}
          className="font-display font-bold tracking-[-0.03em] text-[var(--fg)]"
          style={{ fontSize: "var(--text-h2)", lineHeight: 1.05 }}
        >
          <SplitText text={headline} />
        </h2>
        {subcopy ? (
          <p className="mt-4 max-w-2xl text-base text-[var(--fg-muted)] sm:text-lg">
            {subcopy}
          </p>
        ) : null}
      </div>
    </div>
  );
}
