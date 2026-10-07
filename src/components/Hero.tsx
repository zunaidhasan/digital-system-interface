"use client";

import { useEffect, useRef } from "react";
import LivePortrait from "./LivePortrait";
import HeroSystemLabel from "./HeroSystemLabel";
import HeroTitle from "./HeroTitle";
import HeroRole from "./HeroRole";
import HeroStatement from "./HeroStatement";
import HeroMeta from "./HeroMeta";
import { gsap, initGSAP } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Hero: the load sequence runs ~700–1000ms —
 * ZUNAID → HASAN → roles → portrait → statement → meta.
 * Initial hidden states come from CSS (.hero-anim / .hero-rise), so the
 * first paint never flashes before GSAP takes over. If motion init fails,
 * html.no-motion restores everything to visible.
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    try {
      initGSAP();

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          ".hero-topline",
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          0.05,
        )
          .fromTo(
            ".hero-title-line",
            { yPercent: 110, y: 0, opacity: 0 },
            { yPercent: 0, y: 0, opacity: 1, duration: 0.75, stagger: 0.09 },
            0.1,
          )
          .fromTo(
            ".hero-role-line",
            { yPercent: 110, y: 0, opacity: 0 },
            { yPercent: 0, y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
            0.32,
          )
          .fromTo(
            ".hero-portrait",
            { opacity: 0 },
            { opacity: 1, duration: 0.75, ease: "power2.out" },
            0.4,
          )
          .fromTo(
            ".hero-statement-line",
            { yPercent: 110, y: 0, opacity: 0 },
            { yPercent: 0, y: 0, opacity: 1, duration: 0.7, stagger: 0.07 },
            0.5,
          )
          .fromTo(
            ".hero-meta",
            { opacity: 0 },
            { opacity: 1, duration: 0.5, ease: "power2.out" },
            0.75,
          )
          // safety: nothing in the hero may stay hidden
          .set(".hero-anim", { opacity: 1 });
      }, rootRef);

      return () => ctx.revert();
    } catch (err) {
      document.documentElement.classList.add("no-motion");
      console.error("[motion] hero init failed:", err);
    }
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col border-b border-black"
    >
      <HeroSystemLabel />

      {/* main stage */}
      <div className="relative flex flex-1 flex-col px-4 md:px-6">
        <div className="relative z-10 lg:w-[64%]">
          <HeroTitle />
          <HeroRole />
        </div>

        {/* the portrait overlaps the grid — no visible media box */}
        <div className="hero-portrait hero-anim relative z-0 mt-10 flex justify-center lg:absolute lg:top-1/2 lg:right-2 lg:mt-0 lg:w-[34vw] lg:max-w-[500px] lg:-translate-y-1/2 xl:right-8">
          <LivePortrait />
        </div>

        <HeroStatement />
      </div>

      <HeroMeta />
    </section>
  );
}
