"use client";

import { Pencil, Printer, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Pattern } from "@/components/brand";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "@/components/ui/field";
import type { Assessment, BatchAssessment, BatchInput, Fit, SimMode, SimulationInput } from "@/lib/simulator";
import {
  AssessmentSections,
  boatSummary,
  Disclaimer,
  FitBadge,
  PrefillLink,
  PricingNotice,
  H,
} from "./assessment-view";
import { complexityLabels, DISCLAIMER, fitLabels, labelOf, modeLabels, recurrenceOptions, resultTitles } from "./labels";
import { saveSimulation, type SavedSimulation } from "./storage";
import { SIM_MODES } from "@/lib/simulator";

/** Règles d'impression : on masque le chrome du site, on garde le bilan, on évite les coupures dans les blocs. */
const PRINT_CSS = `
@media print {
  @page { margin: 14mm; }
  header, footer, [data-print-hide] { display: none !important; }
  body { background: #fff !important; font-size: 11pt; }
  [data-print-root] { padding: 0 !important; }
  [data-print-dark] { background: #fff !important; color: #092333 !important; border: 1px solid #092333; }
  [data-print-dark] * { color: #092333 !important; }
  a { text-decoration: none; color: inherit; }
  section, li, table { break-inside: avoid; }
}
`;

function PrintHeader() {
  const date = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="mb-6 hidden items-center justify-between border-b border-ink pb-3 print:flex">
      <Logo variant="horizontal" tone="mono" className="text-2xl text-ink" />
      <p className="text-sm">Bilan d&apos;orientation, édité le {date}</p>
    </div>
  );
}

function PrintFooter() {
  return (
    <p className="fixed inset-x-0 bottom-0 hidden border-t border-ink bg-white pt-2 text-center text-xs font-bold print:block">
      {DISCLAIMER}. Prototype de projet entrepreneurial, données fictives.
    </p>
  );
}

function SaveBox({ entry }: { entry: Omit<SavedSimulation, "id" | "savedAt"> }) {
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <div data-print-hide className="rounded-md border border-sea-700/15 bg-surface-alt p-4">
      <CheckboxField
        id="persist"
        label="Enregistrer cette simulation sur cet appareil (facultatif)"
        checked={checked}
        onChange={(e) => {
          setChecked(e.target.checked);
          if (e.target.checked) {
            setMessage(saveSimulation(entry) ? "Simulation enregistrée sur cet appareil. Aucune donnée de contact n'est conservée." : "Enregistrement impossible : le stockage du navigateur est indisponible.");
          } else setMessage("");
        }}
      />
      <p role="status" className="text-sm text-muted">{message}</p>
    </div>
  );
}

function Actions({ onEdit, onRestart, cta }: { onEdit: () => void; onRestart: () => void; cta?: React.ReactNode }) {
  return (
    <div data-print-hide className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {cta}
      <Button variant="secondary" onClick={() => window.print()}>
        <Printer aria-hidden className="size-4" />
        Imprimer le bilan
      </Button>
      <Button variant="ghost" onClick={onEdit}>
        <Pencil aria-hidden className="size-4" />
        Modifier mes réponses
      </Button>
      <Button variant="ghost" onClick={onRestart}>
        <RotateCcw aria-hidden className="size-4" />
        Recommencer
      </Button>
    </div>
  );
}

function Hero({ title, summary, children }: { title: string; summary: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header data-on-dark data-print-dark className="relative overflow-hidden rounded-md bg-ink p-6 text-surface sm:p-8">
      <Pattern kind="isobathes" className="absolute inset-0 text-sea-500/20" />
      <div className="relative space-y-4">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-sea-300">Résultat</p>
        <H level={2} tabIndex={-1} data-result-heading="" className="font-display text-3xl font-medium outline-none sm:text-4xl">{title}</H>
        <div className="text-lg text-surface/90">{summary}</div>
        {children}
        <Disclaimer className="border-t border-surface/20 pt-4 text-surface" />
      </div>
    </header>
  );
}

export function IndividualResult({
  input,
  assessment,
  headingRef,
  onEdit,
  onRestart,
}: {
  input: SimulationInput;
  assessment: Assessment;
  headingRef: React.RefObject<HTMLDivElement | null>;
  onEdit: () => void;
  onRestart: () => void;
}) {
  const rec = assessment.recommended;
  return (
    <div ref={headingRef} className="space-y-8">
      <style>{PRINT_CSS}</style>
      <PrintHeader />
      <Hero
        title="Bilan d'orientation"
        summary={
          <>
            <p>{boatSummary(input)}</p>
            <p className="mt-2 font-bold">
              {rec ? <>Orientation indicative : {modeLabels[rec]}</> : "Aucune orientation unique à ce stade : l'étude technique tranchera."}
            </p>
          </>
        }
      />
      <Actions onEdit={onEdit} onRestart={onRestart} cta={<PrefillLink input={input} recommended={rec} />} />
      <AssessmentSections assessment={assessment} />
      <SaveBox entry={{ kind: "individual", input }} />
      <Actions onEdit={onEdit} onRestart={onRestart} cta={<PrefillLink input={input} recommended={rec} />} />
      <Disclaimer className="text-ink" />
      <PrintFooter />
    </div>
  );
}

function FitCount({ fit, count }: { fit: Fit; count: number }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-sea-700/10 py-2 last:border-0">
      <FitBadge fit={fit} />
      <span className="font-display text-2xl tabular-nums" aria-label={`${count} bateau${count > 1 ? "x" : ""} : ${fitLabels[fit]}`}>
        {count}
      </span>
    </li>
  );
}

