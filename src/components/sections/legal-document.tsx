import { Alert } from "@/components/ui/alert";
import { Container } from "@/components/ui/container";
import type { LegalDocument } from "@/content/types";
import { BulletList } from "./content-blocks";
import { PageHero } from "./page-hero";

/** Modèle juridique : statut « à compléter » visible, champs manquants listés. */
export function LegalDocumentView({ doc, children }: { doc: LegalDocument; children?: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Informations légales" title={doc.title} />
      <Container className="max-w-3xl py-12 md:py-16">
        <Alert kind="warning" title="Modèle à compléter" className="mb-10">
          {doc.status}
        </Alert>
        <div className="space-y-10">
          {doc.blocks.map((b) => (
            <section key={b.heading}>
              <h2 className="font-display text-2xl font-medium">{b.heading}</h2>
              {b.paragraphs.map((p) => (
                <p key={p} className="mt-3">
                  {p}
                </p>
              ))}
              {b.bullets ? <BulletList bullets={b.bullets} className="mt-4" /> : null}
              {b.missing ? (
                <dl className="mt-4 divide-y divide-sea-700/10 rounded-md border border-sea-700/15 bg-white">
                  {b.missing.map((m) => (
                    <div key={m} className="px-4 py-2 sm:grid sm:grid-cols-3">
                      <dt className="font-bold">{m}</dt>
                      <dd className="text-warning-text sm:col-span-2">[À compléter]</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </section>
          ))}
        </div>
        {children}
      </Container>
    </>
  );
}
