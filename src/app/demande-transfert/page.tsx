import type { Metadata } from "next";
import { TransferForm } from "@/components/forms/transfer-form";
import { Container } from "@/components/ui/container";
import { pages } from "@/content/site-content";

const { meta, title, intro } = pages.demandeTransfert;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: { title: meta.title, description: meta.description, locale: "fr_FR", type: "website" },
};

export default function DemandeTransfertPage() {
  return (
    <>
      <div className="bg-ink text-surface" data-on-dark>
        <Container className="py-12 md:py-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">Simulation</p>
          <h1 className="font-display text-4xl font-medium leading-tight md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-surface/90">{intro}</p>
        </Container>
      </div>
      <Container className="max-w-3xl py-10 md:py-14">
        <TransferForm />
      </Container>
    </>
  );
}
