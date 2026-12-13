import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { commonCtas } from "@/content/site-content";
import { faqEntries, faqMeta } from "@/content/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(faqMeta);

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions fréquentes" lead="Réponses prudentes : chaque situation est étudiée au cas par cas." />
      <Section className="py-12 md:py-16" containerClassName="max-w-3xl">
        <FaqList entries={faqEntries} />
      </Section>
      <CtaBand title="Une autre question ?" cta={commonCtas.requestStudy} />
    </>
  );
}
