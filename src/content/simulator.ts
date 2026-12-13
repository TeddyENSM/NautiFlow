import type {
  Access,
  Complexity,
  Fit,
  Influence,
  Lead,
  SimMode,
} from "@/lib/simulator/types";
import type { PageMeta, SelectOption } from "./types";

/**
 * Textes du simulateur d'orientation NautiFlow (modèle : docs/simulator-model.md).
 * Aucun montant, aucune promesse. Le moteur choisit des ids ; les phrases sont ici.
 */

/* ------------------------------------------------------------------ */
/* Seuils : [S] sourcé, [H] hypothèse métier prudente                  */
/* ------------------------------------------------------------------ */

export const simulatorThresholds = {
  /** [S] https://entreprendre.service-public.gouv.fr/vosdroits/F23661 (vérifié le 23 mai 2024). */
  convoy: { lengthM: 16.5, beamM: 2.55, massT: 44 },
  /** [S] mêmes sources : bornes de catégories pour la largeur. */
  convoyCategoryBeamM: { cat1Max: 3, cat2Max: 4 },
  /** [S] https://www.mer.gouv.fr/la-reglementation-des-navires-de-plaisance-professionnelle-en-mer */
  professionalLengthM: 24,
  /** [H] */
  hypotheses: {
    distanceLocalMaxNm: 30,
    distanceRegionalMaxNm: 150,
    smallBoatLengthM: 6,
    smallBoatMassT: 3,
    roadLengthStudyM: 12,
    roadLengthPoorM: 18,
    roadLengthConvoyM: 15,
    roadMassStudyT: 15,
    roadMassPoorT: 40,
    roadMassConvoyT: 25,
    roadUnsuitable: { beamM: 6, lengthM: 30, massT: 72 },
    cargoHeavyT: 40,
    cargoTooHeavyT: 80,
    dimensionsMediumLengthM: 10,
    dimensionsMediumMassT: 8,
    dimensionsStrongLengthM: 15,
    dimensionsStrongMassT: 25,
    liftingStrongMassT: 10,
    massCheckT: 8,
    complexityMedium: 3,
    complexityHigh: 6,
    batchMaxBoats: 20,
    batchMaxSites: 10,
  },
} as const;

/* ------------------------------------------------------------------ */
/* Ids                                                                 */
/* ------------------------------------------------------------------ */

export type ReasonId =
  | "md.ok" | "md.notSeaworthy" | "md.seaworthyUncertain" | "md.noMastSail" | "md.mastUnknown"
  | "md.onLand" | "md.accessUnknown" | "md.smallLong" | "md.over24" | "md.longDistance"
  | "md.winter" | "md.urgent" | "md.unknownType"
  | "cg.caseByCase" | "cg.notSeaworthyOk" | "cg.local" | "cg.tiny" | "cg.over24" | "cg.heavy"
  | "cg.tooHeavy" | "cg.noQuay" | "cg.accessUnknown" | "cg.urgent"
  | "rd.ok" | "rd.dataMissing" | "rd.beamConvoy" | "rd.cat3" | "rd.lengthLong" | "rd.heavy"
  | "rd.tooBig" | "rd.mast" | "rd.lift" | "rd.accessUnknown" | "rd.longDistance";

export type FactorId =
  | "distance" | "dimensions" | "exceptionalConvoy" | "season" | "lifting" | "mast"
  | "crewReturn" | "urgency" | "access" | "condition" | "insurance";

export type ComplexityReasonId =
  | "cx.convoy" | "cx.convoyToVerify" | "cx.mast" | "cx.lifting" | "cx.condition" | "cx.long"
  | "cx.urgent" | "cx.insurance" | "cx.big" | "cx.missing";

export type DocumentId =
  | "doc.registration" | "doc.insurance" | "doc.technical" | "doc.photos" | "doc.saleDeed"
  | "doc.siteAccess" | "doc.mandate" | "doc.foreign" | "doc.convoyFile";

export type CheckId =
  | "chk.insuranceThirdParty" | "chk.insuranceTransport" | "chk.registration" | "chk.mutation"
  | "chk.foreignTaxCustoms" | "chk.height" | "chk.convoyRules" | "chk.crewTitles"
  | "chk.weatherWindow" | "chk.massReal" | "chk.siteAccess";

