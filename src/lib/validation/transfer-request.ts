import {
  boatTypeOptions,
  conditionOptions,
  flexibilityOptions,
  formBounds,
  formMessages,
  propulsionOptions,
  seaworthyOptions,
  transferMethodOptions,
} from "@/content/form-options";

/**
 * Validation pure de la demande de transfert (aucune dépendance, réutilisable côté serveur).
 * Toutes les valeurs de formulaire sont des chaînes ; les erreurs sont indexées par id de champ.
 */

export type FormValues = {
  customerType: string;
  firstName: string;
  lastName: string;
  companyName: string;
  email: string;
  phone: string;
  boatType: string;
  boatName: string;
  lengthM: string;
  beamM: string;
  draftM: string;
  displacementT: string;
  propulsion: string;
  condition: string;
  seaworthy: string;
  departurePort: string;
  arrivalPort: string;
  requestedDate: string;
  flexibility: string;
  specifics: string;
  comments: string;
  method: string;
};

export type FieldErrors = Partial<Record<keyof FormValues, string>>;

export const emptyValues: FormValues = {
  customerType: "",
  firstName: "",
  lastName: "",
  companyName: "",
  email: "",
  phone: "",
  boatType: "",
  boatName: "",
  lengthM: "",
  beamM: "",
  draftM: "",
  displacementT: "",
  propulsion: "",
  condition: "",
  seaworthy: "",
  departurePort: "",
  arrivalPort: "",
  requestedDate: "",
  flexibility: "",
  specifics: "",
  comments: "",
  method: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL.test(value.trim());
}

/** Accepte la virgule décimale. Retourne null si absent, non numérique ou <= 0. */
export function parsePositiveNumber(value: string): number | null {
  const v = value.trim().replace(",", ".");
  if (v === "" || !/^\d+(\.\d+)?$/.test(v)) return null;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Vrai si la valeur appartient à la liste fermée (liste blanche, indispensable côté serveur). */
export function isOneOf(options: ReadonlyArray<{ value: string }>, value: string): boolean {
  return options.some((o) => o.value === value);
}

/** Vérifie que la date AAAA-MM-JJ existe réellement (aller-retour UTC). */
export function isRealDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}

function required(v: string) {
  return v.trim() === "";
}

function checkNumber(
  value: string,
  label: string,
  bounds: { min: number; max: number },
  unit: string,
  isRequired: boolean,
): string | undefined {
  if (value.trim() === "") return isRequired ? `${label} : indiquez une valeur.` : undefined;
  const n = parsePositiveNumber(value);
  if (n === null) return `${label} : saisissez un nombre positif (ex. 9,5).`;
  if (n < bounds.min || n > bounds.max) {
    return `${label} : la valeur doit être comprise entre ${String(bounds.min).replace(".", ",")} et ${bounds.max} ${unit}.`;
  }
  return undefined;
}

