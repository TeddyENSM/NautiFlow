import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@/content/types";

/** Accordéon natif (details/summary) : fonctionne sans JavaScript. */
export function FaqList({ entries }: { entries: readonly FaqEntry[] }) {
  return (
    <div className="space-y-3">
      {entries.map((e) => (
        <details key={e.id} id={e.id} className="group rounded-md border border-sea-700/15 bg-white">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
            <span>
              <span className="block text-xs font-bold uppercase tracking-[0.1em] text-muted">{e.theme}</span>
              {e.question}
            </span>
            <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-3 border-t border-sea-700/10 px-5 py-4">
            {e.answer.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
