"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, initGSAP } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * The one reveal system for the whole site (level-1 motion):
 * - [data-reveal]        opacity 0 / y 30 -> 0, power2.out
 * - [data-reveal-mask]   .mask-inner slides up behind a clip line
 * - [data-reveal-line]   thin rules scale in
 * - [data-draw]          SVG strokes draw themselves (pathLength=1)
 *
 * Initial hidden states come from CSS; if motion is disabled or GSAP
 * fails, content falls back to fully visible via html.no-motion.
 */
export default function ScrollReveals() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const start = () => {
      if (cancelled) return;
      try {
        initGSAP();

        const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const delay = parseFloat(el.dataset.revealDelay ?? "0");
          gsap.fromTo(
            el,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              delay,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-mask]").forEach((el) => {
          const inner = el.querySelector<HTMLElement>(".mask-inner");
          if (!inner) return;
          gsap.fromTo(
            inner,
            { yPercent: 110, y: 0 },
            {
              yPercent: 0,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            },
          );
        });

        gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((el) => {
          gsap.fromTo(
            el,
            { strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
            },
          );
        });
        });

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        const timer = window.setTimeout(refresh, 700);

        teardown = () => {
          window.removeEventListener("load", refresh);
          window.clearTimeout(timer);
          ctx.revert();
        };
      } catch (err) {
        document.documentElement.classList.add("no-motion");
        console.error("[motion] reveal init failed:", err);
      }
    };

    // Mutating DOM that React has not hydrated yet causes a hydration
    // mismatch, so wait for the document to fully load (streamed page
    // content hydrates by then) plus a beat before GSAP touches nodes.
    let delay: number | undefined;
    const kick = () => {
      delay = window.setTimeout(start, 60);
    };
    if (document.readyState === "complete") {
      kick();
    } else {
      window.addEventListener("load", kick, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", kick);
      if (delay !== undefined) window.clearTimeout(delay);
      teardown?.();
    };
  }, []);

  return null;
}
