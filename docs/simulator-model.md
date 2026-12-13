# NautiFlow : modèle métier du simulateur d'orientation (M3-2)

Auteur : marin. Destiné à `src/lib/simulator/**` (archi, code pur) et à l'UI (ux). **Aucun montant.** Les types sont ceux de `src/lib/simulator/types.ts` ; les textes affichés sont dans `src/content/simulator.ts`, indexés par les **ids stables** ci-dessous. Le moteur ne produit que des ids et des booléens ; il va chercher les phrases dans le catalogue.

Mention permanente : « Simulation indicative, ne constitue ni un devis ni une validation de sécurité ».

## 0. Légende des seuils

- **[S]** seuil sourcé (source officielle lue, voir `docs/legal-regulatory.md`).
- **[H]** hypothèse métier prudente, à faire valider par des professionnels ; le simulateur doit la présenter comme indicative. Les [H] sont regroupées dans `simulatorThresholds` (`src/content/simulator.ts`) : l'archi doit les lire de là, pas les recopier en dur.
- Tous les seuils sont en mètres, tonnes. Une valeur absente (undefined) signifie « inconnue » : elle n'est jamais traitée comme zéro.

## 1. Entrées

### 1.1 Parcours « Particulier / acheteur » (8 questions, une minute)
| # | Question | Champ `SimulationInput` | Valeurs |
|---|---|---|---|
| 1 | Type de bateau | `boatType` | voilier, bateau-moteur, catamaran, yacht, autre |
| 2 | Longueur hors-tout (m) | `lengthM` | nombre, bornes de `formBounds` |
| 3 | Largeur (m), facultative | `beamM` | nombre ou inconnu |
| 4 | Masse estimée (t), facultative | `displacementT` | nombre ou inconnu |
| 5 | Le bateau navigue-t-il ? | `seaworthy` | yes, no, uncertain |
| 6 | Où est-il au départ, et où doit-il arriver ? (à flot au port, sur cale ou rampe, à terre en chantier) | `departureAccess`, `arrivalAccess` | port (à flot), ramp (rampe ou cale), yard (à terre), unknown |
| 7 | Distance approximative du trajet | `distanceBand` | local, regional, long (définitions en 1.3) |
| 8 | Période et urgence | `season`, `urgency` | low (basse saison), mid (intersaison), high (haute saison), unknown ; none, soon, urgent |

Questions de précision, affichées si pertinentes (voilier ou catamaran) : **mât** (`mastStepped` : true / false / null = je ne sais pas) et tirant d'air facultatif (`airDraftM`, mètres, mât compris). Assurance du bateau (`insurance` : yes, no, unknown) : question facultative, par défaut `unknown`. Ports facultatifs (`departurePort`, `arrivalPort`) : libellés libres, aucune géolocalisation, ne sert pas au calcul. `flexible` : dates flexibles, facultatif.

### 1.2 Parcours « Professionnel » (`BatchInput`)
- Récurrence : `oneOff` (ponctuel), `occasional` (quelques transferts par an), `regular` (flux régulier).
- Sites de départ : liste de libellés libres (chantier, port, concession), jusqu'à 10 [H].
- Lot : de 1 à 20 bateaux [H]. Chaque `BatchBoat` reprend les champs de 1.1 plus `id` et `label` facultatif.
- Pas de contact, pas de nom de client.

### 1.3 Définitions pour l'aide à la saisie
- `distanceBand` : local = moins d'environ 30 milles nautiques [H] (même secteur de côte) ; regional = de 30 à 150 milles [H] ; long = plus de 150 milles [H]. Le texte d'aide dit « environ » et donne des exemples de la façade Atlantique sans prétendre à un calcul.
- `season` : low = d'environ novembre à février [H] ; high = d'environ juin à septembre [H] ; mid = le reste.
- `urgency` : none = aucune contrainte ; soon = dans les prochaines semaines ; urgent = moins de quelques jours [H], dates non négociables.

## 2. Règles d'évaluation par mode

