/* ============================================================
   MES JEUX — ajoute / modifie simplement des lignes ici.
   platform : "PS2" | "PS3" | "PS5" | "PC"
   status   : "encours" | "ajouer" | "joue"
   progress : 0 → 100 (facultatif, barre affichée si "encours")
   img      : URL de la jaquette (portrait 2:3) ou chemin local
   ============================================================ */
window.GAMES = [
  /* ---------- EN COURS ---------- */
  {
    title: "Counter-Strike 2", platform: "PC", status: "encours",
    year: 2023, studio: "Valve",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg"
  },
  {
    title: "Call of Duty HQ", platform: "PC", status: "encours",
    year: 2023, studio: "Infinity Ward",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/library_600x900.jpg"
  },
  {
    title: "Rocket League", platform: "PC", status: "encours",
    year: 2015, studio: "Psyonix",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/library_600x900.jpg"
  },
  {
    title: "Grand Theft Auto IV", platform: "PC", status: "encours",
    year: 2008, studio: "Rockstar North",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/12210/library_600x900.jpg"
  },

  /* ---------- À JOUER ---------- */
  {
    title: "Battlefield: Bad Company 2", platform: "PS3", status: "ajouer",
    year: 2010, studio: "EA DICE",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/24960/library_600x900.jpg"
  },
  {
    title: "007 First Light", platform: "PC", status: "ajouer",
    year: 2026, studio: "IO Interactive",
    img: "https://upload.wikimedia.org/wikipedia/en/2/2b/007_First_Light_%282026%29_cover.jpg"
  },
  {
    title: "REMATCH", platform: "PC", status: "ajouer",
    year: 2025, studio: "Sloclap",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/2138720/library_600x900.jpg"
  },
  {
    title: "Rust", platform: "PC", status: "ajouer",
    year: 2018, studio: "Facepunch",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/library_600x900.jpg"
  },
  {
    title: "Assassin's Creed Shadows", platform: "PC", status: "ajouer",
    year: 2025, studio: "Ubisoft Québec",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/3159330/library_600x900.jpg"
  },
  {
    title: "Assassin's Creed Syndicate", platform: "PC", status: "ajouer",
    year: 2015, studio: "Ubisoft Québec",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/368500/library_600x900.jpg"
  },
  {
    title: "Cyberpunk 2077", platform: "PC", status: "ajouer",
    year: 2020, studio: "CD Projekt Red",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_600x900.jpg"
  },
  {
    title: "TEKKEN 8", platform: "PC", status: "ajouer",
    year: 2024, studio: "Bandai Namco",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/library_600x900.jpg"
  },
  {
    title: "Marvel Tōkon: Fighting Souls", platform: "PS5", status: "ajouer",
    year: 2026, studio: "Arc System Works",
    img: "https://upload.wikimedia.org/wikipedia/en/8/8e/MarvelTokonFinal.jpg"
  },
  {
    title: "Grand Theft Auto VI", platform: "PS5", status: "ajouer",
    year: 2026, studio: "Rockstar Games",
    img: "https://upload.wikimedia.org/wikipedia/en/4/46/Grand_Theft_Auto_VI.png"
  },
  {
    title: "Avatar Legends: The Fighting Game", platform: "PS5", status: "ajouer",
    year: 2026, studio: "Gameplay Group International",
    img: "img/avatar-legends.jpg"
  },
  {
    title: "Rayman Legends Retold", platform: "PC", status: "ajouer",
    year: 2026, studio: "Ubisoft Montpellier",
    img: "https://upload.wikimedia.org/wikipedia/en/6/6e/Rayman_Legends_Retold_cover_art.jpg"
  },
  {
    title: "Rayman 3: Hoodlum Havoc", platform: "PS2", status: "ajouer",
    year: 2003, studio: "Ubisoft",
    img: "https://upload.wikimedia.org/wikipedia/en/3/34/Rayman_3_Box_Art.png"
  },
  {
    title: "Fortnite", platform: "PC", status: "ajouer",
    year: 2017, studio: "Epic Games",
    img: "img/fortnite.jpg"
  },
  {
    title: "Assassin's Creed Unity", platform: "PC", status: "ajouer",
    year: 2014, studio: "Ubisoft Montréal",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/289650/library_600x900.jpg"
  },
  {
    title: "Marc Ecko's Getting Up", platform: "PC", status: "ajouer",
    year: 2006, studio: "The Collective",
    img: "https://upload.wikimedia.org/wikipedia/en/e/e4/Getting_Up.jpg"
  },
  {
    title: "Freekstyle", platform: "PS2", status: "ajouer",
    year: 2002, studio: "EA Sports BIG",
    img: "https://upload.wikimedia.org/wikipedia/en/0/0a/Freekstyle_Coverart.png"
  },
  {
    title: "True Crime: New York City", platform: "PS2", status: "ajouer",
    year: 2005, studio: "Luxoflux",
    img: "https://upload.wikimedia.org/wikipedia/en/5/5f/True_Crime_-_New_York_City_Coverart.jpg"
  },
  {
    title: "Metal Arms: Glitch in the System", platform: "PS2", status: "ajouer",
    year: 2003, studio: "Swingin' Ape Studios",
    img: "https://upload.wikimedia.org/wikipedia/en/f/fb/Magitsbox.jpg"
  },
  {
    title: "The First Templar", platform: "PS2", status: "ajouer",
    year: 2011, studio: "Haemimont Games",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/57680/library_600x900.jpg"
  },
  {
    title: "Starsky & Hutch", platform: "PC", status: "ajouer",
    year: 2003, studio: "Mind's Eye",
    img: "https://upload.wikimedia.org/wikipedia/en/9/9f/StarskHutchvg.jpg"
  },
  {
    title: "Bodycam", platform: "PC", status: "ajouer",
    year: 2024, studio: "Reissad Studio",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/2406770/library_600x900.jpg"
  },
  {
    title: "Better than Dead", platform: "PC", status: "ajouer",
    year: 2025, studio: "Indé",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/2599690/library_600x900.jpg"
  },

  /* ---------- JOUÉ (collection) ---------- */
  {
    title: "Red Dead Redemption 2", platform: "PC", status: "joue",
    year: 2018, studio: "Rockstar",
    img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/library_600x900.jpg"
  },
  {
    title: "Battlefield 6", platform: "PC", status: "joue",
    year: 2025, studio: "EA",
    img: "https://upload.wikimedia.org/wikipedia/en/8/87/Battlefield_6_cover_art.jpg"
  },
  {
    title: "Call of Duty: Black Ops", platform: "PC", status: "joue",
    year: 2010, studio: "Treyarch",
    img: "https://upload.wikimedia.org/wikipedia/en/0/02/CoD_Black_Ops_cover.png"
  }
];
