import { Check } from "lucide-react";
import type { Metadata } from "next";
import { HeroIllustration, Pattern, ServiceIllustration, ZoneMap } from "@/components/brand";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSteps } from "@/components/sections/process-section";
import { ItemGrid } from "@/components/sections/content-blocks";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeading } from "@/components/ui/section";
import { siteConfig } from "@/content/site-config";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const home = pages.home;

export const metadata: Metadata = pageMetadata(home.meta);

export default function HomePage() {
  const { hero, solutions, howItWorks, audiences, zone, why, finalCta } = home;
  return (
    <>
      <div className="relative overflow-hidden bg-ink text-surface" data-on-dark>
        <Pattern kind="graticule" className="absolute inset-0 text-sea-500/15" />
        <Container className="relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">
              Façade Atlantique · Bretagne → La Rochelle
            </p>
            <h1 className="font-display text-4xl font-medium leading-[1.1] md:text-6xl">{hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-surface/90">{hero.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href={hero.primaryCta.href}>{hero.primaryCta.label}</LinkButton>
              <LinkButton href={hero.secondaryCta.href} variant="secondary" onDark>
                {hero.secondaryCta.label}
              </LinkButton>
            </div>
          </div>
          <HeroIllustration title={hero.visualAlt} className="mx-auto max-w-lg" />
        </Container>
      </div>

      <Section aria-labelledby="solutions-title">
        <SectionHeading id="solutions-title" title={solutions.title} lead={solutions.intro} />
        <div className="grid gap-6 lg:grid-cols-2">
          {solutions.cards.map((card) => (
            <Card key={card.id} className="flex flex-col p-0">
              <ServiceIllustration
                kind={card.id === "convoyage" ? "convoyage" : "cargaison"}
                className="w-full rounded-t-md bg-surface-alt"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-medium">{card.title}</h3>
                <p className="mt-3">{card.text}</p>
                <ul className="mt-4 space-y-1.5">
                  {card.situations.map((s) => (
                    <li key={s} className="flex gap-3">
                      <Check aria-hidden className="mt-1 size-5 shrink-0 text-sea-600" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <LinkButton href={card.cta.href} variant="secondary">
                    {card.cta.label}
                  </LinkButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="alt" aria-labelledby="how-title">
        <SectionHeading id="how-title" title={howItWorks.title} lead={howItWorks.intro} />
        <ProcessSteps steps={howItWorks.steps} />
        <div className="mt-8">
          <LinkButton href={howItWorks.cta.href} variant="ghost">
            {howItWorks.cta.label}
          </LinkButton>
        </div>
      </Section>

      <Section aria-labelledby="audiences-title">
        <SectionHeading id="audiences-title" title={audiences.title} />
        <div className="grid gap-6 md:grid-cols-2">
          {audiences.cards.map((card) => (
            <Card key={card.id}>
              <h3 className="font-display text-2xl font-medium">{card.title}</h3>
              <p className="mt-3">{card.text}</p>
              <ul className="mt-4 space-y-1.5">
                {card.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-sea-600" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <LinkButton href={card.cta.href} variant="secondary">
                  {card.cta.label}
                </LinkButton>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="alt" aria-labelledby="zone-title">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="zone-title" title={zone.title} lead={zone.text} className="mb-6" />
            <p>{zone.note}</p>
            <p className="mt-4 text-sm text-muted">{siteConfig.zone.disclaimer}</p>
          </div>
          <ZoneMap className="mx-auto w-full max-w-lg" />
        </div>
      </Section>

      <Section aria-labelledby="why-title">
        <SectionHeading id="why-title" title={why.title} />
        <ItemGrid items={why.items} className="lg:grid-cols-4" />
      </Section>

      <CtaBand title={finalCta.title} cta={finalCta.cta} note={finalCta.note} />
    </>
  );
}
