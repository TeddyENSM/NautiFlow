import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/sections/legal-document";
import { legalNotice } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(legalNotice.meta);

export default function MentionsLegalesPage() {
  return <LegalDocumentView doc={legalNotice} />;
}
