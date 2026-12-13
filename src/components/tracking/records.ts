import { exampleReference, getDemoRequest } from "@/content/demo-data";
import { boatTypeOptions, methodLabels } from "@/content/form-options";
import type { TransferMethodValue, TransferStatusValue } from "@/content/types";
import type { DateFlexibility, StoredDemoRequest } from "@/types/domain";
import { formatMeters, labelOf } from "./format";

/** Vue commune d'une mission fictive (données de démonstration ou demande simulée locale). */
export type TrackingRecord = {
  reference: string;
  source: "example" | "demo" | "local";
  status: TransferStatusValue;
  customer?: string;
  boat: string;
  departurePort: string;
  arrivalPort: string;
  method: TransferMethodValue;
  methodLabel: string;
  requestedDate?: string;
  flexibility?: DateFlexibility;
  createdAt: string;
  note?: string;
};

export function findTrackingRecord(reference: string, stored: readonly StoredDemoRequest[]): TrackingRecord | undefined {
  const demo = getDemoRequest(reference);
  if (demo) {
    return {
      reference: demo.reference,
      source: demo.reference === exampleReference ? "example" : "demo",
      status: demo.status,
      customer: demo.customerLabel,
      boat: `${demo.boat.name}, ${labelOf(boatTypeOptions, demo.boat.type).toLowerCase()}, ${formatMeters(demo.boat.lengthM)}`,
      departurePort: demo.departurePort,
      arrivalPort: demo.arrivalPort,
      method: demo.method,
      methodLabel: methodLabels[demo.method],
      requestedDate: demo.requestedDate,
      flexibility: demo.flexibility,
      createdAt: demo.createdAt,
      note: demo.note,
    };
  }
  const local = stored.find((r) => r.reference === reference);
  if (!local) return undefined;
  return {
    reference: local.reference,
    source: "local",
    status: local.status,
    boat: `${labelOf(boatTypeOptions, local.boat.type)}, ${formatMeters(local.boat.length)}`,
    departurePort: local.departurePort,
    arrivalPort: local.arrivalPort,
    method: local.preferredTransferMethod,
    methodLabel: methodLabels[local.preferredTransferMethod],
    requestedDate: local.requestedDate,
    flexibility: local.flexibility,
    createdAt: local.createdAt,
  };
}
