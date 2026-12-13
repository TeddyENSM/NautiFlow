"use client";

import { ArrowLeft, ArrowRight, Gauge } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export type Errors = Record<string, string>;

/** Cadre commun des parcours : progression, titre d'étape (focus), résumé d'erreurs, navigation. */
export function WizardShell({
  label,
  steps,
  step,
  errors,
  onBack,
  onNext,
  nextLabel,
  children,
}: {
  label: string;
  steps: ReadonlyArray<{ id: string; title: string }>;
  step: number;
  errors: Errors;
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
  children: ReactNode;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const total = steps.length;
  const keys = Object.keys(errors);

  useEffect(() => {
    if (keys.length > 0) summaryRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [errors]);

  useEffect(() => {
    if (Object.keys(errors).length === 0) headingRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const focusField = (name: string) => document.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();

  return (
    <div className="space-y-6">
      <nav aria-label={`Progression : ${label}`}>
        <ol className={cn("grid gap-2", total === 3 ? "grid-cols-3" : "grid-cols-4")}>
          {steps.map((s, i) => {
            const n = i + 1;
            const state = n < step ? "done" : n === step ? "current" : "todo";
            return (
              <li key={s.id} aria-current={state === "current" ? "step" : undefined} className="flex flex-col gap-1">
                <span aria-hidden className={cn("h-1.5 rounded-full", state === "todo" ? "bg-sea-700/20" : "bg-sea-700")} />
                <span className={cn("text-xs sm:text-sm", state === "current" ? "font-bold text-ink" : "text-muted")}>
                  <span className="sr-only">
                    {state === "done" ? "Étape terminée : " : state === "current" ? "Étape en cours : " : "Étape à venir : "}
                  </span>
                  <span aria-hidden className="mr-1 font-bold">{n}</span>
                  <span className="hidden sm:inline">{s.title}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
        className="space-y-6 rounded-md border border-sea-700/15 bg-white p-5 sm:p-8"
      >
        <div>
          <p className="flex items-center gap-2 text-sm text-muted" aria-hidden>
            <Gauge className="size-4" />
            Étape {step} sur {total}
          </p>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-medium outline-none">
            <span className="sr-only">Étape {step} sur {total} : </span>
            {steps[step - 1]?.title}
          </h2>
        </div>

        {keys.length > 0 ? (
          <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border-2 border-danger bg-white p-4 outline-none">
            <p className="font-bold text-danger">Veuillez corriger les champs suivants</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {keys.map((k) => (
                <li key={k}>
                  <a
                    href={`#${k}`}
                    className="text-danger underline underline-offset-2"
                    onClick={(ev) => {
                      ev.preventDefault();
                      focusField(k);
                    }}
                  >
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {children}

        <div className="flex flex-col-reverse gap-3 border-t border-sea-700/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="secondary" onClick={onBack}>
            <ArrowLeft aria-hidden className="size-4" />
            Retour
          </Button>
          <Button type="submit">
            {nextLabel ?? "Suivant"}
            <ArrowRight aria-hidden className="size-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
