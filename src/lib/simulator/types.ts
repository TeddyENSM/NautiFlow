import type { BoatType, SeaworthyStatus, TransferMethod } from "@/types/domain";

/** Types du simulateur : purs, sérialisables en JSON. Propriétaire : archi (contrat validé avec ux et marin). */

export type SimMode = Exclude<TransferMethod, "undecided">;
export const SIM_MODES: readonly SimMode[] = ["maritimeDelivery", "cargoTransport", "roadTransport"];

/** adapté / à étudier / peu adapté / non adapté */
export type Fit = "suitable" | "toStudy" | "poor" | "unsuitable";
export type Influence = "low" | "medium" | "strong";
export type Complexity = "low" | "medium" | "high";
/** Délai de préparation qualitatif, jamais une date promise. */
export type Lead = "short" | "standard" | "long" | "toDefine";
export type Access = "port" | "ramp" | "yard" | "unknown";

export interface SimulationInput {
  profile: "individual" | "professional";
  boatType: BoatType;
  lengthM: number;
  beamM?: number;
  draftM?: number;
  displacementT?: number;
  /** Tirant d'air, en mètres. */
  airDraftM?: number;
  seaworthy: SeaworthyStatus;
  /** null = ne sait pas. */
  mastStepped: boolean | null;
  distanceBand: "local" | "regional" | "long";
  departureAccess: Access;
  arrivalAccess: Access;
  season: "low" | "mid" | "high" | "unknown";
  urgency: "none" | "soon" | "urgent";
  insurance: "yes" | "no" | "unknown";
  departurePort?: string;
  arrivalPort?: string;
  flexible?: boolean;
}

export interface BatchBoat extends SimulationInput {
  id: string;
  label?: string;
}

export interface BatchInput {
  recurrence: "oneOff" | "occasional" | "regular";
  /** Libellés libres (chantier, port...). */
  sites: string[];
  boats: BatchBoat[];
}

export interface ModeAssessment {
  mode: SimMode;
  fit: Fit;
  /** Texte français prêt à afficher (catalogue src/content/simulator.ts). */
  reasons: string[];
}

export interface CostFactor {
  id: string;
  label: string;
  influence: Influence;
  why: string;
}

export interface Assessment {
  /** Toujours 3 entrées, ordre de SIM_MODES. */
  modes: ModeAssessment[];
  /** Orientation, pas une décision. */
  recommended: SimMode | null;
  costFactors: CostFactor[];
  complexity: { level: Complexity; reasons: string[] };
  documents: string[];
  checks: string[];
  nextSteps: string[];
  lead: { category: Lead; label: string; note: string };
  exceptionalConvoy: boolean | "toVerify";
  pricing: { calibrated: false; message: string };
}

export interface BatchAssessment {
  summary: {
    count: number;
    byFit: Record<Fit, number>;
    dominantComplexity: Complexity;
    recommendedModes: Record<SimMode, number>;
    recurrenceNote: string;
    points: string[];
  };
  perBoat: Array<{ id: string; label?: string; assessment: Assessment }>;
}
