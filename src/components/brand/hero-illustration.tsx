import { isobathPaths } from "./geometry";
import { palette as c } from "./palette";
import { SailboatShape } from "./shapes";

export type HeroIllustrationProps = {
  className?: string;
  /** Description pour les lecteurs d'écran. Passer `decorative` si le texte voisin suffit. */
  title?: string;
  decorative?: boolean;
};

const W = 640;
const H = 560;

/**
 * Composition du hero : carte marine stylisée (isobathes, graticule), route à
 * waypoints et silhouette de voilier. Panneau autonome sur fond `ink`.
 * Le tracé de la route s'anime seulement si l'utilisateur n'a pas demandé de
 * réduire les animations.
 */
export function HeroIllustration({
  className,
  title = "Illustration : un voilier et sa route maritime, tracée en pointillés vers un port de destination, sur une carte marine stylisée.",
  decorative = false,
}: HeroIllustrationProps) {
  const contours = isobathPaths({ width: W, height: H, count: 12, seed: 1.2, top: 40, bottom: 520 });
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={["h-auto w-full", className].filter(Boolean).join(" ")}
      {...(decorative ? { "aria-hidden": true, focusable: "false" } : { role: "img", "aria-label": title })}
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .nf-route { animation: nf-dash 2.4s linear infinite; }
          .nf-ping { transform-origin: 556px 112px; animation: nf-ping 3s ease-out infinite; }
        }
        @keyframes nf-dash { to { stroke-dashoffset: -28; } }
        @keyframes nf-ping { 0% { transform: scale(0.6); opacity: 0.9; } 100% { transform: scale(1.8); opacity: 0; } }
      `}</style>
      <rect width={W} height={H} rx="4" fill={c.ink} />

      {/* Isobathes */}
      <g fill="none" stroke={c.sea500} strokeWidth="1" opacity="0.4">
        {contours.map((d, i) => (
          <path key={i} d={d} opacity={i % 4 === 0 ? 1 : 0.6} />
        ))}
      </g>

      {/* Graticule */}
      <g stroke={c.surface} strokeWidth="1" opacity="0.1">
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2={H} />
        ))}
        {[70, 140, 210, 280, 350, 420, 490].map((y) => (
          <line key={y} x1="0" y1={y} x2={W} y2={y} />
        ))}
      </g>
      <g fill={c.sea300} opacity="0.7" fontSize="11" letterSpacing="1">
        <text x="12" y="136">47°N</text>
        <text x="12" y="276">46°N</text>
        <text x="156" y="548">3°O</text>
        <text x="396" y="548">2°O</text>
      </g>

      {/* Rose des vents */}
      <g transform="translate(96 108)" fill="none" stroke={c.surface} strokeWidth="1.2" opacity="0.8">
        <circle r="34" opacity="0.5" />
        <circle r="24" opacity="0.3" />
        <path d="M0 -42 V42 M-42 0 H42" opacity="0.6" />
        <path d="M-17 -17 L17 17 M17 -17 L-17 17" opacity="0.3" />
        <path d="M0 -40 L6 -8 L0 -14 L-6 -8 Z" fill={c.accent} stroke="none" />
        <text y="-48" textAnchor="middle" fill={c.surface} stroke="none" fontSize="11" letterSpacing="1">N</text>
      </g>

      {/* Route */}
      <g fill="none">
        <path
          className="nf-route"
          d="M330 392 C440 380 380 200 480 180 C520 172 540 140 556 112"
          stroke={c.accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="2 12"
        />
        <circle cx="330" cy="392" r="5" fill={c.ink} stroke={c.accent} strokeWidth="2" />
        <circle cx="409" cy="289" r="5" fill={c.ink} stroke={c.accent} strokeWidth="2" />
        <circle cx="527" cy="154" r="5" fill={c.ink} stroke={c.accent} strokeWidth="2" />
        <circle className="nf-ping" cx="556" cy="112" r="14" stroke={c.accent} strokeWidth="1.5" />
        <circle cx="556" cy="112" r="8" fill={c.accent} />
        <path d="M556 112 V84" stroke={c.accent} strokeWidth="2" />
        <path d="M556 84 L574 90 L556 96 Z" fill={c.accent} />
      </g>

      {/* Voilier et lignes d'eau */}
      <g transform="translate(230 392) scale(1.7)">
        <SailboatShape hull={c.surface} sail={c.surface} stay={c.sea300} />
      </g>
      <g fill="none" stroke={c.sea300} strokeLinecap="round">
        <path d="M70 430 C130 420 170 440 230 430 S330 420 400 432" strokeWidth="1.6" opacity="0.9" />
        <path d="M40 456 C110 444 170 466 250 454 S360 444 430 458" strokeWidth="1.2" opacity="0.6" />
        <path d="M90 484 C160 474 210 492 290 482 S390 474 460 486" strokeWidth="1" opacity="0.4" />
      </g>

      {/* Cartouche */}
      <g transform="translate(24 24)">
        <rect width="150" height="22" rx="2" fill="none" stroke={c.surface} opacity="0.35" />
        <text x="10" y="15" fill={c.surface} opacity="0.8" fontSize="10.5" letterSpacing="1.4">
          ATLANTIQUE · SCHÉMA
        </text>
      </g>
    </svg>
  );
}
