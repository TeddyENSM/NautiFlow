/**
 * Micro-textes d'interface des pages /suivi et /espace-professionnel-demo
 * (états, libellés de champs). Les textes éditoriaux restent dans src/content.
 * À relire par marin ; à migrer dans src/content si souhaité.
 */
export const trackingLabels = {
  emptyError: "Saisissez une référence de mission.",
  loading: "Chargement du suivi de démonstration…",
  timelineLabel: "Avancement de la mission",
  stepDone: "Étape terminée",
  stepCurrent: "Étape actuelle",
  stepUpcoming: "À venir",
  currentStepPrefix: "Étape actuelle",
  summaryTitle: "Résumé de la mission",
  resultTitle: "Mission de démonstration",
  fields: {
    customer: "Demandeur",
    boat: "Bateau",
    route: "Trajet",
    method: "Solution",
    requestedDate: "Date souhaitée",
    createdAt: "Demande créée le",
  },
  cancelledTitle: "Demande annulée",
  cancelledText: "Cette demande fictive a été annulée : la frise d'avancement ne s'applique pas.",
  localSource: "Demande simulée enregistrée sur cet appareil",
  newRequest: "Faire une demande simulée",
  notFoundTitle: "Référence introuvable",
} as const;

export const dashboardLabels = {
  filterLabel: "Filtrer par statut",
  allStatuses: "Tous les statuts",
  count: (shown: number, total: number) => `${shown} demande${shown > 1 ? "s" : ""} affichée${shown > 1 ? "s" : ""} sur ${total}`,
  emptyFilter: "Aucune demande ne correspond à ce filtre.",
  scrollRegion: "Tableau des demandes, défilement horizontal possible",
  columns: {
    reference: "Référence",
    customer: "Demandeur",
    boat: "Bateau",
    route: "Trajet",
    method: "Solution",
    date: "Date souhaitée",
    status: "Statut",
  },
  openSheet: (reference: string) => `Ouvrir la fiche de la demande ${reference}`,
  sheetHint: "Sélectionnez une demande dans le tableau pour afficher la fiche du bateau.",
  sheetClose: "Fermer la fiche",
  sheetStatusTitle: "Avancement",
  boatFields: {
    type: "Type",
    length: "Longueur",
    beam: "Largeur",
    draft: "Tirant d'eau",
    displacement: "Masse estimée",
    propulsion: "Propulsion",
    seaworthy: "Navigabilité déclarée",
  },
  transferFields: {
    departure: "Départ",
    arrival: "Arrivée",
    method: "Solution",
    date: "Date souhaitée",
    flexibility: "Flexibilité",
    createdAt: "Demande créée le",
  },
  historyHint: "Missions terminées ou annulées, de la plus récente à la plus ancienne.",
  historyEmpty: "Aucune mission terminée ou annulée.",
  departures: "Départs",
  arrivals: "Destinations",
  requestsCount: (n: number) => `${n} demande${n > 1 ? "s" : ""}`,
} as const;
