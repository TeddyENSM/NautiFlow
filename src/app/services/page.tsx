import type { Metadata } from "next";
import { ServiceIllustration } from "@/components/brand";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/ui/section";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const { meta, title, intro, cards, compare, help } = pages.services;

export const metadata: Metadata = pageMetadata(meta);

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title={title} lead={intro} />
      <Section aria-label="Les trois solutions">
        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((c) => (
            <Card key={c.id} className="flex flex-col p-0">
              <ServiceIllustration kind={c.id === "convoyage" ? "convoyage" : c.id === "transport-routier" ? "route" : "cargaison"} className="w-full rounded-t-md bg-surface-alt" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-2xl font-medium">{c.title}</h2>
                <p className="mt-3">{c.text}</p>
                <div className="mt-6">
                  <LinkButton href={c.cta.href} variant="secondary">
                    {c.cta.label}
                  </LinkButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
      <Section tone="alt" aria-labelledby="compare-title">
        <SectionHeading id="compare-title" title={compare.title} lead={compare.intro} />
        <ComparisonTable />
      </Section>
      <CtaBand title={help.title} cta={help.cta} note={help.text} />
    </>
  );
}
