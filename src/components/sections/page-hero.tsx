import type { ReactNode } from "react";
import { Pattern } from "@/components/brand";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

/** Bandeau d'en-tête des pages intérieures (fond sombre, motif isobathes). */
export function PageHero({
  eyebrow,
  title,
  lead,
  cta,
  secondary,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  cta?: { label: string; href: string };
  secondary?: { label: string; href: string };
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden bg-ink text-surface" data-on-dark>
      <Pattern kind="isobathes" className="absolute inset-0 text-sea-500/20" />
      <Container className="relative py-14 md:py-20">
        {eyebrow ? (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-tight md:text-5xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg text-surface/90">{lead}</p> : null}
        {cta || secondary ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {cta ? <LinkButton href={cta.href}>{cta.label}</LinkButton> : null}
            {secondary ? (
              <LinkButton href={secondary.href} variant="secondary" onDark>
                {secondary.label}
              </LinkButton>
            ) : null}
          </div>
        ) : null}
        {children}
      </Container>
    </div>
  );
}
