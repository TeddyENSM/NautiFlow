import type { Metadata } from "next";
import { fraunces, manrope } from "@/lib/fonts";
import { PrototypeBanner } from "@/components/layout/prototype-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

export const ensureStatic = "navigation";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "NautiFlow",
  openGraph: {
    siteName: "NautiFlow",
    locale: "fr_FR",
    type: "website",
  },
  title: {
    default: "NautiFlow — Transfert maritime de bateaux de plaisance",
    template: "%s | NautiFlow",
  },
  description:
    "NautiFlow organise le transfert maritime de votre bateau : convoyage avec skipper professionnel ou transport comme cargaison. Prototype de projet entrepreneurial.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <PrototypeBanner />
        <SiteHeader />
        <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
