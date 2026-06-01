# Circadien

Petite application web responsive pour choisir une heure de reveil ou de coucher selon les cycles de sommeil.

## Fonctionnalites

- Calcul automatique base sur des cycles de sommeil de 90 minutes.
- Temps d'endormissement configurable : 5, 10, 15, 20 ou 30 minutes.
- Mode reveil : entrer l'heure de coucher pour obtenir des heures de reveil.
- Mode inverse : entrer l'heure de reveil souhaitee pour obtenir des heures de coucher.
- Mise en avant des options 5 cycles et 6 cycles.
- Sauvegarde locale des preferences avec `localStorage`.
- Interface responsive, sans backend.

## Installation

```bash
npm install
```

## Lancement en local

```bash
npm run dev
```

Vite affichera une URL locale, generalement `http://localhost:5173`.

## Build de production

```bash
npm run build
```

Le dossier `dist/` contient les fichiers statiques deployables.

## Deploiement

### Vercel

1. Importer le depot dans Vercel.
2. Laisser Vercel detecter Vite.
3. Utiliser `npm run build` comme commande de build.
4. Utiliser `dist` comme dossier de sortie.

### Netlify

1. Importer le depot dans Netlify.
2. Commande de build : `npm run build`.
3. Dossier de publication : `dist`.

### GitHub Pages

1. Installer les dependances et generer le build :

```bash
npm install
npm run build
```

2. Publier le contenu de `dist/` avec l'outil de votre choix, par exemple GitHub Actions ou `gh-pages`.

## Structure

```text
src/
  App.jsx
  components/
    ModeToggle.jsx
    SuggestionCard.jsx
    SuggestionsGrid.jsx
    TimeForm.jsx
  utils/
    sleepCalculator.js
```

Les fonctions de calcul sont separees dans `src/utils/sleepCalculator.js` pour rester testables facilement.
