import type { Metadata } from "next";
import { BulletList, ItemGrid } from "@/components/sections/content-blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-section";
import { Alert } from "@/components/ui/alert";
import { Section, SectionHeading } from "@/components/ui/section";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.particuliers;

export const metadata: Metadata = pageMetadata(p.meta);

export default function ParticuliersPage() {
  return (
    <>
      <PageHero eyebrow="Particuliers" title={p.title} lead={p.lead} cta={p.cta} />
      <Section aria-labelledby="situations">
        <SectionHeading id="situations" title={p.situations.title} />
        <ItemGrid items={p.situations.items} className="lg:grid-cols-3" />
      </Section>
      <Section tone="alt" aria-labelledby="process">
        <SectionHeading id="process" title={p.process.title} />
        <ProcessSteps steps={p.process.steps} />
      </Section>
      <Section aria-label="Informations et documents">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title={p.informations.title} className="mb-6" />
            <BulletList bullets={p.informations.bullets} />
          </div>
          <div>
            <SectionHeading title={p.documents.title} lead={p.documents.intro} className="mb-6" />
            <BulletList bullets={p.documents.bullets} />
            <Alert kind="info" title="À noter" className="mt-6">
              {p.documents.note}
            </Alert>
          </div>
        </div>
      </Section>
      <CtaBand title="Votre bateau doit changer de port ?" cta={p.cta} />
    </>
  );
}
