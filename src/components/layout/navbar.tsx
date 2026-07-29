"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Container } from "@/components/layout/container";
import { profile } from "@/lib/data/profile";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Tracks which section is currently in view so the pill indicator can slide
 * to it. IntersectionObserver over scroll-position math because it doesn't
 * run on every scroll frame — a portfolio's first impression shouldn't
 * stutter because the nav is doing math 60 times a second.
 */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry most centered in the viewport among those currently
        // intersecting — avoids the indicator flickering between two
        // sections when both are partially visible during a fast scroll.
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        const closest = visible.reduce((best, e) => (Math.abs(e.boundingClientRect.top) < Math.abs(best.boundingClientRect.top) ? e : best));
        setActive(closest.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.5, 1] },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const active = useActiveSection(NAV_LINKS.map((l) => l.href.slice(1)));
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
          className="text-sm font-semibold tracking-tight"
        >
          {profile.name.split(" ")[0]}
          <span className="text-muted-foreground">.dev</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href.slice(1))}
                className="relative rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-primary/15"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className={`relative ${isActive ? "text-foreground" : ""}`}>{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button size="sm" onClick={() => scrollToSection("contact")}>
            Contact Me
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          {/* Base UI's composition pattern is `render`, not Radix's `asChild`. */}
          <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" />}>
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="px-4 pt-4 text-left text-sm text-muted-foreground">Navigate</SheetTitle>
            <nav className="mt-4 flex flex-col gap-1 px-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    setOpen(false);
                    scrollToSection(link.href.slice(1));
                  }}
                  className="rounded-lg px-3 py-2.5 text-left text-base text-foreground/90 transition-colors hover:bg-white/5"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
