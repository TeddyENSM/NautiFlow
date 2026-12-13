import { pricingConfig } from "./pricing-config";
import type { SimMode, SimulationInput } from "./types";

/** Estimation chiffrée : renvoie null tant que la configuration n'est pas calibrée (M3-D1). */
export function estimatePrice(input: SimulationInput, mode: SimMode): null {
  void input;
  void mode;
  if (!pricingConfig.calibrated) return null;
  // Formule à définir lors d'une calibration sur devis réels.
  return null;
}
