# NautiFlow : design system

Direction : maritime moderne, haut de gamme, technique. Références : cartes marines, instruments de navigation, architecture navale. À éviter : look « template généré », futurisme, couleurs criardes, animations excessives.

## 1. Tokens (définis dans `src/app/globals.css`, `@theme`)

| Token Tailwind | Hex | Rôle |
|---|---|---|
| `ink` | #092333 | Fond sombre, texte principal sur clair |
| `sea-700` | #164B63 | Sections sombres secondaires, texte fort, bordures de champ, liens en texte courant |
| `sea-600` | #1F6E75 | Liens de navigation et boutons secondaires sur clair |
| `sea-500` | #2A8990 | Décor et UI non textuelle uniquement (isobathes, icônes, filets) |
| `sea-300` | #6FC3C9 | Liens et accents sur fond sombre |
| `surface` | #F5F4F0 | Fond clair principal, texte sur sombre |
| `surface-alt` | #E7ECEC | Surfaces, cartes, bandeau prototype |
| `accent` | #E49A54 | Aplat de bouton principal (texte `ink`), ou texte sur `ink` |
| `danger` | #B3261E | Erreurs |
| `warning-text` | #9A5413 | Avertissements |
| `muted` | #4F6B78 | Texte secondaire, placeholders |

Rayons : `rounded-sm` 2px (champs, tags), `rounded-md` 4px (cartes, boutons), pastilles `rounded-full`. Ombre unique : `shadow-pop`. Filets 1px plutôt qu'ombres. Espacement : échelle Tailwind par défaut. Sections : 96px (desktop) ou 64px (mobile). Conteneur 1200px.

## 2. Contrastes (WCAG 2.x, calculés)

| Texte / fond | Ratio | Usage |
|---|---|---|
| ink / surface | 14.68 | Texte courant |
| ink / surface-alt | 13.55 | Texte courant |
| sea-700 / surface | 8.59 | Texte fort, liens soulignés |
| sea-700 / surface-alt | 7.93 | Idem |
| sea-600 / surface | 5.38 | Navigation, boutons secondaires |
| sea-600 / surface-alt | 4.97 | Idem |
| surface / sea-600 | 5.92 | Texte sur bouton secondaire plein |
| muted / surface | 5.15 | Texte secondaire, placeholder |
| danger / surface | 5.94 | Erreurs |
| warning-text / surface | 5.23 | Avertissements |
| accent / ink | 6.96 | Texte orange sur fond nuit |
| ink / accent | 6.96 | Bouton principal |
| sea-300 / ink | 7.94 | Liens sur sombre |
| sea-300 / sea-700 | 4.65 | Liens sur océan (limite) |

Interdits : `sea-500` en texte (3.76 sur surface) ; `accent` en texte ou en icône porteuse de sens sur fond clair (2.11) ; texte blanc sur `accent` (2.32) ; `sea-700` sur `ink` (1.71). `accent` sur `sea-700` : 4.07, grand texte et éléments d'interface seulement (>= 3:1). Ne jamais indiquer un état par la couleur seule.

## 3. Typographie
- `font-display` : Fraunces, titres, 500 à 600.
- `font-sans` : Manrope, texte et interface, 400 / 500 / 700 ; `tabular-nums` pour les données.
- Corps 16px mini, interligne 1.6. Légendes en capitales espacées (0.08em), 12px minimum.
- Un seul `h1` par page ; hiérarchie sans saut de niveau.

## 4. Mise en page
Grille 12 colonnes, gouttière 24px (16 mobile). Points de rupture Tailwind par défaut. Desktop soigné, puis adaptation : navigation mobile en `<details>`, formulaires en une colonne, tableaux transformés en listes ou défilement contrôlé, cibles tactiles 44px.

