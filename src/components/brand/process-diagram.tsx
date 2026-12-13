export type ProcessStep = {
  title: string;
  description?: string;
};

export type ProcessDiagramProps = {
  steps: ProcessStep[];
  /** `light` sur fond clair, `dark` sur fond `ink` / `sea-700`. */
  tone?: "light" | "dark";
  /** Élément de titre de chaque étape, selon le niveau de la page. */
  headingAs?: "h3" | "h4" | "p";
  className?: string;
};

// Classes statiques (Tailwind ne génère pas de classes construites dynamiquement).
const COLUMNS: Record<number, string> = {
  3: "lg:grid-cols-3 lg:[&:nth-child(3n)]:after:hidden",
  4: "lg:grid-cols-4 lg:[&:nth-child(4n)]:after:hidden",
  5: "lg:grid-cols-5",
};

function columnsFor(count: number) {
  if (count <= 3) return 3;
  if (count === 5) return 5;
  return 4;
}

/**
 * Route à waypoints : verticale sur mobile et tablette, horizontale dès `lg`
 * (en deux rangées au-delà de 5 étapes). Le texte est en HTML, la route est décorative.
 */
export function ProcessDiagram({ steps, tone = "light", headingAs = "h3", className }: ProcessDiagramProps) {
  const dark = tone === "dark";
  const cols = columnsFor(steps.length);
  const Heading = headingAs;
  const lastIndex = steps.length - 1;
  const [gridClass, hideClass = ""] = COLUMNS[cols].split(" ");
  return (
    <ol className={["grid gap-x-6 gap-y-0 lg:gap-y-10", gridClass, className].filter(Boolean).join(" ")}>
      {steps.map((step, i) => {
        const isLast = i === lastIndex;
        return (
          <li
            key={step.title}
            className={[
              "relative pb-8 pl-14 lg:pb-0 lg:pl-0 lg:pt-14",
              // Rail : vertical (mobile), horizontal (lg).
              isLast ? "" : "after:absolute after:left-5 after:top-11 after:bottom-1 after:border-l-2 after:border-dashed",
              isLast ? "" : "lg:after:left-14 lg:after:-right-6 lg:after:top-5 lg:after:bottom-auto lg:after:border-l-0 lg:after:border-t-2",
              isLast ? "" : dark ? "after:border-sea-300/60" : "after:border-sea-500/60",
              isLast ? "" : hideClass,
            ].join(" ")}
          >
            <span
              aria-hidden="true"
              className={[
                "absolute left-0 top-0 inline-flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums",
                isLast
                  ? "border-accent bg-accent text-ink"
                  : dark
                    ? "border-sea-300 bg-ink text-surface"
                    : "border-sea-600 bg-surface text-ink",
              ].join(" ")}
            >
              {i + 1}
            </span>
            <Heading className={["font-display text-lg font-semibold leading-snug", dark ? "text-surface" : "text-ink"].join(" ")}>
              <span className="sr-only">{`Étape ${i + 1} : `}</span>
              {step.title}
            </Heading>
            {step.description ? (
              <p className={["mt-1.5 text-sm leading-relaxed", dark ? "text-surface-alt" : "text-muted"].join(" ")}>
                {step.description}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
