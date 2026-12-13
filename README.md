# 🎬🎮 Ma médiathèque

Ma bibliothèque perso en deux univers :

- **🎮 Jeux** — PS2 · PS3 · PS5 · PC : ce qui est en cours, ce qui reste à jouer, ce qui est déjà fait.
- **🎬 Films & Séries** — classés par thème (Polar & Gangster, Marketing & Finance, Histoire & Guerre,
  Divertissement, Yakuza, Anime, Séries TV) : à voir, en cours, vus.

**En ligne :** https://jeux-soufiane.pages.dev

## Ce qu'il y a dedans

- **Switch d'univers** en haut de la sidebar : tout (stats, filtres, compteurs, titre, couleurs, recherche)
  s'adapte à l'univers choisi.
- **Filtres contextuels** : plateformes + statut pour les jeux ; thème + format (film / série / anime) + statut
  pour les films.
- **Recherche instantanée** (`/` pour focus) sur le titre, le réalisateur / créateur, le studio, le thème.
- **Cartes** avec jaquette (jeux) ou vignette typographique (films) + année + auteur.
  Aucun commentaire sous les cartes.
- **Survol d'une carte** → 3 boutons pour changer le statut (`🔥 En cours`, `⏳ À jouer`, `✅ Joué`
  ou `👀 À voir`, `🔥 En cours`, `✅ Vu`).
- Les statuts sont **mémorisés dans le navigateur** (localStorage, un stockage par univers) + bouton de
  réinitialisation par univers.
- **Liens partageables** : `#films?g=polar&k=film&s=avoir`, le bouton retour du navigateur fonctionne.
- Responsive : sidebar en haut sur mobile, 2 colonnes de cartes.
- Favicon : petit robot pixel violet (SVG + PNG).

## Structure

```
jeux-site/
├─ index.html          coquille : sidebar + topbar + grille
├─ assets/
│  ├─ style.css        tout le style (thème sombre, cartes, responsive)
│  └─ app.js           moteur : univers, filtres, recherche, statuts, routing
├─ data/
│  ├─ games.js         window.GAMES  → mes jeux
│  └─ films.js         window.FILMS  → mes films & séries
├─ img/                images locales (jaquettes)
├─ favicon.svg / .png
└─ README.md
```

Aucun build : ce sont des fichiers statiques, Cloudflare Pages les sert tels quels.

## Modifier la liste des jeux

`data/games.js`, tableau `window.GAMES` :

```js
{
  title: "Nom du jeu",
  platform: "PC",        // PS2 | PS3 | PS5 | PC
  status: "ajouer",      // encours | ajouer | joue
  year: 2024,
  studio: "Studio",
  img: "https://…"       // jaquette portrait 2:3 (ou chemin local dans img/)
}
```

`progress: 0..100` est optionnel et n'affiche une barre que pour les jeux `encours`.

## Modifier la liste des films & séries

`data/films.js`, tableau `window.FILMS` :

```js
{
  title: "Heat",
  year: 1995,
  by: "Michael Mann",    // réalisateur (film) ou créateur (série)
  theme: "polar",        // polar | finance | histoire | divert | yakuza | anime | series
  kind: "film",          // film | serie | anime
  status: "avoir",       // avoir | encours | vu
  img: "",               // facultatif : URL d'affiche portrait 2:3
  note: 8,               // facultatif : 1 → 10
  info: ""               // facultatif : texte libre (ex. "Netflix", "Snowden")
}
```

Sans `img`, une vignette typographique est générée automatiquement avec la couleur du thème.
Pour une vraie affiche : colle une URL (ex. TMDB/IMDb) ou dépose le fichier dans `img/films/` puis
`img: "img/films/heat.jpg"`.

### Thèmes

| clé | libellé |
|---|---|
| `polar` | Polar & Gangster |
| `finance` | Marketing & Finance |
| `histoire` | Histoire & Guerre |
| `divert` | Divertissement |
| `yakuza` | Yakuza |
| `anime` | Anime |
| `series` | Séries TV |

## Déploiement

Site statique hébergé sur Cloudflare Pages, projet `jeux-soufiane` :

```bash
npx wrangler pages deploy . --project-name=jeux-soufiane --branch=main
```