export type NextStepId =
  | "ns.gatherDocs" | "ns.confirmDims" | "ns.checkInsurance" | "ns.flexibleDates" | "ns.siteVisit"
  | "ns.exceptionalStudy" | "ns.request";

export type BatchPointId =
  | "batch.grouping" | "batch.multiSite" | "batch.convoys" | "batch.regular" | "batch.unknowns";

/* ------------------------------------------------------------------ */
/* Catalogue de textes par id                                          */
/* ------------------------------------------------------------------ */

export const reasonTexts: Record<ReasonId, string> = {
  "md.ok": "Le bateau navigue, il est à flot et le trajet n'a pas de contrainte identifiée à ce stade.",
  "md.notSeaworthy": "Un bateau qui ne navigue pas ne se convoie pas par ses propres moyens.",
  "md.seaworthyUncertain": "L'état de navigation est incertain : un convoyage suppose un bateau fiable, à vérifier avant tout.",
  "md.noMastSail": "Un voilier sans mât navigue très difficilement : le convoyage serait peu adapté.",
  "md.mastUnknown": "L'état du gréement n'est pas précisé : il influence la navigation.",
  "md.onLand": "Le bateau est à terre ou sur cale à une extrémité : une mise à l'eau ou une sortie d'eau est à organiser.",
  "md.accessUnknown": "Un accès (port, cale, chantier) n'est pas précisé.",
  "md.smallLong": "Un petit bateau sur un trajet qui n'est pas local se prête moins au convoyage.",
  "md.over24": "Au-delà de 24 m de coque, la réglementation de la plaisance professionnelle diffère : le dossier est à étudier.",
  "md.longDistance": "Sur un long trajet, plusieurs étapes et escales sont à prévoir.",
  "md.winter": "En basse saison, les fenêtres météo sont plus réduites : les dates restent indicatives.",
  "md.urgent": "Une date non négociable limite la marge face à la météo.",
  "md.unknownType": "Le type de bateau est atypique : son comportement en mer est à étudier.",
  "cg.caseByCase": "Le transport embarqué est étudié au cas par cas : la disponibilité d'un navire n'est jamais acquise.",
  "cg.notSeaworthyOk": "L'état de navigation est moins déterminant, puisque le bateau est chargé à bord.",
  "cg.local": "Sur un trajet local, le transport sur un navire se justifie rarement.",
  "cg.tiny": "Pour un petit bateau léger, le transport routier est souvent plus naturel.",
  "cg.over24": "Un bateau de plus de 24 m demande un navire et une manutention spécifiques.",
  "cg.heavy": "La masse importante limite les navires et les moyens de levage possibles.",
  "cg.tooHeavy": "La masse annoncée dépasse ce que le simulateur peut raisonnablement orienter : étude spécifique nécessaire.",
  "cg.noQuay": "Un bateau à terre sans accès à un quai équipé complique le chargement.",
  "cg.accessUnknown": "Les accès de départ ou d'arrivée ne sont pas précisés : ils conditionnent le chargement.",
  "cg.urgent": "Les navires adaptés ne desservent pas tous les trajets ni toutes les dates : une date urgente est difficile à tenir.",
  "rd.ok": "Les dimensions annoncées restent dans les limites habituelles d'un transport routier standard.",
  "rd.dataMissing": "La largeur n'est pas connue : elle décide du type de transport routier.",
  "rd.beamConvoy": "La largeur dépasse 2,55 m : un transport exceptionnel (déclaration ou autorisation) est probable.",
  "rd.cat3": "Au-delà de 4 m de large, le convoi relève de la 3e catégorie : démarches et accompagnement plus lourds.",
  "rd.lengthLong": "La longueur du chargement approche ou dépasse les limites d'un ensemble routier courant.",
  "rd.heavy": "La masse du bateau rend le porteur, le levage et le trajet plus exigeants.",
  "rd.tooBig": "Les dimensions annoncées dépassent ce que le simulateur peut orienter : étude spécifique nécessaire.",
  "rd.mast": "Le mât en place ajoute de la hauteur : démâtage ou étude du trajet à prévoir.",
  "rd.lift": "Un grutage ou une mise à l'eau est à organiser à l'une des extrémités.",
  "rd.accessUnknown": "L'accès de départ ou d'arrivée n'est pas précisé : les engins de levage et le porteur en dépendent.",
  "rd.longDistance": "Sur un long trajet, la durée de route et les contraintes de circulation s'ajoutent.",
};

