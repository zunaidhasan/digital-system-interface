"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, initGSAP } from "@/lib/animations";
import { prefersReducedMotion } from "@/lib/utils";

const panels = [
  {
    id: "SYS.01",
    title: ["DIGITAL SYSTEMS", "BUILT & SHIPPED"],
    body: "Products engineered end to end — data model, interface, deployment.",
    items: ["PLATFORMS", "INTERFACES", "INFRASTRUCTURE"],
  },
  {
    id: "SYS.02",
    title: ["FULL-STACK", "ARCHITECTURES"],
    body: "Typed, maintainable systems across the whole stack.",
    items: ["NEXT.JS", "TYPESCRIPT", "APIs"],
  },
  {
    id: "SYS.03",
    title: ["AI", "INTERACTION", "ENGINES"],
    body: "LLM orchestration, agents and interfaces people can trust.",
    items: ["AGENTS", "ORCHESTRATION", "MEMORY"],
  },
  {
    id: "SYS.04",
    title: ["AUTOMATION", "WORKFLOWS"],
    body: "Repetitive processes replaced with reliable pipelines.",
    items: ["n8n", "WEBHOOKS", "PIPELINES"],
  },
];

/**
 * Signature moment 04 — vertical scroll drives a horizontal editorial
 * sequence on desktop (GSAP pin + scrub). Mobile renders vertical snap
 * cards; reduced motion never pins.
 */
export default function SystemsTrack() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    initGSAP();

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.clearTimeout(refresh);
      mm.revert();
    };
  }, []);

  return (
    <section
      id="systems"
      ref={sectionRef}
      className="dark-panel relative overflow-hidden bg-black text-white lg:h-[100svh]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/25 px-4 md:px-6">
        <h2 className="label">SYSTEMS →</h2>
        <span className="label opacity-60">04 PANELS / HORIZONTAL SEQUENCE</span>
      </div>

      <div
        ref={trackRef}
        className="flex flex-col lg:h-[calc(100svh-3.5rem)] lg:flex-row lg:will-change-transform"
      >
        {panels.map((panel, i) => (
          <article
            key={panel.id}
            className="flex flex-1 shrink-0 flex-col justify-between border-b border-white/25 px-4 py-10 last:border-b-0 md:px-6 lg:w-[78vw] lg:max-w-[1100px] lg:border-r lg:border-b-0 lg:px-12 lg:py-14"
          >
            <div className="flex items-start justify-between">
              <span className="label opacity-60">{panel.id}</span>
              <span className="label opacity-60">
                {String(i + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
              </span>
            </div>

            <div className="my-10 lg:my-0">
              <p className="display-lg">
                {panel.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
                {panel.body}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {panel.items.map((item) => (
                <span
                  key={item}
                  className="label border border-white/40 px-3 py-1.5"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