## 5. Composants de marque (`src/components/brand`, Server Components)
| Composant | Props | Usage et accessibilité |
|---|---|---|
| `Logo` | `variant` horizontal ou icon, `tone` color ou mono, `decorative`, `title`, `className` | Horizontal : taille via `font-size`. Mono : `currentColor` (fond sombre : `text-surface`). Icône : `role="img"` nommé, ou `decorative` dans un lien déjà nommé |
| `HeroIllustration` | `className`, `title`, `decorative` | Carte marine stylisée, route à waypoints, voilier. Animation du tracé seulement avec `prefers-reduced-motion: no-preference` |
| `ZoneMap` | `className`, `showLegend` | Carte schématique, légende HTML numérotée, mention « Carte schématique, non destinée à la navigation. » |
| `ProcessDiagram` | `steps`, `tone`, `headingAs`, `className` | 5 étapes (accueil) ou 8 (`/fonctionnement`). Texte en HTML, route décorative |
| `ServiceIllustration` | `kind` convoyage, cargaison ou route (bateau sur remorque), `className`, `title`, `decorative` | Schémas des trois modes de transfert |
| `Pattern` | `kind` isobathes ou graticule, `className`, `seed` | Fond décoratif `aria-hidden`, trait `currentColor` |

Logo : une coque abstraite posée sur la ligne d'eau, une trajectoire pointillée et un waypoint orange. Version couleur sur fond clair, version monochrome pour sombre ou impression.
Motifs : isobathes en `sea-500` à 20-40 % d'opacité sur fond sombre ; graticule fin avec repères de degrés ; une rose des vents par écran maximum. Pas de photo de source incertaine ; sans imagerie, dessins techniques SVG.

## 6. Composants d'interface (`src/components/ui`, maintenus par archi) et états
| Composant | États à couvrir |
|---|---|
| Bouton principal | repos : fond `accent`, texte `ink` ; survol : accent plus clair ; focus visible ; désactivé : texte `muted`, jamais de texte blanc |
| Bouton secondaire | contour 2px `sea-700` + texte `sea-700` ; sur sombre : contour et texte `surface` |
| Lien | texte courant : `sea-700` souligné ; sur sombre : `sea-300` souligné ; navigation : `sea-600` |
| Champ, select, textarea | label visible, aide, bordure `sea-700`, erreur : `danger` + icône + texte relié par `aria-describedby` ; placeholder `muted`, jamais seul |
| Radio-cartes, case à cocher | zone cliquable 44px, état coché par forme et couleur |
| Stepper (formulaire) | étape en cours, terminée, à venir ; libellé textuel ; `aria-current="step"` ; focus déplacé sur le titre d'étape |
| Alerte | informatif, avertissement (`warning-text`), erreur (`danger`), toujours icône + texte |
| Bandeau prototype | non sticky, fond `surface-alt`, texte `ink` |
| Carte de service | illustration, titre, description, situations, bouton |
| Badge de statut | texte + icône, pas de couleur seule |
| Tableau (dashboard) | en-têtes `th scope`, lignes lisibles, version liste sur mobile |

Focus : anneau 3px `ink` + offset 2px sur clair ; `accent` sur fond sombre (`data-on-dark` sur le conteneur). `scroll-padding-top` et `scroll-margin-top` pour que le header sticky ne masque pas le focus.

## 7. Iconographie
`lucide-react` pour les icônes d'interface (trait 1.5 à 2px, `currentColor`, décoratives en `aria-hidden`). Illustrations et logo : SVG originaux du dossier `brand`.

## 8. Accessibilité et mouvement
`lang="fr"`, skip link, labels visibles, cibles 44px, zoom 200 % et reflow 320px, `prefers-reduced-motion` respecté, un seul thème clair (`color-scheme: light`).

## 9. Ton éditorial
Vouvoiement, phrases courtes, vocabulaire marin exact. Jamais : garanti, sans risque, nos clients, nos skippers, nos partenaires, prix à partir de, devis instantané, tracking (voir `docs/maritime-terminology.md`). Toute donnée absente est affichée « [À compléter] » ; toute donnée fictive est annoncée comme telle.
