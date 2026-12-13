# NautiFlow : parcours utilisateurs

Aucune création de compte. Tous les parcours se terminent en simulation : rien n'est transmis, aucun prestataire n'est contacté.

## Parcours 1 : particulier
Accueil -> Particuliers -> choix du service -> Demande de transfert -> Récapitulatif -> Confirmation simulée -> Suivi de démonstration.

| Étape | Écran | Besoin et émotion | Réponse du produit | Risque |
|---|---|---|---|---|
| 1 | Accueil | Comprendre vite ce que c'est ; méfiance sur un service inconnu | Hero sobre, bandeau prototype, deux solutions, zone | Confusion sur ce qui est réel |
| 2 | Particuliers | Se reconnaître (achat, vente, hivernage) | Situations, processus, informations à fournir | Texte trop dense |
| 3 | Service | Choisir convoyage ou cargaison | Comparaison claire ; option « je ne sais pas, aidez-moi à choisir » | Choix forcé |
| 4 | Demande, étapes 1 à 4 | Renseigner profil, bateau, transfert, solution | Progression visible, validation claire, brouillon conservé en session, avertissement informatif si bateau non navigable et convoyage choisi | Abandon, erreurs peu lisibles |
| 5 | Récapitulatif | Vérifier avant d'envoyer | Récapitulatif complet, retour aux étapes, mention de simulation avant envoi | Envoi par erreur |
| 6 | Confirmation | Savoir ce qui s'est passé | Référence `NF-DEMO-XXXXXX`, récapitulatif, mention de simulation après envoi, retour accueil | Croire qu'une demande réelle est partie |
| 7 | Suivi | Voir la suite | Saisie de la référence, frise de 6 statuts, données fictives annoncées | Confusion avec un vrai suivi GPS |

Moments de friction à surveiller : longueur du formulaire sur mobile, champs techniques inconnus (tirant d'eau, déplacement). Réponse : champs d'aide et mention « estimation acceptée », sans bloquer.

## Parcours 2 : professionnel
Accueil -> Professionnels -> Avantages -> Demande de partenariat -> Contact ou Espace professionnel de démonstration.

| Étape | Écran | Besoin | Réponse du produit | Risque |
|---|---|---|---|---|
| 1 | Accueil | Reconnaître son métier | Entrée « Pour qui ? » | Message trop grand public |
| 2 | Professionnels | Gain de temps, volume, historique | Avantages concrets, futur espace pro annoncé comme démonstration | Revendiquer des contrats ou partenaires |
| 3 | Demande de partenariat | Exprimer un besoin récurrent | CTA « Étudier un partenariat professionnel », formulaire avec profil professionnel (entreprise) | Simulé mais perçu comme réel |
| 4a | Contact | Poser une question | Formulaire simulé, périmètre géographique | Coordonnées inventées : afficher « [À compléter] » |
| 4b | Espace pro de démo | Voir la valeur | Tableau de bord fictif, mention « Démonstration — données fictives » | Prise pour de vraies données |

## Règles transverses
- Bandeau prototype non sticky en tête de chaque page ; « Démonstration — données fictives » sur `/suivi` et le dashboard.
- Bouton « Demander un transfert » accessible depuis toutes les pages importantes.
- Effacement des données de démonstration disponible sur `/demande-transfert`, `/suivi` et `/politique-confidentialite`.
- Aucun envoi réel : pas d'email, pas de paiement, pas de géolocalisation.
