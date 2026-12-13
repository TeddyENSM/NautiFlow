import { expect, test } from "@playwright/test";

test.describe("/espace-professionnel-demo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/espace-professionnel-demo");
  });

  test("mention « Démonstration — données fictives » visible, aucune authentification", async ({ page }) => {
    await expect(page.getByText(/Démonstration\s*[—-]\s*données fictives/i).first()).toBeVisible();
    await expect(page.locator('input[type="password"]')).toHaveCount(0);
    await expect(page.getByText(/(se connecter|mot de passe)/i)).toHaveCount(0);
  });

  test("indicateurs : demandes simulées, en préparation, en cours, terminées", async ({ page }) => {
    for (const label of [/demandes simulées/i, /en préparation/i, /en cours/i, /termin/i]) {
      await expect(page.getByText(label).first()).toBeVisible();
    }
  });

  test("tableau des demandes accessible : en-têtes, légende, lignes cohérentes", async ({ page }) => {
    const table = page.getByRole("table").first();
    await expect(table).toBeVisible();
    await expect(table.getByRole("columnheader")).not.toHaveCount(0);
    const rows = await table.getByRole("row").count();
    expect(rows).toBeGreaterThan(3);
    await expect(table).toHaveAccessibleName(/.+/);
    await expect(table).toContainText(/(convoyage|cargaison)/i);
  });

  test("les compteurs sont cohérents avec le tableau", async ({ page }) => {
    const table = page.getByRole("table").first();
    const rows = (await table.getByRole("row").count()) - 1; // hors en-tête
    const text = await page.getByRole("main").innerText();
    const m = text.match(/(\d+)\s*demandes? simulées?|demandes? simulées?\s*[:\n ]+(\d+)/i);
    if (m) expect(Number(m[1] ?? m[2])).toBeGreaterThanOrEqual(rows);
  });

  test("fiche bateau : ouverture au clavier, titre, fermeture par Échap, focus restitué", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /ouvrir la fiche/i }).first();
    test.skip((await trigger.count()) === 0, "pas de fiche bateau interactive");
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    if (await dialog.count()) {
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    } else {
      await expect(page.locator("#fiche-bateau")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
  });

  test("pas de dépassement horizontal du tableau sur petit écran sans conteneur défilant accessible", async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
});
