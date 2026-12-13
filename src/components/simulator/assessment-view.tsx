"use client";

import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  HelpCircle,
  ListChecks,
  ShieldAlert,
  Truck,
  XCircle,
} from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { applyPrefill } from "@/lib/storage/demo-storage";
import { toPrefill, type Assessment, type CostFactor, type Fit, type Influence, type SimMode, type SimulationInput } from "@/lib/simulator";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import {
  complexityLabels,
  convoyLabels,
  DISCLAIMER,
  fitLabels,
  influenceLabels,
  labelOf,
  boatTypeOptions,
  modeLabels,
  resultTitles,
  PRICING_NOTICE,
} from "./labels";

export type Level = 3 | 4;

export function H({ level, className, children, id, ...rest }: { level: 2 | 3 | 4 | 5; className?: string; children: ReactNode; id?: string; tabIndex?: number; "data-result-heading"?: string }) {
  const Tag = `h${level}` as "h2";
  return <Tag id={id} className={className} {...rest}>{children}</Tag>;
}

const fitIcons: Record<Fit, typeof CheckCircle2> = {
  suitable: CheckCircle2,
  toStudy: HelpCircle,
  poor: AlertTriangle,
  unsuitable: XCircle,
};

const fitStyles: Record<Fit, string> = {
  suitable: "border-sea-700 bg-surface-alt text-ink",
  toStudy: "border-sea-700 border-dashed bg-white text-ink",
  poor: "border-warning-text bg-white text-warning-text",
  unsuitable: "border-danger bg-white text-danger",
};

/** Verdict : icône + libellé (jamais la couleur seule). */
export function FitBadge({ fit, className }: { fit: Fit; className?: string }) {
  const Icon = fitIcons[fit];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-sm font-bold", fitStyles[fit], className)}>
      <Icon aria-hidden className="size-4 shrink-0" />
      {fitLabels[fit]}
    </span>
  );
}

const levels: Record<Influence, number> = { low: 1, medium: 2, strong: 3 };

/** Niveau d'influence : jauge à 3 barres + texte. */
export function InfluenceMeter({ influence }: { influence: Influence }) {
  const n = levels[influence];
  return (
    <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
      <span aria-hidden className="flex items-end gap-0.5">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("w-1.5 rounded-[1px] border border-sea-700", i <= n ? "bg-sea-700" : "bg-transparent")}
            style={{ height: 6 + i * 5 }}
          />
        ))}
      </span>
      {influenceLabels[influence]}
    </span>
  );
}

export function Disclaimer({ className }: { className?: string }) {
  return (
    <p className={cn("flex items-start gap-2 text-sm font-bold", className)}>
      <ShieldAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
      {DISCLAIMER}
    </p>
  );
}

export function PricingNotice() {
  return (
    <div className="flex gap-3 rounded-md border-2 border-sea-700 bg-white p-4 sm:p-5" role="note" aria-label="Tarification">
      <Calculator aria-hidden className="mt-0.5 size-5 shrink-0 text-sea-700" />
      <p className="font-bold text-ink">{PRICING_NOTICE}</p>
    </div>
  );
}

