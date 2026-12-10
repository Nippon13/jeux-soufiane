# 🎮 Ma pile de jeux

Ma bibliothèque perso de jeux (PS2 · PS3 · PS5 · PC) : ce qui est en cours, ce qui reste à jouer, ce qui est déjà fait.

**En ligne :** https://jeux-soufiane.pages.dev

## Ce qu'il y a dedans

- Sidebar avec filtres par plateforme et par statut, recherche instantanée (`/` pour focus)
- Cartes avec jaquette, année et studio — **aucun commentaire sous les jeux**
- **Survol d'une carte** → 3 boutons pour passer un jeu en `🔥 En cours`, `⏳ À jouer` ou `✅ Joué`
- Les changements de statut sont mémorisés dans le navigateur (localStorage) + bouton de réinitialisation
- Responsive : sidebar en haut sur mobile, 2 colonnes de cartes
- Favicon : petit robot pixel violet (SVG + PNG)

## Modifier la liste

Tout est dans `index.html`, tableau `GAMES` :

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

## Déploiement

Site statique (un seul fichier + images) hébergé sur Cloudflare Pages, projet `jeux-soufiane` :

```bash
npx wrangler pages deploy . --project-name=jeux-soufiane --branch=main
```
