"use client";

import { CircleCheck, ClipboardList, Hourglass, Ship } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SelectField } from "@/components/ui/field";
import { statusLabels } from "@/content/form-options";
import { espaceProDemo } from "@/content/site-content";
import type { DemoRequest, TransferStatusValue } from "@/content/types";
import { formatDate } from "@/components/tracking/format";
import { dashboardLabels as d } from "@/components/tracking/labels";
import { BoatSheet } from "./boat-sheet";
import { RequestsTable } from "./requests-table";
import { StatCard } from "./stat-card";
import { StatusBadge } from "./status-badge";

type Stats = { total: number; preparing: number; inProgress: number; completed: number };

const STATUS_ORDER = Object.keys(statusLabels) as TransferStatusValue[];

function countBy(requests: readonly DemoRequest[], pick: (r: DemoRequest) => string) {
  const counts = new Map<string, number>();
  for (const r of requests) counts.set(pick(r), (counts.get(pick(r)) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
}

/** Tableau de bord fictif : indicateurs, filtre par statut, tableau, fiche bateau, historique, trajets. */
export function RequestsDashboard({ requests, stats }: { requests: readonly DemoRequest[]; stats: Stats }) {
  const [filter, setFilter] = useState<"all" | TransferStatusValue>("all");
  const [selectedReference, setSelectedReference] = useState<string | null>(null);

  const sheetHeading = useRef<HTMLHeadingElement>(null);
  /** Quoi faire du focus au prochain changement de sélection. */
  const pendingFocus = useRef<{ type: "sheet" } | { type: "trigger"; id: string } | null>(null);

  const shown = useMemo(() => (filter === "all" ? requests : requests.filter((r) => r.status === filter)), [filter, requests]);
  const selected = requests.find((r) => r.reference === selectedReference) ?? null;
  const history = useMemo(
    () =>
      requests
        .filter((r) => r.status === "completed" || r.status === "cancelled")
        .sort((a, b) => b.requestedDate.localeCompare(a.requestedDate)),
    [requests],
  );
  const departures = useMemo(() => countBy(requests, (r) => r.departurePort), [requests]);
  const arrivals = useMemo(() => countBy(requests, (r) => r.arrivalPort), [requests]);

  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target.type === "sheet") sheetHeading.current?.focus();
    else document.getElementById(target.id)?.focus();
  }, [selectedReference]);

  const select = (reference: string) => {
    if (reference === selectedReference) {
      sheetHeading.current?.focus();
      return;
    }
    pendingFocus.current = { type: "sheet" };
    setSelectedReference(reference);
  };
  const close = () => {
    if (selectedReference) pendingFocus.current = { type: "trigger", id: `ouvrir-${selectedReference}` };
    setSelectedReference(null);
  };

  const statusOptions = [
    { value: "all", label: d.allStatuses },
    ...STATUS_ORDER.map((status) => ({ value: status, label: statusLabels[status] })),
  ];

  return (
    <div className="grid gap-10">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={espaceProDemo.statLabels.total} value={stats.total} Icon={ClipboardList} />
        <StatCard label={espaceProDemo.statLabels.preparing} value={stats.preparing} Icon={Hourglass} />
        <StatCard label={espaceProDemo.statLabels.inProgress} value={stats.inProgress} Icon={Ship} />
        <StatCard label={espaceProDemo.statLabels.completed} value={stats.completed} Icon={CircleCheck} />
      </ul>

      <section aria-labelledby="demandes-titre" className="grid gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="demandes-titre" className="font-display text-2xl font-medium md:text-3xl">
            {espaceProDemo.tableTitle}
          </h2>
          <SelectField
            id="filtre-statut"
            label={d.filterLabel}
            value={filter}
            options={statusOptions}
            onChange={(event) => setFilter(event.target.value as "all" | TransferStatusValue)}
            className="w-full sm:w-72"
          />
        </div>
        <p role="status" className="text-sm text-muted">
          {d.count(shown.length, requests.length)}
        </p>
        {shown.length === 0 ? (
          <p className="rounded-md border border-sea-700/15 bg-white p-6">{d.emptyFilter}</p>
        ) : (
          <RequestsTable
            caption={espaceProDemo.tableTitle}
            requests={shown}
            selectedReference={selectedReference}
            onSelect={select}
          />
        )}
      </section>

      {selected ? (
        <BoatSheet request={selected} headingRef={sheetHeading} onClose={close} />
      ) : (
        <p className="rounded-md border border-dashed border-sea-500 p-6 text-muted">{d.sheetHint}</p>
      )}

      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="historique-titre" className="grid content-start gap-4">
          <h2 id="historique-titre" className="font-display text-2xl font-medium">
            {espaceProDemo.historyTitle}
          </h2>
          <p className="text-sm text-muted">{d.historyHint}</p>
          {history.length === 0 ? (
            <p>{d.historyEmpty}</p>
          ) : (
            <ol className="grid gap-3">
              {history.map((r) => (
                <li key={r.reference} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-sea-700/15 bg-white p-4">
                  <div>
                    <p className="font-bold">{r.boat.name}</p>
                    <p className="text-sm text-muted">
                      {`${r.departurePort} → ${r.arrivalPort} · ${formatDate(r.requestedDate)}`}
                    </p>
                  </div>
                  <StatusBadge status={r.status} />
                </li>
              ))}
            </ol>
          )}
        </section>

        <section aria-labelledby="trajets-titre" className="grid content-start gap-4">
          <h2 id="trajets-titre" className="font-display text-2xl font-medium">
            {espaceProDemo.routesTitle}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <PortList title={d.departures} entries={departures} />
            <PortList title={d.arrivals} entries={arrivals} />
          </div>
        </section>
      </div>
    </div>
  );
}

function PortList({ title, entries }: { title: string; entries: Array<[string, number]> }) {
  return (
    <div className="rounded-md border border-sea-700/15 bg-white p-4">
      <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-muted">{title}</h3>
      <ul className="grid gap-2">
        {entries.map(([port, count]) => (
          <li key={port} className="flex items-baseline justify-between gap-3">
            <span>{port}</span>
            <span className="shrink-0 whitespace-nowrap text-sm tabular-nums text-muted">{d.requestsCount(count)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
