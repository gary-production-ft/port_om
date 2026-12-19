import { siteContent } from "@/content/content";
import { SplitText } from "./ui/SplitText";

interface HeroSectionProps {
  syncLabel: string;
}

export function HeroSection({ syncLabel }: HeroSectionProps) {
  const { hero } = siteContent;

  return (
    <section
      id="top"
      data-section="hero"
      className="relative flex min-h-[calc(100svh-68px)] flex-col justify-between overflow-hidden py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        data-animate="hero-parallax"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 68%)",
        }}
      />

      <div className="site-container relative z-10 flex flex-1 flex-col justify-between gap-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)]"
            data-animate="hero-eyebrow"
          >
            {hero.eyebrow}
          </p>
          <p
            className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]"
            data-animate="hero-location"
          >
            {hero.location}
          </p>
        </div>

        <div className="my-auto py-4">
          <h1
            className="font-display font-extrabold tracking-[-0.04em] text-[var(--fg)]"
            style={{ fontSize: "var(--text-display)", lineHeight: 0.94 }}
            data-animate="hero-title"
          >
            <SplitText text={hero.name} />
          </h1>

          <p
            className="mt-6 max-w-3xl font-display font-semibold tracking-[-0.02em] text-[var(--fg-muted)]"
            style={{ fontSize: "var(--text-h3)", lineHeight: 1.25 }}
            data-animate="hero-role"
          >
            {hero.role}
          </p>

          <p
            className="mt-6 max-w-2xl text-[var(--fg)]"
            style={{ fontSize: "var(--text-lead)", lineHeight: 1.5 }}
            data-animate="hero-pitch"
          >
            {hero.pitch}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
          <a
            href="#about"
            data-magnetic=""
            className="group inline-flex min-h-[44px] items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
            data-animate="hero-scroll"
          >
            <span>{hero.scrollCue}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-y-1"
            >
              ↓
            </span>
          </a>

          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--fg-subtle)]">
            {syncLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
