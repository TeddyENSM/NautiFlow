"use client";

import { ArrowLeft, ArrowRight, Check, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ChangeEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button, LinkButton } from "@/components/ui/button";
import { RadioGroup, SelectField, TextareaField, TextField } from "@/components/ui/field";
import {
  boatTypeOptions,
  conditionOptions,
  customerTypeOptions,
  flexibilityOptions,
  formBounds,
  formMessages,
  methodLabels,
  propulsionOptions,
  seaworthyOptions,
  transferMethodOptions,
} from "@/content/form-options";
import { pages } from "@/content/site-content";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/cn";
import { generateReference } from "@/lib/reference";
import { clearDraft, loadDraft, saveDemoRequest, saveDraft } from "@/lib/storage/demo-storage";
import {
  emptyValues,
  firstInvalidStep,
  getMethodWarning,
  parsePositiveNumber,
  validateAll,
  validateStep,
  type FieldErrors,
  type FormValues,
} from "@/lib/validation/transfer-request";
import type { BoatType, DateFlexibility, StoredDemoRequest, TransferMethod } from "@/types/domain";
import { ClearDemoDataButton } from "./clear-demo-data-button";

const content = pages.demandeTransfert;
const STEP_COUNT = 5;

type Confirmation = { reference: string; values: FormValues; persisted: boolean };

const noop = () => () => {};

/** Le formulaire dépend du stockage du navigateur : on ne le monte qu'après hydratation. */
export function TransferForm() {
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  if (!hydrated) {
    return (
      <p className="text-muted" role="status">
        Chargement du formulaire…
      </p>
    );
  }
  return <FormInner />;
}

function labelOf(options: ReadonlyArray<{ value: string; label: string }>, value: string) {
  return options.find((o) => o.value === value)?.label ?? "";
}

function toStored(v: FormValues, reference: string): StoredDemoRequest {
  const num = (s: string) => parsePositiveNumber(s) ?? undefined;
  return {
    reference,
    customerType: v.customerType === "professional" ? "professional" : "individual",
    boat: {
      type: v.boatType as BoatType,
      length: num(v.lengthM) ?? 0,
      beam: num(v.beamM),
      draft: num(v.draftM),
      displacement: num(v.displacementT),
      propulsion: v.propulsion || undefined,
      condition: v.condition || undefined,
      seaworthyStatus: v.seaworthy as "yes" | "no" | "uncertain",
    },
    departurePort: v.departurePort.trim(),
    arrivalPort: v.arrivalPort.trim(),
    requestedDate: v.requestedDate || undefined,
    flexibility: (v.flexibility || undefined) as DateFlexibility | undefined,
    preferredTransferMethod: v.method as TransferMethod,
    status: "submitted",
    createdAt: new Date().toISOString(),
  };
}

