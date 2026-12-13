import { expect, test } from "@playwright/test";
import { PROTOTYPE_BANNER, ROUTES } from "./helpers";

// D10 (marin.md §4) : vocabulaire interdit tant que cela n'existe pas.
const FORBIDDEN: [RegExp, string][] = [
  [/\b(prix|délai|délais|sécurité|livraison|transport|convoyage)s?\s+garanti(e|s|es)?\b/i, "promesse « garanti »"],
  [/\bgaranti(e|s|es)?\s+(sans|à|sur)\b/i, "promesse « garanti »"],
  [/sans risques?\b/i, "sans risque"],
  [/assuré(e|s)? par nous|nous assurons votre/i, "assuré par nous"],
  [/100\s?%\s?sécuris/i, "100 % sécurisé"],
  [/meilleur prix/i, "meilleur prix"],
  [/livraison à date fixe/i, "date fixe"],
  [/\bnos (skippers|partenaires|clients|équipages|navires)\b/i, "nos skippers/partenaires/clients"],
  [/avis clients?|témoignages? (de )?clients?/i, "avis clients"],
  [/plus de \d+\s*(convoyages|transferts|clients|missions)/i, "chiffre inventé"],
  [/devis instantané|devis immédiat/i, "devis instantané"],
  [/prix à partir de|à partir de \d+\s*(€|euros)/i, "prix à partir de"],
  [/\b\d[\d\s.,]*\s?(€|euros)\b/i, "prix en euros (aucun tarif inventé)"],
  [/\btracking\b/i, "tracking"],
  [/uber du convoyage/i, "uber du convoyage"],
  [/réservez|réserver maintenant|payer en ligne|paiement sécurisé/i, "réservation/paiement"],
  [/lorem ipsum|TODO|Create Next App|Vercel/i, "contenu provisoire/template"],
  [/\b0[1-9]([ .]?\d{2}){4}\b/, "numéro de téléphone"],
  [/\b\d{3}\s?\d{3}\s?\d{3}\s?\d{5}\b/, "SIRET"],
];

test.describe("Honnêteté et vocabulaire (D1, D9, D10)", () => {
  for (const route of ROUTES) {
    test(`${route} : aucun terme interdit, aucune coordonnée inventée`, async ({ page }) => {
      await page.goto(route);
      let text = await page.locator("body").innerText();
      // La page de FAQ/légal peut citer les termes dans une négation explicite : on retire les phrases « ne … pas / aucun ».
      text = text.split(/(?<=[.!?\n])/).filter((s) => !/\b(aucun|aucune|ne |n'|pas de|pas d')/i.test(s)).join(" ");
      for (const [re, label] of FORBIDDEN) {
        const m = text.match(re);
        expect(m, `${route} : ${label} → « ${m?.[0]} »`).toBeNull();
      }
    });
  }

  test("emails : seuls des emails du domaine réservé .invalid ou « [À compléter] »", async ({ page }) => {
    for (const route of ["/contact", "/mentions-legales", "/politique-confidentialite", "/conditions-generales"]) {
      await page.goto(route);
      const text = await page.locator("main").innerText();
      const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
      for (const e of emails) expect(e, route).toMatch(/\.(invalid|example)$|example\.(com|org)$/);
    }
  });

  test("pages légales : éléments manquants affichés « [À compléter] », pas de SIRET/siège inventés", async ({ page }) => {
    await page.goto("/mentions-legales");
    await expect(page.getByText(/\[À compléter\]/).first()).toBeVisible();
    await expect(page.getByText(/(SIRET|SIREN|RCS)\s*:?\s*\d/i)).toHaveCount(0);
  });

  test("politique de confidentialité : décrit le fonctionnement simulé et l'effacement", async ({ page }) => {
    await page.goto("/politique-confidentialite");
    const main = page.getByRole("main");
    await expect(main).toContainText(/simul/i);
    await expect(main).toContainText(/(sessionStorage|stockage (local|du navigateur)|navigateur)/i);
    await expect(page.getByRole("button", { name: /effacer les données de démonstration/i })).toBeVisible();
  });

  test("pas de faux clients, témoignages, avis, partenaires ou statistiques sur l'accueil", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/ils nous font confiance|★{2,}|\d([.,]\d)? ?\/ ?5/i)).toHaveCount(0);
    // innerText = texte rendu (exclut le CSS des illustrations SVG).
    expect(await page.locator("main").innerText()).not.toMatch(/\b\d{2,}\s*(\+|%)\s/);
  });

  test("bandeau prototype présent sur chaque page et non sticky", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      const banner = page.getByText(PROTOTYPE_BANNER).first();
      await expect(banner).toBeVisible();
      const position = await banner.evaluate((el) => {
        let n: HTMLElement | null = el as HTMLElement;
        while (n) {
          const p = getComputedStyle(n).position;
          if (p === "sticky" || p === "fixed") return p;
          n = n.parentElement;
        }
        return "static";
      });
      expect(position, `${route} : bandeau sticky`).toBe("static");
    }
  });

  test("les deux services sont différenciés et le transport n'est pas présenté comme systématique", async ({ page }) => {
    await page.goto("/services/transport-maritime");
    await expect(page.getByRole("main")).toContainText(/(au cas par cas|étude spécifique|chaque demande)/i);
    await page.goto("/services/convoyage-maritime");
    await expect(page.getByRole("main")).toContainText(/(par ses propres moyens)/i);
    await expect(page.getByRole("main")).not.toContainText(/diplôme (unique )?obligatoire/i);
  });
});
