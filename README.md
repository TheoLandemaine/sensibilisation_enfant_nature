# 🌿 Amazonia — Sauvons la Forêt

Serious game éducatif coopératif pour les classes de primaire (6–11 ans).
Projectable au tableau (1920×1080). Zéro login, zéro base de données.

---

## Structure du projet

```
amazonia/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── GameScreen.jsx      # Assemblage header + species bar + grille
│   │   ├── GameScreen.module.css
│   │   ├── SpeciesBar.jsx      # Compteurs + barres de progression
│   │   ├── SpeciesBar.module.css
│   │   ├── EventCard.jsx       # Événement + 3 boutons de vote
│   │   ├── EventCard.module.css
│   │   ├── SidePanel.jsx       # Timeline + conséquences + bouton suivant
│   │   ├── SidePanel.module.css
│   │   ├── IntroScreen.jsx     # Écran d'accueil
│   │   ├── IntroScreen.module.css
│   │   ├── EndScreen.jsx       # Bilan final
│   │   └── EndScreen.module.css
│   ├── data/
│   │   └── events.js           # Les 8 événements scénarisés + constantes
│   ├── hooks/
│   │   └── useGameState.js     # Toute la logique de jeu (hook custom)
│   ├── styles/
│   │   └── global.css          # Variables CSS + reset + keyframes
│   ├── App.jsx                 # Routeur entre les 3 écrans
│   └── main.jsx                # Point d'entrée React
├── index.html
├── vite.config.js
├── package.json
├── netlify.toml
└── vercel.json
```

---

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvre http://localhost:5173

## Build de production

```bash
npm run build
npm run preview   # pour tester le build localement
```

---

## Déployer sur Netlify (recommandé)

### Option A — Glisser-déposer (le plus simple)
1. `npm run build` → génère le dossier `dist/`
2. Va sur [app.netlify.com](https://app.netlify.com)
3. Glisse le dossier `dist/` dans la zone de dépôt
4. ✅ URL générée instantanément

### Option B — Via GitHub (déploiement continu)
1. Push le projet sur GitHub
2. Sur Netlify → "Add new site" → "Import an existing project"
3. Connecte ton repo GitHub
4. Paramètres de build :
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
5. ✅ Chaque `git push` redéploie automatiquement

---

## Déployer sur Vercel

```bash
npm i -g vercel
vercel
```

Ou connecte le repo GitHub sur [vercel.com](https://vercel.com) — Vite est détecté automatiquement.

---

## Déployer sur GitHub Pages

```bash
npm install --save-dev gh-pages
```

Ajoute dans `package.json` :
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

Puis :
```bash
npm run deploy
```

> ⚠️ Pour GitHub Pages, ajoute `base: '/nom-du-repo/'` dans `vite.config.js`.

---

## Ajouter / modifier un événement

Tout se passe dans `src/data/events.js`.
Chaque événement suit cette structure :

```js
{
  id: 9,
  emoji: '🌊',
  tag: '🌊 Inondation',
  title: 'Des pluies torrentielles inondent la forêt',
  desc: "...",
  choices: [
    {
      letter: 'A',
      label: 'Construire des digues naturelles',
      impacts: { jaguars: +1, singes: 0, aras: +1, foret: +2 },
      desc: 'Les berges sont renforcées avec des plantes locales.',
    },
    // ... choix B et C
  ],
  science: "...",
}
```

---

## Évolutions prévues

- [ ] Son / ambiance sonore de forêt
- [ ] Mode "enseignant" avec résumé des votes par séance
- [ ] Export PDF du bilan final
- [ ] Nouveaux écosystèmes (Savane africaine, Récif corallien...)
- [ ] Sauvegarde locale de la progression (localStorage)
