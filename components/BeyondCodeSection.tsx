import { siteContent } from "@/content/content";
import { SectionHeading } from "./ui/SectionHeading";

export function BeyondCodeSection() {
  const { beyondCode } = siteContent;

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      data-section="beyond"
      className="site-section"
    >
      <div className="site-container">
        <SectionHeading
          index={beyondCode.index}
          label={beyondCode.heading}
          headline={beyondCode.headline}
          subcopy={beyondCode.intro}
          headingId="beyond-heading"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {beyondCode.blocks.map((block) => (
            <article
              key={block.id}
              data-animate="beyond-card"
              data-beyond={block.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
            >
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  {block.kicker}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--fg)] sm:text-2xl">
                  {block.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                  {block.body}
                </p>
              </div>

              <div className="mt-8 border-t border-[var(--border)] pt-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                  {block.statLabel}
                </p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--fg-muted)]">
                  [{block.statPlaceholder}]
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
