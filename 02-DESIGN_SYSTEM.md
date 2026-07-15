# Système de design — L'Ensimien

## Direction

Esprit **fanzine étudiant / risographie** : le journal papier redevient un objet qu'on manipule,
même en numérique. On évite l'effet "site vitrine générique" — les anciens numéros sont montrés
comme de vraies couvertures physiques (légèrement inclinées, effet pinboard), pas comme des lignes
dans un tableau ou des cartes toutes identiques.

On évite volontairement les partis pris trop vus : fond crème + accent terracotta, fond noir +
accent néon unique, mise en page "broadsheet" tout en filets fins. On assume la couleur et le côté
un peu bricolé, cohérent avec l'univers d'un journal étudiant.

## Palette (style impression risographie)

| Rôle | Couleur | Hex |
|---|---|---|
| Fond papier | Blanc cassé teinté vert d'eau | `#EDF1EA` |
| Encre principale (texte) | Bleu nuit profond | `#1B1F3B` |
| Accent 1 (le plus utilisé) | Rose riso | `#FF3EA5` |
| Accent 2 | Bleu électrique | `#0057FF` |
| Accent 3 | Orange/jaune riso | `#FFB800` |
| Surface carte / bloc | Blanc pur | `#FFFFFF` |

Règle d'usage : le rose (`#FF3EA5`) est la couleur signature (liens, boutons principaux, éléments
interactifs). Le bleu électrique et l'orange servent à catégoriser ou ponctuer (badges "Nouveau",
numéro de l'édition, liens secondaires) — jamais les trois accents dans le même bloc visuel.

## Typographie

- **Display (titres, mastheads)** : `Archivo Black` (Google Fonts) — condensée, épaisse, esprit
  titraille de journal. Utilisée en majuscules pour les grands titres uniquement.
- **Corps de texte** : `Source Serif 4` (Google Fonts) — lisible, chaleureux, évoque le papier
  imprimé sans tomber dans le cliché du serif "premium corporate".
- **Utilitaire (dates, numéros d'édition, métadonnées)** : `Space Mono` (Google Fonts) — apporte le
  côté "fiche technique" / tampon, cohérent avec l'esprit fanzine.

Échelle : titres H1 très larges (clamp 2.5rem–5rem), hiérarchie marquée entre H1/H2 et le corps de
texte. Interlignage généreux sur le corps de texte pour la lisibilité.

## Layout

### Page d'accueil
```
[ Bandeau titre "L'ENSIMIEN" + tagline, esprit masthead de journal ]
[ HERO : couverture du dernier numéro, légèrement inclinée, "punaisée",
  avec CTA "Lire ce numéro" + "Télécharger le PDF" ]
[ Bandeau défilant (marquee) avec les titres des derniers articles/numéros ]
[ Bloc présentation courte de l'association + CTA vers Contact ]
[ Aperçu de 3-4 derniers numéros avec lien "Voir toutes les archives" ]
```

### Page "Dernier numéro"
```
[ Grande couverture + métadonnées (numéro, date, thème) ]
[ Lecteur PDF intégré (iframe) OU visuel + bouton téléchargement bien visible ]
[ Résumé / sommaire du numéro si disponible ]
```

### Page "Archives"
```
[ Titre + compteur "XX numéros archivés" ]
[ Grille de couvertures façon pinboard : légère rotation aléatoire par carte,
  effet "punaise" ou "scotch" en CSS, hover qui redresse la carte ]
[ Filtre simple par année (pas de recherche complexe) ]
[ Chaque carte : couverture, numéro, date, bouton télécharger ]
```

### Page Contact
```
[ Titre ]
[ Bloc simple : email de contact, réseaux sociaux, comment rejoindre l'asso ]
[ Pas de formulaire complexe — un mailto: suffit pour rester 100% statique ]
```

## Élément signature

**Les cartes "punaisées"** : chaque couverture de numéro (accueil + archives) est affichée avec une
légère rotation aléatoire (entre -4° et +4°) et une ombre portée douce, comme si elle était
physiquement épinglée à un panneau. Au survol (ou au tap sur mobile), la carte se redresse et
s'agrandit légèrement. Cet effet incarne directement le sujet : un journal papier qu'on redécouvre
en numérique, pas un PDF générique dans une liste.

## Motion

- Effet de redressement au hover sur les cartes de couverture (transition douce, ~200ms)
- Bandeau défilant (marquee) en continu sur la page d'accueil, vitesse lente, en pause au hover
- Pas d'animations superflues ailleurs — le mouvement sert uniquement le signature element et le
  confort de lecture
- Respecter `prefers-reduced-motion` : désactiver le marquee et les transitions si l'utilisateur l'a
  demandé

## Accessibilité

- Contraste texte/fond validé (bleu nuit `#1B1F3B` sur fond papier `#EDF1EA` : largement conforme
  AA)
- Focus clavier visible sur tous les éléments interactifs (contour rose `#FF3EA5`)
- Alt text descriptif sur chaque couverture de numéro (ex: "Couverture de L'Ensimien n°12, mars 2024")
- Le marquee ne doit pas être le seul moyen d'accéder à l'information qu'il contient
