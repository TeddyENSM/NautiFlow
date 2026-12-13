/**
 * Couleurs utilisées dans les SVG de marque. Elles lisent les tokens Tailwind
 * (`@theme` dans globals.css) avec la valeur hexadécimale en repli, pour que
 * chaque SVG reste correct même rendu hors de l'application (aperçu, export).
 */
export const palette = {
  ink: "var(--color-ink, #092333)",
  sea700: "var(--color-sea-700, #164B63)",
  sea600: "var(--color-sea-600, #1F6E75)",
  sea500: "var(--color-sea-500, #2A8990)",
  sea300: "var(--color-sea-300, #6FC3C9)",
  surface: "var(--color-surface, #F5F4F0)",
  surfaceAlt: "var(--color-surface-alt, #E7ECEC)",
  accent: "var(--color-accent, #E49A54)",
} as const;
