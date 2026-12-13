import type { Metadata } from "next";
import type { PageMeta } from "@/content/types";

/** Métadonnées d'une page : titre, description, Open Graph. L'URL canonique reste à définir (siteUrl : [À compléter]). */
export function pageMetadata(meta: PageMeta): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description, locale: "fr_FR", type: "website" },
  };
}
