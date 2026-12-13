import type { Metadata } from "next";
import { BulletList, ItemGrid, Prose } from "@/components/sections/content-blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Alert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/section";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.securiteAssurances;

export const metadata: Metadata = pageMetadata(p.meta);

export default function SecuriteAssurancesPage() {
  return (
    <>
      <PageHero eyebrow="Confiance" title={p.title} lead={p.lead} />
      <Prose className="pb-0 md:pb-0">
        <Alert kind="warning" title="Prototype" className="max-w-3xl">
          {p.disclaimer}
        </Alert>
      </Prose>
      <Section aria-labelledby="controls-title">
        <SectionHeading id="controls-title" title={p.controls.title} lead={p.controls.intro} />
        <ItemGrid items={p.controls.items} />
        <p className="mt-6 max-w-3xl text-muted">{p.controls.note}</p>
      </Section>
      <Section tone="alt" aria-labelledby="scope-title">
        <SectionHeading id="scope-title" title={p.outOfScope.title} lead={p.outOfScope.intro} />
        <ItemGrid items={p.outOfScope.items} />
      </Section>
      <Section aria-labelledby="framework-title">
        <SectionHeading id="framework-title" title={p.framework.title} lead={p.framework.intro} />
        <ul className="grid gap-4 md:grid-cols-2">
          {p.framework.items.map((it) => (
            <li key={it.title}>
              <Card className="h-full">
                <h3 className="font-display text-lg font-medium">{it.title}</h3>
                <p className="mt-2">{it.text}</p>
                <p className="mt-3 text-sm">
                  Source :{" "}
                  <a
                    href={it.source.href}
                    rel="noopener noreferrer"
                    className="font-bold text-sea-700 underline underline-offset-4"
                  >
                    {it.source.label}
                  </a>
                  <span className="text-muted"> (consulté le {it.source.checkedOn.split("-").reverse().join("/")})</span>
                </p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-muted">{p.framework.note}</p>
        <p className="mt-2 max-w-3xl text-sm text-muted">{p.legalMention}</p>
      </Section>
      <Section tone="alt" aria-labelledby="confirm-title">
        <SectionHeading id="confirm-title" title={p.toConfirm.title} />
        <BulletList bullets={p.toConfirm.bullets} className="max-w-3xl" />
      </Section>
      <CtaBand title="Une question sur votre situation ?" cta={p.cta} />
    </>
  );
}
