import type { Metadata } from "next";
import { Suspense } from "react";
import { trackingLabels } from "@/components/tracking/labels";
import { TrackingLookup } from "@/components/tracking/tracking-lookup";
import { Alert } from "@/components/ui/alert";
import { Container } from "@/components/ui/container";
import { demoDisclaimer } from "@/content/demo-data";
import { suivi } from "@/content/site-content";

const { meta, title, intro } = suivi;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: { title: meta.title, description: meta.description, locale: "fr_FR", type: "website" },
};

export default function SuiviPage() {
  return (
    <>
      <div className="bg-ink text-surface" data-on-dark>
        <Container className="py-12 md:py-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">Simulation</p>
          <h1 className="font-display text-4xl font-medium leading-tight md:text-5xl">{title}</h1>
        </Container>
      </div>
      <Container className="grid max-w-4xl gap-8 py-10 md:py-14">
        <Alert kind="warning" title={demoDisclaimer}>
          {intro}
        </Alert>
        <Suspense fallback={<p role="status">{trackingLabels.loading}</p>}>
          <TrackingLookup />
        </Suspense>
      </Container>
    </>
  );
}
