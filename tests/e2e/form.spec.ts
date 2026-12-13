import { expect, test, type Page } from "@playwright/test";
import { dumpStorage, L, STORAGE_KEYS } from "./helpers";

const CONTACT = {
  lastName: "Dupontel-Testeur",
  firstName: "Prénomtest",
  email: "qa.contact@exemple.invalid",
  phone: "0611223344",
};

async function fillProfile(page: Page) {
  await page.getByRole("radio", { name: L.profilePrivate }).check();
  await page.getByLabel(L.lastName).fill(CONTACT.lastName);
  await page.getByLabel(L.firstName).fill(CONTACT.firstName);
  await page.getByLabel(L.email).fill(CONTACT.email);
  await page.getByLabel(L.phone).fill(CONTACT.phone);
}

async function fillBoat(page: Page, seaworthy: RegExp = /oui/i) {
  await page.getByLabel(L.boatType).selectOption({ index: 1 });
  await page.getByLabel(L.boatLength).fill("11.5");
  await page.getByLabel(L.boatBeam).fill("3.8");
  await page.getByLabel(L.boatDraft).fill("1.8");
  await page.getByLabel(L.boatWeight).fill("6.5");
  await page.getByRole("radio", { name: seaworthy }).check();
}

async function fillTransfer(page: Page) {
  await page.getByLabel(L.departure).fill("Lorient");
  await page.getByLabel(L.arrival).fill("La Rochelle");
}

const next = (page: Page) => page.getByRole("button", { name: L.next }).click();

