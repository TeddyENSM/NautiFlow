import { palette as c } from "./palette";
import { SailboatShape } from "./shapes";

export type ServiceIllustrationProps = {
  kind: "convoyage" | "cargaison" | "route";
  className?: string;
  title?: string;
  decorative?: boolean;
};

const DEFAULT_TITLES = {
  convoyage:
    "Schéma : un voilier navigue de son port de départ à son port d'arrivée, le long d'une route en pointillés.",
  cargaison:
    "Schéma : un voilier est calé sur son ber à bord d'un navire transporteur.",
  route:
    "Schéma : un voilier posé sur sa remorque routière, tracté sur une route.",
} as const;

function Waves({ y }: { y: number }) {
  return (
    <g fill="none" stroke={c.sea500} strokeLinecap="round">
      <path d={`M0 ${y} C60 ${y - 6} 100 ${y + 6} 160 ${y} S260 ${y - 6} 320 ${y} S420 ${y + 6} 480 ${y}`} strokeWidth="1.6" opacity="0.8" />
      <path d={`M0 ${y + 18} C70 ${y + 12} 110 ${y + 24} 180 ${y + 18} S290 ${y + 12} 350 ${y + 18} S440 ${y + 24} 480 ${y + 18}`} strokeWidth="1.2" opacity="0.5" />
      <path d={`M0 ${y + 36} C80 ${y + 30} 120 ${y + 42} 200 ${y + 36} S320 ${y + 30} 380 ${y + 36} S450 ${y + 42} 480 ${y + 36}`} strokeWidth="1" opacity="0.3" />
    </g>
  );
}

/** Schémas de service (fond clair), 480 x 300, à placer dans les cartes de service. */
export function ServiceIllustration({ kind, className, title, decorative = false }: ServiceIllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 300"
      className={["h-auto w-full", className].filter(Boolean).join(" ")}
      {...(decorative
        ? { "aria-hidden": true, focusable: "false" }
        : { role: "img", "aria-label": title ?? DEFAULT_TITLES[kind] })}
    >
      <rect width="480" height="300" rx="4" fill={c.surfaceAlt} />
      {kind === "route" ? null : (
        <>
          <rect y="206" width="480" height="94" fill={c.sea700} opacity="0.1" />
          <Waves y={214} />
        </>
      )}

      {kind === "route" ? (
        <>
          {/* Chaussée */}
          <rect y="226" width="480" height="74" fill={c.sea700} opacity="0.12" />
          <path d="M0 226 H480" stroke={c.ink} strokeWidth="2" />
          <path d="M0 264 H480" stroke={c.sea500} strokeWidth="2" strokeDasharray="22 16" />
          {/* Tracteur */}
          <g fill={c.ink}>
            <path d="M360 226 V176 H408 L436 202 V226 Z" />
            <rect x="326" y="196" width="40" height="30" />
          </g>
          <path d="M386 184 H404 L424 202 H386 Z" fill={c.sea300} opacity="0.9" />
          {/* Attelage */}
          <path d="M326 214 H300" stroke={c.ink} strokeWidth="3" />
          {/* Remorque et ber */}
          <rect x="96" y="204" width="204" height="8" rx="1" fill={c.ink} />
          <g fill={c.accent}>
            <rect x="130" y="192" width="26" height="12" rx="1" />
            <rect x="214" y="192" width="26" height="12" rx="1" />
          </g>
          {/* Voilier sur ber */}
          <g transform="translate(188 172) scale(0.82)">
            <SailboatShape hull={c.sea600} sail={c.surface} sailOpacity={1} stay={c.ink} />
          </g>
          {/* Roues */}
          <g fill={c.ink} stroke={c.surfaceAlt} strokeWidth="3">
            <circle cx="150" cy="222" r="14" />
            <circle cx="186" cy="222" r="14" />
            <circle cx="350" cy="224" r="16" />
            <circle cx="412" cy="224" r="16" />
          </g>
        </>
      ) : kind === "convoyage" ? (
        <>
          {/* Quais */}
          <g fill={c.ink}>
            <rect x="24" y="196" width="52" height="12" rx="1" />
            <rect x="404" y="196" width="52" height="12" rx="1" />
          </g>
          {/* Route */}
          <g fill="none">
            <path d="M64 190 C120 60 360 60 416 190" stroke={c.accent} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2 10" />
            <circle cx="64" cy="190" r="5" fill={c.surfaceAlt} stroke={c.ink} strokeWidth="2" />
            <circle cx="240" cy="92" r="5" fill={c.surfaceAlt} stroke={c.ink} strokeWidth="2" />
            <circle cx="416" cy="190" r="7" fill={c.accent} stroke={c.ink} strokeWidth="2" />
          </g>
          <g transform="translate(240 200) scale(0.8)">
            <SailboatShape hull={c.ink} sail={c.sea600} sailOpacity={0.9} stay={c.ink} />
          </g>
        </>
      ) : (
        <>
          {/* Navire transporteur */}
          <path d="M28 184 L50 228 H398 L458 184 Z" fill={c.ink} />
          <path d="M28 184 H458" stroke={c.sea300} strokeWidth="1.5" />
          <path d="M40 206 H420" stroke={c.accent} strokeWidth="2" opacity="0.9" />
          <g fill={c.ink}>
            <rect x="50" y="138" width="64" height="46" />
            <rect x="60" y="116" width="42" height="22" />
            <rect x="124" y="124" width="14" height="60" />
          </g>
          <g fill={c.sea300} opacity="0.9">
            <rect x="66" y="122" width="30" height="8" />
            <rect x="58" y="148" width="14" height="8" />
            <rect x="80" y="148" width="14" height="8" />
          </g>
          {/* Ber (calage) */}
          <g fill={c.accent}>
            <rect x="214" y="172" width="26" height="12" rx="1" />
            <rect x="290" y="172" width="26" height="12" rx="1" />
            <rect x="350" y="172" width="22" height="12" rx="1" />
          </g>
          {/* Voilier calé */}
          <g transform="translate(290 154) scale(0.82)">
            <SailboatShape hull={c.sea600} sail={c.surface} sailOpacity={1} stay={c.ink} />
          </g>
          {/* Sangles */}
          <g stroke={c.surface} strokeWidth="1.4" opacity="0.8">
            <path d="M262 160 L262 184 M318 160 L318 184" />
          </g>
        </>
      )}
    </svg>
  );
}
