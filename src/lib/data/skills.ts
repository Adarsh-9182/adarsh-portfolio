export type SkillCategory = {
  name: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "AI",
    skills: ["Python", "Prompt Engineering", "AI Agents", "LLM Applications", "Claude Code", "Anthropic & OpenAI APIs"],
  },
  {
    name: "Programming",
    skills: ["Python", "JavaScript", "TypeScript"],
  },
  {
    name: "Web",
    skills: ["React", "Next.js", "Node.js", "Express"],
  },
  {
    name: "Database",
    skills: ["PostgreSQL", "MongoDB"],
  },
  {
    name: "Tools",
    skills: ["Git", "GitHub", "Vercel"],
  },
];
