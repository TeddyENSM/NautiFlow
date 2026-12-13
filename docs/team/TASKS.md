# NautiFlow — Liste de tâches partagée (Mission 2 : développement du MVP)

Source de vérité produit : le cahier des charges utilisateur (« Prompt maître »), résumé ci-dessous.
En cas de conflit avec les docs de la mission 1 (ux.md, marin.md, archi.md, qa.md), **le cahier des charges et ce fichier priment**.
Ce fichier est tenu par le lead. Pour changer un statut : message au lead.

## Décisions du lead (D = décision, s'appliquent à tous)

- D1 Mode simulation : aucune donnée n'est envoyée à un serveur ou un tiers. Pas d'email, pas de paiement, pas d'auth, pas de géoloc.
- D2 Persistance locale :
  - brouillon du formulaire en `sessionStorage` (clé `nautiflow:draft`), effacé après envoi ;
  - demandes simulées en `localStorage` (clé `nautiflow:demo-requests`) **sans données de contact** : pas de nom, prénom, email ni téléphone ; seulement le type de client, le bateau, les ports, les dates, la méthode, le statut, la référence et `createdAt` ;
  - bouton « Effacer les données de démonstration » sur `/demande-transfert`, `/suivi` et `/politique-confidentialite`.
- D3 Formulaire `/demande-transfert` :
  - client component multi-étapes (5 étapes + confirmation), progression visible, retour arrière ;
  - validation côté client par fonctions pures dans `src/lib/validation/` (sans dépendance), réutilisables plus tard côté serveur ;
  - focus sur le titre d'étape à chaque changement, résumé d'erreurs accessible.
- D4 Référence de démo : format `NF-DEMO-XXXXXX` (6 caractères base32 sans ambiguïté). Référence d'exemple fixe : `NF-DEMO-EXEMPLE`, issue des données de démo et marquée « exemple fictif ».
- D5 Dépendances ajoutées :
  - runtime : `lucide-react` ;
  - dev : `@playwright/test`, `@axe-core/playwright`, `vitest`.
  - Rien d'autre sans accord du lead (pas de zod, pas d'UI kit, pas de lib d'animation).
- D6 Rendu :
  - Server Components par défaut ; `'use client'` seulement pour formulaire, suivi, dashboard, menu mobile, header au scroll ;
  - `cacheComponents` actif : `useSearchParams` / `localStorage` uniquement dans des composants client (`useSearchParams` sous `<Suspense>`) ;
  - pas de `cookies()` ni `headers()` dans les pages.
- D7 Sécurité : en-têtes statiques dans `next.config.ts` (CSP sans nonce, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors none, COOP), `poweredByHeader: false`. Pas de HSTS : hébergeur inconnu.
- D8 Coordonnées et légal : aucune coordonnée réelle inventée. Toute valeur inconnue est affichée « [À compléter] », depuis `src/content/site-config.ts`.
- D9 Mentions obligatoires :
  - bandeau global non sticky : « Prototype de projet entrepreneurial — les demandes et opérations présentées sur ce site sont simulées. » ;
  - « Démonstration — données fictives » sur `/suivi` et sur le dashboard.
- D10 Vocabulaire interdit : celui de `marin.md` §4 (garanti, sans risque, nos clients, nos skippers, prix à partir de, devis instantané, tracking…).

## Tokens Tailwind (noms figés, utilisés par tous)

Défini dans `src/app/globals.css` via `@theme` :

| Token | Valeur | Usage |
|---|---|---|
| `ink` | #092333 | nuit |
| `sea-700` | #164B63 | océan |
| `sea-600` | #1F6E75 | turquoise profond |
| `sea-500` | #2A8990 | turquoise, décor / UI seulement, jamais de texte |
| `sea-300` | #6FC3C9 | sur sombre |
| `surface` | #F5F4F0 | blanc cassé |
| `surface-alt` | #E7ECEC | gris clair |
| `accent` | #E49A54 | aplat de bouton avec texte `ink`, ou texte sur `ink` seulement |
| `danger` | #B3261E | erreurs |
| `warning-text` | #9A5413 | avertissements |
| `muted` | #4F6B78 | texte secondaire |

- Polices : `font-display` (Fraunces) et `font-sans` (Manrope).
- Rayons : 2px, 4px et 999px.

## Routes (cahier des charges)

| Route | Page |
|---|---|
| `/` | Accueil |
| `/services` | Hub court vers les deux services (cible de « Nos services ») |
| `/services/convoyage-maritime` | Convoyage maritime |
| `/services/transport-maritime` | Transport maritime comme cargaison |
| `/particuliers` | Particuliers |
| `/professionnels` | Professionnels |
| `/fonctionnement` | Comment ça marche ? |
| `/demande-transfert` | Formulaire de demande |
| `/suivi` | Suivi de démonstration |
| `/espace-professionnel-demo` | Tableau de bord de démonstration |
| `/faq` | Questions fréquentes |
| `/contact` | Contact (formulaire simulé) |
| `/mentions-legales`, `/politique-confidentialite`, `/conditions-generales` | Modèles juridiques à compléter |

