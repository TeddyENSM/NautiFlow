/**
 * Configuration du site NautiFlow.
 * Toute valeur inconnue reste « [À compléter] » : rien n'est inventé (D8).
 */

export const PLACEHOLDER = "[À compléter]" as const;

export const siteConfig = {
  name: "NautiFlow",
  tagline: "Le bon transfert pour votre bateau, organisé de A à Z.",
  shortDescription:
    "NautiFlow est un projet de coordination de transferts de bateaux de plaisance sur la façade Atlantique : convoyage maritime ou transport embarqué, avec des professionnels indépendants.",
  /** Bandeau global (D9). Texte imposé. */
  prototypeBanner:
    "Prototype de projet entrepreneurial — les demandes et opérations présentées sur ce site sont simulées.",
  /** Mention sur /suivi et le dashboard (D9). */
  demoNotice: "Démonstration — données fictives",
  simulationNotice:
    "Cette demande est simulée : elle n'est envoyée à personne et aucun professionnel n'est contacté.",
  /** Coordonnées provisoires : à renseigner par le porteur de projet. */
  contact: {
    email: PLACEHOLDER,
    phone: PLACEHOLDER,
    address: PLACEHOLDER,
    openingHours: PLACEHOLDER,
    note: "Coordonnées provisoires : à compléter avant toute mise en ligne publique.",
  },
  publisher: {
    name: PLACEHOLDER,
    legalForm: PLACEHOLDER,
    registeredOffice: PLACEHOLDER,
    registrationNumber: PLACEHOLDER,
    publicationDirector: PLACEHOLDER,
    host: PLACEHOLDER,
    dataController: PLACEHOLDER,
    insurer: PLACEHOLDER,
  },
  zone: {
    label: "Façade Atlantique",
    summary:
      "Bretagne, Loire-Atlantique, Vendée et Charente-Maritime, jusqu'à La Rochelle.",
    regions: ["Bretagne", "Loire-Atlantique", "Vendée", "Charente-Maritime"],
    limit: "La Rochelle",
    /** Ports cités à titre géographique : aucun partenariat n'est sous-entendu. */
    examplePorts: [
      "Saint-Malo",
      "Brest",
      "Concarneau",
      "Lorient",
      "La Trinité-sur-Mer",
      "Saint-Nazaire",
      "Pornic",
      "Les Sables-d'Olonne",
      "La Rochelle",
    ],
    disclaimer:
      "Les ports cités situent la zone. Ils n'indiquent ni partenariat, ni bureau, ni service disponible sur chaque trajet.",
  },
  seo: {
    siteUrl: PLACEHOLDER,
    locale: "fr_FR",
    keywords: [
      "convoyage bateau",
      "convoyage maritime",
      "transport maritime de bateaux",
      "transfert de bateau",
      "transport de voilier",
      "déplacement bateau Bretagne",
      "convoyage bateau Atlantique",
      "transport bateau La Rochelle",
      "convoyage bateau Lorient",
      "transport bateau plaisance",
    ],
  },
  nav: {
    primary: [
      { label: "Accueil", href: "/" },
      { label: "Nos services", href: "/services" },
      { label: "Simulateur", href: "/simulateur" },
      { label: "Comment ça marche ?", href: "/fonctionnement" },
      { label: "Particuliers", href: "/particuliers" },
      { label: "Professionnels", href: "/professionnels" },
      { label: "Contact", href: "/contact" },
    ],
    headerCta: { label: "Demander un transfert", href: "/demande-transfert" },
    footerServices: [
      { label: "Convoyage maritime", href: "/services/convoyage-maritime" },
      { label: "Transport maritime comme cargaison", href: "/services/transport-maritime" },
      { label: "Transport routier", href: "/services/transport-routier" },
    ],
    footerMore: [
      { label: "Simulateur d'orientation", href: "/simulateur" },
      { label: "Sécurité et assurances", href: "/securite-assurances" },
      { label: "Suivi de démonstration", href: "/suivi" },
      { label: "Espace professionnel de démonstration", href: "/espace-professionnel-demo" },
      { label: "Questions fréquentes", href: "/faq" },
    ],
    legal: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Politique de confidentialité", href: "/politique-confidentialite" },
      { label: "Conditions générales", href: "/conditions-generales" },
    ],
  },
  footer: {
    /** Équipe du projet étudiant (prénoms fournis par le porteur de projet). */
    projectTeam: "Projet étudiant réalisé par Kennedy, Martin et Teddy.",
    blurb:
      "NautiFlow coordonne le transfert maritime de bateaux de plaisance avec des professionnels indépendants, sur la façade Atlantique.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
