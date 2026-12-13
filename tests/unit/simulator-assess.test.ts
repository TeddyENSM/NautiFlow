import { describe, expect, it } from "vitest";
import {
  assess, assessBatch, SIM_MODES,
  type BatchInput, type SimulationInput, type SimMode,
} from "@/lib/simulator";

const base: SimulationInput = {
  profile: "individual", boatType: "voilier", lengthM: 11.5, beamM: 3.8, draftM: 1.8,
  displacementT: 6.5, seaworthy: "yes", mastStepped: true, distanceBand: "regional",
  departureAccess: "port", arrivalAccess: "port", season: "mid", urgency: "none", insurance: "yes",
};
const fit = (a: ReturnType<typeof assess>, m: SimMode) => a.modes.find((x) => x.mode === m)!;

describe("assess : structure", () => {
  it("renvoie toujours 3 modes dans l'ordre de SIM_MODES, avec raisons en clair", () => {
    const a = assess(base);
    expect(a.modes.map((m) => m.mode)).toEqual([...SIM_MODES]);
    for (const m of a.modes) {
      expect(["suitable", "toStudy", "poor", "unsuitable"]).toContain(m.fit);
      expect(m.reasons.length).toBeGreaterThan(0);
      for (const r of m.reasons) expect(r.trim().length).toBeGreaterThan(5);
    }
  });

  it("pricing non calibré et aucun montant dans le bilan sérialisé", () => {
    const json = JSON.stringify(assess(base));
    expect(assess(base).pricing.calibrated).toBe(false);
    expect(json).not.toMatch(/€|\beuros?\b/i);
    expect(json).not.toMatch(/garanti|sans risque|100\s?%\s?sécuris|meilleur prix/i);
  });

  it("niveaux et catégories dans les enums, documents et prochaines étapes non vides", () => {
    const a = assess(base);
    expect(["low", "medium", "high"]).toContain(a.complexity.level);
    expect(["short", "standard", "long", "toDefine"]).toContain(a.lead.category);
    expect(a.documents.length).toBeGreaterThan(0);
    expect(a.nextSteps.length).toBeGreaterThan(0);
    for (const f of a.costFactors) {
      expect(["low", "medium", "strong"]).toContain(f.influence);
      expect(f.why.length).toBeGreaterThan(5);
    }
    // aucune date promise dans le délai
    expect(a.lead.label + a.lead.note).not.toMatch(/\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b20\d{2}\b/);
  });

  it("cas d'essai du modèle (§7)", () => {
    const c1 = assess({ ...base, lengthM: 9, displacementT: 4, mastStepped: true, distanceBand: "local", season: "mid", beamM: 3 });
    expect(fit(c1, "maritimeDelivery").fit).toBe("suitable");
    expect(fit(c1, "cargoTransport").fit).toBe("poor");
    const c2 = assess({ ...base, beamM: 2.4, lengthM: 12, displacementT: 9, seaworthy: "no", departureAccess: "yard", arrivalAccess: "yard" });
    expect(fit(c2, "maritimeDelivery").fit).toBe("unsuitable");
    expect(fit(c2, "cargoTransport").fit).toBe("poor");
    expect(c2.exceptionalConvoy).toBe("toVerify");
    const c5 = assess({ ...base, beamM: undefined });
    expect(c5.exceptionalConvoy).toBe("toVerify");
    expect(["toStudy", "poor", "unsuitable"]).toContain(fit(c5, "roadTransport").fit);
  });

  it("est pur : mêmes entrées, mêmes sorties, entrée non mutée", () => {
    const copy = structuredClone(base);
    expect(assess(base)).toEqual(assess(base));
    expect(base).toEqual(copy);
  });
});

describe("assess : bateau non navigable", () => {
  it("convoyage maritime non adapté, autre mode recommandé", () => {
    const a = assess({ ...base, seaworthy: "no" });
    expect(fit(a, "maritimeDelivery").fit).toBe("unsuitable");
    expect(a.recommended).not.toBe("maritimeDelivery");
  });

  it("navigabilité incertaine : convoyage au mieux à étudier", () => {
    const a = assess({ ...base, seaworthy: "uncertain" });
    expect(["toStudy", "poor", "unsuitable"]).toContain(fit(a, "maritimeDelivery").fit);
  });

  it("bateau navigable : convoyage jamais « non adapté »", () => {
    expect(fit(assess(base), "maritimeDelivery").fit).not.toBe("unsuitable");
  });
});