function BulletBlock({ icon: Icon, title, items, level }: { icon: typeof FileText; title: string; items: string[]; level: 3 | 4 | 5 }) {
  if (items.length === 0) return null;
  return (
    <div className="rounded-md border border-sea-700/15 bg-white p-5 break-inside-avoid">
      <H level={level} className="flex items-center gap-2 font-display text-lg font-medium">
        <Icon aria-hidden className="size-5 text-sea-700" />
        {title}
      </H>
      <ul className="mt-3 list-disc space-y-1.5 pl-5">
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

function ModeCard({ mode, fit, reasons, recommended, level }: { mode: SimMode; fit: Fit; reasons: string[]; recommended: boolean; level: 3 | 4 | 5 }) {
  return (
    <li className={cn("flex flex-col gap-3 rounded-md border bg-white p-5 break-inside-avoid", recommended ? "border-2 border-ink shadow-pop" : "border-sea-700/20")}>
      {recommended ? (
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-sea-700">
          <Compass aria-hidden className="size-4" />
          Orientation indicative
        </p>
      ) : null}
      <H level={level} className="font-display text-xl font-medium leading-snug">{modeLabels[mode]}</H>
      <div>
        <FitBadge fit={fit} />
      </div>
      {reasons.length > 0 ? (
        <>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Raisons</p>
          <ul className="list-disc space-y-1.5 pl-5 text-[0.95rem]">
            {reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </>
      ) : null}
    </li>
  );
}

function FactorList({ factors }: { factors: CostFactor[] }) {
  if (factors.length === 0) return <p className="text-muted">Aucun facteur particulier identifié à ce stade.</p>;
  return (
    <ul className="divide-y divide-sea-700/10">
      {factors.map((f) => (
        <li key={f.id} className="grid gap-1 py-3 sm:grid-cols-[1fr_auto] sm:gap-x-6">
          <p className="font-bold">{f.label}</p>
          <div className="sm:row-span-2 sm:text-right">
            <InfluenceMeter influence={f.influence} />
          </div>
          <p className="text-[0.95rem] text-muted">{f.why}</p>
        </li>
      ))}
    </ul>
  );
}

export function boatSummary(input: SimulationInput) {
  const type = labelOf(boatTypeOptions, input.boatType);
  const len = String(input.lengthM).replace(".", ",");
  return `${type}, ${len} m${input.beamM ? `, largeur ${String(input.beamM).replace(".", ",")} m` : ""}`;
}

/** Bilan d'un bateau. `level` : niveau des titres de section (3 seul, 4 dans un lot). */
export function AssessmentSections({
  assessment,
  level = 3,
  showPricing = true,
}: {
  assessment: Assessment;
  level?: Level;
  showPricing?: boolean;
}) {
  const a = assessment;
  const sub = (level + 1) as 4 | 5;
  const uid = useId();
  const convoyKey = String(a.exceptionalConvoy) as keyof typeof convoyLabels;
  return (
    <div className="space-y-10">
      <section aria-labelledby={`${uid}-modes`}>
        <H level={level} id={`${uid}-modes`} className="font-display text-2xl font-medium">
          {resultTitles.modes}
        </H>
        <ul className="mt-5 grid gap-4 lg:grid-cols-3">
          {a.modes.map((m) => (
            <ModeCard key={m.mode} mode={m.mode} fit={m.fit} reasons={m.reasons} recommended={a.recommended === m.mode} level={sub} />
          ))}
        </ul>
      </section>

      <section className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <div className="rounded-md border border-sea-700/15 bg-white p-5 sm:p-6">
          <H level={level} className="font-display text-2xl font-medium">{resultTitles.costFactors}</H>
          <p className="mt-1 text-sm text-muted">Ce qui pèse le plus sur le chiffrage, sans montant à ce stade.</p>
          <div className="mt-3">
            <FactorList factors={a.costFactors} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={level} className="font-display text-2xl font-medium">{resultTitles.complexity}</H>
            <p className="mt-2 inline-flex items-center gap-2 font-bold">
              <Badge tone="sea">{complexityLabels[a.complexity.level]}</Badge>
            </p>
            {a.complexity.reasons.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem]">
                {a.complexity.reasons.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={sub} className="flex items-center gap-2 font-display text-lg font-medium">
              <Clock aria-hidden className="size-5 text-sea-700" />
              {resultTitles.lead}
            </H>
            <p className="mt-2 font-bold">{a.lead.label}</p>
            {a.lead.note ? <p className="mt-1 text-[0.95rem] text-muted">{a.lead.note}</p> : null}
          </div>
          <div className="rounded-md border border-sea-700/15 bg-white p-5">
            <H level={sub} className="flex items-center gap-2 font-display text-lg font-medium">
              <Truck aria-hidden className="size-5 text-sea-700" />
              {resultTitles.convoy}
            </H>
            <p className="mt-2 font-bold">{convoyLabels[convoyKey]}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <BulletBlock icon={FileText} title={resultTitles.documents} items={a.documents} level={level} />
        <BulletBlock icon={ListChecks} title={resultTitles.checks} items={a.checks} level={level} />
        <BulletBlock icon={Compass} title={resultTitles.nextSteps} items={a.nextSteps} level={level} />
      </section>

      {showPricing ? <PricingNotice /> : null}
    </div>
  );
}

/** Lien vers le formulaire : préremplit le brouillon (sessionStorage) avant la navigation. */
export function PrefillLink({ input, recommended, variant = "primary", className }: { input: SimulationInput; recommended: SimMode | null; variant?: "primary" | "secondary"; className?: string }) {
  return (
    <LinkButton
      href="/demande-transfert"
      variant={variant}
      className={className}
      onClick={() => applyPrefill(toPrefill(input, recommended))}
    >
      Transformer en demande de transfert
    </LinkButton>
  );
}
