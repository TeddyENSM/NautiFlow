/**
 * URL de base du site (métadonnées, sitemap, robots).
 * Définie par NEXT_PUBLIC_SITE_URL ; repli local. Aucun domaine n'est supposé.
 */
function normalize(raw: string | undefined): string {
  const fallback = "http://localhost:3000";
  if (!raw || !raw.trim()) return fallback;
  try {
    return new URL(raw.trim()).origin;
  } catch {
    return fallback;
  }
}

export const siteUrl = normalize(process.env.NEXT_PUBLIC_SITE_URL);
