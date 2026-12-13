import {
  checkTexts,
  complexityReasonTexts,
  documentTexts,
  factorTexts,
  leadExtraNotes,
  leadTexts,
  nextStepTexts,
  reasonTexts,
  simulatorNotices,
  simulatorThresholds,
  type CheckId,
  type ComplexityReasonId,
  type DocumentId,
  type FactorId,
  type NextStepId,
  type ReasonId,
} from "@/content/simulator";
import {
  SIM_MODES,
  type Access,
  type Assessment,
  type Complexity,
  type CostFactor,
  type Fit,
  type Influence,
  type Lead,
  type ModeAssessment,
  type SimMode,
  type SimulationInput,
} from "./types";

/**
 * Moteur d'orientation (docs/simulator-model.md). Fonctions pures, aucun montant, aucune I/O.
 * Les seuils [H] viennent de src/content/simulator.ts (simulatorThresholds).
 */

const T = simulatorThresholds;
const H = T.hypotheses;

const FIT_RANK: Record<Fit, number> = { suitable: 0, toStudy: 1, poor: 2, unsuitable: 3 };
const worst = (a: Fit, b: Fit): Fit => (FIT_RANK[a] >= FIT_RANK[b] ? a : b);
const INF_RANK: Record<Influence, number> = { low: 0, medium: 1, strong: 2 };

const isSail = (i: SimulationInput) => i.boatType === "voilier" || i.boatType === "catamaran";
const mastUp = (i: SimulationInput) => isSail(i) && i.mastStepped !== false;
const anyAccess = (i: SimulationInput, pred: (a: Access) => boolean) =>
  pred(i.departureAccess) || pred(i.arrivalAccess);

/* ------------------------------ convoi exceptionnel ------------------------------ */

export function exceptionalConvoyOf(i: SimulationInput): boolean | "toVerify" {
  const { beamM, lengthM, displacementT } = i;
  if (beamM !== undefined && beamM > T.convoy.beamM) return true;
  if (lengthM > H.roadLengthConvoyM || (displacementT !== undefined && displacementT > H.roadMassConvoyT)) return true;
  if (beamM === undefined) return "toVerify";
  if (
    lengthM > H.roadLengthStudyM ||
    (displacementT !== undefined && displacementT > H.roadMassStudyT) ||
    mastUp(i)
  ) {
    return "toVerify";
  }
  return false;
}

/* ------------------------------ évaluation par mode ------------------------------ */

type Rules = { fit: Fit; reasons: ReasonId[] };

function maritime(i: SimulationInput): Rules {
  let fit: Fit = "suitable";
  const reasons: ReasonId[] = [];
  const hit = (id: ReasonId, f: Fit) => {
    reasons.push(id);
    fit = worst(fit, f);
  };
  if (i.seaworthy === "no") hit("md.notSeaworthy", "unsuitable");
  if (i.seaworthy === "uncertain") hit("md.seaworthyUncertain", "poor");
  if (isSail(i) && i.mastStepped === false) hit("md.noMastSail", "poor");
  if (isSail(i) && i.mastStepped === null) hit("md.mastUnknown", "toStudy");
  if (anyAccess(i, (a) => a === "ramp" || a === "yard")) hit("md.onLand", "toStudy");
  if (anyAccess(i, (a) => a === "unknown")) hit("md.accessUnknown", "toStudy");
  if (i.lengthM < H.smallBoatLengthM && i.distanceBand !== "local") hit("md.smallLong", "poor");
  if (i.lengthM > T.professionalLengthM) hit("md.over24", "toStudy");
  if (i.distanceBand === "long") hit("md.longDistance", "toStudy");
  if (i.season === "low" && i.distanceBand !== "local") hit("md.winter", "toStudy");
  if (i.urgency === "urgent") hit("md.urgent", "toStudy");
  if (i.boatType === "autre") hit("md.unknownType", "toStudy");
  if (reasons.length === 0) reasons.push("md.ok");
  return { fit, reasons };
}

