# L'Ensimien — Site web

Site web du journal étudiant de l'ENSIM. Il affiche le dernier numéro, les archives et les informations de contact.

---

## Comment ajouter un nouveau numéro ?

Quand un nouveau numéro sort, voici les **3 choses à faire** :

### 1. Ajouter les fichiers du numéro

- Copie le **PDF** dans le dossier `numeros/`
  → Nomme-le `ensimien-XX.pdf` (XX = numéro sur 2 chiffres, ex : `ensimien-07.pdf`)

- Copie la **photo de couverture** (JPG ou PNG) dans `assets/couvertures/`
  → Nomme-la `ensimien-XX.jpg`

### 2. Modifier le fichier `data/numeros.json`

Ouvre `data/numeros.json` avec un éditeur de texte (Bloc-notes, VS Code, Notepad++…).

**Ajoute un bloc au tout début de la liste**, juste après le premier `[` :

```json
{
  "numero": 7,
  "titre": "L'Ensimien n°7",
  "date": "2026-09-01",
  "theme": "Thème du numéro",
  "couverture": "assets/couvertures/ensimien-07.jpg",
  "pdf": "numeros/ensimien-07.pdf",
  "resume": "Résumé court du numéro (facultatif, peut rester vide).",
  "a_la_une": true
},
```

> **Attention :** pense à mettre l'ancien numéro à `"a_la_une": false` pour qu'il ne soit plus affiché en premier.

Le fichier ressemble à ça une fois modifié :

```json
[
  {
    "numero": 7,
    ...
    "a_la_une": true
  },
  {
    "numero": 6,
    ...
    "a_la_une": false
  },
  ...
]
```

### 3. Envoyer les modifications sur GitHub

Pousse les 3 fichiers modifiés sur GitHub (le PDF, la couverture et `numeros.json`).  
Le site se met à jour **automatiquement en 1 à 2 minutes**.

---

## Comment prévisualiser le site sur son ordinateur ?

Le site charge des données depuis un fichier, ce qui ne fonctionne pas en ouvrant simplement `index.html` dans un navigateur. Il faut utiliser un mini-serveur local.

**La solution la plus simple :**

1. Installe [VS Code](https://code.visualstudio.com/) si ce n'est pas déjà fait
2. Installe l'extension **Live Server** (cherche "Live Server" dans l'onglet Extensions de VS Code)
3. Ouvre le dossier du projet dans VS Code (`Fichier > Ouvrir un dossier…`)
4. Clique droit sur `index.html` → **"Open with Live Server"**
5. Le site s'ouvre dans ton navigateur et se rafraîchit automatiquement quand tu modifies un fichier

---

## Comment le site se met à jour après un envoi sur GitHub ?

Le site est hébergé sur **GitHub Pages**. C'est un service gratuit qui publie automatiquement les fichiers d'un dépôt GitHub.

Dès que tu envoies (« pousses ») des modifications sur la branche principale :
- GitHub détecte les nouveaux fichiers
- Il met à jour le site en **1 à 2 minutes**
- Aucune autre manipulation n'est nécessaire

Tu peux vérifier l'avancement dans l'onglet **Actions** du dépôt GitHub.

---

## Structure des dossiers (pour référence)

```
/
├── index.html            → Page d'accueil
├── numero-actuel.html    → Page du dernier numéro
├── archives.html         → Toutes les archives
├── contact.html          → Contact / nous rejoindre
├── css/style.css         → Mise en page et couleurs (ne pas modifier sauf si tu sais ce que tu fais)
├── js/main.js            → Fonctionnement du site (ne pas modifier)
├── data/
│   └── numeros.json      → LE fichier à modifier à chaque parution ✏️
├── assets/couvertures/   → Photos de couverture (JPG/PNG)
└── numeros/              → Fichiers PDF
```
