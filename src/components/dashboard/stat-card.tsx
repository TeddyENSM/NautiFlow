import type { LucideIcon } from "lucide-react";

/** Indicateur chiffré du tableau de bord (élément de liste : libellé + valeur). */
export function StatCard({ label, value, Icon }: { label: string; value: number; Icon: LucideIcon }) {
  return (
    <li className="flex items-start justify-between gap-4 rounded-md border border-sea-700/15 bg-white p-5">
      <div>
        <p className="text-sm font-bold text-muted">{label}</p>
        <p className="mt-2 font-display text-4xl font-medium tabular-nums text-ink">{value}</p>
      </div>
      <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-alt text-sea-700">
        <Icon className="size-5" />
      </span>
    </li>
  );
}
