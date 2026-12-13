import type { SelectOption, TransferMethodValue, TransferStatusValue } from "./types";

/** Listes du formulaire /demande-transfert (cahier §5, page 7). Unités : mètres, tonnes. */

export const customerTypeOptions = [
  { value: "individual", label: "Particulier" },
  { value: "professional", label: "Professionnel" },
] as const satisfies readonly SelectOption[];

export const professionalKindOptions = [
  { value: "chantier-naval", label: "Chantier naval" },
  { value: "constructeur", label: "Constructeur" },
  { value: "concessionnaire", label: "Concessionnaire" },
  { value: "courtier", label: "Courtier maritime" },
  { value: "port", label: "Port de plaisance" },
  { value: "loueur", label: "Loueur" },
  { value: "services-nautiques", label: "Entreprise de services nautiques" },
  { value: "autre", label: "Autre" },
] as const satisfies readonly SelectOption[];

export const boatTypeOptions = [
  { value: "voilier", label: "Voilier" },
  { value: "bateau-moteur", label: "Bateau à moteur" },
  { value: "catamaran", label: "Catamaran" },
  { value: "yacht", label: "Yacht" },
  { value: "autre", label: "Autre" },
] as const satisfies readonly SelectOption[];

export const propulsionOptions = [
  { value: "voile", label: "Voile" },
  { value: "moteur-in-bord", label: "Moteur in-bord" },
  { value: "moteur-hors-bord", label: "Moteur hors-bord" },
  { value: "voile-et-moteur", label: "Voile et moteur auxiliaire" },
  { value: "electrique", label: "Électrique ou hybride" },
  { value: "autre", label: "Autre ou sans propulsion" },
] as const satisfies readonly SelectOption[];

export const conditionOptions = [
  { value: "tres-bon", label: "Très bon état" },
  { value: "bon", label: "Bon état" },
  { value: "moyen", label: "État moyen" },
  { value: "a-remettre-en-etat", label: "À remettre en état" },
  { value: "inconnu", label: "Je ne sais pas" },
] as const satisfies readonly SelectOption[];

export const seaworthyOptions = [
  { value: "yes", label: "Oui, il navigue" },
  { value: "no", label: "Non, il ne navigue pas" },
  { value: "uncertain", label: "Incertain" },
] as const satisfies readonly SelectOption[];

export const flexibilityOptions = [
  { value: "exact", label: "Date précise" },
  { value: "week", label: "Plus ou moins une semaine" },
  { value: "month", label: "Plus ou moins un mois" },
  { value: "flexible", label: "Dates flexibles" },
] as const satisfies readonly SelectOption[];

export const transferMethodOptions = [
  {
    value: "maritimeDelivery",
    label: "Convoyage maritime",
    hint: "Le bateau navigue par ses propres moyens avec un skipper professionnel.",
  },
  {
    value: "cargoTransport",
    label: "Transport maritime comme cargaison",
    hint: "Le bateau est transporté à bord d'un navire adapté, étudié au cas par cas.",
  },
  {
    value: "roadTransport",
    label: "Transport routier",
    hint: "Le bateau est transporté sur remorque ou porte-bateau, étudié selon son gabarit et l'accès aux sites.",
  },
  {
    value: "undecided",
    label: "Je ne sais pas, NautiFlow doit m'aider à choisir",
    hint: "L'étude indique une orientation possible. Elle ne vaut ni validation de sécurité ni engagement.",
  },
] as const satisfies readonly SelectOption<TransferMethodValue>[];

export const methodLabels: Record<TransferMethodValue, string> = {
  maritimeDelivery: "Convoyage maritime",
  cargoTransport: "Transport maritime comme cargaison",
  roadTransport: "Transport routier",
  undecided: "À déterminer avec NautiFlow",
};

export const statusLabels: Record<TransferStatusValue, string> = {
  submitted: "Demande reçue",
  technicalReview: "Étude du transfert",
  providerSearch: "Recherche d'un prestataire",
  scheduled: "Mission planifiée",
  inProgress: "Transfert en cours",
  completed: "Mission terminée",
  cancelled: "Annulée",
};

export const formMessages = {
  seaworthyWarning:
    "Un bateau qui ne navigue pas, ou dont l'état de navigation est incertain, se prête rarement à un convoyage. Ce message est informatif : l'étude déterminera ce qui est envisageable.",
  simulationBefore:
    "Simulation : cette demande n'est pas envoyée et aucun professionnel n'est contacté.",
  simulationAfter:
    "Demande simulée enregistrée sur cet appareil, sans coordonnées personnelles. Aucun professionnel n'a été contacté.",
  helpUnits: {
    length: "Longueur hors-tout, en mètres",
    beam: "Largeur maximale, en mètres",
    draft: "Profondeur sous la flottaison, en mètres",
    displacement: "Masse estimée, en tonnes",
  },
} as const;

export const formBounds = {
  lengthM: { min: 3, max: 60 },
  beamM: { min: 1, max: 15 },
  draftM: { min: 0.2, max: 6 },
  displacementT: { min: 0.1, max: 100 },
  commentsMaxLength: 2000,
} as const;
