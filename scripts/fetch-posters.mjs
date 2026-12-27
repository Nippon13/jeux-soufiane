/* ============================================================
   scripts/fetch-posters.mjs
   Récupère les affiches des films de data/films.js et les enregistre
   dans img/films/ (les images restent locales, donc déployées avec le site).

   Usage : node scripts/fetch-posters.mjs
   Source : OMDb API (clé de démo publique, peut être limitée).
   Une entrée sans affiche trouvée garde sa vignette typographique.
   ============================================================ */
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DATA = path.join(ROOT, "data", "films.js");
const OUT_DIR = path.join(ROOT, "img", "films");
const UA = { "User-Agent": "MediathequePerso/1.0" };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const norm = (s) => String(s)
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const slug = (s) => String(s)
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);

/* Titres français → [titre original, année | null = ne pas filtrer l'année] */
const ALT = {
  "Il était une fois dans le Bronx": ["A Bronx Tale", 1993],
  "Les Incorruptibles": ["The Untouchables", 1987],
  "Les Affranchis": ["Goodfellas", 1990],
  "La Mentale": ["The Code", 2002],
  "Ghost Dog": ["Ghost Dog: The Way of the Samurai", 1999],
  "Strictly Criminal": ["Black Mass", 2015],
  "Les Soprano": ["The Sopranos", 1999],
  "Réussir ou mourir": ["Get Rich or Die Tryin'", 2005],
  "Les Princes de la Ville": ["Blood In Blood Out", 1993],
  "Hot Boyz": ["Hot Boyz", null],
  "Black Mafia Family": ["BMF", 2021],
  "The Underworld (Mocro Maffia)": ["Mocro Maffia", 2018],
  "Un après-midi de chien": ["Dog Day Afternoon", 1975],
  "BAC Nord": ["Bac Nord", 2020],
  "Carbone": ["Carbone", 2017],
  "Les Faucons de la nuit": ["Nighthawks", 1981],
  "City of Lies": ["City of Lies", null],
  "Misanthrope": ["To Catch a Killer", 2023],
  "L'Arme Fatale": ["Lethal Weapon", 1987],
  "Hana-bi": ["Fireworks", 1997],
  "Mortal Kombat Legends": ["Mortal Kombat Legends: Scorpion's Revenge", 2020],
  "Mad Max": ["Mad Max", null],
  "Le Raid": ["The Raid", 2011],
  "Ace Ventura, détective chiens et chats": ["Ace Ventura: Pet Detective", 1994],
  "Dunkerque": ["Dunkirk", 2017],
  "Very Bad Trip": ["The Hangover", 2009],
  "Very Bad Trip 2": ["The Hangover Part II", 2011],
  "Very Bad Trip 3": ["The Hangover Part III", 2013],
  "Délire Express": ["Pineapple Express", 2008],
  "Il était une fois dans l'Oued": ["Il était une fois dans l'Oued", 2005],
  "Invasion Los Angeles": ["They Live", 1988],
  "1984": ["Nineteen Eighty-Four", 1984],
  "Imitation Game": ["The Imitation Game", 2014],
  "Nous sommes tous sur écoute": ["Snowden", 2016],
  "État de siège": ["State of Siege", 1972],
  "Le Bureau des légendes": ["The Bureau", 2015],
  "Les Ailes de l'enfer": ["Con Air", 1997],
  "The East (De Oost)": ["De Oost", 2020],
  "La Chute": ["Downfall", 2004],
  "La Bande à Baader": ["The Baader Meinhof Complex", 2008],
  "Wall Street : L'Argent ne dort jamais": ["Wall Street: Money Never Sleeps", 2010],
  "The Founder": ["The Founder", null],
  "Les Randonneurs": ["Les Randonneurs", null],
  "Le Dîner de cons": ["The Dinner Game", 1998],
  "La Grande Vadrouille": ["Don't Look Now... We're Being Shot At!", 1966],
  "Le Monde est à toi": ["The World Is Yours", 2018],
  "Huit et demi": ["8½", 1963],
  "Le Grand Voyage": ["Le Grand Voyage", null],
  "Once Upon a Time… in Hollywood": ["Once Upon a Time in Hollywood", 2019],
  "Kingdom of Heaven": ["Kingdom of Heaven", 2005],
  "Napoléon": ["Napoleon", 2023],
  "Avengers": ["The Avengers", 2012],
  "Avengers : L'Ère d'Ultron": ["Avengers: Age of Ultron", 2015],
  "Avengers: Infinity War": ["Avengers: Infinity War", 2018],
  "Avengers: Endgame": ["Avengers: Endgame", 2019],
  "Harry Potter à l'école des sorciers": ["Harry Potter and the Philosopher's Stone", 2001],
  "Harry Potter et la Chambre des secrets": ["Harry Potter and the Chamber of Secrets", 2002],
  "Harry Potter et le Prisonnier d'Azkaban": ["Harry Potter and the Prisoner of Azkaban", 2004],
  "Harry Potter et la Coupe de feu": ["Harry Potter and the Goblet of Fire", 2005],
  "Harry Potter et l'Ordre du Phénix": ["Harry Potter and the Order of the Phoenix", 2007],
  "Harry Potter et le Prince de sang-mêlé": ["Harry Potter and the Half-Blood Prince", 2009],
  "Harry Potter et les Reliques de la Mort, partie 1": ["Harry Potter and the Deathly Hallows: Part 1", 2010],
  "Harry Potter et les Reliques de la Mort, partie 2": ["Harry Potter and the Deathly Hallows: Part 2", 2011],
  "Les Nouvelles Mésaventures de Cliff Booth": ["The Further Mis-Adventures of Cliff Booth", 2026],
  "La Cité des hommes": ["City of Men", 2007],
  "Jumanji : Bienvenue dans la jungle": ["Jumanji: Welcome to the Jungle", 2017],
  "Jumanji : Next Level": ["Jumanji: The Next Level", 2019],
  "Jumanji : Bienvenue dans notre monde": ["Jumanji: Open World", 2026],
  "The Mandalorian and Grogu": ["Star Wars: The Mandalorian and Grogu", 2026],
  "John Wick : Chapitre 2": ["John Wick: Chapter 2", 2017],
  "John Wick : Chapitre 3 - Parabellum": ["John Wick: Chapter 3 - Parabellum", 2019],
  "John Wick : Chapitre 4": ["John Wick: Chapter 4", 2023]
};

