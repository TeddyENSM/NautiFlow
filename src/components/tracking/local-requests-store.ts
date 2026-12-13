import { REQUESTS_KEY } from "@/lib/storage/demo-storage";

/** Abonnement à `localStorage` pour useSyncExternalStore (demandes simulées de cet appareil). */
const listeners = new Set<() => void>();

export function subscribeLocalRequests(callback: () => void): () => void {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

/** À appeler après avoir modifié le stockage dans l'onglet courant (l'événement `storage` ne se déclenche pas). */
export function notifyLocalRequests(): void {
  listeners.forEach((callback) => callback());
}

export function getLocalRequestsSnapshot(): string {
  try {
    return window.localStorage.getItem(REQUESTS_KEY) ?? "";
  } catch {
    return "";
  }
}

export function getLocalRequestsServerSnapshot(): string {
  return "";
}
