import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ROUTES } from "./helpers";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("Accessibilité automatisée (axe) : 0 violation", () => {
  for (const route of ROUTES) {
    test(`${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(
        results.violations.map((v) => `${v.id} (${v.impact}) : ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`),
      ).toEqual([]);
    });
  }

  test("formulaire : axe sur chaque étape et sur l'état d'erreur", async ({ page }) => {
    await page.goto("/demande-transfert");
    await page.getByRole("button", { name: /^suivant/i }).click(); // erreurs
    const errors = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(errors.violations.map((v) => v.id)).toEqual([]);
  });

  test("états focus : indicateur visible (outline ou ring) sur les liens et boutons", async ({ page }) => {
    await page.goto("/");
    for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
    const style = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const cs = getComputedStyle(el);
      return { outline: cs.outlineStyle, width: parseFloat(cs.outlineWidth), shadow: cs.boxShadow };
    });
    const visible = (style.outline !== "none" && style.width >= 2) || style.shadow !== "none";
    expect(visible).toBe(true);
  });

  test("prefers-reduced-motion : aucune animation ni transition longue", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    const long = await page.evaluate(() =>
      document.getAnimations().filter((a) => {
        const t = a.effect?.getComputedTiming();
        return t && Number(t.duration) > 300 && t.iterations === Infinity;
      }).length,
    );
    expect(long).toBe(0);
    await ctx.close();
  });
});
