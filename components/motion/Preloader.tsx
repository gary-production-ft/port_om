"use client";

import { useEffect, useRef, useState } from "react";
import { siteContent } from "@/content/content";
import { MOTION_DURATION, MOTION_EASE, prefersReducedMotion } from "@/lib/motion";

const SESSION_KEY = "om-preloader-seen";

function shouldShowPreloaderOnClient(): boolean {
  if (typeof window === "undefined" || prefersReducedMotion()) return false;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    return false;
  }
}

export function Preloader() {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!shouldShowPreloaderOnClient()) {
      return;
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const visible = mounted && !dismissed;

  useEffect(() => {
    if (!visible || !rootRef.current || !textRef.current) return;

    let cancelled = false;
    let tl: { kill: () => void } | null = null;

    const close = () => {
      if (cancelled) return;
      cancelled = true;
      tl?.kill();
      setDismissed(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    void import("gsap").then(({ default: gsap }) => {
      if (cancelled || !rootRef.current || !textRef.current) return;

      const timeline = gsap.timeline({
        onComplete: () => {
          if (!cancelled) setDismissed(true);
        },
      });
      tl = timeline;

      timeline
        .fromTo(
          textRef.current,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.42,
            ease: MOTION_EASE.out,
          }
        )
        .to(rootRef.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: MOTION_DURATION.base * 0.7,
          delay: 0.22,
          ease: MOTION_EASE.inOut,
        });
    });

    const hardCap = window.setTimeout(close, 1450);

    return () => {
      cancelled = true;
      window.clearTimeout(hardCap);
      window.removeEventListener("keydown", onKeyDown);
      tl?.kill();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      onClick={() => setDismissed(true)}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[var(--bg)] px-6 text-[var(--fg)]"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="overflow-hidden">
        <span
          ref={textRef}
          className="block font-display text-2xl font-extrabold uppercase tracking-[0.14em] sm:text-4xl"
        >
          {siteContent.person.name}
        </span>
      </div>
      <span className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
        Click or press Esc to skip
      </span>
    </div>
  );
}
