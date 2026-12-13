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

const p = pages.transportRoutier;

export const metadata: Metadata = pageMetadata(p.meta);

export default function TransportRoutierPage() {
  return (
    <>
      <PageHero eyebrow="Service" title={p.title} lead={p.lead} cta={p.cta} />
      <Prose>
        <Alert kind="warning" title="Une étude pour chaque demande" className="mb-10 max-w-3xl">
          {p.disclaimer} {p.studyNote}
        </Alert>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <ContentSections sections={p.sections} />
          <aside aria-label="Schéma du transport routier" className="hidden lg:block">
            <ServiceIllustration kind="route" className="sticky top-28 w-full rounded-md bg-surface-alt" />
          </aside>
        </div>
        <section aria-labelledby="sources-title" className="mt-12 max-w-3xl">
          <h2 id="sources-title" className="font-display text-2xl font-medium">
            Sources officielles
          </h2>
          <ul className="mt-4 space-y-2">
            {p.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener noreferrer" className="font-bold text-sea-700 underline underline-offset-4">
                  {s.label}
                </a>
                <span className="text-muted"> (consulté le {s.checkedOn.split("-").reverse().join("/")})</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{p.legalMention}</p>
        </section>
      </Prose>
      <Section tone="alt" aria-labelledby="faq-title">
        <SectionHeading id="faq-title" title="Questions fréquentes" />
        <FaqList entries={getFaqSubset(faqForService.road)} />
      </Section>
      <CtaBand title="Un bateau à transporter par la route ?" cta={p.cta} />
    </>
  );
}
