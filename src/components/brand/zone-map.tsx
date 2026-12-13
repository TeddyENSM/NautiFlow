import { isobathPaths } from "./geometry";
import { palette as c } from "./palette";

export type ZoneMapProps = {
  className?: string;
  /** Affiche la légende HTML sous la carte (activée par défaut). */
  showLegend?: boolean;
};

const W = 580;
const H = 540;
const K = 140;
const COS = Math.cos((47.5 * Math.PI) / 180);
const LON0 = -5.2;
const LAT0 = 48.95;

function project(lon: number, lat: number): [number, number] {
  return [Math.round((lon - LON0) * COS * K * 10) / 10, Math.round((LAT0 - lat) * K * 10) / 10];
}

// Trait de côte très simplifié (lon, lat), du nord de la Bretagne à Royan. Schématique.
const COAST: Array<[number, number]> = [
  [-2.0, 48.65], [-2.32, 48.69], [-3.0, 48.85], [-3.45, 48.83], [-3.98, 48.73],
  [-4.55, 48.6], [-4.77, 48.33], [-4.62, 48.25], [-4.73, 48.04], [-4.37, 47.8],
  [-3.9, 47.87], [-3.35, 47.72], [-3.13, 47.48], [-2.75, 47.55], [-2.45, 47.47],
  [-2.52, 47.29], [-2.2, 47.27], [-2.1, 47.11], [-2.15, 47.0], [-2.1, 46.8],
  [-1.93, 46.69], [-1.78, 46.49], [-1.58, 46.4], [-1.3, 46.33], [-1.15, 46.16],
  [-1.1, 45.99], [-1.1, 45.85], [-1.03, 45.62], [-1.15, 45.4],
];

const landPath = (() => {
  const pts = COAST.map(([lon, lat]) => project(lon, lat));
  const [x1, y1] = project(1.5, 45.4);
  const [x2, y2] = project(1.5, 48.95);
  const [x3, y3] = project(-1.75, 48.95);
  return `M${pts.map((p) => p.join(" ")).join(" L")} L${x1} ${y1} L${x2} ${y2} L${x3} ${y3} Z`;
})();

const ZONES = [
  { n: 1, name: "Bretagne", at: project(-3.2, 48.1) },
  { n: 2, name: "Loire-Atlantique", at: project(-1.85, 47.2) },
  { n: 3, name: "Vendée", at: project(-1.45, 46.62) },
  { n: 4, name: "Charente-Maritime", at: project(-1.05, 45.95) },
];
const LA_ROCHELLE = project(-1.15, 46.16);
const ISLANDS = [project(-1.42, 46.2), project(-1.3, 45.93)];

const GRATICULE_LON = [-5, -4, -3, -2, -1];
const GRATICULE_LAT = [48, 47, 46];

const LEGEND = [
  "Bretagne",
  "Loire-Atlantique",
  "Vendée",
  "Charente-Maritime",
  "La Rochelle, limite sud de la zone de lancement",
];

/**
 * Carte schématique de la façade Atlantique. Pas d'échelle, pas de précision
 * cartographique. La légende en HTML porte l'information, le SVG est un support visuel.
 */
export function ZoneMap({ className, showLegend = true }: ZoneMapProps) {
  const contours = isobathPaths({ width: W, height: H, count: 10, seed: 3, top: 30, bottom: 510 });
  const [lrx, lry] = LA_ROCHELLE;
  return (
    <figure className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Carte schématique de la façade Atlantique, de la Bretagne à La Rochelle."
        className="h-auto w-full overflow-hidden rounded-md"
      >
        <g>
          <rect width={W} height={H} fill={c.ink} />
          <g fill="none" stroke={c.sea500} strokeWidth="1" opacity="0.35">
            {contours.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>

          {/* Graticule */}
          <g stroke={c.surface} strokeWidth="1" opacity="0.12">
            {GRATICULE_LON.map((lon) => {
              const [x] = project(lon, 48);
              return <line key={lon} x1={x} y1="0" x2={x} y2={H} />;
            })}
            {GRATICULE_LAT.map((lat) => {
              const [, y] = project(-3, lat);
              return <line key={lat} x1="0" y1={y} x2={W} y2={y} />;
            })}
          </g>
          <g fill={c.sea300} fontSize="11" letterSpacing="1" opacity="0.8">
            {GRATICULE_LAT.map((lat) => {
              const [, y] = project(-3, lat);
              return <text key={lat} x="10" y={y - 5}>{lat}°N</text>;
            })}
            {GRATICULE_LON.slice(0, 4).map((lon) => {
              const [x] = project(lon, 48);
              return <text key={lon} x={x + 5} y={H - 10}>{-lon}°O</text>;
            })}
          </g>

          {/* Terres */}
          <path d={landPath} fill={c.sea700} stroke={c.sea300} strokeWidth="1.4" strokeLinejoin="round" />
          {ISLANDS.map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="9" ry={i === 0 ? 4 : 7} fill={c.sea700} stroke={c.sea300} strokeWidth="1.2" />
          ))}

          {/* Au-delà de La Rochelle : hors zone de lancement */}
          <rect x="0" y={lry} width={W} height={H - lry} fill={c.ink} opacity="0.5" />
          <line x1="0" y1={lry} x2={W} y2={lry} stroke={c.accent} strokeWidth="1.4" strokeDasharray="6 6" />

          {/* Zones numérotées */}
          {ZONES.map(({ n, name, at: [x, y] }) => (
            <g key={n}>
              <circle cx={x} cy={y} r="11" fill={c.surface} />
              <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill={c.ink}>
                {n}
              </text>
              <text x={x + 17} y={y + 5} fontSize="14" fill={c.surface} letterSpacing="0.3">
                {name}
              </text>
            </g>
          ))}

          {/* La Rochelle */}
          <circle cx={lrx} cy={lry} r="11" fill="none" stroke={c.accent} strokeWidth="2" />
          <circle cx={lrx} cy={lry} r="4.5" fill={c.accent} />
          <text x={lrx - 18} y={lry - 14} textAnchor="end" fontSize="14" fontWeight="700" fill={c.accent}>
            La Rochelle
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-xs text-muted">Carte schématique, non destinée à la navigation.</figcaption>
      {showLegend ? (
        <ol className="mt-3 grid gap-1 text-sm text-ink sm:grid-cols-2">
          {LEGEND.map((label, i) => (
            <li key={label} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={[
                  "inline-flex size-5 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  i < 4 ? "bg-ink text-surface" : "border-2 border-accent bg-ink text-accent",
                ].join(" ")}
              >
                {i < 4 ? i + 1 : "★"}
              </span>
              {label}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="sr-only">
          {LEGEND.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      )}
    </figure>
  );
}
