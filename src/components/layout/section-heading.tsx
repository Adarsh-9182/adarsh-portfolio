import { FadeIn } from "@/components/motion/fade-in";

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <FadeIn className="mx-auto max-w-2xl text-center">
      <p className="mb-3 text-sm font-medium tracking-wide text-primary">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
    </FadeIn>
  );
}
