# NautiFlow : plan du site

Source des routes : `docs/team/TASKS.md` (cahier des charges §5). Aucune page par segment pro, aucune page « Nos skippers » ni « Avis ».

| Route | Page | Parcours | Contenus clés |
|---|---|---|---|
| `/` | Accueil | tous | Hero, deux solutions, Comment ça marche (5 étapes), Pour qui, Zone d'intervention (carte), Pourquoi NautiFlow, CTA final |
| `/services` | Nos services | tous | Hub court vers les deux services, aide au choix convoyage ou cargaison |
| `/services/convoyage-maritime` | Convoyage maritime | particulier, pro | Quand choisir, informations nécessaires, navigabilité, météo, suivi, FAQ, limites |
| `/services/transport-maritime` | Transport maritime comme cargaison | particulier, pro | Principe, différences avec le convoyage, dimensions et masse, chargement et calage, étude au cas par cas, assurance et responsabilité, FAQ |
| `/particuliers` | Particuliers | particulier | Situations, processus, informations à fournir, documents à examiner |
| `/professionnels` | Professionnels | pro | Centralisation, multi-transferts, historique, dossier numérique, futur espace pro (annoncé comme démo), contrats et partenaires non revendiqués |
| `/fonctionnement` | Comment ça marche ? | tous | 8 étapes avec insistance sur la coordination |
| `/demande-transfert` | Demande de transfert | tous | Formulaire en 5 étapes, récapitulatif, confirmation simulée, effacement des données de démo |
| `/suivi` | Suivi de démonstration | tous | Champ référence, exemple fictif `NF-DEMO-EXEMPLE`, frise de 6 statuts |
| `/espace-professionnel-demo` | Espace professionnel de démonstration | pro | Tableau de bord fictif, sans connexion |
| `/faq` | FAQ | tous | Réponses prudentes |
| `/contact` | Contact | tous | Formulaire simulé, périmètre, coordonnées à compléter |
| `/mentions-legales`, `/politique-confidentialite`, `/conditions-generales` | Juridique | tous | Modèles à compléter et à faire valider |

## Navigation
Header sticky : logo, Accueil, Nos services, Comment ça marche ?, Particuliers, Professionnels, Contact, bouton « Demander un transfert ». Menu mobile en `<details>` avec fermeture à la navigation et à Échap.
Footer : logo, présentation courte, navigation, deux services, zone, contact, liens juridiques, mention prototype.
Le bouton « Demander un transfert » est présent sur toutes les pages importantes.

## Libellés des CTA par page
| Page | CTA |
|---|---|
| Accueil | « Organiser mon transfert », « Découvrir nos services », final : « Demander une étude de transfert » |
| Convoyage | « Demander un convoyage » |
| Transport maritime | « Étudier mon transport maritime » |
| Particuliers | « Organiser le transfert de mon bateau » |
| Professionnels | « Étudier un partenariat professionnel » |

Les libellés définitifs sont validés par marin (voir `src/content`) ; éviter les mots listés dans `docs/maritime-terminology.md`.

## Priorités
Lot 1 : accueil, services, particuliers, professionnels, fonctionnement, demande-transfert, juridique. Lot 2 : suivi, espace pro démo, FAQ, contact.
