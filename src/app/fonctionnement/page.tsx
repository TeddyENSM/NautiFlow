import type { Metadata } from "next";
import { ItemGrid } from "@/components/sections/content-blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-section";
import { Alert } from "@/components/ui/alert";
import { Section, SectionHeading } from "@/components/ui/section";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.fonctionnement;

export const metadata: Metadata = pageMetadata(p.meta);

export default function FonctionnementPage() {
  return (
    <>
      <PageHero eyebrow="Fonctionnement" title={p.title} lead={p.lead} />
      <Section aria-labelledby="steps">
        <SectionHeading id="steps" title="Les huit étapes d'un transfert" />
        <ProcessSteps steps={p.steps} />
        <Alert kind="warning" title="Prototype" className="mt-10 max-w-3xl">
          {p.prototypeNote}
        </Alert>
      </Section>
      <Section tone="alt" aria-labelledby="roles">
        <SectionHeading id="roles" title={p.roles.title} />
        <ItemGrid items={p.roles.items} className="lg:grid-cols-3" />
      </Section>
      <CtaBand title="Prêt à décrire votre bateau ?" cta={p.cta} />
    </>
  );
}
