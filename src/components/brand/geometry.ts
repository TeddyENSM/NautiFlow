/** Génère des courbes de niveau (isobathes) ondulées, déterministes (rendu serveur identique au client). */
export function isobathPaths(options: {
  width: number;
  height: number;
  count: number;
  /** Décale la phase des ondulations pour obtenir des compositions différentes. */
  seed?: number;
  /** Premier y et dernier y occupés par les courbes. */
  top?: number;
  bottom?: number;
}): string[] {
  const { width, height, count, seed = 0, top = height * 0.08, bottom = height * 0.92 } = options;
  const step = width / 8;
  const paths: string[] = [];
  for (let k = 0; k < count; k += 1) {
    const base = top + ((bottom - top) * k) / Math.max(count - 1, 1);
    const points: Array<[number, number]> = [];
    for (let x = -step; x <= width + step * 1.01; x += step) {
      const amp = 0.035 * height * (1 + 0.35 * Math.sin(k * 0.9 + seed));
      const y =
        base +
        amp * Math.sin(x / (width * 0.16) + k * 0.55 + seed) +
        amp * 0.45 * Math.sin(x / (width * 0.07) + k * 1.3 + seed * 2);
      points.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    }
    const [first, second, ...rest] = points;
    let d = `M${first[0]} ${first[1]} Q${first[0] + step / 2} ${first[1]} ${second[0]} ${second[1]}`;
    for (const p of rest) d += ` T${p[0]} ${p[1]}`;
    paths.push(d);
  }
  return paths;
}
