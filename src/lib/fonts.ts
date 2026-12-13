import { Fraunces, Manrope } from "next/font/google";

/** Titres. Variable font, auto-hébergée au build (aucune requête vers Google côté visiteur). */
export const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

/** Texte et interface. */
export const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});
