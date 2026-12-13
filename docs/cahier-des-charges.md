# NautiFlow — Cahier des charges (prompt maître fourni par le porteur de projet)

Copie de référence du cahier des charges transmis le 2026-12-13. Les décisions d'implémentation du lead sont dans `docs/team/TASKS.md` (section « Décisions »).

## 1. Rôle et mission
Concevoir et développer le premier site de NautiFlow, appelé à évoluer vers une plateforme numérique de coordination des transferts de bateaux de plaisance. Équipe : Product Manager, UX/UI Designer, Développeur Frontend, Expert métier maritime, QA Engineer. Développement propre, progressif, architecture évolutive. Réfléchir comme une équipe qui construit un vrai produit.

## 2. Présentation de l'entreprise
**Nom** : NAUTIFLOW. **Secteur** : services maritimes, plaisance, convoyage maritime, organisation de transferts de bateaux.
**Territoire de lancement** (façade Atlantique) : Bretagne, Loire-Atlantique, Vendée, Charente-Maritime, jusqu'à La Rochelle. Start-up régionale ayant vocation à développer progressivement son réseau de partenaires.
**Concept** : services et coordination spécialisés dans le transfert maritime de bateaux de plaisance ; accompagne particuliers et professionnels avec une solution adaptée à leurs contraintes techniques, géographiques, économiques et opérationnelles ; s'appuie sur un réseau de professionnels indépendants qualifiés.

**Service 1 — Convoyage maritime** : le bateau navigue par ses propres moyens ; NautiFlow organise la mission en mettant le client en relation avec un skipper professionnel et, si nécessaire, un équipage adapté. Comprend : recueil des caractéristiques, évaluation préalable de faisabilité, identification des contraintes techniques, recherche d'un convoyeur adapté, organisation, planification selon dates et météo, suivi des étapes, réception du bateau.

**Service 2 — Transport maritime comme cargaison** : le bateau est transporté à bord d'un navire adapté. Envisageable si : bateau non navigable, autonomie insuffisante, convoyage trop complexe, préférence client, transport embarqué techniquement et économiquement pertinent. Intègre : étude dimensions et poids, recherche de solution, disponibilité du navire transporteur, étude du chargement et du calage, manutention, organisation, suivi et réception. **Ne pas le présenter comme systématiquement disponible sur tous les trajets régionaux : solution étudiée au cas par cas.**

**Clients** — Particuliers : propriétaires de voiliers, de bateaux à moteur, de catamarans, de yachts ; acheteurs et vendeurs de bateaux d'occasion ; plaisanciers ne souhaitant pas déplacer eux-mêmes leur bateau. Professionnels : chantiers navals, constructeurs, concessionnaires, courtiers maritimes, ports de plaisance, loueurs, entreprises de services nautiques.

**Positionnement** : pas un simple annuaire de skippers. Valeur : (1) compréhension technique du bateau, (2) choix de la solution adaptée, (3) coordination des professionnels, (4) suivi et traçabilité.

**Promesse** : « Le bon transfert pour votre bateau, organisé de A à Z. » Alternatives : « Votre bateau, notre coordination. », « Le transfert maritime simplifié. », « Un réseau professionnel pour déplacer votre bateau en toute sérénité. » Aucune promesse absolue de sécurité, de délai ou de prix garanti.

## 3. Objectif du site
1. Présenter l'entreprise et son fonctionnement. 2. Permettre une demande de transfert (particulier ou pro). 3. Démontrer la future plateforme de coordination.
Prototype de projet entrepreneurial étudiant : apparence professionnelle, crédible, aboutie, sans prétendre à une activité commerciale.
Mention discrète mais visible : **« Prototype de projet entrepreneurial — les demandes et opérations présentées sur ce site sont simulées. »**
Pas de faux clients, témoignages, avis, partenaires ou statistiques. Pas de réservation réelle, paiement ou envoi réel de demandes.

## 4. Direction artistique
Identité maritime et technologique : moderne, haut de gamme, professionnelle, rassurante, élégante.
À éviter : sites génériques IA, interfaces trop futuristes, couleurs criardes, animations excessives, gros blocs de texte, photos incohérentes, look template.
Univers : instruments de navigation, cartes marines, lignes bathymétriques, données techniques de navigation, architecture navale, chantiers navals modernes, logiciels pro de logistique maritime.
Palette : #092333 bleu nuit, #164B63 bleu océan, #2A8990 turquoise Atlantique, #F5F4F0 blanc cassé, #E7ECEC gris clair, #E49A54 accent orange discret — base d'un vrai design system.
Typographie moderne et lisible ; titres élégants ; hiérarchie claire.
**Logo** original NAUTIFLOW : ligne de navigation stylisée, coque abstraite, trajectoire, symbole géométrique. Monochrome et couleur. Version horizontale + version icône. Aucune identité existante.
**Illustrations** : photos légalement utilisables, illustrations vectorielles personnalisées, routes maritimes, schémas, icônes cohérentes. Aucune image de source incertaine ; à défaut, SVG originaux plutôt qu'images cassées.

