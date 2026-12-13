import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { dumpStorage, PRICE_RE, STORAGE_KEYS, trackExternalRequests } from "./helpers";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const DISCLAIMER = /Simulation indicative, ne constitue ni un devis ni une validation de sécurité/i;
const NOT_CALIBRATED = /Tarification non calibrée : le chiffrage sera établi sur devis après étude/i;

const NUMBERS: Array<[RegExp, string]> = [
  [/longueur/i, "11.5"], [/largeur/i, "3.8"], [/tirant d.eau/i, "1.8"],
  [/(masse|déplacement|poids)/i, "6.5"], [/tirant d.air/i, "17"],
];

/** Remplit l'étape courante de façon générique (champs vides uniquement) : robuste aux changements d'ordre. */
async function fillCurrentStep(page: Page) {
  const main = page.getByRole("main");
  for (const sel of await main.locator("select:visible").all()) {
    if (!(await sel.inputValue())) await sel.selectOption({ index: 1 });
  }
  for (const input of await main.locator("input:visible:not([type=radio]):not([type=checkbox])").all()) {
    if (await input.inputValue()) continue;
    const label = (await input.evaluate((el) => (el as HTMLInputElement).labels?.[0]?.textContent ?? "")) || "";
    const hit = NUMBERS.find(([re]) => re.test(label));
    if (hit) await input.fill(hit[1]);
    else if (/départ/i.test(label)) await input.fill("Lorient");
    else if (/arrivée/i.test(label)) await input.fill("La Rochelle");
  }
  for (const group of await main.locator("fieldset:visible, [role=radiogroup]:visible, [role=group]:visible").all()) {
    if ((await group.getByRole("radio").count()) > 0 && (await group.getByRole("radio", { checked: true }).count()) === 0) {
      await group.getByRole("radio").first().check();
    }
  }
}

async function runToResult(page: Page, finalName: RegExp) {
  for (let i = 0; i < 20; i++) {
    await fillCurrentStep(page);
    const final = page.getByRole("button", { name: finalName });
    if (await final.isVisible().catch(() => false)) {
      await final.click();
      return;
    }
    await page.getByRole("button", { name: /^suivant/i }).click();
  }
  throw new Error("bouton final introuvable");
}

