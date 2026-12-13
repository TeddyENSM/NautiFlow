import type { FaqEntry, PageMeta } from "./types";

/** FAQ : thèmes du cahier, plus transport routier et devis. Réponses prudentes, aucune règle juridique inventée. */

export const faqMeta = {
  title: "Questions fréquentes sur le transfert de bateau",
  description:
    "Convoyage ou transport embarqué, bateau non navigable, qualifications, assurances, météo, délais, tarification, responsabilités et zone géographique : réponses prudentes.",
} satisfies PageMeta;

export const faqEntries = [
  {
    id: "difference",
    theme: "Convoyage, transport embarqué et transport routier",
    question: "Quelle est la différence entre convoyage, transport embarqué et transport routier ?",
    answer: [
      "Dans un convoyage, le bateau navigue par ses propres moyens avec un skipper professionnel. Dans un transport embarqué, il est chargé à bord d'un navire adapté. Dans un transport routier, il voyage sur remorque ou porte-bateau.",
      "Le choix dépend de l'état du bateau, de ses dimensions, de la saison et de votre projet. L'étude de chaque demande propose une orientation, sans engagement.",
    ],
  },
  {
    id: "non-navigable",
    theme: "Bateau non navigable",
    question: "Mon bateau ne navigue pas : est-ce possible ?",
    answer: [
      "Un bateau qui ne navigue pas se prête rarement à un convoyage. Le transport comme cargaison ou le transport routier peuvent alors être étudiés, selon ses dimensions, sa masse et les possibilités de manutention.",
      "Cette solution n'est pas disponible sur tous les trajets : elle est étudiée au cas par cas.",
    ],
  },
  {
    id: "informations",
    theme: "Informations nécessaires",
    question: "Quelles informations dois-je fournir ?",
    answer: [
      "Type de bateau, longueur, largeur, tirant d'eau, masse estimée, propulsion, état général, ports de départ et d'arrivée, dates souhaitées et flexibilité.",
      "Plus ces informations sont précises, plus l'étude est pertinente. Vous pouvez indiquer « incertain » quand vous ne savez pas.",
    ],
  },
  {
    id: "qualifications",
    theme: "Qualifications des professionnels",
    question: "Quelles qualifications ont les professionnels ?",
    answer: [
      "NautiFlow vise à mettre en relation des professionnels indépendants dont l'expérience correspond au bateau et au trajet. Aucun diplôme unique n'est présenté comme obligatoire.",
      "Les qualifications requises dépendent des fonctions à bord, du navire et du cadre juridique applicable : à vérifier selon votre situation, auprès des professionnels concernés et des administrations compétentes.",
      "Ce prototype ne compte aucun professionnel inscrit.",
    ],
  },
  {
    id: "assurances",
    theme: "Assurances",
    question: "Mon bateau est-il assuré pendant le transfert ?",
    answer: [
      "Aucune couverture n'est active sur ce prototype. Dans un projet réel, les conditions d'assurance seraient précisées dans chaque étude, et NautiFlow demanderait les attestations des prestataires.",
      "Nous vous invitons à vérifier votre propre contrat : navigation par un tiers, usage rémunéré, transport terrestre, levage et mise à l'eau. Beaucoup de contrats prévoient des conditions ou des exclusions : l'assureur est l'interlocuteur adapté. Une couverture complémentaire peut parfois être étudiée avec lui.",
      "Plus de détails sur la page Sécurité et assurances.",
    ],
  },
  {
    id: "meteo",
    theme: "Météo",
    question: "Que se passe-t-il si la météo est défavorable ?",
    answer: [
      "Un convoyage dépend des conditions météorologiques. Le départ peut être décalé, interrompu ou dérouté à l'appréciation du skipper.",
      "Pour cette raison, les dates annoncées sont indicatives. Un transport embarqué est moins directement exposé à la météo, mais reste soumis aux conditions de chargement et de navigation du navire.",
    ],
  },
  {
    id: "delais",
    theme: "Délais",
    question: "Quels sont les délais ?",
    answer: [
      "Aucun délai n'est promis. Il dépend de la disponibilité des professionnels, de la météo, de l'état du bateau et du trajet.",
      "Indiquer une flexibilité sur les dates facilite l'étude.",
    ],
  },
  {
    id: "tarification",
    theme: "Tarification",
    question: "Combien coûte un transfert ? Pourquoi aucun prix n'est affiché ?",
    answer: [
      "Ce prototype n'affiche aucun prix, et le simulateur n'en calcule pas : aucun devis réel n'a encore permis de les établir sérieusement.",
      "Le coût dépend de la distance, des dimensions et de la masse, de la saison, du grutage, du mât, d'un éventuel transport exceptionnel, du retour du convoyeur et de l'urgence. Le simulateur indique le poids de chacun de ces facteurs, sans montant.",
      "Dans un projet réel, le chiffrage serait établi sur devis après étude, avec les propositions des professionnels, avant toute validation.",
    ],
  },
  {
    id: "route",
    theme: "Transport routier",
    question: "Mon bateau peut-il voyager par la route ?",
    answer: [
      "Cela dépend de sa largeur, de sa longueur, de sa masse, de son mât et des accès aux sites. Au-delà de 2,55 m de large ou de 16,5 m de long, un transport exceptionnel est nécessaire, avec déclaration ou autorisation selon la catégorie (source : service-public.fr).",
      "Le transporteur indépendant est le professionnel compétent pour ces démarches. Le transport routier est étudié au cas par cas.",
    ],
  },
  {
    id: "devis",
    theme: "Devis",
    question: "Comment obtenir un devis ?",
    answer: [
      "Faites d'abord la simulation, puis transformez-la en demande de transfert. Dans un projet réel, l'étude donnerait lieu à des propositions de prestataires indépendants, présentées avant toute validation.",
      "Sur ce prototype, aucune demande n'est envoyée.",
    ],
  },
  {
    id: "responsabilites",
    theme: "Responsabilités",
    question: "Qui est responsable pendant la mission ?",
    answer: [
      "NautiFlow coordonne et ne réalise pas elle-même les missions. Elles sont confiées à des prestataires indépendants, dont les responsabilités et conditions sont précisées dans le contrat convenu avec eux.",
      "Les modalités de responsabilité sont à lire attentivement avant toute validation. Les conditions générales de ce site sont un modèle à compléter.",
    ],
  },
  {
    id: "zone",
    theme: "Zone géographique",
    question: "Où intervenez-vous ?",
    answer: [
      "La zone de lancement est la façade Atlantique : Bretagne, Loire-Atlantique, Vendée et Charente-Maritime, jusqu'à La Rochelle.",
      "Un trajet hors de cette zone peut être étudié, sans assurance de réponse. Aucun bureau ni partenaire n'est implanté dans ces régions à ce stade.",
    ],
  },
] as const satisfies readonly FaqEntry[];

/** Sous-ensembles à afficher en bas des pages de services. */
export const faqForService = {
  convoyage: ["difference", "qualifications", "meteo", "delais", "assurances"],
  transport: ["difference", "non-navigable", "assurances", "responsabilites", "zone"],
  road: ["route", "non-navigable", "assurances", "tarification", "responsabilites"],
} as const;

export function getFaqSubset(ids: readonly string[]): readonly FaqEntry[] {
  return faqEntries.filter((entry) => ids.includes(entry.id));
}
