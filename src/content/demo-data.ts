import { statusLabels } from "./form-options";
import { siteConfig } from "./site-config";
import type { DemoRequest, TrackingStep, TransferStatusValue } from "./types";

/**
 * Données de démonstration, entièrement fictives (cahier §3, §5 pages 8 et 9).
 * Aucun nom de personne ni d'entreprise réels : les « clients » sont des désignations
 * génériques. Les ports sont des lieux réels de la zone, cités à titre géographique
 * (aucun partenariat). Les bateaux portent des noms inventés.
 */

export const exampleReference = "NF-DEMO-EXEMPLE";

export const demoDisclaimer = siteConfig.demoNotice;

export const demoRequests: readonly DemoRequest[] = [
  {
    reference: exampleReference,
    fictitious: true,
    customerType: "individual",
    customerLabel: "Particulier fictif (exemple)",
    boat: { name: "Vent d'Exemple", type: "voilier", lengthM: 11.5, beamM: 3.7, draftM: 1.9, displacementT: 7.2, propulsion: "Voile et moteur auxiliaire", seaworthy: "yes" },
    departurePort: "La Trinité-sur-Mer",
    arrivalPort: "La Rochelle",
    requestedDate: "2027-04-15",
    flexibility: "week",
    method: "maritimeDelivery",
    status: "inProgress",
    createdAt: "2026-11-20",
    note: "Exemple fictif utilisé pour la démonstration du suivi.",
  },
  {
    reference: "NF-DEMO-A1B2C3",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Chantier naval fictif A",
    boat: { name: "Écume Démo", type: "bateau-moteur", lengthM: 9.8, beamM: 3.2, draftM: 0.9, displacementT: 5.1, propulsion: "Moteur in-bord", seaworthy: "yes" },
    departurePort: "Lorient",
    arrivalPort: "Les Sables-d'Olonne",
    requestedDate: "2027-03-08",
    flexibility: "month",
    method: "maritimeDelivery",
    status: "scheduled",
    createdAt: "2026-11-05",
  },
  {
    reference: "NF-DEMO-D4E5F6",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Concessionnaire fictif B",
    boat: { name: "Sillage Test", type: "catamaran", lengthM: 12.4, beamM: 6.8, draftM: 1.2, displacementT: 9.5, propulsion: "Voile et moteur auxiliaire", seaworthy: "yes" },
    departurePort: "La Rochelle",
    arrivalPort: "Saint-Malo",
    requestedDate: "2027-05-20",
    flexibility: "flexible",
    method: "undecided",
    status: "technicalReview",
    createdAt: "2026-12-01",
  },
  {
    reference: "NF-DEMO-G7H8J9",
    fictitious: true,
    customerType: "individual",
    customerLabel: "Particulier fictif C",
    boat: { name: "Maré Factice", type: "voilier", lengthM: 8.9, beamM: 3.0, draftM: 1.5, displacementT: 3.8, propulsion: "Voile", seaworthy: "no" },
    departurePort: "Concarneau",
    arrivalPort: "Pornic",
    requestedDate: "2027-02-12",
    flexibility: "month",
    method: "cargoTransport",
    status: "providerSearch",
    createdAt: "2026-11-18",
    note: "Bateau ne naviguant pas : transport embarqué à étudier.",
  },
  {
    reference: "NF-DEMO-K2L3M4",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Courtier fictif D",
    boat: { name: "Horizon Maquette", type: "yacht", lengthM: 16.2, beamM: 4.6, draftM: 1.6, displacementT: 18.0, propulsion: "Moteur in-bord", seaworthy: "uncertain" },
    departurePort: "Brest",
    arrivalPort: "Saint-Nazaire",
    requestedDate: "2027-03-30",
    flexibility: "week",
    method: "undecided",
    status: "submitted",
    createdAt: "2026-12-10",
  },
  {
    reference: "NF-DEMO-N5P6Q7",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Chantier naval fictif A",
    boat: { name: "Cap Illustratif", type: "voilier", lengthM: 13.1, beamM: 4.1, draftM: 2.1, displacementT: 10.4, propulsion: "Voile et moteur auxiliaire", seaworthy: "yes" },
    departurePort: "Saint-Nazaire",
    arrivalPort: "Lorient",
    requestedDate: "2026-10-14",
    flexibility: "week",
    method: "maritimeDelivery",
    status: "completed",
    createdAt: "2026-09-12",
  },
  {
    reference: "NF-DEMO-R8S9T2",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Concessionnaire fictif B",
    boat: { name: "Embrun Fictif", type: "bateau-moteur", lengthM: 7.6, beamM: 2.6, draftM: 0.7, displacementT: 2.4, propulsion: "Moteur hors-bord", seaworthy: "yes" },
    departurePort: "Les Sables-d'Olonne",
    arrivalPort: "La Rochelle",
    requestedDate: "2026-11-03",
    flexibility: "exact",
    method: "maritimeDelivery",
    status: "completed",
    createdAt: "2026-10-02",
  },
  {
    reference: "NF-DEMO-U3V4W5",
    fictitious: true,
    customerType: "individual",
    customerLabel: "Particulier fictif E",
    boat: { name: "Aube Simulée", type: "catamaran", lengthM: 10.7, beamM: 5.9, draftM: 0.9, displacementT: 6.3, propulsion: "Moteur in-bord", seaworthy: "uncertain" },
    departurePort: "Saint-Gilles-Croix-de-Vie",
    arrivalPort: "Lorient",
    requestedDate: "2027-06-05",
    flexibility: "flexible",
    method: "cargoTransport",
    status: "technicalReview",
    createdAt: "2026-12-04",
  },
  {
    reference: "NF-DEMO-X6Y7Z8",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Port de plaisance fictif F",
    boat: { name: "Rade Imaginaire", type: "voilier", lengthM: 9.2, beamM: 3.1, draftM: 1.6, displacementT: 4.6, propulsion: "Voile et moteur auxiliaire", seaworthy: "yes" },
    departurePort: "Pornic",
    arrivalPort: "Saint-Malo",
    requestedDate: "2027-04-02",
    flexibility: "month",
    method: "maritimeDelivery",
    status: "scheduled",
    createdAt: "2026-11-27",
  },
  {
    reference: "NF-DEMO-B9C2D3",
    fictitious: true,
    customerType: "individual",
    customerLabel: "Particulier fictif G",
    boat: { name: "Galet Modèle", type: "bateau-moteur", lengthM: 8.4, beamM: 2.9, draftM: 0.8, displacementT: 3.1, propulsion: "Moteur in-bord", seaworthy: "yes" },
    departurePort: "Saint-Malo",
    arrivalPort: "Concarneau",
    requestedDate: "2026-12-05",
    flexibility: "exact",
    method: "maritimeDelivery",
    status: "cancelled",
    createdAt: "2026-11-10",
    note: "Demande fictive annulée.",
  },
  {
    reference: "NF-DEMO-E4F5G6",
    fictitious: true,
    customerType: "professional",
    customerLabel: "Loueur fictif H",
    boat: { name: "Bise Démonstrative", type: "catamaran", lengthM: 11.9, beamM: 6.2, draftM: 1.1, displacementT: 8.8, propulsion: "Voile et moteur auxiliaire", seaworthy: "yes" },
    departurePort: "La Rochelle",
    arrivalPort: "La Trinité-sur-Mer",
    requestedDate: "2027-01-18",
    flexibility: "week",
    method: "maritimeDelivery",
    status: "inProgress",
    createdAt: "2026-12-02",
  },
];

