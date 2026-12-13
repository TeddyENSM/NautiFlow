import type { FormValues } from "@/lib/validation/transfer-request";
import type { SimMode, SimulationInput } from "./types";

/** Champs du formulaire /demande-transfert préremplis depuis une simulation (aucune donnée de contact). */
export type Prefill = Partial<Pick<FormValues,
  "customerType" | "boatType" | "lengthM" | "beamM" | "draftM" | "displacementT" | "seaworthy" |
  "departurePort" | "arrivalPort" | "flexibility" | "method">>;

const num = (n: number | undefined) => (n === undefined || !Number.isFinite(n) ? "" : String(n).replace(".", ","));

export function toPrefill(input: SimulationInput, recommended: SimMode | null): Prefill {
  const p: Prefill = {
    customerType: input.profile,
    boatType: input.boatType,
    lengthM: num(input.lengthM),
    beamM: num(input.beamM),
    draftM: num(input.draftM),
    displacementT: num(input.displacementT),
    seaworthy: input.seaworthy,
    departurePort: input.departurePort ?? "",
    arrivalPort: input.arrivalPort ?? "",
    method: recommended ?? "undecided",
  };
  if (input.flexible) p.flexibility = "flexible";
  return p;
}
