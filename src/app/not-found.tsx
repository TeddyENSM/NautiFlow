import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-sea-600">Erreur 404</p>
      <h1 className="mt-3 font-display text-4xl font-medium md:text-5xl">Page introuvable</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        Cette page n&apos;existe pas ou a été déplacée. Reprenez la route depuis l&apos;accueil.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <LinkButton href="/">Retour à l&apos;accueil</LinkButton>
        <LinkButton href="/demande-transfert" variant="secondary">
          Demander un transfert
        </LinkButton>
      </div>
    </Container>
  );
}
