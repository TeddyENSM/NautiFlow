# NautiFlow : contenu métier et choix de rédaction

Prototype de projet entrepreneurial : aucune activité commerciale, aucun client, partenaire, skipper, avis, prix ou statistique réels. Les contenus sont dans `src/content/`.

## Fichiers de contenu

| Fichier | Contenu |
|---|---|
| `src/content/site-content.ts` | Textes et meta de chaque page (accueil, services, convoyage, transport, particuliers, professionnels, fonctionnement, demande, suivi, espace pro, contact) |
| `src/content/faq.ts` | 10 thèmes de FAQ et sous-ensembles par service |
| `src/content/site-config.ts` | Coordonnées « [À compléter] », zone, mention prototype, navigation, mots-clés SEO |
| `src/content/form-options.ts` | Listes du formulaire, libellés de méthodes et de statuts, bornes |
| `src/content/legal.ts` | Modèles de mentions légales, confidentialité et conditions générales |
| `src/content/demo-data.ts` | 11 demandes fictives, référence `NF-DEMO-EXEMPLE`, frise de suivi, statistiques |
| `src/content/types.ts` | Types de contenu (valeurs métier importées de `src/types/domain.ts`) |

## Principes de rédaction

1. NautiFlow coordonne ; les prestataires indépendants réalisent les missions (navigation, transport, manutention).
2. Aucune promesse de sécurité, de délai, de prix, de disponibilité ou de résultat.
3. Le transport comme cargaison est présenté comme étudié au cas par cas, jamais comme disponible partout.
4. Aucun diplôme unique n'est présenté comme obligatoire ; les qualifications sont « à vérifier ».
5. Aucune règle juridique inventée. Depuis M3, seuls les points vérifiés dans `docs/legal-regulatory.md` sont publiés, avec leur lien (pages transport routier et sécurité-assurances). Les autres points réglementaires restent formulés de façon générale (« à vérifier selon votre situation et auprès des professionnels concernés »). Si une règle précise est ajoutée plus tard, elle devra citer une source officielle réellement consultée (service-public.fr, legifrance.gouv.fr, mer.gouv.fr).
6. Données de démonstration : désignations génériques (« Chantier naval fictif A »), noms de bateaux inventés, ports réels de la zone cités à titre géographique, chaque enregistrement `fictitious: true`.
7. Les coordonnées et informations légales inconnues sont affichées « [À compléter] ».

## Critères convoyage ou transport (repris dans les textes)

État de navigation du bateau, dimensions (LOA, largeur, tirant d'eau, tirant d'air), masse, catégorie de conception, saison et météo, souplesse de dates, trajet et ports d'escale, préférence du client. La décision reste humaine : l'orientation est indicative.

## Mots-clés SEO du cahier (§10)

Placés dans les titres, descriptions et textes des pages : convoyage bateau, convoyage maritime, transport maritime de bateaux, transfert de bateau, transport de voilier, déplacement bateau Bretagne, convoyage bateau Atlantique, transport bateau La Rochelle, convoyage bateau Lorient, transport bateau plaisance. Placement naturel, sans répétition forcée.

## Points à valider par un professionnel avant toute mise en ligne publique

- Statut juridique d'une activité de coordination / intermédiation.
- Assurance responsabilité civile professionnelle de l'éditeur.
- Textes légaux (mentions, confidentialité, conditions générales, rétractation, médiation).
- Exigences de qualification selon la mission, seuils de transport routier, formalités du bateau.
- Toute évolution vers une collecte réelle de données (RGPD).

## Hypothèses

- Les libellés CTA du cahier sont repris tels quels ; le texte du hero est mot pour mot celui du cahier.
- Les valeurs de type client sont `individual` / `professional` (domaine), affichées « Particulier » / « Professionnel ».
