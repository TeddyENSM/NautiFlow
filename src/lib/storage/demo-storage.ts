import type { StoredDemoRequest } from "@/types/domain";
import {
  boatTypeOptions,
  conditionOptions,
  flexibilityOptions,
  propulsionOptions,
  transferMethodOptions,
} from "@/content/form-options";
import { emptyValues, isOneOf, type FormValues } from "@/lib/validation/transfer-request";

/**
 * Persistance locale (D2).
 * - Brouillon : sessionStorage, y compris les coordonnées saisies, effacé après envoi.
 * - Demandes simulées : localStorage, JAMAIS de coordonnées ni de texte libre.
 * Toutes les fonctions sont sûres hors navigateur et si le stockage est indisponible.
 */

export const DRAFT_KEY = "nautiflow:draft";
export const REQUESTS_KEY = "nautiflow:demo-requests";
const MAX_REQUESTS = 20;

type Draft = { step: number; values: FormValues };

function session(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

function local(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function saveDraft(draft: Draft): void {
  try {
    session()?.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* quota ou stockage bloqué : le brouillon est facultatif */
  }
}

export function loadDraft(): Draft | null {
  try {
    const raw = session()?.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Draft>;
    if (!parsed || typeof parsed !== "object" || typeof parsed.values !== "object" || !parsed.values) return null;
    const values = { ...emptyValues };
    for (const key of Object.keys(emptyValues) as Array<keyof FormValues>) {
      const v = (parsed.values as Record<string, unknown>)[key];
      if (typeof v === "string") values[key] = v;
    }
    const step = Number.isInteger(parsed.step) ? Math.min(Math.max(parsed.step as number, 1), 5) : 1;
    return { step, values };
  } catch {
    return null;
  }
}

/**
 * Préremplissage depuis le simulateur : fusionne les champs bateau et trajet dans le brouillon
 * (sessionStorage, nautiflow:draft). Aucune donnée de contact ; les coordonnées déjà saisies sont conservées.
 */
export function applyPrefill(prefill: Partial<FormValues>): void {
  const current = loadDraft();
  const values = { ...(current?.values ?? emptyValues) };
  for (const key of Object.keys(prefill) as Array<keyof FormValues>) {
    const v = prefill[key];
    if (typeof v === "string" && v !== "") values[key] = v;
  }
  saveDraft({ step: 1, values });
}

export function clearDraft(): void {
  try {
    session()?.removeItem(DRAFT_KEY);
  } catch {
    /* ignoré */
  }
}

/** Ne conserve que les champs autorisés (aucune donnée de contact). */
function sanitize(r: StoredDemoRequest): StoredDemoRequest {
  return {
    reference: r.reference,
    customerType: r.customerType,
    boat: {
      type: isOneOf(boatTypeOptions, r.boat.type) ? r.boat.type : "autre",
      length: r.boat.length,
      beam: r.boat.beam,
      draft: r.boat.draft,
      displacement: r.boat.displacement,
      // Listes fermées uniquement : aucun texte libre n'est persisté.
      propulsion: r.boat.propulsion && isOneOf(propulsionOptions, r.boat.propulsion) ? r.boat.propulsion : undefined,
      condition: r.boat.condition && isOneOf(conditionOptions, r.boat.condition) ? r.boat.condition : undefined,
      seaworthyStatus: r.boat.seaworthyStatus,
    },
    departurePort: r.departurePort,
    arrivalPort: r.arrivalPort,
    requestedDate: r.requestedDate,
    flexibility: r.flexibility && isOneOf(flexibilityOptions, r.flexibility) ? r.flexibility : undefined,
    preferredTransferMethod: isOneOf(transferMethodOptions, r.preferredTransferMethod)
      ? r.preferredTransferMethod
      : "undecided",
    status: r.status,
    createdAt: r.createdAt,
  };
}

export function loadDemoRequests(): StoredDemoRequest[] {
  try {
    const raw = local()?.getItem(REQUESTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredDemoRequest[]).filter((r) => typeof r?.reference === "string") : [];
  } catch {
    return [];
  }
}

export function saveDemoRequest(request: StoredDemoRequest): boolean {
  try {
    const store = local();
    if (!store) return false;
    const next = [sanitize(request), ...loadDemoRequests().filter((r) => r.reference !== request.reference)].slice(
      0,
      MAX_REQUESTS,
    );
    store.setItem(REQUESTS_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

export function findStoredRequest(reference: string): StoredDemoRequest | undefined {
  return loadDemoRequests().find((r) => r.reference === reference);
}

export function clearDemoRequests(): void {
  try {
    local()?.removeItem(REQUESTS_KEY);
  } catch {
    /* ignoré */
  }
}

/** Efface brouillon et demandes simulées. */
export function clearAllDemoData(): void {
  clearDraft();
  clearDemoRequests();
}
