import { batchPointTexts, recurrenceNotes, simulatorThresholds, type BatchPointId } from "@/content/simulator";
import { assess, unknownCount } from "./assess";
import type { BatchAssessment, BatchInput, Complexity, Fit, SimMode } from "./types";

const COMPLEXITY_RANK: Record<Complexity, number> = { low: 0, medium: 1, high: 2 };

/** Bilan d'un lot : bilan par bateau et synthèse. Les lots sont limités à batchMaxBoats bateaux. */
export function assessBatch(input: BatchInput): BatchAssessment {
  const boats = input.boats.slice(0, simulatorThresholds.hypotheses.batchMaxBoats);
  const perBoat = boats.map((b) => ({ id: b.id, label: b.label, assessment: assess(b) }));

  const byFit: Record<Fit, number> = { suitable: 0, toStudy: 0, poor: 0, unsuitable: 0 };
  const recommendedModes: Record<SimMode, number> = { maritimeDelivery: 0, cargoTransport: 0, roadTransport: 0 };
  const complexities: Record<Complexity, number> = { low: 0, medium: 0, high: 0 };
  for (const { assessment: a } of perBoat) {
    if (a.recommended) {
      recommendedModes[a.recommended]++;
      byFit[a.modes.find((m) => m.mode === a.recommended)!.fit]++;
    } else {
      byFit.poor++;
    }
    complexities[a.complexity.level]++;
  }
  const dominantComplexity = (Object.keys(complexities) as Complexity[]).reduce((best, c) =>
    complexities[c] > complexities[best] ||
    (complexities[c] === complexities[best] && COMPLEXITY_RANK[c] > COMPLEXITY_RANK[best])
      ? c
      : best,
  );

  const norm = (s?: string) => (s ?? "").trim().toLowerCase();
  const sites = input.sites.map(norm).filter(Boolean);
  const departures = boats.map((b) => norm(b.departurePort)).filter(Boolean);
  const hasDuplicates = (l: string[]) => new Set(l).size < l.length;
  const points: BatchPointId[] = [];
  if (boats.length >= 2 && (hasDuplicates(departures) || hasDuplicates(sites))) points.push("batch.grouping");
  if (new Set(sites).size > 1) points.push("batch.multiSite");
  if (perBoat.some((p) => p.assessment.exceptionalConvoy !== false)) points.push("batch.convoys");
  if (input.recurrence === "regular") points.push("batch.regular");
  if (boats.some((b) => unknownCount(b) > 0)) points.push("batch.unknowns");

  return {
    summary: {
      count: perBoat.length,
      byFit,
      dominantComplexity,
      recommendedModes,
      recurrenceNote: recurrenceNotes[input.recurrence],
      points: points.map((id) => batchPointTexts[id]),
    },
    perBoat,
  };
}