Toujours 3 évaluations (ordre `SIM_MODES` : `maritimeDelivery`, `cargoTransport`, `roadTransport`). Verdicts `Fit` : `suitable` (adapté), `toStudy` (à étudier), `poor` (peu adapté), `unsuitable` (non adapté). Le moteur applique les règles dans l'ordre ; le **verdict est le plus restrictif** des règles qui s'appliquent, sauf mention. Chaque règle déclenchée ajoute son id de raison (`reasons`). « Adapté » ne vaut jamais validation de sécurité.

### 2.1 Convoyage maritime (`maritimeDelivery`)
Hypothèse de départ : verdict `suitable`, raison `md.ok`, puis restrictions.
| Id raison | Condition | Verdict | Statut |
|---|---|---|---|
| `md.notSeaworthy` | `seaworthy = no` | unsuitable | [H] (un bateau qui ne navigue pas ne se convoie pas) |
| `md.seaworthyUncertain` | `seaworthy = uncertain` | poor | [H] |
| `md.noMastSail` | voilier ou catamaran avec `mastStepped = false` | poor | [H] |
| `md.mastUnknown` | voilier ou catamaran avec `mastStepped = null` | plafond toStudy | [H] |
| `md.onLand` | `departureAccess` ou `arrivalAccess` ∈ {ramp, yard} | plafond toStudy (mise à l'eau ou sortie d'eau à organiser) | [H] |
| `md.accessUnknown` | un accès = unknown | plafond toStudy | [H] |
| `md.smallLong` | `lengthM` < 6 et `distanceBand` ≠ local | poor | [H] |
| `md.over24` | `lengthM` > 24 | plafond toStudy : régime différent pour la plaisance professionnelle au-delà de 24 m de coque (divisions 241 et 242) | seuil [S], conséquence [H] |
| `md.longDistance` | `distanceBand = long` | plafond toStudy (plusieurs étapes, escales) | [H] |
| `md.winter` | `season = low` et `distanceBand` ≠ local | plafond toStudy (fenêtres météo réduites) | [H] |
| `md.urgent` | `urgency = urgent` | plafond toStudy | [H] |
| `md.unknownType` | `boatType = autre` | plafond toStudy | [H] |

Un plafond n'améliore jamais un verdict déjà plus restrictif. Si aucune règle ne se déclenche : `suitable` + `md.ok`.