export const factorTexts: Record<FactorId, { label: string; why: string }> = {
  distance: { label: "Distance", why: "Plus le trajet est long, plus il mobilise de temps, de moyens et d'étapes." },
  dimensions: { label: "Dimensions et masse", why: "Longueur, largeur et masse conditionnent le matériel, le levage et les intervenants." },
  exceptionalConvoy: { label: "Transport exceptionnel", why: "Au-delà de certaines dimensions, des démarches, des horaires et un accompagnement spécifiques peuvent s'ajouter." },
  season: { label: "Saison", why: "La demande des prestataires et la météo varient selon la période." },
  lifting: { label: "Grutage et mise à l'eau", why: "Sortir ou remettre le bateau à l'eau demande un engin de levage et des intervenants." },
  mast: { label: "Mâtage et démâtage", why: "Un mât en place peut obliger à le démonter, puis à le remonter à l'arrivée." },
  crewReturn: { label: "Retour du convoyeur", why: "Le skipper et son équipage doivent rentrer à leur point de départ." },
  urgency: { label: "Urgence", why: "Une échéance courte réduit le choix de prestataires et de créneaux." },
  access: { label: "Accès aux sites", why: "Un accès difficile ou inconnu peut imposer des moyens supplémentaires." },
  condition: { label: "État du bateau", why: "Un bateau qui ne navigue pas, ou dont l'état est incertain, demande une préparation ou une remise en état." },
  insurance: { label: "Assurance", why: "Une couverture temporaire ou une vérification de contrat peut être nécessaire pendant le transfert." },
};

export const influenceLabels: Record<Influence, string> = {
  low: "Influence faible",
  medium: "Influence moyenne",
  strong: "Influence forte",
};

export const complexityReasonTexts: Record<ComplexityReasonId, string> = {
  "cx.convoy": "Un transport exceptionnel est probable.",
  "cx.convoyToVerify": "Un transport exceptionnel est à vérifier.",
  "cx.mast": "Le mât en place doit être géré.",
  "cx.lifting": "Un levage ou une mise à l'eau est à organiser.",
  "cx.condition": "L'état de navigation du bateau est négatif ou incertain.",
  "cx.long": "Le trajet est long.",
  "cx.urgent": "L'échéance est courte.",
  "cx.insurance": "L'assurance du bateau est à clarifier.",
  "cx.big": "Le bateau est de grande taille ou de masse importante.",
  "cx.missing": "Plusieurs informations manquent encore.",
};

export const complexityLabels: Record<Complexity, string> = {
  low: "Complexité faible",
  medium: "Complexité moyenne",
  high: "Complexité élevée",
};

export const documentTexts: Record<DocumentId, string> = {
  "doc.registration": "Certificat d'enregistrement du bateau (ancien acte de francisation ou carte de circulation).",
  "doc.insurance": "Attestation d'assurance du bateau et conditions de votre contrat.",
  "doc.technical": "Fiche technique : dimensions, masse, plans, caractéristiques du mât et de la quille.",
  "doc.photos": "Photos récentes du bateau sous plusieurs angles, pour l'état des lieux.",
  "doc.saleDeed": "Acte de vente ou facture, en cas d'achat récent.",
  "doc.siteAccess": "Coordonnées et conditions d'accès du chantier, du port ou de la cale de départ et d'arrivée.",
  "doc.mandate": "Si vous n'êtes pas propriétaire : autorisation écrite du propriétaire.",
  "doc.foreign": "Si le bateau vient de l'étranger : documents fiscaux et douaniers, à vérifier avec les administrations compétentes.",
  "doc.convoyFile": "Dimensions et masse précises, utiles au transporteur pour une démarche de transport exceptionnel.",
};

