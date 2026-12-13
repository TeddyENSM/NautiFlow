"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/cn";
import { LinkButton } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

const { primary, headerCta } = siteConfig.nav;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** En-tête sticky : se compacte discrètement au défilement ; menu mobile en disclosure. */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openFor, setOpenFor] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // Le menu se ferme dès que la route change (sans effet ni setState dérivé).
  const open = openFor === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-sea-700/10 bg-surface/95 backdrop-blur transition-shadow",
        scrolled && "shadow-pop",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-300 items-center justify-between gap-4 px-4 transition-[padding] sm:px-6",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <Link href="/" aria-label="NautiFlow, accueil" className="shrink-0">
          <span className="sm:hidden">
            <Logo variant="icon" decorative className="size-10" />
          </span>
          <span className="hidden sm:block">
            <Logo variant="horizontal" decorative className="text-2xl" />
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center xl:gap-1">
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center whitespace-nowrap rounded-sm px-2 text-sm font-bold underline-offset-4 hover:underline xl:px-3",
                    isActive(pathname, item.href) ? "text-sea-700 underline" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton href={headerCta.href} className="px-3 text-sm sm:px-4">
            {headerCta.label}
          </LinkButton>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpenFor(open ? null : pathname)}
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border-2 border-sea-700 px-2 font-bold text-sea-700 sm:px-3 xl:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            <span className="sr-only sm:not-sr-only">{open ? "Fermer le menu" : "Menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!open}
        className="border-t border-sea-700/10 bg-surface xl:hidden"
      >
        <ul className="mx-auto max-w-300 px-4 py-3 sm:px-6">
          {primary.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center border-b border-sea-700/10 text-lg font-bold",
                  isActive(pathname, item.href) ? "text-sea-700" : "text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}

        </ul>
      </nav>
    </header>
  );
}
