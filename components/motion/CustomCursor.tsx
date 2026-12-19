"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { isCoarsePointer, MOTION_EASE, prefersReducedMotion } from "@/lib/motion";

function subscribePointer(cb: () => void): () => void {
  const fine = window.matchMedia("(pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  fine.addEventListener("change", cb);
  reduced.addEventListener("change", cb);
  return () => {
    fine.removeEventListener("change", cb);
    reduced.removeEventListener("change", cb);
  };
}

function getPointerSnapshot(): boolean {
  return !isCoarsePointer() && !prefersReducedMotion();
}

function getPointerServerSnapshot(): boolean {
  return false;
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getPointerServerSnapshot
  );
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    let cancelled = false;
    const el = cursorRef.current;
    let cleanup: (() => void) | null = null;

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;

      const xTo = gsap.quickTo(el, "x", {
        duration: 0.18,
        ease: MOTION_EASE.out,
      });
      const yTo = gsap.quickTo(el, "y", {
        duration: 0.18,
        ease: MOTION_EASE.out,
      });

      const onMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);

        const target = e.target as HTMLElement | null;
        const cursorHost = target?.closest<HTMLElement>("[data-cursor]");
        const interactive = target?.closest<HTMLElement>("a, button, select");

        if (cursorHost) {
          setLabel(cursorHost.dataset.cursor ?? null);
          setActive(true);
        } else if (interactive) {
          setLabel(null);
          setActive(true);
        } else {
          setLabel(null);
          setActive(false);
        }
      };

      const onLeaveWindow = () => {
        setLabel(null);
        setActive(false);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeaveWindow);

      cleanup = () => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseleave", onLeaveWindow);
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ${
        label
          ? "flex h-16 w-16 items-center justify-center bg-[var(--accent)] text-[var(--accent-fg)]"
          : active
            ? "h-8 w-8 border border-[var(--accent)] bg-[var(--accent)]/15"
            : "h-3 w-3 bg-[var(--accent)]/80"
      }`}
      style={{ willChange: "transform" }}
    >
      {label ? (
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em]">
          {label}
        </span>
      ) : null}
    </div>
  );
}
