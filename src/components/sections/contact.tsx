"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/data/profile";

export function Contact() {
  const [sent, setSent] = useState(false);
  const emailReady = Boolean(profile.links.email);

  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Contact" title="Let's build something" description="Open to opportunities, collaborations, and conversations about AI products." />

        <div className="mx-auto mt-16 grid max-w-3xl gap-8 sm:grid-cols-[1fr_auto_1fr]">
          <FadeIn className="flex flex-col justify-center gap-4">
            <p className="text-sm text-muted-foreground">The fastest way to reach me right now is directly — the form below isn&apos;t wired to a real inbox yet.</p>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/20"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <GithubIcon className="h-4 w-4" /> GitHub
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/20"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </FadeIn>

          <div aria-hidden="true" className="hidden w-px bg-white/10 sm:block" />

          <FadeIn delay={0.1}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!emailReady) return;
                setSent(true);
              }}
              className="relative flex flex-col gap-4"
            >
              <div className="grid gap-1.5">
                <Label htmlFor="contact-name">Name</Label>
                <Input id="contact-name" required placeholder="Your name" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" required placeholder="you@company.com" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" required placeholder="What are you working on?" rows={4} />
              </div>
              <Button type="submit" disabled={!emailReady} className="mt-1" title={emailReady ? undefined : "Contact form isn't connected to an inbox yet — use GitHub or LinkedIn for now"}>
                {emailReady ? "Send Message" : "Form coming soon — use GitHub/LinkedIn"}
              </Button>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400"
                  >
                    <Check className="h-4 w-4" /> Message sent — I&apos;ll get back to you soon.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
