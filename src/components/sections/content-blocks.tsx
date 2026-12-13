import { Check } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import type { Section, TextItem } from "@/content/types";
import { cn } from "@/lib/cn";

export function BulletList({ bullets, className }: { bullets: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-2", className)}>
      {bullets.map((b) => (
        <li key={b} className="flex gap-3">
          <Check aria-hidden className="mt-1 size-5 shrink-0 text-sea-600" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function ItemGrid({ items, className }: { items: readonly TextItem[]; className?: string }) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map((it) => (
        <li key={it.title}>
          <Card className="h-full">
            <h3 className="font-display text-lg font-medium">{it.title}</h3>
            <p className="mt-2 text-muted">{it.text}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

/** Rend une liste de sections typées (titre, intro, paragraphes, cartes, puces, note). */
export function ContentSections({ sections, headingLevel = 2 }: { sections: readonly Section[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <div className="divide-y divide-sea-700/10">
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="py-10 first:pt-0 last:pb-0">
          <H id={`${s.id}-t`} className="font-display text-2xl font-medium md:text-3xl">
            {s.title}
          </H>
          {s.intro ? <p className="mt-3 max-w-3xl text-lg">{s.intro}</p> : null}
          {s.paragraphs?.map((p) => (
            <p key={p} className="mt-4 max-w-3xl">
              {p}
            </p>
          ))}
          {s.items ? <ItemGrid items={s.items} className="mt-5" /> : null}
          {s.bullets ? <BulletList bullets={s.bullets} className="mt-5 max-w-3xl" /> : null}
          {s.source ? (
            <p className="mt-4 max-w-3xl text-sm">
              Source :{" "}
              <a href={s.source.href} rel="noopener noreferrer" className="font-bold text-sea-700 underline underline-offset-4">
                {s.source.label}
              </a>
              <span className="text-muted"> (consulté le {s.source.checkedOn.split("-").reverse().join("/")})</span>
            </p>
          ) : null}
          {s.note ? (
            <Alert kind="info" title="À noter" className="mt-5 max-w-3xl">
              {s.note}
            </Alert>
          ) : null}
        </section>
      ))}
    </div>
  );
}

/** Colonne de lecture centrée pour les pages de contenu. */
export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return <Container className={cn("py-12 md:py-16", className)}>{children}</Container>;
}
