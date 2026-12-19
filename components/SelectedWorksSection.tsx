import { siteContent } from "@/content/content";
import type { NormalizedRepo } from "@/lib/repo-utils";
import { RepoThumbnail } from "./ui/RepoThumbnail";
import { SectionHeading } from "./ui/SectionHeading";

interface SelectedWorksSectionProps {
  repos: NormalizedRepo[];
}

export function SelectedWorksSection({ repos }: SelectedWorksSectionProps) {
  const { selectedWorks } = siteContent;

  return (
    <section
      id="selected-works"
      aria-labelledby="selected-works-heading"
      data-section="selected-works"
      className="site-section"
    >
      <div className="site-container">
        <SectionHeading
          index={selectedWorks.index}
          label={selectedWorks.heading}
          headline={selectedWorks.headline}
          subcopy={selectedWorks.subcopy}
          headingId="selected-works-heading"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {repos.map((repo, idx) => (
            <article
              key={repo.name}
              data-animate="work-card"
              data-cursor="View"
              data-repo={repo.name}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] transition-all duration-300 hover:border-[var(--border-strong)] active:scale-[0.99] ${
                idx === 0 ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
              }`}
            >
              <div className={idx === 0 ? "lg:col-span-7" : ""}>
                <RepoThumbnail
                  src={repo.thumbnail}
                  alt={`${repo.displayName} repository preview`}
                  displayName={repo.displayName}
                  category={repo.category}
                  language={repo.language}
                />
              </div>

              <div
                className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                  idx === 0 ? "lg:col-span-5" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
                    <span className="text-[var(--accent)]">{repo.category}</span>
                    <span>{repo.language ?? "Multi-stack"}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                    {repo.displayName}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                    {repo.description}
                  </p>

                  {repo.blurb ? (
                    <p className="mt-3 border-l-2 border-[var(--accent)] pl-3 text-sm text-[var(--fg-subtle)]">
                      {repo.blurb}
                    </p>
                  ) : null}
                </div>

                <div className="mt-6 space-y-5">
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {repo.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--fg-muted)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-magnetic=""
                      className="inline-flex min-h-[44px] items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>GitHub</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    {repo.homepage ? (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-magnetic=""
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
