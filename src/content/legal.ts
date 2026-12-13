import { PLACEHOLDER, siteConfig } from "./site-config";
import type { LegalDocument } from "./types";

/**
 * Modèles juridiques à compléter et à faire valider par un professionnel.
 * Aucune information inventée : toute valeur inconnue reste « [À compléter] ».
 */

const MODEL_STATUS =
  "Modèle à compléter et à faire valider par un professionnel du droit avant toute mise en ligne publique. Ce texte ne constitue pas un conseil juridique.";

export const legalNotice: LegalDocument = {
  meta: {
    title: "Mentions légales",
    description:
      "Mentions légales de NautiFlow, prototype de projet entrepreneurial : éditeur, hébergeur et contact à compléter.",
  },
  title: "Mentions légales",
  status: MODEL_STATUS,
  blocks: [
    {
      heading: "Nature du site",
      paragraphs: [
        siteConfig.prototypeBanner,
        "Ce site est un prototype réalisé dans le cadre d'un projet entrepreneurial étudiant. Il ne propose aucune prestation commerciale active : aucune demande n'est transmise, aucun paiement n'est possible et aucun professionnel n'est contacté.",
      ],
    },
    {
      heading: "Éditeur du site",
      paragraphs: ["Les informations ci-dessous sont à renseigner par le porteur de projet."],
      bullets: [
        `Nom ou dénomination : ${siteConfig.publisher.name}`,
        `Forme juridique : ${siteConfig.publisher.legalForm}`,
        `Siège ou adresse : ${siteConfig.publisher.registeredOffice}`,
        `Numéro d'immatriculation : ${siteConfig.publisher.registrationNumber}`,
        `Directeur ou directrice de la publication : ${siteConfig.publisher.publicationDirector}`,
        `Contact : ${siteConfig.contact.email}`,
      ],
      missing: [
        "Identité de l'éditeur",
        "Forme juridique",
        "Adresse",
        "Numéro d'immatriculation, s'il existe",
        "Directeur de la publication",
        "Adresse de contact",
      ],
    },
    {
      heading: "Hébergement",
      paragraphs: [`Hébergeur : ${siteConfig.publisher.host}`],
      missing: ["Nom, adresse et contact de l'hébergeur"],
    },
    {
      heading: "Assurance",
      paragraphs: [
        "Aucune couverture d'assurance n'est active à ce stade du prototype.",
        `Assureur de l'éditeur : ${siteConfig.publisher.insurer}`,
      ],
      missing: ["Assureur et couvertures, si une activité commerciale est lancée"],
    },
    {
      heading: "Propriété intellectuelle",
      paragraphs: [
        "Les textes, le logo et les illustrations de ce site sont créés pour le prototype NautiFlow. Leur réutilisation est à encadrer par l'éditeur.",
      ],
      missing: ["Régime de licence des contenus et des visuels"],
    },
    {
      heading: "Données fictives",
      paragraphs: [
        "Les références, demandes, bateaux et missions présentés dans les démonstrations sont fictifs. Toute ressemblance avec une situation réelle serait fortuite.",
      ],
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  meta: {
    title: "Politique de confidentialité",
    description:
      "Politique de confidentialité du prototype NautiFlow : fonctionnement simulé, stockage local sur l'appareil, absence d'envoi de données. Modèle à compléter.",
  },
  title: "Politique de confidentialité",
  status: MODEL_STATUS,
  blocks: [
    {
      heading: "Fonctionnement simulé",
      paragraphs: [
        "Ce site est un prototype. Les formulaires de demande de transfert et de contact sont simulés : aucune donnée n'est envoyée à un serveur ni à un tiers, aucun courriel n'est émis et aucun professionnel n'est contacté.",
      ],
    },
    {
      heading: "Ce qui est conservé sur votre appareil",
      paragraphs: [
        "Pour que la démonstration fonctionne, certaines informations sont conservées localement, dans votre navigateur uniquement :",
      ],
      bullets: [
        "Brouillon du formulaire : stocké dans le stockage de session du navigateur (clé nautiflow:draft), effacé après l'envoi simulé ou à la fermeture de l'onglet.",
        "Demandes simulées : stockées dans le stockage local du navigateur (clé nautiflow:demo-requests). Elles ne contiennent ni nom, ni prénom, ni adresse électronique, ni téléphone. Elles comprennent le type de client, les caractéristiques du bateau, les ports, les dates, la solution choisie, le statut, la référence de démonstration et la date de création.",
        "Simulations du simulateur : si vous choisissez de les enregistrer, elles sont stockées dans le stockage local du navigateur (clé nautiflow:simulations), sans nom, adresse électronique ni téléphone. Cet enregistrement est facultatif et effaçable.",
      ],
    },
    {
      heading: "Effacer les données de démonstration",
      paragraphs: [
        "Vous pouvez supprimer à tout moment les données enregistrées sur votre appareil grâce au bouton « Effacer les données de démonstration », présent sur les pages Demande de transfert, Suivi et sur cette page. Vous pouvez aussi vider les données du site depuis les réglages de votre navigateur.",
      ],
    },
    {
      heading: "Coordonnées saisies",
      paragraphs: [
        "Les coordonnées saisies dans le formulaire (nom, prénom, entreprise, adresse électronique, téléphone) servent uniquement à la validation du formulaire pendant la saisie et ne sont pas conservées après l'envoi simulé.",
      ],
    },
    {
      heading: "Cookies et mesure d'audience",
      paragraphs: [
        "Ce prototype n'utilise pas de service de mesure d'audience ni de publicité. Cette section est à revoir si de tels services sont ajoutés.",
      ],
    },
    {
      heading: "Responsable de traitement et droits",
      paragraphs: [
        `Responsable de traitement : ${siteConfig.publisher.dataController}`,
        `Contact pour exercer vos droits : ${siteConfig.contact.email}`,
        "En cas de collecte réelle de données dans une version ultérieure, cette politique devra préciser les finalités, les bases légales, les durées de conservation, les destinataires et les droits des personnes. Ces éléments sont à définir avec un professionnel.",
      ],
      missing: [
        "Responsable de traitement",
        "Contact pour l'exercice des droits",
        "Finalités, bases légales et durées de conservation en cas de collecte réelle",
      ],
    },
  ],
};

export const terms: LegalDocument = {
  meta: {
    title: "Conditions générales",
    description:
      "Modèle de conditions générales du prototype NautiFlow, à compléter et à faire valider. Aucune offre commerciale n'est active.",
  },
  title: "Conditions générales",
  status: MODEL_STATUS,
  blocks: [
    {
      heading: "Objet et statut",
      paragraphs: [
        "Ce document est un modèle. NautiFlow est un prototype : aucune offre contractuelle n'est proposée, aucune prestation n'est active et aucune demande envoyée sur ce site n'a d'effet.",
        siteConfig.prototypeBanner,
      ],
    },
    {
      heading: "Rôle de NautiFlow",
      paragraphs: [
        "NautiFlow a vocation à étudier et coordonner des transferts de bateaux de plaisance. Les missions de convoyage ou de transport seraient réalisées par des professionnels indépendants, avec lesquels le client convient des modalités. NautiFlow ne navigue pas elle-même et ne transporte pas elle-même les bateaux.",
        "Le statut juridique exact de cette activité de coordination est à définir avec un professionnel.",
      ],
      missing: ["Statut juridique de l'activité de coordination (courtage, commission de transport ou simple mise en relation)", "Obligations d'information d'une plateforme de mise en relation"],
    },
    {
      heading: "Simulateur d'orientation",
      paragraphs: [
        "Le simulateur fournit un bilan indicatif. Il ne constitue ni un devis, ni une validation de sécurité, ni un engagement de disponibilité. Aucun prix n'est calculé : le chiffrage serait établi sur devis après étude.",
      ],
    },
    {
      heading: "Services concernés",
      paragraphs: [
        "Le projet porte sur trois modes de transfert : le convoyage maritime, le transport maritime comme cargaison et le transport routier. Chaque mode est étudié au cas par cas et réalisé par des professionnels indépendants. Aucun n'est présenté comme disponible partout.",
      ],
    },
    {
      heading: "Demande d'étude",
      paragraphs: [
        "Une demande d'étude ne constitue ni une commande, ni une réservation, ni un engagement. Elle n'implique aucune disponibilité d'un professionnel ou d'un navire.",
      ],
    },
    {
      heading: "Prix et paiement",
      paragraphs: [
        "Aucun prix n'est affiché et aucun paiement n'est possible sur ce prototype.",
      ],
      missing: ["Modalités de prix, de paiement et de facturation"],
    },
    {
      heading: "Délais, météo et aléas",
      paragraphs: [
        "Aucun délai n'est promis. Les dates dépendent de la disponibilité des professionnels, de la météo et de l'état du bateau.",
      ],
    },
    {
      heading: "Assurance et responsabilité",
      paragraphs: [
        "Les conditions d'assurance et de responsabilité seraient précisées dans le contrat convenu avec le professionnel concerné. Le client est invité à vérifier son propre contrat d'assurance, notamment pour la navigation par un tiers, le transport terrestre et le levage. Voir la page Sécurité et assurances.",
        `Assureur : ${PLACEHOLDER}`,
      ],
      missing: [
        "Clauses de responsabilité",
        "Assurance responsabilité civile professionnelle de l'éditeur",
        "Conditions de force majeure",
      ],
    },
    {
      heading: "Droit applicable, réclamations et rétractation",
      paragraphs: [
        "Les règles applicables au droit de rétractation, à la médiation de la consommation et au règlement des litiges sont à définir avec un professionnel du droit avant toute activité commerciale.",
      ],
      missing: ["Droit applicable", "Médiateur de la consommation", "Modalités de réclamation"],
    },
  ],
};
