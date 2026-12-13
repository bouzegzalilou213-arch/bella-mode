# Bella Mode — version HTML (GitHub Pages)

Boutique en ligne pour l'Algérie : vêtements et accessoires, prix en **DA**, commande
**sans paiement en ligne** (paiement à la livraison), envoyée directement sur **WhatsApp**.

Cette version est **100 % HTML / CSS / JavaScript** :

- aucun React, aucune compilation, aucun `npm install`
- 4 fichiers seulement à connaître : `index.html`, `style.css`, `config.js`, `app.js`
- fonctionne telle quelle sur **GitHub Pages** (gratuit)
- panier, filtres, fiche produit, formulaire de commande et message WhatsApp intégrés

---

## 1. Votre numéro WhatsApp

Le numéro **0551 54 03 73** est déjà configuré dans **`config.js`** :

```js
phone: "213551540373",
```

C'est le numéro qui reçoit toutes les commandes.

Pour le changer plus tard : mettez le nouveau numéro au **format international**,
sans `+` et sans espaces.

> Exemple : `0555 12 34 56` devient `213555123456`.

Dans ce même fichier, vous pouvez aussi modifier le nom, l'e-mail, Instagram
et les frais de livraison.

---

## 2. Modifier les produits (sans coder)

Tous les produits sont dans **`config.js`**. Chaque produit ressemble à ceci :

```js
{
  id: "robe-amira",
  name: "Robe Amira",
  category: "Femme",
  price: 6900,
  image: "", // vide = joli cadre « Photo à venir »
  description: "Une robe fluide à la coupe ajustée…",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Noir", "Bordeaux"],
}
```

- **Changer un prix ou un nom** : modifiez `price` ou `name`.
- **Ajouter un produit** : copiez un bloc `{ ... }` entier, collez-le avant le `]` final,
  puis changez `id`, `name`, `price` et `image`.
- `category` doit être : `Femme`, `Homme`, `Chaussures` ou `Accessoires`.
- `sizes: ["Unique"]` pour les articles sans taille (sacs, foulards…).

### Ajouter vos propres photos (plus tard)

Le site fonctionne **sans aucune photo** : chaque produit affiche un cadre élégant
« Photo à venir ». Quand vous aurez vos photos :

1. Créez un dossier **`images`** sur GitHub (Add file → Create new file →
   tapez `images/.gitkeep` → Commit).
2. Déposez vos photos dedans (`.jpg`, `.png` ou `.webp`, largeur conseillée : 1000 px).
3. Dans `config.js`, remplacez `image: ""` par le nom du fichier :

```js
image: "images/ma-chemise.jpg",
```

C'est tout, aucune autre ligne à toucher. Tant que `image` reste vide (`""`),
le cadre « Photo à venir » s'affiche automatiquement.

---

## 3. Voir le site sur votre ordinateur

**Le plus simple** : double-cliquez sur `index.html`. Il s'ouvre dans votre navigateur.

Si votre navigateur bloque quelque chose, ouvrez un Terminal dans ce dossier et lancez :

```bash
python3 -m http.server 8000
```

Puis ouvrez http://localhost:8000

---

## 4. Publier gratuitement sur GitHub Pages

1. Créez un compte sur [github.com](https://github.com), puis un **nouveau dépôt**
   (bouton **New repository**), nom par exemple `bella-mode`. Ne cochez rien d'autre.
2. Sur la page du dépôt vide, cliquez sur **uploading an existing file**.
3. Glissez **tout le contenu de ce dossier** (pas le dossier lui-même) :
   `index.html`, `style.css`, `config.js`, `app.js`, `favicon.svg`, `robots.txt`.
   (Le dossier `images/` n'est pas nécessaire pour l'instant : vous l'ajouterez
   avec vos photos plus tard.)
4. Écrivez un message (« première version ») puis **Commit changes**.
5. Dans le dépôt : **Settings** → **Pages** (menu de gauche).
6. Sous **Build and deployment** :
   - **Source** : `Deploy from a branch`
   - **Branch** : `main` et dossier `/ (root)`
7. Cliquez sur **Save**. Après une minute, votre site est en ligne à l'adresse :

```
https://VOTRE-COMPTE.github.io/bella-mode/
```

Chaque modification envoyée sur GitHub met le site à jour automatiquement
(il faut parfois attendre 1 minute).

### Version en ligne de commande (facultatif)

```bash
cd bella-mode-html
git init
git add .
git commit -m "Bella Mode - version HTML"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/bella-mode.git
git push -u origin main
```

Puis activez GitHub Pages comme à l'étape 5.

---

## 5. Autre possibilité : Vercel ou Netlify

Sans rien compiler, ces services publient aussi le dossier tel quel :

- **Netlify** : [app.netlify.com/drop](https://app.netlify.com/drop) → glissez le dossier complet.
- **Vercel** : **Add New → Project** → importez le dépôt GitHub → framework **Other**,
  laissez tout vide (aucune commande de build), puis **Deploy**.
- **Cloudflare Pages** : upload direct du dossier.

---

## 6. Comment fonctionne une commande

1. Le client ajoute des articles au panier et choisit sa taille.
2. Il clique sur **Commander** et remplit : nom, téléphone, wilaya, adresse.
3. En cliquant sur **Envoyer la commande sur WhatsApp**, WhatsApp s'ouvre avec un message
   déjà rédigé (articles, quantités, total, coordonnées).
4. Vous recevez le message sur votre WhatsApp, vous confirmez, vous livrez.
5. Le client **paie à la livraison**. Aucun paiement en ligne n'est demandé.

Le panier est mémorisé dans le navigateur du client : il ne perd pas sa sélection
s'il ferme la page.

---

## 7. Structure du dossier

```
bella-mode-html/
├── index.html      → la page (textes, sections, structure)
├── style.css       → couleurs, polices, mise en page
├── config.js       → RÉGLAGES + LISTE DES PRODUITS (à modifier)
├── app.js          → panier, commande WhatsApp (ne pas toucher)
├── images/         → vos photos (facultatif, à créer plus tard)
├── favicon.svg
├── robots.txt
├── .nojekyll       → nécessaire pour GitHub Pages
└── README.md
```

---

## 8. Changer les couleurs ou les polices (facultatif)

En haut de **`style.css`** :

```css
:root {
  --paper: #f6f1e7;   /* fond ivoire */
  --wine: #6d2230;    /* bordeaux (boutons, accents) */
  --gold: #a9814f;    /* or */
  --serif: "Cormorant Garamond", Georgia, serif;
  --sans: "Jost", sans-serif;
}
```

Modifiez ces valeurs pour changer l'ambiance du site sans toucher au reste.

---

Bella Mode — fait pour être simple à modifier et à publier.
