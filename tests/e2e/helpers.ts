import type { Page } from "@playwright/test";

export const ROUTES = [
  "/",
  "/services",
  "/services/convoyage-maritime",
  "/services/transport-maritime",
  "/particuliers",
  "/professionnels",
  "/fonctionnement",
  "/demande-transfert",
  "/suivi",
  "/espace-professionnel-demo",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
  "/conditions-generales",
] as const;

export const PROTOTYPE_BANNER =
  /Prototype de projet entrepreneurial.*simulées/s;

export const STORAGE_KEYS = {
  draft: "nautiflow:draft",
  requests: "nautiflow:demo-requests",
} as const;

/** Libellés regroupés ici : un seul endroit à ajuster si l'UI évolue. */
export const L = {
  next: /^(suivant|continuer)/i,
  back: /^(retour|précédent)/i,
  submit: /envoyer la demande simulée/i,
  clear: /effacer les données de démonstration/i,
  profilePrivate: /particulier/i,
  profilePro: /professionnel/i,
  lastName: /^nom( \*)?$/i,
  firstName: /prénom/i,
  email: /adresse e-?mail/i,
  phone: /^téléphone/i,
  company: /(entreprise|société|raison sociale)/i,
  boatLength: /longueur/i,
  boatBeam: /largeur/i,
  boatDraft: /tirant d.eau/i,
  boatWeight: /masse estimée/i,
  boatType: /type de bateau/i,
  seaworthy: /navigable/i,
  departure: /port de départ/i,
  arrival: /port d.arrivée/i,
  date: /date souhaitée/i,
  methodConvoy: /convoyage maritime/i,
  methodCargo: /transport maritime comme cargaison/i,
  methodRoad: /transport routier/i,
  methodUnsure: /je ne sais pas/i,
};

/** Collecte les requêtes sortantes hors origine. */
export function trackExternalRequests(page: Page, origin: string): string[] {
  const external: string[] = [];
  page.on("request", (req) => {
    const url = req.url();
    if (url.startsWith("data:") || url.startsWith("blob:")) return;
    if (!url.startsWith(origin)) external.push(url);
  });
  return external;
}

export async function dumpStorage(page: Page) {
  return page.evaluate(() => ({
    local: JSON.stringify(Object.fromEntries(Object.entries(localStorage))),
    session: JSON.stringify(Object.fromEntries(Object.entries(sessionStorage))),
  }));
}

/** Routes ajoutées en Mission 3. */
export const M3_ROUTES = [
  "/simulateur",
  "/services/transport-routier",
  "/securite-assurances",
] as const;

/** Pages où aucun montant ni symbole € ne doit apparaître (M3-D1). */
export const NO_PRICE_ROUTES = [
  "/simulateur",
  "/services",
  "/services/convoyage-maritime",
  "/services/transport-maritime",
  "/services/transport-routier",
  "/securite-assurances",
] as const;

/** Montant chiffré : « € », « euro(s) », ou nombre suivi d'une unité monétaire. */
export const PRICE_RE = /€|\beuros?\b|\bEUR\b|\d\s?(?:€|eur)\b|\$\s?\d/i;

/** Formules de promesse et mots interdits (CLAUDE.md). Les négations (« ne … pas garantir ») sont tolérées. */
const FORBIDDEN_PLAIN =
  /sans risque|assuré par nous|100\s?%\s?sécuris|meilleur prix|nos clients|nos skippers|nos partenaires|avis clients|devis instantané|prix à partir de|tracking|sécurisé à 100/gi;
const GUARANTEE = /\bgaranti(?:e|s|es)?\b/gi;

export function findForbidden(text: string): string[] {
  const hits: string[] = [];
  for (const m of text.matchAll(FORBIDDEN_PLAIN)) hits.push(m[0]);
  for (const m of text.matchAll(GUARANTEE)) {
    const before = text.slice(Math.max(0, m.index - 40), m.index);
    if (!/\b(pas|aucun|aucune|ni|non|sans|jamais)\b[^.]*$/i.test(before)) hits.push(text.slice(Math.max(0, m.index - 15), m.index + 20));
  }
  return hits;
}
