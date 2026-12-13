"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckboxField, RadioGroup, SelectField, TextField } from "@/components/ui/field";
import {
  accessOptions,
  boatTypeOptions,
  distanceOptions,
  individualSteps,
  insuranceOptions,
  mastOptions,
  proSteps,
  recurrenceOptions,
  seaworthyOptions,
  seasonOptions,
  urgencyOptions,
} from "./labels";
import {
  emptyBoat,
  toBatchInput,
  toIndividualInput,
  validateIndividual,
  validatePro,
  type BoatValues,
  type IndividualValues,
  type ProValues,
  type TripValues,
} from "./flow-model";
import { WizardShell, type Errors } from "./wizard-shell";
import type { BatchInput, SimulationInput } from "@/lib/simulator";

/** Champs d'un bateau (dimensions, navigation, mât). `prefix` rend les ids uniques dans un lot. */
function BoatFields({
  v,
  set,
  errors,
  prefix = "",
  withMast = true,
}: {
  v: BoatValues;
  set: (patch: Partial<BoatValues>) => void;
  errors: Errors;
  prefix?: string;
  withMast?: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <SelectField
        id={`${prefix}boatType`}
        label="Type de bateau"
        required
        placeholder="Choisir…"
        options={boatTypeOptions}
        value={v.boatType}
        onChange={(e) => set({ boatType: e.target.value })}
        error={errors[`${prefix}boatType`]}
      />
      <TextField
        id={`${prefix}lengthM`}
        label="Longueur hors-tout (m)"
        required
        inputMode="decimal"
        hint="Exemple : 9,5"
        value={v.lengthM}
        onChange={(e) => set({ lengthM: e.target.value })}
        error={errors[`${prefix}lengthM`]}
      />
      <TextField
        id={`${prefix}beamM`}
        label="Largeur (m), facultatif"
        inputMode="decimal"
        value={v.beamM}
        onChange={(e) => set({ beamM: e.target.value })}
        error={errors[`${prefix}beamM`]}
      />
      <RadioGroup
        className="sm:col-span-2"
        name={`${prefix}seaworthy`}
        legend="Le bateau navigue-t-il ?"
        required
        value={v.seaworthy}
        onChange={(seaworthy) => set({ seaworthy })}
        options={seaworthyOptions}
        error={errors[`${prefix}seaworthy`]}
      />
      {withMast ? (
        <RadioGroup
          className="sm:col-span-2"
          name={`${prefix}mast`}
          legend="Le mât est-il dressé ?"
          required
          value={v.mast}
          onChange={(mast) => set({ mast })}
          options={mastOptions}
          error={errors[`${prefix}mast`]}
        />
      ) : null}
    </div>
  );
}

function CalendarFields({ v, set }: { v: TripValues; set: (patch: Partial<TripValues>) => void }) {
  return (
    <div className="space-y-5">
      <RadioGroup name="season" legend="Période envisagée" value={v.season} onChange={(season) => set({ season })} options={seasonOptions} />
      <RadioGroup name="urgency" legend="Urgence" value={v.urgency} onChange={(urgency) => set({ urgency })} options={urgencyOptions} />
      <RadioGroup name="insurance" legend="Le bateau est-il assuré ?" value={v.insurance} onChange={(insurance) => set({ insurance })} options={insuranceOptions} />
    </div>
  );
}

function AccessFields({ v, set }: { v: TripValues; set: (patch: Partial<TripValues>) => void }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <SelectField id="departureAccess" label="Accès au départ" options={accessOptions} value={v.departureAccess} onChange={(e) => set({ departureAccess: e.target.value })} />
      <SelectField id="arrivalAccess" label="Accès à l'arrivée" options={accessOptions} value={v.arrivalAccess} onChange={(e) => set({ arrivalAccess: e.target.value })} />
    </div>
  );
}

