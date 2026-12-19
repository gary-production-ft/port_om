"use client";

import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Theme = "dark" | "light";

const THEME_CHANGE_EVENT = "portfolio-theme-change";

function getThemeSnapshot(): Theme {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "dark" || explicit === "light") {
    return explicit;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribeTheme(onStoreChange: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: light)");
  media.addEventListener("change", onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    media.removeEventListener("change", onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot
  );

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";

    const applyTheme = () => {
      document.documentElement.dataset.theme = next;
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (
      typeof docWithTransition.startViewTransition === "function" &&
      !prefersReducedMotion()
    ) {
      docWithTransition.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      aria-pressed={theme === "light"}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]"
      />
      <span>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
