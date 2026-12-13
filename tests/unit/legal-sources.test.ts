import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** M3-D5 : toute URL citée dans le site doit venir de docs/legal-regulatory.md et être officielle. */
const ROOT = path.resolve(import.meta.dirname, "../..");
const LEGAL_DOC = path.join(ROOT, "docs/legal-regulatory.md");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(p) ? [p] : [];
  });
}
const urlRe = /https?:\/\/[^\s"'`)<>\]]+/g;
const clean = (u: string) => u.replace(/[.,;]+$/, "");

const OFFICIAL = /^https:\/\/([a-z0-9-]+\.)*(cnil\.fr|legifrance\.gouv\.fr|service-public\.fr|ecologie\.gouv\.fr|mer\.gouv\.fr|developpement-durable\.gouv\.fr|securite-routiere\.gouv\.fr|economie\.gouv\.fr|entreprises\.gouv\.fr|douane\.gouv\.fr|interieur\.gouv\.fr|gouv\.fr|europa\.eu|eur-lex\.europa\.eu|imo\.org|ccmm\.fr|umm\.fr)(\/|$)/;
const SITE_OWN = /^https?:\/\/(localhost|nautiflow|www\.w3\.org|schema\.org)/i;

const files = walk(path.join(ROOT, "src/content"));
const found = files.flatMap((f) =>
  (readFileSync(f, "utf8").match(urlRe) ?? []).map((u) => ({ file: path.relative(ROOT, f), url: clean(u) })),
).filter((x) => !SITE_OWN.test(x.url));

describe("sources juridiques affichées sur le site", () => {
  it("docs/legal-regulatory.md existe (livrable marin M3-1)", () => {
    expect(existsSync(LEGAL_DOC)).toBe(true);
  });

  it("chaque URL de src/content est HTTPS et d'un domaine officiel", () => {
    const bad = found.filter((x) => !OFFICIAL.test(x.url));
    expect(bad).toEqual([]);
  });

  it("chaque URL de src/content figure dans docs/legal-regulatory.md", () => {
    if (!existsSync(LEGAL_DOC)) return expect.fail("docs/legal-regulatory.md absent");
    const doc = readFileSync(LEGAL_DOC, "utf8");
    const docUrls = new Set((doc.match(urlRe) ?? []).map(clean));
    const missing = found.filter((x) => !docUrls.has(x.url));
    expect(missing).toEqual([]);
  });

  it("le document juridique date chaque source (date de consultation) et classe le non vérifié", () => {
    if (!existsSync(LEGAL_DOC)) return expect.fail("docs/legal-regulatory.md absent");
    const doc = readFileSync(LEGAL_DOC, "utf8");
    expect(doc).toMatch(/consult/i);
    expect(doc).toMatch(/à confirmer/i);
    expect(doc).toMatch(/information générale|professionnel du droit/i);
  });
});

describe("vocabulaire des contenus (src/content)", () => {
  const forbidden = /sans risque|assuré par nous|100\s?%\s?sécuris|sécurisé à 100|meilleur prix|nos clients|nos skippers|nos partenaires|avis clients|devis instantané|prix à partir de/i;
  it("aucun mot interdit dans les fichiers de contenu", () => {
    const hits = files.filter((f) => forbidden.test(readFileSync(f, "utf8"))).map((f) => path.relative(ROOT, f));
    expect(hits).toEqual([]);
  });

  it("aucune promesse « garanti » non niée", () => {
    const hits: string[] = [];
    for (const f of files) {
      for (const line of readFileSync(f, "utf8").split("\n")) {
        if (/\bgaranti(e|s|es)?\b/i.test(line) && !/\b(pas|aucun|aucune|ni|non|sans|jamais)\b/i.test(line)) hits.push(`${path.relative(ROOT, f)}: ${line.trim()}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it("aucun symbole € ni montant dans les contenus du simulateur et des services", () => {
    const hits = files.filter((f) => /€|\beuros?\b/i.test(readFileSync(f, "utf8"))).map((f) => path.relative(ROOT, f));
    expect(hits).toEqual([]);
  });
});
