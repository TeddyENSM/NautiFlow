/**
 * Paramètres de tarification : NON CALIBRÉS (décision M3-D1).
 * Aucun devis réel n'existe : toutes les valeurs sont null et le code ne contient aucun montant.
 * Pour calibrer plus tard : renseigner les paramètres ET passer `calibrated` à true.
 */
export interface PricingConfig {
  calibrated: boolean;
  currency: null;
  /** Paramètres par mode, à renseigner à partir de devis réels. */
  parameters: Record<"maritimeDelivery" | "cargoTransport" | "roadTransport", {
    base: number | null;
    perNauticalMile: number | null;
    perKilometre: number | null;
    perMetreLength: number | null;
  }>;
  multipliers: { highSeason: number | null; urgent: number | null; exceptionalConvoy: number | null };
}

const empty = { base: null, perNauticalMile: null, perKilometre: null, perMetreLength: null };

export const pricingConfig: PricingConfig = {
  calibrated: false,
  currency: null,
  parameters: { maritimeDelivery: { ...empty }, cargoTransport: { ...empty }, roadTransport: { ...empty } },
  multipliers: { highSeason: null, urgent: null, exceptionalConvoy: null },
};