describe("assess : grande largeur et contraintes routières", () => {
  const wide = { ...base, boatType: "catamaran" as const, beamM: 7, lengthM: 14, displacementT: 12 };
  const small = { ...base, boatType: "bateau-moteur" as const, mastStepped: false, lengthM: 7, beamM: 2.4, displacementT: 2, departureAccess: "yard" as const, arrivalAccess: "yard" as const };

  it("la route est à étudier ou moins, convoi exceptionnel non exclu", () => {
    const a = assess(wide);
    expect(fit(a, "roadTransport").fit).toBe("unsuitable");
    expect(a.exceptionalConvoy).toBe(true);
  });

  it("convoi possible : facteur « convoi exceptionnel » fort quand la route est le mode retenu", () => {
    const a = assess({ ...base, boatType: "bateau-moteur", mastStepped: false, seaworthy: "no", beamM: 3.5, lengthM: 11, displacementT: 8, departureAccess: "yard", arrivalAccess: "yard" });
    expect(a.exceptionalConvoy).toBe(true);
    expect(a.recommended).toBe("roadTransport");
    const f = a.costFactors.find((c) => c.id === "exceptionalConvoy");
    expect(f?.influence).toBe("strong");
  });

  it("sans mât dressé ni convoi, la catégorie de convoi n'est jamais annoncée", () => {
    const a = assess({ ...base, boatType: "bateau-moteur", mastStepped: false, beamM: 3.5, lengthM: 11 });
    expect(JSON.stringify(a)).not.toMatch(/(1re|2e|3e|première|deuxième|troisième) catégorie.{0,5}(sera|est)/i);
  });

  it("complexité plus élevée que pour un petit bateau", () => {
    const order = { low: 0, medium: 1, high: 2 } as const;
    expect(order[assess(wide).complexity.level]).toBeGreaterThan(order[assess(small).complexity.level]);
  });

  it("petit bateau à moteur : pas de convoi exceptionnel", () => {
    const a = assess(small);
    expect(a.exceptionalConvoy).toBe(false);
    expect(fit(a, "roadTransport").fit).toBe("suitable");
  });

  it("largeur inconnue : convoi exceptionnel à vérifier, pas affirmé", () => {
    expect(assess({ ...base, beamM: undefined }).exceptionalConvoy).toBe("toVerify");
  });
});

describe("assess : autres facteurs", () => {
  it("urgence et haute saison apparaissent comme facteurs", () => {
    const a = assess({ ...base, urgency: "urgent", season: "high" });
    const text = a.costFactors.map((c) => c.id + c.label).join(" ");
    expect(text).toMatch(/urgen/i);
    expect(text).toMatch(/saison/i);
  });

  it("assurance absente ou inconnue : point à vérifier signalé", () => {
    for (const insurance of ["no", "unknown"] as const) {
      const a = assess({ ...base, insurance });
      expect(a.checks.join(" ")).toMatch(/contrat|assurance/i);
    }
  });

  it("mât dressé inconnu ou dressé n'est pas ignoré par le routier", () => {
    const a = assess({ ...base, mastStepped: true });
    expect([...a.checks, ...a.documents, ...a.costFactors.map((c) => c.label)].join(" ")).toMatch(/mât|mâtage|dépose/i);
  });
});

describe("assessBatch : lot professionnel", () => {
  const batch: BatchInput = {
    recurrence: "regular",
    sites: ["Chantier A", "Port B"],
    boats: [
      { ...base, id: "b1", label: "Voilier 1" },
      { ...base, id: "b2", seaworthy: "no", profile: "professional" },
      { ...base, id: "b3", beamM: 5.2, lengthM: 16, displacementT: 25 },
    ],
  };

  it("un bilan par bateau, dans l'ordre, et synthèse cohérente", () => {
    const r = assessBatch(batch);
    expect(r.perBoat.map((b) => b.id)).toEqual(["b1", "b2", "b3"]);
    expect(r.summary.count).toBe(3);
    const total = Object.values(r.summary.byFit).reduce((s, n) => s + n, 0);
    expect(total).toBe(3);
    expect(Object.keys(r.summary.recommendedModes).sort()).toEqual([...SIM_MODES].sort());
    expect(r.summary.recurrenceNote.length).toBeGreaterThan(5);
  });

  it("chaque bateau reçoit le même bilan qu'en simulation individuelle", () => {
    const r = assessBatch(batch);
    expect(r.perBoat[1].assessment).toEqual(assess(batch.boats[1]));
  });

  it("le bateau non navigable n'a pas le convoyage adapté dans le lot", () => {
    expect(fit(assessBatch(batch).perBoat[1].assessment, "maritimeDelivery").fit).toBe("unsuitable");
  });

  it("lot d'un seul bateau et lot vide ne plantent pas", () => {
    expect(assessBatch({ ...batch, boats: [batch.boats[0]] }).summary.count).toBe(1);
    expect(() => assessBatch({ ...batch, boats: [] })).not.toThrow();
    expect(assessBatch({ ...batch, boats: [] }).summary.count).toBe(0);
  });

  it("aucun montant ni promesse dans la synthèse", () => {
    expect(JSON.stringify(assessBatch(batch))).not.toMatch(/€|\beuros?\b|garanti|sans risque/i);
  });
});
