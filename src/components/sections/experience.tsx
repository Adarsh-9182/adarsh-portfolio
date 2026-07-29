import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/lib/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Experience" title="How I've spent my time" />

        <div className="mx-auto mt-16 max-w-3xl">
          {experience.map((entry) => (
            <FadeIn key={entry.role}>
              <div className="relative pl-8">
                <span className="absolute left-0 top-2 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_4px_var(--color-accent-indigo)]/20" />
                <span className="absolute left-[5px] top-5 h-full w-px bg-white/10" />

                <Card className="border-white/10 bg-white/[0.02]">
                  <CardContent className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">{entry.role}</h3>
                        <p className="text-sm text-primary">{entry.org}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{entry.period}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