export function validateStep(step: 1 | 2 | 3 | 4, v: FormValues): FieldErrors {
  const e: FieldErrors = {};
  if (step === 1) {
    if (v.customerType !== "individual" && v.customerType !== "professional") {
      e.customerType = "Choisissez votre profil.";
    }
    if (required(v.firstName)) e.firstName = "Indiquez votre prénom.";
    else if (v.firstName.length > 100) e.firstName = "Prénom trop long (100 caractères maximum).";
    if (required(v.lastName)) e.lastName = "Indiquez votre nom.";
    else if (v.lastName.length > 100) e.lastName = "Nom trop long (100 caractères maximum).";
    if (v.customerType === "professional" && required(v.companyName)) {
      e.companyName = "Indiquez le nom de votre entreprise.";
    }
    if (v.companyName.length > 150) e.companyName = "Nom d'entreprise trop long (150 caractères maximum).";
    if (required(v.email)) e.email = "Indiquez votre adresse e-mail.";
    else if (!isValidEmail(v.email)) e.email = "Adresse e-mail invalide (exemple : nom@exemple.fr).";
    if (v.phone.trim() !== "" && !/^[+()\d\s.-]{6,20}$/.test(v.phone.trim())) {
      e.phone = "Numéro de téléphone invalide : chiffres, espaces et + uniquement.";
    }
  }
  if (step === 2) {
    if (required(v.boatType)) e.boatType = "Choisissez le type de bateau.";
    else if (!isOneOf(boatTypeOptions, v.boatType)) e.boatType = "Type de bateau invalide.";
    if (v.boatName.length > 100) e.boatName = "Nom trop long (100 caractères maximum).";
    const length = checkNumber(v.lengthM, "Longueur", formBounds.lengthM, "m", true);
    if (length) e.lengthM = length;
    const beam = checkNumber(v.beamM, "Largeur", formBounds.beamM, "m", false);
    if (beam) e.beamM = beam;
    const draft = checkNumber(v.draftM, "Tirant d'eau", formBounds.draftM, "m", false);
    if (draft) e.draftM = draft;
    const mass = checkNumber(v.displacementT, "Masse estimée", formBounds.displacementT, "t", false);
    if (mass) e.displacementT = mass;
    if (required(v.seaworthy)) e.seaworthy = "Indiquez si le bateau navigue.";
    else if (!isOneOf(seaworthyOptions, v.seaworthy)) e.seaworthy = "Réponse invalide.";
    if (v.propulsion !== "" && !isOneOf(propulsionOptions, v.propulsion)) e.propulsion = "Propulsion invalide.";
    if (v.condition !== "" && !isOneOf(conditionOptions, v.condition)) e.condition = "État général invalide.";
  }
  if (step === 3) {
    if (required(v.departurePort)) e.departurePort = "Indiquez le port de départ.";
    else if (v.departurePort.length > 100) e.departurePort = "Port de départ trop long (100 caractères maximum).";
    if (required(v.arrivalPort)) e.arrivalPort = "Indiquez le port d'arrivée.";
    else if (v.arrivalPort.length > 100) e.arrivalPort = "Port d'arrivée trop long (100 caractères maximum).";
    if (v.requestedDate.trim() !== "" && !isRealDate(v.requestedDate)) {
      e.requestedDate = "Date invalide : utilisez le sélecteur de date.";
    }
    if (v.flexibility !== "" && !isOneOf(flexibilityOptions, v.flexibility)) {
      e.flexibility = "Flexibilité invalide.";
    }
    if (v.specifics.length > formBounds.commentsMaxLength) e.specifics = "Texte trop long.";
    if (v.comments.length > formBounds.commentsMaxLength) {
      e.comments = `Commentaires trop longs (${formBounds.commentsMaxLength} caractères maximum).`;
    }
  }
  if (step === 4) {
    if (required(v.method)) e.method = "Choisissez une solution, ou « Je ne sais pas ».";
    else if (!isOneOf(transferMethodOptions, v.method)) e.method = "Solution invalide.";
  }
  return e;
}

/**
 * Avertissement informatif (jamais bloquant) : convoyage choisi pour un bateau qui ne navigue pas
 * ou dont l'état de navigation est incertain. Retourne null s'il n'y a rien à signaler.
 */
export function getMethodWarning(v: FormValues): string | null {
  if (v.method === "maritimeDelivery" && (v.seaworthy === "no" || v.seaworthy === "uncertain")) {
    return formMessages.seaworthyWarning;
  }
  return null;
}

export function validateAll(v: FormValues): FieldErrors {
  return { ...validateStep(1, v), ...validateStep(2, v), ...validateStep(3, v), ...validateStep(4, v) };
}

/** Étape (1 à 4) du premier champ en erreur, ou null. */
export function firstInvalidStep(v: FormValues): 1 | 2 | 3 | 4 | null {
  for (const s of [1, 2, 3, 4] as const) {
    if (Object.keys(validateStep(s, v)).length > 0) return s;
  }
  return null;
}