## Propriété des fichiers (un fichier = un propriétaire)

| Agent | Fichiers |
|---|---|
| lead | `docs/team/TASKS.md`, `CLAUDE.md`, `docs/PROJECT_STATUS.md`, intégration finale |
| archi (Frontend) | `package.json`, lockfile, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `README.md`, `.github/**`, `src/app/**` (sauf T7), `src/components/{layout,ui,sections,forms}/**`, `src/lib/**`, `src/types/**`, `public/**` |
| ux | `src/app/suivi/**`, `src/app/espace-professionnel-demo/**`, `src/components/{tracking,dashboard}/**` (T7, réattribué), `src/components/brand/**` (logo horizontal + icône, illustrations SVG : hero, carte de zone, schémas de processus, illustrations des services, motifs), `docs/product-brief.md`, `docs/sitemap.md`, `docs/design-system.md`, `docs/user-journeys.md` |
| marin | `src/content/**` (`site-content.ts`, `faq.ts`, `site-config.ts`, `demo-data.ts`, textes légaux), `docs/maritime-content.md`, `docs/maritime-terminology.md` |
| qa | `tests/**`, `playwright.config.ts`, `vitest.config.mts`, `docs/qa-report.md` |

Pour toucher le fichier d'un autre agent, lui envoyer un message.

## Tâches

| # | Tâche | Resp. | Dépend de | Statut |
|---|---|---|---|---|
| T1 | L0 fondations | archi | — | fait |
| T2 | Docs produit + composants brand (logo, illustrations SVG) | ux | tokens figés | fait |
| T3 | Contenus de toutes les pages, FAQ, site-config, données de démo, docs maritimes | marin | types (T1) | fait |
| T4 | Layout : header sticky, menu mobile, footer, bandeau prototype | archi | T1 | fait |
| T5 | Pages vitrine : accueil, services ×3, particuliers, professionnels, fonctionnement, FAQ, contact, légal | archi | T2, T3, T4 | fait |
| T6 | Formulaire multi-étapes + validation + stockage local + confirmation | archi | T1, T3 | fait |
| T7 | `/suivi` + `/espace-professionnel-demo` | **ux** (réattribué) | T3, API storage d'archi | fait |
| T8 | Config Playwright/Vitest, tests unitaires validation/stockage, e2e parcours + axe + responsive | qa | T1 | fait |
| T9 | Revue QA complète, `docs/qa-report.md`, corrections remontées | qa | T5-T7 | fait (finalisé par le lead) |
| T10 | Intégration, build final, `CLAUDE.md`, `README`, `PROJECT_STATUS` | lead | tout | fait |

Détail T1 (archi) :
- nettoyer le template, `lang="fr"` ;
- polices ; tokens `@theme` ci-dessus ;
- installer les dépendances D5 ;
- scripts `typecheck`, `test`, `test:e2e`, `check` ; `engines` (Node >= 24.15) et `.nvmrc` ;
- restaurer le README et le `.gitignore` du commit 782a013 (+ entrées du template et rapports Playwright) ;
- en-têtes D7 ;
- types de domaine dans `src/types/domain.ts` (Boat, Customer, TransferRequest, TransferMethod, TransferStatus, Provider, Skipper, MaritimeCarrier, Port, ServicePartner) ;
- primitives `ui` ;
- vérifier `npm run build`.

---

# Mission 3 : simulateur, transport routier, cadre juridique, sécurité et assurances

Demande utilisateur (2026-12-13) : quatre chantiers.
1. Simulateur de devis : interface complète, mais aucun prix défini.
2. Transport routier.
3. Recherche juridique et réglementaire.
4. Page « Sécurité et assurances ».
Aucun devis réel n'existe pour calibrer : **aucun montant en euros nulle part**.

## Décisions du lead (M3)
- M3-D1 Prix :
  - **Aucun montant, aucune fourchette chiffrée, aucun symbole €** dans l'UI.
  - Le moteur de tarification existe mais n'est pas calibré : `src/lib/simulator/pricing-config.ts` contient des paramètres `null` et `calibrated: false`, et `estimatePrice()` renvoie `null` tant qu'il n'est pas calibré.
  - L'UI affiche « Tarification non calibrée : le chiffrage sera établi sur devis après étude ».
  - Un test e2e vérifie l'absence de « € » et de montants.
