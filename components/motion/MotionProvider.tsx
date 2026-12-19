"use client";

import type Lenis from "lenis";
import { useEffect } from "react";
import {
  isCoarsePointer,
  loadGsap,
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
  prefersReducedMotion,
} from "@/lib/motion";

declare global {
  interface Window {
    __lenis?: {
      scrollTo: (
        target: string | number | HTMLElement,
        options?: { immediate?: boolean; duration?: number }
      ) => void;
    };
  }
}

export function MotionProvider() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    let isDisposed = false;
    let lenisInstance: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let ctx: { revert: () => void } | null = null;
    const cleanupFns: Array<() => void> = [];

    async function init() {
      const [{ gsap, ScrollTrigger }, lenisModule] = await Promise.all([
        loadGsap(),
        isCoarsePointer() ? Promise.resolve(null) : import("lenis"),
      ]);

      if (isDisposed) return;

      if (lenisModule) {
        const Lenis = lenisModule.default;
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        lenisInstance = lenis;
        window.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);

        tickerCallback = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
      }

      ctx = gsap.context(() => {
        // 1. Hero entrance (keeps H1 painted for fast LCP, uses transform + clip-path)
        const heroWords = gsap.utils.toArray<HTMLElement>(
          '[data-animate="hero-title"] [data-split="word"]'
        );
        if (heroWords.length > 0) {
          gsap.from(heroWords, {
            yPercent: 105,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.out,
            stagger: MOTION_STAGGER.word,
            clearProps: "transform",
          });
        }

        const heroSubItems = gsap.utils.toArray<HTMLElement>(
          '[data-animate="hero-eyebrow"], [data-animate="hero-location"], [data-animate="hero-role"], [data-animate="hero-pitch"], [data-animate="hero-scroll"]'
        );
        if (heroSubItems.length > 0) {
          gsap.from(heroSubItems, {
            y: 18,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.out,
            stagger: 0.06,
            delay: 0.08,
            clearProps: "transform,opacity",
          });
        }

        // Subtle Hero background parallax
        const heroParallax = document.querySelector<HTMLElement>(
          '[data-animate="hero-parallax"]'
        );
        if (heroParallax) {
          gsap.to(heroParallax, {
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
              trigger: '[data-section="hero"]',
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // 2. Section header staggered word reveals
        const sectionHeaders = gsap.utils.toArray<HTMLElement>(
          '[data-animate="section-header"]'
        );
        for (const header of sectionHeaders) {
          const words = header.querySelectorAll<HTMLElement>('[data-split="word"]');
          if (words.length > 0) {
            gsap.from(words, {
              yPercent: 100,
              opacity: 0,
              duration: MOTION_DURATION.base,
              ease: MOTION_EASE.out,
              stagger: MOTION_STAGGER.word,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: header,
                start: "top 86%",
                once: true,
              },
            });
          }
        }

        // 3. About copy + Skills matrix (distinct motion personalities per group)
        const aboutCopy = document.querySelector<HTMLElement>(
          '[data-animate="about-copy"]'
        );
        if (aboutCopy) {
          gsap.from(aboutCopy.children, {
            y: 24,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.out,
            stagger: 0.1,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: aboutCopy,
              start: "top 84%",
              once: true,
            },
          });
        }

        const skillWeb = document.querySelector<HTMLElement>(
          '[data-skill-group="web"]'
        );
        const skillMobile = document.querySelector<HTMLElement>(
          '[data-skill-group="mobile"]'
        );
        const skillAi = document.querySelector<HTMLElement>(
          '[data-skill-group="ai-ml"]'
        );

        if (skillWeb) {
          gsap.from(skillWeb, {
            x: -24,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.out,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: skillWeb,
              start: "top 86%",
              once: true,
            },
          });
        }
        if (skillMobile) {
          gsap.from(skillMobile, {
            y: 30,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.snap,
            delay: 0.08,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: skillMobile,
              start: "top 86%",
              once: true,
            },
          });
        }
        if (skillAi) {
          gsap.from(skillAi, {
            scale: 0.95,
            y: 20,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.inOut,
            delay: 0.16,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: skillAi,
              start: "top 86%",
              once: true,
            },
          });
        }

        // 4. Selected Works clip-path + fade reveal
        const workCards = gsap.utils.toArray<HTMLElement>(
          '[data-animate="work-card"]'
        );
        for (const card of workCards) {
          gsap.from(card, {
            clipPath: "inset(6% 0% 6% 0% round 16px)",
            y: 28,
            opacity: 0,
            duration: MOTION_DURATION.slow,
            ease: MOTION_EASE.out,
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          });
        }

        // 5. Beyond the Code storytelling blocks (staggered contrast reveal)
        const beyondCards = gsap.utils.toArray<HTMLElement>(
          '[data-animate="beyond-card"]'
        );
        if (beyondCards.length > 0) {
          gsap.from(beyondCards, {
            y: 32,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.out,
            stagger: MOTION_STAGGER.card,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: '[data-section="beyond"]',
              start: "top 75%",
              once: true,
            },
          });
        }

        // 6. Currently & Contact sections
        const fadeItems = gsap.utils.toArray<HTMLElement>(
          '[data-animate="currently-building"], [data-animate="currently-learning"], [data-animate="contact-email"], [data-animate="contact-links"]'
        );
        for (const item of fadeItems) {
          gsap.from(item, {
            y: 24,
            opacity: 0,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASE.out,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          });
        }

        // 7. Magnetic hover on [data-magnetic] elements (fine pointer only)
        if (!isCoarsePointer()) {
          const magneticEls = gsap.utils.toArray<HTMLElement>("[data-magnetic]");
          for (const el of magneticEls) {
            const xTo = gsap.quickTo(el, "x", {
              duration: MOTION_DURATION.fast,
              ease: MOTION_EASE.out,
            });
            const yTo = gsap.quickTo(el, "y", {
              duration: MOTION_DURATION.fast,
              ease: MOTION_EASE.out,
            });

            const onMove = (e: MouseEvent) => {
              const rect = el.getBoundingClientRect();
              const relX = e.clientX - (rect.left + rect.width / 2);
              const relY = e.clientY - (rect.top + rect.height / 2);
              xTo(relX * 0.22);
              yTo(relY * 0.22);
            };
            const onLeave = () => {
              xTo(0);
              yTo(0);
            };

            el.addEventListener("mousemove", onMove);
            el.addEventListener("mouseleave", onLeave);
            cleanupFns.push(() => {
              el.removeEventListener("mousemove", onMove);
              el.removeEventListener("mouseleave", onLeave);
            });
          }
        }
      });

      // Smooth anchor links via Lenis when active
      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
          'a[href^="#"]'
        );
        if (!anchor || !lenisInstance) return;
        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#") return;
        const targetEl = document.querySelector<HTMLElement>(hash);
        if (!targetEl) return;
        e.preventDefault();
        lenisInstance.scrollTo(targetEl, { duration: 1.0 });
      };
      document.addEventListener("click", onAnchorClick);
      cleanupFns.push(() => document.removeEventListener("click", onAnchorClick));
    }

    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        if (!isDisposed) void init();
      });
      cleanupFns.push(() => window.cancelAnimationFrame(raf2));
    });

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(raf1);
      for (const fn of cleanupFns) fn();
      ctx?.revert();
      if (tickerCallback) {
        void loadGsap().then(({ gsap }) => {
          if (tickerCallback) gsap.ticker.remove(tickerCallback);
        });
      }
      if (lenisInstance) {
        lenisInstance.destroy();
        delete window.__lenis;
      }
    };
  }, []);

  return null;
}
