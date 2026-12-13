import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { Alert } from "@/components/ui/alert";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/content/site-config";
import { pages } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

const p = pages.contact;

export const metadata: Metadata = pageMetadata(p.meta);

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero eyebrow="Contact" title={p.title} lead={p.intro} />
      <Section className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <ContactForm />
          <aside aria-labelledby="coord-title" className="space-y-6">
            <div>
              <h2 id="coord-title" className="font-display text-2xl font-medium">
                {p.coordinatesTitle}
              </h2>
              <dl className="mt-3 space-y-2">
                <div>
                  <dt className="text-sm font-bold text-muted">E-mail</dt>
                  <dd>{contact.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-muted">Téléphone</dt>
                  <dd>{contact.phone}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-muted">Adresse</dt>
                  <dd>{contact.address}</dd>
                </div>
              </dl>
              <p className="mt-3 text-sm text-muted">{contact.note}</p>
            </div>
            <Alert kind="info" title="Périmètre">
              {p.perimeter}
            </Alert>
          </aside>
        </div>
      </Section>
    </>
  );
}
