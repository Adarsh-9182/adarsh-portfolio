"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { GradientMesh } from "@/components/motion/gradient-mesh";
import { Magnetic } from "@/components/motion/magnetic";
import { profile } from "@/lib/data/profile";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      <GradientMesh />

      <Container>
        <motion.div initial="hidden" animate="visible" variants={container} className="mx-auto max-w-3xl text-center">
          {/* Profile placeholder — swap for a real photo via next/image once one exists. */}
          <motion.div variants={item} className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[var(--color-accent-indigo)] via-[var(--color-accent-blue)] to-[var(--color-accent-violet)] p-[2px]">
            <div className="grid h-full w-full place-items-center rounded-full bg-background">
              <span className="text-2xl font-semibold tracking-tight">{initials}</span>
            </div>
          </motion.div>

          <motion.p variants={item} className="mb-4 text-sm font-medium tracking-wide text-muted-foreground">
            Hi, I&apos;m {profile.name.split(" ")[0]}
          </motion.p>

          <motion.h1 variants={item} className="text-balance font-heading text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            {profile.role}
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-3 text-balance bg-gradient-to-r from-[var(--color-accent-indigo)] via-[var(--color-accent-blue)] to-[var(--color-accent-violet)] bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl md:text-5xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Button size="lg" onClick={() => scrollTo("projects")} className="group">
                View Projects
                <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button size="lg" variant="secondary" disabled className="cursor-not-allowed opacity-60" title="Resume coming soon">
                Download Resume
              </Button>
            </Magnetic>
            <Magnetic>
              <Button size="lg" variant="outline" onClick={() => scrollTo("contact")}>
                Contact Me
              </Button>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center justify-center gap-4">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground transition-colors hover:text-foreground">
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground transition-colors hover:text-foreground">
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </Container>

      <motion.button
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
}
