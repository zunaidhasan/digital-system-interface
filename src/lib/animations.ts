import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Register GSAP plugins once, client-side only. */
export function initGSAP(): typeof gsap {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

/** Level-1 reveal: opacity 0 / y 30px -> opacity 1 / y 0, power2.out. */
export const REVEAL = {
  from: { opacity: 0, y: 30 },
  to: { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" as const },
};

/** Standard section entrance for giant type: clipped mask line. */
export const MASK = {
  from: { yPercent: 110 },
  to: { yPercent: 0, duration: 0.9, ease: "power3.out" as const },
};

export { gsap, ScrollTrigger };
