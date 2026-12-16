# 🎮🎬 Play Box

Ma bibliothèque perso en deux univers :

- **🎮 Jeux** — PC · PS5 · PS4 · PS3 · PS2 : ce qui est en cours, ce qui reste à jouer, ce qui est déjà fait.
- **🎬 Films & Séries** — classés par genre (Gangster & Mafia, Rue & Drogue, Policier & Braquage,
  Action, Japon, Marvel, SF, Espionnage, Guerre, Finance, Humour, Drame) : à voir, en cours, vus.

**En ligne :** https://jeux-soufiane.pages.dev

## Ce qu'il y a dedans

- **Navigation dans l'en-tête** : 🎮 Jeux, 🎬 Film, 📺 Séries et 🍥 Anime, avec le nombre d'entrées par
  catégorie. Les filtres, compteurs, titre et recherche suivent l'onglet choisi.
- **Vue d'ensemble** (`📊`) : une vraie page dédiée avec la progression de chaque univers, les compteurs
  par statut, et un classement par console / genre / format — chaque ligne est cliquable pour filtrer.
- **Filtres contextuels** : consoles pour les jeux et genres pour les films. Les statuts sont des boutons
  compacts à côté du tri.
- **Tri** à côté du titre : meilleure note par défaut, titre A→Z / Z→A, année récente / ancienne.
- **Recherche instantanée** (`/` pour focus) insensible aux accents, plusieurs mots possibles
  (`scorsese 1990`), sur le titre, le réalisateur / créateur, le studio, le genre et l'année.
- **Cartes** : affiche, titre et année. Les badges plateforme et statut sont sous l'affiche, alignés de chaque côté.
- **Boutons discrets en bas de chaque carte** : `▶` rouge pour la **bande-annonce** (VF si trouvée, sinon
  recherche YouTube) et un **marque-page** qui ouvre un petit popup pour changer le statut.
- Les statuts sont **mémorisés dans le navigateur** (localStorage, un stockage par univers).
- **Panneau de filtres fixe à gauche** sur grand écran, empilé au-dessus de la grille sur mobile.
- **Direction visuelle** : thème bleu nuit, typographie Inter, navigation en pastilles et cartes arrondies,
  inspirés de la page GetOurBonus « Jouer ».
- **Liens partageables** : `#films?g=policier&k=film&s=avoir&o=annee-recent`, `#stats`,
  le bouton retour du navigateur fonctionne.
- 6 cartes par ligne sur grand écran, puis 5 / 4 / 3 / 2 selon la largeur.
- Favicon : icône Play jaune fournie dans `favicon.png`.

## Structure

```
jeux-site/
├─ index.html          coquille : en-tête + filtres + grille
├─ assets/
│  ├─ library.css      styles du site et mise en page responsive
│  ├─ play-box.png     logo Play Box
│  └─ app.js           moteur : univers, filtres, recherche, statuts, routing
├─ data/
│  ├─ games.js         window.GAMES  → mes jeux
│  └─ films.js         window.FILMS  → mes films & séries
├─ img/
│  ├─ games/           jaquettes de jeux (locales)
│  └─ films/           affiches de films & séries (locales)
├─ scripts/
│  ├─ fetch-posters.mjs   récupère les affiches manquantes (OMDb)
│  ├─ fetch-covers.mjs    récupère les jaquettes manquantes (Steam/Wikipédia)
│  └─ fetch-trailers.mjs  récupère les bandes-annonces YouTube (VF)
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
  theme: "policier",     // gangster | rue | policier | braquage | action | japon | marvel
                         // sf | fantastique | espion | guerre | finance | humour | drame
  kind: "film",          // film | serie | anime
  status: "avoir",       // avoir | encours | vu
  img: "img/films/heat-1995.jpg",  // géré par le script, ou URL / fichier
  trailer: "https://www.youtube.com/watch?v=…", // géré par le script (facultatif)
  note: 8,               // facultatif : 1 → 10
  info: ""               // facultatif : texte libre (ex. "Netflix", "Snowden")
}
```

Sans `img`, une vignette typographique est générée automatiquement avec la couleur du thème.
Sans `trailer`, le bouton `▶` ouvre une recherche YouTube « titre + bande annonce VF ».

### Genres

| clé | genre |
|---|---|
| `gangster` | Gangster & Mafia |
| `rue` | Rue & Drogue |
| `policier` | Policier & Braquage |
| `action` | Action & Arts martiaux |
| `japon` | Films japonais |
| `anime` | Anime |
| `sf` | Science-fiction |
| `espion` | Espionnage & Politique |
| `guerre` | Guerre & Histoire |
| `finance` | Finance & Business |
| `humour` | Humour |
| `drame` | Drame |

## Affiches

Les affiches sont **stockées en local** dans `img/films/` (et `img/games/` pour les jeux) :
elles sont donc déployées avec le site, sans dépendre d'un CDN externe.

Deux scripts optionnels (Node 18+, aucune dépendance) :

```bash
node scripts/fetch-posters.mjs   # affiches des films via l'API publique OMDb
node scripts/fetch-covers.mjs    # jaquettes des jeux (Steam CDN / Wikipédia)
node scripts/fetch-trailers.mjs  # bandes-annonces YouTube (VF en priorité)
```

Ils téléchargent les images manquantes / trouvent les vidéos et mettent à jour `data/*.js` tout seuls.
Une entrée sans affiche trouvée garde sa vignette typographique générée ; sans bande-annonce, le bouton `▶`
retombe sur une recherche YouTube.

## Déploiement

Site statique hébergé sur Cloudflare Pages, projet `jeux-soufiane` :

```bash
npx wrangler pages deploy . --project-name=jeux-soufiane --branch=main
```
