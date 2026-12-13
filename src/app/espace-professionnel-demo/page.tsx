import type { Metadata } from "next";
import { RequestsDashboard } from "@/components/dashboard/requests-dashboard";
import { Alert } from "@/components/ui/alert";
import { Container } from "@/components/ui/container";
import { dashboardStats, demoDisclaimer, demoRequests } from "@/content/demo-data";
import { espaceProDemo } from "@/content/site-content";

const { meta, title, intro, noAuth } = espaceProDemo;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  robots: { index: false, follow: true },
  openGraph: { title: meta.title, description: meta.description, locale: "fr_FR", type: "website" },
};

export default function EspaceProfessionnelDemoPage() {
  const { total, preparing, inProgress, completed } = dashboardStats();
  return (
    <>
      <div className="bg-ink text-surface" data-on-dark>
        <Container className="py-12 md:py-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">Maquette</p>
          <h1 className="font-display text-4xl font-medium leading-tight md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-surface/90">{intro}</p>
        </Container>
      </div>
      <Container className="grid gap-10 py-10 md:py-14">
        <Alert kind="warning" title={demoDisclaimer}>
          {noAuth}
        </Alert>
        <RequestsDashboard requests={demoRequests} stats={{ total, preparing, inProgress, completed }} />
      </Container>
    </>
  );
}