### 2.2 Transport embarqué (`cargoTransport`)
Principe produit (CLAUDE.md) : **jamais « adapté »** ; la solution est étudiée au cas par cas. Verdict de départ : `toStudy`, raison `cg.caseByCase` toujours présente.
| Id | Condition | Verdict | Statut |
|---|---|---|---|
| `cg.notSeaworthyOk` | `seaworthy` ∈ {no, uncertain} | reste toStudy (raison positive : l'état de navigation est moins déterminant) | [H] |
| `cg.local` | `distanceBand = local` | poor (le transport sur navire se justifie rarement sur un trajet court) | [H] |
| `cg.tiny` | `lengthM` < 6 et (`displacementT` ≤ 3 ou inconnue) | poor (la route est plus naturelle) | [H] |
| `cg.over24` | `lengthM` > 24 | poor | [H] |
| `cg.heavy` | `displacementT` > 40 | poor | [H] |
| `cg.tooHeavy` | `displacementT` > 80 | unsuitable | [H] |
| `cg.noQuay` | `departureAccess` = yard ou `arrivalAccess` = yard | poor (il faut un quai et un moyen de levage) | [H] |
| `cg.accessUnknown` | un accès = unknown | reste toStudy | [H] |
| `cg.urgent` | `urgency = urgent` | poor (disponibilité des navires non maîtrisée) | [H] |

### 2.3 Transport routier (`roadTransport`)
**Convoi exceptionnel** (`exceptionalConvoy`), seuils [S] de l'ensemble routier : longueur > 16,5 m, largeur > 2,55 m, poids > 44 t. Les dimensions du bateau sont utilisées comme approximation de celles du chargement : le simulateur n'en connaît ni le support ni le porteur, d'où `toVerify`.
| Condition | `exceptionalConvoy` |
|---|---|
| `beamM` > 2,55 | `true` (seuil [S] appliqué à la largeur du bateau comme chargement) |
| `lengthM` > 15 [H] ou `displacementT` > 25 [H] | `true` |
| `beamM` inconnue | `toVerify` |
| `lengthM` > 12 [H] ou `displacementT` > 15 [H] ou `mastStepped` ≠ false sur voilier ou catamaran (hauteur) | `toVerify` |
| sinon | `false` |
La catégorie du convoi n'est jamais annoncée : un texte renvoie aux seuils sourcés (1re catégorie jusqu'à 3 m de large, 2e jusqu'à 4 m, 3e au-delà : [S]).

Verdict de départ : `suitable`, raison `rd.ok`.
| Id | Condition | Verdict | Statut |
|---|---|---|---|
| `rd.dataMissing` | `beamM` inconnue | plafond toStudy | [H] |
| `rd.beamConvoy` | `beamM` > 2,55 et ≤ 4 | plafond toStudy | seuils [S], plafond [H] |
| `rd.cat3` | `beamM` > 4 | poor (3e catégorie : démarches et accompagnement lourds) | seuil [S], verdict [H] |
| `rd.lengthLong` | `lengthM` > 12 | plafond toStudy ; > 18 : poor | [H] |
| `rd.heavy` | `displacementT` > 15 : plafond toStudy ; > 40 : poor | [H] |
| `rd.tooBig` | `beamM` > 6 ou `lengthM` > 30 ou `displacementT` > 72 | unsuitable | [H] (72 t : seuil de 3e catégorie [S], appliqué à la masse du bateau seule) |
| `rd.mast` | voilier ou catamaran, `mastStepped` ≠ false | plafond toStudy (hauteur et démâtage) | [H] ; aucune hauteur limite n'est publiée (non sourcée) |
| `rd.lift` | `departureAccess` ou `arrivalAccess` ∈ {port, ramp} | plafond toStudy (grutage ou mise à l'eau à organiser) | [H] |
| `rd.accessUnknown` | un accès = unknown | plafond toStudy | [H] |
| `rd.longDistance` | `distanceBand = long` | plafond toStudy | [H] |

Ordre de lecture de `rd.lift` : si le bateau est à terre des deux côtés (`yard` et `yard`), pas de plafond, raison `rd.ok`.

### 2.4 Orientation (`recommended`)
1. Classer les modes par verdict : suitable > toStudy > poor > unsuitable.
2. Si le meilleur verdict est poor ou unsuitable : `recommended = null`.
3. Départage à verdict égal : si `seaworthy = yes` et aucun accès à terre : convoyage, route, embarqué ; sinon (bateau qui ne navigue pas, ou accès à terre) : route, embarqué, convoyage.
4. `recommended` est une orientation, jamais un engagement.

## 3. Facteurs de coût (sans montant)

Chaque facteur a un `id` stable, un `label` et un `why` (catalogue). Ils sont listés par influence décroissante. Un facteur à influence nulle n'est pas listé. Les facteurs viennent de la **combinaison des modes pertinents** (mode recommandé, ou tous les modes non `unsuitable` si `recommended = null`).
| Id | Règle d'influence | Mode concerné |
|---|---|---|
| `distance` | strong si long ; medium si regional ; low si local | tous |
| `dimensions` | strong si `lengthM` ≥ 15 ou `displacementT` ≥ 25 ; medium si `lengthM` ≥ 10 ou `displacementT` ≥ 8 ; sinon low | tous [H] |
| `exceptionalConvoy` | strong si `true` ; medium si `toVerify` ; absent si `false` | routier |
| `season` | medium si low ou high ; low si mid ; absent si unknown | tous |
| `lifting` | strong si un accès ≠ yard et (`displacementT` ≥ 10 ou inconnue) ; medium si un accès ∈ {ramp, port} ; absent si yard des deux côtés | routier, embarqué |
| `mast` | strong si voilier ou catamaran, `mastStepped` ≠ false et `lengthM` ≥ 15 ; medium si `mastStepped` ≠ false ; absent sinon | routier, embarqué |
| `crewReturn` | strong si long ; medium si regional ; low si local | convoyage |
| `urgency` | strong si urgent ; medium si soon ; absent si none | tous |
| `access` | medium si un accès = unknown ou yard ; absent sinon | tous |
| `condition` | medium si `seaworthy` ≠ yes (préparation, remise en état) ; absent sinon | convoyage, embarqué |
| `insurance` | medium si `insurance` ∈ {no, unknown} (assurance temporaire ou vérification) ; absent si yes | tous |
Les seuils d'influence sont tous [H], sauf ceux qui reprennent un seuil sourcé (convoi). Les mots d'explication restent qualitatifs : « peut augmenter sensiblement le coût », jamais de chiffre.

## 4. Bilan

### 4.1 Niveau de complexité (`Complexity`)
Score en points, [H] :
+2 `exceptionalConvoy = true` ; +1 `toVerify` ; +1 mât non démonté sur voilier ou catamaran ; +1 accès non à flot à un bout ou levage (`lifting` ≥ medium) ; +1 `seaworthy` ≠ yes ; +1 `distanceBand = long` ; +1 `urgency = urgent` ; +1 `insurance` ≠ yes ; +1 `lengthM` ≥ 15 ou `displacementT` ≥ 15 ; +1 au moins 3 données inconnues (largeur, masse, accès, mât).
Niveau : 0 à 2 → `low` ; 3 à 5 → `medium` ; 6 et plus → `high`. Raisons : ids `cx.*` (catalogue), une par point.

### 4.2 Documents à préparer (`documents`)
Ids : `doc.registration` (toujours), `doc.insurance` (toujours), `doc.technical` (toujours : caractéristiques, masses, plans), `doc.photos` (toujours), `doc.saleDeed` (si `profile = individual`, rappel : en cas d'achat récent), `doc.siteAccess` (si un accès ≠ port ou unknown), `doc.mandate` (si le demandeur n'est pas propriétaire : toujours affiché en 1 ligne), `doc.foreign` (rappel si bateau venant de l'étranger : toujours affiché en mention conditionnelle), `doc.convoyFile` (si `exceptionalConvoy` ≠ false : informations de gabarit pour le transporteur).

### 4.3 Points à vérifier (`checks`)
- `chk.insuranceThirdParty` (toujours, convoyage) : navigation par un tiers, usage rémunéré.
- `chk.insuranceTransport` (routier ou embarqué) : transport, levage, mise à l'eau.
- `chk.registration` (toujours) : certificat d'enregistrement à jour [S] ; `chk.mutation` : mutation dans le mois après une vente [S].
- `chk.foreignTaxCustoms` (toujours en mention) : TVA et douane selon l'origine : à vérifier.
- `chk.height` (routier si mât ou `toVerify`) : hauteur et passages.
- `chk.convoyRules` (routier si convoi) : déclaration ou autorisation selon la catégorie [S].
- `chk.crewTitles` (convoyage) : qualifications du skipper à vérifier selon le cas, aucun titre unique imposé.
- `chk.weatherWindow` (convoyage) ; `chk.massReal` (masse réelle, si masse inconnue ou ≥ 8 t) ; `chk.siteAccess` (accès et autorisation du site).
Chaque point est une phrase courte ; aucun ne contient un article de loi non sourcé.

### 4.4 Délai de préparation (`Lead`, jamais une date)
| Catégorie | Règle [H] | Libellé |
|---|---|---|
| `toDefine` | `exceptionalConvoy = true`, ou recommandé = embarqué, ou `recommended = null`, ou ≥ 3 données inconnues | à définir après étude |
| `long` | complexité high, ou `distanceBand = long` avec `season = low` | préparation longue |
| `short` | complexité low, `urgency` ≠ urgent, `exceptionalConvoy = false` | préparation courte |
| `standard` | autres cas | préparation standard |
`urgency = urgent` ajoute une note « délai resserré : disponibilité à vérifier » sans changer la catégorie ; `flexible = true` ajoute une note positive.

### 4.5 Prochaines étapes (`nextSteps`)
`ns.gatherDocs` (toujours), `ns.confirmDims` (si masse ou largeur inconnue), `ns.checkInsurance` (toujours), `ns.flexibleDates` (si `flexible` ≠ true), `ns.siteVisit` (si accès yard ou unknown), `ns.exceptionalStudy` (si convoi ≠ false), `ns.request` (toujours en dernier : transformer en demande de transfert avec préremplissage).

## 5. Bilan comparatif du lot (`BatchAssessment`)
- `byFit` : nombre de bateaux par verdict du **mode recommandé** de chaque bateau (null compte comme `poor`).
- `dominantComplexity` : niveau le plus fréquent ; en cas d'égalité, le plus élevé.
- `recommendedModes` : nombre de bateaux par mode recommandé.
- `recurrenceNote` : oneOff / occasional / regular (catalogue, `batch.recurrence.*`).
- `points` : liste d'ids `batch.*` : `batch.grouping` (≥ 2 bateaux, étudier le regroupement de trajets, selon libellés de sites identiques), `batch.multiSite` (> 1 site de départ), `batch.convoys` (au moins un convoi exceptionnel possible), `batch.regular` (récurrence regular : cadre de collaboration à étudier), `batch.unknowns` (données inconnues).
Aucun total ni moyenne en euros.

## 6. Paramètres de tarification futurs (`pricing-config`, tous `null` tant que non calibrés)
Aucun n'est une valeur : ils attendent de vrais devis de prestataires. Unités entre crochets.
| Nom | Unité | Signification |
|---|---|---|
| `convoyage.dayRateSkipper` | unité monétaire / jour | Rémunération journalière d'un skipper indépendant |
| `convoyage.dayRateCrew` | unité monétaire / jour | Rémunération d'un équipier |
| `convoyage.nmPerDay` | milles / jour | Étape moyenne par jour selon bateau |
| `convoyage.returnTravelPerPerson` | unité monétaire | Retour d'un convoyeur, par personne |
| `convoyage.fuelPerNm` | unité monétaire / mille | Carburant ou consommation par mille |
| `convoyage.portFeesPerNight` | unité monétaire / nuit | Frais de port et d'escale |
| `cargo.baseFee` | unité monétaire | Frais fixes d'un transport embarqué |
| `cargo.perMeterLength` | unité monétaire / mètre | Variable selon la longueur |
| `cargo.perTonne` | unité monétaire / tonne | Variable selon la masse |
| `cargo.loadingUnloading` | unité monétaire | Chargement et déchargement |
| `road.perKm` | unité monétaire / km | Transport routier standard |
| `road.baseFee` | unité monétaire | Frais fixes de départ |
| `road.exceptionalSurchargeCat1/2/3` | coefficient ou unité | Majoration par catégorie de convoi |
| `road.escortPerKm` | unité monétaire / km | Véhicule d'accompagnement |
| `road.permitFee` | unité monétaire | Frais de démarche d'autorisation |
| `handling.craneBase` | unité monétaire | Grutage, base |
| `handling.craneByTonne` | unité monétaire / tonne | Grutage selon la masse |
| `handling.launchHaulOut` | unité monétaire | Mise à l'eau ou sortie d'eau |
| `handling.mastStepping` | unité monétaire | Mâtage ou démâtage |
| `season.lowFactor` / `season.highFactor` | coefficient | Effet de la saison |
| `urgency.soonFactor` / `urgency.urgentFactor` | coefficient | Effet de l'urgence |
| `insurance.temporaryCover` | unité monétaire | Assurance temporaire ou ad valorem, à étudier |
| `coordination.fee` | unité monétaire | Frais de coordination NautiFlow |
| `margin.rangeFactor` | coefficient | Marge d'incertitude d'une fourchette |
| `calibrated` | booléen | `false` tant qu'aucun devis réel n'a servi |
`estimatePrice()` renvoie `null` tant que `calibrated = false`. Message affiché : « Tarification non calibrée : le chiffrage sera établi sur devis après étude ».

## 7. Cas d'essai suggérés (pour QA)
1. Voilier 9 m, 4 t, navigue, port à port, local, intersaison : convoyage `suitable`, embarqué `poor` (local), route `toStudy` (mât non précisé).
2. Voilier 12 m, 9 t, ne navigue pas, à terre des deux côtés, régional : convoyage `unsuitable`, embarqué `poor` (accès à terre), route `toStudy` ou `suitable` selon largeur ; convoi `toVerify`.
3. Catamaran 14 m, largeur 7 m : route `unsuitable`, `exceptionalConvoy = true`.
4. Bateau à moteur 7 m, 2 t, 2,4 m de large, sur remorque : route `suitable`, convoi `false`.
5. Largeur inconnue : convoi `toVerify`, route plafonnée à `toStudy`.
