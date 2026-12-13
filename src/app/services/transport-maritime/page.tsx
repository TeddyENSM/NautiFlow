import type { Metadata } from "next";
import { ServiceIllustration } from "@/components/brand";
import { ContentSections, Prose } from "@/components/sections/content-blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { Alert } from "@/components/ui/alert";
import { Section, SectionHeading } from "@/components/ui/section";
import { faqForService, getFaqSubset } from "@/content/faq";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.transport;

export const metadata: Metadata = pageMetadata(p.meta);

export default function TransportPage() {
  return (
    <>
      <PageHero eyebrow="Service" title={p.title} lead={p.lead} cta={p.cta} />
      <Prose>
        <Alert kind="warning" title="Une étude pour chaque demande" className="mb-10 max-w-3xl">
          {p.disclaimer} {p.studyNote}
        </Alert>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <ContentSections sections={p.sections} />
          <aside aria-label="Schéma du transport embarqué" className="hidden lg:block">
            <ServiceIllustration kind="cargaison" className="sticky top-28 w-full rounded-md bg-surface-alt" />
          </aside>
        </div>
      </Prose>
      <Section tone="alt" aria-labelledby="faq-title">
        <SectionHeading id="faq-title" title="Questions fréquentes" />
        <FaqList entries={getFaqSubset(faqForService.transport)} />
      </Section>
      <CtaBand title="Un bateau à transporter ?" cta={p.cta} />
    </>
  );
}
