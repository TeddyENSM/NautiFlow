import type { BatchBoat, BatchInput, SimulationInput } from "@/lib/simulator";
import type { BoatType, SeaworthyStatus } from "@/types/domain";
import { parsePositiveNumber } from "@/lib/validation/transfer-request";
import type { Errors } from "./wizard-shell";

/** Valeurs de formulaire (chaînes) et conversion vers les entrées du moteur. */

export type TripValues = {
  distanceBand: string;
  departureAccess: string;
  arrivalAccess: string;
  season: string;
  urgency: string;
  insurance: string;
};

export type BoatValues = {
  boatType: string;
  lengthM: string;
  beamM: string;
  seaworthy: string;
  mast: string;
};

export type IndividualValues = BoatValues &
  TripValues & { departurePort: string; arrivalPort: string; flexible: boolean };

export const emptyIndividual: IndividualValues = {
  boatType: "",
  lengthM: "",
  beamM: "",
  seaworthy: "",
  mast: "",
  distanceBand: "",
  departureAccess: "unknown",
  arrivalAccess: "unknown",
  season: "unknown",
  urgency: "none",
  insurance: "unknown",
  departurePort: "",
  arrivalPort: "",
  flexible: false,
};

export type ProBoat = BoatValues & { id: string; label: string };
export type ProValues = {
  recurrence: string;
  sites: string[];
  boats: ProBoat[];
  trip: TripValues;
};

let counter = 0;
export const newBoatId = () => `b${Date.now().toString(36)}${(counter++).toString(36)}`;
export const emptyBoat = (): ProBoat => ({ id: newBoatId(), label: "", boatType: "", lengthM: "", beamM: "", seaworthy: "", mast: "" });

export const emptyPro = (): ProValues => ({
  recurrence: "",
  sites: [""],
  boats: [emptyBoat()],
  trip: {
    distanceBand: "",
    departureAccess: "unknown",
    arrivalAccess: "unknown",
    season: "unknown",
    urgency: "none",
    insurance: "unknown",
  },
});

const mastValue = (m: string): boolean | null => (m === "yes" ? true : m === "no" ? false : null);

function validateBoat(v: BoatValues, prefix: string, where: string): Errors {
  const e: Errors = {};
  if (!v.boatType) e[`${prefix}boatType`] = `${where}Choisissez le type de bateau.`;
  const len = parsePositiveNumber(v.lengthM);
  if (len === null) e[`${prefix}lengthM`] = `${where}Indiquez la longueur en mètres (nombre positif).`;
  if (v.beamM.trim() && parsePositiveNumber(v.beamM) === null) e[`${prefix}beamM`] = `${where}La largeur doit être un nombre positif.`;
  if (!v.seaworthy) e[`${prefix}seaworthy`] = `${where}Indiquez si le bateau navigue.`;
  if (!v.mast) e[`${prefix}mast`] = `${where}Indiquez si le mât est dressé.`;
  return e;
}

export function validateIndividual(step: number, v: IndividualValues): Errors {
  if (step === 1) {
    const e = validateBoat(v, "", "");
    delete e.mast;
    return e;
  }
  if (step === 2) {
    const e: Errors = {};
    if (!v.mast) e.mast = "Indiquez si le mât est dressé.";
    if (!v.distanceBand) e.distanceBand = "Choisissez la distance du trajet.";
    return e;
  }
  return {};
}

export function toIndividualInput(v: IndividualValues): SimulationInput {
  return {
    profile: "individual",
    boatType: v.boatType as BoatType,
    lengthM: parsePositiveNumber(v.lengthM) ?? 0,
    beamM: parsePositiveNumber(v.beamM) ?? undefined,
    seaworthy: v.seaworthy as SeaworthyStatus,
    mastStepped: mastValue(v.mast),
    distanceBand: v.distanceBand as SimulationInput["distanceBand"],
    departureAccess: v.departureAccess as SimulationInput["departureAccess"],
    arrivalAccess: v.arrivalAccess as SimulationInput["arrivalAccess"],
    season: v.season as SimulationInput["season"],
    urgency: v.urgency as SimulationInput["urgency"],
    insurance: v.insurance as SimulationInput["insurance"],
    departurePort: v.departurePort.trim() || undefined,
    arrivalPort: v.arrivalPort.trim() || undefined,
    flexible: v.flexible || undefined,
  };
}

