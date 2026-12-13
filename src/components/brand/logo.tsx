import { palette } from "./palette";

export type LogoProps = {
  /** `horizontal` : symbole + nom ; `icon` : symbole seul. */
  variant?: "horizontal" | "icon";
  /** `color` : fond clair. `mono` : tout en `currentColor` (fond sombre : ajouter `text-surface`). */
  tone?: "color" | "mono";
  /** Si le logo est dans un lien ou un bouton déjà nommé, le masquer aux lecteurs d'écran. */
  decorative?: boolean;
  /** Nom accessible du symbole seul. */
  title?: string;
  /** Pour `horizontal`, la taille suit `font-size` (ex. `text-xl`) ; pour `icon`, utiliser `size-*`. */
  className?: string;
};

/**
 * Symbole : une coque abstraite posée sur la ligne d'eau, surmontée d'une
 * trajectoire de navigation qui se termine sur un point de passage (waypoint).
 */
function Mark({ tone, className, label }: { tone: "color" | "mono"; className?: string; label?: string }) {
  const hull = tone === "color" ? palette.ink : "currentColor";
  const route = tone === "color" ? palette.sea500 : "currentColor";
  const waypoint = tone === "color" ? palette.accent : "none";
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: "false" })}
    >
      <path d="M6 30 H42 C40 38 33 43 24 43 C15 43 8 38 6 30 Z" fill={hull} />
      <path
        d="M9 24 C13 12 24 7 36 9"
        fill="none"
        stroke={route}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="0.1 5.2"
      />
      <path d="M9 24 C13 12 24 7 36 9" fill="none" stroke={route} strokeWidth="2.6" strokeLinecap="round" opacity="0.35" />
      <circle cx="9" cy="24" r="2.2" fill={route} />
      <circle
        cx="40"
        cy="10"
        r="3.8"
        fill={waypoint}
        stroke={tone === "mono" ? "currentColor" : "none"}
        strokeWidth="2"
      />
    </svg>
  );
}

export function Logo({
  variant = "horizontal",
  tone = "color",
  decorative = false,
  title = "NautiFlow",
  className,
}: LogoProps) {
  if (variant === "icon") {
    return <Mark tone={tone} className={className ?? "size-10"} label={decorative ? undefined : title} />;
  }
  return (
    <span className={["inline-flex items-center gap-[0.55em] leading-none", className].filter(Boolean).join(" ")}>
      <Mark tone={tone} className="size-[1.9em] shrink-0" />
      <span
        className={[
          "font-display text-[1em] tracking-[0.02em]",
          tone === "color" ? "text-ink" : "text-current",
        ].join(" ")}
        {...(decorative ? { "aria-hidden": true } : {})}
      >
        <span className="font-medium">Nauti</span>
        <span className={["font-semibold", tone === "color" ? "text-sea-600" : ""].join(" ")}>Flow</span>
      </span>
    </span>
  );
}
