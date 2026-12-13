import type { BatchInput, SimulationInput } from "@/lib/simulator";

/** Persistance facultative des simulations : localStorage, clé unique, aucune donnée de contact. */
export const SIMULATIONS_KEY = "nautiflow:simulations";
const MAX = 10;

export type SavedSimulation =
  | { id: string; savedAt: string; kind: "individual"; input: SimulationInput }
  | { id: string; savedAt: string; kind: "batch"; input: BatchInput };

function local(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function loadSimulations(): SavedSimulation[] {
  try {
    const raw = local()?.getItem(SIMULATIONS_KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (d): d is SavedSimulation =>
        !!d && typeof d === "object" && typeof d.id === "string" && (d.kind === "individual" || d.kind === "batch") && !!d.input,
    );
  } catch {
    return [];
  }
}

export function saveSimulation(entry: Omit<SavedSimulation, "id" | "savedAt">): boolean {
  try {
    const store = local();
    if (!store) return false;
    const full = { ...entry, id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, savedAt: new Date().toISOString() } as SavedSimulation;
    store.setItem(SIMULATIONS_KEY, JSON.stringify([full, ...loadSimulations()].slice(0, MAX)));
    return true;
  } catch {
    return false;
  }
}

export function clearSimulations(): void {
  try {
    local()?.removeItem(SIMULATIONS_KEY);
  } catch {
    /* stockage indisponible */
  }
}
