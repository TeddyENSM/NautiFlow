import { methodLabels } from "@/content/form-options";
import type { DemoRequest } from "@/content/types";
import { formatDate } from "@/components/tracking/format";
import { dashboardLabels as d } from "@/components/tracking/labels";
import { cn } from "@/lib/cn";
import { StatusBadge } from "./status-badge";

/** Tableau des demandes : vrai <table>, défilement horizontal accessible au clavier sur petit écran. */
export function RequestsTable({
  caption,
  requests,
  selectedReference,
  onSelect,
}: {
  caption: string;
  requests: readonly DemoRequest[];
  selectedReference: string | null;
  onSelect: (reference: string) => void;
}) {
  return (
    <div
      role="region"
      aria-label={d.scrollRegion}
      tabIndex={0}
      className="overflow-x-auto rounded-md border border-sea-700/15 bg-white"
    >
      <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface-alt text-ink">
          <tr>
            {([d.columns.reference, d.columns.customer, d.columns.boat, d.columns.route, d.columns.method, d.columns.date, d.columns.status] as const).map(
              (label) => (
                <th key={label} scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-[0.08em]">
                  {label}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {requests.map((r) => {
            const selected = r.reference === selectedReference;
            return (
              <tr
                key={r.reference}
                onClick={() => onSelect(r.reference)}
                className={cn(
                  "cursor-pointer border-t border-sea-700/10 hover:bg-surface",
                  selected && "bg-surface-alt hover:bg-surface-alt",
                )}
              >
                <th scope="row" className="px-4 py-3 text-left font-normal">
                  <button
                    type="button"
                    id={`ouvrir-${r.reference}`}
                    aria-expanded={selected}
                    aria-controls="fiche-bateau"
                    aria-label={d.openSheet(r.reference)}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect(r.reference);
                    }}
                    className="min-h-11 rounded-sm font-bold tabular-nums text-sea-700 underline underline-offset-4 hover:text-ink"
                  >
                    {r.reference}
                  </button>
                </th>
                <td className="px-4 py-3">{r.customerLabel}</td>
                <td className="px-4 py-3">
                  <span className="font-bold">{r.boat.name}</span>
                  <span className="block text-muted">{`${r.boat.lengthM.toLocaleString("fr-FR")} m`}</span>
                </td>
                <td className="px-4 py-3">{`${r.departurePort} → ${r.arrivalPort}`}</td>
                <td className="px-4 py-3">{methodLabels[r.method]}</td>
                <td className="whitespace-nowrap px-4 py-3">{formatDate(r.requestedDate)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={r.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
