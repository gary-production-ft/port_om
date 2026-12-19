import { siteContent } from "@/content/content";
import { SectionHeading } from "./ui/SectionHeading";

export function CurrentlySection() {
  const { currently } = siteContent;

  return (
    <section
      id="currently"
      aria-labelledby="currently-heading"
      data-section="currently"
      className="site-section"
    >
      <div className="site-container">
        <SectionHeading
          index={currently.index}
          label={currently.heading}
          headline={currently.headline}
          headingId="currently-heading"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <article
            data-animate="currently-building"
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]"
                />
                <span>{currently.building.label}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
                {currently.building.name}
              </h3>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
                {currently.building.description}
              </p>
            </div>

            <div className="mt-8">
              <a
                href={currently.building.href}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic=""
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]"
              >
                <span>{currently.building.cta}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article
            data-animate="currently-learning"
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                {currently.learning.label}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {currently.learning.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 font-mono-tech text-xs text-[var(--fg)]"
                  >
                    {topic}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-base leading-relaxed text-[var(--fg-muted)]">
                {currently.learning.description}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
