import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";
import { skillCategories } from "@/lib/data/skills";

// Real, computable numbers only — no invented metrics. A stat a reviewer
// can verify against the live GitHub/site links is worth more than a
// rounder-looking number that isn't.
const stats = [
  { value: `${projects.length}`, label: "Live production projects" },
  { value: "5", label: "Specialist agents in NutritiScan's multi-agent system" },
  { value: `${skillCategories.reduce((n, c) => n + c.skills.length, 0)}+`, label: "Technologies used across shipped work" },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="About"
          title="Learning by shipping, not by watching tutorials"
          description="I come from a non-CS background and I'm not hiding that — I think it's part of why I build things end to end instead of stopping at 'the demo works.'"
        />

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08}>
              <Card className="border-white/10 bg-white/[0.02] text-center">
                <CardContent className="py-6">
                  <p className="bg-gradient-to-r from-[var(--color-accent-indigo)] to-[var(--color-accent-blue)] bg-clip-text text-4xl font-bold text-transparent">{stat.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          <FadeIn>
            <Card className="h-full border-white/10 bg-white/[0.02]">
              <CardContent className="py-6">
                <h3 className="text-sm font-medium tracking-wide text-primary">How I work</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Every project I ship goes through the same discipline: think through the architecture before writing code, build in small
                  reviewable pieces, test what matters, and fix what I find wrong with my own work before calling it done — including the
                  parts nobody would have noticed if I&apos;d stayed quiet about them.
                </p>
              </CardContent>
            </Card>
          </FadeIn>
          <FadeIn delay={0.08}>
            <Card className="h-full border-white/10 bg-white/[0.02]">
              <CardContent className="py-6">
                <h3 className="text-sm font-medium tracking-wide text-primary">Education</h3>
                <p className="mt-3 text-base font-medium">{education.degree}</p>
                <p className="text-sm text-muted-foreground">{education.institution}</p>
                <p className="mt-1 text-sm text-muted-foreground">{education.status}</p>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
