"use client";

import { Send } from "lucide-react";
import { useRef, useState } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { SelectField, TextareaField, TextField } from "@/components/ui/field";
import { pages } from "@/content/site-content";
import { isValidEmail } from "@/lib/validation/transfer-request";

const content = pages.contact;

type Values = { requestType: string; name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { requestType: "", name: "", email: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.requestType) e.requestType = "Choisissez un type de demande.";
  if (!v.name.trim()) e.name = "Indiquez votre nom.";
  else if (v.name.length > 100) e.name = "Nom trop long (100 caractères maximum).";
  if (!v.email.trim()) e.email = "Indiquez votre adresse e-mail.";
  else if (!isValidEmail(v.email)) e.email = "Adresse e-mail invalide (exemple : nom@exemple.fr).";
  if (!v.message.trim()) e.message = "Écrivez votre message.";
  else if (v.message.length > 2000) e.message = "Message trop long (2000 caractères maximum).";
  return e;
}

/** Formulaire de contact simulé : rien n'est envoyé, rien n'est conservé. */
export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((p) => {
      if (!p[k]) return p;
      const n = { ...p };
      delete n[k];
      return n;
    });
  };

  if (done) {
    return (
      <div className="space-y-4">
        <Alert kind="info" title="Simulation terminée" role="status">
          {content.doneText}
        </Alert>
        <Button
          variant="secondary"
          onClick={() => {
            setValues(empty);
            setDone(false);
          }}
        >
          Écrire un autre message simulé
        </Button>
      </div>
    );
  }

  const keys = Object.keys(errors) as Array<keyof Values>;

  return (
    <form
      noValidate
      onSubmit={(ev) => {
        ev.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) {
          queueMicrotask(() => summaryRef.current?.focus());
          return;
        }
        setValues(empty);
        setDone(true);
      }}
      className="space-y-5 rounded-md border border-sea-700/15 bg-white p-5 sm:p-8"
    >
      {keys.length > 0 ? (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border-2 border-danger p-4 outline-none">
          <p className="font-bold text-danger">Veuillez corriger les champs suivants</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {keys.map((k) => (
              <li key={k}>
                <a
                  href={`#${k}`}
                  className="text-danger underline underline-offset-2"
                  onClick={(ev) => {
                    ev.preventDefault();
                    document.getElementById(k)?.focus();
                  }}
                >
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <SelectField
        id="requestType"
        label="Type de demande"
        required
        placeholder="Choisir…"
        options={content.requestTypes}
        value={values.requestType}
        onChange={set("requestType")}
        error={errors.requestType}
      />
      <TextField id="name" label="Nom" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <TextField id="email" type="email" label="Adresse e-mail" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      <TextareaField id="message" label="Message" required maxLength={2000} value={values.message} onChange={set("message")} error={errors.message} />
      <p className="text-sm text-muted">
        Ce formulaire est simulé : le message n&apos;est ni envoyé ni conservé.
      </p>
      <Button type="submit">
        <Send aria-hidden className="size-4" />
        {content.submitLabel}
      </Button>
    </form>
  );
}
