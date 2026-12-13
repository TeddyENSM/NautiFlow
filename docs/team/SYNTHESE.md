# NautiFlow — Synthèse de la mission 1 (audit et conception)

Lead : Opus. Spécialistes (Sonnet) : ux, marin, archi, qa. Date : 2026-12-13.
Sources détaillées : `ux.md` (v3.4), `marin.md` (v2), `archi.md`, `qa.md` (v1). Aucun fichier de code modifié.

## 1. Conclusions par agent

**ux (Product / UX)**
- Sitemap ramené de 14 à 9 routes MVP.
- Formulaire sur une page.
- Thème clair unique.
- Fraunces + Manrope.
- Tokens couleur avec contrastes calculés.
- Motifs cartographiques en SVG.
- Honnêteté « prototype » visible partout.

**marin (métier)**
- Matrice indicative convoyage / cargaison sur 15 critères. Elle sert d'aide à l'étude humaine, jamais de décision automatique.
- Étapes opérationnelles des deux modes.
- « Suivi » = référence, statuts, journal horodaté, documents, contact unique. Pas de GPS ni d'AIS.
- 8 champs obligatoires.
- Glossaire et liste de mots interdits.
- Points d'assurance et de réglementation à faire valider par des professionnels.

**archi (architecture)**
- Socle conservé. Site entièrement statique (`cacheComponents` + `ensureStatic`).
- Route groups `(site)`, `(demande)`, `(legal)`. Contenus séparés dans `src/content`.
- Server Action + zod.
- Anti-spam : honeypot + rate limit en mémoire.
- Tests : Vitest + Playwright + axe. CI GitHub Actions.
- Lots L0 à L7, avec un propriétaire unique par fichier.

**qa (accessibilité, sécurité, conformité)**
- Cible WCAG 2.2 AA. Combinaisons de couleurs interdites recensées.
- CSP sans nonce + en-têtes de sécurité.
- RGPD : minimisation, une seule case de consentement, pas de cookies.
- Definition of Done en 8 points et critères stop-ship.
- 11 risques classés.
- `npm audit --omit=dev` : 0 vulnérabilité.

## 2. Consensus et désaccords

**Consensus**
- Aucun contenu inventé.
- Formulaire sur une page, utilisable sans JS.
- Pas de mode sombre.
- Pas de cookies ni d'analytics.
- Pas de CAPTCHA tiers.
- Le turquoise #2A8990 et l'orange #E49A54 ne servent jamais pour du texte sur fond clair.

**Désaccords résolus**

| Sujet | Issue |
|---|---|
| Wizard en 6 étapes ou page unique | Page unique (ux s'est rangé à archi et qa) |
| 14 ou 9 routes | 9 routes |
| Case « prototype » | Supprimée, remplacée par une phrase sous le bouton |
| Union stricte sur `mode` | Rejetée, 3 valeurs (marin) |
| `/demande` ou `/demande-etude` | `/demande-etude` |
| Lucide ou icônes maison | SVG maison |
| Menu mobile | `<details>` + îlot client minimal |
| Délai minimal anti-spam | Abandonné : il ne fonctionne pas sur une page statique |
| Texte de `/merci` | Aucune promesse de réception ni de suivi tant que rien n'est conservé |

**Désaccords restants**
- Lighthouse CI (résolu en fin de mission) : non bloquant. Le contrôle d'accessibilité bloquant repose sur axe et une revue manuelle (accord qa / archi).
- Unité du poids : marin indique des kg en §7 et des tonnes en §9. On retient les tonnes.

## 3. Décisions en attente de l'utilisateur

- **D1 :** mode démo (rien n'est envoyé ni conservé) ou collecte réelle. Une collecte réelle suppose un sous-traitant, un registre, une conservation de 6 mois et une procédure d'effacement. Recommandation : mode démo.
- **D2 :** hébergeur et domaine. Ils conditionnent HSTS, le rate limit, `allowedOrigins` et les mentions légales.
- **D3 :** nouvelles dépendances et Node ≥ 24.15.
  - Runtime : zod.
  - Dev : vitest, @testing-library, jsdom, @playwright/test, @axe-core/playwright.
- **D4 :** CSP sans nonce, avec `unsafe-inline`. C'est le prix des pages statiques.
- **D5 :** identité de l'éditeur et du responsable de traitement.
- **D6 :** restaurer le README et le `.gitignore` d'origine (écrasés par le template), puis committer `AGENTS.md`, `docs/` et le lockfile.
