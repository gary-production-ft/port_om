"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { RepoCategory } from "@/config/repos";
import { loadFlip, MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from "@/lib/motion";
import { formatRelativeTime, type NormalizedRepo } from "@/lib/repo-utils";

type FilterOption = "All" | RepoCategory;
type SortOption = "updated" | "stars";

const FILTERS: FilterOption[] = ["All", "Web", "Mobile", "AI/ML", "Other"];

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Dart: "#00b4ab",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "Jupyter Notebook": "#da5b0b",
};

interface RepoIndexProps {
  repos: NormalizedRepo[];
  syncLabel: string;
  referenceNowMs: number;
}

export function RepoIndex({
  repos,
  syncLabel,
  referenceNowMs,
}: RepoIndexProps) {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [animatedCount, setAnimatedCount] = useState<number>(repos.length);

  const listRef = useRef<HTMLUListElement>(null);
  const flipStateRef = useRef<unknown>(null);

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      All: repos.length,
      Web: 0,
      Mobile: 0,
      "AI/ML": 0,
      Other: 0,
    };
    for (const r of repos) {
      map[r.category] += 1;
    }
    return map;
  }, [repos]);

  const visibleRepos = useMemo(() => {
    const filtered =
      filter === "All" ? repos : repos.filter((r) => r.category === filter);

    return [...filtered].sort((a, b) => {
      if (sortBy === "stars") {
        if (b.stars !== a.stars) return b.stars - a.stars;
      }
      return (
        Date.parse(b.pushedAt || b.updatedAt) -
        Date.parse(a.pushedAt || a.updatedAt)
      );
    });
  }, [repos, filter, sortBy]);

  async function captureFlipAndUpdate(updater: () => void) {
    if (!prefersReducedMotion() && listRef.current) {
      const { Flip } = await loadFlip();
      const rows = listRef.current.querySelectorAll("[data-repo-row]");
      flipStateRef.current = Flip.getState(rows);
    } else {
      flipStateRef.current = null;
    }
    updater();
  }

  // Run FLIP transition after filter/sort state commits
  useEffect(() => {
    const state = flipStateRef.current;
    flipStateRef.current = null;
    if (!state || prefersReducedMotion() || !listRef.current) return;

    let cancelled = false;
    void loadFlip().then(({ Flip }) => {
      if (cancelled || !listRef.current) return;
      Flip.from(state as Parameters<typeof Flip.from>[0], {
        duration: MOTION_DURATION.fast,
        ease: MOTION_EASE.out,
        stagger: 0.015,
        simple: true,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [filter, sortBy]);

  // Animate visible repository counter
  useEffect(() => {
    const target = visibleRepos.length;
    if (prefersReducedMotion()) {
      const raf = window.requestAnimationFrame(() => setAnimatedCount(target));
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    let tween: { kill: () => void } | null = null;
    const obj = { value: animatedCount };

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;
      tween = gsap.to(obj, {
        value: target,
        duration: MOTION_DURATION.fast,
        ease: MOTION_EASE.out,
        onUpdate: () => {
          if (!cancelled) setAnimatedCount(Math.round(obj.value));
        },
      });
    });

    return () => {
      cancelled = true;
      tween?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleRepos.length]);

  return (
    <div data-animate="repo-index">
      <div className="mb-6 flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter repositories by category"
        >
          {FILTERS.map((option) => {
            const active = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => void captureFlipAndUpdate(() => setFilter(option))}
                aria-pressed={active}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 font-mono-tech text-xs uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                <span>{option}</span>
                <span className={active ? "opacity-95" : "opacity-80"}>
                  {counts[option]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <span
            className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--fg)]"
            aria-live="polite"
          >
            <span className="text-[var(--accent)]">{animatedCount}</span>{" "}
            {animatedCount === 1 ? "repo" : "repos"}
          </span>
          <span className="hidden font-mono-tech text-[11px] text-[var(--fg-subtle)] xl:inline">
            {syncLabel}
          </span>
          <label className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--fg-muted)]">
            <span>Sort</span>
            <select
              value={sortBy}
              onChange={(e) => {
                const next = e.target.value as SortOption;
                void captureFlipAndUpdate(() => setSortBy(next));
              }}
              className="min-h-[44px] rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-xs text-[var(--fg)]"
            >
              <option value="updated">Recently updated</option>
              <option value="stars">Most stars</option>
            </select>
          </label>
        </div>
      </div>

      {visibleRepos.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 text-center">
          <p className="text-sm text-[var(--fg-muted)]">
            No repositories found in this category.
          </p>
        </div>
      ) : (
        <ul
          ref={listRef}
          className="divide-y divide-[var(--border)] border-b border-[var(--border)]"
        >
          {visibleRepos.map((repo) => {
            const langColor = repo.language
              ? LANGUAGE_COLORS[repo.language] ?? "var(--fg-subtle)"
              : "var(--fg-subtle)";

            return (
              <li
                key={repo.name}
                data-repo-row={repo.name}
                className="group relative grid gap-3 py-4 transition-colors hover:bg-[var(--bg-elevated)]/60 sm:px-3 md:grid-cols-12 md:items-center md:gap-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="md:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-base font-bold text-[var(--fg)] transition-colors hover:text-[var(--accent)] sm:text-lg"
                    >
                      {repo.displayName}
                    </a>
                    <span className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                      {repo.category}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[var(--fg-muted)] md:col-span-4 md:line-clamp-1">
                  {repo.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-[var(--fg-subtle)] md:col-span-4 md:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-[var(--fg-muted)]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: langColor }}
                    />
                    <span>{repo.language ?? "Code"}</span>
                  </span>

                  <span title="GitHub stars">★ {repo.stars}</span>

                  <span>
                    {formatRelativeTime(
                      repo.pushedAt || repo.updatedAt,
                      referenceNowMs
                    )}
                  </span>

                  <div className="flex items-center gap-3">
                    {repo.homepage ? (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center text-[var(--accent)] hover:underline"
                      >
                        Live ↗
                      </a>
                    ) : null}
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[var(--fg)] hover:text-[var(--accent)]"
                    >
                      Code ↗
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