- M3-D2 Ce que le simulateur produit à la place : un **bilan d'orientation**.
  - Pour chaque mode (convoyage, transport embarqué, transport routier) : compatibilité indicative (adapté / à étudier / peu adapté / non adapté), avec les raisons en clair.
  - Facteurs de coût identifiés, avec un niveau d'influence (faible / moyen / fort) et pourquoi. Exemples : distance, dimensions, convoi exceptionnel, saison, grutage, mâtage, retour du convoyeur, urgence.
  - Niveau de complexité du dossier.
  - Documents à préparer et points à vérifier (assurance, papiers, francisation).
  - Délai indicatif de préparation en catégories qualitatives, sans date promise.
  - Prochaines étapes, et un CTA pour transformer la simulation en demande de transfert, avec préremplissage du formulaire.
  - Mention permanente : « Simulation indicative, ne constitue ni un devis ni une validation de sécurité ».
- M3-D3 Deux parcours de simulation sur `/simulateur` :
  - « Particulier / acheteur » : moins d'une minute, environ 8 questions.
  - « Professionnel » : plusieurs bateaux (lot), récurrence, bilan comparatif par bateau et synthèse du lot.
  - Aucune donnée de contact. Résultat partageable par impression ; la persistance sur l'appareil est facultative et ne se fait que sous la clé `nautiflow:simulations`, effaçable.
- M3-D4 Transport routier : troisième mode, `roadTransport` dans `TransferMethod`.
  - Nouvelle page `/services/transport-routier`, option dans le formulaire et dans le simulateur.
  - Contraintes : gabarit, convoi exceptionnel, mât, ber, grutage et mise à l'eau, accès au site.
  - Règles chiffrées seulement si elles sont sourcées par marin.
- M3-D5 Juridique : `docs/legal-regulatory.md` (marin).
  - Chaque affirmation a une source officielle vérifiée (URL et date de consultation) ; ce qui n'est pas vérifié est classé « à confirmer ».
  - Seules les affirmations sourcées passent dans le site, avec leur lien.
  - Pas de conseil juridique : mention « information générale, à faire valider par un professionnel du droit ».
- M3-D6 Page `/securite-assurances` : ce que la plateforme contrôle, ce qui ne dépend pas de NautiFlow, et le cadre réglementaire résumé avec ses sources.
  - Contrôles décrits : attestations d'assurance et qualifications des prestataires, état des lieux photo, procès-verbal de livraison, vérification de l'assurance du client, traçabilité.
  - Rédigée au conditionnel ou au futur de projet, jamais « garanti ».
- M3-D7 Navigation : ajouter « Simulateur » dans le header. Ajouter le transport routier et Sécurité et assurances au footer et au hub `/services`.

## Propriété des fichiers (M3)
| Agent | Fichiers |
|---|---|
| marin | `docs/legal-regulatory.md`, `docs/simulator-model.md` (règles métier du bilan), `src/content/**` |
| archi | `src/types/**`, `src/lib/**` (dont `src/lib/simulator/**` : moteur pur, pricing-config non calibré), `src/components/{layout,ui,sections,forms}/**`, `src/app/**` sauf ce qui appartient à ux |
| ux | `src/app/simulateur/**`, `src/components/simulator/**`, `src/components/brand/**`, `src/app/suivi/**`, `src/app/espace-professionnel-demo/**`, `src/components/{tracking,dashboard}/**`, docs produit |
| qa | `tests/**`, configs de test, `docs/qa-report.md` |

## Tâches M3
| # | Tâche | Resp. | Dépend de | Statut |
|---|---|---|---|---|
| M3-1 | Recherche juridique et réglementaire sourcée, en mer et sur route | marin | — | fait |
| M3-2 | Modèle métier du simulateur (`docs/simulator-model.md`) | marin | — | fait |
| M3-3 | Contenus : transport routier, sécurité et assurances, simulateur, FAQ et légal mis à jour | marin | M3-1, M3-2 | fait |
| M3-4 | Types, moteur `src/lib/simulator` (pur, testable), `pricing-config` non calibré | archi | M3-2 | fait |
| M3-5 | Pages `/services/transport-routier` et `/securite-assurances`, nav, formulaire à 3 modes + préremplissage depuis le simulateur | archi | M3-3, M3-4 | fait |
| M3-6 | UI du simulateur `/simulateur` (2 parcours, bilan, impression) + illustration du transport routier | ux | M3-4 | fait |
| M3-7 | Tests unitaires du moteur, e2e des nouvelles pages, absence de prix, revue des sources juridiques | qa | M3-4 à M3-6 | fait |
| M3-8 | Intégration, vérification finale, docs (CLAUDE.md, PROJECT_STATUS) | lead | tout | fait |
