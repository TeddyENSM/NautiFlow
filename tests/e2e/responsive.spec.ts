import { expect, test } from "@playwright/test";
import { ROUTES } from "./helpers";

test.describe("Responsive : pas de dépassement horizontal, contenu lisible", () => {
  for (const route of ROUTES) {
    test(`${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth, `${route} déborde horizontalement`).toBeLessThanOrEqual(innerWidth);

      // Cibles tactiles >= 24px (WCAG 2.5.8) pour les boutons et liens visibles hors texte courant
      const small = await page.evaluate(() => {
        const out: string[] = [];
        document.querySelectorAll<HTMLElement>("button, [role=button], input:not([type=hidden]), select, textarea").forEach((el) => {
          let r = el.getBoundingClientRect();
          // Radios/cases : la cible effective est l'étiquette englobante ou associée (WCAG 2.5.8).
          if (el instanceof HTMLInputElement && (el.type === "radio" || el.type === "checkbox")) {
            const lab = el.closest("label") ?? (el.id ? document.querySelector(`label[for="${el.id}"]`) : null);
            if (lab) r = lab.getBoundingClientRect();
          }
          const cs = getComputedStyle(el);
          if (cs.visibility === "hidden" || cs.display === "none") return;
          if (r.width === 0 || r.height === 0) return;
          if (r.width < 24 || r.height < 24) out.push(`${el.tagName}#${el.id} ${Math.round(r.width)}x${Math.round(r.height)} ${(el.textContent ?? "").trim().slice(0, 20)}`);
        });
        return out;
      });
      expect(small, "cibles < 24 px").toEqual([]);

      // Taille de texte de base >= 16px
      const base = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
      expect(base).toBeGreaterThanOrEqual(16);
    });
  }

  test("zoom 200 % / reflow 320 px : le formulaire reste utilisable", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/demande-transfert");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    await expect(page.getByRole("button", { name: /^suivant/i })).toBeVisible();
  });
});
