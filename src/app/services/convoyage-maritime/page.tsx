import type { Metadata } from "next";
import { ServiceIllustration } from "@/components/brand";
import { ContentSections, Prose } from "@/components/sections/content-blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-section";
import { Alert } from "@/components/ui/alert";
import { Section, SectionHeading } from "@/components/ui/section";
import { faqForService, getFaqSubset } from "@/content/faq";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.convoyage;

export const metadata: Metadata = pageMetadata(p.meta);

export default function ConvoyagePage() {
  return (
    <>
      <PageHero eyebrow="Service" title={p.title} lead={p.lead} cta={p.cta} />
      <Prose>
        <Alert kind="warning" title="Aucune garantie" className="mb-10 max-w-3xl">
          {p.disclaimer}
        </Alert>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <ContentSections sections={p.sections} />
          <aside aria-label="Schéma du convoyage" className="hidden lg:block">
            <ServiceIllustration kind="convoyage" className="sticky top-28 w-full rounded-md bg-surface-alt" />
          </aside>
        </div>
      </Prose>
      <Section tone="alt" aria-labelledby="deroulement">
        <SectionHeading id="deroulement" title={p.process.title} />
        <ProcessSteps steps={p.process.steps} />
      </Section>
      <Section aria-labelledby="faq-title">
        <SectionHeading id="faq-title" title="Questions fréquentes" />
        <FaqList entries={getFaqSubset(faqForService.convoyage)} />
      </Section>
      <CtaBand title="Un bateau à convoyer ?" cta={p.cta} />
    </>
  );
}