test.describe("Formulaire /demande-transfert", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/demande-transfert");
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.reload();
  });

  test("mention de simulation visible avant toute saisie", async ({ page }) => {
    await expect(page.getByText(/simul/i).first()).toBeVisible();
    await expect(page.getByText(/n.est pas envoyée|aucun professionnel n.est contacté/i).first()).toBeVisible();
  });

  test("progression visible et titre d'étape focalisé à chaque changement", async ({ page }) => {
    await expect(page.getByRole("navigation", { name: /progression du formulaire/i })).toBeVisible();
    await fillProfile(page);
    await next(page);
    const heading = page.getByRole("heading", { level: 2, name: /bateau/i });
    await expect(heading).toBeVisible();
    await expect(heading).toBeFocused();
  });

  test("erreurs : résumé accessible, champs invalides signalés, focus géré", async ({ page }) => {
    await next(page); // étape 1 vide
    const summary = page.locator("[role=alert][tabindex]");
    await expect(summary).toBeVisible();
    await expect(page.getByLabel(L.email)).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel(L.email)).toHaveAccessibleDescription(/.+/);

    await page.getByLabel(L.lastName).fill("Test");
    await page.getByLabel(L.firstName).fill("Test");
    await page.getByLabel(L.email).fill("pas-un-email");
    await next(page);
    await expect(page.getByLabel(L.email)).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("[role=alert][tabindex]")).toContainText(/e-?mail|courriel/i);
  });

  test("étape bateau : nombres positifs exigés", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    await page.getByLabel(L.boatLength).fill("-3");
    await next(page);
    await expect(page.getByLabel(L.boatLength)).toHaveAttribute("aria-invalid", "true");
    await page.getByLabel(L.boatLength).fill("0");
    await next(page);
    await expect(page.getByLabel(L.boatLength)).toHaveAttribute("aria-invalid", "true");
  });

  test("retour arrière : les saisies précédentes sont conservées", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    await fillBoat(page);
    await next(page);
    await page.getByRole("button", { name: L.back }).click();
    await expect(page.getByLabel(L.boatLength)).toHaveValue("11.5");
    await page.getByRole("button", { name: L.back }).click();
    await expect(page.getByLabel(L.email)).toHaveValue(CONTACT.email);
  });

  test("brouillon conservé après rechargement (sessionStorage), pas en localStorage", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    await fillBoat(page);
    await page.reload();
    const draft = await page.evaluate((k) => sessionStorage.getItem(k), STORAGE_KEYS.draft);
    expect(draft).not.toBeNull();
    expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEYS.draft)).toBeNull();
    // le bateau est restauré (étape courante ou saisie conservée)
    const length = page.getByLabel(L.boatLength);
    if (await length.isVisible().catch(() => false)) {
      await expect(length).toHaveValue("11.5");
    }
  });

  test("avertissement informatif : bateau non navigable + convoyage", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    await fillBoat(page, /^non/i);
    await next(page);
    await fillTransfer(page);
    await next(page);
    await page.getByRole("radio", { name: L.methodConvoy }).check();
    const warning = page.getByRole("status").or(page.getByRole("alert")).filter({ hasText: /navigable|convoyage/i }).first();
    await expect(warning).toBeVisible();
    await expect(warning).not.toContainText(/valid|autoris|sécurité assurée|garanti/i);
    // L'avertissement est informatif : il ne bloque pas la poursuite.
    await expect(page.getByRole("button", { name: L.next })).toBeEnabled();
    // Il disparaît si on choisit une autre solution.
    await page.getByRole("radio", { name: L.methodUnsure }).check();
    await expect(warning).toBeHidden();
  });

  test("3e mode : transport routier proposé, sélectionnable, repris au récapitulatif", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    await fillBoat(page);
    await next(page);
    await fillTransfer(page);
    await next(page);
    for (const m of [L.methodConvoy, L.methodCargo, L.methodRoad, L.methodUnsure]) {
      await expect(page.getByRole("radio", { name: m })).toBeVisible();
    }
    await page.getByRole("radio", { name: L.methodRoad }).check();
    await expect(page.getByRole("radio", { name: L.methodRoad })).toBeChecked();
    await expect(page.getByRole("main")).not.toContainText(/€|garanti/i);
    await next(page);
    await expect(page.getByRole("main")).toContainText(/transport routier/i);
  });

  test("parcours complet : récapitulatif, confirmation, référence NF-DEMO-*, aucune donnée de contact stockée", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    await fillBoat(page);
    await next(page);
    await fillTransfer(page);
    await next(page);
    await page.getByRole("radio", { name: L.methodUnsure }).check();
    await next(page);

    // Récapitulatif : toutes les catégories, mention de simulation avant envoi
    const recap = page.getByRole("heading", { level: 2, name: /récapitulatif/i });
    await expect(recap).toBeFocused();
    const main = page.getByRole("main");
    await expect(main).toContainText(CONTACT.lastName);
    await expect(main).toContainText("Lorient");
    await expect(main).toContainText("La Rochelle");
    await expect(main).toContainText(/simul/i);

    await page.getByRole("button", { name: L.submit }).click();

    // Confirmation
    await expect(page.getByRole("heading", { level: 2, name: /(demande|confirmation)/i })).toBeVisible();
    const ref = (await main.innerText()).match(/NF-DEMO-[0-9A-HJKMNP-TV-Z]{6}\b/);
    expect(ref, "référence NF-DEMO-XXXXXX attendue").not.toBeNull();
    await expect(main).toContainText(/simul/i);
    await expect(page.getByRole("link", { name: /(retour à l.accueil|accueil)/i }).last()).toBeVisible();

    // D2 : aucune donnée de contact dans le stockage navigateur après envoi
    const store = await dumpStorage(page);
    const all = store.local + store.session;
    for (const secret of [CONTACT.lastName, CONTACT.firstName, CONTACT.email, CONTACT.phone]) {
      expect(all, `donnée de contact "${secret}" retrouvée dans le stockage`).not.toContain(secret);
    }
    expect(store.local).toContain(ref![0]);
    // brouillon effacé après envoi
    expect(await page.evaluate((k) => sessionStorage.getItem(k), STORAGE_KEYS.draft)).toBeNull();

    // Suivi de la référence créée
    await page.goto("/suivi");
    await page.getByLabel(/référence/i).fill(ref![0]);
    await page.getByRole("button", { name: /(suivre|rechercher|consulter|afficher|voir)/i }).click();
    await expect(page.getByText(ref![0]).first()).toBeVisible();
    await expect(page.getByText(/(demande reçue)/i).first()).toBeVisible();
  });

  test("pendant la saisie, aucune donnée de contact n'est écrite en localStorage", async ({ page }) => {
    await fillProfile(page);
    await next(page);
    const store = await dumpStorage(page);
    for (const secret of [CONTACT.email, CONTACT.phone]) {
      expect(store.local).not.toContain(secret);
    }
  });

  test("effacement des données de démonstration", async ({ page }) => {
    await page.evaluate((k) => localStorage.setItem(k, JSON.stringify([{ reference: "NF-DEMO-ABC234" }])), STORAGE_KEYS.requests);
    await fillProfile(page);
    await next(page);
    await page.reload();
    await page.getByRole("button", { name: L.clear }).click();
    const store = await dumpStorage(page);
    expect(store.local).not.toContain("NF-DEMO-ABC234");
    // Le brouillon est soit supprimé, soit réinitialisé à vide : aucune saisie ne doit subsister.
    const draft = await page.evaluate((k) => sessionStorage.getItem(k), STORAGE_KEYS.draft);
    if (draft !== null) {
      expect(draft).not.toContain(CONTACT.email);
      expect(draft).not.toContain(CONTACT.lastName);
    }
    await expect(page.getByText(/(effacé|supprimé)/i).first()).toBeVisible();
  });

  test("le formulaire est utilisable au clavier seul (Entrée soumet l'étape)", async ({ page }) => {
    await page.getByRole("radio", { name: L.profilePrivate }).focus();
    await page.keyboard.press("Space");
    await page.getByLabel(L.lastName).fill("Clavier");
    await page.getByLabel(L.firstName).fill("Test");
    await page.getByLabel(L.email).fill("clavier@exemple.invalid");
    await page.getByLabel(L.email).press("Enter");
    await expect(page.getByRole("heading", { level: 2, name: /bateau/i })).toBeVisible();
  });
});
