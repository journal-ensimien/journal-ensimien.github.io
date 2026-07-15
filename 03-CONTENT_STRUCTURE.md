# Structure de contenu — L'Ensimien

## Arborescence de fichiers proposée

```
/
├── index.html                 → Accueil
├── numero-actuel.html         → Dernier numéro
├── archives.html              → Toutes les archives
├── contact.html                → Contact / Nous rejoindre
├── css/
│   └── style.css
├── js/
│   └── main.js                → charge numeros.json, génère les cartes
├── data/
│   └── numeros.json           → LE fichier à modifier à chaque parution
├── assets/
│   ├── couvertures/           → images JPG/PNG des couvertures (une par numéro)
│   └── logo/
└── numeros/                   → les PDF eux-mêmes
    ├── ensimien-01.pdf
    ├── ensimien-02.pdf
    └── ...
```

## Fichier de config `data/numeros.json`

C'est le seul fichier que l'équipe de l'association aura besoin de modifier pour publier un nouveau
numéro. Format simple, pas de code à toucher.

```json
[
  {
    "numero": 24,
    "titre": "L'Ensimien n°24",
    "date": "2026-03-01",
    "theme": "Spécial rentrée",
    "couverture": "assets/couvertures/ensimien-24.jpg",
    "pdf": "numeros/ensimien-24.pdf",
    "resume": "Au sommaire : le retour du gala, portrait de la nouvelle promo, et le mot du BDE.",
    "a_la_une": true
  },
  {
    "numero": 23,
    "titre": "L'Ensimien n°23",
    "date": "2025-12-01",
    "theme": "Spécial Noël",
    "couverture": "assets/couvertures/ensimien-23.jpg",
    "pdf": "numeros/ensimien-23.pdf",
    "resume": "",
    "a_la_une": false
  }
]
```

### Règles pour ce fichier

- Un seul numéro doit avoir `"a_la_une": true` à la fois (c'est celui qui s'affiche en hero sur
  l'accueil et sur la page "Dernier numéro"). Quand un nouveau numéro sort, on passe l'ancien à
  `false` et le nouveau à `true`.
- `"resume"` peut rester vide (`""`) si pas de résumé disponible — le site doit gérer ce cas sans
  erreur d'affichage.
- Les numéros sont triés par date décroissante automatiquement par le JS, pas besoin de les ranger
  dans l'ordre dans le fichier.
- Le nommage des fichiers PDF et couvertures doit suivre le pattern `ensimien-XX.pdf` /
  `ensimien-XX.jpg` pour rester cohérent (XX = numéro sur 2 chiffres).

## Détail des pages

### `index.html` — Accueil

- Masthead avec nom "L'Ensimien" + tagline courte (à rédiger, ex: *"Le journal de l'ENSIM depuis
  [année de création]"*)
- Hero : numéro marqué `a_la_une: true`
- Marquee avec les titres/thèmes des 5 derniers numéros
- Bloc "Qui sommes-nous" : 2-3 phrases sur l'association (**contenu à fournir par l'utilisateur**)
- Aperçu des 3-4 derniers numéros (hors le numéro à la une) + lien vers `archives.html`

### `numero-actuel.html` — Dernier numéro

- Reprend le numéro `a_la_une: true`
- Couverture en grand
- Bouton "Télécharger le PDF" (lien direct vers le fichier)
- Lecteur PDF intégré en option (`<iframe>` vers le PDF) — à activer si le PDF n'est pas trop lourd
- Résumé si disponible

### `archives.html` — Archives

- Compteur du nombre total de numéros (calculé automatiquement depuis `numeros.json`)
- Grille de toutes les couvertures (effet "punaisé", voir `02-DESIGN_SYSTEM.md`)
- Filtre par année (généré automatiquement à partir des dates dans `numeros.json`)
- Chaque carte : couverture + numéro + date + bouton télécharger

### `contact.html` — Contact / Nous rejoindre

Contenu à fournir par l'utilisateur, structure suggérée :
- Adresse email de contact de l'association
- Réseaux sociaux (Instagram, etc. si existants)
- Comment rejoindre l'équipe (candidature, réunions, etc.)
- Éventuellement : lien vers l'école (ENSIM) ou le BDE

## Contenu textuel à rédiger (placeholders à remplacer)

Ces textes ne doivent PAS être générés automatiquement par Claude Code — à écrire par l'équipe de
l'association pour que le ton soit le bon :

- Tagline du journal (accueil)
- Texte "Qui sommes-nous" (2-3 phrases, accueil)
- Contenu complet de la page Contact
- Résumés (`resume`) de chaque numéro dans `numeros.json` (peuvent être ajoutés progressivement)

Claude Code peut mettre des textes provisoires clairement identifiables (ex: commentaire HTML
`<!-- TODO: texte à valider par l'asso -->`) en attendant.
