/**
 * Types de domaine NautiFlow (prototype : toutes les données sont fictives).
 * Propriétaire : archi. Les contenus (src/content) et la logique (src/lib)
 * importent ces types ; ne pas les dupliquer.
 */

/** Mode de transfert. */
export type TransferMethod = "maritimeDelivery" | "cargoTransport" | "roadTransport" | "undecided";

/** Statuts d'une demande / mission (frise de suivi simulée). */
export type TransferStatus =
  | "submitted"
  | "technicalReview"
  | "providerSearch"
  | "scheduled"
  | "inProgress"
  | "completed"
  | "cancelled";

export type CustomerType = "individual" | "professional";

/** Valeurs alignées sur src/content/form-options.ts (boatTypeOptions). */
export type BoatType = "voilier" | "bateau-moteur" | "catamaran" | "yacht" | "autre";

export type SeaworthyStatus = "yes" | "no" | "uncertain";

/** Valeurs alignées sur flexibilityOptions. */
export type DateFlexibility = "exact" | "week" | "month" | "flexible";

export interface Boat {
  id: string;
  /** Facultatif. */
  name?: string;
  type: BoatType;
  /** Longueur hors-tout, en mètres. */
  length: number;
  /** Largeur, en mètres. */
  beam?: number;
  /** Tirant d'eau, en mètres. */
  draft?: number;
  /** Déplacement / masse estimée, en tonnes. */
  displacement?: number;
  propulsion?: string;
  /** État général, texte libre court. */
  condition?: string;
  seaworthyStatus: SeaworthyStatus;
}

/** Les données de contact ne sont JAMAIS persistées dans le navigateur (D2). */
export interface Customer {
  id: string;
  type: CustomerType;
  firstName: string;
  lastName: string;
  companyName?: string;
  email: string;
  phone?: string;
}

export interface TransferRequest {
  id: string;
  /** Référence de démonstration, format NF-DEMO-XXXXXX. */
  reference: string;
  customer: Customer;
  boat: Boat;
  departurePort: string;
  arrivalPort: string;
  /** Date ISO (AAAA-MM-JJ). */
  requestedDate?: string;
  flexibility?: DateFlexibility;
  preferredTransferMethod: TransferMethod;
  specificities?: string;
  comments?: string;
  status: TransferStatus;
  /** Date ISO. */
  createdAt: string;
}

/**
 * Version persistée localement (localStorage) : sans aucune donnée de contact
 * (pas de nom, prénom, email ni téléphone), cf. décision D2.
 */
export interface StoredDemoRequest {
  reference: string;
  customerType: CustomerType;
  boat: Omit<Boat, "id" | "name">;
  departurePort: string;
  arrivalPort: string;
  requestedDate?: string;
  flexibility?: DateFlexibility;
  preferredTransferMethod: TransferMethod;
  status: TransferStatus;
  createdAt: string;
}

/** Interfaces futures (plateforme de coordination), non utilisées au MVP. */
export interface Port {
  id: string;
  name: string;
  department?: string;
}

export interface Provider {
  id: string;
  name: string;
}

export interface Skipper extends Provider {
  qualificationsToVerify?: string[];
}

export interface MaritimeCarrier extends Provider {
  loadingCapabilities?: string;
}

export interface ServicePartner extends Provider {
  activity?: string;
}
