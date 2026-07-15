# Guide de construction — à donner à Claude Code

Lis d'abord `01-PROJECT_BRIEF.md`, `02-DESIGN_SYSTEM.md` et `03-CONTENT_STRUCTURE.md` dans ce dossier
avant de commencer. Ce fichier donne l'ordre des étapes.

## Étape 1 — Squelette du projet

- Crée l'arborescence décrite dans `03-CONTENT_STRUCTURE.md`
- Mets en place `data/numeros.json` avec 2-3 numéros d'exemple (données fictives) pour pouvoir
  développer avant que l'utilisateur fournisse ses vrais PDF/couvertures
- Charge les polices Google Fonts définies dans `02-DESIGN_SYSTEM.md` (Archivo Black, Source Serif 4,
  Space Mono)

## Étape 2 — CSS de base (`css/style.css`)

- Déclare les tokens du système de design en variables CSS (`:root { --couleur-fond: ...; }`)
- Construis la grille responsive (mobile-first)
- Implémente l'effet "carte punaisée" (rotation aléatoire légère, ombre, redressement au hover)
  décrit dans la section "Élément signature" de `02-DESIGN_SYSTEM.md`
- Implémente le marquee défilant, avec gestion de `prefers-reduced-motion`

## Étape 3 — JavaScript (`js/main.js`)

- Fonction qui charge `data/numeros.json` (fetch)
- Fonction qui trie les numéros par date décroissante
- Fonction qui génère dynamiquement les cartes de couverture (réutilisable pour accueil et archives)
- Fonction de filtre par année sur la page archives
- Gérer proprement le cas où `resume` est vide

## Étape 4 — Pages HTML

Construis dans cet ordre : `index.html` → `archives.html` → `numero-actuel.html` → `contact.html`.
Suis la structure détaillée dans `03-CONTENT_STRUCTURE.md` pour chaque page. Utilise des
`<!-- TODO -->` pour tout texte qui doit être rédigé par l'association (voir liste en fin de
`03-CONTENT_STRUCTURE.md`).

## Étape 5 — Vérifications

- Teste le rendu mobile (le site sera beaucoup consulté sur téléphone)
- Vérifie les contrastes de couleur
- Vérifie la navigation au clavier (focus visible)
- Vérifie que le site fonctionne si `numeros.json` est vide ou si un numéro n'a pas de résumé

## Étape 6 — Préparation GitHub Pages

- Vérifie qu'il n'y a aucun chemin absolu cassé (tout doit fonctionner en chemins relatifs, car le
  site sera servi depuis `tonpseudo.github.io/nom-du-repo/`)
- Crée un `README.md` à la racine expliquant, en langage simple et sans jargon technique :
  1. Comment ajouter un nouveau numéro (modifier `numeros.json`, ajouter le PDF et la couverture)
  2. Comment prévisualiser le site en local avant de publier
  3. Comment le site se met à jour une fois les fichiers poussés sur GitHub

## Ce qu'il ne faut PAS faire

- Ne pas ajouter de dépendances/build tool (webpack, Vite, etc.) — le site doit rester ouvrable
  directement, sans étape de compilation, pour que la maintenance future soit simple pour des
  étudiants qui changeront chaque année
- Ne pas inventer de contenu définitif pour les textes de présentation de l'association ou la page
  Contact — utiliser des placeholders clairement marqués
- Ne pas complexifier la gestion des numéros au-delà du fichier `numeros.json`
