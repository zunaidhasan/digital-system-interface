export type ExperienceEntry = {
  period: string;
  org: string;
  role: string;
  state: string;
  location: string;
  duties: string[];
};

/** A timeline of system states — not a traditional resume. */
export const experience: ExperienceEntry[] = [
  {
    period: "2026",
    org: "SARDAR IT",
    role: "Foreign Communication + IT Business Support",
    state: "ACTIVE",
    location: "REMOTE / BD",
    duties: [
      "International client communication",
      "Internal coordination",
      "Documentation",
      "Digital operations",
    ],
  },
  {
    period: "2026 →",
    org: "INDEPENDENT SYSTEMS",
    role: "AI Engineering & Full-Stack Development",
    state: "BUILDING",
    location: "REMOTE / GLOBAL",
    duties: [
      "Building BLACK×CROSS — a digital trust platform",
      "Developing ZHCODE — an AI coding agent",
      "Automation workflows and quality pipelines",
      "End-to-end product delivery on modern web stacks",
    ],
  },
];