function cargo(i: SimulationInput): Rules {
  let fit: Fit = "toStudy";
  const reasons: ReasonId[] = ["cg.caseByCase"];
  const hit = (id: ReasonId, f: Fit) => {
    reasons.push(id);
    fit = worst(fit, f);
  };
  if (i.seaworthy !== "yes") hit("cg.notSeaworthyOk", "toStudy");
  if (i.distanceBand === "local") hit("cg.local", "poor");
  if (i.lengthM < H.smallBoatLengthM && (i.displacementT === undefined || i.displacementT <= H.smallBoatMassT)) {
    hit("cg.tiny", "poor");
  }
  if (i.lengthM > T.professionalLengthM) hit("cg.over24", "poor");
  if (i.displacementT !== undefined && i.displacementT > H.cargoTooHeavyT) hit("cg.tooHeavy", "unsuitable");
  else if (i.displacementT !== undefined && i.displacementT > H.cargoHeavyT) hit("cg.heavy", "poor");
  if (anyAccess(i, (a) => a === "yard")) hit("cg.noQuay", "poor");
  if (anyAccess(i, (a) => a === "unknown")) hit("cg.accessUnknown", "toStudy");
  if (i.urgency === "urgent") hit("cg.urgent", "poor");
  return { fit, reasons };
}

function road(i: SimulationInput): Rules {
  let fit: Fit = "suitable";
  const reasons: ReasonId[] = [];
  const hit = (id: ReasonId, f: Fit) => {
    reasons.push(id);
    fit = worst(fit, f);
  };
  const { beamM, lengthM, displacementT: mass } = i;
  const U = H.roadUnsuitable;
  if (beamM === undefined) hit("rd.dataMissing", "toStudy");
  if (beamM !== undefined && beamM > T.convoy.beamM && beamM <= T.convoyCategoryBeamM.cat2Max) {
    hit("rd.beamConvoy", "toStudy");
  }
  if (beamM !== undefined && beamM > T.convoyCategoryBeamM.cat2Max) hit("rd.cat3", "poor");
  if (lengthM > H.roadLengthPoorM) hit("rd.lengthLong", "poor");
  else if (lengthM > H.roadLengthStudyM) hit("rd.lengthLong", "toStudy");
  if (mass !== undefined && mass > H.roadMassPoorT) hit("rd.heavy", "poor");
  else if (mass !== undefined && mass > H.roadMassStudyT) hit("rd.heavy", "toStudy");
  if ((beamM !== undefined && beamM > U.beamM) || lengthM > U.lengthM || (mass !== undefined && mass > U.massT)) {
    hit("rd.tooBig", "unsuitable");
  }
  if (mastUp(i)) hit("rd.mast", "toStudy");
  const bothYard = i.departureAccess === "yard" && i.arrivalAccess === "yard";
  if (!bothYard && anyAccess(i, (a) => a === "port" || a === "ramp")) hit("rd.lift", "toStudy");
  if (anyAccess(i, (a) => a === "unknown")) hit("rd.accessUnknown", "toStudy");
  if (i.distanceBand === "long") hit("rd.longDistance", "toStudy");
  if (reasons.length === 0) reasons.push("rd.ok");
  return { fit, reasons };
}

const RULES: Record<SimMode, (i: SimulationInput) => Rules> = {
  maritimeDelivery: maritime,
  cargoTransport: cargo,
  roadTransport: road,
};

/* ------------------------------ orientation ------------------------------ */

function recommend(i: SimulationInput, modes: ModeAssessment[]): SimMode | null {
  const best = Math.min(...modes.map((m) => FIT_RANK[m.fit]));
  if (best >= FIT_RANK.poor) return null;
  const seaFirst = i.seaworthy === "yes" && !anyAccess(i, (a) => a === "ramp" || a === "yard");
  const order: SimMode[] = seaFirst
    ? ["maritimeDelivery", "roadTransport", "cargoTransport"]
    : ["roadTransport", "cargoTransport", "maritimeDelivery"];
  return order.find((m) => FIT_RANK[modes.find((x) => x.mode === m)!.fit] === best) ?? null;
}

