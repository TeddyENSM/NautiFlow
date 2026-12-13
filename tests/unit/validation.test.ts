import { describe, expect, it } from "vitest";
import {
  emptyValues,
  firstInvalidStep,
  getMethodWarning,
  isValidEmail,
  parsePositiveNumber,
  validateAll,
  validateStep,
  type FormValues,
} from "@/lib/validation/transfer-request";

const valid: FormValues = {
  ...emptyValues,
  customerType: "individual",
  firstName: "Anne",
  lastName: "Test",
  email: "anne@exemple.invalid",
  boatType: "voilier",
  lengthM: "11,5",
  seaworthy: "yes",
  departurePort: "Lorient",
  arrivalPort: "La Rochelle",
  method: "undecided",
};
const with_ = (p: Partial<FormValues>): FormValues => ({ ...valid, ...p });

describe("isValidEmail", () => {
  it.each(["a@b.fr", "nom.prenom+tag@exemple.invalid", " a@b.fr "])("accepte %s", (e) => expect(isValidEmail(e)).toBe(true));
  it.each(["", "a", "a@b", "a@b.c", "@b.fr", "a b@c.fr", "a@@b.fr", `${"x".repeat(250)}@b.fr`])("rejette %j", (e) => expect(isValidEmail(e)).toBe(false));
});

describe("parsePositiveNumber", () => {
  it("accepte entiers, décimaux point et virgule", () => {
    expect(parsePositiveNumber("12")).toBe(12);
    expect(parsePositiveNumber("9.5")).toBe(9.5);
    expect(parsePositiveNumber(" 9,5 ")).toBe(9.5);
  });
  it.each(["", "0", "-3", "abc", "1e3", "1,2,3", "NaN", "Infinity", "0x10", "3 m"])("rejette %j", (v) => expect(parsePositiveNumber(v)).toBeNull());
});

describe("étape 1 : profil", () => {
  it("valide un profil correct", () => expect(validateStep(1, valid)).toEqual({}));
  it("exige profil, nom, prénom, e-mail", () => {
    expect(Object.keys(validateStep(1, emptyValues)).sort()).toEqual(["customerType", "email", "firstName", "lastName"]);
  });
  it("exige l'entreprise pour un professionnel uniquement", () => {
    expect(validateStep(1, with_({ customerType: "professional" })).companyName).toBeTruthy();
    expect(validateStep(1, with_({ customerType: "professional", companyName: "Chantier X" })).companyName).toBeUndefined();
    expect(validateStep(1, valid).companyName).toBeUndefined();
  });
  it("rejette un profil inconnu (valeur forgée)", () => expect(validateStep(1, with_({ customerType: "admin" })).customerType).toBeTruthy());
  it("traite les espaces seuls comme vides", () => expect(validateStep(1, with_({ firstName: "   " })).firstName).toBeTruthy());
  it("limite les longueurs", () => {
    expect(validateStep(1, with_({ lastName: "x".repeat(101) })).lastName).toBeTruthy();
    expect(validateStep(1, with_({ companyName: "x".repeat(151) })).companyName).toBeTruthy();
  });
  it("valide le téléphone facultatif", () => {
    expect(validateStep(1, with_({ phone: "" })).phone).toBeUndefined();
    expect(validateStep(1, with_({ phone: "+33 6 11 22 33 44" })).phone).toBeUndefined();
    expect(validateStep(1, with_({ phone: "abc" })).phone).toBeTruthy();
    expect(validateStep(1, with_({ phone: "<script>" })).phone).toBeTruthy();
  });
});

describe("étape 2 : bateau (bornes de marin)", () => {
  it("valide un bateau correct", () => expect(validateStep(2, valid)).toEqual({}));
  it("exige type, longueur, navigabilité", () => {
    expect(Object.keys(validateStep(2, emptyValues)).sort()).toEqual(["boatType", "lengthM", "seaworthy"]);
  });
  it.each([["lengthM", "2.9", "60.1"], ["beamM", "0.9", "15.1"], ["draftM", "0.1", "6.1"], ["displacementT", "0.05", "100.1"]] as const)(
    "%s : refuse hors bornes, accepte les bornes", (field, below, above) => {
      expect(validateStep(2, with_({ [field]: below })) [field]).toBeTruthy();
      expect(validateStep(2, with_({ [field]: above }))[field]).toBeTruthy();
    },
  );
  it("accepte exactement les bornes", () => {
    expect(validateStep(2, with_({ lengthM: "3" })).lengthM).toBeUndefined();
    expect(validateStep(2, with_({ lengthM: "60" })).lengthM).toBeUndefined();
    expect(validateStep(2, with_({ draftM: "0,2" })).draftM).toBeUndefined();
  });
  it("refuse zéro, négatifs et texte", () => {
    for (const v of ["0", "-3", "abc"]) expect(validateStep(2, with_({ lengthM: v })).lengthM).toBeTruthy();
  });
  it("champs numériques facultatifs : vides acceptés, invalides refusés", () => {
    expect(validateStep(2, with_({ beamM: "" })).beamM).toBeUndefined();
    expect(validateStep(2, with_({ beamM: "-1" })).beamM).toBeTruthy();
  });
});

