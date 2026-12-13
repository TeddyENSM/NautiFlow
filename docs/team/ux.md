# NautiFlow — UX / Produit (agent "ux")

Statut : v2, après retours archi et qa (marin n'a pas encore répondu). Aucun code touché.
Principe transversal : NautiFlow est un prototype étudiant. Aucun client, partenaire, skipper, avis, prix ou réservation inventé. Chaque page l'assume (bandeau "Prototype" discret + page /a-propos honnête). Les zones de contenu réel manquant utilisent des états explicites ("Ouvert aux premiers partenaires"), jamais de faux témoignages ni de chiffres.

## 1. Sitemap (routes en français)

| Route | Contenu | Priorité |
|---|---|---|
| `/` | Accueil, promesse + entrée vers l'étude | MVP |
| `/demande-etude` | Formulaire en étapes (entonnoir principal) | MVP |
| `/demande-etude/merci` | Confirmation, référence, suite, rappel statut prototype | MVP |
| `/services` | Vue d'ensemble des 3 prestations | MVP |
| `/services/convoyage-maritime` | Le bateau navigue avec un skipper pro | MVP |
| `/services/transport-cargaison` | Transport sur navire adapté | MVP |
| `/services/analyse-technique` | Analyse du bateau et choix du mode | MVP |
| `/comment-ca-marche` | Frise : demande, analyse, choix du mode, pros, coordination, suivi | MVP |
| `/zone-intervention` | Carte Bretagne -> La Rochelle, ports desservis | MVP |
| `/pour-les-particuliers` | Rassurance, déroulé, questions types | MVP |
| `/pour-les-professionnels` | Hub chantiers, constructeurs, concessionnaires, courtiers, ports, loueurs (ancres) | MVP |
| `/a-propos` | Projet étudiant, honnêteté sur le stade | MVP |
| `/contact` | Email / formulaire court | MVP |
| `/mentions-legales`, `/confidentialite` | Légal, RGPD | MVP |
| `/suivi/[reference]` | Traçabilité d'un transfert | Plus tard |
| `/faq` | Questions fréquentes | Plus tard (fusionnable dans particuliers au MVP) |
| `/ressources`, `/ressources/[slug]` | Guides (préparer un bateau, assurance, saison) | Plus tard |
| `/espace-pro` | Connexion pros | Plus tard |
| `/devenir-partenaire` | Recrutement skippers / transporteurs | Plus tard |

Navigation principale (5 items max) : Services, Comment ça marche, Zone, Particuliers / Professionnels (bascule), CTA "Demander une étude". Pied : légal, contact, mention prototype.

## 2. Parcours clés

Entonnoir principal : Accueil -> `/demande-etude` -> `/merci`. Le CTA "Demander une étude de transfert" est présent dans l'en-tête (persistant), le hero, chaque page service et le pied de page.

**Particulier (propriétaire)** : arrive anxieux ("mon bateau est précieux, à qui le confier ?"). Parcours : Accueil -> Comment ça marche (comprendre) ou Services (comparer convoyage / cargaison) -> Demande d'étude. Le formulaire propose "Je ne sais pas, conseillez-moi" pour le mode. Étapes : 1 Bateau (type, longueur, poids approx., motorisation, état) ; 2 Trajet (port de départ, arrivée, dans la zone) ; 3 Dates et contraintes (fenêtre, urgence) ; 4 Mode souhaité (convoyage / cargaison / à déterminer) ; 5 Contact + consentement ; 6 Récapitulatif. Résultat : référence + délai de réponse annoncé sans promesse chiffrée tant que marin/main ne l'ont pas validé.

**Professionnel (chantier, constructeur, concessionnaire, courtier, port, loueur)** : volume et récurrence, pas anxiété. Parcours : Accueil -> Pour les professionnels (ancre de son métier) -> Demande d'étude avec première question "Vous êtes ?" qui adapte les champs (ex. nombre de bateaux, récurrence, bateau neuf vs occasion, contact sur site). Possibilité future : demande multi-bateaux.

**Segments (6) -> besoins** : chantier naval / constructeur (livraison de neufs, planning) ; concessionnaire / courtier (bateau vendu à livrer, délai, confidentialité acheteur) ; port / loueur (repositionnement saisonnier, flotte).

Points de friction à traiter : peur de la perte de contrôle (-> suivi, étapes visibles), incertitude sur le mode (-> aide à la décision), prix absent (-> expliquer que l'étude précède tout chiffrage).

## 3. Design system

### 3.1 Couleurs (tokens et rôles)

| Token | Hex | Rôle |
|---|---|---|
| `--nuit` | #092333 | Fond sombre principal, texte principal sur clair |
| `--ocean` | #164B63 | Fond de sections, texte secondaire fort, bordures de focus sur clair |
| `--turquoise` | #2A8990 | Décor, graphiques, icônes, grands titres/UI (jamais texte courant) |
| `--papier` | #F5F4F0 | Fond clair principal |
| `--brume` | #E7ECEC | Surfaces, cartes, séparateurs |
| `--orange` | #E49A54 | Accent CTA et repères (cap, "point") sur fond sombre |
| `--turquoise-profond` (dérivé) | #1F6E75 | Liens, boutons secondaires, texte teinté sur clair |
| `--turquoise-clair` (dérivé) | #6FC3C9 | Liens et focus sur fond sombre |
| `--orange-profond` (dérivé) | #9A5413 | Texte d'alerte/attention sur clair |

### 3.2 Contrastes WCAG calculés (luminance relative, formule WCAG 2.x)

| Texte / fond | Ratio | Verdict |
|---|---|---|
| nuit / papier | 14.68 | AAA |
| nuit / brume | 13.55 | AAA |
| océan / papier | 8.59 | AAA |
| océan / brume | 7.93 | AAA |
| papier / océan | 8.59 | AAA |
| orange / nuit | 6.96 | AA (AAA grand texte) |
| nuit / orange (bouton) | 6.96 | AA |
| turquoise-profond / papier | 5.38 | AA |
| turquoise-profond / brume | 4.97 | AA |
| blanc / turquoise-profond | 5.92 | AA |
| orange-profond / papier | 5.23 | AA |
| turquoise-clair / nuit | 7.94 | AAA |
| turquoise-clair / océan | 4.65 | AA |
| orange / océan | 4.07 | Grand texte (>=24px ou 19px gras) et UI seulement |
| turquoise / nuit | 3.91 | Grand texte / UI (3:1) seulement |
| turquoise / papier | 3.76 | Grand texte / UI seulement, ECHEC texte normal |
| blanc / turquoise brut | 4.13 | ECHEC texte normal : utiliser turquoise-profond |
| orange / papier | 2.11 | ECHEC : interdit en texte et en bordure porteuse d'information sur clair |

Règles : texte courant uniquement nuit/océan sur clair, papier sur sombre. Turquoise brut = décor et pictos non porteurs seuls d'information. Orange sur clair uniquement en aplat avec texte nuit dessus (bouton). Ne jamais coder l'état par la seule couleur (icône + libellé).

### 3.3 Typographie (next/font/google)

- Titres : **Fraunces** (serif variable à axes optiques, caractère "plan de chantier/atlas", loin du look SaaS), poids 500-600, axe `opsz` auto. Alternative : Newsreader.
- Texte et UI : **Manrope** (géométrique net, bon rendu chiffres), 400/500/700. Alternative : IBM Plex Sans.
- Données techniques (coordonnées, longueur, tirant d'eau, références) : **IBM Plex Mono** 400/500, chiffres tabulaires, évoque instruments.
- Échelle (rem, ratio ~1.25) : 0.8125 / 1 / 1.125 / 1.25 / 1.563 / 1.953 / 2.441 / 3.052. Corps 1rem/1.6 ; titres 1.1-1.2 ; `clamp()` pour h1/h2. Légendes en mono capitales, tracking +0.08em, 0.75rem min.
- `display: swap`, sous-ensemble `latin`, `latin-ext` non nécessaire. Variables CSS `--font-titre`, `--font-texte`, `--font-mono`. `lang="fr"`.

### 3.4 Espacement, grille, rayons

- Espacement base 4px : 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Sections verticales 96 (desktop) / 64 (mobile).
- Grille : 12 colonnes, gouttière 24px (16 mobile), conteneur 1200px max, marges 24/16. Breakpoints 640 / 768 / 1024 / 1280. Mise en page volontairement asymétrique (colonne étroite de légendes mono à gauche, comme une marge de carte marine).
- Rayons : faibles et précis. 2px (champs, tags), 4px (cartes, boutons), 999px réservé aux pastilles d'état. Pas de gros arrondis "app".
- Filets 1px (brume sur clair, `rgb(245 244 240 / .14)` sur sombre) plutôt que des ombres. Ombre unique très douce pour popovers.

### 3.5 Composants de base

Bouton (primaire orange/nuit, secondaire contour océan, tertiaire lien turquoise-profond avec flèche) ; champ texte/select/radio-cartes/checkbox avec libellé visible, aide, erreur (icône + texte orange-profond) ; indicateur d'étapes (échelle graduée type règle de navigation) ; carte service (filet haut, numéro mono) ; bandeau prototype ; frise "Comment ça marche" (ligne de route avec waypoints) ; tableau de caractéristiques (clé mono / valeur) ; carte de zone (SVG) ; en-tête sticky avec CTA ; pied de page ; état vide honnête ("Aucun témoignage publié : projet en phase de prototype").

### 3.6 Motifs graphiques

- **Isobathes** : courbes de niveau SVG, trait 1px turquoise à 12-20 % d'opacité sur nuit/océan ; fond du hero et pied.
- **Graticule** : grille lat/long fine avec repères de degrés en mono dans les marges des sections et en cadre des cartes.
- **Rose des vents** : marqueur du CTA principal et filigrane de /zone-intervention ; une seule occurrence par écran.
- **Lignes de route** en pointillés avec waypoints numérotés pour la frise et le futur suivi.
- Échelle graphique et "cartouche" (titre en cadre type carte marine) pour les blocs clés.
Tous en SVG inline serveur, `aria-hidden`, désactivation de l'animation si `prefers-reduced-motion`. Pas de photos stock de poignées de main ; si imagerie réelle indisponible, rester sur dessin technique (silhouettes de coques en élévation/plan, lignes d'eau).

### 3.7 Iconographie

Pictos linéaires 1.5px, angles nets, grille 24px, ensemble cohérent (ex. Lucide en base si archi accepte la dépendance, sinon SVG maison) : ancre, boussole, coque en coupe, navire cargo, règle, carte, pin de port, calendrier, document. Pas d'emoji. Couleur = couleur du texte (currentColor).

### 3.8 Ton éditorial

Vouvoiement, phrases courtes, vocabulaire précis (marin valide : convoyage, skipper, tirant d'eau, mise à l'eau, calage). Affirmer sans exagérer : pas de "leader", "n°1", "des centaines de bateaux". Parler de méthode ("Nous analysons, nous recommandons un mode, nous coordonnons") plutôt que de résultats chiffrés. Formules types : "Étude préalable, sans engagement" uniquement si confirmé par le lead. Mention récurrente : "Projet étudiant en phase de prototype".

## 4. Wireframe textuel de l'accueil

```
[BANDEAU] Prototype étudiant : aucune réservation ferme n'est possible pour l'instant.
[HEADER] NautiFlow (logo mot + boussole) | Services  Comment ça marche  Zone  Particuliers/Pros | [Demander une étude]

[HERO — fond nuit, isobathes, graticule]
 Légende mono : 47°N 2°W · BRETAGNE → LA ROCHELLE
 H1 (Fraunces) : Votre bateau d'un port à l'autre, étudié avant d'être déplacé.
 Sous-titre : NautiFlow analyse votre bateau, choisit entre convoyage et cargaison, sélectionne des professionnels adaptés et coordonne le transfert.
 CTA primaire orange : Demander une étude de transfert   | lien : Voir comment ça marche
 À droite : cartouche carte de la zone (SVG), ports en repères, rose des vents

[2 MODES — fond papier] "Deux façons de déplacer un bateau"
 Carte A : Convoyage maritime — le bateau navigue avec un skipper professionnel. Convient à : ... (marin) | En savoir plus
 Carte B : Transport en cargaison — le bateau voyage sur un navire adapté. Convient à : ... (marin) | En savoir plus
 Ligne : Pas sûr ? L'analyse technique tranche. [Demander conseil]

[MÉTHODE — fond brume] "Une méthode en 5 temps" frise horizontale (route à waypoints)
 01 Demande · 02 Analyse technique · 03 Choix du mode · 04 Sélection des professionnels · 05 Coordination et suivi

[POUR QUI — fond papier] deux colonnes
 Particuliers : ... → /pour-les-particuliers
 Professionnels : chantiers, constructeurs, concessionnaires, courtiers, ports, loueurs → /pour-les-professionnels

[ZONE — fond océan, graticule] Bretagne · Loire-Atlantique · Vendée · Charente-Maritime (jusqu'à La Rochelle) — carte + lien /zone-intervention

[HONNÊTETÉ — fond papier] "Un projet en construction" : NautiFlow est un prototype étudiant. Nous n'affichons ni avis ni références que nous n'avons pas. → /a-propos

[CTA FINAL — fond nuit] Décrivez votre bateau et votre trajet. [Demander une étude de transfert]
[FOOTER] Navigation · Légal · Contact · mention prototype
```

## 5. Révisions v2 (priment sur les sections 1 à 4 en cas de conflit)

**MVP resserré (9 routes, lot 1)** : `/`, `/services` (3 prestations en sections ancrées), `/comment-ca-marche`, `/pour-les-professionnels`, `/demande-etude`, `/demande-etude/merci`, `/a-propos` (inclut le contact par email), `/mentions-legales`, `/confidentialite`.
**Lot 2** : `/services/convoyage-maritime`, `/services/transport-cargaison`, `/zone-intervention` (au lot 1 la zone est une section de l'accueil et de /services), `/pour-les-particuliers` (au lot 1 l'accueil sert les particuliers), `/contact`, `/faq`. Plus tard : `/suivi/[reference]`, `/ressources`, `/espace-pro`, `/devenir-partenaire`.
`/pour-les-professionnels` reste au lot 1 : c'est le seul contenu segmenté (6 types de pros) et il justifie la question "Vous êtes ?" du formulaire.

**Formulaire** : 1 page, `fieldset`/`legend` numérotés (Bateau, Trajet, Dates, Mode, Contact), Server Action fonctionnelle sans JS, validation serveur, résumé d'erreurs focusable, `aria-describedby`. Pas de wizard client, pas de brouillon persisté, pas de préremplissage par searchParams. Mode = radio (convoyage / cargaison / je ne sais pas). Consentement non précoché, champs minimaux. Le composant Stepper est retiré.

**Un seul thème clair** : `color-scheme: light`, dark mode supprimé.

**Typographie** : 2 familles seulement. Fraunces (display) + Manrope (texte, `tabular-nums` pour les données, capitales espacées pour les légendes). IBM Plex Mono abandonné.

**Tokens sémantiques (pour `@theme`)** : `ink` #092333 ; `sea-700` #164B63 ; `sea-600` #1F6E75 ; `sea-500` #2A8990 (décor/UI non textuel) ; `sea-300` #6FC3C9 ; `surface` #F5F4F0 ; `surface-alt` #E7ECEC ; `accent` #E49A54 ; `danger` #B3261E (5.94 sur surface) ; `warning-text` #9A5413 (5.23) ; `muted` #4F6B78 (5.15 sur surface, 5.67 sur blanc). Espacement = échelle Tailwind par défaut. 3 rayons (2px, 4px, 999px), 1 ombre.

**Combinaisons d'usage** :
- CTA : fond accent + texte ink (6.96), jamais de texte blanc. Secondaire : contour 2px et texte sea-700. Sur sombre, secondaire en surface.
- Liens en texte courant : sea-700 soulignés sur clair (8.59), sea-300 soulignés sur sombre (7.94). Turquoise brut banni du texte courant. Liens de navigation sur clair : sea-600 (5.38).
- Champs : bordure sea-700, label visible, placeholder muted (jamais seul), erreur danger + icône + texte.
- Focus : anneau 3px ink + offset 2px sur clair ; accent sur sombre. `scroll-margin-top` pour que le header sticky ne masque pas le focus.
- Bandeau prototype : en haut du flux, non sticky, fond surface-alt, texte ink, lien vers /a-propos ; rappelé en pied et en tête du formulaire.
- Cibles tactiles 44px, corps 16px mini, skip link, un seul h1 par page.

**Composants (liste fermée)** : Button, Link, Card, Field/Input/Select/Textarea/Checkbox/RadioGroup, Alert, Callout prototype, Badge, Section, Container, Hero, accordéon FAQ (`details`), Header/Footer/Nav mobile (`details` ou petit bouton client, au choix d'archi), frise de méthode, SVG de motifs.

## 6. Désaccords résolus / ouverts

Résolus :
- Wizard vs une page : archi (une page, moins d'état client, a11y plus simple) et qa (gestion du focus, justification RGPD de la persistance) ont convaincu ; j'abandonne les 6 étapes client. L'ordre des étapes reste visible via les fieldsets numérotés.
- 14 routes trop nombreuses (demande du lead) : réduit à 9 au lot 1.
- Dark mode : supprimé.
- Turquoise en texte : banni, remplacé par sea-600/sea-700 (proposition de qa vers ~#1F6F75 retenue, #1F6E75).
- Polices : 2 familles (contrainte archi), Plex Mono abandonné.
- Nom de route : `/demande-etude` conservé (archi proposait `/demande`, à confirmer).

Ouverts :
- marin n'a pas répondu : critères orientant vers la cargaison, champs obligatoires du formulaire, convoyage vs cargaison par défaut, hub pro unique. Les champs du formulaire restent donc provisoires.
- Menu mobile : `details` ou bouton client, à trancher par archi.
- Stockage des demandes sans backend (archi/qa) : non tranché ; le texte de /merci et de /confidentialite en dépend.
- Formules "sans engagement" et délai de réponse : à ne publier que si confirmés par le lead.

## 7. Révisions v3 (après marin et arbitrages du lead)

Les sections 5 à 7 priment sur les sections 1 à 4 en cas de conflit.

**Arbitrages du lead** : MVP 9 routes, formulaire 1 page sans JS et pas de dark mode sont validés. "Sans engagement" est accepté. Aucun délai de réponse promis : formule imposée "Nous revenons vers vous dès que possible." Stockage des demandes et menu mobile restent à trancher par archi sans bloquer.

**Formulaire aligné sur marin.md (sections 3 et 9)** : 2 blocs sur la même page, au lieu de 6 étapes.
- Bloc "L'essentiel" (8 champs obligatoires) : profil (particulier, chantier naval, constructeur, concessionnaire, courtier, port, loueur), nom, email, type de bateau, longueur hors-tout (LOA), port ou commune de départ, port ou commune d'arrivée (dans la zone), consentement RGPD.
- Bloc "Pour affiner l'étude" (facultatif) : largeur, tirant d'eau, tirant d'air (voilier), poids en tonnes, état (navigue normalement, à vérifier, ne navigue pas, inconnu), à flot ou à terre sur ber, dates et flexibilité, mode souhaité (défaut "Je ne sais pas, conseillez-moi"), téléphone, message.
- Récapitulatif avant envoi : sur la page de confirmation après envoi, et en résumé serveur si erreurs. Pas de case "je comprends que c'est un prototype" : accord avec marin. Une seule case, le consentement RGPD. Phrase visible sous le bouton d'envoi : "Prototype étudiant : cette demande n'engage ni vous ni NautiFlow, aucune réservation n'est enregistrée." plus le bandeau. Qa peut contester si elle exige une case.
- Le résultat s'appelle "orientation indicative", jamais "recommandation ferme". Les déclencheurs vers la cargaison (marin.md section 1) ne sont jamais automatiques et n'apparaissent pas dans le formulaire.

**Libellés de CTA** : principal "Demander une étude de transfert" (en-tête : "Demander une étude") ; secondaire "Voir comment ça marche" ; aide au choix "Convoyage ou cargaison ? Comprendre la différence" ; envoi "Envoyer ma demande d'étude" ; confirmation "Votre demande a bien été reçue" + "Nous revenons vers vous dès que possible." ; pros "Demander une étude pour votre activité". Interdits (glossaire marin) : garanti, sans risque, assuré par nous, nos skippers, nos partenaires, nos clients, avis clients, devis instantané, prix à partir de, meilleur prix, tracking (dire "suivi").

**Contenus ajoutés suite à la critique de marin** : section "Convoyage ou cargaison ?" sur /services (page dédiée au lot 2) ; encart "Limites et prudence" (assurance : "les conditions d'assurance seront précisées dans chaque étude ; aucune couverture n'est active à ce stade", "vérifiez votre propre contrat", prototype) sur /comment-ca-marche et /services ; "Zone couverte" = section accueil et /services. Pas de page skippers ni avis. Les 6 segments sont regroupés en 2 parcours (particulier, professionnel du nautisme) avec le profil du formulaire pour distinguer ; /pour-les-professionnels = hub à ancres.

**Désaccords** : résolus avec marin (mode par défaut, hub pro, 8 champs obligatoires, suppression de la case prototype sous réserve de qa). Ouverts : case prototype (qa), stockage des demandes et menu mobile (archi), durée de conservation 6 mois (qa/lead).

**Ajustement v3.1 (marin)** : texte de confirmation combiné. "Votre demande a bien été reçue." (ou "enregistrée" seulement si archi confirme un stockage réel, sinon c'est faux) + "NautiFlow est un prototype étudiant : aucune prestation n'est active et cette demande n'engage personne." La formule du lead "Nous revenons vers vous dès que possible" n'est conservée que si le lead confirme qu'une personne lit réellement les demandes ; sinon elle est supprimée (décision du lead). Libellés de service : "convoyage maritime" et "transport en cargaison" ; éviter "livraison" seul (promesse), sauf le contexte "livraison de bateaux neufs" pour constructeurs à relire avec marin.

**Décision finale du lead (v3.2)** : le texte de /merci est celui de marin, et il remplace toute formule "Nous revenons vers vous dès que possible" ailleurs dans ce document : "Votre demande a bien été enregistrée. NautiFlow est un prototype étudiant : aucune prestation n'est active et cette demande n'engage personne." Si archi ne conserve pas les demandes, "enregistrée" devient "reçue". Règle reportée : éviter "livraison" seul dans les libellés.

**Alignement qa (v3.3)** : tokens recalculés et validés par qa. Texte de /merci conditionné au stockage réel : stockage = "enregistrée" ; pas de stockage mais réception (email) = "reçue" ; mode démo sans rien conserver = "Démonstration : rien n'a été enregistré." (texte final selon archi/qa). Libellé du consentement RGPD fourni par qa (qa.md), lien visible vers /confidentialite. Orange #E49A54 jamais en texte ni en icône porteuse de sens sur clair. `scroll-padding-top` global ajouté à `scroll-margin-top` pour le header sticky. Pas de case prototype exigée par qa : désaccord case prototype résolu.

**Alignement archi (v3.4)** : `/demande-etude` adoptée. Menu mobile en `<details>`/`<summary>` (fermeture Échap/clic lien : JS minime seulement si qa l'exige). Tokens, Fraunces + Manrope, radius 2/4px, une ombre intégrés par archi. Lucide refusé : ~8 icônes en SVG maison (ancre, boussole, coque, cargo, règle, carte, pin de port, document), trait 1.5px sur grille 24px, `currentColor`. Motifs (isobathes, graticule, rose des vents) : composants serveur inline `aria-hidden` dans `components/ui/patterns` ; ux fournira les specs (opacité 12-20 % de sea-500, trait 1px, pas d'animation sans respect de reduced-motion) lors de la mission suivante. **Référence de demande** : aucune référence affichée sur /merci tant qu'il n'y a pas de persistance (désaccord résolu : pas de référence éphémère, qui laisserait croire à un suivi). Le texte de /merci reflète la réalité du stockage (voir v3.3). Le "suivi" reste une promesse de plus tard (/suivi/[reference]) et ne doit pas apparaître comme actif au MVP.

**Décision finale stockage (v3.5, remplace les textes de /merci des v3.1 à v3.3)** : mode démo sans persistance (accord lead, qa, marin, archi). Le formulaire ne transmet ni ne conserve rien. Conséquences UX :
- Bandeau en tête du formulaire : "Démonstration : votre saisie n'est ni transmise ni conservée." (même style que le bandeau prototype : surface-alt, texte ink, non sticky).
- /merci : texte de marin ("Votre demande est validée dans cette démonstration mais n'est pas transmise ni conservée", texte exact dans marin.md/archi). Ni "enregistrée", ni "reçue", ni "nous revenons vers vous", ni référence. Titre sans promesse (ex. "Démonstration terminée"). Lien de retour vers l'accueil et /comment-ca-marche.
- Le CTA d'envoi garde "Envoyer ma demande d'étude" mais une aide juste dessous précise la démonstration ; envisager "Valider la démonstration" si qa juge le libellé trompeur (à trancher avec qa).
- La page /confidentialite doit dire qu'aucune donnée n'est collectée en mode démo ; le consentement RGPD reste affiché pour préparer la version réelle, libellé de qa.
- Menu mobile : `<details>` rendu serveur + petit îlot client (fermeture à la navigation et Échap, focus rendu au `summary`). Pas de brouillon localStorage.
Désaccords : tous résolus à ce jour ; reste seule la durée de conservation de 6 mois, devenue sans objet en mode démo (à rouvrir si persistance).

**Texte /merci définitif (v3.6, précise v3.5)** : "Votre demande a été validée dans cette démonstration, mais elle n'est ni transmise ni conservée. NautiFlow est un prototype étudiant : aucune prestation n'est active." (marin). En cas de vraie collecte décidée par le lead, ce texte sera réadapté.
