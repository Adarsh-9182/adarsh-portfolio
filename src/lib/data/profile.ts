export const profile = {
  name: "Adarsh Bhardwaj",
  role: "AI Engineer",
  tagline: "Building intelligent systems.",
  summary:
    "Aspiring AI Engineer focused on building AI agents and LLM-powered applications — currently shipping real products with Claude Code, Python, and modern web technologies.",
  location: "India",
  links: {
    github: "https://github.com/Adarsh-9182",
    linkedin: "https://www.linkedin.com/in/adarsh-bhardwaj-925b31263/",
    // No public email published yet — the contact form is the primary channel
    // until a real inbox is wired up. See components/sections/contact.tsx.
    email: null as string | null,
    resumeUrl: null as string | null, // placeholder until a resume PDF exists
  },
} as const;

export const education = {
  degree: "BA English Honours",
  institution: "IGNOU",
  status: "In progress — expected graduation 2027",
} as const;
