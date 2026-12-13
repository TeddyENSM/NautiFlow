import { isobathPaths } from "./geometry";

export type PatternProps = {
  kind: "isobathes" | "graticule";
  /** Position/couleur via Tailwind, ex. `absolute inset-0 text-sea-500/20`. Le trait suit `currentColor`. */
  className?: string;
  /** Décale les ondulations des isobathes. */
  seed?: number;
};

const W = 1200;
const H = 800;

/** Fond décoratif (aria-hidden). Remplit son conteneur sans déformer les traits. */
export function Pattern({ kind, className, seed = 0 }: PatternProps) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={["pointer-events-none", className].filter(Boolean).join(" ")}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {kind === "isobathes" ? (
          isobathPaths({ width: W, height: H, count: 14, seed }).map((d, i) => (
            <path key={i} d={d} vectorEffect="non-scaling-stroke" opacity={i % 4 === 0 ? 1 : 0.6} />
          ))
        ) : (
          <>
            {Array.from({ length: 13 }, (_, i) => (
              <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2={H} vectorEffect="non-scaling-stroke" opacity={i % 4 === 0 ? 1 : 0.55} />
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 100} x2={W} y2={i * 100} vectorEffect="non-scaling-stroke" opacity={i % 4 === 0 ? 1 : 0.55} />
            ))}
            {/* Repères de degrés, façon cadre de carte marine. */}
            {Array.from({ length: 49 }, (_, i) => (
              <line key={`t${i}`} x1={i * 25} y1="0" x2={i * 25} y2={i % 4 === 0 ? 14 : 7} vectorEffect="non-scaling-stroke" />
            ))}
            {Array.from({ length: 33 }, (_, i) => (
              <line key={`s${i}`} x1="0" y1={i * 25} x2={i % 4 === 0 ? 14 : 7} y2={i * 25} vectorEffect="non-scaling-stroke" />
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
