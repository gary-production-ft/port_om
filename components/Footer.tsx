import { siteContent } from "@/content/content";

export function Footer() {
  const { footer } = siteContent;

  return (
    <footer
      data-section="footer"
      className="border-t border-[var(--border)] py-10"
    >
      <div className="site-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs text-[var(--fg-muted)]">
          <span>{footer.copyright}</span>
          <span className="text-[var(--fg-subtle)]">{footer.privacyNote}</span>
        </div>

        <a
          href="#top"
          data-magnetic=""
          className="group inline-flex min-h-[44px] items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
        >
          <span>{footer.backToTop}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:-translate-y-1"
          >
            ↑
          </span>
        </a>
      </div>
    </footer>
  );
}
