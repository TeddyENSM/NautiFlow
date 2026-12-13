import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/sections/legal-document";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(terms.meta);

export default function ConditionsGeneralesPage() {
  return <LegalDocumentView doc={terms} />;
}
