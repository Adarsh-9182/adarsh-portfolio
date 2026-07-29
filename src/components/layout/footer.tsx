import { Container } from "@/components/layout/container";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-foreground">
            <GithubIcon className="h-4 w-4" />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-foreground">
            <LinkedinIcon className="h-4 w-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