export function validatePro(step: number, v: ProValues): Errors {
  if (step === 1) {
    return v.recurrence ? {} : { recurrence: "Indiquez la récurrence du lot." };
  }
  if (step === 2) {
    const e: Errors = {};
    v.boats.forEach((b, i) => Object.assign(e, validateBoat(b, `${b.id}-`, `Bateau ${i + 1} : `)));
    return e;
  }
  if (step === 3) {
    return v.trip.distanceBand ? {} : { distanceBand: "Choisissez la distance du trajet." };
  }
  return {};
}

export function toBatchInput(v: ProValues): BatchInput {
  const t = v.trip;
  return {
    recurrence: v.recurrence as BatchInput["recurrence"],
    sites: v.sites.map((s) => s.trim()).filter(Boolean),
    boats: v.boats.map((b, i): BatchBoat => ({
      id: b.id,
      label: b.label.trim() || `Bateau ${i + 1}`,
      profile: "professional",
      boatType: b.boatType as BoatType,
      lengthM: parsePositiveNumber(b.lengthM) ?? 0,
      beamM: parsePositiveNumber(b.beamM) ?? undefined,
      seaworthy: b.seaworthy as SeaworthyStatus,
      mastStepped: mastValue(b.mast),
      distanceBand: t.distanceBand as SimulationInput["distanceBand"],
      departureAccess: t.departureAccess as SimulationInput["departureAccess"],
      arrivalAccess: t.arrivalAccess as SimulationInput["arrivalAccess"],
      season: t.season as SimulationInput["season"],
      urgency: t.urgency as SimulationInput["urgency"],
      insurance: t.insurance as SimulationInput["insurance"],
    })),
  };
}

/** Reconstitue des valeurs de formulaire depuis une entrée enregistrée (pour « Modifier mes réponses »). */
export function fromIndividualInput(i: SimulationInput): IndividualValues {
  const s = (n?: number) => (n === undefined ? "" : String(n).replace(".", ","));
  return {
    boatType: i.boatType,
    lengthM: s(i.lengthM),
    beamM: s(i.beamM),
    seaworthy: i.seaworthy,
    mast: i.mastStepped === true ? "yes" : i.mastStepped === false ? "no" : "unknown",
    distanceBand: i.distanceBand,
    departureAccess: i.departureAccess,
    arrivalAccess: i.arrivalAccess,
    season: i.season,
    urgency: i.urgency,
    insurance: i.insurance,
    departurePort: i.departurePort ?? "",
    arrivalPort: i.arrivalPort ?? "",
    flexible: !!i.flexible,
  };
}

export function fromBatchInput(b: BatchInput): ProValues {
  const first = b.boats[0];
  const s = (n?: number) => (n === undefined ? "" : String(n).replace(".", ","));
  return {
    recurrence: b.recurrence,
    sites: b.sites.length ? b.sites : [""],
    boats: b.boats.map((x) => ({
      id: x.id,
      label: x.label ?? "",
      boatType: x.boatType,
      lengthM: s(x.lengthM),
      beamM: s(x.beamM),
      seaworthy: x.seaworthy,
      mast: x.mastStepped === true ? "yes" : x.mastStepped === false ? "no" : "unknown",
    })),
    trip: first
      ? {
          distanceBand: first.distanceBand,
          departureAccess: first.departureAccess,
          arrivalAccess: first.arrivalAccess,
          season: first.season,
          urgency: first.urgency,
          insurance: first.insurance,
        }
      : emptyPro().trip,
  };
}