/* dimensions JPEG/PNG (on ne garde que des affiches verticales) */
function imageSize(buf) {
  if (buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

const JUNK = /\b(live|q ?& ?a|qa|trailer|trailers|featurette|making of|behind the scenes|interview|documentary|concert|music video|review|extended scene)\b/i;

function matches(entry, j, { looseYear = false } = {}) {
  const a = norm(j.Title), b = norm(entry.title);
  if (!a || !b) return false;
  const exact = a === b;
  const near = a.startsWith(b + " ") || b.startsWith(a + " ");
  if (!exact && !near) return false;
  if (!exact) {
    if (JUNK.test(j.Title) && !JUNK.test(entry.title)) return false;
    const diff = Math.abs(a.split(" ").length - b.split(" ").length);
    if (diff > 3) return false;
  }
  const yj = parseInt(String(j.Year || "").slice(0, 4), 10);
  if (!looseYear && entry.year && yj && Math.abs(yj - entry.year) > 1) return false;
  if (!entry.year && !exact) return false; // sans année : titre exact exigé
  return true;
}

const typeOf = (kind) => (kind === "serie" ? "series" : kind === "anime" ? null : "movie");

/* IMDb IDs vérifiés à la main pour les films qu'OMDb ne trouve pas
   par leur titre (titres français / VF). L'ID fait foi : on garde son affiche. */
const BY_ID = {
  "Ghost Dog": "tt0165798",
  "Hana-bi": "tt0119250",
  "Sonatine": "tt0108188",
  "Boiling Point": "tt0098967",
  "1984": "tt0087803",
  "La Chute": "tt0363163",
  "BAC Nord": "tt10404944",
  "Carbone": "tt6183834",
  "The East (De Oost)": "tt8639136",
  "Les Randonneurs": "tt0119981",
  "Le Grand Voyage": "tt0361670",
  "Hot Boyz": "tt0191191",
  "Le Raid": "tt1899353",
  "Cheech & Chong's Next Movie": "tt0080520",
  "Cheech & Chong's Still Smokin'": "tt0086366",
  "Harry Potter à l'école des sorciers": "tt0241527",
  "Badly in Love": "tt35801873",
  "La Cité de Dieu": "tt0317248"
};

async function omdb(title, year, kind) {
  const type = typeOf(kind);
  const url = `https://www.omdbapi.com/?apikey=trilogy&t=${encodeURIComponent(title)}${year ? "&y=" + year : ""}${type ? "&type=" + type : ""}`;
  const res = await fetch(url, { headers: UA });
  if (!res.ok) return null;
  const j = await res.json().catch(() => null);
  if (!j || j.Response !== "True" || !j.Poster || j.Poster === "N/A") return null;
  return j;
}

async function omdbById(id) {
  const res = await fetch(`https://www.omdbapi.com/?apikey=trilogy&i=${id}`, { headers: UA });
  if (!res.ok) return null;
  const j = await res.json().catch(() => null);
  if (!j || j.Response !== "True" || !j.Poster || j.Poster === "N/A") return null;
  return j;
}

/* Retrouve un IMDb ID via l'auto-complétion publique d'IMDb
   (utile pour les titres français qu'OMDb ne connaît pas). */
async function imdbSuggestId(title, year, kind) {
  const q = title;
  const res = await fetch(`https://v3.sg.media-imdb.com/suggestion/x/${encodeURIComponent(q)}.json`, { headers: UA });
  if (!res.ok) return null;
  const j = await res.json().catch(() => null);
  if (!j || !Array.isArray(j.d)) return null;
  const want = kind === "serie" || kind === "anime" ? "tv" : "movie";
  const isType = (x) => !x.qid || x.qid.startsWith(want) || x.qid === "tvMovie";
  const a = norm(title);
  const scored = j.d
    .filter(x => x.id && x.id.startsWith("tt") && isType(x))
    .map(x => {
      const b = norm(x.l || "");
      let score = 0;
      if (b === a) score += 6;
      else if (b.startsWith(a + " ") || a.startsWith(b + " ")) score += 3;
      else return null;
      const y = parseInt(String(x.y || ""), 10);
      if (year && y) score += Math.max(0, 4 - Math.abs(y - year));
      return { id: x.id, score };
    })
    .filter(Boolean)
    .sort((x, y) => y.score - x.score);
  return scored.length && scored[0].score >= 3 ? scored[0].id : null;
}

async function omdbSearch(title, year, kind) {
  const type = typeOf(kind);
  const url = `https://www.omdbapi.com/?apikey=trilogy&s=${encodeURIComponent(title)}${year ? "&y=" + year : ""}${type ? "&type=" + type : ""}`;
  const j = await (await fetch(url, { headers: UA })).json().catch(() => null);
  if (!j || j.Response !== "True" || !Array.isArray(j.Search)) return null;
  return j.Search.find(r => r.Poster && r.Poster !== "N/A" && matches({ title, year }, r)) || null;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) return false;
  const type = res.headers.get("content-type") || "";
  if (!type.startsWith("image/")) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) return false;
  const dim = imageSize(buf);
  if (dim && dim.w > 0 && dim.h > 0 && dim.h / dim.w < 1.15) return false;
  await fs.writeFile(dest, buf);
  return true;
}