/** Frise de suivi : six étapes du cahier (page 8). */
export const trackingSteps: readonly TrackingStep[] = [
  { status: "submitted", label: statusLabels.submitted, description: "La demande simulée est enregistrée." },
  { status: "technicalReview", label: statusLabels.technicalReview, description: "Analyse des caractéristiques du bateau et du trajet." },
  { status: "providerSearch", label: statusLabels.providerSearch, description: "Recherche d'un prestataire indépendant adapté (simulée)." },
  { status: "scheduled", label: statusLabels.scheduled, description: "Dates et modalités convenues (simulées)." },
  { status: "inProgress", label: statusLabels.inProgress, description: "Le transfert est en cours (simulé, sans position GPS)." },
  { status: "completed", label: statusLabels.completed, description: "Réception du bateau et état des lieux (simulés)." },
];

const normalise = (reference: string): string => reference.trim().toUpperCase();

export function getDemoRequest(reference: string): DemoRequest | undefined {
  const wanted = normalise(reference);
  return demoRequests.find((request) => request.reference === wanted);
}

/** Index de l'étape courante dans la frise, ou -1 pour une demande annulée. */
export function trackingStepIndex(status: TransferStatusValue): number {
  return trackingSteps.findIndex((step) => step.status === status);
}

const PREPARING: readonly TransferStatusValue[] = ["submitted", "technicalReview", "providerSearch", "scheduled"];

export function dashboardStats(requests: readonly DemoRequest[] = demoRequests) {
  return {
    total: requests.length,
    preparing: requests.filter((r) => PREPARING.includes(r.status)).length,
    inProgress: requests.filter((r) => r.status === "inProgress").length,
    completed: requests.filter((r) => r.status === "completed").length,
    cancelled: requests.filter((r) => r.status === "cancelled").length,
  };
}