export const checkTexts: Record<CheckId, string> = {
  "chk.insuranceThirdParty": "Votre contrat couvre-t-il la navigation par un tiers et un usage rémunéré ? Beaucoup de contrats prévoient des conditions ou des exclusions.",
  "chk.insuranceTransport": "Votre contrat couvre-t-il le transport, le levage et la mise à l'eau ? À confirmer auprès de votre assureur.",
  "chk.registration": "Le certificat d'enregistrement est-il à jour et correspond-il au bateau ?",
  "chk.mutation": "En cas de vente récente : la mutation de propriété a-t-elle été déclarée dans le délai d'un mois indiqué par l'administration ?",
  "chk.foreignTaxCustoms": "Pour un bateau venant de l'étranger : situation fiscale et douanière à vérifier selon votre cas.",
  "chk.height": "La hauteur du bateau sur son support et les passages du trajet sont à vérifier.",
  "chk.convoyRules": "Selon les dimensions, un transport exceptionnel relève d'une déclaration ou d'une autorisation : le transporteur s'en charge ou vous indique la démarche.",
  "chk.crewTitles": "Les qualifications du skipper et de l'équipage sont à vérifier selon le bateau et le trajet. Aucun titre unique n'est présenté comme obligatoire.",
  "chk.weatherWindow": "Les dates dépendent de la météo : prévoir de la souplesse.",
  "chk.massReal": "La masse réelle, bateau chargé, est à confirmer (pesée ou documents du constructeur).",
  "chk.siteAccess": "Les accès, horaires et autorisations des sites de départ et d'arrivée sont à confirmer.",
};

export const nextStepTexts: Record<NextStepId, string> = {
  "ns.gatherDocs": "Rassembler les documents listés ci-dessus.",
  "ns.confirmDims": "Mesurer ou confirmer la largeur et la masse du bateau.",
  "ns.checkInsurance": "Contacter votre assureur pour clarifier la couverture pendant le transfert.",
  "ns.flexibleDates": "Définir une plage de dates : plus elle est souple, plus l'étude est ouverte.",
  "ns.siteVisit": "Clarifier l'accès des sites (cale, chantier, grue) avec leurs responsables.",
  "ns.exceptionalStudy": "Faire étudier le gabarit et les démarches d'un transport exceptionnel avec un transporteur.",
  "ns.request": "Transformer cette simulation en demande de transfert : le formulaire est prérempli, rien n'est envoyé.",
};

export const leadTexts: Record<Lead, { label: string; note: string }> = {
  short: { label: "Préparation courte", note: "Dossier simple en apparence. Aucune date n'est promise : elle dépend des prestataires." },
  standard: { label: "Préparation standard", note: "Le temps d'étude et de recherche de prestataires dépend de leur disponibilité." },
  long: { label: "Préparation longue", note: "Prévoir du temps pour l'étude, les démarches et la coordination." },
  toDefine: { label: "À définir après étude", note: "Trop d'inconnues ou un cas particulier : l'étude précisera le délai de préparation." },
};

export const leadExtraNotes = {
  urgent: "Délai resserré : la disponibilité des prestataires est à vérifier.",
  flexible: "Vos dates flexibles élargissent les possibilités.",
} as const;

export const batchPointTexts: Record<BatchPointId, string> = {
  "batch.grouping": "Plusieurs bateaux : un regroupement de trajets est à étudier, selon les sites et les dates.",
  "batch.multiSite": "Plusieurs sites de départ : la coordination en tournée est à étudier.",
  "batch.convoys": "Au moins un bateau pourrait relever d'un transport exceptionnel.",
  "batch.regular": "Flux régulier : un cadre de collaboration est à étudier avec les prestataires.",
  "batch.unknowns": "Des informations manquent sur certains bateaux : elles sont à compléter.",
};

export const recurrenceNotes = {
  oneOff: "Opération ponctuelle : une étude dédiée au lot.",
  occasional: "Transferts occasionnels : l'étude peut servir de base pour les suivants.",
  regular: "Flux régulier : un cadre de collaboration est à discuter avec NautiFlow.",
} as const;

export const exceptionalConvoyTexts = {
  true: "Transport exceptionnel probable : au-delà de 2,55 m de large ou de 16,5 m de long, une déclaration ou une autorisation est requise (source : service-public.fr).",
  toVerify: "Transport exceptionnel à vérifier : dimensions incomplètes ou proches des seuils.",
  false: "Transport exceptionnel peu probable avec les dimensions annoncées.",
} as const;

export const fitLabels: Record<Fit, string> = {
  suitable: "Adapté",
  toStudy: "À étudier",
  poor: "Peu adapté",
  unsuitable: "Non adapté",
};

export const modeLabels: Record<SimMode, string> = {
  maritimeDelivery: "Convoyage maritime",
  cargoTransport: "Transport maritime comme cargaison",
  roadTransport: "Transport routier",
};

