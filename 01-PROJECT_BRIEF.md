# Projet : Site web de l'Ensimien

## Contexte

L'Ensimien est le journal papier de l'ENSIM (École Nationale Supérieure d'Ingénieurs du Mans), publié
tous les 2 à 3 mois par une association étudiante. Il couvre l'actualité de l'école : vie associative,
événements, portraits, humour, etc.

Ce site web est la **version numérique de vitrine** du journal : il permet de consulter le dernier
numéro, de parcourir les archives, et de contacter l'association.

## Objectif

Un site simple, statique, rapide, et durable dans le temps — géré par des étudiants qui tourneront
d'une année sur l'autre, donc la maintenance doit être **la plus simple possible** (pas de backend,
pas de base de données, pas de build complexe).

## Public cible

- Élèves actuels de l'ENSIM
- Anciens élèves / alumni
- Personnel de l'école
- Familles / visiteurs lors de journées portes ouvertes

## Contraintes techniques

- **Hébergement : GitHub Pages** → le site doit être 100% statique (HTML/CSS/JS, pas de serveur,
  pas de framework nécessitant un build lourd — vanilla JS ou un framework qui compile en statique
  si besoin, mais vanilla est préféré pour la simplicité de maintenance).
- **Pas de base de données.** Les numéros du journal sont référencés dans un fichier de config
  simple (voir `03-CONTENT_STRUCTURE.md`).
- **PDF hébergés directement dans le dépôt Git**, dans un dossier dédié.
- Le site doit être **responsive** (mobile en priorité, beaucoup de consultation se fera sur
  téléphone).
- Accessibilité de base : contrastes suffisants, focus clavier visible, alt text sur les images.

## Pages attendues

1. **Accueil** — présentation rapide de l'asso + mise en avant du dernier numéro publié
2. **Dernier numéro** — page dédiée au numéro en cours (grand format, lecture/téléchargement)
3. **Archives** — tous les anciens numéros, consultables et téléchargeables
4. **Contact / Nous rejoindre** — comment contacter l'asso ou rejoindre l'équipe

Voir `03-CONTENT_STRUCTURE.md` pour le détail de chaque page.

## Direction artistique

Voir `02-DESIGN_SYSTEM.md` pour le système de design complet (couleurs, typographie, mise en page,
élément signature). En résumé : un esprit **fanzine étudiant / risographie**, coloré et dynamique,
qui traite les anciens numéros comme de vrais objets physiques plutôt que comme des lignes dans un
tableau.

## Ce que Claude Code doit produire

- Un site statique complet (HTML/CSS/JS) prêt à être poussé sur GitHub Pages
- Une structure de fichiers claire (voir `04-CLAUDE_CODE_GUIDE.md` pour l'ordre des étapes)
- Un fichier de config des numéros facile à éditer par quelqu'un qui ne sait pas coder
  (voir `03-CONTENT_STRUCTURE.md`)
- Un court `README.md` expliquant, en langage simple, comment publier un nouveau numéro

## Ce qui n'est PAS demandé (pour l'instant)

- Pas de moteur de recherche plein texte dans les PDF
- Pas de système de commentaires
- Pas de newsletter / inscription email
- Pas de compte utilisateur
- Pas de CMS (pas de Wordpress, pas de Contentful, etc.)

## Contenu réel à intégrer

- ~10 à 30 PDF de numéros existants (à fournir par l'utilisateur, pas générés par Claude Code)
- Textes de présentation de l'association (à rédiger — voir section "Copy" dans
  `03-CONTENT_STRUCTURE.md` pour les emplacements à remplir)
