export type SkillElement = {
  symbol: string;
  name: string;
  category: string;
  index: string;
  detail: string[];
};

/** Technical elements — skills as a periodic system. */
export const skillElements: SkillElement[] = [
  { symbol: "RE", name: "React", category: "Libraries", index: "001", detail: ["Components", "Hooks", "Server/Client boundaries", "State design"] },
  { symbol: "NX", name: "Next.js", category: "Frameworks", index: "002", detail: ["App Router", "SSR / SSG", "Route architecture", "Image optimization"] },
  { symbol: "TS", name: "TypeScript", category: "Languages", index: "003", detail: ["Strict typing", "Generics", "API contracts", "Refactoring safety"] },
  { symbol: "JS", name: "JavaScript", category: "Languages", index: "004", detail: ["ES202x", "Async patterns", "DOM APIs", "Tooling"] },
  { symbol: "PY", name: "Python", category: "Languages", index: "005", detail: ["Scripting", "Automation", "Data handling", "Integrations"] },
  { symbol: "NO", name: "Node.js", category: "Runtimes", index: "006", detail: ["Services", "CLI tools", "Bun / Node", "Event-driven I/O"] },
  { symbol: "PG", name: "PostgreSQL", category: "Data", index: "007", detail: ["Relational design", "Queries", "Migrations", "Constraints"] },
  { symbol: "MO", name: "MongoDB", category: "Data", index: "008", detail: ["Document models", "Indexes", "Aggregations", "Schemas"] },
  { symbol: "FG", name: "Figma", category: "Design", index: "009", detail: ["UI systems", "Prototyping", "Design handoff", "Layout grids"] },
  { symbol: "VE", name: "Vercel", category: "Deploy", index: "010", detail: ["Edge delivery", "Preview deploys", "CI/CD", "Analytics-free delivery"] },
  { symbol: "AI", name: "AI Systems", category: "LLM", index: "011", detail: ["LLM orchestration", "Agents", "Prompt systems", "Automation", "Evaluation"] },
  { symbol: "AG", name: "Agents", category: "AI", index: "012", detail: ["Tool use", "Planning loops", "Memory", "Multi-step tasks"] },
  { symbol: "AU", name: "Automation", category: "Workflows", index: "013", detail: ["n8n", "Webhooks", "APIs", "Repetitive-process elimination"] },
  { symbol: "QA", name: "Quality", category: "Assurance", index: "014", detail: ["Test strategy", "Edge cases", "Regression checks", "Release discipline"] },
  { symbol: "CI", name: "Delivery", category: "Pipeline", index: "015", detail: ["Git workflows", "Automated checks", "Preview builds", "Ship cadence"] },
];
