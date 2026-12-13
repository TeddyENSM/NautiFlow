@AGENTS.md

# NautiFlow — instructions permanentes du projet

## Identité et périmètre
NautiFlow est un **prototype de projet entrepreneurial étudiant** : une start-up maritime régionale qui coordonne le transfert de bateaux de plaisance.
- **Services :** deux.
  1. **Convoyage maritime** : le bateau navigue par ses propres moyens avec un skipper professionnel indépendant.
  2. **Transport maritime comme cargaison** : le bateau est chargé à bord d'un navire adapté. Cette solution est étudiée au cas par cas, jamais présentée comme disponible partout.
- **Zone :** Bretagne, Loire-Atlantique, Vendée, Charente-Maritime, jusqu'à La Rochelle.
- **Cibles :** particuliers, et professionnels (chantiers, constructeurs, concessionnaires, courtiers, ports, loueurs, services nautiques).
- **Valeur :** analyse technique, choix du mode, coordination des professionnels, suivi et traçabilité.

NautiFlow coordonne : ce sont les prestataires indépendants qui réalisent les missions.

Référence produit : `docs/cahier-des-charges.md`. Décisions d'implémentation D1 à D10 : `docs/team/TASKS.md`. État courant : `docs/PROJECT_STATUS.md`.

## Limites de la simulation (non négociables)
- **Aucun envoi de données :** rien ne part vers un serveur ou un tiers. Pas d'email, pas de paiement, pas d'authentification, pas de géolocalisation, pas d'analytics, pas de cookies.
- **Stockage navigateur uniquement :**
  - le brouillon du formulaire va en `sessionStorage` (`nautiflow:draft`) ;
  - les demandes simulées vont en `localStorage` (`nautiflow:demo-requests`), **sans nom, prénom, email ni téléphone**.
  - Un bouton « Effacer les données de démonstration » existe sur `/demande-transfert`, `/suivi` et `/politique-confidentialite`.
- **Références de démo :** au format `NF-DEMO-XXXXXX` (alphabet Crockford, voir `src/lib/reference.ts`). L'exemple fixe est `NF-DEMO-EXEMPLE`.
- **Mention globale obligatoire :** « Prototype de projet entrepreneurial — les demandes et opérations présentées sur ce site sont simulées. »
- **Suivi et espace pro :** « Démonstration — données fictives ».

## Simulateur et tarification (mission 3)
- **Simulateur :** `/simulateur` produit un **bilan d'orientation**, pas un prix. Il compare les 3 modes (convoyage, transport embarqué, transport routier) et liste les facteurs de coût avec leur niveau d'influence, la complexité, les documents et les points à vérifier. Il peut ensuite préremplir `/demande-transfert`.
  - Moteur pur : `src/lib/simulator/`.
  - Règles : `docs/simulator-model.md`.
  - Seuils : `simulatorThresholds` dans `src/content/simulator.ts`. Les seuils sourcés y sont distincts des hypothèses [H], qui restent à faire valider.
- **Aucun montant ni symbole € nulle part.** `src/lib/simulator/pricing-config.ts` reste à `null` avec `calibrated: false`, et `estimatePrice()` renvoie `null`. On ne calibre qu'avec de vrais devis collectés, sur décision du porteur de projet. Des tests vérifient l'absence de prix.
- **Juridique :** `docs/legal-regulatory.md`.
  - [V] vérifié, [R] résumé, [C] à confirmer.
  - Seuls les points [V] sont publiés sur le site, avec leur lien et leur date de consultation. Ils sont accompagnés de la mention « information générale, à faire valider par un professionnel du droit ».

## Règles de rédaction
- Français, vouvoiement, phrases courtes, vocabulaire nautique précis (voir `docs/maritime-terminology.md`).
- **N'inventer jamais :**
  - clients, témoignages, avis, partenaires, statistiques ou prix ;
  - SIRET, adresse, téléphone, email, assureur ou responsable de traitement. Toute valeur inconnue s'affiche « [À compléter] » via `src/content/site-config.ts`.
- **Mots interdits :** garanti, sans risque, assuré par nous, 100 % sécurisé, meilleur prix, nos clients, nos skippers, nos partenaires, avis clients, devis instantané, prix à partir de, tracking (dire « suivi »).
- **Aucune promesse absolue** de sécurité, de délai ou de prix.
- **Qualifications :** jamais de diplôme unique présenté comme obligatoire.
- **Juridique :** aucune règle sans source officielle vérifiée ; sinon « à vérifier selon votre situation et auprès des professionnels concernés ».