test.describe("/simulateur", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/simulateur");
    await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
    await page.reload();
  });

  test("h1, parcours, mention de simulation et tarification non calibrée visibles", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1, name: /simulateur d.orientation/i })).toBeVisible();
    const group = page.getByRole("group", { name: /votre parcours/i }).or(page.getByRole("radiogroup", { name: /votre parcours/i }));
    await expect(group.getByRole("radio", { name: /particulier \/ acheteur/i })).toBeVisible();
    await expect(group.getByRole("radio", { name: /^professionnel/i })).toBeVisible();
    await expect(page.getByText(/ne (constitue|remplace) ni un devis/i).first()).toBeVisible();
  });

  test("parcours particulier jusqu'au bilan", async ({ page }) => {
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await runToResult(page, /^voir le bilan$/i);

    await expect(page.getByRole("heading", { level: 2, name: /bilan d.orientation/i })).toBeVisible();
    await expect(page.getByText(DISCLAIMER).first()).toBeVisible();
    await expect(page.getByText(NOT_CALIBRATED).first()).toBeVisible();
    // Les 3 modes sont présentés avec une compatibilité qualitative.
    const text = await page.getByRole("main").innerText();
    for (const re of [/convoyage maritime/i, /transport maritime|cargaison/i, /transport routier/i]) expect(text).toMatch(re);
    expect(text).toMatch(/adapté|à étudier|peu adapté|non adapté/i);
    expect(text.match(PRICE_RE)).toBeNull();
    expect(await page.content()).not.toContain("€");
  });

  test("parcours professionnel : lot de plusieurs bateaux, synthèse et bilan par bateau", async ({ page }) => {
    await page.getByRole("radio", { name: /^professionnel/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    const add = page.getByRole("button", { name: /ajouter un bateau/i });
    for (let i = 0; i < 4 && !(await add.isVisible().catch(() => false)); i++) {
      await fillCurrentStep(page);
      await page.getByRole("button", { name: /^suivant/i }).click();
    }
    await expect(add).toBeVisible();
    await add.click();
    const del = page.getByRole("button", { name: /supprimer le bateau 2/i });
    await expect(del).toBeVisible();
    await del.click();
    await expect(del).toHaveCount(0);
    await add.click();
    await runToResult(page, /^voir le bilan du lot$/i);

    await expect(page.getByRole("heading", { level: 2, name: /bilan/i }).first()).toBeVisible();
    await expect(page.getByText(DISCLAIMER).first()).toBeVisible();
    await expect(page.getByText(NOT_CALIBRATED).first()).toBeVisible();
    expect((await page.getByRole("main").innerText()).match(PRICE_RE)).toBeNull();
  });

  test("erreurs : résumé accessible quand l'étape est vide", async ({ page }) => {
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await page.getByRole("button", { name: /^suivant/i }).click();
    const alert = page.getByRole("alert").filter({ hasText: /veuillez corriger/i });
    await expect(alert).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  test("CTA « Transformer en demande » : formulaire prérempli, aucune donnée de contact", async ({ page }) => {
    const external = trackExternalRequests(page, "http://localhost:3100");
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await runToResult(page, /^voir le bilan$/i);

    await page.getByRole("link", { name: /transformer en demande de transfert/i }).first().click();
    await expect(page).toHaveURL(/\/demande-transfert/);

    const draft = (await page.evaluate((k) => sessionStorage.getItem(k), STORAGE_KEYS.draft)) ?? "";
    expect(draft).not.toBe("");
    const parsed = JSON.parse(draft);
    const v = parsed.values ?? {};
    for (const k of ["lastName", "firstName", "email", "phone", "company"]) {
      expect(v[k] ?? "", `champ ${k}`).toBe("");
    }
    expect(v.lengthM).toBeTruthy();
    // Le formulaire est affiché sur l'étape 1 (contact) : nom, prénom, e-mail et téléphone vides.
    await expect(page.getByLabel(/^nom( \*)?$/i)).toHaveValue("");
    await expect(page.getByLabel(/adresse e-?mail/i)).toHaveValue("");
    // Les données bateau préremplies sont conservées à l'étape suivante.
    const dump = await dumpStorage(page);
    expect(dump.local + dump.session).not.toMatch(/@|\b0[1-9]\d{8}\b/);
    expect(external).toEqual([]);
  });

  test("persistance facultative : rien n'est stocké sans consentement, effaçable ensuite", async ({ page }) => {
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await runToResult(page, /^voir le bilan$/i);
    expect(await page.evaluate(() => localStorage.getItem("nautiflow:simulations"))).toBeNull();

    await page.getByRole("checkbox", { name: /enregistrer cette simulation sur cet appareil/i }).check();
    const stored = await page.evaluate(() => localStorage.getItem("nautiflow:simulations"));
    expect(stored).not.toBeNull();
    expect(stored).not.toMatch(/@|email|phone|lastName|firstName/i);

    await page.getByRole("button", { name: /^recommencer/i }).first().click();
    await page.getByRole("button", { name: /effacer les simulations enregistrées/i }).click();
    expect(await page.evaluate(() => localStorage.getItem("nautiflow:simulations"))).toBeNull();
  });

  test("impression du bilan : emulateMedia print sans erreur, contenu utile conservé", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await runToResult(page, /^voir le bilan$/i);

    await page.emulateMedia({ media: "print" });
    await expect(page.getByText(/bilan d.orientation/i).first()).toBeVisible();
    await expect(page.getByText(DISCLAIMER).filter({ visible: true }).first()).toBeVisible();
    // Les boutons d'action n'ont pas de sens sur papier.
    for (const b of await page.getByRole("button", { name: /imprimer le bilan/i }).all()) await expect(b).toBeHidden();
    const pdf = await page.pdf({ format: "A4" });
    expect(pdf.byteLength).toBeGreaterThan(2000);
    await page.emulateMedia({ media: "screen" });
    expect(errors).toEqual([]);
  });

  test("« Imprimer le bilan » appelle window.print sans planter", async ({ page }) => {
    await page.addInitScript(() => { (window as unknown as { __printed: number }).__printed = 0; window.print = () => { (window as unknown as { __printed: number }).__printed++; }; });
    await page.goto("/simulateur");
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await runToResult(page, /^voir le bilan$/i);
    await page.getByRole("button", { name: /imprimer le bilan/i }).first().click();
    expect(await page.evaluate(() => (window as unknown as { __printed: number }).__printed)).toBe(1);
  });

  test("axe sur le bilan", async ({ page }) => {
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    await runToResult(page, /^voir le bilan$/i);
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
  });

  test("bateau non navigable : le bilan n'annonce pas le convoyage comme adapté", async ({ page }) => {
    await page.getByRole("radio", { name: /particulier \/ acheteur/i }).check();
    await page.getByRole("button", { name: /^commencer/i }).click();
    for (let i = 0; i < 20; i++) {
      await fillCurrentStep(page);
      const nav = page.getByRole("group", { name: /navigue/i }).getByRole("radio", { name: /^non/i });
      if (await nav.count()) await nav.first().check();
      const fin = page.getByRole("button", { name: /^voir le bilan$/i });
      if (await fin.isVisible().catch(() => false)) { await fin.click(); break; }
      await page.getByRole("button", { name: /^suivant/i }).click();
    }
    await expect(page.getByRole("heading", { level: 2, name: /bilan d.orientation/i })).toBeVisible();
    await expect(page.getByRole("main")).toContainText(/non adapté/i);
  });
});