/* ---------- lecture du fichier source ---------- */
let src = await fs.readFile(DATA, "utf8");
const lines = src.split(/\r?\n/);
await fs.mkdir(OUT_DIR, { recursive: true });

const entryRe = /^(\s*)\{\s*title:"((?:[^"\\]|\\.)*)"(.*?)\},?\s*$/;
let done = 0, hit = 0, miss = [];

for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(entryRe);
  if (!m) continue;
  const rawTitle = m[2], rest = m[3];
  if (/img:"/.test(rest)) continue;
  const title = rawTitle.replace(/\\"/g, '"');
  const yearMatch = rest.match(/year:\s*(?:"(\d{0,4})"|(\d{4}))/);
  const year = yearMatch ? parseInt(yearMatch[1] || yearMatch[2], 10) || null : null;
  const kind = (rest.match(/kind:"([^"]+)"/) || [])[1] || "film";

  done++;
  /* certains titres français pointent vers un autre film : on ne cherche que l'ALT */
  const FORCE_ALT = new Set(["Réussir ou mourir", "Le Raid"]);
  const cands = [];
  if (!FORCE_ALT.has(title)) cands.push([title, year]);
  if (ALT[title]) cands.push(ALT[title]);

  /* on empile tous les candidats, puis on garde le premier dont
     l'affiche se télécharge vraiment (certaines URLs Amazon sont mortes) */
  const picks = [];
  for (const [t, y] of cands) {
    const j = await omdb(t, y, kind);
    await sleep(220);
    if (j && matches({ title: t, year: y }, j)) picks.push(j);
  }
  if (!picks.length) {
    for (const [t, y] of cands) {
      const j = await omdbSearch(t, y, kind);
      await sleep(220);
      if (j) picks.push(j);
    }
  }
  if (BY_ID[title]) {
    const j = await omdbById(BY_ID[title]);
    await sleep(200);
    if (j) picks.push(j);
  }
  if (!picks.length) {
    const id = await imdbSuggestId(title, year, kind);
    await sleep(200);
    if (id) {
      const j = await omdbById(id);
      await sleep(200);
      if (j && matches({ title, year }, j, { looseYear: true })) picks.push(j);
    }
  }

  const file = `${slug(title)}${year ? "-" + year : ""}.jpg`;
  const dest = path.join(OUT_DIR, file);
  let found = null;
  try {
    await fs.access(dest);
    found = picks[0] || { Title: title, Year: year };
  } catch {
    for (const j of picks) {
      if (await download(j.Poster, dest)) { found = j; break; }
    }
  }
  if (!found) { miss.push(title); continue; }

  const rel = `img/films/${file}`;
  const cleaned = lines[i].replace(/,?\s*img:"[^"]*"/, "");
  lines[i] = cleaned.replace(/\s*\},?\s*$/, `, img:"${rel}" },`);
  hit++;
  process.stdout.write(`✔ ${title} (${year || "?"}) ← ${found.Title} ${found.Year}\n`);
}

await fs.writeFile(DATA, lines.join("\n"), "utf8");

console.log(`\n${hit}/${done} affiches récupérées.`);
if (miss.length) console.log("Sans affiche (vignette conservée) :\n  - " + miss.join("\n  - "));
