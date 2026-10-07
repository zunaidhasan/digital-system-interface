"use client";

import { useState } from "react";
import type { SkillElement as Element } from "@/data/skills";

/**
 * One periodic cell: white at rest, inverts to black in 150ms on
 * hover/focus (or tap on touch), revealing its mono detail tooltip.
 */
export default function SkillElement({ element }: { element: Element }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-label={`${element.symbol} — ${element.name}, ${element.category}. ${element.detail.join(", ")}`}
      onClick={() => setOpen((v) => !v)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`skill-cell relative flex min-h-[132px] flex-col justify-between bg-white p-4 text-left ${open ? "is-open" : ""}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-3xl leading-none font-bold tracking-[-0.04em] md:text-4xl">
          {element.symbol}
        </span>
        <span className="label opacity-40">{element.index}</span>
      </div>

      <div>
        <p className="label font-semibold">{element.category}</p>
        <p className="label mt-0.5 opacity-50">{element.name}</p>
      </div>

      <span className="skill-tip system-border bg-white p-3 text-black">
        <span className="label block font-semibold">{element.name}</span>
        <span className="mt-1.5 block h-px w-full bg-black/20" />
        <span className="mt-1.5 flex flex-col gap-0.5">
          {element.detail.map((item) => (
            <span key={item} className="label block opacity-70">
              {item}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
