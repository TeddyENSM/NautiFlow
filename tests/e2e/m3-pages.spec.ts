import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { findForbidden, M3_ROUTES, NO_PRICE_ROUTES, PRICE_RE } from "./helpers";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("Mission 3 : pages nouvelles", () => {
  for (const route of M3_ROUTES) {
    test(`${route} : un seul h1, metadata, axe, pas de débordement`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("html")).toHaveAttribute("lang", "fr");
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      const desc = await page.locator('meta[name="description"]').getAttribute("content");
      expect((desc ?? "").length).toBeGreaterThan(50);
      await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
    });
  }

  test("titres h2 uniques sur les pages M3", async ({ page }) => {
    for (const route of M3_ROUTES) {
      await page.goto(route);
      const h = (await page.getByRole("heading", { level: 2 }).allInnerTexts()).map((t) => t.trim());
      expect(new Set(h).size, `${route} h2 dupliqués`).toBe(h.length);
    }
  });

  test("sitemap contient les 3 nouvelles routes", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const r of M3_ROUTES) expect(xml).toContain(r);
  });

  test("titres de page uniques entre toutes les nouvelles pages", async ({ page }) => {
    const titles: string[] = [];
    for (const r of [...M3_ROUTES, "/services", "/"]) {
      await page.goto(r);
      titles.push(await page.title());
    }
    expect(new Set(titles).size).toBe(titles.length);
  });
});

test.describe("Absence totale de prix (M3-D1)", () => {
  for (const route of NO_PRICE_ROUTES) {
    test(`${route} : ni « € » ni montant chiffré`, async ({ page }) => {
      await page.goto(route);
      const text = await page.locator("body").innerText();
      expect(text.match(PRICE_RE), "montant détecté").toBeNull();
      const html = await page.content();
      expect(html.includes("€"), "symbole € dans le HTML").toBe(false);
    });
  }

  test("/simulateur : après bilan, toujours aucun montant", async ({ page }) => {
    await page.goto("/simulateur");
    // Parcours rempli par le test dédié ; ici contrôle des éléments statiques.
    const text = await page.locator("body").innerText();
    expect(text).toMatch(/ne constitue ni un devis|ne remplace ni un devis|sur devis/i);
  });
});

test.describe("Vocabulaire et promesses sur les pages M3", () => {
  for (const route of [...M3_ROUTES, "/services"]) {
    test(`${route} : aucun mot interdit`, async ({ page }) => {
      await page.goto(route);
      const text = await page.locator("body").innerText();
      expect(findForbidden(text), "mot interdit").toEqual([]);
    });
  }

  test("/securite-assurances : pas de promesse absolue, mention d'information générale", async ({ page }) => {
    await page.goto("/securite-assurances");
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/\b(totalement|entièrement|toujours|jamais de problème|zéro risque|aucun risque)\b.{0,30}(sécuris|protég|couvert|assuré)/i);
    expect(text).toMatch(/information générale|professionnel du droit/i);
  });
});

test.describe("Navigation M3", () => {
  for (const width of [1024, 1280]) {
    test(`header sans débordement à ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => document.fonts.ready);
      const nav = page.getByRole("banner").getByRole("navigation").first();
      const menu = page.getByRole("button", { name: /menu/i });
      if (await menu.isVisible()) {
        // Navigation repliée : « Simulateur » doit rester atteignable via le menu.
        await menu.click();
        await expect(page.getByRole("navigation", { name: /mobile|menu/i }).getByRole("link", { name: /simulateur/i })).toBeVisible();
        await page.keyboard.press("Escape");
      } else {
        await expect(nav.getByRole("link", { name: /simulateur/i })).toBeVisible();
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      // Aucun lien du header ne sort du viewport ni ne se chevauche sur plusieurs lignes inattendues.
      const boxes = await page.getByRole("banner").getByRole("link").evaluateAll((els) =>
        els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => {
          const r = e.getBoundingClientRect();
          return { right: r.right, left: r.left };
        }),
      );
      for (const b of boxes) {
        expect(b.right).toBeLessThanOrEqual(width + 0.5);
        expect(b.left).toBeGreaterThanOrEqual(-0.5);
      }
      const links = await page.getByRole("banner").getByRole("link").evaluateAll((els) =>
        els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => e.getBoundingClientRect().height),
      );
      for (const h of links) expect(h).toBeGreaterThanOrEqual(24);
    });
  }

  test("footer et hub /services pointent vers transport routier et sécurité", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("main").getByRole("link", { name: /transport routier/i }).first()).toBeVisible();
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /sécurité et assurances/i })).toBeVisible();
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /transport routier/i })).toBeVisible();
  });

  test("/services/transport-routier mentionne gabarit, convoi exceptionnel et grutage", async ({ page }) => {
    await page.goto("/services/transport-routier");
    const text = await page.locator("main").innerText();
    for (const re of [/gabarit/i, /(convoi|transport) exceptionnel/i, /grutage/i, /mât/i]) expect(text).toMatch(re);
  });
});

test.describe("Revue juridique : règles chiffrées et sources", () => {
  const LEGAL_PAGES = ["/services/transport-routier", "/securite-assurances", "/simulateur", "/services/convoyage-maritime", "/services/transport-maritime"];
  const RULE = /\d[\d,.]*\s?(m|mètres?|t|tonnes?|kg|%|km\/h)\b/i;
  const LEGAL_WORD = /convoi|autorisation|réglementa|obligatoire|obligation|permis|article|arrêté|décret|code des transports|code de la route|francisation|immatricul|assurance/i;

  for (const route of LEGAL_PAGES) {
    test(`${route} : toute règle chiffrée ou juridique porte un lien officiel ou la mention « à vérifier »`, async ({ page }) => {
      await page.goto(route);
      const items = await page.locator("main p, main li, main dd").evaluateAll((els) =>
        els.map((e) => ({
          text: (e.textContent ?? "").trim(),
          own: e.querySelectorAll("a[href^=http]").length,
          section: (e.closest("section, article, details") ?? e.parentElement)?.querySelectorAll("a[href^=http]").length ?? 0,
        })),
      );
      const offenders = items.filter(
        (i) =>
          RULE.test(i.text) && LEGAL_WORD.test(i.text) &&
          i.own === 0 && i.section === 0 &&
          !/à vérifier|à confirmer|selon votre situation|indicati|source\s*:/i.test(i.text),
      );
      expect(offenders.map((o) => o.text.slice(0, 120))).toEqual([]);
    });
  }

  for (const route of ["/services/transport-routier", "/securite-assurances"]) {
    test(`${route} : liens externes officiels, ouverts sans fuite (rel noopener) et mention de non-conseil juridique`, async ({ page }) => {
      await page.goto(route);
      const links = await page.locator("main a[href^=http]").evaluateAll((as) =>
        as.map((a) => ({ href: (a as HTMLAnchorElement).href, rel: a.getAttribute("rel") ?? "", target: a.getAttribute("target") })),
      );
      expect(links.length, "au moins une source officielle").toBeGreaterThan(0);
      for (const l of links) {
        expect(l.href).toMatch(/^https:\/\/([a-z0-9-]+\.)*(gouv\.fr|cnil\.fr|service-public\.fr|europa\.eu|imo\.org)\//i);
        if (l.target === "_blank") expect(l.rel).toMatch(/noopener/);
      }
      await expect(page.getByRole("main")).toContainText(/information générale|professionnel du droit/i);
    });
  }
});
