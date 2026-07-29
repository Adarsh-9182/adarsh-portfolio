export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "AI Engineering",
    org: "Self-directed Projects",
    period: "2026 — Present",
    points: [
      "Built and shipped multiple production AI applications end to end — architecture, implementation, deployment",
      "Designed multi-agent systems with scoped context and structured, safety-bound output formats",
      "Used Claude Code as a primary development tool to accelerate iteration without cutting corners on review or testing",
      "Iterating in public — every project ships with tests, a live deployment, and an honest account of what's still missing",
    ],
  },
];
