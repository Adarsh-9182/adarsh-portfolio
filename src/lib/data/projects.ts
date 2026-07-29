export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  github: string;
  live: string | null;
  status: "live" | "in-development";
  /** Real screenshot of the live product — see public/projects/. Never a stock/generic image. */
  image: string;
};

// Real, currently-shipping projects only — no placeholder/fabricated
// entries. Two deep, honest, working projects read stronger to a
// technical reviewer than a padded list of thin ones.
export const projects: Project[] = [
  {
    slug: "nutritiscan-ai",
    name: "NutritiScan AI",
    tagline: "An AI health operating system built on a multi-agent architecture",
    description:
      "A production health assistant that coordinates a Supervisor agent across five specialists — Nutrition, Fitness, Doctor, Lab, and Health Coach — each scoped to only the health memory relevant to its domain, so a workout question never sees lab values it doesn't need. Medical answers follow a strict Facts / Inference / Recommendation / Medical Warning / Confidence structure instead of a fluent paragraph that blurs what's known from what's guessed.",
    highlights: [
      "Multi-agent supervisor architecture — 5 specialist agents + 1 orchestrator, each independently testable",
      "Context engineering: per-specialist memory scoping cut irrelevant context and multiplied cost/latency savings across multi-agent turns",
      "Structured medical-reasoning format enforced across every symptom- and lab-related answer",
      "Meal-photo scanning, lab-report parsing, and a longitudinal patient timeline with evidence-derived confidence scores",
      "Graceful degradation: a fully deterministic offline brain serves real answers when no model credential is present, instead of a broken demo",
    ],
    stack: ["Next.js 16", "TypeScript", "Vercel AI SDK", "Claude (Anthropic)", "Tailwind CSS", "Vitest"],
    github: "https://github.com/Adarsh-9182/nutritiscan-ai",
    live: "https://nutritiscan.com",
    status: "live",
    image: "/projects/nutritiscan.png",
  },
  {
    slug: "llm-chat",
    name: "LLM Chat",
    tagline: "A streaming chat application powered by Claude",
    description:
      "A clean, fast chat interface built to learn the fundamentals of LLM-application engineering — streaming responses token by token, conversation state, and a production deployment pipeline, all built from an empty repository to a live URL in a single focused session.",
    highlights: [
      "Real-time token streaming via the Vercel AI SDK and the Anthropic provider",
      "App Router API route architecture with a typed, streamed response contract",
      "Shipped end-to-end: scaffold, build, GitHub, and a live Vercel deployment",
    ],
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "Claude (Anthropic)", "Tailwind CSS"],
    github: "https://github.com/Adarsh-9182/llm-chat",
    live: "https://llm-chat-sage.vercel.app",
    status: "live",
    image: "/projects/llm-chat.png",
  },
];
