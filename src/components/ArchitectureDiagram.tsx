"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  detail: string[];
};

const nodes: Node[] = [
  { id: "user", label: "USER", x: 50, y: 8, detail: ["HUMANS", "CLIENTS", "TEAMS"] },
  {
    id: "interface",
    label: "INTERFACE",
    x: 50,
    y: 24,
    detail: ["WEB APP", "DESIGN SYSTEM", "ACCESSIBILITY"],
  },
  {
    id: "application",
    label: "APPLICATION",
    x: 50,
    y: 40,
    detail: ["NEXT.JS", "TYPESCRIPT", "DOMAIN LOGIC"],
  },
  {
    id: "ai",
    label: "AI ENGINE",
    x: 24,
    y: 62,
    detail: ["LLM", "AGENTS", "TOOLS", "MEMORY", "ORCHESTRATION"],
  },
  {
    id: "db",
    label: "DATABASE",
    x: 76,
    y: 62,
    detail: ["POSTGRESQL", "FIREBASE", "SUPABASE", "MONGODB"],
  },
  {
    id: "services",
    label: "SERVICES",
    x: 50,
    y: 78,
    detail: ["INTEGRATIONS", "EMAIL", "STORAGE", "APIS"],
  },
  {
    id: "automation",
    label: "AUTOMATION",
    x: 50,
    y: 93,
    detail: ["N8N", "WEBHOOKS", "APIS", "WORKFLOWS"],
  },
];

const paths = [
  "M50,12.5 V19.5",
  "M50,28.5 V35.5",
  "M50,44.5 V50 M50,50 H24 M24,50 V57.5 M50,50 H76 M76,50 V57.5",
  "M24,66.5 V72 H50 M76,66.5 V72 H50 M50,72 V73.5",
  "M50,82.5 V88.5",
];

const arrows: Array<{ left: number; top: number }> = [
  { left: 50, top: 16 },
  { left: 50, top: 32 },
  { left: 50, top: 47 },
  { left: 24, top: 54 },
  { left: 76, top: 54 },
  { left: 50, top: 85.5 },
];

/**
 * Signature moment 05 — an engineering schematic, not a glowing sci-fi
 * diagram. Nodes are plain buttons: hover/focus/inspect reveals stack.
 */
export default function ArchitectureDiagram() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = nodes.find((n) => n.id === activeId) ?? null;

  const nodeProps = (node: Node) => ({
    type: "button" as const,
    "aria-label": `${node.label} — show stack: ${node.detail.join(", ")}`,
    onMouseEnter: () => setActiveId(node.id),
    onMouseLeave: () => setActiveId(null),
    onFocus: () => setActiveId(node.id),
    onBlur: () => setActiveId(null),
    onClick: () => setActiveId((cur) => (cur === node.id ? null : node.id)),
  });

  const nodeStyle = (node: Node) => ({
    left: `${node.x}%`,
    top: `${node.y}%`,
  });

  return (
    <section
      aria-label="AI system architecture"
      className="dark-panel border-b border-black bg-black px-4 py-20 text-white md:px-6 md:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/25 pb-6">
        <h2 className="mask-line display-md" data-reveal-mask>
          <span className="mask-inner">AI ARCHITECTURE</span>
        </h2>
        <p className="label opacity-50" data-reveal>
          SCHEMATIC / HOVER NODE TO INSPECT
        </p>
      </div>

      {/* DESKTOP: absolute schematic over SVG connectors */}
      <div className="relative mt-10 hidden h-[620px] lg:block">
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {paths.map((d) => (
            <path
              key={d}
              d={d}
              data-draw
              pathLength={1}
              strokeDasharray={1}
              fill="none"
              stroke="#ffffff"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {arrows.map((a) => (
          <span
            key={`${a.left}-${a.top}`}
            aria-hidden
            className="label absolute -translate-x-1/2 -translate-y-1/2 bg-black px-1"
            style={{ left: `${a.left}%`, top: `${a.top}%` }}
          >
            ▼
          </span>
        ))}

        {nodes.map((node) => (
          <button
            key={node.id}
            {...nodeProps(node)}
            style={nodeStyle(node)}
            className={cn(
              "absolute w-[190px] -translate-x-1/2 -translate-y-1/2 border px-4 py-3 text-center transition-colors duration-150",
              activeId === node.id
                ? "border-white bg-white text-black"
                : "border-white/60 bg-black text-white hover:bg-white hover:text-black",
            )}
          >
            <span className="label font-semibold">{node.label}</span>
          </button>
        ))}
      </div>

      {/* MOBILE: stacked flow */}
      <div className="mt-10 flex flex-col lg:hidden">
        {nodes.map((node, i) => (
          <div key={node.id}>
            <button
              {...nodeProps(node)}
              className={cn(
                "w-full border px-4 py-4 text-left transition-colors duration-150",
                activeId === node.id
                  ? "border-white bg-white text-black"
                  : "border-white/60 bg-black text-white",
              )}
            >
              <span className="label font-semibold">{node.label}</span>
            </button>
            {activeId === node.id ? (
              <div className="flex flex-wrap gap-2 border-x border-b border-white/60 px-4 py-4">
                {node.detail.map((item) => (
                  <span key={item} className="label border border-white/40 px-2.5 py-1">
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
            {i < nodes.length - 1 ? (
              <span aria-hidden className="label block py-2 text-center opacity-50">
                ↓
              </span>
            ) : null}
          </div>
        ))}
      </div>

      {/* inspection readout */}
      <div className="mt-8 border-t border-white/25 pt-5" aria-live="polite">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
          <span className="label opacity-50">
            {active ? `NODE / ${active.label}` : "NODE / IDLE"}
          </span>
          <div className="flex flex-wrap gap-2">
            {(active ? active.detail : ["HOVER OR FOCUS A NODE TO INSPECT ITS STACK"]).map(
              (item) => (
                <span
                  key={item}
                  className={cn(
                    "label px-2.5 py-1",
                    active
                      ? "border border-white/40"
                      : "border border-dashed border-white/30 opacity-60",
                  )}
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
