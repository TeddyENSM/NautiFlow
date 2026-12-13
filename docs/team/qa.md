# NautiFlow — QA, accessibilité, sécurité, conformité (mission 1)

Auteur : qa. Aucune modification de code. Statut : v1 après échanges avec ux, archi, marin (voir section 9).

Docs Next.js 16.5.1 lues (`node_modules/next/dist/docs/`) : `app/guides/content-security-policy.md`, `data-security.md`, `forms.md`, `production-checklist.md`, `app/api-reference/config/next-config-js/serverActions.md`, `headers.md`, `poweredByHeader.md`, `architecture/accessibility.md` ; liste de `guides/testing/` (vitest, playwright, jest, cypress) ; archi a lu les pages vitest/playwright en détail.

## 1. Revue de l'existant

| Constat | Gravité | Action |
|---|---|---|
| `src/app/layout.tsx` : `lang="en"` alors que le site est FR | Bloquant a11y (WCAG 3.1.1) | `lang="fr"` |
| Metadata = "Create Next App" ; pas de `title.template`, `metadataBase`, `openGraph`, `robots` | Majeur | Titres uniques par page (le route announcer Next lit `document.title`, puis `<h1>`, cf. accessibility.md) |
| `globals.css` : `body { font-family: Arial }` écrase Geist (`--font-sans` jamais appliqué) ; dark mode auto par `prefers-color-scheme` | Moyen | Appliquer la police via token ; `color-scheme: light` fixe (décision ux : un seul thème) |
| `page.tsx` = page Vercel (liens externes avec UTM, `target=_blank`) ; `public/*.svg` inutiles | Moyen | Supprimer (L0) |
| `next.config.ts` : aucun en-tête de sécurité, `poweredByHeader` actif (`x-powered-by: Next.js`) | Majeur | Voir section 3 |
| `next.config.ts` : `turbopack.rules` avec `@tailwindcss/turbopack` : config non standard | À surveiller | Vérifier que `next build` reste OK (le lead dit lint/tsc OK) |
| `package.json` : pas de scripts `typecheck`, `test`, `test:e2e`, pas de `engines` ; `@types/node@^20` | Moyen | Voir archi.md (Node >= 24.15 pour Vitest 5) |
| `eslint-config-next` : inclut `jsx-a11y` (cf. architecture/accessibility.md) | OK | Garder, passer les règles a11y en `error` |
| `npm audit --omit=dev` | 0 vulnérabilité (exécuté le 2026-12-13) | Garder dans la CI |
| README et `.gitignore` NautiFlow écrasés par le template | Moyen | Restauration par archi (L0) |
| Aucun test, aucune CI | Majeur | Section 5 |

## 2. Accessibilité (cible WCAG 2.2 AA)

### 2.1 Contrastes calculés (formule WCAG 2.x, luminance relative)

Seuils : texte normal 4.5 ; grand texte (>= 24 px, ou >= 18.66 px gras) et composants d'interface/graphiques 3.0.

| Combinaison | Ratio | Verdict |
|---|---|---|
| #092333 (nuit) / #F5F4F0 (papier) | 14.68 | OK texte |
| #092333 / #E7ECEC (brume) | 13.55 | OK texte |
| #092333 / blanc | 16.16 | OK texte |
| #164B63 (océan) / #F5F4F0 | 8.59 | OK texte |
| #164B63 / #E7ECEC | 7.93 | OK texte |
| #164B63 / blanc | 9.46 | OK texte |
| #E49A54 (orange) / #092333 | 6.96 | OK texte (sur sombre) |
| #092333 / #E49A54 | 6.96 | OK : bouton CTA fond orange, texte nuit |
| #F5F4F0 / #164B63 | 8.59 | OK texte clair sur océan |
| #6FC3C9 (sea-300, dérivé ux) / #092333 | 7.94 | OK texte |
| #6FC3C9 / #164B63 | 4.65 | OK limite, corps seulement avec soin |
| #1F6E75 (sea-600, dérivé ux) / #F5F4F0 | 5.38 | OK texte (liens de navigation) |
| #1F6E75 / #E7ECEC | 4.97 | OK texte |
| #4F6B78 (muted) / #F5F4F0 ; / #E7ECEC | 5.15 ; 4.75 | OK texte secondaire |
| #B3261E (danger) / #F5F4F0 ; / #E7ECEC | 5.94 ; 5.48 | OK messages d'erreur |
| #9A5413 (warning-text) / #F5F4F0 | 5.23 | OK |
| #2A8990 (turquoise) / #F5F4F0 | 3.76 | INTERDIT en texte ; OK pour bordure, icône, focus (>= 3) |
| #2A8990 / #E7ECEC | 3.47 | INTERDIT en texte ; UI non textuelle OK de justesse |
| #2A8990 / blanc | 4.13 | INTERDIT en texte courant ; grand texte seulement |
| #2A8990 / #092333 | 3.91 | INTERDIT en texte courant ; grand texte/UI seulement |
| #2A8990 / #164B63 | 2.29 | INTERDIT (même en UI) |
| #E49A54 / #F5F4F0 | 2.11 | INTERDIT en texte et pour toute icône porteuse de sens |
| #E49A54 / #E7ECEC | 1.95 | INTERDIT |
| #E49A54 / blanc | 2.32 | INTERDIT (donc jamais de texte blanc sur bouton orange) |
| #E49A54 / #2A8990 | 1.78 | INTERDIT |
| #E49A54 / #164B63 | 4.07 | Grand texte et UI seulement |
| #164B63 / #092333 | 1.71 | INTERDIT (invisible) |

