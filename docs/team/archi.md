# NautiFlow — Architecture Next.js / Frontend (archi)

Mission 1 : audit et conception. Aucune modification de code ou de config. Ce document est la seule sortie de archi.

## 0. Docs locales lues (node_modules/next/dist/docs/app/)

- `guides/forms.md`, `guides/server-actions.md`, `guides/data-security.md` (sections Server Actions, rate limiting, closures, allowed origins)
- `guides/content-security-policy.md` (nonces => rendu dynamique obligatoire)
- `guides/json-ld.md` (échapper `<` en `<`)
- `guides/internationalization.md` (inutile ici : site FR monolingue)
- `guides/keeping-pages-static.md` et `api-reference/file-conventions/route-segment-config/ensureStatic.md`
- `guides/adopting-partial-prefetching.md` et `api-reference/config/next-config-js/partialPrefetching.md`
- `api-reference/config/next-config-js/cacheComponents.md`, `api-reference/directives/use-cache.md`
- `guides/migrating-to-cache-components.md` (survol : sections runtime/edge)
- `getting-started/css.md` (setup Tailwind via `@tailwindcss/turbopack`), `guides/tailwind-v3-css.md` (confirme que v3 = PostCSS + `tailwind.config.js`, NON utilisé ici)
- `api-reference/config/next-config-js/turbopack.md`, `api-reference/cli/next.md` (flag `--webpack`)
- `guides/testing/vitest.md`, `guides/testing/playwright.md`
- `getting-started/metadata-and-og-images.md` (robots, sitemap, opengraph-image)

Versions npm vérifiées le 2026-12-13 : zod 4.6.7, vitest 5.1.2, @playwright/test 1.66.0, @axe-core/playwright 4.14.1.

## 1. Audit de l'existant

### À garder
- `package.json` : next 16.5.1, react/react-dom 19.3.1, tailwindcss + `@tailwindcss/turbopack` 4.3.3, TS strict, ESLint 10 flat config (`eslint.config.mjs` avec `eslint-config-next` core-web-vitals + typescript).
- `next.config.ts` : `cacheComponents: true`, `partialPrefetching: true` (requis ensemble, cf. partialPrefetching.md : sans cacheComponents, erreur de validation), règle turbopack `*.css -> @tailwindcss/turbopack`.
- `tsconfig.json` : alias `@/* -> ./src/*`, `strict`. Utilisable tel quel. `LayoutProps<"/">` (types de routes générés) déjà utilisé dans le layout : à conserver comme convention.
- Structure `src/app`.

