import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { SimulatorApp } from "@/components/simulator/simulator-app";
import { pageMetadata } from "@/lib/seo";
import { simulatorNotices } from "@/content/simulator";

const meta = {
  title: "Simulateur d'orientation",
  description:
    "Comparez convoyage maritime, transport maritime comme cargaison et transport routier pour votre bateau. Bilan d'orientation indicatif, sans prix.",
};

export const metadata: Metadata = pageMetadata(meta);

export default function SimulateurPage() {
  return (
    <>
      <PageHero
        eyebrow="Simulateur"
        title="Simulateur d'orientation"
        lead={`Répondez à quelques questions pour comparer les trois modes de transfert. ${simulatorNotices.permanent}.`}
      />
      <Section tone="alt" className="py-10 md:py-14" aria-label="Simulateur">
        <SimulatorApp />
      </Section>
    </>
  );
}