## 5. Architecture du site

### Page 1 — Accueil `/`
- Header : logo, Accueil, Nos services, Comment ça marche ?, Particuliers, Professionnels, Contact, bouton « Demander un transfert ». Sticky, comportement discret au défilement.
- Hero : titre « Votre bateau mérite le bon itinéraire. » ; sous-titre « NautiFlow organise le transfert maritime de votre bateau, du premier échange jusqu'à sa destination. » ; boutons « Organiser mon transfert » et « Découvrir nos services » ; illustration / composition maritime haut de gamme, forte identité visuelle.
- Nos solutions : deux grandes cartes (Convoyage maritime ; Transport maritime comme cargaison) avec illustration, description, situations, bouton de découverte.
- Comment ça marche ? : 5 étapes (1 Vous renseignez votre bateau. 2 Nous étudions votre besoin. 3 Nous identifions la solution adaptée. 4 Nous coordonnons les professionnels. 5 Votre bateau rejoint sa destination.) avec représentation graphique.
- Pour qui ? : Particuliers / Professionnels avec avantages propres.
- Notre zone d'intervention : carte stylisée de la façade Atlantique (Bretagne, Loire-Atlantique, Vendée, Charente-Maritime, La Rochelle), schématique, pas un outil de navigation ; pas de partenaires ni bureaux inventés.
- Pourquoi NautiFlow ? : analyse technique, réseau de professionnels, coordination, suivi des missions.
- CTA final : « Vous avez un bateau à déplacer ? Parlons de votre projet. » bouton « Demander une étude de transfert ».
- Footer : logo, présentation courte, navigation, deux services, zone, contact, mentions légales, confidentialité, mention prototype.

### Page 2 — Convoyage maritime `/services/convoyage-maritime`
Le bateau navigue par ses propres moyens avec un skipper professionnel. Sections : présentation ; quand choisir le convoyage ; informations nécessaires avant une mission ; étude de navigabilité ; qualifications et expérience des professionnels ; préparation de la navigation ; conditions météorologiques ; suivi de la mission ; réception du bateau ; FAQ. Schéma de déroulement. CTA « Demander un convoyage ». Aucune garantie de navigation ou de délai. Ne pas affirmer qu'un diplôme unique est obligatoire : qualifications à vérifier selon fonctions, navire et cadre juridique applicable.

### Page 3 — Transport maritime comme cargaison `/services/transport-maritime`
Principe du transport embarqué ; différences avec le convoyage ; quand choisir ; caractéristiques techniques ; dimensions et masse ; étude de chargement ; manutention et calage ; disponibilité des navires transporteurs ; assurance et responsabilité ; suivi ; FAQ. Insister : chaque demande nécessite une étude spécifique. CTA « Étudier mon transport maritime ».

### Page 4 — Particuliers `/particuliers`
Situations : achat dans un autre port, vente, changement de port d'attache, avant/après hivernage, transfert vers un chantier, manque de temps, bateau nécessitant un transport particulier. Processus, informations à fournir, garanties documentaires à examiner. CTA « Organiser le transfert de mon bateau ».

### Page 5 — Professionnels `/professionnels`
B2B : chantiers navals, constructeurs, concessionnaires, courtiers, ports, loueurs. Mettre en avant : centralisation des demandes, gestion de plusieurs transferts, réduction du temps de coordination, réseau de prestataires, historique des missions, dossier numérique de transfert, interlocuteur dédié. Section présentant un futur espace professionnel. Ne pas prétendre que contrats ou partenaires existent. CTA « Étudier un partenariat professionnel ».

### Page 6 — Comment ça marche ? `/fonctionnement`
1 Demande du client. 2 Analyse des caractéristiques du bateau. 3 Choix entre convoyage et transport embarqué. 4 Recherche de professionnels disponibles. 5 Réception et comparaison des propositions. 6 Validation des modalités contractuelles. 7 Réalisation de la mission par le professionnel concerné. 8 Suivi et réception. Mettre en avant la coordination ; ne pas laisser entendre que NautiFlow navigue elle-même quand c'est confié à des prestataires indépendants.

