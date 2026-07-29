import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/lib/data/projects";

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Projects" title="Things I've actually built and shipped" description="Real repositories, real deployments — click through, read the code." />

        <div className="mx-auto mt-16 flex max-w-5xl flex-col gap-8">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.1}>
              <article className="group grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/20 md:grid-cols-2">
                <a
                  href={project.live ?? project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden bg-secondary md:aspect-auto"
                >
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent md:bg-gradient-to-r" />
                </a>

                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
                    {project.status === "live" && (
                      <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-primary">{project.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="font-normal text-muted-foreground">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/90 transition-colors hover:text-primary">
                      <GithubIcon className="h-4 w-4" /> Code
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-foreground/90 transition-colors hover:text-primary">
                        Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
