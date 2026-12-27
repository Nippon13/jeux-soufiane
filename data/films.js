/* ============================================================
   MES FILMS & SÉRIES — ajoute / modifie simplement des lignes ici.

   theme  : "gangster" | "rue" | "policier" | "braquage" | "action" | "japon" | "marvel"
            | "sf" | "fantastique" | "espion" | "guerre" | "finance" | "humour" | "drame"
   kind   : "film" | "serie" | "anime"
   status : "avoir" | "encours" | "vu"
   by     : réalisateur (film) ou créateur (série)
   img    : affiche locale (img/films/…) — gérée par scripts/fetch-posters.mjs
   note   : facultatif → 1 à 10
   info   : facultatif → texte libre affiché en petit (ex. "Snowden")
   ============================================================ */
window.FILMS = [

  /* ============ GANGSTER & MAFIA ============ */
  { title:"Gangster", year:"", by:"", theme:"gangster", kind:"film", status:"avoir", img:"img/films/gangster.jpg" },
  { title:"Il était une fois dans le Bronx", year:1993, by:"Robert De Niro", theme:"gangster", kind:"film", status:"avoir", img:"img/films/il-etait-une-fois-dans-le-bronx-1993.jpg" },
  { title:"Mean Streets", year:1973, by:"Martin Scorsese", theme:"gangster", kind:"film", status:"avoir", img:"img/films/mean-streets-1973.jpg" },
  { title:"Les Incorruptibles", year:1987, by:"Brian De Palma", theme:"gangster", kind:"film", status:"avoir", img:"img/films/les-incorruptibles-1987.jpg" },
  { title:"Les Affranchis", year:1990, by:"Martin Scorsese", theme:"gangster", kind:"film", status:"avoir", img:"img/films/les-affranchis-1990.jpg" },
  { title:"Scarface", year:1983, by:"Brian De Palma", theme:"gangster", kind:"film", status:"avoir", img:"img/films/scarface-1983.jpg" },
  { title:"Donnie Brasco", year:1997, by:"Mike Newell", theme:"gangster", kind:"film", status:"avoir", img:"img/films/donnie-brasco-1997.jpg" },
  { title:"American Me", year:1992, by:"Edward James Olmos", theme:"gangster", kind:"film", status:"avoir", img:"img/films/american-me-1992.jpg" },
  { title:"La Mentale", year:2002, by:"Manuel Boursinhac", theme:"gangster", kind:"film", status:"avoir", img:"img/films/la-mentale-2002.jpg" },
  { title:"Ghost Dog", year:1999, by:"Jim Jarmusch", theme:"gangster", kind:"film", status:"avoir", img:"img/films/ghost-dog-1999.jpg" },
  { title:"Strictly Criminal", year:2015, by:"Scott Cooper", theme:"gangster", kind:"film", status:"avoir", img:"img/films/strictly-criminal-2015.jpg" },
  { title:"Les Lyonnais", year:2011, by:"Olivier Marchal", theme:"gangster", kind:"film", status:"avoir", img:"img/films/les-lyonnais-2011.jpg" },
  { title:"Les Soprano", year:1999, by:"David Chase", theme:"gangster", kind:"serie", status:"avoir", img:"img/films/les-soprano-1999.jpg" },
  { title:"Boardwalk Empire", year:2010, by:"Terence Winter", theme:"gangster", kind:"serie", status:"avoir", img:"img/films/boardwalk-empire-2010.jpg" },
  { title:"Tulsa King", year:2022, by:"Taylor Sheridan", theme:"gangster", kind:"serie", status:"avoir", img:"img/films/tulsa-king-2022.jpg" },

  /* ============ RUE & DROGUE ============ */
  { title:"Menace II Society", year:1993, by:"Allen & Albert Hughes", theme:"rue", kind:"film", status:"avoir", img:"img/films/menace-ii-society-1993.jpg" },
  { title:"Réussir ou mourir", year:2005, by:"Craig Brewer", theme:"rue", kind:"film", status:"avoir", img:"img/films/reussir-ou-mourir-2005.jpg" },
  { title:"White Boy Rick", year:2018, by:"Yann Demange", theme:"rue", kind:"film", status:"avoir", img:"img/films/white-boy-rick-2018.jpg" },
  { title:"Les Princes de la Ville", year:1993, by:"Taylor Hackford", theme:"rue", kind:"film", status:"avoir", img:"img/films/les-princes-de-la-ville-1993.jpg" },
  { title:"Pusher", year:1996, by:"Nicolas Winding Refn", theme:"rue", kind:"film", status:"avoir", img:"img/films/pusher-1996.jpg" },
  { title:"Shottas", year:2002, by:"Cess Silvera", theme:"rue", kind:"film", status:"avoir", img:"img/films/shottas-2002.jpg" },
  { title:"Hot Boyz", year:1999, by:"Master P", theme:"rue", kind:"film", status:"avoir" },
  { title:"Charm City Kings", year:2020, by:"Ángel Manuel Soto", theme:"rue", kind:"film", status:"avoir", img:"img/films/charm-city-kings-2020.jpg" },
  { title:"Breaking Bad", year:2008, by:"Vince Gilligan", theme:"rue", kind:"serie", status:"avoir", img:"img/films/breaking-bad-2008.jpg" },
  { title:"Better Call Saul", year:2015, by:"Vince Gilligan", theme:"rue", kind:"serie", status:"avoir", img:"img/films/better-call-saul-2015.jpg" },
  { title:"The Wire", year:2002, by:"David Simon", theme:"rue", kind:"serie", status:"avoir", img:"img/films/the-wire-2002.jpg" },
  { title:"Snowfall", year:2017, by:"John Singleton", theme:"rue", kind:"serie", status:"avoir", img:"img/films/snowfall-2017.jpg" },
  { title:"The Corner", year:2000, by:"David Simon", theme:"rue", kind:"serie", status:"avoir", img:"img/films/the-corner-2000.jpg" },
  { title:"Black Mafia Family", year:2021, by:"Curtis Jackson", theme:"rue", kind:"serie", status:"avoir", img:"img/films/black-mafia-family-2021.jpg" },
  { title:"The Underworld (Mocro Maffia)", year:"", by:"NL", theme:"rue", kind:"serie", status:"avoir", img:"img/films/the-underworld-mocro-maffia.jpg" },
  { title:"La Cité de Dieu", year:2002, by:"Fernando Meirelles & Kátia Lund", theme:"rue", kind:"film", status:"avoir", img:"img/films/la-cite-de-dieu-2002.jpg" },
  { title:"La Cité des hommes", year:2007, by:"Paulo Morelli", theme:"rue", kind:"film", status:"avoir", img:"img/films/la-cite-des-hommes-2007.jpg" },

  /* ============ BRAQUAGES ============ */
  { title:"Heat", year:1995, by:"Michael Mann", theme:"braquage", kind:"film", status:"avoir", img:"img/films/heat-1995.jpg" },
  { title:"Un après-midi de chien", year:1975, by:"Sidney Lumet", theme:"braquage", kind:"film", status:"avoir", img:"img/films/un-apres-midi-de-chien-1975.jpg" },
  { title:"Ocean's Eleven", year:2001, by:"Steven Soderbergh", theme:"braquage", kind:"film", status:"avoir", img:"img/films/ocean-s-eleven-2001.jpg" },
  { title:"Ocean's Twelve", year:2004, by:"Steven Soderbergh", theme:"braquage", kind:"film", status:"avoir", img:"img/films/ocean-s-twelve-2004.jpg" },
  { title:"Ocean's Thirteen", year:2007, by:"Steven Soderbergh", theme:"braquage", kind:"film", status:"avoir", img:"img/films/ocean-s-thirteen-2007.jpg" },
  { title:"Reservoir Dogs", year:1992, by:"Quentin Tarantino", theme:"braquage", kind:"film", status:"avoir", img:"img/films/reservoir-dogs-1992.jpg" },
  { title:"The Getaway", year:1972, by:"Sam Peckinpah", theme:"braquage", kind:"film", status:"avoir", img:"img/films/the-getaway-1972.jpg" },

  /* ============ POLICIER ============ */
  { title:"Ronin", year:1998, by:"John Frankenheimer", theme:"policier", kind:"film", status:"avoir", img:"img/films/ronin-1998.jpg" },
  { title:"Athena", year:2022, by:"Romain Gavras", theme:"policier", kind:"film", status:"avoir", img:"img/films/athena-2022.jpg" },
  { title:"BAC Nord", year:2020, by:"Cédric Jimenez", theme:"policier", kind:"film", status:"avoir", img:"img/films/bac-nord-2020.jpg" },
  { title:"Colors", year:1988, by:"Dennis Hopper", theme:"policier", kind:"film", status:"avoir", img:"img/films/colors-1988.jpg" },
  { title:"Deep Cover", year:1992, by:"Bill Duke", theme:"policier", kind:"film", status:"avoir", img:"img/films/deep-cover-1992.jpg" },
  { title:"Carbone", year:2017, by:"Olivier Marchal", theme:"policier", kind:"film", status:"avoir", img:"img/films/carbone-2017.jpg" },
  { title:"Les Faucons de la nuit", year:1981, by:"Bruce Malmuth", theme:"policier", kind:"film", status:"avoir", img:"img/films/les-faucons-de-la-nuit-1981.jpg" },
  { title:"The Shield", year:2002, by:"Shawn Ryan", theme:"policier", kind:"serie", status:"avoir", img:"img/films/the-shield-2002.jpg" },
  { title:"The Serpent", year:2021, by:"Tom Shankland", theme:"policier", kind:"serie", status:"avoir", info:"Netflix", img:"img/films/the-serpent-2021.jpg" },
  { title:"City of Lies", year:2018, by:"Brad Furman", theme:"policier", kind:"film", status:"avoir", img:"img/films/city-of-lies-2018.jpg" },
  { title:"Misanthrope", year:2023, by:"Damián Szifron", theme:"policier", kind:"film", status:"avoir", img:"img/films/misanthrope-2023.jpg" },
  { title:"Prison Break", year:2005, by:"Paul Scheuring", theme:"policier", kind:"serie", status:"avoir", img:"img/films/prison-break-2005.jpg" },

  /* ============ ACTION & ARTS MARTIAUX ============ */
  { title:"2 Guns", year:2013, by:"Baltasar Kormákur", theme:"action", kind:"film", status:"avoir", img:"img/films/2-guns-2013.jpg" },
  { title:"Die Hard", year:1988, by:"John McTiernan", theme:"action", kind:"film", status:"avoir", img:"img/films/die-hard-1988.jpg" },
  { title:"L'Arme Fatale", year:1987, by:"Richard Donner", theme:"action", kind:"film", status:"avoir", img:"img/films/l-arme-fatale-1987.jpg" },
  { title:"John Wick", year:2014, by:"Chad Stahelski", theme:"action", kind:"film", status:"avoir", img:"img/films/john-wick-2014.jpg" },
  { title:"Police Story", year:1985, by:"Jackie Chan", theme:"action", kind:"film", status:"avoir", img:"img/films/police-story-1985.jpg" },
  { title:"Deadpool", year:2016, by:"Tim Miller", theme:"action", kind:"film", status:"avoir", img:"img/films/deadpool-2016.jpg" },
  { title:"Max Payne", year:2008, by:"John Moore", theme:"action", kind:"film", status:"avoir", img:"img/films/max-payne-2008.jpg" },
  { title:"Point Break", year:1991, by:"Kathryn Bigelow", theme:"action", kind:"film", status:"avoir", img:"img/films/point-break-1991.jpg" },
  { title:"Speed", year:1994, by:"Jan de Bont", theme:"action", kind:"film", status:"avoir", img:"img/films/speed-1994.jpg" },
  { title:"Mortal Kombat Legends", year:2020, by:"Ethan Spaulding", theme:"action", kind:"film", status:"avoir", img:"img/films/mortal-kombat-legends-2020.jpg" },
  { title:"Le Raid", year:2011, by:"Gareth Evans", theme:"action", kind:"film", status:"avoir", img:"img/films/le-raid-2011.jpg" },
  { title:"Black Sails", year:2014, by:"Jonathan E. Steinberg", theme:"action", kind:"serie", status:"avoir", img:"img/films/black-sails-2014.jpg" },
  { title:"Mutiny", year:2026, by:"Jean-François Richet", theme:"action", kind:"film", status:"avoir", img:"img/films/mutiny-2026.jpg" },
  { title:"Violent Night", year:2022, by:"Tommy Wirkola", theme:"action", kind:"film", status:"avoir", img:"img/films/violent-night-2022.jpg" },
  { title:"Violent Night 2", year:2026, by:"Tommy Wirkola", theme:"action", kind:"film", status:"avoir", img:"img/films/violent-night-2-2026.jpg" },

  /* ============ MARVEL ============ */
  { title:"Avengers", year:2012, by:"Joss Whedon", theme:"marvel", kind:"film", status:"avoir", img:"img/films/avengers-2012.jpg" },
  { title:"Avengers : L'Ère d'Ultron", year:2015, by:"Joss Whedon", theme:"marvel", kind:"film", status:"avoir", img:"img/films/avengers-l-ere-d-ultron-2015.jpg" },
  { title:"Avengers: Infinity War", year:2018, by:"Anthony & Joe Russo", theme:"marvel", kind:"film", status:"avoir", img:"img/films/avengers-infinity-war-2018.jpg" },
  { title:"Avengers: Endgame", year:2019, by:"Anthony & Joe Russo", theme:"marvel", kind:"film", status:"avoir", img:"img/films/avengers-endgame-2019.jpg" },
  { title:"Avengers: Doomsday", year:2026, by:"Anthony & Joe Russo", theme:"marvel", kind:"film", status:"avoir", img:"img/films/avengers-doomsday-2026.jpg" },
  { title:"Spider-Man", year:2002, by:"Sam Raimi", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-2002.jpg" },
  { title:"Spider-Man 2", year:2004, by:"Sam Raimi", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-2-2004.jpg" },
  { title:"Spider-Man 3", year:2007, by:"Sam Raimi", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-3-2007.jpg" },
  { title:"The Amazing Spider-Man", year:2012, by:"Marc Webb", theme:"marvel", kind:"film", status:"avoir", img:"img/films/the-amazing-spider-man-2012.jpg" },
  { title:"The Amazing Spider-Man 2", year:2014, by:"Marc Webb", theme:"marvel", kind:"film", status:"avoir", img:"img/films/the-amazing-spider-man-2-2014.jpg" },
  { title:"Spider-Man: Homecoming", year:2017, by:"Jon Watts", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-homecoming-2017.jpg" },
  { title:"Spider-Man: Far From Home", year:2019, by:"Jon Watts", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-far-from-home-2019.jpg" },
  { title:"Spider-Man: No Way Home", year:2021, by:"Jon Watts", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-no-way-home-2021.jpg" },
  { title:"Spider-Man: Brand New Day", year:2026, by:"Destin Daniel Cretton", theme:"marvel", kind:"film", status:"avoir", img:"img/films/spider-man-brand-new-day-2026.jpg" },

  /* ============ FILMS JAPONAIS ============ */
  { title:"Battles Without Honor and Humanity", year:1973, by:"Kinji Fukasaku", theme:"japon", kind:"film", status:"avoir", img:"img/films/battles-without-honor-and-humanity-1973.jpg" },
  { title:"Sonatine", year:1993, by:"Takeshi Kitano", theme:"japon", kind:"film", status:"avoir", img:"img/films/sonatine-1993.jpg" },
  { title:"Hana-bi", year:1997, by:"Takeshi Kitano", theme:"japon", kind:"film", status:"avoir", img:"img/films/hana-bi-1997.jpg" },
  { title:"Outrage", year:2010, by:"Takeshi Kitano", theme:"japon", kind:"film", status:"avoir", img:"img/films/outrage-2010.jpg" },
  { title:"Boiling Point", year:1990, by:"Takeshi Kitano", theme:"japon", kind:"film", status:"avoir", img:"img/films/boiling-point-1990.jpg" },
  { title:"Battle Royale", year:2000, by:"Kinji Fukasaku", theme:"japon", kind:"film", status:"avoir", img:"img/films/battle-royale-2000.jpg" },

  /* ============ ANIME ============ */
  { title:"Samurai Jack", year:2001, by:"Genndy Tartakovsky", kind:"anime", status:"avoir", img:"img/films/samurai-jack-2001.jpg" },
  { title:"The Boondocks", year:2005, by:"Aaron McGruder", kind:"anime", status:"avoir", img:"img/films/the-boondocks-2005.jpg" },
  { title:"Great Teacher Onizuka", year:1999, by:"Noriyuki Abe", kind:"anime", status:"avoir", img:"img/films/great-teacher-onizuka-1999.jpg" },

  /* ============ SCIENCE-FICTION ============ */
{ title:"Star Wars : Un nouvel espoir", year:1977, by:"George Lucas", theme:"sf", kind:"film", status:"avoir", img:"img/films/star-wars-un-nouvel-espoir-1977.jpg" },
{ title:"L'Empire contre-attaque", year:1980, by:"Irvin Kershner", theme:"sf", kind:"film", status:"avoir", img:"img/films/l-empire-contre-attaque-1980.jpg" },
{ title:"Le Retour du Jedi", year:1983, by:"Richard Marquand", theme:"sf", kind:"film", status:"avoir", img:"img/films/le-retour-du-jedi-1983.jpg" },
{ title:"Rogue One : A Star Wars Story", year:2016, by:"Gareth Edwards", theme:"sf", kind:"film", status:"avoir", img:"img/films/rogue-one-a-star-wars-story-2016.jpg" },
  { title:"The Mandalorian and Grogu", year:2026, by:"Jon Favreau", theme:"sf", kind:"film", status:"avoir", img:"img/films/the-mandalorian-and-grogu-2026.jpg" },
  { title:"Interstellar", year:2014, by:"Christopher Nolan", theme:"sf", kind:"film", status:"avoir", img:"img/films/interstellar-2014.jpg" },
  { title:"Inception", year:2010, by:"Christopher Nolan", theme:"sf", kind:"film", status:"avoir", img:"img/films/inception-2010.jpg" },
  { title:"Elysium", year:2013, by:"Neill Blomkamp", theme:"sf", kind:"film", status:"avoir", img:"img/films/elysium-2013.jpg" },
  { title:"Mad Max", year:1979, by:"George Miller", theme:"sf", kind:"film", status:"avoir", img:"img/films/mad-max-1979.jpg" },
  { title:"Invasion Los Angeles", year:1988, by:"John Carpenter", theme:"sf", kind:"film", status:"avoir", img:"img/films/invasion-los-angeles-1988.jpg" },
  { title:"Godzilla vs. Kong", year:2021, by:"Adam Wingard", theme:"sf", kind:"film", status:"avoir", img:"img/films/godzilla-vs-kong-2021.jpg" },
  { title:"Loki", year:2021, by:"Michael Waldron", theme:"sf", kind:"serie", status:"avoir", img:"img/films/loki-2021.jpg" },
  { title:"Into the Night", year:2020, by:"Jason George", theme:"sf", kind:"serie", status:"avoir", info:"Netflix", img:"img/films/into-the-night-2020.jpg" },
  { title:"Dark", year:2017, by:"Baran bo Odar", theme:"sf", kind:"serie", status:"avoir", img:"img/films/dark-2017.jpg" },
  { title:"Black Mirror", year:2011, by:"Charlie Brooker", theme:"sf", kind:"serie", status:"avoir", img:"img/films/black-mirror-2011.jpg" },
  { title:"Alice in Borderland", year:2020, by:"Shinsuke Sato", theme:"sf", kind:"serie", status:"avoir", img:"img/films/alice-in-borderland-2020.jpg" },
  { title:"The Last of Us", year:2023, by:"Craig Mazin", theme:"sf", kind:"serie", status:"avoir", img:"img/films/the-last-of-us-2023.jpg" },
  { title:"The Boys", year:2019, by:"Eric Kripke", theme:"sf", kind:"serie", status:"avoir", img:"img/films/the-boys-2019.jpg" },
  { title:"Hope", year:2026, by:"Na Hong-jin", theme:"sf", kind:"film", status:"avoir", info:"Netflix", img:"img/films/hope-2026.jpg" },

  /* ============ FANTASTIQUE ============ */
  { title:"Harry Potter à l'école des sorciers", year:2001, by:"Chris Columbus", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-a-l-ecole-des-sorciers-2001.jpg" },
  { title:"Harry Potter et la Chambre des secrets", year:2002, by:"Chris Columbus", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-la-chambre-des-secrets-2002.jpg" },
  { title:"Harry Potter et le Prisonnier d'Azkaban", year:2004, by:"Alfonso Cuarón", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-le-prisonnier-d-azkaban-2004.jpg" },
  { title:"Harry Potter et la Coupe de feu", year:2005, by:"Mike Newell", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-la-coupe-de-feu-2005.jpg" },
  { title:"Harry Potter et l'Ordre du Phénix", year:2007, by:"David Yates", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-l-ordre-du-phenix-2007.jpg" },
  { title:"Harry Potter et le Prince de sang-mêlé", year:2009, by:"David Yates", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-le-prince-de-sang-mele-2009.jpg" },
  { title:"Harry Potter et les Reliques de la Mort, partie 1", year:2010, by:"David Yates", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-les-reliques-de-la-mort-partie-1-2010.jpg" },
  { title:"Harry Potter et les Reliques de la Mort, partie 2", year:2011, by:"David Yates", theme:"fantastique", kind:"film", status:"vu", img:"img/films/harry-potter-et-les-reliques-de-la-mort-partie-2-2011.jpg" },
  { title:"Harry Potter", year:2026, by:"Francesca Gardiner", theme:"fantastique", kind:"serie", status:"avoir", info:"HBO Max", img:"img/films/harry-potter-2026.jpg" },
  { title:"Jumanji", year:1995, by:"Joe Johnston", theme:"fantastique", kind:"film", status:"avoir", img:"img/films/jumanji-1995.jpg" },
  { title:"Jumanji : Bienvenue dans la jungle", year:2017, by:"Jake Kasdan", theme:"fantastique", kind:"film", status:"avoir", img:"img/films/jumanji-bienvenue-dans-la-jungle-2017.jpg" },
  { title:"Jumanji : Next Level", year:2019, by:"Jake Kasdan", theme:"fantastique", kind:"film", status:"avoir", img:"img/films/jumanji-next-level-2019.jpg" },
  { title:"Jumanji : Bienvenue dans notre monde", year:2026, by:"Jake Kasdan", theme:"fantastique", kind:"film", status:"avoir", img:"img/films/jumanji-bienvenue-dans-notre-monde-2026.jpg" },

  /* ============ ESPIONNAGE & POLITIQUE ============ */
  { title:"1984", year:1984, by:"Michael Radford", theme:"espion", kind:"film", status:"avoir", img:"img/films/1984-1984.jpg" },
  { title:"Nous sommes tous sur écoute", year:2016, by:"Oliver Stone", theme:"espion", kind:"film", status:"avoir", info:"Snowden", img:"img/films/nous-sommes-tous-sur-ecoute-2016.jpg" },
  { title:"État de siège", year:1972, by:"Costa-Gavras", theme:"espion", kind:"film", status:"avoir", img:"img/films/etat-de-siege-1972.jpg" },
  { title:"Le Bureau des légendes", year:2015, by:"Éric Rochant", theme:"espion", kind:"serie", status:"avoir", img:"img/films/le-bureau-des-legendes-2015.jpg" },
  { title:"The Americans", year:2013, by:"Joe Weisberg", theme:"espion", kind:"serie", status:"avoir", img:"img/films/the-americans-2013.jpg" },
  { title:"Mr. Robot", year:2015, by:"Sam Esmail", theme:"espion", kind:"serie", status:"avoir", img:"img/films/mr-robot-2015.jpg" },
  { title:"The Day of the Jackal", year:2024, by:"Ronan Bennett", theme:"espion", kind:"serie", status:"avoir", img:"img/films/the-day-of-the-jackal-2024.jpg" },

  /* ============ GUERRE & HISTOIRE ============ */
  { title:"Imitation Game", year:2014, by:"Morten Tyldum", theme:"guerre", kind:"film", status:"avoir", img:"img/films/imitation-game-2014.jpg" },
  { title:"Les Ailes de l'enfer", year:1997, by:"Simon West", theme:"guerre", kind:"film", status:"avoir", img:"img/films/les-ailes-de-l-enfer-1997.jpg" },
  { title:"The East (De Oost)", year:2020, by:"Jim Taihuttu", theme:"guerre", kind:"film", status:"avoir", img:"img/films/the-east-de-oost-2020.jpg" },
  { title:"La Chute", year:2004, by:"Oliver Hirschbiegel", theme:"guerre", kind:"film", status:"avoir", img:"img/films/la-chute-2004.jpg" },
  { title:"Valkyrie", year:2008, by:"Bryan Singer", theme:"guerre", kind:"film", status:"avoir", img:"img/films/valkyrie-2008.jpg" },
  { title:"Dunkerque", year:2017, by:"Christopher Nolan", theme:"guerre", kind:"film", status:"avoir", img:"img/films/dunkerque-2017.jpg" },
  { title:"La Bande à Baader", year:2008, by:"Uli Edel", theme:"guerre", kind:"film", status:"avoir", img:"img/films/la-bande-a-baader-2008.jpg" },
  { title:"Kingdom of Heaven", year:2005, by:"Ridley Scott", theme:"guerre", kind:"film", status:"avoir", img:"img/films/kingdom-of-heaven-2005.jpg" },
  { title:"Napoléon", year:2023, by:"Ridley Scott", theme:"guerre", kind:"film", status:"avoir", img:"img/films/napoleon-2023.jpg" },

  /* ============ FINANCE & BUSINESS ============ */
  { title:"99 Francs", year:2007, by:"Jan Kounen", theme:"finance", kind:"film", status:"avoir", img:"img/films/99-francs-2007.jpg" },
  { title:"Wall Street", year:1987, by:"Oliver Stone", theme:"finance", kind:"film", status:"avoir", img:"img/films/wall-street-1987.jpg" },
  { title:"Wall Street : L'Argent ne dort jamais", year:2010, by:"Oliver Stone", theme:"finance", kind:"film", status:"avoir", img:"img/films/wall-street-l-argent-ne-dort-jamais-2010.jpg" },
  { title:"The Founder", year:2016, by:"John Lee Hancock", theme:"finance", kind:"film", status:"avoir", img:"img/films/the-founder-2016.jpg" },
  { title:"Billionaire Boys Club", year:2018, by:"James Cox", theme:"finance", kind:"film", status:"avoir", img:"img/films/billionaire-boys-club-2018.jpg" },
  { title:"The Big Short", year:2015, by:"Adam McKay", theme:"finance", kind:"film", status:"avoir", img:"img/films/the-big-short-2015.jpg" },
  { title:"Mad Men", year:2007, by:"Matthew Weiner", theme:"finance", kind:"serie", status:"avoir", img:"img/films/mad-men-2007.jpg" },
  { title:"Super Pumped", year:2022, by:"Brian Koppelman", theme:"finance", kind:"serie", status:"avoir", info:"Uber", img:"img/films/super-pumped-2022.jpg" },

  /* ============ HUMOUR ============ */
  { title:"Old School", year:2003, by:"Todd Phillips", theme:"humour", kind:"film", status:"avoir", img:"img/films/old-school-2003.jpg" },
  { title:"Les Randonneurs", year:1997, by:"Philippe Harel", theme:"humour", kind:"film", status:"avoir", img:"img/films/les-randonneurs-1997.jpg" },
  { title:"Dude, Where's My Car?", year:2000, by:"Danny Leiner", theme:"humour", kind:"film", status:"avoir", img:"img/films/dude-where-s-my-car-2000.jpg" },
  { title:"The Big Lebowski", year:1998, by:"Joel & Ethan Coen", theme:"humour", kind:"film", status:"avoir", img:"img/films/the-big-lebowski-1998.jpg" },
  { title:"Le Dîner de cons", year:1998, by:"Francis Veber", theme:"humour", kind:"film", status:"avoir", img:"img/films/le-diner-de-cons-1998.jpg" },
  { title:"La Grande Vadrouille", year:1966, by:"Gérard Oury", theme:"humour", kind:"film", status:"avoir", img:"img/films/la-grande-vadrouille-1966.jpg" },
  { title:"Le Monde est à toi", year:2018, by:"Romain Gavras", theme:"humour", kind:"film", status:"avoir", img:"img/films/le-monde-est-a-toi-2018.jpg" },
  { title:"Il était une fois dans l'Oued", year:2005, by:"Djamel Bensalah", theme:"humour", kind:"film", status:"avoir", img:"img/films/il-etait-une-fois-dans-l-oued-2005.jpg" },
  { title:"Ace Ventura, détective chiens et chats", year:1994, by:"Tom Shadyac", theme:"humour", kind:"film", status:"avoir", img:"img/films/ace-ventura-detective-chiens-et-chats-1994.jpg" },
  { title:"Very Bad Trip", year:2009, by:"Todd Phillips", theme:"humour", kind:"film", status:"avoir", img:"img/films/very-bad-trip-2009.jpg" },
  { title:"Very Bad Trip 2", year:2011, by:"Todd Phillips", theme:"humour", kind:"film", status:"avoir", img:"img/films/very-bad-trip-2-2011.jpg" },
  { title:"Very Bad Trip 3", year:2013, by:"Todd Phillips", theme:"humour", kind:"film", status:"avoir", img:"img/films/very-bad-trip-3-2013.jpg" },
  { title:"Délire Express", year:2008, by:"David Gordon Green", theme:"humour", kind:"film", status:"avoir", img:"img/films/delire-express-2008.jpg" },
  { title:"Up in Smoke", year:1978, by:"Lou Adler", theme:"humour", kind:"film", status:"avoir", img:"img/films/up-in-smoke-1978.jpg" },
  { title:"Cheech & Chong's Next Movie", year:1980, by:"Tommy Chong", theme:"humour", kind:"film", status:"avoir", img:"img/films/cheech-chong-s-next-movie-1980.jpg" },
  { title:"Nice Dreams", year:1981, by:"Tommy Chong", theme:"humour", kind:"film", status:"avoir", img:"img/films/nice-dreams-1981.jpg" },
  { title:"Things Are Tough All Over", year:1982, by:"Tommy Chong", theme:"humour", kind:"film", status:"avoir", img:"img/films/things-are-tough-all-over-1982.jpg" },
  { title:"Cheech & Chong's Still Smokin'", year:1983, by:"Cheech Marin & Tommy Chong", theme:"humour", kind:"film", status:"avoir", img:"img/films/cheech-chong-s-still-smokin-1983.jpg" },
  { title:"Cheech & Chong's The Corsican Brothers", year:1984, by:"Tommy Chong", theme:"humour", kind:"film", status:"avoir", img:"img/films/cheech-chong-s-the-corsican-brothers-1984.jpg" },
  { title:"Get Out of My Room", year:1985, by:"Cheech Marin & Tommy Chong", theme:"humour", kind:"film", status:"avoir", img:"img/films/get-out-of-my-room-1985.jpg" },
  { title:"Cheech & Chong's Animated Movie", year:2013, by:"Tommy Chong & Cheech Marin", theme:"humour", kind:"film", status:"avoir", img:"img/films/cheech-chong-s-animated-movie-2013.jpg" },
  { title:"Fabien", year:"", by:"Marcel Pagnol", theme:"humour", kind:"film", status:"avoir" },
  { title:"Community", year:2009, by:"Dan Harmon", theme:"humour", kind:"serie", status:"avoir", img:"img/films/community-2009.jpg" },
  { title:"Weeds", year:2005, by:"Jenji Kohan", theme:"humour", kind:"serie", status:"avoir", img:"img/films/weeds-2005.jpg" },
  { title:"Badly in Love", year:2025, by:"MEGUMI", theme:"humour", kind:"serie", status:"avoir", info:"Netflix", img:"img/films/badly-in-love-2025.jpg" },

  /* ============ DRAME ============ */
  { title:"8 Mile", year:2002, by:"Curtis Hanson", theme:"drame", kind:"film", status:"avoir", img:"img/films/8-mile-2002.jpg" },
  { title:"Huit et demi", year:1963, by:"Federico Fellini", theme:"drame", kind:"film", status:"avoir", img:"img/films/huit-et-demi-1963.jpg" },
  { title:"Le Grand Voyage", year:2004, by:"Ismaël Ferroukhi", theme:"drame", kind:"film", status:"avoir", img:"img/films/le-grand-voyage-2004.jpg" },
  { title:"Midnight Express", year:1978, by:"Alan Parker", theme:"drame", kind:"film", status:"avoir", img:"img/films/midnight-express-1978.jpg" },
  { title:"The Gambler", year:2014, by:"Rupert Wyatt", theme:"drame", kind:"film", status:"avoir", img:"img/films/the-gambler-2014.jpg" },
  { title:"Rabat", year:2011, by:"Jim Taihuttu", theme:"drame", kind:"film", status:"avoir", img:"img/films/rabat-2011.jpg" },
  { title:"Once Upon a Time… in Hollywood", year:2019, by:"Quentin Tarantino", theme:"drame", kind:"film", status:"avoir", img:"img/films/once-upon-a-time-in-hollywood-2019.jpg" },
  { title:"Les Nouvelles Mésaventures de Cliff Booth", year:2026, by:"David Fincher", theme:"drame", kind:"film", status:"avoir", info:"Netflix", img:"img/films/les-nouvelles-mesaventures-de-cliff-booth-2026.jpg" },
  { title:"Oz", year:1997, by:"Tom Fontana", theme:"drame", kind:"serie", status:"avoir", img:"img/films/oz-1997.jpg" },
];