### Page 7 — Demande de transfert `/demande-transfert`
Formulaire multipages moderne et interactif, cœur du prototype, agréable sur ordinateur et smartphone, progression visible.
- Étape 1 Profil : particulier/professionnel, nom, prénom, entreprise si applicable, email, téléphone.
- Étape 2 Bateau : type (voilier, bateau à moteur, catamaran, yacht, autre), nom (facultatif), longueur, largeur, tirant d'eau, déplacement/masse estimée, propulsion, état général, navigable (oui, non, incertain).
- Étape 3 Transfert : port de départ, port d'arrivée, date souhaitée, flexibilité des dates, caractéristiques particulières, commentaires libres.
- Étape 4 Solution : convoyage maritime / transport maritime comme cargaison / je ne sais pas, NautiFlow doit m'aider à choisir. Si bateau non navigable et convoyage sélectionné : avertissement informatif. Jamais de décision automatique présentée comme une validation de sécurité.
- Étape 5 Récapitulatif : profil, bateau, départ, arrivée, date, solution ; confirmation avant l'envoi simulé.
Comportement : champs obligatoires, format email, nombres positifs, retour aux étapes précédentes, conservation temporaire de la saisie, erreurs claires, accessible. À la validation : référence de démonstration, écran de confirmation, récapitulatif, bouton retour accueil. Demandes enregistrées localement ou simulées ; aucun email, aucun prestataire contacté. Mention de simulation avant et après validation.

### Page 8 — Suivi `/suivi`
Champ référence de mission ; référence fictive d'exemple clairement identifiée. Suivi simulé : Demande reçue, Étude du transfert, Recherche d'un prestataire, Mission planifiée, Transfert en cours, Mission terminée. Frise chronologique. Pas de position GPS. Données et suivi indiqués comme fictifs.

### Page 9 — Espace professionnel de démonstration `/espace-professionnel-demo`
Tableau de bord pour un chantier ou concessionnaire. Mention visible « Démonstration — données fictives ». Éléments : nombre de demandes simulées, transferts en préparation, missions en cours, missions terminées, historique, tableau des demandes, fiche d'un bateau, départs et destinations, type de transfert, dates prévues, statut. Données de démo cohérentes. Interface propre de type SaaS pro. Pas de connexion ni d'authentification.

### Page 10 — FAQ `/faq`
Différence convoyage / transport embarqué ; bateau non navigable ; informations nécessaires ; qualifications des professionnels ; assurances ; météo ; délais ; tarification ; responsabilités ; zone géographique. Réponses prudentes, aucune règle juridique inventée.

### Page 11 — Contact `/contact`
Formulaire de contact simulé ; présentation courte ; types de demandes ; périmètre géographique. Pas de téléphone, siège ou email inventés : coordonnées provisoires clairement identifiées ou champs de configuration.

### Pages juridiques
`/mentions-legales`, `/politique-confidentialite`, `/conditions-generales` : modèles à compléter et à faire valider. Ne pas inventer SIRET, forme juridique, siège, assureur, immatriculation, responsable de traitement, garanties réglementaires. Éléments manquants affichés explicitement.

## 6. Parcours utilisateurs
- Particulier : Accueil → Particuliers → Choix du service → Demande de transfert → Récapitulatif → Confirmation simulée → Suivi de démonstration.
- Professionnel : Accueil → Professionnels → Avantages → Demande de partenariat → Contact ou espace professionnel de démonstration.
Pas de création de compte. Bouton « Demander un transfert » accessible depuis toutes les pages importantes.

## 7. Technologies
Projet existant : Next.js App Router, React, TypeScript, Tailwind CSS ; Lucide React pour les icônes ; composants réutilisables. Ne pas migrer arbitrairement.
Architecture : `src/app`, `src/components/{layout,ui,forms,dashboard}`, `src/content`, `src/lib` (utilitaires, validation, données de démo), `src/types`, `public`, `docs`.
Server Components par défaut, client seulement si nécessaire. Éviter les dépendances inutiles. Pas de backend, BD ou service payant. Persistance locale possible. Architecture prête pour BD, authentification, espace partenaire, messagerie.

## 8. Modèle de données (types TypeScript documentés)
- Boat : id, name, type, length, beam, draft, displacement, propulsion, seaworthyStatus.
- Customer : id, type, firstName, lastName, companyName, email, phone.
- TransferRequest : id, customer, boat, departurePort, arrivalPort, requestedDate, flexibility, preferredTransferMethod, comments, status, createdAt.
- TransferMethod : maritimeDelivery, cargoTransport, undecided.
- TransferStatus : submitted, technicalReview, providerSearch, scheduled, inProgress, completed, cancelled.
- Interfaces futures : Provider, Skipper, MaritimeCarrier, Port, ServicePartner.
Données fictives dans la version actuelle.

