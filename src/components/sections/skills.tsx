import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/lib/data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Skills" title="What I build with" />

        <div className="mx-auto mt-16 grid max-w-4xl gap-5 sm:grid-cols-2">
          {skillCategories.map((category, i) => (
            <FadeIn key={category.name} delay={i * 0.06}>
              <Card className="h-full border-white/10 bg-white/[0.02] transition-colors hover:border-white/20">
                <CardContent className="py-5">
                  <h3 className="text-sm font-medium tracking-wide text-primary">{category.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="border-white/15 font-normal text-foreground/85">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