function fitFor(a: Assessment, mode: SimMode): Fit {
  return a.modes.find((m) => m.mode === mode)?.fit ?? "toStudy";
}

export function BatchResult({
  input,
  result,
  headingRef,
  onEdit,
  onRestart,
}: {
  input: BatchInput;
  result: BatchAssessment;
  headingRef: React.RefObject<HTMLDivElement | null>;
  onEdit: () => void;
  onRestart: () => void;
}) {
  const s = result.summary;
  const fits: Fit[] = ["suitable", "toStudy", "poor", "unsuitable"];
  const inputOf = (id: string) => input.boats.find((b) => b.id === id);
  return (
    <div ref={headingRef} className="space-y-10">
      <style>{PRINT_CSS}</style>
      <PrintHeader />
      <Hero
        title="Bilan d'orientation du lot"
        summary={
          <p>
            {s.count} bateau{s.count > 1 ? "x" : ""}, {labelOf(recurrenceOptions, input.recurrence).toLowerCase()}
            {input.sites.length ? `, ${input.sites.length} site${input.sites.length > 1 ? "s" : ""}` : ""}.
          </p>
        }
      />
      <Actions onEdit={onEdit} onRestart={onRestart} />

      <section aria-labelledby="synthese-lot" className="space-y-6">
        <H level={3} id="synthese-lot" className="font-display text-2xl font-medium">{resultTitles.batchSummary}</H>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={4} className="font-display text-lg font-medium">Verdicts les plus favorables</H>
            <p className="mt-1 text-sm text-muted">Nombre de bateaux par meilleur verdict.</p>
            <ul className="mt-2">
              {fits.map((f) => (
                <FitCount key={f} fit={f} count={s.byFit[f]} />
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={4} className="font-display text-lg font-medium">Orientation par mode</H>
            <p className="mt-1 text-sm text-muted">Nombre de bateaux orientés vers chaque mode.</p>
            <ul className="mt-2">
              {SIM_MODES.map((m) => (
                <li key={m} className="flex items-center justify-between gap-3 border-b border-sea-700/10 py-3 last:border-0">
                  <span className="font-bold">{modeLabels[m]}</span>
                  <span className="font-display text-2xl tabular-nums">{s.recommendedModes[m]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={4} className="font-display text-lg font-medium">Complexité dominante</H>
            <p className="mt-3 font-display text-2xl">{complexityLabels[s.dominantComplexity]}</p>
            {s.recurrenceNote ? <p className="mt-3 text-[0.95rem] text-muted">{s.recurrenceNote}</p> : null}
          </div>
        </div>
        {s.points.length > 0 ? (
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={4} className="font-display text-lg font-medium">Points d&apos;attention du lot</H>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              {s.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div>
          <p id="table-caption" className="sr-only">Comparatif des modes pour chaque bateau du lot</p>
          <div
            role="region"
            aria-labelledby="table-caption"
            tabIndex={0}
            className="overflow-x-auto rounded-md border border-sea-700/15 bg-white"
          >
            <table className="w-full min-w-[44rem] border-collapse text-left text-[0.95rem]">
              <caption className="p-4 text-left font-display text-lg font-medium">Comparatif par bateau</caption>
              <thead className="bg-surface-alt">
                <tr>
                  <th scope="col" className="p-3 font-bold">Bateau</th>
                  {SIM_MODES.map((m) => (
                    <th key={m} scope="col" className="p-3 font-bold">{modeLabels[m]}</th>
                  ))}
                  <th scope="col" className="p-3 font-bold">Complexité</th>
                </tr>
              </thead>
              <tbody>
                {result.perBoat.map((b, i) => (
                  <tr key={b.id} className="border-t border-sea-700/10">
                    <th scope="row" className="p-3 font-bold">
                      <a href={`#bateau-${b.id}`} className="underline underline-offset-2">{b.label || `Bateau ${i + 1}`}</a>
                    </th>
                    {SIM_MODES.map((m) => (
                      <td key={m} className="p-3">
                        <FitBadge fit={fitFor(b.assessment, m)} />
                      </td>
                    ))}
                    <td className="p-3">{complexityLabels[b.assessment.complexity.level]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PricingNotice />

      <section aria-labelledby="detail-bateaux" className="space-y-10">
        <H level={3} id="detail-bateaux" className="font-display text-2xl font-medium">{resultTitles.perBoat}</H>
        {result.perBoat.map((b, i) => {
          const bi = inputOf(b.id);
          return (
            <article key={b.id} id={`bateau-${b.id}`} aria-labelledby={`bateau-${b.id}-t`} className="space-y-6 rounded-md border border-sea-700/20 p-4 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <H level={4} id={`bateau-${b.id}-t`} className="font-display text-xl font-medium">{b.label || `Bateau ${i + 1}`}</H>
                  {bi ? <p className="text-muted">{boatSummary(bi)}</p> : null}
                </div>
                {bi ? <PrefillLink input={bi} recommended={b.assessment.recommended} variant="secondary" className="print:hidden" /> : null}
              </div>
              <AssessmentSections assessment={b.assessment} level={4} showPricing={false} />
            </article>
          );
        })}
      </section>

      <SaveBox entry={{ kind: "batch", input }} />
      <Actions onEdit={onEdit} onRestart={onRestart} />
      <Disclaimer className="text-ink" />
      <PrintFooter />
    </div>
  );
}