## 9. Responsive
Bureau, portable, tablette, smartphone. Desktop soigné puis adaptation intelligente au mobile (navigation, formulaires, tableaux, cartes, boutons, espacements, lisibilité). Ne pas simplement réduire.

## 10. SEO et accessibilité
Titres uniques, meta descriptions, Open Graph, HTML sémantique, clavier, contrastes, alt, labels, erreurs accessibles, hiérarchie de titres.
Mots-clés naturels : convoyage bateau, convoyage maritime, transport maritime de bateaux, transfert de bateau, transport de voilier, déplacement bateau Bretagne, convoyage bateau Atlantique, transport bateau La Rochelle, convoyage bateau Lorient, transport bateau plaisance. Pas de bourrage.

## 11. Sécurité et données personnelles
Aucune transmission à des services externes. Validation côté client, architecture prête pour validation serveur. Pas de clé API ni de secret dans Git. Pas d'email, paiement, géolocalisation réelle, collecte inutile, ni d'authentification fictive présentée comme sécurisée. Ne pas stocker inutilement de données personnelles dans le navigateur. Option pour effacer les données de démonstration. La politique de confidentialité précise le fonctionnement simulé.

## 12. Organisation des agents
Agent Teams si disponible : lead + 4 spécialistes communiquant directement.
- Lead : architecture, distribution des tâches, dépendances, arbitrages, validation, intégration, test final.
- Agent 1 PM/UX : sitemap, parcours, design system, wireframes, composants et états. Livrables : `docs/product-brief.md`, `docs/sitemap.md`, `docs/design-system.md`, `docs/user-journeys.md`.
- Agent 2 Expert maritime / content designer : vocabulaire, différences convoyage/embarqué, cohérence, infos techniques demandées, textes des pages, formulations juridiquement risquées, rien d'inventé. Livrables : `docs/maritime-content.md`, `docs/maritime-terminology.md`, `src/content/site-content.ts`. Informations factuelles et réglementaires sourcées avec liens fiables lorsqu'elles sont publiées.
- Agent 3 Frontend : pages, composants, formulaire, dashboard, responsive, intégration des textes, respect du design system.
- Agent 4 QA/a11y/sécurité : pages, formulaires, responsive, a11y, SEO, sécurité, incohérences métier, revue critique. Livrable : `docs/qa-report.md`. Indépendant du développeur.
Règles : partager, signaler les blocages, consigner les décisions, pas de modification simultanée d'un même fichier, pas de tâche terminée sans vérification, zones de fichiers distinctes. Quatre spécialistes maximum.

## 13. Méthode
Phase 0 audit ; Phase 1 conception ; Phase 2 interface (header, footer, navigation, design system, accueil, services, particuliers, professionnels, fonctionnement, FAQ, contact) ; Phase 3 fonctionnel (formulaire multipages, validation, récapitulatif, confirmation simulée, suivi, dashboard, données fictives ; tous les boutons fonctionnels, aucun bouton décoratif) ; Phase 4 revue et tests (TypeScript, lint, unitaires, formulaires, navigation, responsive, build ; Playwright si disponible) ; Phase 5 documentation (`README.md`, `CLAUDE.md`, `docs/product-brief.md`, `docs/sitemap.md`, `docs/design-system.md`, `docs/user-journeys.md`, `docs/maritime-content.md`, `docs/qa-report.md`, `docs/PROJECT_STATUS.md`). `CLAUDE.md` : identité, périmètre, règles de dev et de rédaction, limites de la simulation, commandes, rôles des agents.

## 14. Critères de réussite (obligatoires)
1 identité cohérente ; 2 pages accessibles ; 3 navigation OK ; 4 services différenciés ; 5 contenus cohérents ; 6 parcours particulier complet ; 7 parcours pro compréhensible ; 8 formulaire OK en simulation ; 9 suivi OK ; 10 dashboard OK ; 11 données fictives identifiées ; 12 responsive vérifié ; 13 a11y principale corrigée ; 14 build de production OK ; 15 documentation suffisante.

## 15. Rendu final attendu
Ce qui a été développé, fonctionnalités disponibles, fonctionnalités simulées, tests réalisés, problèmes restants, prochaine étape recommandée. Prendre des décisions raisonnables et consigner les hypothèses ; ne demander que les décisions réellement bloquantes.
