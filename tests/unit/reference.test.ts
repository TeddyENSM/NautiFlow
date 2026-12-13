import { describe, expect, it } from "vitest";
import { generateReference, isReference } from "@/lib/reference";

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

describe("generateReference", () => {
  it("respecte le format NF-DEMO-XXXXXX (alphabet Crockford)", () => {
    for (let i = 0; i < 500; i++) {
      const ref = generateReference();
      expect(ref).toMatch(/^NF-DEMO-[0-9A-Z]{6}$/);
      for (const c of ref.slice(8)) expect(ALPHABET).toContain(c);
    }
  });

  it("n'utilise aucun caractère ambigu (I, L, O, U)", () => {
    for (let i = 0; i < 500; i++) expect(generateReference().slice(8)).not.toMatch(/[ILOU]/);
  });

  it("produit des références distinctes (pas de valeur constante)", () => {
    const set = new Set(Array.from({ length: 200 }, () => generateReference()));
    expect(set.size).toBeGreaterThan(190);
  });

  it("ne peut pas coïncider avec la référence d'exemple (contient des caractères interdits U, L, I)", () => {
    expect(/^NF-DEMO-[0-9A-HJKMNP-TV-Z]{6}$/.test("NF-DEMO-EXEMPLE")).toBe(false);
  });
});

describe("isReference", () => {
  it("accepte une référence générée", () => {
    expect(isReference(generateReference())).toBe(true);
  });
  it("est tolérant à la casse et aux espaces (saisie utilisateur) et accepte l'exemple", () => {
    expect(isReference(" nf-demo-abc234 ")).toBe(true);
    expect(isReference("NF-DEMO-EXEMPLE")).toBe(true);
  });
  it("rejette les formats invalides", () => {
    for (const bad of ["", "NF-DEMO-", "NF-DEMO-12345", "NF-DEMO-1234567", "NF-DEMO-ABCDEI", "XX-DEMO-ABC234", "NF-DEMO-AB C23", "<script>"]) {
      expect(isReference(bad), bad).toBe(false);
    }
  });
});
