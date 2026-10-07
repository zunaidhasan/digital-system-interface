export type CaseStudy = {
  overview: string;
  problem: string;
  system: string;
  technology: string[];
  process: string[];
  result: string;
  screenshots: { src: string; alt: string; caption: string }[];
  architecture: { node: string; detail: string }[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  stack: string[];
  image: string;
  imageAlt: string;
  blurb: string;
  status: "DEPLOYED" | "ACTIVE" | "DELIVERED";
  href: string;
  caseStudy: CaseStudy;
};

export const projects: Project[] = [
  {
    id: "01",
    slug: "blackcross",
    title: "BLACK×CROSS",
    category: "Digital Trust Platform",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/blackcross.svg",
    imageAlt:
      "BLACK×CROSS trust platform interface — user profiles with verification states and trust signals",
    blurb:
      "A social platform where reputation is explicit: profiles, verification states and trust signals are first-class product surfaces, not afterthoughts.",
    status: "DEPLOYED",
    href: "/work/blackcross",
    caseStudy: {
      overview:
        "BLACK×CROSS is a digital trust and social platform. Trust is treated as product infrastructure: every profile carries visible verification states, contribution history and reputation signals that the rest of the interface can reason about.",
      problem:
        "Social products usually bury credibility in implicit cues — follower counts, vague badges, invisible moderation. Users cannot tell who is verified, what is signal and what is noise, and moderators have no structured surface to act on.",
      system:
        "A typed trust layer sits between the data model and the interface: verification states, reputation events and moderation flags are first-class records. The frontend renders them consistently across profiles, feeds and detail views, so trust reads the same everywhere in the product.",
      technology: ["Next.js", "TypeScript", "Tailwind CSS", "Typed data layer"],
      process: [
        "Mapped the trust model — who can be verified, by whom, and what invalidates it",
        "Defined a typed schema for profiles, verification states and reputation events",
        "Built the App Router interface on a strict TypeScript foundation",
        "Designed a consistent component system for trust signals across every surface",
        "Shaped moderation and reporting flows around structured data instead of free text",
      ],
      result:
        "A deployed platform where credibility is legible by design — verification, reputation and moderation are systemic features rather than cosmetic badges, and the codebase stays maintainable as the trust model evolves.",
      screenshots: [
        {
          src: "/projects/blackcross.svg",
          alt: "BLACK×CROSS dashboard showing trust signals and verification states across user profiles",
          caption: "Trust surface — profiles, verification states and reputation events in one view.",
        },
      ],
      architecture: [
        { node: "INTERFACE", detail: "Profiles, feeds, trust surfaces" },
        { node: "APPLICATION", detail: "App Router, typed domain logic" },
        { node: "TRUST LAYER", detail: "Verification, reputation, moderation records" },
        { node: "DATABASE", detail: "Structured user and trust data" },
      ],
    },
  },
  {
    id: "02",
    slug: "zhcode",
    title: "ZHCODE",
    category: "AI Coding Agent",
    year: "2026",
    stack: ["Bun", "TypeScript", "OpenRouter", "AI Agents"],
    image: "/projects/zhcode.svg",
    imageAlt:
      "ZHCODE AI coding agent — terminal session showing an agent planning and editing code",
    blurb:
      "An agent that plans, edits and verifies code — model orchestration, tool use and guardrails built as an engineered system, not a prompt wrapper.",
    status: "ACTIVE",
    href: "/work/zhcode",
    caseStudy: {
      overview:
        "ZHCODE is an AI coding agent that runs on Bun. It plans a task, calls tools, edits files and checks its own output — with orchestration logic kept explicit so every step of the agent's behaviour is inspectable.",
      problem:
        "Most AI coding assistants are a single prompt glued to a model call: no structure, no tool boundaries, no way to reason about failures. When the agent misbehaves, there is nothing to debug.",
      system:
        "A layered agent architecture: a planning loop, a typed tool interface (read, write, search, run), a memory of conversation and file state, and model routing through OpenRouter. Each layer has a narrow contract, so failures localize to one component instead of the whole loop.",
      technology: ["Bun", "TypeScript", "OpenRouter", "Agent tooling"],
      process: [
        "Defined the agent loop — plan, act, observe, verify — as explicit states",
        "Built a typed tool interface with strict input/output contracts",
        "Connected model routing through OpenRouter for provider flexibility",
        "Added memory: conversation context plus file-system state",
        "Instrumented each step so failures can be traced and replayed",
      ],
      result:
        "A working agent that behaves like software rather than a slot machine: deterministic structure around a non-deterministic model, ready to extend with new tools without touching the core loop.",
      screenshots: [
        {
          src: "/projects/zhcode.svg",
          alt: "ZHCODE terminal showing the agent planning a task and applying file edits",
          caption: "Agent loop — plan, tool calls, edits and verification in a single session.",
        },
      ],
      architecture: [
        { node: "INTERFACE", detail: "Terminal session, diffs, confirmations" },
        { node: "AGENT LOOP", detail: "Plan, act, observe, verify" },
        { node: "TOOLS", detail: "Read, write, search, run" },
        { node: "LLM", detail: "OpenRouter model routing" },
        { node: "MEMORY", detail: "Conversation + file-system state" },
      ],
    },
  },
  {
    id: "03",
    slug: "sardar-it",
    title: "SARDAR IT — STEP INSIDE",
    category: "3D Interactive Experience",
    year: "2026",
    stack: ["Next.js", "TypeScript", "3D Web"],
    image: "/projects/sardar-it.svg",
    imageAlt:
      "STEP INSIDE — a wireframe 3D room with interactive hotspots for the SARDAR IT experience",
    blurb:
      "An interactive “step inside” experience for SARDAR IT — spatial navigation through a rendered environment instead of a conventional page scroll.",
    status: "DELIVERED",
    href: "/work/sardar-it",
    caseStudy: {
      overview:
        "STEP INSIDE is an interactive web experience built for SARDAR IT: visitors move through a spatial environment and discover services and information as points inside the scene, rather than as sections of a scrolling page.",
      problem:
        "A service company page competes with every other template on the internet. The goal was a first impression that demonstrates technical range while still delivering the same content clearly and accessibly.",
      system:
        "A staged scene graph with interactive hotspots: each point of interest maps to real content, so the experience degrades gracefully — content remains reachable in a linear, readable order on smaller devices and for keyboard users.",
      technology: ["Next.js", "TypeScript", "3D Web", "Responsive content model"],
      process: [
        "Translated the site map into rooms, viewpoints and hotspots",
        "Built the scene structure with named points of interest",
        "Wired each hotspot to real, indexable content",
        "Designed a linear fallback: full content without WebGL or a pointer",
        "Tuned loading so the scene never blocks the text experience",
      ],
      result:
        "A delivered experience that proves technical capability on first contact while keeping every piece of content available in a plain, accessible reading order.",
      screenshots: [
        {
          src: "/projects/sardar-it.svg",
          alt: "STEP INSIDE scene with numbered interactive hotspots around a 3D room",
          caption: "Scene map — hotspots carry the same content as the linear page.",
        },
      ],
      architecture: [
        { node: "INTERFACE", detail: "Canvas view + linear content fallback" },
        { node: "SCENE", detail: "Rooms, viewpoints, hotspots" },
        { node: "CONTENT", detail: "Hotspot data mapped to indexable pages" },
        { node: "AUTOMATION", detail: "Static build, optimized asset delivery" },
      ],
    },
  },
];
