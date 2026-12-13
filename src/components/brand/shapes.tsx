import { palette } from "./palette";

/**
 * Voilier vu de profil, dessiné autour de l'origine (ligne de pont en y=0,
 * étrave à droite). À placer dans un <g transform="translate(x y) scale(s)">.
 * Largeur ~104, mât à -96, quille à +20.
 */
export function SailboatShape({
  hull = palette.surface,
  sail = palette.surface,
  sailOpacity = 0.85,
  stay = palette.surface,
}: {
  hull?: string;
  sail?: string;
  sailOpacity?: number;
  stay?: string;
}) {
  return (
    <g>
      <path d="M-8 -90 L-8 -8 L-50 -8 Z" fill={sail} opacity={sailOpacity} />
      <path d="M-2 -82 L-2 -8 L46 -8 Z" fill={sail} opacity={sailOpacity * 0.7} />
      <path d="M-5 -98 L52 -2" stroke={stay} strokeWidth="1" fill="none" opacity="0.7" />
      <path d="M-5 -98 L-5 0" stroke={hull} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-54 0 L54 0 C48 12 36 20 22 20 L-30 20 C-43 20 -51 10 -54 0 Z" fill={hull} />
    </g>
  );
}
