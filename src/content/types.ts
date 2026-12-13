/**
 * Types de contenu NautiFlow (textes, FAQ, légal, données de démonstration).
 * Les unions de valeurs viennent de `src/types/domain.ts` (propriétaire : archi).
 */

import type {
  BoatType,
  CustomerType,
  DateFlexibility,
  SeaworthyStatus,
  TransferMethod,
  TransferStatus,
} from "@/types/domain";

export type TransferMethodValue = TransferMethod;
export type TransferStatusValue = TransferStatus;

export type PageMeta = {
  /** Titre unique de la page (le gabarit ajoute « | NautiFlow »). */
  readonly title: string;
  readonly description: string;
};

export type Cta = {
  readonly label: string;
  readonly href: string;
};

export type TextItem = {
  readonly title: string;
  readonly text: string;
};

export type Section = {
  readonly id: string;
  readonly title: string;
  readonly intro?: string;
  readonly paragraphs?: readonly string[];
  readonly items?: readonly TextItem[];
  readonly bullets?: readonly string[];
  readonly note?: string;
  /** Source officielle de la section, affichée avec le texte. */
  readonly source?: SourceLink;
};

export type ProcessStep = {
  readonly number: number;
  readonly title: string;
  readonly text: string;
};

export type FaqEntry = {
  readonly id: string;
  readonly theme: string;
  readonly question: string;
  readonly answer: readonly string[];
};

export type SelectOption<V extends string = string> = {
  readonly value: V;
  readonly label: string;
  readonly hint?: string;
};

export type LegalBlock = {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  /** Champs à renseigner par l'éditeur : affichés explicitement. */
  readonly missing?: readonly string[];
};

export type LegalDocument = {
  readonly meta: PageMeta;
  readonly title: string;
  readonly status: string;
  readonly blocks: readonly LegalBlock[];
};

export type DemoRequest = {
  readonly reference: string;
  /** Toujours vrai : tout enregistrement est fictif. */
  readonly fictitious: true;
  readonly customerType: CustomerType;
  /** Désignation générique, jamais un nom réel. */
  readonly customerLabel: string;
  readonly boat: {
    readonly name: string;
    readonly type: BoatType;
    readonly lengthM: number;
    readonly beamM: number;
    readonly draftM: number;
    readonly displacementT: number;
    readonly propulsion: string;
    readonly seaworthy: SeaworthyStatus;
  };
  readonly departurePort: string;
  readonly arrivalPort: string;
  readonly requestedDate: string;
  readonly flexibility: DateFlexibility;
  readonly method: TransferMethodValue;
  readonly status: TransferStatusValue;
  readonly createdAt: string;
  readonly note?: string;
};

export type TrackingStep = {
  readonly status: TransferStatusValue;
  readonly label: string;
  readonly description: string;
};

/** Lien vers une source officielle réellement consultée. */
export type SourceLink = {
  readonly label: string;
  readonly href: string;
  /** Date de consultation (AAAA-MM-JJ). */
  readonly checkedOn: string;
};