/* ------------------------------ facteurs de coût ------------------------------ */

function liftingInfluence(i: SimulationInput): Influence | null {
  if (i.departureAccess === "yard" && i.arrivalAccess === "yard") return null;
  if (anyAccess(i, (a) => a !== "yard") && (i.displacementT === undefined || i.displacementT >= H.liftingStrongMassT)) {
    return "strong";
  }
  if (anyAccess(i, (a) => a === "ramp" || a === "port")) return "medium";
  return null;
}

function costFactors(i: SimulationInput, relevant: SimMode[], convoy: boolean | "toVerify"): CostFactor[] {
  const has = (...m: SimMode[]) => m.some((x) => relevant.includes(x));
  const out: Array<[FactorId, Influence]> = [];
  const add = (id: FactorId, inf: Influence | null) => {
    if (inf) out.push([id, inf]);
  };
  const { lengthM: len, displacementT: mass } = i;
  add("distance", i.distanceBand === "long" ? "strong" : i.distanceBand === "regional" ? "medium" : "low");
  add(
    "dimensions",
    len >= H.dimensionsStrongLengthM || (mass !== undefined && mass >= H.dimensionsStrongMassT)
      ? "strong"
      : len >= H.dimensionsMediumLengthM || (mass !== undefined && mass >= H.dimensionsMediumMassT)
        ? "medium"
        : "low",
  );
  if (has("roadTransport")) add("exceptionalConvoy", convoy === true ? "strong" : convoy === "toVerify" ? "medium" : null);
  add("season", i.season === "low" || i.season === "high" ? "medium" : i.season === "mid" ? "low" : null);
  if (has("roadTransport", "cargoTransport")) add("lifting", liftingInfluence(i));
  if (has("roadTransport", "cargoTransport") && mastUp(i)) {
    add("mast", len >= H.dimensionsStrongLengthM ? "strong" : "medium");
  }
  if (has("maritimeDelivery")) {
    add("crewReturn", i.distanceBand === "long" ? "strong" : i.distanceBand === "regional" ? "medium" : "low");
  }
  add("urgency", i.urgency === "urgent" ? "strong" : i.urgency === "soon" ? "medium" : null);
  add("access", anyAccess(i, (a) => a === "unknown" || a === "yard") ? "medium" : null);
  if (has("maritimeDelivery", "cargoTransport")) add("condition", i.seaworthy !== "yes" ? "medium" : null);
  add("insurance", i.insurance !== "yes" ? "medium" : null);
  return out
    .map(([id, influence], idx) => ({ id, influence, idx }))
    .sort((a, b) => INF_RANK[b.influence] - INF_RANK[a.influence] || a.idx - b.idx)
    .map(({ id, influence }) => ({ id, label: factorTexts[id].label, influence, why: factorTexts[id].why }));
}

/* ------------------------------ complexité ------------------------------ */

export function unknownCount(i: SimulationInput): number {
  return (
    (i.beamM === undefined ? 1 : 0) +
    (i.displacementT === undefined ? 1 : 0) +
    (anyAccess(i, (a) => a === "unknown") ? 1 : 0) +
    (isSail(i) && i.mastStepped === null ? 1 : 0)
  );
}

function complexityOf(i: SimulationInput, convoy: boolean | "toVerify") {
  const ids: Array<[ComplexityReasonId, number]> = [];
  const add = (cond: boolean, id: ComplexityReasonId, pts = 1) => {
    if (cond) ids.push([id, pts]);
  };
  add(convoy === true, "cx.convoy", 2);
  add(convoy === "toVerify", "cx.convoyToVerify");
  add(mastUp(i), "cx.mast");
  add(liftingInfluence(i) !== null, "cx.lifting");
  add(i.seaworthy !== "yes", "cx.condition");
  add(i.distanceBand === "long", "cx.long");
  add(i.urgency === "urgent", "cx.urgent");
  add(i.insurance !== "yes", "cx.insurance");
  add(i.lengthM >= H.dimensionsStrongLengthM || (i.displacementT !== undefined && i.displacementT >= H.roadMassStudyT), "cx.big");
  add(unknownCount(i) >= 3, "cx.missing");
  const score = ids.reduce((s, [, p]) => s + p, 0);
  const level: Complexity = score >= H.complexityHigh ? "high" : score >= H.complexityMedium ? "medium" : "low";
  return { level, reasons: ids.map(([id]) => complexityReasonTexts[id]) };
}

