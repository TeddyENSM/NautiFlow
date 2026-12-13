import { X } from "lucide-react";
import type { KeyboardEvent, Ref } from "react";
import { Button } from "@/components/ui/button";
import { boatTypeOptions, flexibilityOptions, methodLabels, seaworthyOptions } from "@/content/form-options";
import { espaceProDemo } from "@/content/site-content";
import type { DemoRequest } from "@/content/types";
import { formatDate, formatMeters, formatTonnes, labelOf } from "@/components/tracking/format";
import { dashboardLabels as d } from "@/components/tracking/labels";
import { TrackingTimeline } from "@/components/tracking/tracking-timeline";
import { StatusBadge } from "./status-badge";

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-[0.08em] text-muted">{label}</dt>
      <dd className="mt-1 font-bold">{value}</dd>
    </div>
  );
}

/** Fiche bateau d'une demande sélectionnée. Échap ou « Fermer » rend le focus à la ligne d'origine. */
export function BoatSheet({
  request,
  headingRef,
  onClose,
}: {
  request: DemoRequest;
  headingRef: Ref<HTMLHeadingElement>;
  onClose: () => void;
}) {
  const { boat } = request;
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") onClose();
  };
  return (
    <section
      id="fiche-bateau"
      aria-labelledby="fiche-bateau-titre"
      onKeyDown={onKeyDown}
      className="grid gap-8 rounded-md border border-sea-700/15 bg-white p-6 md:p-8"
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="grid gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{espaceProDemo.boatCardTitle}</p>
          <h3
            id="fiche-bateau-titre"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-2xl font-medium outline-offset-4 md:text-3xl"
          >
            {boat.name}
          </h3>
          <p className="text-sm text-muted">
            <span className="tabular-nums">{request.reference}</span>
            {` · ${request.customerLabel}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={request.status} />
          <Button variant="secondary" onClick={onClose}>
            <X aria-hidden className="size-4" />
            {d.sheetClose}
          </Button>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <dl className="grid content-start gap-x-6 gap-y-4 sm:grid-cols-2">
          <Item label={d.boatFields.type} value={labelOf(boatTypeOptions, boat.type)} />
          <Item label={d.boatFields.length} value={formatMeters(boat.lengthM)} />
          <Item label={d.boatFields.beam} value={formatMeters(boat.beamM)} />
          <Item label={d.boatFields.draft} value={formatMeters(boat.draftM)} />
          <Item label={d.boatFields.displacement} value={formatTonnes(boat.displacementT)} />
          <Item label={d.boatFields.propulsion} value={boat.propulsion} />
          <Item label={d.boatFields.seaworthy} value={labelOf(seaworthyOptions, boat.seaworthy)} />
        </dl>
        <dl className="grid content-start gap-x-6 gap-y-4 sm:grid-cols-2">
          <Item label={d.transferFields.departure} value={request.departurePort} />
          <Item label={d.transferFields.arrival} value={request.arrivalPort} />
          <Item label={d.transferFields.method} value={methodLabels[request.method]} />
          <Item label={d.transferFields.date} value={formatDate(request.requestedDate)} />
          <Item label={d.transferFields.flexibility} value={labelOf(flexibilityOptions, request.flexibility)} />
          <Item label={d.transferFields.createdAt} value={formatDate(request.createdAt)} />
        </dl>
      </div>

      {request.note ? <p className="text-sm text-muted">{request.note}</p> : null}

      {request.status === "cancelled" ? null : (
        <div>
          <h4 className="mb-4 font-display text-lg font-medium">{d.sheetStatusTitle}</h4>
          <TrackingTimeline status={request.status} compact />
        </div>
      )}
    </section>
  );
}
