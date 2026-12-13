import { Check } from "lucide-react";
import { trackingSteps, trackingStepIndex } from "@/content/demo-data";
import type { TransferStatusValue } from "@/content/types";
import { cn } from "@/lib/cn";
import { trackingLabels } from "./labels";

/**
 * Frise d'avancement d'une mission (6 étapes). Liste ordonnée : l'état de chaque
 * étape est écrit en texte, l'étape courante porte aria-current="step".
 * Verticale sur mobile, horizontale dès `lg` (sauf `compact`).
 */
export function TrackingTimeline({
  status,
  compact = false,
  className,
}: {
  status: TransferStatusValue;
  compact?: boolean;
  className?: string;
}) {
  const current = trackingStepIndex(status);
  const last = trackingSteps.length - 1;
  const finished = current === last;
  return (
    <ol aria-label={trackingLabels.timelineLabel} className={cn("grid gap-x-4", !compact && "lg:grid-cols-6", className)}>
      {trackingSteps.map((step, i) => {
        const done = current >= 0 && (i < current || finished);
        const isCurrent = i === current;
        const state = done ? trackingLabels.stepDone : isCurrent ? trackingLabels.stepCurrent : trackingLabels.stepUpcoming;
        const isLast = i === last;
        return (
          <li
            key={step.status}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "relative pb-6 pl-14",
              !compact && "lg:pb-0 lg:pl-0 lg:pt-14",
              !isLast &&
                "after:absolute after:left-5 after:top-11 after:bottom-1 after:border-l-2",
              !isLast &&
                !compact &&
                "lg:after:-right-4 lg:after:bottom-auto lg:after:left-14 lg:after:top-5 lg:after:border-l-0 lg:after:border-t-2",
              !isLast && (done && !isCurrent ? "after:border-solid after:border-sea-600" : "after:border-dashed after:border-sea-500/60"),
              isLast && "pb-0",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-0 top-0 inline-flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums",
                done
                  ? "border-sea-700 bg-sea-700 text-surface"
                  : isCurrent
                    ? "border-accent bg-accent text-ink ring-4 ring-accent/30"
                    : "border-sea-500 bg-white text-muted",
              )}
            >
              {done ? <Check className="size-5" /> : i + 1}
            </span>
            <p className="font-display text-base font-semibold leading-snug text-ink">{step.label}</p>
            <p
              className={cn(
                "mt-0.5 text-xs font-bold uppercase tracking-[0.08em]",
                done ? "text-sea-700" : isCurrent ? "text-ink" : "text-muted",
              )}
            >
              {state}
            </p>
            {!compact ? <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p> : null}
          </li>
        );
      })}
    </ol>
  );
}