Règles qui en découlent : orange = aplat de CTA avec texte nuit, ou texte/focus sur fond nuit uniquement ; turquoise #2A8990 = décor et UI non textuelle sur clair ; liens en texte courant = #164B63 (ou #1F6E75) soulignés ; jamais d'information portée par la couleur seule (1.4.1). Les valeurs de ux ont été recalculées par qa : exactes.

### 2.2 Exigences non négociables (critères d'acceptation)

- `lang="fr"` ; un `<h1>` unique par page, hiérarchie sans saut ; `<title>` unique par page (3.1.1, 2.4.2, 1.3.1).
- Lien d'évitement (2.4.1) ; repères `header/nav/main/footer` ; `nav` avec `aria-label` si plusieurs.
- Focus visible, jamais masqué par l'en-tête sticky (2.4.11, 2.4.7) : `scroll-padding-top`/`scroll-margin-top`. Anneau 3 px nuit sur clair, orange sur sombre.
- Cibles >= 24x24 px (2.5.8), visé 44 px ; aide à la saisie non redondante (3.3.7) ; authentification sans test cognitif : sans objet (pas de compte).
- Formulaire : label visible par champ (pas de placeholder seul), `autocomplete` appropriés (1.3.5 : `name`, `email`, `tel`), champs obligatoires signalés par texte (pas seulement `*`), erreurs : résumé en tête avec focus programmatique + message par champ relié par `aria-describedby`, `aria-invalid`, texte précis et suggestion (3.3.1, 3.3.3) ; conservation de la saisie en cas d'erreur ; fonctionne sans JS.
- Honeypot : ne doit pas piéger un utilisateur AT : label « Ne pas remplir », hors écran (pas `display:none` seul), `tabindex=-1`, `autocomplete="off"`.
- Reflow 320 px, zoom 200 %, espacement de texte (1.4.4, 1.4.10, 1.4.12) ; `prefers-reduced-motion` respecté ; aucune animation > 5 s sans pause (2.2.2).
- Aucune limite de temps sur le formulaire ; pas de timeout de session.
- Médias : `alt` pertinent ou `alt=""` pour le décor ; SVG décoratifs `aria-hidden`.
- Annonces de navigation : s'appuyer sur le route announcer natif (titres uniques).

## 3. Sécurité

### 3.1 En-têtes (via `headers()` de `next.config.ts`, sans proxy)