/* ------------------------------ évaluation complète ------------------------------ */

export function assess(input: SimulationInput): Assessment {
  const modes: ModeAssessment[] = SIM_MODES.map((mode) => {
    const r = RULES[mode](input);
    return { mode, fit: r.fit, reasons: r.reasons.map((id) => reasonTexts[id]) };
  });
  const recommended = recommend(input, modes);
  const relevant: SimMode[] = recommended
    ? [recommended]
    : modes.filter((m) => m.fit !== "unsuitable").map((m) => m.mode);
  const convoy = exceptionalConvoyOf(input);
  const complexity = complexityOf(input, convoy);
  const road = relevant.includes("roadTransport");
  const sea = relevant.includes("maritimeDelivery");

  const documents: DocumentId[] = ["doc.registration", "doc.insurance", "doc.technical", "doc.photos"];
  if (input.profile === "individual") documents.push("doc.saleDeed");
  if (anyAccess(input, (a) => a === "ramp" || a === "yard")) documents.push("doc.siteAccess");
  documents.push("doc.mandate", "doc.foreign");
  if (convoy !== false) documents.push("doc.convoyFile");

  const checks: CheckId[] = ["chk.insuranceThirdParty"];
  if (road || relevant.includes("cargoTransport")) checks.push("chk.insuranceTransport");
  checks.push("chk.registration", "chk.mutation", "chk.foreignTaxCustoms");
  if (road && (mastUp(input) || convoy === "toVerify")) checks.push("chk.height");
  if (road && convoy !== false) checks.push("chk.convoyRules");
  if (sea) checks.push("chk.crewTitles", "chk.weatherWindow");
  if (input.displacementT === undefined || input.displacementT >= H.massCheckT) checks.push("chk.massReal");
  checks.push("chk.siteAccess");

  const steps: NextStepId[] = ["ns.gatherDocs"];
  if (input.displacementT === undefined || input.beamM === undefined) steps.push("ns.confirmDims");
  steps.push("ns.checkInsurance");
  if (input.flexible !== true) steps.push("ns.flexibleDates");
  if (anyAccess(input, (a) => a === "yard" || a === "unknown")) steps.push("ns.siteVisit");
  if (convoy !== false) steps.push("ns.exceptionalStudy");
  steps.push("ns.request");

  let lead: Lead;
  if (convoy === true || recommended === "cargoTransport" || recommended === null || unknownCount(input) >= 3) {
    lead = "toDefine";
  } else if (complexity.level === "high" || (input.distanceBand === "long" && input.season === "low")) {
    lead = "long";
  } else if (complexity.level === "low" && input.urgency !== "urgent" && convoy === false) {
    lead = "short";
  } else {
    lead = "standard";
  }
  const note = [leadTexts[lead].note];
  if (input.urgency === "urgent") note.push(leadExtraNotes.urgent);
  if (input.flexible === true) note.push(leadExtraNotes.flexible);

  return {
    modes,
    recommended,
    costFactors: costFactors(input, relevant, convoy),
    complexity,
    documents: documents.map((id) => documentTexts[id]),
    checks: checks.map((id) => checkTexts[id]),
    nextSteps: steps.map((id) => nextStepTexts[id]),
    lead: { category: lead, label: leadTexts[lead].label, note: note.join(" ") },
    exceptionalConvoy: convoy,
    pricing: { calibrated: false, message: simulatorNotices.pricing },
  };
}
