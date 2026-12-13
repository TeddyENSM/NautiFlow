import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { Logo } from "@/components/brand/logo";

function LinkList({ title, links }: { title: string; links: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <div>
      <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">{title}</h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const { nav, footer, zone, contact } = siteConfig;
  return (
    <footer className="bg-ink text-surface" data-on-dark>
      <div className="mx-auto grid max-w-300 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo variant="horizontal" tone="mono" className="text-2xl text-surface" />
          <p className="mt-4 max-w-md text-surface/90">{footer.blurb}</p>
          <p className="mt-4 text-sm text-surface/80">
            Zone : {zone.summary}
          </p>
          <p className="mt-4 text-sm font-bold text-surface">{footer.projectTeam}</p>
        </div>
        <nav aria-label="Pied de page : navigation">
          <LinkList title="Navigation" links={nav.primary} />
        </nav>
        <nav aria-label="Pied de page : services">
          <LinkList title="Nos services" links={[...nav.footerServices, ...nav.footerMore]} />
        </nav>
        <div>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-sea-300">Contact</h2>
          <p className="text-sm text-surface/90">E-mail : {contact.email}</p>
          <p className="text-sm text-surface/90">Téléphone : {contact.phone}</p>
          <p className="mt-2 text-sm text-surface/80">{contact.note}</p>
          <Link href="/contact" className="mt-3 inline-flex min-h-8 items-center font-bold underline underline-offset-4">
            Page contact
          </Link>
        </div>
      </div>
      <div className="border-t border-surface/15">
        <div className="mx-auto flex max-w-300 flex-col gap-3 px-4 py-6 text-sm sm:px-6 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Informations légales">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {nav.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-surface/80">{siteConfig.prototypeBanner}</p>
        </div>
      </div>
    </footer>
  );
}
