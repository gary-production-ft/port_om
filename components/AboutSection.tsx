import { siteContent } from "@/content/content";
import { SectionHeading } from "./ui/SectionHeading";

export function AboutSection() {
  const { about } = siteContent;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-section="about"
      className="site-section"
    >
      <div className="site-container">
        <SectionHeading
          index={about.index}
          label={about.heading}
          headline={about.headline}
          headingId="about-heading"
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6" data-animate="about-copy">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-6" data-animate="about-skills">
            <h3 className="mb-5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
              {about.skillsHeading}
            </h3>

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {about.skills.map((group) => (
                <div
                  key={group.id}
                  data-skill-group={group.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
                >
                  <p className="font-display text-lg font-bold text-[var(--fg)]">
                    {group.title}
                  </p>
                  <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--fg-subtle)]">
                    {group.subtitle}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--fg-muted)]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-14 overflow-hidden border-y border-[var(--border)] py-3.5"
          data-animate="skills-marquee"
          aria-hidden="true"
        >
          <div className="marquee-track flex w-max items-center gap-8 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
            {[...about.skills.flatMap((g) => g.items), ...about.skills.flatMap((g) => g.items)].map(
              (skill, idx) => (
                <span key={`${skill}-${idx}`} className="inline-flex items-center gap-8">
                  <span>{skill}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
