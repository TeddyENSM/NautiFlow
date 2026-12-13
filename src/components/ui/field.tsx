import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "block min-h-11 w-full rounded-sm border-2 bg-white px-3 py-2 text-base text-ink placeholder:text-muted disabled:opacity-60";

type FieldShell = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

/** Enveloppe libellé + aide + erreur ; relie aria-describedby. */
function Shell({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: FieldShell & { children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="font-bold">
        {label}
        {required ? (
          <span aria-hidden className="text-danger">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-bold text-danger">
          <span className="sr-only">Erreur : </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function TextField({
  id,
  label,
  hint,
  error,
  required,
  className,
  ...props
}: FieldShell & Omit<ComponentProps<"input">, "id" | "className">) {
  return (
    <Shell {...{ id, label, hint, error, required, className }}>
      <input
        id={id}
        name={props.name ?? id}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, error ? "border-danger" : "border-sea-700")}
        {...props}
      />
    </Shell>
  );
}

export function TextareaField({
  id,
  label,
  hint,
  error,
  required,
  className,
  ...props
}: FieldShell & Omit<ComponentProps<"textarea">, "id" | "className">) {
  return (
    <Shell {...{ id, label, hint, error, required, className }}>
      <textarea
        id={id}
        name={props.name ?? id}
        rows={4}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, error ? "border-danger" : "border-sea-700")}
        {...props}
      />
    </Shell>
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  required,
  className,
  options,
  placeholder,
  ...props
}: FieldShell & {
  options: ReadonlyArray<{ value: string; label: string }>;
  placeholder?: string;
} & Omit<ComponentProps<"select">, "id" | "className">) {
  return (
    <Shell {...{ id, label, hint, error, required, className }}>
      <select
        id={id}
        name={props.name ?? id}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, error ? "border-danger" : "border-sea-700")}
        {...props}
      >
        {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Shell>
  );
}

/** Groupe de boutons radio (fieldset + legend). */
export function RadioGroup({
  name,
  legend,
  hint,
  error,
  required,
  value,
  onChange,
  options,
  className,
}: {
  name: string;
  legend: string;
  hint?: string;
  error?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: ReadonlyArray<{ value: string; label: string; description?: string }>;
  className?: string;
}) {
  const id = `${name}-group`;
  return (
    <fieldset
      className={cn("flex flex-col gap-2", className)}
      aria-describedby={describedBy(id, hint, error)}
    >
      <legend className="mb-1 font-bold">
        {legend}
        {required ? (
          <span aria-hidden className="text-danger">
            {" "}
            *
          </span>
        ) : null}
      </legend>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            "flex min-h-11 cursor-pointer items-start gap-3 rounded-md border-2 bg-white p-3 has-checked:border-sea-700 has-checked:bg-surface-alt",
            error ? "border-danger" : "border-sea-700/30",
          )}
        >
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            className="mt-1 size-5 accent-sea-700"
          />
          <span>
            <span className="font-bold">{o.label}</span>
            {o.description ? (
              <span className="mt-0.5 block text-sm text-muted">{o.description}</span>
            ) : null}
          </span>
        </label>
      ))}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-bold text-danger">
          <span className="sr-only">Erreur : </span>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export function CheckboxField({
  id,
  label,
  error,
  className,
  ...props
}: {
  id: string;
  label: ReactNode;
  error?: string;
  className?: string;
} & Omit<ComponentProps<"input">, "id" | "className" | "type">) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3">
        <input
          id={id}
          name={props.name ?? id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 size-5 accent-sea-700"
          {...props}
        />
        <span>{label}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="text-sm font-bold text-danger">
          <span className="sr-only">Erreur : </span>
          {error}
        </p>
      ) : null}
    </div>
  );
}
