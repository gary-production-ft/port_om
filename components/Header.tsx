import { siteContent } from "@/content/content";
import { ThemeToggle } from "./ui/ThemeToggle";

interface HeaderProps {
  syncLabel: string;
}

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#selected-works" },
  { label: "Repos", href: "#repositories" },
  { label: "Beyond", href: "#beyond" },
  { label: "Contact", href: "#contact" },
] as const;

export function Header({ syncLabel }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md"
      data-section="header"
    >
      <div className="site-container flex min-h-[68px] items-center justify-between gap-4 py-3">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 font-display text-sm font-bold uppercase tracking-[0.12em] text-[var(--fg)]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]"
          />
          <span>{siteContent.person.shortName}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center px-3 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span
            className="hidden font-mono-tech text-[11px] text-[var(--fg-subtle)] lg:inline"
            title="Live GitHub repository synchronization status"
          >
            {syncLabel}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