/* ------------------------------------------------------------------ */
/* Mentions                                                            */
/* ------------------------------------------------------------------ */

export const simulatorNotices = {
  permanent: "Simulation indicative, ne constitue ni un devis ni une validation de sécurité",
  pricing: "Tarification non calibrée : le chiffrage sera établi sur devis après étude",
  noData: "Aucune donnée n'est envoyée : la simulation reste dans votre navigateur.",
  prototype: "Prototype de projet entrepreneurial : les résultats sont des orientations, pas des engagements.",
  recommendedNote: "L'orientation proposée est indicative. La décision se prend après étude avec les professionnels concernés.",
  noRecommendation: "Aucun mode ne ressort clairement : une étude personnalisée est nécessaire.",
  storage: "Vous pouvez enregistrer cette simulation sur cet appareil, sans coordonnées. Elle reste effaçable.",
} as const;

/* ------------------------------------------------------------------ */
/* Page et questions                                                   */
/* ------------------------------------------------------------------ */

export const simulatorPage = {
  meta: {
    title: "Simulateur d'orientation pour transférer un bateau",
    description:
      "Répondez à quelques questions pour identifier le mode de transfert à étudier : convoyage, transport embarqué ou transport routier. Bilan indicatif, sans prix. Prototype.",
  } satisfies PageMeta,
  title: "Simulateur d'orientation",
  intro:
    "Répondez à quelques questions : le simulateur indique pour chaque mode s'il paraît adapté, à étudier, peu adapté ou non adapté, avec les raisons. Il ne calcule aucun prix.",
  reassurance: [
    "Moins d'une minute pour le parcours particulier.",
    "Aucun nom, email ni téléphone demandé.",
    "Le résultat sert de base à une demande de transfert préremplie.",
  ],
  tracks: {
    individual: {
      label: "Particulier / acheteur",
      description: "Un bateau, huit questions environ.",
    },
    professional: {
      label: "Professionnel",
      description: "Un lot de bateaux, une récurrence, plusieurs sites de départ.",
    },
  },
  steps: { next: "Suivant", previous: "Précédent", seeResult: "Voir le bilan", restart: "Recommencer" },
  resultTitles: {
    modes: "Orientation par mode",
    costFactors: "Facteurs qui influencent le coût",
    complexity: "Niveau de complexité",
    documents: "Documents à préparer",
    checks: "Points à vérifier",
    lead: "Délai de préparation",
    nextSteps: "Prochaines étapes",
    convoy: "Transport exceptionnel",
    batchSummary: "Synthèse du lot",
    perBoat: "Bilan par bateau",
  },
  costFactorsIntro:
    "Voici ce qui fait varier le coût d'un transfert comme le vôtre, et à quel point. Aucun montant n'est calculé.",
  cta: { label: "Transformer en demande de transfert", help: "Le formulaire sera prérempli avec vos réponses." },
  print: { label: "Imprimer ou enregistrer en PDF" },
  save: { label: "Enregistrer sur cet appareil", clear: "Effacer les simulations enregistrées" },
  batch: {
    addBoat: "Ajouter un bateau",
    removeBoat: "Retirer ce bateau",
    boatLabel: "Nom ou repère du bateau (facultatif)",
    recurrenceLabel: "Fréquence des transferts",
    sitesLabel: "Sites de départ (facultatif)",
    sitesHelp: "Chantiers, ports ou concessions, sans adresse précise.",
    maxBoats: `Jusqu'à ${simulatorThresholds.hypotheses.batchMaxBoats} bateaux par simulation.`,
  },
} as const;

type Question<V extends string = string> = {
  readonly id: string;
  readonly label: string;
  readonly help?: string;
  readonly options?: readonly SelectOption<V>[];
};