export function IndividualFlow({
  values,
  setValues,
  onBackToChoice,
  onComplete,
}: {
  values: IndividualValues;
  setValues: (fn: (v: IndividualValues) => IndividualValues) => void;
  onBackToChoice: () => void;
  onComplete: (input: SimulationInput) => void;
}) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const patch = (p: Partial<IndividualValues>) => {
    setValues((v) => ({ ...v, ...p }));
    setErrors((prev) => {
      const keys = Object.keys(p);
      if (!keys.some((k) => prev[k])) return prev;
      const next = { ...prev };
      keys.forEach((k) => delete next[k]);
      return next;
    });
  };
  const total = individualSteps.length;

  const next = () => {
    const found = validateIndividual(step, values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setErrors({});
    if (step === total) onComplete(toIndividualInput(values));
    else setStep(step + 1);
  };
  const back = () => {
    setErrors({});
    if (step === 1) onBackToChoice();
    else setStep(step - 1);
  };

  return (
    <WizardShell
      label="parcours particulier"
      steps={individualSteps}
      step={step}
      errors={errors}
      onBack={back}
      onNext={next}
      nextLabel={step === total ? "Voir le bilan" : "Suivant"}
    >
      {step === 1 ? <BoatFields v={values} set={patch} errors={errors} withMast={false} /> : null}
      {step === 2 ? (
        <div className="space-y-5">
          <RadioGroup name="mast" legend="Le mât est-il dressé ?" required value={values.mast} onChange={(mast) => patch({ mast })} options={mastOptions} error={errors.mast} />
          <RadioGroup name="distanceBand" legend="Distance du trajet" required value={values.distanceBand} onChange={(distanceBand) => patch({ distanceBand })} options={distanceOptions} error={errors.distanceBand} />
        </div>
      ) : null}
      {step === 3 ? (
        <div className="space-y-5">
          <AccessFields v={values} set={patch} />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField id="departurePort" label="Port ou site de départ (facultatif)" value={values.departurePort} onChange={(e) => patch({ departurePort: e.target.value })} />
            <TextField id="arrivalPort" label="Port ou site d'arrivée (facultatif)" value={values.arrivalPort} onChange={(e) => patch({ arrivalPort: e.target.value })} />
          </div>
        </div>
      ) : null}
      {step === 4 ? (
        <div className="space-y-5">
          <CalendarFields v={values} set={patch} />
          <CheckboxField id="flexible" label="Mes dates sont flexibles" checked={values.flexible} onChange={(e) => patch({ flexible: e.target.checked })} />
        </div>
      ) : null}
    </WizardShell>
  );
}