## Règles de développement
- **Stack :** Next.js 16.5 (App Router, `cacheComponents`, `partialPrefetching`, `ensureStatic = "navigation"` sur le layout racine), React 19, TypeScript strict, Tailwind 4 (configuré dans `src/app/globals.css` via `@theme`), Lucide React.
- **Docs Next :** cette version de Next diffère des connaissances générales. Lire `node_modules/next/dist/docs/` avant d'utiliser une API Next.
- **Build :** Tailwind est chargé par `@tailwindcss/turbopack`. **Ne jamais** lancer `next build --webpack`.
- **Composants :**
  - Server Components par défaut. `'use client'` seulement pour l'interactivité : formulaire, suivi, dashboard, header, menu.
  - `localStorage`, `sessionStorage` et `useSearchParams` uniquement en client ; `useSearchParams` sous `<Suspense>`.
  - Jamais `cookies()` ni `headers()` dans une page : elles doivent rester statiques.
- **Contenus :** tous les textes sont dans `src/content/**`. Les composants ne contiennent pas de texte métier, sauf les micro-libellés d'interface.
- **Couleurs (tokens) :** `ink`, `sea-700`, `sea-600`, `sea-500`, `sea-300`, `surface`, `surface-alt`, `accent`, `danger`, `warning-text`, `muted`.
  - `sea-500` (#2A8990) et `accent` (#E49A54) ne servent **jamais** pour du texte sur fond clair.
  - Les boutons orange portent un texte `ink`.
  - Voir `docs/design-system.md`.
- **Polices :** Fraunces (`font-display`) et Manrope (`font-sans`) via `next/font`.
- **Accessibilité :** cible WCAG 2.2 AA.
  - un seul `h1` par page, titres uniques ;
  - labels visibles, erreurs reliées aux champs par `aria-describedby` ;
  - focus visible, cibles d'au moins 44 px ;
  - `prefers-reduced-motion` respecté.
- **Sécurité :** les en-têtes (CSP sans nonce, nosniff, etc.) sont dans `next.config.ts`. Pas de secret dans Git. Toute variable d'environnement doit être documentée dans `.env.example`.
- **Validation :** fonctions pures dans `src/lib/validation/`, réutilisables côté serveur plus tard.

## Arborescence et propriétaires historiques
| Chemin | Contenu | Rôle |
|---|---|---|
| `src/app/**` | routes | Frontend |
| `src/components/{layout,ui,sections,forms}` | composants | Frontend |
| `src/components/{brand,tracking,dashboard}` | logo, illustrations SVG, suivi, dashboard | UX |
| `src/content/**` | textes, FAQ, légal, données de démo | Expert maritime |
| `src/lib/**` | validation, stockage, référence, SEO | Frontend |
| `src/types/domain.ts` | types de domaine (Boat, Customer, TransferRequest…) | Frontend |
| `tests/**`, `playwright.config.ts`, `vitest.config.mts` | tests | QA |
| `docs/**` | documentation | Tous |

## Commandes
```bash
npm run dev          # développement, http://localhost:3000
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm test             # Vitest (tests/unit)
npm run test:e2e     # Playwright + axe (build de prod servi sur le port 3100 ; installer chromium : npx playwright install chromium)
npm run build        # build de production
npm run check        # lint + typecheck + unitaires
```
Un seul `next build` à la fois : les builds partagent `.next`.

## Rôles de l'équipe d'agents (Agent Teams)
Le lead (Opus) coordonne, arbitre, intègre et teste. Il tient `docs/team/TASKS.md`.

| Agent | Rôle |
|---|---|
| ux | Product Manager / UX Designer : sitemap, parcours, design system, composants brand |
| marin | Expert maritime / content designer : textes, terminologie, formulations à risque, données de démo |
| archi | Frontend Engineer : architecture, pages, formulaire, intégration |
| qa | QA / accessibilité / sécurité, indépendant : tests, revue critique, `docs/qa-report.md` |

Règles :
- un fichier = un propriétaire ;
- se transmettre les demandes par message ;
- ne jamais déclarer une tâche terminée sans lint, typecheck, build et vérification.
