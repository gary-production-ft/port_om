export const MOTION_EASE = {
  out: "power3.out",
  inOut: "power3.inOut",
  snap: "back.out(1.4)",
} as const;

export const MOTION_DURATION = {
  fast: 0.35,
  base: 0.75,
  slow: 1.05,
} as const;

export const MOTION_STAGGER = {
  word: 0.035,
  card: 0.09,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

let registeredScrollTrigger = false;
let registeredFlip = false;

export async function loadGsap() {
  const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  if (!registeredScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    registeredScrollTrigger = true;
  }

  return { gsap, ScrollTrigger };
}

export async function loadFlip() {
  const [{ default: gsap }, { Flip }] = await Promise.all([
    import("gsap"),
    import("gsap/Flip"),
  ]);

  if (!registeredFlip) {
    gsap.registerPlugin(Flip);
    registeredFlip = true;
  }

  return { gsap, Flip };
}
