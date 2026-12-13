# NautiFlow — État du projet

Dernière mise à jour : 2026-12-13 (fin de la mission 3).
Branche : `feature/nautiflow-mvp`. **Aucun commit** des missions 2 et 3 : tout est dans l'arbre de travail.

## Fonctionnalités disponibles
| Route | État |
|---|---|
| `/` | Accueil : hero, solutions, processus, pour qui, carte de zone, pourquoi NautiFlow, CTA |
| `/services` | Hub des 3 modes |
| `/services/convoyage-maritime` | Convoyage maritime |
| `/services/transport-maritime` | Transport maritime comme cargaison |
| `/services/transport-routier` | **Nouveau (M3).** Transport routier, avec sources officielles datées et mention juridique |
| `/simulateur` | **Nouveau (M3).** Simulateur d'orientation : parcours particulier/acheteur (4 écrans) et professionnel (lot de bateaux), bilan imprimable, préremplissage du formulaire |
| `/securite-assurances` | **Nouveau (M3).** Contrôles prévus par la plateforme, responsabilités, cadre réglementaire sourcé |
| `/particuliers`, `/professionnels`, `/fonctionnement`, `/faq`, `/contact` | Complètes |
| `/demande-transfert` | Formulaire en 5 étapes, **3 modes** dont le transport routier, préremplissable depuis le simulateur |
| `/suivi` | Suivi de démonstration |
| `/espace-professionnel-demo` | Suivi et tableau de bord de démonstration |
| `/mentions-legales`, `/politique-confidentialite`, `/conditions-generales` | Modèles à compléter |

Contenu du bilan du simulateur :
- pour chacun des 3 modes, un verdict (adapté, à étudier, peu adapté, non adapté) et ses raisons ;
- les facteurs de coût, avec leur niveau d'influence ;
- la complexité, le transport exceptionnel probable ou non, le délai de préparation qualitatif ;
- les documents à préparer, les points à vérifier et les prochaines étapes.

## Simulé ou volontairement absent
- **Prix :** aucun montant. Le moteur de tarification existe (`src/lib/simulator/pricing-config.ts`), mais ses paramètres sont à `null` faute de devis réels pour le calibrer. L'écran affiche « Tarification non calibrée : le chiffrage sera établi sur devis après étude ».
- **Envois :** aucune demande n'est envoyée, aucun email, aucun prestataire contacté. Les données restent dans le navigateur, sans coordonnées, et peuvent être effacées.
- **Suivi et dashboard :** données fictives.
- **Fonctions absentes :** pas d'authentification, pas de paiement.

## Juridique et réglementaire
Détail et sources : `docs/legal-regulatory.md`.

**Vérifié sur des pages officielles, lues le 13/12/2026 :**
- seuils du convoi exceptionnel et ses catégories ;
- remorque et permis B / B96 ;
- gabarit d'un ensemble voiture et remorque ;
- enregistrement et mutation d'un bateau ;
- plaisance professionnelle (24 m, équipage marin professionnel) ;
- obligations CNIL.

**À confirmer par un professionnel du droit, de l'assurance ou du transport :**
- la qualification de NautiFlow (commissionnaire de transport ou plateforme de mise en relation) ;
- les titres exigés pour un convoyage rémunéré ;
- les plafonds de responsabilité et l'assurance ad valorem ;
- les exclusions des polices plaisance ;
- la TVA et la douane selon l'origine du bateau ;
- la hauteur routière et l'escorte des convois.

Legifrance et la DGCCRF ont refusé la lecture automatique : l'article L111-7 du Code de la consommation n'a pas été relu.

## Tests (2026-12-13, fin de la mission 3)
| Contrôle | Résultat |
|---|---|
| `npm run lint`, `npm run typecheck` | OK |
| `npm test` (Vitest) | 106/106 (moteur du simulateur, absence de prix, sources juridiques, validation, stockage) |
| `npm run build` | OK, toutes les routes statiques |
| `npm run test:e2e` (Playwright + axe, 1280 / 768 / 360 px) | 235 réussis, 4 ignorés volontairement |
| Vérification manuelle du lead | Parcours simulateur → demande préremplie (type, longueur, ports, mode) vérifié. Captures du bilan et de `/services/transport-routier` conformes |

## Problèmes restants (mineurs)
1. **Bouton de l'en-tête :** avec 7 entrées de menu, « Demander un transfert » passe sur deux lignes à 1280 px. Une mesure isolée de qa a aussi relevé un débordement de 27 px à 1024 px, sans le reproduire ensuite.
2. **Sources en double :** `/services/transport-routier` les cite deux fois (sous la section et dans un encadré « À noter »). La source de la FAQ routière est écrite en texte, sans lien.
3. **Bouton d'effacement :** « Effacer les simulations enregistrées » n'est proposé que sur l'écran d'accueil du simulateur.
4. **URL canonique :** aucune page n'en déclare. C'est volontaire tant que `NEXT_PUBLIC_SITE_URL` n'est pas défini : sinon l'URL pointerait vers localhost.
5. **Impression du bilan :** vérifiée par émulation et génération de PDF, pas sur papier.
6. **Hypothèses [H] du simulateur :** les seuils sans source sont regroupés dans `simulatorThresholds` et restent à faire valider par des professionnels.
7. **Déjà connus depuis la mission 2 :** pas de HSTS ni d'image Open Graph ; CI GitHub jamais exécutée ; pas de revue au lecteur d'écran.

## Prochaines étapes recommandées
1. Committer les missions 2 et 3 et ouvrir une PR vers `main`, ce qui déclenchera la CI.
2. Rencontrer un juriste ou un avocat en droit des transports et un assureur avec `docs/legal-regulatory.md`. Priorité : le statut de NautiFlow et la chaîne d'assurances.
3. Collecter 5 à 10 devis réels (convoyeurs, transporteurs routiers, ports et grutage), puis renseigner `pricing-config.ts` pour afficher des fourchettes indicatives.
4. Faire valider les seuils [H] du simulateur par un convoyeur et un transporteur.
5. Choisir l'hébergeur et le domaine, puis compléter les mentions légales, HSTS et l'URL canonique.
