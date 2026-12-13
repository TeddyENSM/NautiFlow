import type { Metadata } from "next";
import { ClearDemoDataButton } from "@/components/forms/clear-demo-data-button";
import { LegalDocumentView } from "@/components/sections/legal-document";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(privacyPolicy.meta);

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalDocumentView doc={privacyPolicy}>
      <section className="mt-10 rounded-md bg-surface-alt p-5" aria-labelledby="effacer">
        <h2 id="effacer" className="font-display text-xl font-medium">
          Données de démonstration sur cet appareil
        </h2>
        <p className="mt-2 mb-4">
          Le brouillon du formulaire (dans l&apos;onglet) et les demandes simulées (sans coordonnées, mais avec les ports saisis, les caractéristiques du bateau et les dates) restent dans votre navigateur. Vous pouvez les effacer ici.
        </p>
        <ClearDemoDataButton />
      </section>
    </LegalDocumentView>
  );
}
