import { siteContent } from "@/content/content";
import { CopyEmailButton } from "./ui/CopyEmailButton";
import { SectionHeading } from "./ui/SectionHeading";

export function ContactSection() {
  const { contact, person } = siteContent;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      data-section="contact"
      className="site-section"
    >
      <div className="site-container">
        <SectionHeading
          index={contact.index}
          label={contact.heading}
          headline={contact.headline}
          subcopy={contact.subcopy}
          headingId="contact-heading"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-6" data-animate="contact-email">
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
              Direct Email
            </p>
            <div>
              <a
                href={`mailto:${person.email}`}
                className="group relative inline-block break-all font-display text-2xl font-bold tracking-tight text-[var(--fg)] transition-colors hover:text-[var(--accent)] sm:text-4xl"
              >
                <span>{person.email}</span>
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            </div>
            <div data-magnetic="" className="inline-block">
              <CopyEmailButton email={person.email} />
            </div>
          </div>

          <div className="lg:col-span-6" data-animate="contact-links">
            <p className="mb-4 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--fg-subtle)]">
              Profiles &amp; Platforms
            </p>
            <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {contact.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[52px] items-center justify-between gap-4 py-3 transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="font-display text-lg font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {link.label}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--fg-muted)] group-hover:text-[var(--accent)]">
                      <span>{link.handle}</span>
                      <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
