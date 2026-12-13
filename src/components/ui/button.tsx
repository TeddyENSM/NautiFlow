import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-ink hover:bg-[#d98a40]",
  secondary:
    "border-2 border-sea-700 bg-transparent text-sea-700 hover:bg-sea-700 hover:text-surface",
  ghost: "text-sea-700 underline underline-offset-4 hover:text-ink",
};

const onDarkSecondary =
  "border-surface text-surface hover:bg-surface hover:text-ink";

type Common = {
  variant?: ButtonVariant;
  /** Variante pour fond sombre (secondary / ghost). */
  onDark?: boolean;
  children: ReactNode;
  className?: string;
};

function classes({ variant = "primary", onDark, className }: Common) {
  return cn(
    base,
    variants[variant],
    onDark && variant === "secondary" && onDarkSecondary,
    onDark && variant === "ghost" && "text-surface hover:text-sea-300",
    className,
  );
}

/** Bouton d'action : toujours relié à un handler ou à un formulaire. */
export function Button({
  variant,
  onDark,
  className,
  type = "button",
  ...props
}: Common & Omit<ComponentProps<"button">, keyof Common>) {
  return (
    <button
      type={type}
      className={classes({ variant, onDark, className, children: null })}
      {...props}
    />
  );
}

/** Lien stylé comme un bouton. */
export function LinkButton({
  variant,
  onDark,
  className,
  ...props
}: Common & Omit<ComponentProps<typeof Link>, keyof Common>) {
  return (
    <Link
      className={classes({ variant, onDark, className, children: null })}
      {...props}
    />
  );
}
