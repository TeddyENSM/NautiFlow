import { pages } from "@/content/site-content";

const { compare } = pages.services;

export function ComparisonTable() {
  return (
    <div className="relative overflow-x-auto rounded-md border border-sea-700/15 bg-white" tabIndex={0} role="region" aria-label={compare.title}>
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <caption className="sr-only">{compare.title}</caption>
        <thead className="bg-surface-alt">
          <tr>
            {compare.columns.map((c) => (
              <th key={c} scope="col" className="px-4 py-3 font-bold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compare.rows.map((row) => (
            <tr key={row[0]} className="border-t border-sea-700/10">
              <th scope="row" className="px-4 py-3 font-bold">
                {row[0]}
              </th>
              {row.slice(1).map((cell) => (
                <td key={cell} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
