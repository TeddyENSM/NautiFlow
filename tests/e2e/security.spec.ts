import { expect, test } from "@playwright/test";
import { ROUTES, trackExternalRequests } from "./helpers";

test.describe("Sécurité : en-têtes et isolation", () => {
  for (const route of ["/", "/demande-transfert", "/suivi"]) {
    test(`en-têtes de sécurité sur ${route}`, async ({ request }) => {
      const res = await request.get(route);
      const h = res.headers();
      const csp = h["content-security-policy"] ?? "";
      expect(csp).toContain("default-src 'self'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("base-uri 'self'");
      expect(csp).toContain("form-action 'self'");
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).not.toMatch(/unsafe-eval/); // production : pas d'eval
      expect(csp).not.toMatch(/(^|\s)(https?:)?\/\/\S+/); // aucune source externe
      expect(h["x-content-type-options"]).toBe("nosniff");
      expect(h["referrer-policy"]).toBeTruthy();
      expect(h["permissions-policy"]).toMatch(/(camera|microphone|geolocation)=\(\)/);
      expect(h["cross-origin-opener-policy"]).toBe("same-origin");
      expect(h["x-powered-by"]).toBeUndefined();
    });
  }

  test("aucune requête hors origine sur toutes les routes (polices, scripts, images)", async ({ page, baseURL }) => {
    const external = trackExternalRequests(page, baseURL!);
    for (const route of ROUTES) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
    }
    expect(external).toEqual([]);
  });

  test("aucune requête réseau n'est émise à l'envoi du formulaire (simulation)", async ({ page, baseURL }) => {
    await page.goto("/demande-transfert");
    await page.waitForLoadState("networkidle");
    const posts: string[] = [];
    page.on("request", (r) => {
      if (r.method() !== "GET") posts.push(`${r.method()} ${r.url()}`);
    });
    await page.getByRole("button", { name: /^suivant/i }).click();
    expect(posts).toEqual([]);
    expect(baseURL).toBeTruthy();
  });

  test("pas de console error ni exception de page sur toutes les routes", async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") problems.push(`console: ${m.text()}`);
    });
    for (const route of ROUTES) await page.goto(route);
    expect(problems).toEqual([]);
  });

  test("pas de secret ni de clé dans les bundles servis", async ({ page, request }) => {
    await page.goto("/");
    const scripts = await page.locator("script[src]").evaluateAll((s) => s.map((x) => (x as HTMLScriptElement).src));
    for (const src of scripts.slice(0, 20)) {
      const body = await (await request.get(src)).text();
      expect(body).not.toMatch(/(sk_live|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|api[_-]?key\s*[:=]\s*["'][A-Za-z0-9]{16,})/);
    }
  });

  test("liens externes : rel noopener noreferrer si target=_blank", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      const bad = await page.locator('a[target="_blank"]:not([rel~="noopener"])').count();
      expect(bad, route).toBe(0);
    }
  });
});
