import Link from "next/link";
import { siteConfig } from "@/content/site-config";

/** Bandeau global non sticky (D9). */
export function PrototypeBanner() {
  return (
    <aside aria-label="Statut du prototype" className="bg-surface-alt text-ink">
      <p className="mx-auto max-w-300 px-4 py-2 text-center text-sm sm:px-6">
        {siteConfig.prototypeBanner}{" "}
        <Link href="/politique-confidentialite" className="font-bold underline underline-offset-2 text-sea-700">
          En savoir plus
        </Link>
      </p>
    </aside>
  );
}
