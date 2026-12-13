import type { Access, Complexity, Fit, Influence, SimMode } from "@/lib/simulator";

/**
 * Libellés d'interface du simulateur (micro-libellés, titres de blocs, options de questions).
 * Les textes métier du bilan (raisons, facteurs, documents, points à vérifier, délais)
 * viennent du moteur, donc de src/content/simulator.ts (marin).
 * Les formulations d'options ci-dessous sont à relire par marin.
 */

import {
  complexityLabels as catalogComplexity,
  fitLabels as catalogFit,
  influenceLabels as catalogInfluence,
  modeLabels as catalogModes,
  simulatorNotices,
  simulatorPage,
  simulatorQuestions as q,
} from "@/content/simulator";

export const DISCLAIMER = simulatorNotices.permanent;
export const PRICING_NOTICE = simulatorNotices.pricing;
export const resultTitles = simulatorPage.resultTitles;

export const modeLabels: Record<SimMode, string> = catalogModes;
export const fitLabels: Record<Fit, string> = catalogFit;
export const influenceLabels: Record<Influence, string> = catalogInfluence;
export const complexityLabels: Record<Complexity, string> = catalogComplexity;

export const convoyLabels = {
  true: "Probable, à vérifier auprès du transporteur",
  toVerify: "À vérifier",
  false: "Non identifié à ce stade",
} as const;

export type Option = { value: string; label: string; description?: string };

/** Options des questions : source unique src/content/simulator.ts (le « hint » devient la description). */
const opts = (list: ReadonlyArray<{ value: string; label: string; hint?: string }>): Option[] =>
  list.map((o) => ({ value: o.value, label: o.label, description: o.hint }));

export const boatTypeOptions = opts(q.boatType.options);
export const seaworthyOptions = opts(q.seaworthy.options);
export const mastOptions = opts(q.mastStepped.options);
export const distanceOptions = opts(q.distanceBand.options);
export const accessOptions = opts(q.departureAccess.options);
export const seasonOptions = opts(q.season.options);
export const urgencyOptions = opts(q.urgency.options);
export const insuranceOptions = opts(q.insurance.options);
export const recurrenceOptions = opts(q.recurrence.options);

export const accessLabelOf = (a: Access) => accessOptions.find((o) => o.value === a)?.label ?? a;
export const labelOf = (options: Option[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

export const individualSteps = [
  { id: "bateau", title: "Votre bateau" },
  { id: "trajet", title: "Mât et trajet" },
  { id: "sites", title: "Départ et arrivée" },
  { id: "calendrier", title: "Calendrier et assurance" },
] as const;

export const proSteps = [
  { id: "lot", title: "Votre lot" },
  { id: "bateaux", title: "Les bateaux" },
  { id: "trajet", title: "Trajet et calendrier" },
] as const;
