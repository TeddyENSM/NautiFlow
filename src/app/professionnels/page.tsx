import type { Metadata } from "next";
import { ItemGrid } from "@/components/sections/content-blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Alert } from "@/components/ui/alert";
import { LinkButton } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.professionnels;

export const metadata: Metadata = pageMetadata(p.meta);

export default function ProfessionnelsPage() {
  return (
    <>
      <PageHero eyebrow="Professionnels" title={p.title} lead={p.lead} cta={p.cta} />
      <Section aria-labelledby="segments">
        <SectionHeading id="segments" title={p.segments.title} />
        <ItemGrid items={p.segments.items} className="lg:grid-cols-3" />
      </Section>
      <Section tone="alt" aria-labelledby="benefits">
        <SectionHeading id="benefits" title={p.benefits.title} lead={p.benefits.intro} />
        <ItemGrid items={p.benefits.items} className="lg:grid-cols-3" />
      </Section>
      <Section aria-labelledby="future">
        <SectionHeading id="future" title={p.futureSpace.title} lead={p.futureSpace.text} />
        <LinkButton href={p.futureSpace.cta.href} variant="secondary">
          {p.futureSpace.cta.label}
        </LinkButton>
        <Alert kind="info" title="Prototype" className="mt-8 max-w-3xl">
          {p.futureSpace.note}
        </Alert>
      </Section>
      <CtaBand title="Un projet de transferts réguliers ?" cta={p.cta} />
    </>
  );
}
