import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Routes publiques indexables. /espace-professionnel-demo est volontairement absente (démonstration). */
const routes = [
  "/",
  "/services",
  "/services/convoyage-maritime",
  "/services/transport-maritime",
  "/services/transport-routier",
  "/securite-assurances",
  "/simulateur",
  "/particuliers",
  "/professionnels",
  "/fonctionnement",
  "/demande-transfert",
  "/suivi",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
  "/conditions-generales",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : 0.7,
  }));
}