Raison du choix sans nonce : content-security-policy.md indique que les nonces imposent le rendu dynamique de toutes les pages et que « Partial Prerendering is incompatible with nonce-based CSP » ; le projet utilise `cacheComponents` et `partialPrefetching`. On utilise donc la variante « Without Nonces » de la doc. Compromis assumé : `'unsafe-inline'` pour script/style (scripts d'amorçage Next inline). Piste de durcissement : `experimental.sri` (hash), expérimental, non bloquant. Accord d'archi.

| En-tête | Valeur proposée |
|---|---|
| Content-Security-Policy | `default-src 'self'; script-src 'self' 'unsafe-inline' (+ 'unsafe-eval' en dev uniquement); style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` seulement quand domaine et hébergeur sont connus ; pas de `preload` |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()` |
| X-Frame-Options | `DENY` (redondant avec frame-ancestors, anciens navigateurs) |
| Cross-Origin-Opener-Policy | `same-origin` |
| `poweredByHeader` | `false` |

`next/font/google` auto-héberge les polices au build : aucune requête vers fonts.googleapis.com en production (à vérifier par test réseau en e2e : zéro requête hors origine).

### 3.2 Server Action de demande d'étude

Basé sur data-security.md et forms.md :
- Traiter l'action comme un endpoint public joignable en POST direct, quel que soit le front ; les ID d'action chiffrés ne sont pas une protection.
- Validation serveur complète (Zod) de TOUS les champs : types, enums fermés, bornes (valeurs de marin), longueurs max avant toute regex, rejet des caractères de contrôle/NUL, normalisation. Ne jamais faire confiance à `startedAt` ou aux champs cachés.
- CSRF : POST uniquement + comparaison Origin/Host par Next (data-security.md « Allowed origins ») ; ne pas ajouter `allowedOrigins` sans reverse proxy identifié.
- Taille : limite par défaut 1 Mo (`bodySizeLimit`) suffisante ; aucun upload en V1 (pièces jointes interdites).
- Anti-abus : honeypot + rate limit par IP. Limites à documenter : un `Map` en mémoire n'est pas partagé entre instances serverless et l'IP via `x-forwarded-for` est falsifiable ; ne pas le présenter comme une protection garantie. Pas de CAPTCHA tiers (tracking, a11y). Le délai minimal basé sur un `startedAt` rendu serveur est faux avec une page statique (valeur figée au build) : abandonner ou signer par requête.
- Retours : messages génériques pour rate limit/honeypot ; ne rien renvoyer d'interne ; pas de PII dans les logs (seulement horodatage, mode, issue).
- Secrets : variables d'environnement serveur uniquement, jamais `NEXT_PUBLIC_` ; `.env*` ignorés par git, `.env.example` suivi sans valeurs ; module `server-only` pour la couche d'écriture.
- Si envoi d'email un jour : jamais d'en-tête construit par concaténation (injection CRLF), destinataire fixe côté serveur.
- Pas de `dangerouslySetInnerHTML` avec des données utilisateur ; pas de stockage navigateur de brouillon (localStorage) sans information ePrivacy.

### 3.3 Stockage : décision requise (BLOQUANT honnêteté)

Archi recommande `NoopSink` : le formulaire collecte des données qui ne vont nulle part, alors que les textes ux de `/merci` annoncent « Votre demande a bien été reçue / Nous revenons vers vous ». C'est faux. Deux options seulement :
- (i) Mode démo explicite (recommandé pour le MVP) : avant la saisie, un encart dit « Démonstration : cette saisie n'est ni envoyée ni conservée » ; `/merci` dit « Démonstration terminée : rien n'a été enregistré » ; aucune promesse de réponse. Flag `DEMO_MODE` testé en e2e. La conservation 6 mois est alors sans objet.
- (ii) Traitement réel (email vers boîte équipe ou autre) : registre des traitements, politique de confidentialité nommant le sous-traitant, conservation 6 mois maximum, procédure d'effacement, secret serveur, contrat de sous-traitance.
Pas d'état intermédiaire.

## 4. Conformité FR/UE

Rappel : je ne suis pas juriste ; textes à faire relire (établissement, juriste ou ADIJ/CNIL guide). Aucune valeur inventée.

- Base légale : mesures précontractuelles ou consentement ; on retient un consentement explicite par case (seule case du formulaire, non précochée), texte proposé : « J'accepte que NautiFlow, projet étudiant, utilise les informations saisies uniquement pour étudier ma demande. Je peux retirer mon accord à tout moment. » + lien visible vers `/confidentialite`.
- Minimisation : 8 champs obligatoires (profil, nom, email, type de bateau, LOA, départ, arrivée, consentement). Exclus en V1 : immatriculation, pavillon, valeur du bateau, photos, pièces d'identité, coordonnées bancaires. Champ « message » : avertissement de ne pas y saisir de données sensibles (santé, etc.).
- Conservation : 6 mois maximum (validé par le lead), applicable seulement en mode (ii) ; en mode démo : aucune conservation.
- Information (art. 13) sur `/confidentialite` : identité du responsable (personne/projet, établissement : à compléter par l'équipe, ne rien inventer), finalité, base légale, destinataires (aucun ou sous-traitant nommé), durée, droits (accès, rectification, effacement, opposition, limitation, retrait) et contact pour les exercer, droit de réclamation auprès de la CNIL, absence de transfert hors UE (ou garanties), absence de décision automatisée.
- Mentions légales (`/mentions-legales`) : éditeur (personne physique : nom ou, si anonymat, coordonnées auprès de l'hébergeur, cf. LCEN art. 6), directeur de publication, contact, hébergeur (nom, adresse, téléphone), statut « projet étudiant sans activité commerciale ». Champs inconnus affichés comme « à compléter », jamais inventés. Pas de SIRET fictif.
- Cookies/traceurs : aucun cookie ni analytics tiers au MVP => pas de bandeau cookies (exemption consentement), mais le dire dans `/confidentialite`. Toute mesure d'audience future : outil exempté (configuration CNIL) ou consentement ; pas de Google Fonts distants, pas d'iframe cartographique tierce, pas de vidéo embarquée sans consentement.
- Honnêteté « prototype » : bandeau non sticky en haut + rappel en pied + phrase sous le bouton d'envoi (« Prototype étudiant : cette demande n'engage ni vous ni NautiFlow ») ; pas de case « je comprends que… » (accord lead). Aucun témoignage, avis, logo, chiffre, tarif, délai, partenaire, skipper inventés ; état vide honnête permis (« Aucun avis publié »). Le glossaire d'interdits de marin fait foi (garanti, sans risque, assuré par nous, meilleur prix, devis instantané, nos skippers, nos clients, tracking).
- Assurance : « les conditions d'assurance seront précisées dans chaque étude ; aucune couverture n'est active à ce stade ; vérifiez votre propre contrat ».
- Convoyage vs cargaison : pas de qualification juridique figée sans validation professionnelle.
- CGU/CGV : pas de CGV (aucune vente) ; éventuelles « conditions d'utilisation du prototype » à rédiger par l'équipe.
- Accessibilité : une déclaration d'accessibilité n'est obligatoire que pour certains organismes ; recommandé : page ou section « Accessibilité » indiquant l'objectif WCAG 2.2 AA et un contact de signalement.

## 5. Stratégie de tests

| Niveau | Outil | Cible | Bloquant |
|---|---|---|---|
| Statique | ESLint (+ jsx-a11y en erreur), `tsc --noEmit` | tout `src/` | oui |
| Unit | Vitest 5 + Testing Library (Node >= 24.15) | schéma Zod (bornes de marin, enums, NUL/contrôles, honeypot), `rate-limit` (horloge injectée), normalisation, action appelée avec `FormData` + mock `next/headers`, composants `ui` synchrones | oui ; 100 % branches sur schema et rate-limit |
| Build | `next build` | `cacheComponents` : tout accès dynamique hors Suspense fait échouer le build | oui |
| E2E | Playwright sur `next build && next start` (jamais `next dev`) | liens du sitemap sans 404, h1 unique, `lang=fr`, parcours formulaire (succès, erreurs, honeypot, rate limit, sans JS), clavier (skip link, focus visible, ordre), responsive 360/768/1280, `prefers-reduced-motion` | oui |
| a11y auto | `@axe-core/playwright` (tags wcag2a, wcag2aa, wcag21aa, wcag22aa) sur chaque route | 0 violation | oui |
| Sécurité | Test Playwright `request` : en-têtes (CSP, HSTS selon env, nosniff, Referrer, Permissions-Policy) présents sur `/` et `/demande-etude`, absence de `x-powered-by`, zéro requête réseau hors origine, POST direct invalide rejeté | oui |
| Dépendances | `npm audit --omit=dev --audit-level=high` | 0 high/critical | oui |
| Perf/SEO/a11y | Lighthouse CI sur build prod, mobile | a11y >= 95 (visé 100), best-practices >= 95, SEO >= 95, perf >= 85 ; LCP < 2.5 s, CLS < 0.1 | NON bloquant en CI (bruité, accord archi) : avertissement ; le gate a11y bloquant est axe + passe manuelle |
| Manuel | Clavier seul ; lecteur d'écran (VoiceOver + NVDA si possible) sur le formulaire ; zoom 200 % ; contraste des états hover/focus/erreur ; revue des textes contre la liste d'interdits | avant livraison de chaque lot |

L'automatisation axe ne couvre qu'une partie des critères WCAG (environ un tiers à la moitié) : la passe manuelle est obligatoire.

### Definition of Done (par lot)

1. `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` verts.
2. E2E + axe verts en CI sur build de production.
3. Aucun texte hors glossaire ; aucun contenu inventé (revue qa par recherche de chaînes interdites, test automatisé de liste noire).
4. Contrastes conformes à la section 2.1 (aucune combinaison interdite utilisée pour du texte).
5. En-têtes de sécurité présents ; audit npm propre.
6. Pas de PII dans les logs ni dans le dépôt ; aucun secret versionné.
7. Revue manuelle clavier + lecteur d'écran faite et consignée pour les écrans modifiés.
8. Lighthouse relevé et seuils visés (avertissement, non bloquant).

### Critères bloquants (stop-ship)

- Toute promesse commerciale, avis, chiffre, prix ou partenaire inventé.
- `/merci` ou formulaire affirmant une réception/un suivi alors que rien n'est stocké.
- `lang` incorrect, formulaire inutilisable au clavier ou sans JS, contraste interdit en texte, violation axe sérieuse ou critique.
- Absence de `/confidentialite` et `/mentions-legales` avant toute mise en ligne publique ; donnée personnelle collectée sans consentement ni information.
- Vulnérabilité high/critical en production ; secret côté client ; build en échec.

## 6. Risques classés

| # | Risque | Prob. | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Formulaire collecte des données non traitées, texte de confirmation trompeur | Élevée | Élevé (honnêteté, RGPD) | Section 3.3, mode démo ou traitement réel |
| R2 | Contenus inventés (avis, chiffres, assurance) réintroduits par rédaction/marketing | Moyenne | Élevé (pratique commerciale trompeuse) | Glossaire marin + test liste noire + revue qa |
| R3 | Mentions légales/confidentialité incomplètes ou inventées | Moyenne | Élevé | Champs « à compléter » explicites, relecture externe |
| R4 | Contraste interdit en texte (orange, turquoise) | Moyenne | Moyen | Tokens ux, lint de classes, axe, revue |
| R5 | Spam/abus du formulaire (rate limit inefficace en serverless) | Moyenne | Moyen | Honeypot, limites documentées, pas de stockage tant que non protégé |
| R6 | CSP trop laxiste (`unsafe-inline`) | Faible | Moyen | Pas de contenu utilisateur injecté, test SRI à terme |
| R7 | Régression `cacheComponents` (accès dynamique hors Suspense) casse le build | Moyenne | Moyen | Build bloquant en CI, revue archi |
| R8 | Tiers introduits plus tard (analytics, polices, cartes) sans consentement | Moyenne | Moyen | Test e2e « zéro requête hors origine », CSP `connect-src self` |
| R9 | Qualification juridique erronée convoyage/cargaison/intermédiation, assurance | Moyenne | Élevé | Mentions prudentes, validation professionnelle avant tout usage réel |
| R10 | Faux positifs honeypot ou rate limit bloquant un vrai utilisateur (a11y) | Faible | Moyen | Message générique, label honeypot, tests |
| R11 | Dépendances vulnérables ou Node non supporté en CI | Faible | Moyen | `npm audit` en CI, `engines`, `.nvmrc` |

## 7. Formulations obligatoires (propositions de textes)

- Bandeau : « Prototype étudiant : NautiFlow n'est pas une entreprise active. Aucune réservation ni offre ne peut être conclue sur ce site. » (lien vers `/a-propos`)
- Sous le bouton : « Prototype étudiant : cette demande n'engage ni vous ni NautiFlow. »
- Mode démo : « Démonstration : les informations saisies ne sont ni envoyées ni conservées. »
- Consentement : voir section 4.

## 8. Points ouverts

- Mode démo : acté avec archi (`DEMO_MODE` env serveur, défaut true). `/confidentialite` en mode démo dit : aucune donnée conservée ni transmise ; la conservation 6 mois (arbitrage lead) ne s'applique qu'en cas de traitement réel et sera alors ajoutée au texte.
- Case prototype : supprimée (arbitrage lead), accord qa.
- Hébergeur, domaine (HSTS, mentions légales).
- Identité de l'éditeur et du responsable de traitement (équipe).
- Seuil de perf Lighthouse à durcir une fois le design stabilisé.

## 9. Échanges

- ux : contrastes envoyés ; ux a adopté sea-600 #1F6E75, thème clair unique, CTA orange + texte nuit, wizard abandonné, bandeau non sticky, interdiction du turquoise en texte. Valeurs recalculées par qa : exactes. Demande qa : adapter `/merci` (section 3.3), `scroll-padding-top`.
- archi : accord sur CSP sans nonce, absence de cookies/analytics, Zod, Vitest/Playwright/axe, Node >= 24.15. Contestations qa : NoopSink + `/merci` trompeur, `startedAt` figé en page statique, rate limit mémoire à présenter comme limité, pas de brouillon localStorage, tests d'en-têtes et audit npm en CI. Réponse reçue : archi accepte tout (mode démo, rate limit documenté comme limite, délai minimal abandonné, honeypot durci, pas de localStorage, tests en-têtes/réseau/audit) ; conteste seulement Lighthouse bloquant, accepté par qa.
- marin : classement INTERDIT / À ENCADRER adopté ; données exclues de la V1 ; formules d'assurance adoptées ; conservation 6 mois ; case prototype supprimée (arbitrage lead).
