import { describe, expect, it } from "vitest";
import { estimatePrice, pricingConfig, toPrefill, SIM_MODES, type SimulationInput } from "@/lib/simulator";

const base: SimulationInput = {
  profile: "individual",
  boatType: "voilier",
  lengthM: 11.5,
  beamM: 3.8,
  draftM: 1.8,
  displacementT: 6.5,
  seaworthy: "yes",
  mastStepped: true,
  distanceBand: "regional",
  departureAccess: "port",
  arrivalAccess: "port",
  season: "mid",
  urgency: "none",
  insurance: "yes",
  departurePort: "Lorient",
  arrivalPort: "La Rochelle",
};

describe("pricing-config non calibré (M3-D1)", () => {
  it("calibrated vaut false et aucun paramètre n'est renseigné", () => {
    expect(pricingConfig.calibrated).toBe(false);
    expect(pricingConfig.currency).toBeNull();
    const values = [
      ...Object.values(pricingConfig.parameters).flatMap((p) => Object.values(p)),
      ...Object.values(pricingConfig.multipliers),
    ];
    expect(values.every((v) => v === null)).toBe(true);
  });

  it.each(SIM_MODES)("estimatePrice renvoie null pour %s", (mode) => {
    expect(estimatePrice(base, mode)).toBeNull();
    expect(estimatePrice({ ...base, urgency: "urgent", season: "high" }, mode)).toBeNull();
  });
});

describe("toPrefill : aucune donnée de contact", () => {
  it("ne contient que des champs bateau / trajet / mode", () => {
    const p = toPrefill(base, "maritimeDelivery");
    const keys = Object.keys(p);
    for (const forbidden of ["lastName", "firstName", "email", "phone", "company", "name"]) {
      expect(keys).not.toContain(forbidden);
    }
    expect(p.method).toBe("maritimeDelivery");
    expect(p.lengthM).toBe("11,5");
    expect(p.departurePort).toBe("Lorient");
  });

  it("sans recommandation, le mode reste à décider", () => {
    expect(toPrefill(base, null).method).toBe("undecided");
  });

  it("le mode routier est transmis", () => {
    expect(toPrefill(base, "roadTransport").method).toBe("roadTransport");
  });

  it("n'embarque aucun champ inconnu du simulateur (pas de fuite)", () => {
    const withExtra = { ...base, email: "x@y.invalid" } as SimulationInput;
    expect(JSON.stringify(toPrefill(withExtra, null))).not.toContain("x@y.invalid");
  });
});
