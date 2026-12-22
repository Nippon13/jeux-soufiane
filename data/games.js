/* ============================================================
   MES JEUX — ajoute / modifie simplement des lignes ici.
   platform : "PC" | "PS5" | "PS4" | "PS3" | "PS2"
   status   : "encours" | "ajouer" | "joue"
   progress : 0 → 100 (facultatif, barre affichée si "encours")
   img      : URL de la jaquette (portrait 2:3) ou chemin local
   ============================================================ */
window.GAMES = [
  /* ---------- EN COURS ---------- */
  {
    title: "Counter-Strike 2", platform: "PC", status: "encours",
    year: 2023, studio: "Valve",
    img: "img/games/counter-strike-2.jpg"
  },
  {
    title: "Call of Duty HQ", platform: "PC", status: "encours",
    year: 2023, studio: "Infinity Ward",
    img: "img/games/call-of-duty-hq.jpg"
  },
  {
    title: "Rocket League", platform: "PC", status: "encours",
    year: 2015, studio: "Psyonix",
    img: "img/games/rocket-league.jpg"
  },
  {
    title: "Grand Theft Auto IV", platform: "PC", status: "encours",
    year: 2008, studio: "Rockstar North",
    img: "img/games/grand-theft-auto-iv.jpg"
  },

  /* ---------- À JOUER ---------- */
  {
    title: "Battlefield: Bad Company 2", platform: "PS3", status: "ajouer",
    year: 2010, studio: "EA DICE",
    img: "img/games/battlefield-bad-company-2.jpg"
  },
  {
    title: "007 First Light", platform: "PC", status: "ajouer",
    year: 2026, studio: "IO Interactive",
    img: "img/games/007-first-light.jpg"
  },
  {
    title: "REMATCH", platform: "PC", status: "ajouer",
    year: 2025, studio: "Sloclap",
    img: "img/games/rematch.jpg"
  },
  {
    title: "Rust", platform: "PC", status: "ajouer",
    year: 2018, studio: "Facepunch",
    img: "img/games/rust.jpg"
  },
  {
    title: "Assassin's Creed Shadows", platform: "PC", status: "ajouer",
    year: 2025, studio: "Ubisoft Québec",
    img: "img/games/assassin-s-creed-shadows.jpg"
  },
  {
    title: "Assassin's Creed Syndicate", platform: "PC", status: "ajouer",
    year: 2015, studio: "Ubisoft Québec",
    img: "img/games/assassin-s-creed-syndicate.jpg"
  },
  {
    title: "Cyberpunk 2077", platform: "PC", status: "ajouer",
    year: 2020, studio: "CD Projekt Red",
    img: "img/games/cyberpunk-2077.jpg"
  },
  {
    title: "TEKKEN 8", platform: "PC", status: "ajouer",
    year: 2024, studio: "Bandai Namco",
    img: "img/games/tekken-8.jpg"
  },
  {
    title: "Marvel Tōkon: Fighting Souls", platform: "PS5", status: "ajouer",
    year: 2026, studio: "Arc System Works",
    img: "img/games/marvel-tokon-fighting-souls.jpg"
  },
  {
    title: "Grand Theft Auto VI", platform: "PS5", status: "ajouer",
    year: 2026, studio: "Rockstar Games",
    img: "img/games/grand-theft-auto-vi.jpg"
  },
  {
    title: "Avatar Legends: The Fighting Game", platform: "PS5", status: "ajouer",
    year: 2026, studio: "Gameplay Group International",
    img: "img/avatar-legends.jpg"
  },
  {
    title: "Rayman Legends Retold", platform: "PC", status: "ajouer",
    year: 2026, studio: "Ubisoft Montpellier",
    img: "img/games/rayman-legends-retold.jpg"
  },
  {
    title: "Rayman 3: Hoodlum Havoc", platform: "PS2", status: "ajouer",
    year: 2003, studio: "Ubisoft",
    img: "img/games/rayman-3-hoodlum-havoc.jpg"
  },
  {
    title: "Fortnite", platform: "PC", status: "ajouer",
    year: 2017, studio: "Epic Games",
    img: "img/fortnite.jpg"
  },
  {
    title: "Assassin's Creed Unity", platform: "PC", status: "ajouer",
    year: 2014, studio: "Ubisoft Montréal",
    img: "img/games/assassin-s-creed-unity.jpg"
  },
  {
    title: "Marc Ecko's Getting Up", platform: "PC", status: "ajouer",
    year: 2006, studio: "The Collective",
    img: "img/games/marc-ecko-s-getting-up.jpg"
  },
  {
    title: "Freekstyle", platform: "PS2", status: "ajouer",
    year: 2002, studio: "EA Sports BIG",
    img: "img/games/freekstyle.jpg"
  },
  {
    title: "True Crime: New York City", platform: "PS2", status: "ajouer",
    year: 2005, studio: "Luxoflux",
    img: "img/games/true-crime-new-york-city.jpg"
  },
  {
    title: "Def Jam: Fight for NY", platform: "PS2", status: "ajouer",
    year: 2004, studio: "AKI Corporation",
    img: "img/games/def-jam-fight-for-ny.jpg"
  },
  {
    title: "Metal Arms: Glitch in the System", platform: "PS2", status: "ajouer",
    year: 2003, studio: "Swingin' Ape Studios",
    img: "img/games/metal-arms-glitch-in-the-system.jpg"
  },
  {
    title: "The First Templar", platform: "PS2", status: "ajouer",
    year: 2011, studio: "Haemimont Games",
    img: "img/games/the-first-templar.jpg"
  },
  {
    title: "Starsky & Hutch", platform: "PC", status: "ajouer",
    year: 2003, studio: "Mind's Eye",
    img: "img/games/starsky-hutch.jpg"
  },
  {
    title: "Bodycam", platform: "PC", status: "ajouer",
    year: 2024, studio: "Reissad Studio",
    img: "img/games/bodycam.jpg"
  },
  {
    title: "Better than Dead", platform: "PC", status: "ajouer",
    year: 2025, studio: "Indé",
    img: "img/games/better-than-dead.jpg"
  },

  /* ---------- JOUÉ (collection) ---------- */
  {
    title: "Red Dead Redemption 2", platform: "PC", status: "joue",
    year: 2018, studio: "Rockstar",
    img: "img/games/red-dead-redemption-2.jpg"
  },
  {
    title: "Battlefield 6", platform: "PC", status: "joue",
    year: 2025, studio: "EA",
    img: "img/games/battlefield-6.jpg"
  },
  {
    title: "Call of Duty: Black Ops", platform: "PC", status: "joue",
    year: 2010, studio: "Treyarch",
    img: "img/games/call-of-duty-black-ops.jpg"
  }
];
