import { expect, test } from "@playwright/test";

test.describe("Menu mobile / navigation", () => {
  test("au clavier : ouverture, Échap ferme et rend le focus, fermeture à la navigation", async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 1280) >= 1024, "menu mobile seulement sous le point de rupture");
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /menu/i });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const nav = page.getByRole("navigation", { name: /(mobile|menu)/i });
    await expect(nav.getByRole("link", { name: /nos services/i })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();

    await page.keyboard.press("Enter");
    await nav.getByRole("link", { name: /particuliers/i }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/particuliers/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("le bouton CTA « Demander un transfert » reste accessible sur mobile", async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 1280) >= 1024, "mobile uniquement");
    await page.goto("/");
    const cta = page.getByRole("link", { name: /demander un transfert/i }).first();
    await expect(cta).toBeVisible();
  });

  test("desktop : navigation visible sans bouton de menu", async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 1280) < 1024, "desktop uniquement");
    await page.goto("/");
    await expect(page.getByRole("button", { name: /^menu/i })).toBeHidden();
    for (const name of [/accueil/i, /nos services/i, /comment ça marche/i, /particuliers/i, /professionnels/i, /contact/i]) {
      await expect(page.getByRole("banner").getByRole("link", { name }).first()).toBeVisible();
    }
  });

  test("en-tête sticky : le focus n'est jamais masqué (WCAG 2.4.11)", async ({ page }) => {
    await page.goto("/faq");
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press("Tab");
      const box = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        const header = document.querySelector("header");
        if (!el || !header || header.contains(el) || el.matches("a[href^=\"#\"]")) return null; // lien d'évitement exclu
        const hr = getComputedStyle(header).position;
        if (hr !== "sticky" && hr !== "fixed") return null;
        const r = el.getBoundingClientRect();
        const h = header.getBoundingClientRect();
        // Masqué = recouvert par l'en-tête : intersection verticale avec sa boîte.
        return { overlap: Math.max(0, Math.min(r.bottom, h.bottom) - Math.max(r.top, h.top)), height: r.height };
      });
      if (box) expect(box.overlap, "élément focalisé recouvert par l'en-tête sticky").toBeLessThan(Math.max(1, box.height / 2));
    }
  });
});