### À remplacer
- `src/app/page.tsx` (page Vercel du template), `public/*.svg` (next, vercel, file, globe, window : inutiles), `src/app/favicon.ico` (à remplacer par l'icône NautiFlow).
- `src/app/layout.tsx` : metadata "Create Next App", polices Geist (par défaut ; à remplacer selon choix ux), `lang="en"`.
- `src/app/globals.css` : couleurs `--background/--foreground` génériques, mode sombre par `prefers-color-scheme`, `font-family: Arial` qui écrase la police next/font (anomalie : la variable `--font-sans` n'est pas appliquée au body).

### Anomalies
1. `lang="en"` : le site est en français => `lang="fr"` (a11y lecteurs d'écran, SEO, césure).
2. README et .gitignore du commit `782a013` écrasés par ceux de create-next-app (`git diff` : README remplacé, .gitignore remplacé). À restaurer/fusionner :
   - README : récupérer le contenu d'origine (NautiFlow, périmètre : convoyage, transport en cargaison, clients particuliers/pros, zone Bretagne -> La Rochelle, statut prototype d'entreprenariat) et y ajouter scripts, prérequis et arborescence. Ne pas garder le texte create-next-app.
   - .gitignore : réintégrer `.env.example` non ignoré (`!.env.example`), `dist/`, `coverage/`, et conserver les ajouts utiles du template (`*.tsbuildinfo`, `next-env.d.ts`, `.vercel`, `.pem`, logs). Attention : le template ignore `.env*` en bloc, ce qui ignorerait aussi `.env.example` ; garder la règle d'origine `!.env.example`.
   - Ajouter : `playwright-report/`, `test-results/`, `blob-report/`.
3. `AGENTS.md` non suivi par git : ce bloc est (re)généré par `next dev`; à committer (il l'indique lui-même) pour garder l'arbre propre.
4. `package.json` sans `engines` ni script `typecheck`, `test`, `test:e2e`. Vitest 5 + jsdom 31 exigent Node >= 24.15 (vitest.md) : ajouter `"engines": {"node": ">=24.15"}` et `.nvmrc`. `@types/node@^20` à passer à `@types/node@24` (la doc le demande explicitement).
5. `--webpack` : le loader `@tailwindcss/turbopack` ne fonctionne QUE sous Turbopack. `next build` utilise Turbopack par défaut en 16 ; ne jamais lancer `next build --webpack` / `--custom-webpack` (les CSS ne seraient pas traités par Tailwind). Le documenter dans le README.
6. Pas de PostCSS : pas de `postcss.config.*`, pas de `tailwind.config.*`. Configuration Tailwind = CSS-first (`@theme`). Si un outil exige PostCSS (Storybook, certains plugins Vite), il ne sera pas nécessaire ici.
7. Dossier `docs/`, `AGENTS.md`, `package-lock.json` non suivis : à ajouter au commit initial de la feature.

## 2. Arborescence cible

```
src/
├── app/
│   ├── layout.tsx                 # racine : <html lang="fr">, polices, <SkipLink/>, Header/Footer
│   ├── globals.css                # @import "tailwindcss" + @theme (tokens)
│   ├── not-found.tsx, error.tsx   # (error.tsx = client component)
│   ├── robots.ts, sitemap.ts      # metadata routes (statiques)
│   ├── icon.* / opengraph-image.* # assets fournis par ux
│   ├── (site)/                    # route group vitrine (aucun impact URL) : lot 1 = 9 routes (sitemap ux v3)
│   │   ├── page.tsx               # /
│   │   ├── services/page.tsx      # lot 2 : services/convoyage-maritime, services/transport-cargaison
│   │   ├── comment-ca-marche/page.tsx
│   │   ├── pour-les-professionnels/page.tsx
│   │   ├── a-propos/page.tsx
│   │   └── (legal)/               # route group sans URL, layout texte long
│   │       ├── mentions-legales/page.tsx
│   │       └── confidentialite/page.tsx
│   ├── (demande)/demande-etude/   # parcours formulaire (layout épuré, sans nav lourde)
│   │   ├── page.tsx               # formulaire (statique)
│   │   ├── actions.ts             # 'use server' : submitRequest
│   │   └── merci/page.tsx         # confirmation (statique, sans donnée perso)
│   └── (espace-client)/           # RÉSERVÉ évolution : suivi (hors MVP, dossier créé plus tard)
├── components/
│   ├── ui/                        # primitives sans logique métier : button, link-button, card, badge, alert, field, input, select, textarea, checkbox, radio-group, container, section, heading, details (FAQ)
│   ├── layout/                    # site-header, site-footer, main-nav, mobile-nav (client), skip-link
│   ├── sections/                  # blocs de page : hero, steps, service-cards, faq-list, cta-band, trust-notes
│   └── forms/                     # request-form (client), mode-switch, form-fields, form-status, submit-button
├── content/                       # contenus FR typés, source de vérité (marin) : services.ts, steps.ts, faq.ts, legal.ts, form-options.ts, site.ts (nom, zone, contact : seulement des faits validés)
├── lib/
│   ├── request/                   # schema.ts (zod), types.ts, normalize.ts, rate-limit.ts, honeypot.ts
│   ├── seo/                       # metadata.ts, json-ld.ts (échappe `<`)
│   ├── fonts.ts                   # next/font
│   └── cn.ts                      # utilitaire de classes (pas de lib : 5 lignes)
├── types/                         # types partagés hors domaine (ex. nav.ts)
└── proxy.ts                       # (NON créé pour l'instant ; cf. §6 headers)
tests/
├── unit/                          # *.test.ts(x) miroir de src/
└── e2e/                           # *.spec.ts Playwright
.github/workflows/ci.yml
```

Choix et justifications :
- `src/` conservé (déjà en place, alias `@/*`).
- Route groups : `(site)` / `(demande)` / `(legal)` pour des layouts différents sans changer les URL. Éviter plus de 3 groupes au MVP.
- URLs en français, kebab-case, sans accent. Le sitemap appartient à ux (v3 : `/demande-etude` retenu, pas `/demande`).
- Contenus séparés des composants (`content/`) : les agents métier modifient du texte sans toucher aux composants ; typage TS garantit l'exhaustivité.
- Pas de `i18n` routing (internationalization.md : utile seulement pour multi-locale). Si l'anglais arrive plus tard, on ajoutera un segment `[locale]` et `next-root-params`; ne pas l'anticiper.
- `components/ui` ne connaît pas `content/` ; `sections` peut importer `content` et `ui` ; `forms` peut importer `lib/request`. Jamais l'inverse (règle de dépendance à faire respecter en revue ; option `eslint-plugin-boundaries` non retenue : sur-ingénierie).

### Conventions de nommage
- Fichiers : kebab-case (`service-cards.tsx`). Composants : PascalCase exportés nommés (pas d'export default sauf fichiers imposés par Next : page, layout, etc.).
- Un composant par fichier ; props typées avec `type XProps`. Pas de `React.FC`.
- Fichiers `'use client'` uniquement quand nécessaire (état, handlers, `useActionState`) ; le plus bas possible dans l'arbre.
- Texte français dans `content/` ; identifiants de code en anglais, sauf les termes métier du domaine du formulaire (`convoyage`, `cargaison`) qui sont des valeurs d'enum stables, validées avec marin.
- Imports toujours par alias `@/…`.
- Tests : `tests/unit/**/*.test.ts(x)`, `tests/e2e/**/*.spec.ts`.

## 3. Stratégie de rendu (cacheComponents + partialPrefetching)

Principes retenus d'après `cacheComponents.md`, `use-cache.md`, `adopting-partial-prefetching.md`, `keeping-pages-static.md` :
- Avec `cacheComponents`, l'accès aux données est dynamique par défaut ; le shell est prérendu. Une page qui n'utilise ni `cookies()`, `headers()`, `params` dynamiques, `searchParams`, ni fetch non caché, est entièrement statique. Toute la vitrine est dans ce cas : **aucun** accès runtime dans les pages `(site)`, `(legal)` ni `demande-etude/*`.
- `partialPrefetching: true` : un `<Link>` par défaut préfetche l'App Shell de la destination (partagé par tous les liens). Pas de `prefetch={true}` nulle part au MVP (inutile, il ne sert que pour des données dépendant d'URL). `prefetch={false}` pour les liens vers les pages légales du footer si on veut limiter le bruit réseau (optionnel).
- **Verrou anti-régression** : exporter `export const ensureStatic = 'navigation'` depuis `app/(site)/layout.tsx` et `app/(demande)/layout.tsx` (ensureStatic.md : build en échec si une page passe en rendu requête). Les layouts doivent être des Server Components. Le build casse tôt si quelqu'un ajoute `cookies()` dans le shell. À valider à l'implémentation ; si la valeur ne convient pas à un layout racine, mettre sur chaque `page.tsx`.
- `'use cache'` : utile seulement pour des fonctions async coûteuses/partagées. Au MVP, les contenus viennent de modules TS (synchrones, déjà statiques) : **aucun `use cache` nécessaire**. Réserver à : (a) futur fetch CMS/API, (b) génération du sitemap si données externes. Si on l'utilise, `cacheLife` explicite et pas de lecture de cookies/headers à l'intérieur (les lire dehors et passer en arguments, use-cache.md).
- **Suspense** : aucune frontière nécessaire pour la vitrine statique. Prévoir Suspense uniquement autour de composants qui liraient des données runtime : (1) futur espace client (`cookies()` / session), (2) lien "reprendre ma demande" éventuel. Règle d'équipe : toute lecture runtime est confinée dans un composant feuille enveloppé dans `<Suspense fallback=...>` avec un squelette de même dimension (CLS) ; jamais dans un layout.
- Formulaire : la page `/demande-etude` est statique ; le composant `request-form` est un Client Component hydraté. L'action est un POST dynamique et n'affecte pas le caractère statique de la page. Pas de `revalidatePath` (aucune donnée affichée n'est modifiée) ; la redirection vers `/demande-etude/merci` se fait via `redirect()` dans l'action (placer après toute autre logique : redirect lève une exception).
- `/demande-etude/merci` : statique, ne reçoit **aucune donnée perso** en URL (pas de searchParams, ce qui l'empêcherait d'être statique et fuirait des données dans l'historique/logs). Si on veut afficher une référence de dossier, la retourner dans l'état de l'action (affichage in situ, sans redirect) ou via un cookie Suspensed (non retenu au MVP).
- `generateStaticParams` : non utilisé (aucune route dynamique au MVP). Si on ajoute `[slug]` (ex. guides), `generateStaticParams` obligatoire pour garder le prérendu.
- Metadata : `metadata` statique par page (fonction `buildMetadata()` dans `lib/seo`) ; `metadataBase` défini par variable d'environnement publique `NEXT_PUBLIC_SITE_URL` (jamais inventé : valeur à fournir ; en son absence, ne pas émettre canonical/OG absolus). JSON-LD : seulement `Organization` avec champs réels validés (nom NautiFlow, zone) ; échapper `<` (json-ld.md) ; rien d'inventé (pas d'adresse, pas de téléphone, pas d'avis, pas de note).
- Fonts : `next/font/google` dans `lib/fonts.ts`, auto-hébergées au build (aucune requête vers Google côté visiteur).
- Pas de `runtime = 'edge'` (interdit avec cacheComponents).
- Dev vs prod : le préfetching ne tourne pas en `next dev` ; tout test de navigation/préfetch se fait sur `next build && next start`.

## 4. Formulaire de demande d'étude

### Flux
`/demande-etude` (statique) -> composant client `RequestForm` (`useActionState`, `useFormStatus` pour le bouton) -> Server Action `submitRequest(prevState, formData)` -> validation -> résultat `{ status: 'success' | 'error', fieldErrors?, formError?, reference? }` rendu avec `aria-live="polite"` et focus sur le résumé d'erreurs. Fonctionne sans JS (progressive enhancement : `<form action>` natif), le comportement conditionnel convoyage/cargaison étant un enrichissement (voir plus bas).

Contraintes de doc :
- Un fichier `'use server'` ne doit exporter que des fonctions async : schémas zod et types dans `lib/request/` (pas dans `actions.ts`).
- L'action est un endpoint public POST : valider chaque entrée même si l'UI contraint (server-actions.md, "Treat every action as an untrusted entry point"). Pas d'auth au MVP (donc pas de contrôle d'appartenance) : ne jamais écrire de donnée serveur à partir d'un identifiant fourni par le client.
- Dispatch séquentiel côté client : pas de `Promise.all` d'actions.
- CSRF : contrôle Origin/Host fourni par Next. Si déploiement derrière proxy/CDN : `experimental.serverActions.allowedOrigins`. Taille corps 1 Mo par défaut : suffisant (pas d'upload au MVP). Multi-instances : `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` stable (self-hosting.md) ; on évite les closures sensibles (action définie dans `actions.ts`, pas inline).

### Validation : zod
Ajout de `zod` (4.x, ~1 dépendance runtime, 0 dépendance transitive, tree-shakable) : justification : la doc forms.md le recommande ; union discriminée `mode` + messages d'erreur FR + inférence de types TS partagés entre client et serveur (un seul schéma = une seule vérité) ; réécrire cela à la main coûte plus cher et plus d'erreurs. Alternative valibot (plus léger) : écartée car moins connue de l'équipe ; décision réversible car le schéma est isolé dans `lib/request/schema.ts`. Messages d'erreur FR via `error` personnalisé ; ne pas utiliser `flatten()` de l'ancienne API sans vérifier l'API zod 4 (utiliser `z.flattenError`/`z.treeifyError` selon doc zod 4 à l'implémentation).

Schéma (aligné sur marin.md §9 et ux.md §7) : **objet plat**, pas d'union stricte ; `mode` à 3 valeurs (`convoyage` | `cargaison` | `ne_sait_pas`, défaut `ne_sait_pas`, jamais forcé) et champs spécifiques facultatifs.
- 8 obligatoires : `profil` (particulier, chantier_naval, constructeur, concessionnaire, courtier, port, loueur), `nom` (2-100), `email`, `type_bateau` (voilier_monocoque, multicoque, moteur, semi_rigide, autre), `loa_m` (3-60), `lieu_depart`, `lieu_arrivee`, `consentement` (true).
- Facultatifs : largeur (1-15 m), tirant d'eau (0,2-6), tirant d'air (1-60), poids (0,1-100 t), état (navigue, a_verifier, ne_navigue_pas, inconnu), situation (a_flot, a_terre, inconnu), date + flexibilité (date_precise, plus_moins_semaine, plus_moins_mois, flexible), mode, téléphone, message (0-2000). Unités SI dans les données (m, t), conversion = affichage.
- Règle conditionnelle côté serveur : `structure` requise si `profil` != particulier (marin §3.1) via `superRefine`; tirant d'air requis seulement si voilier : à confirmer avec marin car il a réduit à 8 obligatoires.
- Les enums vivent dans `src/content/form-options.ts` (valeur technique + libellé FR) ; `schema.ts` les dérive (`as const`) : une seule source pour select et validation.
- Hors zone : le serveur n'ignore pas silencieusement ; il renvoie un avertissement non bloquant « hors périmètre actuel du prototype » (marin §3.3).
- Champ technique : honeypot (`website`, vide attendu). Longueur max par champ vérifiée AVANT toute regex (ReDoS) ; rejet NUL/caractères de contrôle.
Normalisation : trim, collapse espaces, rejet des caractères de contrôle, emails en minuscules. Aucune exécution/HTML du contenu : React échappe ; les valeurs ne sont jamais injectées dans `dangerouslySetInnerHTML`.

### Anti-spam (sans service tiers, sans tracking)
1. **Honeypot** : champ texte hors écran (libellé « Ne pas remplir », `autocomplete="off"`, `tabIndex={-1}`, positionné hors écran et non `display:none` seul ; faux positif => message générique, jamais de blocage visuel) ; si rempli, répondre succès simulé sans traitement.
2. **Temps minimal : abandonné** (objection qa retenue). Un horodatage serveur serait figé au build (page statique) et un horodatage client casserait le fonctionnement sans JS. Honeypot + rate limit suffisent au prototype.
3. **Rate limit** : en mémoire, par IP (`headers()` lu DANS l'action, autorisé car l'action est dynamique par nature), fenêtre glissante (ex. 5 requêtes / 10 min), `Map` module-level. Limites honnêtes : non partagé entre instances/redémarrages, IP via `x-forwarded-for` falsifiable hors proxy de confiance. Suffisant pour un prototype ; remplaçable plus tard par un store externe (Upstash/Redis) derrière la même interface `rateLimit(key)`.
4. Pas de CAPTCHA tiers au MVP (tracking, RGPD, a11y). Si besoin ultérieur : Cloudflare Turnstile ou équivalent, à valider avec qa.
5. Messages d'erreur génériques pour le rate limit (pas d'indication utile à l'attaquant).

### Où vont les données au stade prototype (option honnête)
Aucun backend, aucune base, aucun email. Options étudiées :
- A. **Aucune persistance (retenue)** : l'action valide, ne stocke rien, ne transmet rien ; la page de confirmation dit clairement : « Prototype : votre demande n'a pas été transmise ni conservée ». Honnête, zéro risque RGPD, mais le visiteur ne peut pas réellement obtenir une étude.
- B. **Récapitulatif à envoyer soi-même** (mailto: pré-rempli / texte copiable / export JSON téléchargeable côté client) : le visiteur garde le contrôle ; aucune donnée ne quitte le navigateur sauf par son propre envoi. Compatible prototype.
- C. Email transactionnel / Google Sheet / base (Resend, Postmark, Supabase, etc.) : **hors périmètre étudiant** : nécessite secret serveur, contrat de sous-traitance RGPD, durée de conservation, registre, etc. À n'ouvrir qu'avec décision explicite et validation qa.

**Décision archi (alignée avec qa, marin et le lead) : MODE DÉMO explicite, aucune persistance.** Option B (mailto/export) est abandonnée au MVP pour ne pas créer une demi-décision (objection qa).
- Variable serveur `DEMO_MODE` (défaut `true`, lue dans l'action et dans la page via une constante `lib/config.ts`; jamais `NEXT_PUBLIC_`). Tant que `DEMO_MODE` est vrai : aucun envoi, aucun stockage, aucune PII dans les logs (seulement `mode` et issue valide/invalide).
- Le formulaire affiche AVANT saisie un bandeau : « Démonstration : votre saisie n'est ni transmise ni conservée. » Le bouton reste « Envoyer ma demande d'étude » (libellé ux) mais `/demande-etude/merci` dit (texte marin) : « Votre demande a été validée dans cette démonstration mais n'est pas transmise ni conservée : NautiFlow est un prototype étudiant, aucune prestation n'est active. » Pas de référence, pas de « nous revenons vers vous ».
- Conservation « 6 mois » (arbitrage lead) : ne s'applique qu'à une collecte réelle ; en démo, `/confidentialite` dit « non conservé ». Une collecte réelle (email vers boîte d'équipe via sous-traitant, registre, procédure d'effacement, secret serveur, module `server-only`) est une décision de main/qa, hors prototype étudiant ; le branchement se fait derrière l'interface `RequestSink` (`NoopSink` au MVP).
- `/demande-etude/merci` est atteinte par `redirect()` ; le texte étant identique pour tous, aucun état n'est transporté.
- Test e2e obligatoire (qa) : le texte « n'est ni transmise ni conservée » est présent avant saisie et sur `/merci`.

### Structure de page (arbitrée avec ux et marin)
Une page, deux blocs : « L'essentiel » (8 champs) puis « Pour affiner l'étude » (facultatif), `fieldset`/`legend` numérotés, résumé d'erreurs focusable en haut, `aria-describedby`. Pas de wizard, pas de brouillon persisté, pas de préremplissage par searchParams. Plus de champs conditionnels convoyage/cargaison : le formulaire est identique pour les deux modes, ce qui supprime le besoin de JS pour l'affichage (le formulaire est donc 100 % fonctionnel sans JS ; seul `useActionState` apporte les erreurs inline).

## 5. Design system dans Tailwind v4

### Fonctionnement du loader (vérifié : getting-started/css.md, turbopack.md)
- `@tailwindcss/turbopack` est enregistré comme loader Turbopack pour `*.css` dans `next.config.ts` (déjà fait). Tailwind v4 est configuré dans le CSS, il n'y a ni `tailwind.config.js` ni PostCSS.
- Implications :
  1. **Build prod** : `next build` (Turbopack par défaut) fonctionne ; **`--webpack` casserait les styles** (aucun loader PostCSS). Verrouiller les scripts : ne pas ajouter de script webpack ; CI exécute `npm run build` uniquement.
  2. **Détection des classes** : Tailwind v4 scanne automatiquement les sources ; ne jamais construire de noms de classes dynamiques (`bg-${x}-500`) : utiliser des tables de correspondance complètes (`variant -> 'bg-sea-600 …'`). Si des fichiers hors `src/` (ex. `content/` est dans `src/` donc OK) portent des classes, utiliser `@source`.
  3. **Tests unitaires** : Vitest n'a pas besoin du CSS (les composants n'importent pas de CSS ; `globals.css` n'est importé que dans `layout.tsx`, jamais testé en unit). Ne pas importer `globals.css` dans les tests. Les tests visuels/a11y de contraste se font en Playwright sur build réel (le CSS y est vraiment compilé).
  4. **Storybook/Vite** : non prévu ; ils exigeraient PostCSS/Vite plugin (hors scope).
  5. `@theme inline` : à utiliser quand une valeur référence une variable CSS définie ailleurs (cas des polices `var(--font-…)` injectées par next/font) ; pour des valeurs littérales, `@theme` simple (génère les variables CSS exposées).
  6. Conserver `@import "tailwindcss";` en tête de `globals.css` ; ajouter des couches `@layer base` pour le reset typographique.

### Tokens (valeurs reçues de ux.md §5 ; structure)
```css
@import "tailwindcss";

@theme {
  --color-ink: #092333;
  --color-sea-700: #164B63;
  --color-sea-600: #1F6E75;
  --color-sea-500: #2A8990;   /* décor/UI non textuel uniquement */
  --color-sea-300: #6FC3C9;
  --color-surface: #F5F4F0;
  --color-surface-alt: #E7ECEC;
  --color-accent: #E49A54;
  --color-danger: #B3261E;
  --color-warning-text: #9A5413;
  --color-muted: #4F6B78;
  --radius-sm: 2px; --radius-md: 4px;      /* + rounded-full pour pastilles */
  --font-display: var(--font-fraunces);     /* à déclarer en @theme inline si var() */
  --font-sans: var(--font-manrope);
}
```
Remarques :
- Variables `--color-*` -> utilitaires `bg-sea-600`, `text-ink`, etc. Pas de couleurs en dur dans les composants.
- Mode sombre : supprimé du MVP (accord ux) ; `color-scheme: light` explicite.
- Respecter `prefers-reduced-motion` dans toute animation (`motion-safe:` / `motion-reduce:`).
- Focus visible : utilitaire global `:focus-visible` basé sur un token (contraste >= 3:1 par rapport au fond).
- Cibles tactiles >= 44 px pour boutons et champs (ux à confirmer).
- Breakpoints : défauts Tailwind ; éviter d'en ajouter.

### Polices via next/font
- `lib/fonts.ts` : 1 famille display + 1 famille texte maximum, `subsets: ['latin']`, `display: 'swap'`, variables CSS (`variable: '--font-sans-next'`), appliquées sur `<html className=…>`. `next/font/google` télécharge au build et auto-héberge (aucune requête client vers Google). Prérequis : accès réseau lors du build/CI (sinon `next/font/local` avec fichiers fournis dans `src/app/fonts/`). Familles retenues par ux : Fraunces (titres, poids 500-600, axe opsz) + Manrope (texte) ; Plex Mono abandonné. Les deux sont des variable fonts disponibles via next/font/google (à confirmer au build).
- Corriger l'anomalie `font-family: Arial` du body en la remplaçant par `font-family: var(--font-sans)` via `@layer base`.

## 5bis. Menu mobile (décision archi)
`<details>`/`<summary>` rendu côté serveur (fonctionne sans JS), plus un petit îlot client `NavDisclosureEnhancer` (`usePathname` + écouteur Échap) qui ferme le `<details>` à chaque navigation et sur Échap, avec retour du focus sur le `<summary>`. Raison : le header vit dans le layout et persiste entre navigations App Router, donc un `<details>` ouvert resterait ouvert après clic sur un lien. Pas de bouton client complet.

## 6. Sécurité headers (validé avec qa)

CSP à nonce => rendu dynamique de toutes les pages (content-security-policy.md : "you must use dynamic rendering to add nonces"). C'est incompatible avec l'objectif « pages statiques + App Shell préfetché ». Proposition :
- En-têtes via `headers()` dans `next.config.ts` (statique, sans proxy) : `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictive (camera, microphone, geolocation désactivés), `X-Frame-Options: DENY` ou `frame-ancestors 'none'`, `Strict-Transport-Security` (selon hébergement).
- CSP sans nonce : `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'` (`unsafe-eval` en dev seulement). Compromis assumé et documenté. Si qa exige nonce : bascule vers `proxy.ts` + rendu dynamique, avec perte du prérendu complet (à arbitrer par main).
- Ajouts demandés par qa et acceptés : `poweredByHeader: false`, COOP `same-origin`, `upgrade-insecure-requests`, `img-src` avec `data: blob:`, `X-Frame-Options` conservé en plus de `frame-ancestors`; HSTS seulement quand hébergeur/domaine connus (jamais preload); SRI expérimental non bloquant; module `server-only` dans `lib/request/*` serveur; aucune variable `NEXT_PUBLIC_` secrète.
- Limite assumée : rate limit en mémoire inefficace en serverless/multi-instance ; documenté comme limite, pas comme protection acquise (hébergement non décidé).
- JSON-LD avec `<` échappé.
- Pas de localStorage/sessionStorage de brouillon (qa : ePrivacy). Pas de scripts tiers, pas d'analytics, pas de cookies au MVP (donc pas de bandeau cookies nécessaire ; qa à confirmer).

## 7. Tests et CI

### Unit : Vitest 5 + Testing Library
- Dépendances de dev : `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `vite-tsconfig-paths`, `@types/node@24` (liste exacte de vitest.md). Node >= 24.15 requis.
- Cible : `lib/request/*` (schéma zod : valeurs limites, enum, honeypot, normalisation), `rate-limit` (fenêtre, injection d'horloge), `cn`, composants `ui` synchrones (rendu, a11y des labels, attributs aria). **Pas d'async Server Components** en unit (limite documentée dans vitest.md) ; `actions.ts` testé en appelant directement `submitRequest` avec un `FormData` (mock de `next/headers`).
- Seuils (accord qa) : pas de pourcentage global imposé au MVP ; 100 % de branches sur `lib/request/schema.ts` et `rate-limit.ts`.

### E2E : Playwright (+ `@axe-core/playwright`)
- Contre `next build && next start` (`webServer` dans `playwright.config.ts`) : prefetch et prérendu réels ; jamais contre `next dev` pour la partie navigation.
- Scénarios : navigation de tous les liens du sitemap (pas de 404, h1 unique, `lang="fr"`), parcours formulaire (succès, erreurs par champ, honeypot, rate limit), no-JS (désactiver JS : le formulaire reste soumettable), clavier (skip link, focus visible), axe sur chaque page (zéro violation `wcag2a/aa/22aa`), responsive (360 px, 768 px, 1280 px), `prefers-reduced-motion`.
- `instant()` de `@next/playwright` (guides/testing/playwright.md "Testing instant navigations") : à évaluer pour vérifier que la navigation affiche le shell sans attente ; optionnel.
- Scénarios obligatoires fournis par qa (propriétaire de `tests/**`) : (1) chaque route : 200, h1 unique, `lang=fr`, title unique, axe wcag2a/aa/21aa/22aa = 0 violation ; (2) skip link, parcours clavier, focus non masqué par le header sticky ; (3) formulaire : succès, erreurs par champ (résumé focusé, `aria-describedby`, saisies conservées), consentement requis, honeypot => succès simulé générique, rate limit => message générique, POST direct invalide rejeté, soumission sans JS, texte démo présent et absence de « reçue / nous revenons vers vous » ; (4) en-têtes sur `/` et `/demande-etude` ; (5) zéro requête hors origine ; (6) responsive 360/768/1280 et zoom 200 % ; (7) reduced-motion ; (8) liste noire de termes interdits sur le HTML rendu ; (9) menu mobile (Échap, focus, fermeture à la navigation). Cible WCAG 2.2 AA ; Lighthouse non bloquant (accord qa).
- Navigateurs : chromium en CI, firefox/webkit en nightly ou sur demande.

### Scripts à ajouter (lot 0)
`typecheck` (`tsc --noEmit`), `test` (`vitest run`), `test:e2e` (`playwright test`), `check` (`lint && typecheck && test`).

### CI GitHub Actions (`.github/workflows/ci.yml`)
- Déclencheurs : `pull_request` et `push` sur `main`. `concurrency` avec annulation des runs précédents.
- Jobs : (1) `quality` : checkout, `actions/setup-node` (Node 24.x, cache npm), `npm ci`, `npm run lint`, `npm run typecheck`, `npm run test` ; (2) `build-e2e` : `npm ci`, `npm run build`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, upload du `playwright-report/` en artefact si échec. Cache `.next/cache` (ci-build-caching.md existe dans la doc ; à lire à l'implémentation).
- Étape `npm audit --omit=dev --audit-level=high` et test e2e de non-régression des en-têtes CSP sur `/` et `/demande-etude` (demandes qa acceptées) ; test réseau : aucune requête hors origine (vérifie next/font). Lighthouse CI : optionnel, non bloquant (je le conteste comme gate : bruité en CI).
- `permissions: contents: read` minimal ; aucune secret requis au MVP.
- Pas de déploiement automatique au MVP (hébergement non décidé).
- Dependabot (npm + actions) hebdomadaire : optionnel.

## 8. Découpage en lots et propriété des fichiers

Règle générale : un fichier = un propriétaire. Un lot ne modifie pas les fichiers d'un autre lot ; demande via message au propriétaire.

| Lot | Contenu | Propriétaire de dossiers/fichiers | Dépend de |
|---|---|---|---|
| L0 Fondations | Nettoyage template, `lang="fr"`, restauration README/.gitignore, scripts npm, engines/.nvmrc, installation zod/vitest/playwright, config vitest/playwright, CI | archi : `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`, `playwright.config.ts`, `.github/**`, `.gitignore`, `.nvmrc`, `README.md`, `public/*` (suppression template), `src/app/layout.tsx`, `src/lib/fonts.ts`, `src/lib/cn.ts` | tokens ux (peut démarrer avec défauts) |
| L1 Design system | `globals.css` (@theme), primitives `components/ui/*`, `layout/*` (header, footer, nav, skip-link) | archi (`src/app/globals.css`, `src/components/ui/**`, `src/components/layout/**`) avec valeurs de ux | L0, tokens/maquettes ux |
| L2 Contenus | `src/content/**` (textes FR, FAQ, services, options de formulaire) | marin (propriétaire de `src/content/**`) ; archi fournit les types dans `src/content/types.ts` | L0 |
| L3 Pages vitrine | `src/app/(site)/**`, `components/sections/**` | archi (structure) ; contenus de marin importés ; relecture ux | L1, L2 |
| L4 Formulaire | `src/lib/request/**`, `src/app/(demande)/**`, `components/forms/**` | archi | L1, L2 (form-options), modèle de marin, textes qa |
| L5 Légal et SEO | `(legal)/**`, `robots.ts`, `sitemap.ts`, `lib/seo/**`, icônes/OG | contenu légal : qa/marin (texte) ; code : archi | L3 |
| L6 Tests | `tests/unit/**`, `tests/e2e/**` | qa (propriétaire de `tests/**`) ; archi fournit config et helpers | L0 puis chaque lot |
| L7 Durcissement | headers de sécurité, revue a11y, perf | archi (`next.config.ts` headers) ; qa valide | L3, L4 |

Ordre : L0 -> (L1 || L2) -> L3 -> L4 -> L5 -> L7, avec L6 en continu. Les fichiers partagés à risque de conflit (`package.json`, `next.config.ts`, `globals.css`, `layout.tsx`, `tsconfig.json`) n'ont **qu'un seul propriétaire (archi)** ; toute demande de modification passe par message à archi.

## 9. Décisions à arbitrer par main

1. Persistance du formulaire : mode démo sans persistance (tranché avec qa) ; collecte réelle seulement sur décision explicite.
2. CSP sans nonce (pages statiques conservées) vs CSP à nonce (tout dynamique).
3. Dépendances : ajout de `zod` (runtime) ; `vitest`, `@testing-library/*`, `jsdom`, `@playwright/test`, `@axe-core/playwright` (dev) ; Node >= 24.15.
4. Mode sombre : hors MVP.
5. Wizard vs page unique : page unique recommandée.

## 10. Échanges avec les autres agents

- **ux** (échange réel, 2 tours) : sitemap 9 routes et tokens acceptés. Arbitrages : route `/demande-etude`; formulaire sur une page (wizard abandonné par ux); dark mode supprimé; 2 familles de polices (Fraunces + Manrope); menu mobile en `<details>` natif au départ (0 JS), à ré-évaluer si qa exige fermeture clavier; Lucide refusé (SVG maison); question ouverte transmise : /merci ne peut pas promettre « référence » ni « nous revenons vers vous » tant qu'aucune donnée n'est transmise.
- **marin** (échange réel, 2 tours) : modèle de formulaire v2 adopté (objet plat, 8 obligatoires, `mode` à 3 valeurs, enums FR/techniques, bornes). Désaccord technique tranché : pas d'union discriminée (champs spécifiques facultatifs). Questions ouvertes envoyées : `structure` conditionnelle pour pros, `tirant_air` facultatif, `DemandeEtude` (statut/journal/documents) = cible future uniquement.
- **qa** (échange réel, réponse reçue après la première rédaction) : d'accord sur CSP sans nonce, zod, honeypot, rate limit mémoire, Vitest/Playwright/axe, Node >= 24.15, pas de bandeau cookies. Objections retenues : (1) mode démo explicite au lieu de A+B (bloquant honnêteté) ; (2) rate limit présenté comme limite ; (3) délai minimal abandonné, honeypot durci ; (4) pas de brouillon localStorage ; (5) headers supplémentaires ; (6) `npm audit` et test CSP en CI. Contesté par archi : Lighthouse CI comme gate bloquant (bruité) ; question hébergement laissée à main (non décidée).
- **lead** : arbitrages intégrés (route `/demande-etude`, `mode` 3 valeurs sans union, 8 obligatoires, 9 routes, pas de dark mode, Fraunces + Manrope). Menu mobile et stockage tranchés ci-dessus.

## 11. Points restants pour main

1. Hébergement non décidé : conditionne HSTS, efficacité du rate limit et `allowedOrigins`.
2. Passage éventuel à une collecte réelle (sous-traitant RGPD, 6 mois) : décision main/qa, hors prototype ; sinon DEMO_MODE reste vrai.
3. `ensureStatic = 'navigation'` sur les layouts non testé : vérifier au build dès L0.
4. `next/font/google` exige le réseau au build ; sinon `next/font/local`.
5. Vitest 5 / jsdom 31 : Node >= 24.15 (poste en 26.15 OK ; CI épinglée 24.x).
