import { beforeEach, describe, expect, it } from "vitest";
import {
  clearAllDemoData,
  clearDemoRequests,
  clearDraft,
  loadDemoRequests,
  loadDraft,
  saveDemoRequest,
  saveDraft,
} from "@/lib/storage/demo-storage";
import { emptyValues } from "@/lib/validation/transfer-request";
import type { StoredDemoRequest } from "@/types/domain";

class MemoryStorage implements Storage {
  private m = new Map<string, string>();
  get length() { return this.m.size; }
  clear() { this.m.clear(); }
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  removeItem(k: string) { this.m.delete(k); }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
}

const DRAFT_KEY = "nautiflow:draft";
const REQ_KEY = "nautiflow:demo-requests";

const request = (ref: string): StoredDemoRequest => ({
  reference: ref,
  customerType: "individual",
  boat: { type: "voilier", length: 11.5, seaworthyStatus: "yes" },
  departurePort: "Lorient",
  arrivalPort: "La Rochelle",
  preferredTransferMethod: "undecided",
  status: "submitted",
  createdAt: "2026-12-13T10:00:00.000Z",
});

beforeEach(() => {
  const g = globalThis as unknown as Record<string, unknown>;
  g.window = { sessionStorage: new MemoryStorage(), localStorage: new MemoryStorage() };
  g.sessionStorage = (g.window as Window).sessionStorage;
  g.localStorage = (g.window as Window).localStorage;
});

describe("brouillon (sessionStorage)", () => {
  it("écrit sous la clé nautiflow:draft et jamais en localStorage", () => {
    saveDraft({ step: 1, values: { ...emptyValues, email: "a@b.invalid" } });
    expect(sessionStorage.getItem(DRAFT_KEY)).not.toBeNull();
    expect(localStorage.getItem(DRAFT_KEY)).toBeNull();
  });
  it("relit ce qui a été écrit", () => {
    saveDraft({ step: 2, values: { ...emptyValues, lastName: "Test" } });
    expect(loadDraft()).toMatchObject({ step: 2, values: { lastName: "Test" } });
  });
  it("clearDraft efface", () => {
    saveDraft({ step: 2, values: { ...emptyValues, lastName: "Test" } });
    clearDraft();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();
  });
  it("ignore les valeurs non textuelles et borne l'étape", () => {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ step: 99, values: { lastName: 42, email: "x@y.invalid" } }));
    const d = loadDraft();
    expect(d?.step).toBe(5);
    expect(d?.values.lastName).toBe("");
    expect(d?.values.email).toBe("x@y.invalid");
  });
  it("tolère un JSON corrompu sans lever d'exception", () => {
    sessionStorage.setItem(DRAFT_KEY, "{pas du json");
    expect(() => loadDraft()).not.toThrow();
    expect(loadDraft()).toBeNull();
  });
});

describe("demandes simulées (localStorage, sans données de contact : D2)", () => {
  it("enregistre et relit plusieurs demandes", () => {
    saveDemoRequest(request("NF-DEMO-ABC234"));
    saveDemoRequest(request("NF-DEMO-XYZ789"));
    const list = loadDemoRequests();
    expect(list.map((r) => r.reference).sort()).toEqual(["NF-DEMO-ABC234", "NF-DEMO-XYZ789"]);
  });

  it("n'écrit jamais de nom, prénom, e-mail, téléphone, entreprise ni commentaires, même si l'appelant en passe", () => {
    const leaky = {
      ...request("NF-DEMO-ABC234"),
      firstName: "Prénomtest",
      lastName: "Dupontel",
      email: "qa.contact@exemple.invalid",
      phone: "0611223344",
      companyName: "Chantier Secret",
      comments: "commentaire privé",
      customer: { email: "qa.contact@exemple.invalid" },
    } as unknown as StoredDemoRequest;
    saveDemoRequest(leaky);
    const raw = localStorage.getItem(REQ_KEY) ?? "";
    for (const s of ["Prénomtest", "Dupontel", "qa.contact", "0611223344", "Chantier Secret", "commentaire privé"]) {
      expect(raw, s).not.toContain(s);
    }
    expect(raw).not.toMatch(/"(firstName|lastName|email|phone|companyName|comments)"/);
  });

  it("tolère un JSON corrompu ou un type inattendu", () => {
    localStorage.setItem(REQ_KEY, "{pas du json");
    expect(loadDemoRequests()).toEqual([]);
    localStorage.setItem(REQ_KEY, JSON.stringify({ not: "an array" }));
    expect(loadDemoRequests()).toEqual([]);
  });

  it("clearDemoRequests efface seulement les demandes", () => {
    saveDemoRequest(request("NF-DEMO-ABC234"));
    saveDraft({ step: 2, values: { ...emptyValues, lastName: "Test" } });
    clearDemoRequests();
    expect(localStorage.getItem(REQ_KEY)).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).not.toBeNull();
  });

  it("clearAllDemoData efface brouillon et demandes", () => {
    saveDemoRequest(request("NF-DEMO-ABC234"));
    saveDraft({ step: 2, values: { ...emptyValues, lastName: "Test" } });
    clearAllDemoData();
    expect(localStorage.getItem(REQ_KEY)).toBeNull();
    expect(sessionStorage.getItem(DRAFT_KEY)).toBeNull();
  });
});

describe("environnement sans stockage (navigation privée, quota)", () => {
  it("ne lève pas d'exception si setItem échoue", () => {
    (globalThis as unknown as { window: { localStorage: Storage } }).window.localStorage = {
      getItem: () => null,
      setItem: () => { throw new DOMException("quota", "QuotaExceededError"); },
      removeItem: () => {},
    } as unknown as Storage;
    expect(() => saveDemoRequest(request("NF-DEMO-ABC234"))).not.toThrow();
  });
});