export const simulatorQuestions = {
  boatType: {
    id: "boatType",
    label: "Quel type de bateau ?",
    options: [
      { value: "voilier", label: "Voilier" },
      { value: "bateau-moteur", label: "Bateau à moteur" },
      { value: "catamaran", label: "Catamaran" },
      { value: "yacht", label: "Yacht" },
      { value: "autre", label: "Autre" },
    ],
  },
  lengthM: {
    id: "lengthM",
    label: "Longueur hors-tout (en mètres)",
    help: "Proue à poupe, pataras et bout-dehors compris.",
  },
  beamM: {
    id: "beamM",
    label: "Largeur maximale (en mètres)",
    help: "Facultatif. Elle décide du type de transport routier. Laissez vide si vous ne la connaissez pas.",
  },
  displacementT: {
    id: "displacementT",
    label: "Masse estimée (en tonnes)",
    help: "Facultatif. La masse réelle sera confirmée lors de l'étude.",
  },
  seaworthy: {
    id: "seaworthy",
    label: "Le bateau navigue-t-il ?",
    options: [
      { value: "yes", label: "Oui, il navigue" },
      { value: "no", label: "Non, il ne navigue pas" },
      { value: "uncertain", label: "Je ne sais pas" },
    ],
  },
  mastStepped: {
    id: "mastStepped",
    label: "Le mât est-il en place ?",
    help: "Pour un voilier ou un catamaran.",
    options: [
      { value: "yes", label: "Oui, mât en place" },
      { value: "no", label: "Non, mât démonté" },
      { value: "unknown", label: "Je ne sais pas" },
    ],
  },
  airDraftM: {
    id: "airDraftM",
    label: "Hauteur totale, mât compris (en mètres)",
    help: "Facultatif.",
  },
  departureAccess: {
    id: "departureAccess",
    label: "Où se trouve le bateau au départ ?",
    help: "À flot dans un port, sur une cale ou rampe, ou à terre en chantier.",
    options: accessOptions(),
  },
  arrivalAccess: {
    id: "arrivalAccess",
    label: "Où doit-il arriver ?",
    options: accessOptions(),
  },
  distanceBand: {
    id: "distanceBand",
    label: "Quelle est la distance approximative ?",
    help: "Estimation à la louche, sans calcul d'itinéraire.",
    options: [
      { value: "local", label: "Locale", hint: "Même secteur de côte, moins d'environ 30 milles." },
      { value: "regional", label: "Régionale", hint: "Par exemple entre deux départements voisins, de 30 à 150 milles environ." },
      { value: "long", label: "Longue", hint: "Plus d'environ 150 milles, par exemple de la Bretagne à La Rochelle." },
    ],
  },
  season: {
    id: "season",
    label: "Quelle période envisagez-vous ?",
    options: [
      { value: "low", label: "Basse saison", hint: "D'environ novembre à février." },
      { value: "mid", label: "Intersaison" },
      { value: "high", label: "Haute saison", hint: "D'environ juin à septembre." },
      { value: "unknown", label: "Je ne sais pas encore" },
    ],
  },
  urgency: {
    id: "urgency",
    label: "Quel est votre degré d'urgence ?",
    options: [
      { value: "none", label: "Aucune contrainte" },
      { value: "soon", label: "Dans les prochaines semaines" },
      { value: "urgent", label: "Très rapidement, dates non négociables" },
    ],
  },
  insurance: {
    id: "insurance",
    label: "Le bateau est-il assuré ?",
    help: "Facultatif. Cette information ne sert qu'à lister des points à vérifier.",
    options: [
      { value: "yes", label: "Oui" },
      { value: "no", label: "Non" },
      { value: "unknown", label: "Je ne sais pas" },
    ],
  },
  flexible: {
    id: "flexible",
    label: "Vos dates sont-elles flexibles ?",
    options: [
      { value: "yes", label: "Oui" },
      { value: "no", label: "Non" },
    ],
  },
  recurrence: {
    id: "recurrence",
    label: "À quelle fréquence transférez-vous des bateaux ?",
    options: [
      { value: "oneOff", label: "Une fois" },
      { value: "occasional", label: "Quelques fois par an" },
      { value: "regular", label: "Régulièrement" },
    ],
  },
} as const satisfies Record<string, Question>;

function accessOptions(): readonly SelectOption<Access>[] {
  return [
    { value: "port", label: "À flot, dans un port" },
    { value: "ramp", label: "Sur une cale ou une rampe" },
    { value: "yard", label: "À terre, en chantier ou sur remorque" },
    { value: "unknown", label: "Je ne sais pas" },
  ];
}

/** Ordre des 8 questions du parcours particulier (les précisions s'affichent si pertinentes). */
export const individualQuestionOrder = [
  "boatType",
  "lengthM",
  "beamM",
  "displacementT",
  "seaworthy",
  "departureAccess",
  "arrivalAccess",
  "distanceBand",
  "season",
  "urgency",
] as const;
