# NautiFlow — Rapport QA (mission 2)

Auteur : qa (indépendant du développement). Statut : T8 exécuté. T9 a été finalisé par le lead, la session de qa s'étant arrêtée avant la fin de l'exécution.

## 1. Plan de tests

Sources : `docs/cahier-des-charges.md` §6, §10, §11, §14 ; `docs/team/TASKS.md` D1 à D10.

### Outils et exécution

| Niveau | Outil | Commande |
|---|---|---|
| Statique | ESLint (jsx-a11y), `tsc --noEmit` | `npm run lint`, `npm run typecheck` |
| Unitaire | Vitest (`tests/unit/**`) : validation, stockage | `npm run test` |
| E2E | Playwright + axe, contre le build de production, port 3100 | `npm run test:e2e` |
| Build | `next build` | `npm run build` |

Le port 3000 est réservé au serveur de développement de l'utilisateur ; Playwright lance `npm run build && npm run start -- -p 3100` (`reuseExistingServer: false`). Projets : desktop 1280, tablette 768, mobile 360.

### Couverture des critères de réussite (cahier §14)

| # | Critère | Tests |
|---|---|---|
| 1, 5 | Identité et contenus cohérents | `content.spec.ts` (bandeau, vocabulaire D10, services différenciés) ; revue manuelle T9 |
| 2, 13 | Pages accessibles, a11y corrigée | `a11y.spec.ts` (axe wcag2a/aa/21/22 sur 15 routes + états d'erreur du formulaire, focus visible, reduced-motion), `routes.spec.ts` (lang, h1, titres, lien d'évitement), `mobile-menu.spec.ts` (clavier, focus non masqué) |
| 3 | Navigation | `routes.spec.ts` (liens header/footer, CTA, pas de lien sans cible ni bouton sans nom, 404) |
| 4 | Services différenciés | `content.spec.ts` |
| 6, 8 | Parcours particulier, formulaire | `form.spec.ts` |
| 7 | Parcours pro | revue manuelle T9 + `routes.spec.ts` |
| 9 | Suivi | `tracking.spec.ts` + fin de `form.spec.ts` |
| 10 | Dashboard | `dashboard.spec.ts` |
| 11 | Données fictives identifiées | `content.spec.ts`, `tracking.spec.ts`, `dashboard.spec.ts` |
| 12 | Responsive | `responsive.spec.ts` (360/768/1280, reflow 320, cibles >= 24 px, texte >= 16 px) |
| 14 | Build de production | `webServer` Playwright, `npm run build` |
| 15 | Documentation | revue T9 |
| §11 | Sécurité et données | `security.spec.ts` (CSP, nosniff, COOP, Permissions-Policy, pas de x-powered-by, zéro requête hors origine, aucune requête non-GET à l'envoi, pas de console error, pas de secret dans les bundles), `form.spec.ts` (aucune donnée de contact en storage, brouillon en sessionStorage, effacement) |

### Scénarios du formulaire (D2, D3, D4)

Erreurs par champ avec résumé `role=alert` et `aria-invalid`/`aria-describedby` ; e-mail invalide ; nombres positifs ; retour arrière avec saisies conservées ; brouillon en `sessionStorage` (clé `nautiflow:draft`) conservé au rechargement et effacé après envoi ; avertissement informatif non navigable + convoyage (non bloquant, sans formule de validation) ; récapitulatif ; confirmation avec référence `NF-DEMO-XXXXXX` ; `nautiflow:demo-requests` en `localStorage` sans nom, prénom, e-mail ni téléphone ; effacement des données ; suivi de la référence créée ; utilisation au clavier.

### Tests unitaires (à écrire dès que `src/lib/validation` et le stockage existent)

Validation : champs obligatoires, e-mail (valides/invalides), nombres positifs, bornes, trim, chaînes de contrôle, longueur max ; mapping erreurs par étape ; règle « non navigable + convoyage » = avertissement et pas erreur. Stockage : forme du brouillon, absence de champs de contact dans la demande persistée (test de non-régression par liste de champs), format et unicité de la référence, alphabet sans caractères ambigus, tolérance à un JSON corrompu, effacement complet, `Storage` simulé.

### Critères bloquants (stop-ship)

Données de contact en storage ; envoi réseau réel ; texte laissant croire à une activité commerciale ; terme interdit D10 ; violation axe ; `lang` incorrect ; débordement horizontal ; build en échec ; requête hors origine.

## 2. Résultats d'exécution (2026-12-13)

| Contrôle | Résultat |
|---|---|
| `npm run lint` | OK |
| `npm run typecheck` | OK |
| `npm test` | 69/69 (validation, stockage, référence) |
| `npm run build` | OK, toutes les routes statiques (`ensureStatic`) |
| `npm run test:e2e` (3 projets : 1280 / 768 / 360) | 194 réussis, 4 ignorés volontairement (tests réservés à une largeur d'écran) |

La première exécution complète a donné 28 échecs. Analyse cause par cause :
- **Tests à corriger (sélecteurs ou attentes périmés) :**
  - **Libellé « Nom » :** le test attendait `^nom$`, alors que le libellé réel est « Nom * ».
  - **Masse :** le test saisissait « 6500 » au lieu de tonnes (borne maximale de 100 t).
  - **Référence :** la regex du test excluait 0 et 1, alors que l'alphabet Crockford choisi, validé par les tests unitaires, les autorise.
  - **Menu mobile :** le test ne trouvait pas la navigation, nommée « Navigation mobile ».
  - **Focus « masqué » :** c'était le lien du bandeau, situé au-dessus de l'en-tête. Le test mesure désormais le recouvrement réel.
  - **« ★ » :** il s'agit du repère de La Rochelle sur la carte, pas d'une note d'avis.
  - **« position GPS » :** les occurrences étaient des mentions de démenti.
  - **« 100 % » :** le test lisait le CSS d'animation du SVG ; il lit désormais `innerText`.
  - **Référence vide sur `/suivi` :** l'erreur est portée par le champ (`aria-invalid`, focus, description). Le test suit maintenant ce schéma accessible.
- **Défaut réel corrigé :**
  - **Violation axe `region` :** le bandeau prototype était hors de tout landmark. Il est désormais dans `<aside aria-label="Statut du prototype">`.
  - **Avertissement Vitest :** `__dirname` remplacé par `import.meta.dirname`.
- **Défauts corrigés plus tôt par archi, sur remontée de qa :** validation des valeurs hors liste, dates inexistantes, filtrage des champs libres avant stockage.

## 3. Revue complète (T9)

- **Accessibilité :** axe ne relève aucune violation sur les 15 routes et les états d'erreur.
  - Skip link, `lang="fr"` et un seul `h1` par page.
  - Navigation clavier et menu mobile (Échap, retour du focus).
  - Focus jamais recouvert par l'en-tête sticky.
- **Responsive :** aucun débordement horizontal à 360, 768 et 1280 px ni en reflow à 320 px. Le CTA reste visible sur mobile. Revue visuelle par captures conforme.
- **SEO :**
  - titres et descriptions uniques, Open Graph ;
  - `sitemap.xml` sans l'espace pro, qui porte `noindex`.
- **Sécurité :**
  - en-têtes CSP, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options et COOP présents, sans `x-powered-by` ;
  - aucune requête hors origine, aucun envoi réseau à la validation du formulaire ;
  - aucune donnée de contact en storage ; `npm audit --omit=dev` propre.
- **Cohérence métier :**
  - services différenciés ;
  - transport embarqué présenté au cas par cas ;
  - NautiFlow coordonne, les prestataires indépendants réalisent ;
  - aucun mot interdit D10 dans le texte rendu ; mentions de simulation et de données fictives présentes.

## 4. Anomalies restantes

| Gravité | Anomalie | Suite |
|---|---|---|
| Mineur | CSP avec `'unsafe-inline'` (compromis pages statiques) | Évaluer `experimental.sri` |
| Mineur | Pas d'image Open Graph dédiée | `src/app/opengraph-image.tsx` |
| Mineur | Pas de HSTS (hébergeur inconnu) | À ajouter avec le domaine |
| À faire | Revue manuelle au lecteur d'écran (VoiceOver ou NVDA) | Avant mise en ligne |
| À faire | CI GitHub jamais exécutée | Au premier push ou à la première PR |

## 5. Mission 3 : simulateur, transport routier, sécurité et assurances (2026-12-13)

### Résultats d'exécution
| Contrôle | Résultat |
|---|---|
| `npm run lint` | OK |
| `npm run typecheck` | OK |
| `npm test` | 106/106 (69 existants + 37 : pricing, moteur `assess`/`assessBatch`, sources juridiques) |
| `npm run test:e2e` (1280 / 768 / 360) | 235 réussis, 4 ignorés volontairement (tests réservés à une largeur d'écran) |

### Nouveaux tests
- **Unitaires :**
  - `simulator-pricing.test.ts` : `calibrated = false`, tous paramètres `null`, `estimatePrice()` renvoie `null` pour les 3 modes, préremplissage sans donnée de contact.
  - `simulator-assess.test.ts` : bateau non navigable (convoyage non adapté), grande largeur (route non adaptée, convoi exceptionnel `true`), largeur inconnue (`toVerify`), petit bateau (pas de convoi), cas d'essai §7 du modèle, lot professionnel, pureté, absence de montant.
  - `legal-sources.test.ts` : toute URL de `src/content` est HTTPS, officielle et présente dans `docs/legal-regulatory.md` ; aucun mot interdit, aucun « garanti » non nié, aucun € dans les contenus.
- **E2E :**
  - `m3-pages.spec.ts` : 3 nouvelles routes (un seul h1, metadata, axe, pas de débordement, h2 uniques, sitemap), absence de « € » et de montant sur /simulateur, /services/*, /securite-assurances, vocabulaire interdit, nav à 1024 et 1280 px, revue des sources (règle chiffrée ou juridique avec lien ou mention de source/à vérifier, liens officiels, `noopener`, mention d'information générale).
  - `simulator.spec.ts` : parcours particulier et professionnel jusqu'au bilan, erreurs accessibles, CTA « Transformer en demande de transfert » (brouillon prérempli sans nom, e-mail ni téléphone, aucune requête externe), persistance facultative et effaçable (`nautiflow:simulations`), impression (`emulateMedia print`, PDF généré, boutons masqués, mention conservée), `window.print`, axe sur le bilan, bateau non navigable.
  - `form.spec.ts` : 3e mode « Transport routier » proposé, sélectionnable, repris au récapitulatif.

### Anomalies trouvées puis corrigées (vérifiées)
| Gravité | Anomalie | Propriétaire | Statut |
|---|---|---|---|
| Majeur | Seuil « 2,55 m » (FAQ affichée sur /services/transport-routier) sans source ni mention | marin | Corrigé : source nommée, liste « Sources officielles » |
| Mineur | Mention « information générale, à faire valider par un professionnel du droit » absente de /services/transport-routier | marin / archi | Corrigé (`legalMention` affichée) |

### Anomalies restantes
| Gravité | Anomalie | Suite |
|---|---|---|
| Mineur | La source de la FAQ routière est citée en texte (« source : service-public.fr ») sans lien cliquable dans la réponse ; le test accepte la mention « source : » | marin : lien direct vers F23661 |
| Mineur | Pas de `<link rel="canonical">` sur les pages (nouvelles ou anciennes) | archi : `alternates.canonical` dans `src/lib/seo.ts` |
| Mineur | La mention « Simulation indicative, ne constitue ni un devis ni une validation de sécurité » n'apparaît qu'au bilan ; la page d'accueil du simulateur dit seulement « ne remplace ni un devis » | ux : la reprendre dès l'entrée |
| Mineur | Au 1er passage, un test de débordement à 1024 px a mesuré 27 px ; non reproduit ensuite (mesures répétées à 0). Le menu est replié sous 1280 px, « Simulateur » est atteignable dans le menu | À surveiller |
| Mineur | Le bouton « Effacer les simulations enregistrées » n'est que sur l'écran d'accueil du simulateur, pas sur le bilan | ux : à confirmer |
| À faire | Seuils [H] du moteur (hypothèses de marin) à faire valider ; tarification non calibrée par décision M3-D1 | marin / lead |
| À faire | Revue manuelle au lecteur d'écran du simulateur et de son impression papier réelle | Avant mise en ligne |

### Revue juridique et rédactionnelle
- Toutes les URL de `src/content` sont d'un domaine officiel (service-public, mer.gouv.fr, CNIL) et figurent dans `docs/legal-regulatory.md`.
- Les points non vérifiés par marin (L111-7, titres du convoyage, hauteur routière, responsabilité du transporteur) ne sont pas publiés comme règles.
- Aucun « garanti », « sécurisé à 100 % » ni autre mot interdit ; aucun symbole € ni montant sur les 6 pages testées, y compris après bilan.
