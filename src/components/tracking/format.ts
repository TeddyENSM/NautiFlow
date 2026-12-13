const dateFormat = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

/** « 2027-04-15 » -> « 15 avril 2027 ». Stable entre serveur et client (UTC). */
export function formatDate(iso: string | undefined): string {
  if (!iso) return "Non précisée";
  const date = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? "Non précisée" : dateFormat.format(date);
}

export function formatMeters(value: number | undefined): string {
  return value === undefined ? "Non précisé" : `${numberFormat.format(value)} m`;
}

export function formatTonnes(value: number | undefined): string {
  return value === undefined ? "Non précisé" : `${numberFormat.format(value)} t`;
}

export function labelOf(options: ReadonlyArray<{ value: string; label: string }>, value: string | undefined): string {
  return options.find((o) => o.value === value)?.label ?? "Non précisé";
}
