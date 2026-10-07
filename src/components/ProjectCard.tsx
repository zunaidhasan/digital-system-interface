"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * Editorial project spread. Desktop hover: 6px image displacement plus a
 * small VIEW chip that exists only while the pointer is over the card —
 * the real cursor is never replaced.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const chipEnabled = finePointer && !reducedMotion;

  const track = (clientX: number, clientY: number) => {
    if (!chipEnabled) return;
    setPos({ x: clientX + 20, y: clientY + 20 });
  };

  return (
    <a
      href={project.href}
      aria-label={`View case study: ${project.title}`}
      onMouseEnter={(e) => {
        setHover(true);
        track(e.clientX, e.clientY);
      }}
      onMouseMove={(e) => track(e.clientX, e.clientY)}
      onMouseLeave={() => setHover(false)}
      className="group block border-t border-black py-10 md:py-14"
    >
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-baseline gap-5">
          <span className="text-5xl font-bold tracking-[-0.05em] text-black/20 md:text-7xl">
            {project.id}
          </span>
          <span className="label hidden opacity-50 sm:block">
            {project.category.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="label border border-black px-2.5 py-1 font-semibold">
            {project.status}
          </span>
          <span className="label opacity-50">{project.year}</span>
        </div>
      </div>

      <h3 className="mt-4 text-4xl leading-[0.95] font-bold tracking-[-0.045em] break-words md:text-6xl lg:text-7xl">
        {project.title}
      </h3>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-black/70 md:text-base">
        {project.blurb}
      </p>

      <div className="mt-8 border-t border-black pt-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-fog transition-transform duration-200 ease-out group-hover:translate-x-[6px] group-hover:-translate-y-[6px]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            unoptimized={project.image.endsWith(".svg")}
            sizes="(min-width: 1024px) 88vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black pt-5">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="label border border-black px-2.5 py-1">
              {tech}
            </span>
          ))}
        </div>
        <span className="label flex items-center gap-1 font-semibold transition-transform duration-150 group-hover:translate-x-1">
          VIEW CASE STUDY
          <ArrowUpRight aria-hidden size={14} strokeWidth={2} />
        </span>
      </div>

      {chipEnabled && hover ? (
        <span
          aria-hidden
          className="cursor-chip label system-border bg-white px-3 py-2 font-semibold"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
        >
          VIEW →
        </span>
      ) : null}
    </a>
  );
}
