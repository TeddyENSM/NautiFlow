# NautiFlow

Plateforme de coordination de transferts maritimes de bateaux de plaisance.

## Projet

NautiFlow est un prototype de projet entrepreneurial étudiant : une plateforme de services maritimes spécialisée dans le transfert de bateaux de plaisance.

Périmètre initial :
- convoyage maritime ;
- transport maritime comme cargaison ;
- clients particuliers et professionnels ;
- zone de service : Bretagne, Loire-Atlantique, Vendée, Charente-Maritime, jusqu'à La Rochelle.

## Statut

Prototype. Les demandes, références et suivis présentés sont **simulés** : aucune donnée n'est envoyée à un serveur ou à un tiers, aucune prestation n'est active.

## Démarrer

Prérequis : Node.js 24.15 ou plus (voir `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement (Turbopack) |
| `npm run build` / `npm start` | build et serveur de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | tests unitaires (Vitest) |
| `npm run test:e2e` | tests e2e (Playwright, sur build de production) |
| `npm run check` | lint + typecheck + tests unitaires |

## Variables d'environnement

Voir `.env.example`.

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (métadonnées, Open Graph, `sitemap.xml`, `robots.txt`). Vide en local : repli sur `http://localhost:3000`. Aucun domaine n'est défini par défaut. |

## Stack

Next.js 16 (App Router, `cacheComponents`, `partialPrefetching`), React 19, TypeScript strict, Tailwind CSS 4, Lucide React.

Tailwind est chargé par `@tailwindcss/turbopack` (pas de PostCSS) : ne jamais utiliser `next build --webpack`, les styles ne seraient pas générés.

## Arborescence

```
src/app            routes (App Router)
src/components     layout, ui, sections, forms, dashboard, tracking, brand
src/content        contenus et données de démonstration
src/lib            utilitaires, validation, stockage local
src/types          types de domaine
docs               documentation produit et d'équipe
```
