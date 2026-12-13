"use client";

import { ArrowRight, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ServiceIllustration } from "@/components/brand";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { RadioGroup } from "@/components/ui/field";
import { assess, assessBatch, type BatchInput, type SimulationInput } from "@/lib/simulator";
import { IndividualFlow, ProFlow } from "./flows";
import {
  emptyIndividual,
  emptyPro,
  fromBatchInput,
  fromIndividualInput,
  type IndividualValues,
  type ProValues,
} from "./flow-model";
import { boatSummary } from "./assessment-view";
import { BatchResult, IndividualResult } from "./result-views";
import { clearSimulations, loadSimulations, type SavedSimulation } from "./storage";
import { labelOf, recurrenceOptions } from "./labels";

type Phase =
  | { name: "choice" }
  | { name: "individual" }
  | { name: "pro" }
  | { name: "result"; kind: "individual"; input: SimulationInput }
  | { name: "result"; kind: "batch"; input: BatchInput };

const noop = () => () => {};

/** Le simulateur lit le stockage du navigateur : on ne le monte qu'après hydratation. */
export function SimulatorApp() {
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  if (!hydrated) {
    return (
      <p className="text-muted" role="status">
        Chargement du simulateur…
      </p>
    );
  }
  return <Inner />;
}

function savedLabel(s: SavedSimulation) {
  const date = new Date(s.savedAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  return s.kind === "individual"
    ? `${date} : particulier, ${boatSummary(s.input)}`
    : `${date} : lot de ${s.input.boats.length} bateau${s.input.boats.length > 1 ? "x" : ""}, ${labelOf(recurrenceOptions, s.input.recurrence).toLowerCase()}`;
}

function Inner() {
  const [phase, setPhase] = useState<Phase>({ name: "choice" });
  const [profile, setProfile] = useState("");
  const [choiceError, setChoiceError] = useState("");
  const [ind, setInd] = useState<IndividualValues>(emptyIndividual);
  const [pro, setPro] = useState<ProValues>(emptyPro);
  const [saved, setSaved] = useState<SavedSimulation[]>(() => loadSimulations());
  const [cleared, setCleared] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const choiceRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (phase.name === "result") resultRef.current?.querySelector<HTMLElement>("[data-result-heading]")?.focus();
    else if (phase.name === "choice") choiceRef.current?.focus();
  }, [phase]);

  const individualResult = useMemo(
    () => (phase.name === "result" && phase.kind === "individual" ? assess(phase.input) : null),
    [phase],
  );
  const batchResult = useMemo(
    () => (phase.name === "result" && phase.kind === "batch" ? assessBatch(phase.input) : null),
    [phase],
  );

  const restart = () => {
    setSaved(loadSimulations());
    setCleared(false);
    setInd(emptyIndividual);
    setPro(emptyPro());
    setProfile("");
    setPhase({ name: "choice" });
  };

  if (phase.name === "result" && phase.kind === "individual" && individualResult) {
    return (
      <IndividualResult
        input={phase.input}
        assessment={individualResult}
        headingRef={resultRef}
        onEdit={() => {
          setInd(fromIndividualInput(phase.input));
          setPhase({ name: "individual" });
        }}
        onRestart={restart}
      />
    );
  }
  if (phase.name === "result" && phase.kind === "batch" && batchResult) {
    return (
      <BatchResult
        input={phase.input}
        result={batchResult}
        headingRef={resultRef}
        onEdit={() => {
          setPro(fromBatchInput(phase.input));
          setPhase({ name: "pro" });
        }}
        onRestart={restart}
      />
    );
  }
  if (phase.name === "individual") {
    return (
      <IndividualFlow
        values={ind}
        setValues={setInd}
        onBackToChoice={() => setPhase({ name: "choice" })}
        onComplete={(input) => setPhase({ name: "result", kind: "individual", input })}
      />
    );
  }
  if (phase.name === "pro") {
    return (
      <ProFlow
        values={pro}
        setValues={setPro}
        onBackToChoice={() => setPhase({ name: "choice" })}
        onComplete={(input) => setPhase({ name: "result", kind: "batch", input })}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
        <form
          noValidate
          className="space-y-6 rounded-md border border-sea-700/15 bg-white p-5 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (!profile) {
              setChoiceError("Choisissez un parcours pour continuer.");
              return;
            }
            setPhase(profile === "pro" ? { name: "pro" } : { name: "individual" });
          }}
        >
          <h2 ref={choiceRef} tabIndex={-1} className="font-display text-2xl font-medium outline-none">
            Choisissez votre parcours
          </h2>
          {choiceError ? (
            <div role="alert" className="rounded-md border-2 border-danger bg-white p-4">
              <p className="font-bold text-danger">Veuillez corriger les champs suivants</p>
              <ul className="mt-2 list-disc pl-5">
                <li>
                  <a
                    href="#profile"
                    className="text-danger underline underline-offset-2"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector<HTMLElement>('[name="profile"]')?.focus();
                    }}
                  >
                    {choiceError}
                  </a>
                </li>
              </ul>
            </div>
          ) : null}
          <RadioGroup
            name="profile"
            legend="Votre parcours"
            required
            value={profile}
            onChange={(v) => {
              setProfile(v);
              setChoiceError("");
            }}
            options={[
              { value: "individual", label: "Particulier / acheteur", description: "Un bateau, environ 8 questions sur 4 écrans." },
              { value: "pro", label: "Professionnel", description: "Un lot de bateaux, avec récurrence et sites." },
            ]}
            error={choiceError || undefined}
          />
          <Button type="submit">
            Commencer
            <ArrowRight aria-hidden className="size-4" />
          </Button>
        </form>
        <ServiceIllustration kind="route" decorative className="hidden rounded-md lg:block" />
      </div>

      <Alert kind="info" title="Vos réponses restent sur cet appareil">
        Aucune donnée de contact n&apos;est demandée et rien n&apos;est envoyé. L&apos;enregistrement des simulations est facultatif.
      </Alert>

      <section aria-labelledby="saved-title" className="space-y-3 rounded-md border border-sea-700/15 bg-white p-5">
        <h2 id="saved-title" className="font-display text-xl font-medium">Simulations enregistrées sur cet appareil</h2>
        {saved.length > 0 ? (
          <ul className="divide-y divide-sea-700/10">
            {saved.map((s) => (
              <li key={s.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                <span>{savedLabel(s)}</span>
                <Button
                  variant="secondary"
                  onClick={() => setPhase({ name: "result", kind: s.kind, input: s.input } as Phase)}
                >
                  Rouvrir le bilan
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Aucune simulation enregistrée.</p>
        )}
        <Button
          variant="ghost"
          onClick={() => {
            clearSimulations();
            setSaved([]);
            setCleared(true);
          }}
        >
          <Trash2 aria-hidden className="size-4" />
          Effacer les simulations enregistrées
        </Button>
        <p role="status" className="text-sm text-muted">{cleared ? "Les simulations enregistrées ont été effacées." : ""}</p>
      </section>
    </div>
  );
}
