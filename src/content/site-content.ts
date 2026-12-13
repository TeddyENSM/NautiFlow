import type { Cta, PageMeta, ProcessStep, Section, SourceLink, TextItem } from "./types";

/**
 * Textes des pages NautiFlow (français).
 * Règles : NautiFlow coordonne, des prestataires indépendants réalisent les missions ;
 * aucune promesse de sécurité, de délai ou de prix ; aucune règle juridique inventée.
 */

const REQUEST_HREF = "/demande-transfert";

export const commonCtas = {
  request: { label: "Demander un transfert", href: REQUEST_HREF },
  requestStudy: { label: "Demander une étude de transfert", href: REQUEST_HREF },
  services: { label: "Découvrir nos services", href: "/services" },
  how: { label: "Voir comment ça marche", href: "/fonctionnement" },
  faq: { label: "Consulter la FAQ", href: "/faq" },
} as const satisfies Record<string, Cta>;

/* ------------------------------------------------------------------ */
/* Accueil                                                             */
/* ------------------------------------------------------------------ */

export const home = {
  meta: {
    title: "Transfert de bateau : convoyage maritime et transport sur la façade Atlantique",
    description:
      "NautiFlow organise le transfert de votre bateau de plaisance : convoyage maritime ou transport comme cargaison, de la Bretagne à La Rochelle. Prototype de projet entrepreneurial.",
  } satisfies PageMeta,
  hero: {
    title: "Votre bateau mérite le bon itinéraire.",
    subtitle:
      "NautiFlow organise le transfert maritime de votre bateau, du premier échange jusqu'à sa destination.",
    primaryCta: { label: "Organiser mon transfert", href: REQUEST_HREF },
    secondaryCta: { label: "Découvrir nos services", href: "/services" },
    visualAlt:
      "Composition maritime stylisée : carte marine, ligne de route et coque abstraite.",
  },
  solutions: {
    title: "Nos solutions",
    intro:
      "Deux façons de déplacer un bateau. Le choix dépend de son état, de ses dimensions, de la saison et de votre projet.",
    cards: [
      {
        id: "convoyage",
        title: "Convoyage maritime",
        text: "Le bateau navigue par ses propres moyens, mené par un skipper professionnel indépendant, avec un équipage si la mission l'exige.",
        situations: [
          "Bateau en état de naviguer",
          "Changement de port d'attache",
          "Achat ou vente dans un autre port",
        ],
        cta: { label: "Découvrir le convoyage", href: "/services/convoyage-maritime" },
      },
      {
        id: "transport",
        title: "Transport maritime comme cargaison",
        text: "Le bateau est chargé à bord d'un navire adapté. Chaque demande fait l'objet d'une étude spécifique : cette solution n'est pas disponible sur tous les trajets.",
        situations: [
          "Bateau qui ne navigue pas",
          "Dimensions ou masse particulières",
          "Convoyage trop complexe ou non souhaité",
        ],
        cta: { label: "Découvrir le transport embarqué", href: "/services/transport-maritime" },
      },
    ],
  },
  howItWorks: {
    title: "Comment ça marche ?",
    intro: "Cinq étapes, de la demande à l'arrivée du bateau.",
    steps: [
      { number: 1, title: "Vous renseignez votre bateau.", text: "Type, dimensions, état, ports et dates souhaitées." },
      { number: 2, title: "Nous étudions votre besoin.", text: "Analyse des caractéristiques techniques et des contraintes du trajet." },
      { number: 3, title: "Nous identifions la solution adaptée.", text: "Convoyage ou transport embarqué, selon votre situation." },
      { number: 4, title: "Nous coordonnons les professionnels.", text: "Mise en relation avec des prestataires indépendants qualifiés." },
      { number: 5, title: "Votre bateau rejoint sa destination.", text: "Suivi des étapes et réception avec état des lieux." },
    ] satisfies readonly ProcessStep[],
    cta: commonCtas.how,
  },
  audiences: {
    title: "Pour qui ?",
    cards: [
      {
        id: "particuliers",
        title: "Particuliers",
        text: "Propriétaires de voiliers, de bateaux à moteur ou de catamarans, acheteurs et vendeurs d'occasion, plaisanciers qui ne souhaitent pas déplacer eux-mêmes leur bateau.",
        bullets: [
          "Un interlocuteur unique pour organiser le transfert",
          "Une étude adaptée à votre bateau",
          "Un suivi par étapes",
        ],
        cta: { label: "Voir l'offre particuliers", href: "/particuliers" },
      },
      {
        id: "professionnels",
        title: "Professionnels",
        text: "Chantiers navals, constructeurs, concessionnaires, courtiers, ports de plaisance, loueurs et entreprises de services nautiques.",
        bullets: [
          "Centraliser vos demandes de transfert",
          "Suivre plusieurs missions à la fois",
          "Conserver un historique par bateau",
        ],
        cta: { label: "Voir l'offre professionnels", href: "/professionnels" },
      },
    ],
  },
  zone: {
    title: "Notre zone d'intervention",
    text: "Façade Atlantique : Bretagne, Loire-Atlantique, Vendée et Charente-Maritime, jusqu'à La Rochelle. Cette carte est schématique : elle ne sert pas à la navigation.",
    note: "Chaque trajet est étudié au cas par cas. Aucune disponibilité n'est assurée à l'avance.",
    mapAlt:
      "Carte schématique de la façade Atlantique, de la Bretagne à La Rochelle, avec les régions concernées.",
  },
  why: {
    title: "Pourquoi NautiFlow ?",
    items: [
      { title: "Analyse technique", text: "Le bateau est étudié avant de choisir le mode de transfert." },
      { title: "Réseau de professionnels", text: "NautiFlow vise à mettre en relation des skippers et transporteurs indépendants, sélectionnés selon le bateau et le trajet." },
      { title: "Coordination", text: "Un point d'entrée unique pour les dates, les documents et les échanges." },
      { title: "Suivi des missions", text: "Des étapes lisibles, de la demande à la réception du bateau." },
    ] satisfies readonly TextItem[],
  },
  finalCta: {
    title: "Vous avez un bateau à déplacer ? Parlons de votre projet.",
    cta: commonCtas.requestStudy,
    note: "Sans engagement : sur ce prototype, la demande est simulée.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Hub /services                                                       */
/* ------------------------------------------------------------------ */

export const services = {
  meta: {
    title: "Nos services : convoyage maritime et transport de bateaux",
    description:
      "Deux solutions pour le transfert de bateau de plaisance : convoyage maritime avec skipper professionnel ou transport maritime comme cargaison, étudiés au cas par cas.",
  } satisfies PageMeta,
  title: "Nos services",
  intro:
    "NautiFlow coordonne le transfert de votre bateau. Les missions sont réalisées par des professionnels indépendants : skippers, équipages, transporteurs.",
  cards: [
    {
      id: "convoyage",
      title: "Convoyage maritime",
      text: "Le bateau navigue par ses propres moyens avec un skipper professionnel.",
      cta: { label: "Découvrir le convoyage", href: "/services/convoyage-maritime" },
    },
    {
      id: "transport",
      title: "Transport maritime comme cargaison",
      text: "Le bateau est transporté à bord d'un navire adapté, après étude.",
      cta: { label: "Découvrir le transport embarqué", href: "/services/transport-maritime" },
    },
    {
      id: "transport-routier",
      title: "Transport routier",
      text: "Le bateau est transporté sur remorque ou porte-bateau, après étude du gabarit.",
      cta: { label: "Découvrir le transport routier", href: "/services/transport-routier" },
    },
  ],
  compare: {
    title: "Convoyage ou cargaison ? Comprendre la différence",
    intro: "Ce tableau est indicatif. L'étude de chaque demande peut conduire à une autre orientation.",
    columns: ["Critère", "Convoyage maritime", "Transport comme cargaison"],
    rows: [
      ["Le bateau", "Navigue par ses propres moyens", "Est porté par un navire ou un équipement adapté"],
      ["État du bateau", "Doit pouvoir naviguer en conditions adaptées au trajet", "Peut ne pas naviguer, sous réserve de l'étude"],
      ["Dépend surtout de", "La météo, l'état du bateau, l'équipage", "Dimensions, masse, chargement, navire disponible"],
      ["Intervenants", "Skipper, équipage si nécessaire", "Transporteur, manutention, calage"],
      ["Disponibilité", "Étudiée selon dates et conditions", "Étudiée au cas par cas, non présente sur tous les trajets"],
    ],
  },
  help: {
    title: "Vous hésitez ?",
    text: "Indiquez « Je ne sais pas » dans le formulaire : l'étude présentera une orientation possible, sans valeur de validation de sécurité.",
    cta: commonCtas.requestStudy,
  },
} as const;

/* ------------------------------------------------------------------ */
/* Convoyage maritime                                                  */
/* ------------------------------------------------------------------ */

export const convoyage = {
  meta: {
    title: "Convoyage maritime de bateaux de plaisance",
    description:
      "Convoyage bateau sur la façade Atlantique : le bateau navigue par ses propres moyens avec un skipper professionnel. Étude de navigabilité, météo, suivi. Prototype.",
  } satisfies PageMeta,
  title: "Convoyage maritime",
  lead: "Le bateau navigue par ses propres moyens, mené par un skipper professionnel indépendant.",
  cta: { label: "Demander un convoyage", href: REQUEST_HREF },
  disclaimer:
    "Aucune navigation, aucun délai ni aucun résultat ne sont promis. Chaque mission dépend de l'état du bateau, des conditions météorologiques et de la décision du skipper.",
  sections: [
    {
      id: "presentation",
      title: "Présentation",
      paragraphs: [
        "Le convoyage consiste à déplacer un bateau d'un port à un autre en le faisant naviguer. NautiFlow organise la mission : recueil des caractéristiques, évaluation préalable, recherche d'un skipper adapté et, si nécessaire, d'un équipage, planification et suivi des étapes.",
        "NautiFlow coordonne. La navigation est réalisée par des professionnels indépendants, pas par NautiFlow elle-même.",
      ],
    },
    {
      id: "quand-choisir",
      title: "Quand choisir le convoyage ?",
      bullets: [
        "Le bateau est en état de naviguer et correctement équipé.",
        "Le trajet suit une côte avec des ports d'escale possibles.",
        "Vous disposez d'une certaine souplesse sur les dates pour attendre une fenêtre météo.",
        "Le bateau est adapté, selon sa conception, aux conditions prévisibles du trajet.",
      ],
      note: "Si le bateau ne navigue pas, si son état est incertain ou si la saison est défavorable, le transport comme cargaison peut être étudié.",
    },
    {
      id: "informations",
      title: "Informations nécessaires avant une mission",
      items: [
        { title: "Le bateau", text: "Type, longueur, largeur, tirant d'eau, masse estimée, propulsion, état général." },
        { title: "Le trajet", text: "Port de départ, port d'arrivée, dates souhaitées et marge de flexibilité." },
        { title: "L'armement", text: "Équipements de sécurité et de navigation à bord, moteur, voiles, électronique." },
        { title: "Les documents", text: "Papiers du bateau et contrat d'assurance du propriétaire : à examiner avant le départ." },
      ],
    },
    {
      id: "navigabilite",
      title: "Étude de navigabilité",
      paragraphs: [
        "Avant toute proposition, le bateau et le trajet sont analysés : dimensions par rapport aux ports, tirant d'eau et marées, état général, catégorie de conception indiquée par le constructeur, saison.",
        "Cette étude est une aide à la décision. Elle ne constitue pas une validation de sécurité : l'appréciation finale appartient au skipper et au propriétaire.",
      ],
    },
    {
      id: "qualifications",
      title: "Qualifications et expérience des professionnels",
      paragraphs: [
        "NautiFlow vise à proposer des skippers dont l'expérience correspond au bateau et au trajet. Aucun diplôme unique n'est présenté comme obligatoire : les qualifications requises dépendent des fonctions à bord, du navire et du cadre juridique applicable.",
        "Ces éléments sont à vérifier selon votre situation, auprès des professionnels concernés et des administrations compétentes.",
      ],
    },
    {
      id: "preparation",
      title: "Préparation de la navigation",
      bullets: [
        "Inspection du bateau avant le départ : coque, gréement, moteur, niveaux, batteries.",
        "Vérification de l'armement de sécurité et de la navigation.",
        "Plan de route par étapes, avec des ports de repli possibles.",
        "Avitaillement : carburant, eau, vivres.",
        "Remise et vérification des documents.",
      ],
    },
    {
      id: "meteo",
      title: "Conditions météorologiques",
      paragraphs: [
        "La météo décide du départ. Un convoyage peut être décalé, interrompu ou dérouté pour des raisons de sécurité, à l'appréciation du skipper. Les dates sont donc toujours indicatives.",
      ],
    },
    {
      id: "suivi",
      title: "Suivi de la mission",
      paragraphs: [
        "La mission est suivie par étapes : demande reçue, étude du transfert, recherche d'un prestataire, mission planifiée, transfert en cours, mission terminée. Le suivi présenté sur ce site est une démonstration, sans position GPS.",
      ],
    },
    {
      id: "reception",
      title: "Réception du bateau",
      paragraphs: [
        "À l'arrivée, un état des lieux est réalisé avec le propriétaire ou son représentant, et consigné dans un procès-verbal de livraison avec les éventuelles réserves.",
      ],
    },
  ] satisfies readonly Section[],
  process: {
    title: "Déroulement d'un convoyage",
    steps: [
      { number: 1, title: "Étude", text: "Caractéristiques du bateau et faisabilité." },
      { number: 2, title: "Skipper", text: "Recherche d'un professionnel adapté." },
      { number: 3, title: "Préparation", text: "Inspection, armement, documents." },
      { number: 4, title: "Navigation", text: "Selon la météo, par étapes." },
      { number: 5, title: "Réception", text: "État des lieux et procès-verbal." },
    ] satisfies readonly ProcessStep[],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Transport maritime comme cargaison                                  */
/* ------------------------------------------------------------------ */

export const transport = {
  meta: {
    title: "Transport maritime de bateaux comme cargaison",
    description:
      "Transport de voilier ou de bateau à moteur à bord d'un navire adapté : étude des dimensions, du chargement et du calage, au cas par cas, sur la façade Atlantique. Prototype.",
  } satisfies PageMeta,
  title: "Transport maritime comme cargaison",
  lead: "Le bateau est transporté à bord d'un navire adapté, après une étude spécifique à chaque demande.",
  cta: { label: "Étudier mon transport maritime", href: REQUEST_HREF },
  disclaimer:
    "Cette solution n'est pas présentée comme disponible sur tous les trajets. Elle dépend des dimensions, de la masse, du navire et des conditions de chargement.",
  sections: [
    {
      id: "principe",
      title: "Le principe du transport embarqué",
      paragraphs: [
        "Le bateau est levé, calé puis chargé à bord d'un navire transporteur, puis déchargé à destination. NautiFlow coordonne l'étude et les intervenants. Le transport et la manutention sont réalisés par des professionnels indépendants.",
      ],
    },
    {
      id: "differences",
      title: "Différences avec le convoyage",
      bullets: [
        "Le bateau ne navigue pas lui-même : son état de navigation est moins déterminant.",
        "Les dimensions, la masse et les possibilités de manutention deviennent centrales.",
        "Les intervenants, les responsabilités et les conditions d'assurance sont différents de ceux du convoyage.",
      ],
    },
    {
      id: "quand-choisir",
      title: "Quand choisir le transport comme cargaison ?",
      bullets: [
        "Le bateau ne navigue pas ou son état de navigation est incertain.",
        "L'autonomie du bateau est insuffisante pour le trajet.",
        "Le convoyage est trop complexe pour les conditions envisagées.",
        "Vous préférez ne pas faire naviguer le bateau.",
        "Le transport embarqué est techniquement et économiquement pertinent après étude.",
      ],
    },
    {
      id: "caracteristiques",
      title: "Caractéristiques techniques à connaître",
      items: [
        { title: "Longueur et largeur", text: "Elles conditionnent l'espace nécessaire à bord et lors des manutentions." },
        { title: "Tirant d'eau et quille", text: "Ils influencent le calage et le choix du berceau." },
        { title: "Hauteur", text: "Mâts et superstructures peuvent nécessiter un démontage." },
        { title: "Type de coque", text: "Monocoque, multicoque ou coque spécifique : le support et le calage diffèrent." },
      ],
    },
    {
      id: "dimensions-masse",
      title: "Dimensions et masse",
      paragraphs: [
        "La masse réelle, à vide et en ordre de marche, est déterminante pour le levage et le choix du navire. Une estimation est demandée dans le formulaire, puis confirmée lors de l'étude.",
      ],
    },
    {
      id: "chargement",
      title: "Étude de chargement",
      paragraphs: [
        "Elle porte sur la place nécessaire, l'accès aux quais, la méthode de levage, le positionnement à bord et la fixation. Elle est réalisée avec le professionnel qui effectue le transport.",
      ],
    },
    {
      id: "manutention",
      title: "Manutention et calage",
      bullets: [
        "Préparation du bateau : démontage éventuel de mât ou d'antennes, protections.",
        "Grutage ou élingage depuis le quai ou la cale.",
        "Calage sur berceau ou ber adapté et arrimage.",
        "Déchargement et remise à l'eau ou transfert à terre à destination.",
      ],
    },
    {
      id: "navires",
      title: "Disponibilité des navires transporteurs",
      paragraphs: [
        "Les navires adaptés au transport de bateaux de plaisance ne desservent pas tous les ports ni toutes les dates. La recherche d'une solution se fait au cas par cas, sans disponibilité annoncée à l'avance.",
      ],
    },
    {
      id: "assurance",
      title: "Assurance et responsabilité",
      paragraphs: [
        "Les conditions d'assurance et de responsabilité varient selon le transporteur et le contrat. Elles sont à préciser dans chaque étude. Aucune couverture n'est active à ce stade sur ce prototype.",
        "Nous vous invitons à vérifier votre propre contrat d'assurance : transport, manutention et déplacement par un tiers.",
      ],
    },
    {
      id: "suivi",
      title: "Suivi",
      paragraphs: [
        "Le transport est suivi par étapes, du chargement à la réception, avec un état des lieux au départ et à l'arrivée. Le suivi présenté sur ce site est une démonstration.",
      ],
    },
  ] satisfies readonly Section[],
  studyNote:
    "Chaque demande nécessite une étude spécifique. Une demande n'implique ni accord ni disponibilité.",
} as const;

/* ------------------------------------------------------------------ */
/* Transport routier                                                   */
/* ------------------------------------------------------------------ */

export const transportRoutier = {
  meta: {
    title: "Transport routier de bateaux de plaisance",
    description:
      "Transport routier d'un bateau sur remorque ou porte-bateau : gabarit, transport exceptionnel, mât, ber, grutage et accès aux sites, étudiés au cas par cas. Prototype.",
  } satisfies PageMeta,
  title: "Transport routier",
  lead: "Le bateau est transporté sur remorque ou porte-bateau, après une étude de son gabarit, de son support et des accès.",
  cta: { label: "Étudier mon transport routier", href: REQUEST_HREF },
  disclaimer:
    "Cette solution est étudiée au cas par cas. Elle dépend des dimensions, de la masse, du mât, des accès et du trajet. Elle n'est pas présentée comme disponible partout.",
  sections: [
    {
      id: "principe",
      title: "Le principe du transport routier",
      paragraphs: [
        "Le bateau est levé, calé sur un ber ou une remorque, puis transporté par la route jusqu'à sa destination. NautiFlow coordonne l'étude et les intervenants. Le transport, le grutage et la mise à l'eau sont réalisés par des professionnels indépendants.",
      ],
    },
    {
      id: "quand-choisir",
      title: "Quand l'envisager ?",
      bullets: [
        "Le bateau ne navigue pas ou son état de navigation est incertain.",
        "Le trajet est surtout terrestre, ou le bateau change de plan d'eau.",
        "Le bateau est stocké à terre, en chantier ou sur remorque.",
        "Les dimensions restent compatibles avec un gabarit routier, ou le transport exceptionnel est envisageable.",
      ],
    },
    {
      id: "gabarit",
      title: "Gabarit et masse",
      paragraphs: [
        "La largeur, la longueur, la hauteur sur son support et la masse décident du type de transport. Une estimation est demandée dans le formulaire, puis confirmée lors de l'étude.",
      ],
      items: [
        { title: "Largeur", text: "Un chargement de plus de 2,55 m de large relève du transport exceptionnel." },
        { title: "Longueur", text: "Un ensemble routier de plus de 16,5 m relève du transport exceptionnel." },
        { title: "Masse", text: "Un ensemble de plus de 44 tonnes relève du transport exceptionnel." },
        { title: "Hauteur", text: "Elle dépend du bateau et de son support : à vérifier avec le transporteur, selon les passages du trajet." },
      ],
      note: "Seuils indiqués par service-public.fr (page vérifiée le 23 mai 2024, consultée le 13 décembre 2026) : lien dans « Sources officielles » en bas de page.",
      source: { label: "service-public.fr : Transport exceptionnel", href: "https://entreprendre.service-public.gouv.fr/vosdroits/F23661", checkedOn: "2026-12-13" },
    },
    {
      id: "transport-exceptionnel",
      title: "Transport exceptionnel",
      paragraphs: [
        "Au-delà des seuils ci-dessus, le transport est dit exceptionnel. Trois catégories existent selon la longueur, la largeur et la masse. La première relève d'une déclaration, les deux autres d'une autorisation. Selon les caractéristiques du convoi, un véhicule d'escorte ou de guidage peut accompagner le transport.",
        "Le transporteur est le professionnel compétent pour ces démarches. Les règles de détail sont à vérifier avec lui.",
      ],
      note: "Source : service-public.fr, « Transport exceptionnel » (lien dans « Sources officielles » en bas de page).",
      source: { label: "service-public.fr : Transport exceptionnel", href: "https://entreprendre.service-public.gouv.fr/vosdroits/F23661", checkedOn: "2026-12-13" },
    },
    {
      id: "remorque-permis",
      title: "Remorque et permis",
      paragraphs: [
        "Pour un particulier qui tracte son propre bateau : le permis B suffit avec une remorque de 750 kg de PTAC au plus, ou si la somme des PTAC de la voiture et de la remorque ne dépasse pas 3 500 kg. Entre 3 500 et 4 250 kg, la mention B96 est nécessaire. Au-delà, d'autres permis sont à vérifier.",
        "Un transport professionnel de marchandises relève d'exigences supplémentaires, à vérifier avec le transporteur.",
      ],
      note: "Source : service-public.fr, page vérifiée le 9 mars 2026, consultée le 13 décembre 2026 : lien dans « Sources officielles » en bas de page.",
      source: { label: "service-public.fr : Remorque et permis B", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2827", checkedOn: "2026-12-13" },
    },
    {
      id: "mat-ber",
      title: "Mât, ber et calage",
      bullets: [
        "Mât : un voilier peut devoir être démâté, ou son mât transporté à côté.",
        "Ber ou berceau : le support doit correspondre à la coque, la quille et la masse.",
        "Calage et arrimage : réalisés par le professionnel qui transporte.",
      ],
    },
    {
      id: "grutage-mise-eau",
      title: "Grutage et mise à l'eau",
      paragraphs: [
        "Sortir ou remettre le bateau à l'eau demande un engin de levage, une cale ou un quai équipé. Ces moyens ne sont pas présents partout : ils sont étudiés pour chaque site.",
      ],
    },
    {
      id: "acces-sites",
      title: "Accès aux sites",
      paragraphs: [
        "L'accès du camion aux chantiers, ports et cales, les horaires, les rayons de virage et les autorisations du site sont à confirmer avant le départ.",
      ],
    },
    {
      id: "assurance",
      title: "Assurance et responsabilité",
      paragraphs: [
        "Les conditions varient selon le transporteur et le contrat. Beaucoup de contrats de plaisance prévoient des conditions ou des exclusions pour le transport terrestre, le levage et la mise à l'eau : à vérifier dans votre contrat et auprès de votre assureur.",
        "Aucune couverture n'est active à ce stade sur ce prototype.",
      ],
    },
    {
      id: "suivi",
      title: "Suivi",
      paragraphs: [
        "Le transport est suivi par étapes, du chargement à la réception, avec un état des lieux au départ et à l'arrivée. Le suivi présenté sur ce site est une démonstration.",
      ],
    },
  ] satisfies readonly Section[],
  studyNote:
    "Chaque demande nécessite une étude spécifique. Une demande n'implique ni accord ni disponibilité.",
  legalNotice:
    "Information générale, à faire valider par un professionnel du droit. Aucune règle n'est ici un conseil juridique ; les points non vérifiés sont à vérifier selon votre situation et auprès des professionnels concernés.",
  legalMention:
    "Information générale, à faire valider par un professionnel du droit. Aucune règle n'est ici un conseil juridique ; les points non vérifiés sont à vérifier selon votre situation et auprès des professionnels concernés.",
  sources: [
    { label: "service-public.fr : Transport exceptionnel", href: "https://entreprendre.service-public.gouv.fr/vosdroits/F23661", checkedOn: "2026-12-13" },
    { label: "service-public.fr : Remorque et permis B", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2827", checkedOn: "2026-12-13" },
    { label: "service-public.fr : Dimensions d'une voiture avec remorque", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F21754", checkedOn: "2026-12-13" },
  ] satisfies readonly SourceLink[],
} as const;

/* ------------------------------------------------------------------ */
/* Sécurité et assurances                                              */
/* ------------------------------------------------------------------ */

export const securiteAssurances = {
  meta: {
    title: "Sécurité et assurances",
    description:
      "Ce que NautiFlow prévoit de contrôler, ce qui ne dépend pas de la plateforme et le cadre réglementaire résumé avec ses sources. Prototype de projet entrepreneurial.",
  } satisfies PageMeta,
  title: "Sécurité et assurances",
  lead: "NautiFlow coordonne le transfert de votre bateau. Les missions sont réalisées par des prestataires indépendants. Cette page présente ce que la plateforme prévoirait de vérifier, et ce qui ne dépend pas d'elle.",
  disclaimer:
    "Prototype de projet entrepreneurial : aucune couverture d'assurance n'est active et aucun contrôle n'est réellement réalisé. Les contrôles ci-dessous décrivent le fonctionnement visé du projet. Information générale, pas un conseil juridique.",
  controls: {
    title: "Ce que la plateforme prévoirait de contrôler",
    intro: "Dans le projet visé, ces vérifications seraient demandées avant la mise en relation et à chaque étape.",
    items: [
      { title: "Attestations d'assurance des prestataires", text: "Le prestataire serait invité à fournir son attestation avant d'être proposé. NautiFlow ne la remplacerait pas." },
      { title: "Qualifications des prestataires", text: "Les titres et l'expérience annoncés seraient demandés et consultés. Aucun diplôme unique ne serait présenté comme obligatoire : l'adéquation se juge selon le bateau et le trajet." },
      { title: "Assurance du client", text: "Le client serait invité à vérifier la couverture de son propre contrat pendant le transfert (navigation par un tiers, transport, levage) et à fournir son attestation." },
      { title: "État des lieux photo", text: "Des photos datées seraient demandées au départ et à l'arrivée, pour comparer l'état du bateau." },
      { title: "Procès-verbal de livraison", text: "À l'arrivée, un procès-verbal serait établi entre le prestataire et le client, avec leurs réserves éventuelles." },
      { title: "Traçabilité", text: "Les étapes de la mission seraient conservées dans un suivi, pour retrouver ce qui a été demandé, validé et réalisé." },
    ],
    note: "Ces contrôles réduiraient les omissions. Ils ne remplacent ni l'assurance, ni le contrat avec le prestataire, ni l'avis d'un professionnel.",
  },
  outOfScope: {
    title: "Ce qui ne dépend pas de NautiFlow",
    intro: "NautiFlow met en relation et coordonne. Elle ne réalise pas elle-même les missions.",
    items: [
      { title: "La météo et la mer", text: "Les conditions peuvent imposer de décaler, d'interrompre ou de dérouter un convoyage." },
      { title: "La navigation et la conduite", text: "Les décisions à bord ou sur la route appartiennent au skipper ou au transporteur." },
      { title: "L'état réel du bateau", text: "Il est déclaré par son propriétaire et ne peut être vérifié à distance." },
      { title: "Les contrats d'assurance", text: "Chaque contrat a ses conditions et exclusions. L'assureur est l'interlocuteur pour les connaître." },
      { title: "Les décisions des administrations", text: "Autorisations de transport exceptionnel, enregistrement du bateau, démarches douanières." },
      { title: "L'exécution par les prestataires", text: "Leur responsabilité est celle du contrat conclu avec eux." },
    ],
  },
  framework: {
    title: "Cadre réglementaire résumé",
    intro: "Seuls les points vérifiés sur des sources officielles figurent ici, avec leur lien et la date de consultation. Tout le reste est à vérifier selon votre situation et auprès des professionnels concernés.",
    items: [
      {
        title: "Transport exceptionnel",
        text: "Un chargement de plus de 16,5 m, plus de 2,55 m de large ou plus de 44 t est un convoi exceptionnel, soumis à déclaration ou autorisation selon sa catégorie.",
        source: { label: "service-public.fr : Transport exceptionnel", href: "https://entreprendre.service-public.gouv.fr/vosdroits/F23661", checkedOn: "2026-12-13" },
      },
      {
        title: "Remorque et permis",
        text: "Le permis B suffit pour une remorque de 750 kg de PTAC au plus, ou si la somme des PTAC ne dépasse pas 3 500 kg. La mention B96 couvre de 3 500 à 4 250 kg.",
        source: { label: "service-public.fr : Permis B et remorque", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2827", checkedOn: "2026-12-13" },
      },
      {
        title: "Enregistrement et vente d'un bateau",
        text: "L'immatriculation et la francisation forment une procédure d'enregistrement. Après une vente, la mutation se déclare dans un délai d'un mois.",
        source: { label: "mer.gouv.fr : Acheter, vendre, enregistrer un navire", href: "https://www.mer.gouv.fr/acheter-vendre-enregistrer-des-navires-de-plaisance-pour-naviguer-en-mer", checkedOn: "2026-12-13" },
      },
      {
        title: "Plaisance professionnelle",
        text: "Sur un navire de plaisance exploité à titre professionnel, l'équipage a le statut de marin professionnel. Le régime diffère au-delà de 24 m de coque.",
        source: { label: "mer.gouv.fr : Navires de plaisance professionnelle", href: "https://www.mer.gouv.fr/la-reglementation-des-navires-de-plaisance-professionnelle-en-mer", checkedOn: "2026-12-13" },
      },
      {
        title: "Données personnelles",
        text: "Un site qui collecte des données doit informer les personnes, leur permettre d'exercer leurs droits et obtenir leur consentement pour certains traceurs.",
        source: { label: "CNIL : RGPD en pratique, communiquer en ligne", href: "https://www.cnil.fr/fr/rgpd-en-pratique-communiquer-en-ligne", checkedOn: "2026-12-13" },
      },
    ],
    note: "Ce résumé n'est pas un conseil juridique. Les textes évoluent : à faire valider par un professionnel du droit.",
  },
  toConfirm: {
    title: "À vérifier par vous et les professionnels",
    bullets: [
      "Les qualifications adaptées au convoyage de votre bateau.",
      "La couverture de votre contrat pendant la navigation par un tiers, le transport et le levage.",
      "La responsabilité et l'assurance du transporteur ou du skipper choisi.",
      "La situation fiscale et douanière d'un bateau venant de l'étranger.",
      "Les règles de transport et de hauteur pour votre trajet.",
    ],
  },
  legalNotice:
    "Information générale, à faire valider par un professionnel du droit. Aucune règle n'est ici un conseil juridique ; les points non vérifiés sont à vérifier selon votre situation et auprès des professionnels concernés.",
  legalMention:
    "Information générale, à faire valider par un professionnel du droit. Aucune règle n'est ici un conseil juridique ; les points non vérifiés sont à vérifier selon votre situation et auprès des professionnels concernés.",
  cta: { label: "Demander une étude de transfert", href: REQUEST_HREF },
} as const;

/* ------------------------------------------------------------------ */
/* Particuliers                                                        */
/* ------------------------------------------------------------------ */

export const particuliers = {
  meta: {
    title: "Transfert de bateau pour les particuliers",
    description:
      "Achat dans un autre port, vente, hivernage, changement de port d'attache : NautiFlow organise le transfert de votre bateau avec des professionnels indépendants. Prototype.",
  } satisfies PageMeta,
  title: "Particuliers",
  lead: "Vous déplacez un bateau de plaisance et vous préférez confier l'organisation à un interlocuteur unique.",
  cta: { label: "Organiser le transfert de mon bateau", href: REQUEST_HREF },
  situations: {
    title: "Situations courantes",
    items: [
      { title: "Achat dans un autre port", text: "Faire rejoindre le bateau acheté à son nouveau port." },
      { title: "Vente", text: "Livrer le bateau vendu à son acquéreur." },
      { title: "Changement de port d'attache", text: "Déménagement, changement de zone de navigation." },
      { title: "Avant ou après hivernage", text: "Rejoindre ou quitter un lieu d'hivernage." },
      { title: "Transfert vers un chantier", text: "Entretien, réparation ou refit dans un chantier éloigné." },
      { title: "Manque de temps ou de disponibilité", text: "Confier le déplacement à des professionnels." },
      { title: "Bateau nécessitant un transport particulier", text: "Dimensions ou état justifiant un transport embarqué." },
    ] satisfies readonly TextItem[],
  },
  process: {
    title: "Comment se déroule votre demande",
    steps: [
      { number: 1, title: "Vous décrivez votre bateau et votre trajet", text: "Via le formulaire, en quelques minutes." },
      { number: 2, title: "NautiFlow étudie", text: "Analyse technique et orientation possible : convoyage ou transport." },
      { number: 3, title: "Des professionnels indépendants sont consultés", text: "Selon le bateau, le trajet et les dates." },
      { number: 4, title: "Vous validez les modalités", text: "Les conditions de la mission sont définies avec le professionnel." },
      { number: 5, title: "Suivi et réception", text: "Étapes de la mission et état des lieux à l'arrivée." },
    ] satisfies readonly ProcessStep[],
  },
  informations: {
    title: "Informations à fournir",
    bullets: [
      "Type de bateau, longueur, largeur, tirant d'eau, masse estimée.",
      "Propulsion, état général, bateau navigable ou non.",
      "Ports de départ et d'arrivée, dates souhaitées et flexibilité.",
      "Particularités : mât long, quille relevable, équipements fragiles…",
    ],
  },
  documents: {
    title: "Documents à examiner",
    intro:
      "Avant toute mission, il est utile de réunir et de vérifier certains documents. Cette liste est indicative et ne remplace pas l'avis d'un professionnel.",
    bullets: [
      "Papiers du bateau et justificatif de propriété.",
      "Contrat d'assurance du propriétaire : vérifier ce qu'il prévoit lorsque le bateau est déplacé par un tiers ou transporté.",
      "Accord écrit avec le professionnel qui réalise la mission.",
      "État des lieux au départ et à l'arrivée.",
    ],
    note: "Les exigences applicables dépendent de votre situation : à vérifier auprès des professionnels concernés et des administrations compétentes.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Professionnels                                                      */
/* ------------------------------------------------------------------ */

export const professionnels = {
  meta: {
    title: "Transfert de bateaux pour les professionnels du nautisme",
    description:
      "Chantiers navals, constructeurs, concessionnaires, courtiers, ports et loueurs : centraliser et suivre les transferts de bateaux avec NautiFlow. Prototype de démonstration.",
  } satisfies PageMeta,
  title: "Professionnels",
  lead: "Chantiers navals, constructeurs, concessionnaires, courtiers, ports de plaisance, loueurs : une approche pensée pour gérer plusieurs transferts.",
  cta: { label: "Étudier un partenariat professionnel", href: "/contact" },
  segments: {
    title: "Pour quels professionnels ?",
    items: [
      { title: "Chantiers navals", text: "Livraison et reprise de bateaux avant et après travaux." },
      { title: "Constructeurs", text: "Transfert de bateaux neufs vers un port de livraison." },
      { title: "Concessionnaires", text: "Mise à disposition de bateaux vendus ou reçus en reprise." },
      { title: "Courtiers maritimes", text: "Transfert de bateaux d'occasion après vente." },
      { title: "Ports de plaisance", text: "Déplacement de bateaux ventouses ou à déménager." },
      { title: "Loueurs", text: "Repositionnement de flotte entre ports." },
    ] satisfies readonly TextItem[],
  },
  benefits: {
    title: "Ce que NautiFlow cherche à apporter",
    intro:
      "Ces fonctions décrivent l'objectif du projet. Dans ce prototype, elles sont présentées en démonstration.",
    items: [
      { title: "Centralisation des demandes", text: "Un point d'entrée unique pour tous vos transferts." },
      { title: "Gestion de plusieurs transferts", text: "Une vue d'ensemble des missions en cours." },
      { title: "Moins de temps de coordination", text: "Moins d'appels et de relances à gérer." },
      { title: "Réseau de prestataires", text: "Mise en relation avec des professionnels indépendants, selon le bateau et le trajet." },
      { title: "Historique des missions", text: "Une trace des transferts passés, par bateau." },
      { title: "Dossier numérique de transfert", text: "Documents, état des lieux et étapes réunis dans un même dossier." },
      { title: "Interlocuteur dédié", text: "Un contact identifié pour votre activité." },
    ] satisfies readonly TextItem[],
  },
  futureSpace: {
    title: "Un futur espace professionnel",
    text: "NautiFlow imagine un espace dédié aux professionnels : tableau de demandes, fiches bateau, historique. Une démonstration avec des données fictives est accessible, sans connexion.",
    cta: { label: "Voir la démonstration", href: "/espace-professionnel-demo" },
    note: "Aucun contrat, aucun partenaire ni aucun client n'existe à ce jour.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Fonctionnement                                                      */
/* ------------------------------------------------------------------ */

export const fonctionnement = {
  meta: {
    title: "Comment ça marche ? Les 8 étapes d'un transfert de bateau",
    description:
      "De la demande à la réception : analyse du bateau, choix entre convoyage et transport, recherche de professionnels, validation, réalisation et suivi. NautiFlow coordonne.",
  } satisfies PageMeta,
  title: "Comment ça marche ?",
  lead: "NautiFlow coordonne chaque transfert. Les missions sont confiées à des prestataires indépendants.",
  steps: [
    { number: 1, title: "Demande du client", text: "Vous décrivez votre bateau, votre trajet et vos dates." },
    { number: 2, title: "Analyse des caractéristiques du bateau", text: "Dimensions, masse, état, propulsion, contraintes du trajet." },
    { number: 3, title: "Choix entre convoyage et transport embarqué", text: "Une orientation est proposée. La décision vous appartient." },
    { number: 4, title: "Recherche de professionnels disponibles", text: "Skippers, équipages ou transporteurs indépendants." },
    { number: 5, title: "Réception et comparaison des propositions", text: "Vous examinez les propositions des professionnels." },
    { number: 6, title: "Validation des modalités contractuelles", text: "Les conditions sont convenues avec le professionnel retenu." },
    { number: 7, title: "Réalisation de la mission par le professionnel concerné", text: "Le prestataire indépendant réalise la mission. NautiFlow ne navigue pas elle-même." },
    { number: 8, title: "Suivi et réception", text: "Suivi des étapes, état des lieux et procès-verbal de livraison." },
  ] satisfies readonly ProcessStep[],
  roles: {
    title: "Qui fait quoi ?",
    items: [
      { title: "NautiFlow", text: "Étudie, coordonne, centralise les échanges et le suivi." },
      { title: "Les professionnels indépendants", text: "Réalisent la navigation, le transport et la manutention, sous leur responsabilité." },
      { title: "Vous", text: "Décidez, validez les modalités et réceptionnez le bateau." },
    ] satisfies readonly TextItem[],
  },
  cta: commonCtas.requestStudy,
  prototypeNote:
    "Sur ce prototype, les étapes 4 à 7 sont simulées : aucun professionnel n'est contacté.",
} as const;

/* ------------------------------------------------------------------ */
/* Demande de transfert, suivi, espace pro, contact                    */
/* ------------------------------------------------------------------ */

export const demandeTransfert = {
  meta: {
    title: "Demander un transfert de bateau (simulation)",
    description:
      "Formulaire de demande de transfert : profil, bateau, trajet, solution et récapitulatif. Simulation : aucune donnée n'est envoyée.",
  } satisfies PageMeta,
  title: "Demande de transfert",
  intro:
    "Renseignez votre bateau et votre trajet en cinq étapes. Cette demande est simulée.",
  steps: [
    { id: "profil", title: "Votre profil" },
    { id: "bateau", title: "Votre bateau" },
    { id: "transfert", title: "Le transfert" },
    { id: "solution", title: "La solution" },
    { id: "recapitulatif", title: "Récapitulatif" },
  ],
  submitLabel: "Envoyer ma demande d'étude",
  confirmation: {
    title: "Demande simulée enregistrée",
    text: "Voici votre référence de démonstration. Aucune donnée n'a été envoyée et aucun professionnel n'a été contacté.",
    trackCta: { label: "Voir le suivi de démonstration", href: "/suivi" },
    homeCta: { label: "Retour à l'accueil", href: "/" },
  },
  clearLabel: "Effacer les données de démonstration",
  clearDone: "Les données de démonstration enregistrées sur cet appareil ont été effacées.",
} as const;

export const suivi = {
  meta: {
    title: "Suivi de démonstration d'un transfert de bateau",
    description:
      "Suivez les étapes d'une mission fictive : demande reçue, étude, recherche d'un prestataire, mission planifiée, transfert en cours, mission terminée. Données fictives.",
  } satisfies PageMeta,
  title: "Suivi de démonstration",
  intro:
    "Saisissez une référence pour voir une frise d'avancement. Les données sont fictives et aucune position GPS n'est affichée.",
  inputLabel: "Référence de mission",
  inputHelp: "Exemple : NF-DEMO-EXEMPLE",
  submitLabel: "Afficher le suivi",
  notFound:
    "Aucune mission de démonstration ne correspond à cette référence. Essayez l'exemple fictif ou créez une demande simulée.",
  exampleLabel: "Utiliser l'exemple fictif",
  exampleBadge: "Exemple fictif",
} as const;

export const espaceProDemo = {
  meta: {
    title: "Espace professionnel de démonstration",
    description:
      "Tableau de bord fictif pour un chantier ou un concessionnaire : demandes, transferts en préparation, missions en cours et terminées. Démonstration, sans connexion.",
  } satisfies PageMeta,
  title: "Espace professionnel de démonstration",
  intro:
    "Aperçu d'un futur espace de gestion des transferts pour un chantier ou un concessionnaire. Toutes les données sont fictives.",
  noAuth: "Aucune connexion n'est nécessaire : il s'agit d'une maquette.",
  statLabels: {
    total: "Demandes simulées",
    preparing: "Transferts en préparation",
    inProgress: "Missions en cours",
    completed: "Missions terminées",
  },
  tableTitle: "Demandes",
  historyTitle: "Historique",
  boatCardTitle: "Fiche bateau",
  routesTitle: "Départs et destinations",
} as const;

export const contact = {
  meta: {
    title: "Contact NautiFlow",
    description:
      "Contactez NautiFlow pour une question sur le transfert de votre bateau ou un projet professionnel. Formulaire de contact simulé, périmètre Bretagne à La Rochelle.",
  } satisfies PageMeta,
  title: "Contact",
  intro:
    "NautiFlow est un projet entrepreneurial en phase de prototype. Ce formulaire est simulé : il n'envoie aucun message.",
  requestTypes: [
    { value: "question", label: "Question sur un transfert" },
    { value: "particulier", label: "Projet de particulier" },
    { value: "professionnel", label: "Partenariat professionnel" },
    { value: "autre", label: "Autre demande" },
  ] as const,
  perimeter:
    "Périmètre géographique : Bretagne, Loire-Atlantique, Vendée et Charente-Maritime, jusqu'à La Rochelle.",
  coordinatesTitle: "Coordonnées provisoires",
  submitLabel: "Envoyer le message (simulation)",
  doneText: "Message simulé : rien n'a été envoyé.",
} as const;

export const siteContent = {
  home,
  services,
  convoyage,
  transport,
  transportRoutier,
  securiteAssurances,
  particuliers,
  professionnels,
  fonctionnement,
  demandeTransfert,
  suivi,
  espaceProDemo,
  contact,
} as const;

export type SiteContent = typeof siteContent;

/** Alias annoncé à archi. */
export const pages = siteContent;