export function ProFlow({
  values,
  setValues,
  onBackToChoice,
  onComplete,
}: {
  values: ProValues;
  setValues: (fn: (v: ProValues) => ProValues) => void;
  onBackToChoice: () => void;
  onComplete: (input: BatchInput) => void;
}) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [announce, setAnnounce] = useState("");
  const total = proSteps.length;

  const clear = (keys: string[]) =>
    setErrors((prev) => {
      if (!keys.some((k) => prev[k])) return prev;
      const next = { ...prev };
      keys.forEach((k) => delete next[k]);
      return next;
    });

  const patchBoat = (id: string, p: Partial<BoatValues> & { label?: string }) => {
    setValues((v) => ({ ...v, boats: v.boats.map((b) => (b.id === id ? { ...b, ...p } : b)) }));
    clear(Object.keys(p).map((k) => `${id}-${k}`));
  };
  const patchTrip = (p: Partial<TripValues>) => {
    setValues((v) => ({ ...v, trip: { ...v.trip, ...p } }));
    clear(Object.keys(p));
  };

  const next = () => {
    const found = validatePro(step, values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setErrors({});
    if (step === total) onComplete(toBatchInput(values));
    else setStep(step + 1);
  };
  const back = () => {
    setErrors({});
    if (step === 1) onBackToChoice();
    else setStep(step - 1);
  };

  return (
    <WizardShell
      label="parcours professionnel"
      steps={proSteps}
      step={step}
      errors={errors}
      onBack={back}
      onNext={next}
      nextLabel={step === total ? "Voir le bilan du lot" : "Suivant"}
    >
      {step === 1 ? (
        <div className="space-y-6">
          <RadioGroup
            name="recurrence"
            legend="Fréquence de vos transferts"
            required
            value={values.recurrence}
            onChange={(recurrence) => {
              setValues((v) => ({ ...v, recurrence }));
              clear(["recurrence"]);
            }}
            options={recurrenceOptions}
            error={errors.recurrence}
          />
          <fieldset className="space-y-3">
            <legend className="font-bold">Sites concernés (facultatif)</legend>
            <p className="text-sm text-muted">Chantier, port, concession… Saisie libre, sans coordonnées.</p>
            {values.sites.map((s, i) => (
              <div key={i} className="flex items-end gap-2">
                <TextField
                  className="grow"
                  id={`site-${i}`}
                  label={`Site ${i + 1}`}
                  value={s}
                  onChange={(e) => setValues((v) => ({ ...v, sites: v.sites.map((x, j) => (j === i ? e.target.value : x)) }))}
                />
                {values.sites.length > 1 ? (
                  <Button
                    variant="secondary"
                    aria-label={`Supprimer le site ${i + 1}`}
                    onClick={() => {
                      setValues((v) => ({ ...v, sites: v.sites.filter((_, j) => j !== i) }));
                      setAnnounce(`Site ${i + 1} supprimé.`);
                    }}
                  >
                    <Trash2 aria-hidden className="size-4" />
                  </Button>
                ) : null}
              </div>
            ))}
            <Button
              variant="secondary"
              onClick={() => {
                setValues((v) => ({ ...v, sites: [...v.sites, ""] }));
                setAnnounce("Site ajouté.");
              }}
            >
              <Plus aria-hidden className="size-4" />
              Ajouter un site
            </Button>
          </fieldset>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-6">
          {values.boats.map((b, i) => (
            <fieldset key={b.id} className="space-y-5 rounded-md border border-sea-700/20 p-4 sm:p-5">
              <legend className="px-2 font-display text-lg font-medium">Bateau {i + 1}</legend>
              <TextField
                id={`${b.id}-label`}
                label={`Repère du bateau ${i + 1} (facultatif)`}
                hint="Modèle ou numéro de stock, par exemple. Évitez toute donnée personnelle."
                value={b.label}
                onChange={(e) => patchBoat(b.id, { label: e.target.value })}
              />
              <BoatFields v={b} set={(p) => patchBoat(b.id, p)} errors={errors} prefix={`${b.id}-`} />
              {values.boats.length > 1 ? (
                <Button
                  variant="secondary"
                  aria-label={`Supprimer le bateau ${i + 1}`}
                  onClick={() => {
                    setValues((v) => ({ ...v, boats: v.boats.filter((x) => x.id !== b.id) }));
                    setAnnounce(`Bateau ${i + 1} supprimé.`);
                  }}
                >
                  <Trash2 aria-hidden className="size-4" />
                  Supprimer ce bateau
                </Button>
              ) : null}
            </fieldset>
          ))}
          <Button
            variant="secondary"
            onClick={() => {
              setValues((v) => ({ ...v, boats: [...v.boats, emptyBoat()] }));
              setAnnounce(`Bateau ${values.boats.length + 1} ajouté.`);
            }}
          >
            <Plus aria-hidden className="size-4" />
            Ajouter un bateau
          </Button>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-6">
          <p className="text-sm text-muted">Ces réponses s&apos;appliquent à tous les bateaux du lot.</p>
          <RadioGroup name="distanceBand" legend="Distance du trajet" required value={values.trip.distanceBand} onChange={(distanceBand) => patchTrip({ distanceBand })} options={distanceOptions} error={errors.distanceBand} />
          <AccessFields v={values.trip} set={patchTrip} />
          <CalendarFields v={values.trip} set={patchTrip} />
        </div>
      ) : null}
      <p role="status" className="sr-only">{announce}</p>
    </WizardShell>
  );
}