describe("étape 3 : transfert", () => {
  it("exige départ et arrivée", () => expect(Object.keys(validateStep(3, emptyValues)).sort()).toEqual(["arrivalPort", "departurePort"]));
  it("limite les longueurs et commentaires (2000)", () => {
    expect(validateStep(3, with_({ departurePort: "x".repeat(101) })).departurePort).toBeTruthy();
    expect(validateStep(3, with_({ comments: "x".repeat(2000) })).comments).toBeUndefined();
    expect(validateStep(3, with_({ comments: "x".repeat(2001) })).comments).toBeTruthy();
  });
  it("valide le format de date AAAA-MM-JJ", () => {
    expect(validateStep(3, with_({ requestedDate: "2027-05-14" })).requestedDate).toBeUndefined();
    expect(validateStep(3, with_({ requestedDate: "14/05/2027" })).requestedDate).toBeTruthy();
    expect(validateStep(3, with_({ requestedDate: "" })).requestedDate).toBeUndefined();
  });
  it("[défaut potentiel] une date impossible (2027-13-45) devrait être refusée", () => {
    expect(validateStep(3, with_({ requestedDate: "2027-13-45" })).requestedDate).toBeTruthy();
  });
});

describe("étape 4 : solution et avertissement", () => {
  it("exige un choix", () => expect(validateStep(4, emptyValues).method).toBeTruthy());
  it("accepte les trois modes", () => {
    for (const m of ["maritimeDelivery", "cargoTransport", "undecided"]) expect(validateStep(4, with_({ method: m }))).toEqual({});
  });
  it("[défaut potentiel] rejette une valeur de mode forgée", () => expect(validateStep(4, with_({ method: "hack" })).method).toBeTruthy());
  it("avertissement : convoyage + non navigable ou incertain uniquement", () => {
    expect(getMethodWarning(with_({ method: "maritimeDelivery", seaworthy: "no" }))).toBeTruthy();
    expect(getMethodWarning(with_({ method: "maritimeDelivery", seaworthy: "uncertain" }))).toBeTruthy();
    expect(getMethodWarning(with_({ method: "maritimeDelivery", seaworthy: "yes" }))).toBeNull();
    expect(getMethodWarning(with_({ method: "cargoTransport", seaworthy: "no" }))).toBeNull();
    expect(getMethodWarning(with_({ method: "undecided", seaworthy: "no" }))).toBeNull();
  });
  it("l'avertissement est informatif : il n'invalide jamais le formulaire", () => {
    const v = with_({ method: "maritimeDelivery", seaworthy: "no" });
    expect(validateAll(v)).toEqual({});
    expect(getMethodWarning(v)).not.toMatch(/valid|autoris|garanti|sans risque/i);
  });
});

describe("validateAll / firstInvalidStep", () => {
  it("valide un formulaire complet", () => {
    expect(validateAll(valid)).toEqual({});
    expect(firstInvalidStep(valid)).toBeNull();
  });
  it("renvoie la première étape invalide", () => {
    expect(firstInvalidStep(emptyValues)).toBe(1);
    expect(firstInvalidStep(with_({ lengthM: "" }))).toBe(2);
    expect(firstInvalidStep(with_({ arrivalPort: "" }))).toBe(3);
    expect(firstInvalidStep(with_({ method: "" }))).toBe(4);
  });
  it("cumule les erreurs de toutes les étapes", () => {
    expect(Object.keys(validateAll(emptyValues)).length).toBeGreaterThanOrEqual(8);
  });
  it("les messages d'erreur sont en français et non vides", () => {
    for (const msg of Object.values(validateAll(emptyValues))) expect(msg!.length).toBeGreaterThan(8);
  });
});
