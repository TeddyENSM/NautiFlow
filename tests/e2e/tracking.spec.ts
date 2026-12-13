import { expect, test, type Page } from "@playwright/test";

/** Message d'erreur ou d'information du composant (hors annonceur de route Next). */
const ERR = (page: Page) =>
  page.locator("[role=alert]:not(#__next-route-announcer__)").or(page.getByRole("status"));

test.describe("/suivi", () => {
  test("mention « données fictives » et référence d'exemple identifiée", async ({ page }) => {
    await page.goto("/suivi");
    await expect(page.getByText(/données fictives/i).first()).toBeVisible();
    await expect(page.getByText("NF-DEMO-EXEMPLE").first()).toBeVisible();
    await expect(page.getByText(/exemple fictif/i).first()).toBeVisible();
  });

  test("référence d'exemple : frise des six statuts, sans GPS", async ({ page }) => {
    await page.goto("/suivi");
    await page.getByLabel(/référence de mission/i).fill("NF-DEMO-EXEMPLE");
    await page.getByRole("button", { name: /afficher le suivi/i }).click();
    for (const status of [
      /demande reçue/i,
      /étude du transfert/i,
      /recherche d.un prestataire/i,
      /mission planifiée/i,
      /transfert en cours/i,
      /mission terminée/i,
    ]) {
      await expect(page.getByText(status).first()).toBeVisible();
    }
    await expect(page.getByText(/(latitude|longitude|\d+°\s?\d+['′]|\bN\s?\d+°|\bW\s?\d+°)/i)).toHaveCount(0);
    await expect(page.getByText(/fictif/i).first()).toBeVisible();
  });

  test("statut courant exposé aux technologies d'assistance (pas seulement par la couleur)", async ({ page }) => {
    await page.goto("/suivi");
    await page.getByLabel(/référence de mission/i).fill("NF-DEMO-EXEMPLE");
    await page.getByRole("button", { name: /afficher le suivi/i }).click();
    await expect(page.locator('[aria-current="step"], [aria-current="true"]').first()).toBeVisible();
  });

  test("référence inconnue : message d'erreur clair", async ({ page }) => {
    await page.goto("/suivi");
    await page.getByLabel(/référence de mission/i).fill("NF-DEMO-ZZZZZZ");
    await page.getByRole("button", { name: /afficher le suivi/i }).click();
    await expect(ERR(page).or(page.getByRole("status")).filter({ hasText: /(introuvable|aucune|inconnue)/i }).first()).toBeVisible();
  });

  test("référence vide ou au format invalide : erreur, pas de plantage", async ({ page }) => {
    await page.goto("/suivi");
    await page.getByRole("button", { name: /afficher le suivi/i }).click();
    // Référence vide : erreur de champ (aria-invalid + message relié), focus sur le champ.
    const input = page.getByLabel(/référence de mission/i);
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toBeFocused();
    await expect(input).toHaveAccessibleDescription(/.+/);
    await input.fill("<script>alert(1)</script>");
    await page.getByRole("button", { name: /afficher le suivi/i }).click();
    await expect(ERR(page).filter({ hasText: /(introuvable|aucune|inconnue)/i }).first()).toBeVisible();
    expect(await page.locator("script", { hasText: "alert(1)" }).count()).toBe(0);
  });

  test("bouton d'effacement des données de démonstration présent", async ({ page }) => {
    await page.goto("/suivi");
    await expect(page.getByRole("button", { name: /effacer les données de démonstration/i })).toBeVisible();
  });
});
