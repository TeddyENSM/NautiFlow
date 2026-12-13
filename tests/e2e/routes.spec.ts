import { expect, test } from "@playwright/test";
import { PROTOTYPE_BANNER, ROUTES } from "./helpers";

test.describe("Routes : structure et métadonnées", () => {
  const titles = new Map<string, string>();

  for (const route of ROUTES) {
    test(`${route} : 200, lang=fr, h1 unique, titre, bandeau prototype`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", "fr");
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("main")).toHaveCount(1);
      await expect(page.getByRole("banner").first()).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();

      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title).not.toMatch(/create next app/i);
      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(50);
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
      titles.set(route, title);

      await expect(page.getByText(PROTOTYPE_BANNER).first()).toBeVisible();
    });
  }

  test("titres uniques sur toutes les routes", async ({ page }) => {
    const seen = new Map<string, string>();
    for (const route of ROUTES) {
      await page.goto(route);
      const title = await page.title();
      expect(seen.has(title), `${route} duplique le titre de ${seen.get(title)}`).toBe(false);
      seen.set(title, route);
    }
  });

  test("route inconnue : 404 propre avec lien de retour", async ({ page }) => {
    const response = await page.goto("/cette-page-nexiste-pas");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("link", { name: /accueil/i }).first()).toBeVisible();
  });

  test("lien d'évitement : premier élément focusable, mène au contenu", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /(aller au|passer au) contenu/i });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#/);
  });

  test("navigation principale : tous les liens du header et du footer répondent", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page
      .locator("header a[href], footer a[href]")
      .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href") ?? ""));
    const internal = [...new Set(hrefs.filter((h) => h.startsWith("/")))];
    expect(internal.length).toBeGreaterThan(5);
    for (const href of internal) {
      const res = await request.get(href.split("#")[0] || "/");
      expect(res.status(), href).toBeLessThan(400);
    }
  });

  test("bouton « Demander un transfert » présent dans l'en-tête et mène au formulaire", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("banner").getByRole("link", { name: /demander un transfert/i });
    await expect(cta).toBeVisible();
    await cta.click();
    await expect(page).toHaveURL(/\/demande-transfert/);
  });

  test("aucun lien ni bouton décoratif : tout lien a une cible, tout bouton un nom", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      const badLinks = await page.locator('a:not([href]), a[href="#"], a[href=""]').count();
      expect(badLinks, `${route} : liens sans cible`).toBe(0);
      const buttons = page.getByRole("button");
      const n = await buttons.count();
      for (let i = 0; i < n; i++) {
        const name = (await buttons.nth(i).innerText()).trim() ||
          (await buttons.nth(i).getAttribute("aria-label")) || "";
        expect(name.length, `${route} : bouton sans nom accessible`).toBeGreaterThan(0);
      }
    }
  });
});
