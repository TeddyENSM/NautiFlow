import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

type Tone = "light" | "alt" | "dark" | "ocean";

const tones: Record<Tone, string> = {
  light: "bg-surface text-ink",
  alt: "bg-surface-alt text-ink",
  dark: "bg-ink text-surface",
  ocean: "bg-sea-700 text-surface",
};

/** Section de page : fond, rythme vertical, conteneur. */
export function Section({
  tone = "light",
  className,
  containerClassName,
  children,
  ...props
}: {
  tone?: Tone;
  containerClassName?: string;
  children: ReactNode;
} & ComponentProps<"section">) {
  const dark = tone === "dark" || tone === "ocean";
  return (
    <section
      className={cn("py-16 md:py-24", tones[tone], className)}
      data-on-dark={dark ? "" : undefined}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/** Surtitre en capitales espacées + titre h2 + chapeau optionnel. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-3xl", className)}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] opacity-80">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="font-display text-3xl font-medium leading-tight md:text-4xl">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lg opacity-90">{lead}</p> : null}
    </div>
  );
}