function FormInner() {
  const [initial] = useState(() => loadDraft());
  const [step, setStep] = useState(initial?.step ?? 1);
  const [values, setValues] = useState<FormValues>(initial?.values ?? emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [restored] = useState(initial !== null);
  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const focusTarget = useRef<"heading" | "summary" | null>(null);

  // Brouillon : sessionStorage, tant que la demande n'est pas envoyée.
  useEffect(() => {
    if (!confirmation) saveDraft({ step, values });
  }, [step, values, confirmation]);

  const hasErrors = Object.keys(errors).length > 0;
  useEffect(() => {
    if (focusTarget.current === "summary") summaryRef.current?.focus();
    else if (focusTarget.current === "heading") headingRef.current?.focus();
    focusTarget.current = null;
  }, [step, errors, confirmation]);

  const set =
    (key: keyof FormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    };

  const setValue = (key: keyof FormValues) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const goTo = (n: number) => {
    setErrors({});
    setStep(n);
    focusTarget.current = "heading";
  };

  const next = () => {
    if (step >= 1 && step <= 4) {
      const found = validateStep(step as 1 | 2 | 3 | 4, values);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        focusTarget.current = "summary";
        return;
      }
    }
    goTo(step + 1);
  };

  const submit = () => {
    const found = validateAll(values);
    const bad = firstInvalidStep(values);
    if (bad) {
      setErrors(found);
      setStep(bad);
      focusTarget.current = "summary";
      return;
    }
    const reference = generateReference();
    const persisted = saveDemoRequest(toStored(values, reference));
    clearDraft();
    setErrors({});
    setConfirmation({ reference, values, persisted });
    focusTarget.current = "heading";
  };

  const reset = () => {
    setValues(emptyValues);
    setErrors({});
    setConfirmation(null);
    setStep(1);
  };

  const focusField = (name: string) => {
    const el = document.querySelector<HTMLElement>(`[name="${name}"]`);
    el?.focus();
  };

  if (confirmation) {
    return <ConfirmationView confirmation={confirmation} headingRef={headingRef} onNew={reset} />;
  }

  const stepTitles = content.steps;
  const currentTitle = stepTitles[step - 1]?.title ?? "";
  const e = errors;
  const warning = getMethodWarning(values);

  return (
    <div className="space-y-6">
      <Alert kind="info" title="Simulation" role="status">
        {formMessages.simulationBefore}
      </Alert>

      {restored ? (
        <p className="text-sm text-muted">
          Votre saisie en cours a été retrouvée dans cet onglet. Elle disparaît à la fermeture de l&apos;onglet ou après
          l&apos;envoi.
        </p>
      ) : null}

      <nav aria-label="Progression du formulaire">
        <ol className="grid grid-cols-5 gap-2">
          {stepTitles.map((s, i) => {
            const n = i + 1;
            const state = n < step ? "done" : n === step ? "current" : "todo";
            return (
              <li
                key={s.id}
                aria-current={state === "current" ? "step" : undefined}
                className="flex flex-col gap-1"
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-1.5 rounded-full",
                    state === "todo" ? "bg-sea-700/20" : "bg-sea-700",
                  )}
                />
                <span
                  className={cn(
                    "text-xs sm:text-sm",
                    state === "current" ? "font-bold text-ink" : "text-muted",
                  )}
                >
                  <span className="sr-only">
                    {state === "done" ? "Étape terminée : " : state === "current" ? "Étape en cours : " : "Étape à venir : "}
                  </span>
                  <span aria-hidden className="mr-1 font-bold">
                    {n}
                  </span>
                  <span className="hidden sm:inline">{s.title}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      <form
        noValidate
        onSubmit={(ev) => {
          ev.preventDefault();
          if (step === STEP_COUNT) submit();
          else next();
        }}
        className="space-y-6 rounded-md border border-sea-700/15 bg-white p-5 sm:p-8"
      >
        <div>
          <p className="text-sm text-muted" aria-hidden>
            Étape {step} sur {STEP_COUNT}
          </p>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-medium outline-none">
            <span className="sr-only">Étape {step} sur {STEP_COUNT} : </span>
            {currentTitle}
          </h2>
        </div>

        {hasErrors ? (
          <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border-2 border-danger bg-white p-4 outline-none">
            <p className="font-bold text-danger">Veuillez corriger les champs suivants</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {Object.entries(errors).map(([key, msg]) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="text-danger underline underline-offset-2"
                    onClick={(ev) => {
                      ev.preventDefault();
                      focusField(key);
                    }}
                  >
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <RadioGroup
              className="sm:col-span-2"
              name="customerType"
              legend="Vous êtes"
              required
              value={values.customerType}
              onChange={setValue("customerType")}
              options={customerTypeOptions}
              error={e.customerType}
            />
            <TextField id="firstName" label="Prénom" required autoComplete="given-name" value={values.firstName} onChange={set("firstName")} error={e.firstName} />
            <TextField id="lastName" label="Nom" required autoComplete="family-name" value={values.lastName} onChange={set("lastName")} error={e.lastName} />
            {values.customerType === "professional" ? (
              <TextField
                id="companyName"
                label="Entreprise"
                required
                autoComplete="organization"
                className="sm:col-span-2"
                value={values.companyName}
                onChange={set("companyName")}
                error={e.companyName}
              />
            ) : null}
            <TextField id="email" type="email" label="Adresse e-mail" required autoComplete="email" value={values.email} onChange={set("email")} error={e.email} />
            <TextField id="phone" type="tel" label="Téléphone (facultatif)" autoComplete="tel" value={values.phone} onChange={set("phone")} error={e.phone} />
            <p className="text-sm text-muted sm:col-span-2">
              Vos coordonnées ne sont conservées que dans cet onglet pendant la saisie. Elles ne sont ni envoyées, ni
              enregistrées durablement.
            </p>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <SelectField id="boatType" label="Type de bateau" required placeholder="Choisir…" options={boatTypeOptions} value={values.boatType} onChange={set("boatType")} error={e.boatType} />
            <TextField id="boatName" label="Nom du bateau (facultatif)" value={values.boatName} onChange={set("boatName")} error={e.boatName} />
            <TextField id="lengthM" label="Longueur (m)" required inputMode="decimal" hint={formMessages.helpUnits.length} value={values.lengthM} onChange={set("lengthM")} error={e.lengthM} />
            <TextField id="beamM" label="Largeur (m)" inputMode="decimal" hint={formMessages.helpUnits.beam} value={values.beamM} onChange={set("beamM")} error={e.beamM} />
            <TextField id="draftM" label="Tirant d'eau (m)" inputMode="decimal" hint={formMessages.helpUnits.draft} value={values.draftM} onChange={set("draftM")} error={e.draftM} />
            <TextField id="displacementT" label="Masse estimée (t)" inputMode="decimal" hint={formMessages.helpUnits.displacement} value={values.displacementT} onChange={set("displacementT")} error={e.displacementT} />
            <SelectField id="propulsion" label="Propulsion" placeholder="Choisir…" options={propulsionOptions} value={values.propulsion} onChange={set("propulsion")} />
            <SelectField id="condition" label="État général" placeholder="Choisir…" options={conditionOptions} value={values.condition} onChange={set("condition")} />
            <RadioGroup
              className="sm:col-span-2"
              name="seaworthy"
              legend="Le bateau navigue-t-il ?"
              required
              value={values.seaworthy}
              onChange={setValue("seaworthy")}
              options={seaworthyOptions}
              error={e.seaworthy}
            />
          </div>
        ) : null}

        {step === 3 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <datalist id="ports-zone">
              {siteConfig.zone.examplePorts.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
            <TextField id="departurePort" label="Port de départ" required list="ports-zone" hint="Saisie libre ; des exemples de la zone sont proposés." value={values.departurePort} onChange={set("departurePort")} error={e.departurePort} />
            <TextField id="arrivalPort" label="Port d'arrivée" required list="ports-zone" value={values.arrivalPort} onChange={set("arrivalPort")} error={e.arrivalPort} />
            <TextField id="requestedDate" type="date" min={today} label="Date souhaitée (facultatif)" value={values.requestedDate} onChange={set("requestedDate")} error={e.requestedDate} />
            <SelectField id="flexibility" label="Flexibilité des dates" placeholder="Choisir…" options={flexibilityOptions} value={values.flexibility} onChange={set("flexibility")} />
            <TextareaField id="specifics" className="sm:col-span-2" label="Caractéristiques particulières (facultatif)" hint="Mât démontable, accès au ponton, contraintes de tirant d'air…" maxLength={formBounds.commentsMaxLength} value={values.specifics} onChange={set("specifics")} error={e.specifics} />
            <TextareaField id="comments" className="sm:col-span-2" label="Commentaires (facultatif)" hint="Évitez de saisir des informations sensibles." maxLength={formBounds.commentsMaxLength} value={values.comments} onChange={set("comments")} error={e.comments} />
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-5">
            <RadioGroup
              name="method"
              legend="Solution souhaitée"
              required
              value={values.method}
              onChange={setValue("method")}
              options={transferMethodOptions.map((o) => ({ value: o.value, label: o.label, description: o.hint }))}
              error={e.method}
            />
            {warning ? (
              <Alert kind="warning" title="À propos du convoyage" role="status">
                {warning}
              </Alert>
            ) : null}
          </div>
        ) : null}

        {step === 5 ? <Recap values={values} onEdit={goTo} /> : null}

        <div className="flex flex-col-reverse gap-3 border-t border-sea-700/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          {step > 1 ? (
            <Button variant="secondary" onClick={() => goTo(step - 1)}>
              <ArrowLeft aria-hidden className="size-4" />
              Retour
            </Button>
          ) : (
            <span />
          )}
          {step < STEP_COUNT ? (
            <Button type="submit">
              Suivant
              <ArrowRight aria-hidden className="size-4" />
            </Button>
          ) : (
            <Button type="submit">
              <Send aria-hidden className="size-4" />
              Envoyer la demande simulée
            </Button>
          )}
        </div>
      </form>

      <div className="rounded-md bg-surface-alt p-5">
        <p className="mb-3 text-sm">
          Le brouillon (dans cet onglet) et les demandes simulées (sans coordonnées, mais avec les ports saisis, le bateau et les dates) restent dans votre navigateur. Vous pouvez les effacer à tout moment.
        </p>
        <ClearDemoDataButton onCleared={reset} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 py-2 sm:grid-cols-3">
      <dt className="text-sm font-bold text-muted">{label}</dt>
      <dd className="sm:col-span-2">{value || "Non renseigné"}</dd>
    </div>
  );
}

function RecapBlock({ title, step, onEdit, children }: { title: string; step?: number; onEdit?: (n: number) => void; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="rounded-md border border-sea-700/15 p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold">{title}</h3>
        {step && onEdit ? (
          <Button variant="ghost" onClick={() => onEdit(step)} className="min-h-11 px-2">
            Modifier<span className="sr-only"> : {title}</span>
          </Button>
        ) : null}
      </div>
      <dl className="mt-1 divide-y divide-sea-700/10">{children}</dl>
    </section>
  );
}

function RecapContent({ values, onEdit }: { values: FormValues; onEdit?: (n: number) => void }) {
  const v = values;
  const dim = (s: string, unit: string) => (s.trim() ? `${s.trim()} ${unit}` : "");
  return (
    <div className="space-y-4">
      <RecapBlock title="Profil" step={1} onEdit={onEdit}>
        <Row label="Profil" value={labelOf(customerTypeOptions, v.customerType)} />
        <Row label="Nom" value={`${v.firstName} ${v.lastName}`.trim()} />
        {v.customerType === "professional" ? <Row label="Entreprise" value={v.companyName} /> : null}
        <Row label="E-mail" value={v.email} />
        <Row label="Téléphone" value={v.phone} />
      </RecapBlock>
      <RecapBlock title="Bateau" step={2} onEdit={onEdit}>
        <Row label="Type" value={labelOf(boatTypeOptions, v.boatType)} />
        <Row label="Nom" value={v.boatName} />
        <Row label="Longueur" value={dim(v.lengthM, "m")} />
        <Row label="Largeur" value={dim(v.beamM, "m")} />
        <Row label="Tirant d'eau" value={dim(v.draftM, "m")} />
        <Row label="Masse estimée" value={dim(v.displacementT, "t")} />
        <Row label="Propulsion" value={labelOf(propulsionOptions, v.propulsion)} />
        <Row label="État général" value={labelOf(conditionOptions, v.condition)} />
        <Row label="Navigue" value={labelOf(seaworthyOptions, v.seaworthy)} />
      </RecapBlock>
      <RecapBlock title="Transfert" step={3} onEdit={onEdit}>
        <Row label="Départ" value={v.departurePort} />
        <Row label="Arrivée" value={v.arrivalPort} />
        <Row label="Date souhaitée" value={v.requestedDate ? new Date(`${v.requestedDate}T00:00:00`).toLocaleDateString("fr-FR") : ""} />
        <Row label="Flexibilité" value={labelOf(flexibilityOptions, v.flexibility)} />
        <Row label="Particularités" value={v.specifics} />
        <Row label="Commentaires" value={v.comments} />
      </RecapBlock>
      <RecapBlock title="Solution" step={4} onEdit={onEdit}>
        <Row label="Solution souhaitée" value={methodLabels[v.method as TransferMethod] ?? ""} />
      </RecapBlock>
    </div>
  );
}

function Recap({ values, onEdit }: { values: FormValues; onEdit: (n: number) => void }) {
  return (
    <div className="space-y-4">
      <p>Vérifiez votre saisie avant l&apos;envoi simulé. Aucune donnée n&apos;est transmise à qui que ce soit.</p>
      <RecapContent values={values} onEdit={onEdit} />
    </div>
  );
}

function ConfirmationView({
  confirmation,
  headingRef,
  onNew,
}: {
  confirmation: Confirmation;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onNew: () => void;
}) {
  const c = content.confirmation;
  return (
    <div className="space-y-6">
      <div className="rounded-md border border-sea-700/15 bg-white p-6 sm:p-8">
        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-sea-700">
          <Check aria-hidden className="size-5" /> Simulation
        </p>
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-3xl font-medium outline-none">
          {c.title}
        </h2>
        <p className="mt-3">{c.text}</p>
        <p className="mt-5 text-sm text-muted">Référence de démonstration</p>
        <p className="font-mono text-2xl font-bold tracking-wider" data-testid="demo-reference">
          {confirmation.reference}
        </p>
        <Alert kind="info" title="Ceci est une simulation" role="status" className="mt-5">
          {formMessages.simulationAfter}
          {confirmation.persisted ? "" : " Le stockage local est indisponible : la demande n'a pas pu être mémorisée."}
        </Alert>
      </div>
      <div>
        <h3 className="mb-3 font-display text-xl">Récapitulatif</h3>
        <RecapContent values={confirmation.values} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <LinkButton href={`${c.trackCta.href}?ref=${encodeURIComponent(confirmation.reference)}`}>{c.trackCta.label}</LinkButton>
        <LinkButton variant="secondary" href={c.homeCta.href}>
          {c.homeCta.label}
        </LinkButton>
        <Button variant="ghost" onClick={onNew}>
          Nouvelle demande simulée
        </Button>
      </div>
      <ClearDemoDataButton variant="ghost" onCleared={onNew} />
      <p className="text-sm text-muted">
        Les coordonnées saisies ne sont pas conservées. Pour en savoir plus :{" "}
        <Link href="/politique-confidentialite" className="font-bold text-sea-700 underline">
          politique de confidentialité
        </Link>
        .
      </p>
    </div>
  );
}
