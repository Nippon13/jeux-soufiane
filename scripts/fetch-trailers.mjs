/* ============================================================
   scripts/fetch-trailers.mjs
   Trouve la bande-annonce YouTube (version française en priorité)
   de chaque film / série de data/films.js et ajoute
   trailer:"https://www.youtube.com/watch?v=ID" à l'entrée.

   Usage : node scripts/fetch-trailers.mjs
   Aucune clé API : recherche YouTube publique + scoring des titres.
   ============================================================ */
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DATA = path.join(ROOT, "data", "films.js");
const UA = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8"
};
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const POS = /(bande[\s-]?annonce|trailer)/i;
const VF = /(\bvf\b|\bvff\b|\bfrançais\b|\bfrancais\b|\bfrench\b)/i;
const BAD = /(film complet|complet en|intégral|integral|extrait|sc[èe]ne|making[\s-]?of|interview|r[ée]action|reaction|analyse|critique|review|parodie|top\s?\d|classement|gameplay|full movie|streaming|musique|ost\b|clip officiel|documentaire sur|les secrets|expliqué)/i;
const OFFICIAL = /(warner|universal|sony|paramount|disney|20th|fox|studiocanal|gaumont|path[ée]|snd|m6|netflix|prime video|allocin[ée]|filmsactu|cineseries|trailer|bande[\s-]?annonce|the hollywood reporter|ign)/i;
const STOP = new Set(["the", "les", "des", "une", "dans", "avec", "pour", "sur", "and", "of", "in", "la", "le", "de", "du", "au", "aux", "un", "et", "en", "il", "elle", "son", "sa", "ses", "ses", "est", "a", "y"]);

const norm = (s) => String(s)
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/* le titre de la vidéo doit vraiment désigner le film (phrase exacte) */
function titleMatch(title, videoTitle) {
  const full = norm(title);
  const vt = norm(videoTitle);
  if (!full) return false;
  if (vt === full) return true;
  if (vt.startsWith(full + " ")) return true;
  if (vt.includes(" " + full + " ")) return true;
  if (vt.endsWith(" " + full)) return true;
  return false;
}

function parseDuration(txt) {
  if (!txt) return 0;
  const p = String(txt).trim().split(":").map(Number);
  if (p.some(Number.isNaN)) return 0;
  return p.reduce((a, b) => a * 60 + b, 0);
}

async function search(query, tries = 2) {
  const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(query) + "&hl=fr&gl=FR&persist_hl=1&persist_gl=1";
  for (let attempt = 0; attempt < tries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { ...UA, Cookie: "CONSENT=YES+1; SOCS=CAI" },
        redirect: "follow"
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const html = await res.text();
      const m = html.match(/ytInitialData\s*=\s*(\{.+?\});<\/script>/s);
      if (!m) return [];
      let data;
      try { data = JSON.parse(m[1]); } catch { return []; }

      const out = [];
      const walk = (o) => {
        if (!o || typeof o !== "object") return;
        if (o.videoRenderer) {
          const v = o.videoRenderer;
          out.push({
            id: v.videoId,
            title: (v.title?.runs || []).map(r => r.text).join("") || "",
            channel: v.ownerText?.runs?.[0]?.text || "",
            duration: parseDuration(v.lengthText?.simpleText)
          });
        }
        for (const k in o) walk(o[k]);
      };
      walk(data);
      return out;
    } catch (e) {
      await sleep(900 * (attempt + 1));
    }
  }
  return [];
}

/* La vidéo parle-t-elle de la suite (Mad Max 2, John Wick 4, …) ? */
function isSequel(title, videoTitle) {
  const full = norm(title);
  const vt = norm(videoTitle);
  const idx = vt.indexOf(full);
  if (idx < 0) return false;
  const after = vt.slice(idx + full.length).trim().split(" ").filter(Boolean);
  if (!after.length) return false;
  if (/^\d+$/.test(after[0])) return true;          // Mad Max 2, John Wick 4
  if (/^(i{1,3}|iv|v|vi{0,3}|ix|x)$/.test(after[0])) return true; // Rocky II
  return false;
}

/* Une année dans le titre de la vidéo qui ne correspond pas au film → autre film */
function yearMismatch(year, videoTitle) {
  if (!year) return false;
  const y = Number(year);
  if (!y) return false;
  const years = (String(videoTitle).match(/\b(19|20)\d{2}\b/g) || []).map(Number);
  if (!years.length) return false;
  return !years.some(v => Math.abs(v - y) <= 1);
}

/* Choisit la meilleure vidéo pour un titre donné */
function pick(title, year, results) {
  const numeric = /^[\d\s]+$/.test(title.trim());
  let best = null;
  for (const v of results) {
    const t = v.title;
    if (!POS.test(t)) continue;
    if (BAD.test(t)) continue;
    if (!titleMatch(title, t)) continue;
    if (isSequel(title, t)) continue;
    if (yearMismatch(year, t)) continue;
    if (numeric && !norm(t).startsWith(norm(title))) continue; // « 1984 » ≠ « Portés disparus 1984 »
    let score = 0;
    if (VF.test(t)) score += 5;
    if (/officiel(le)?/i.test(t)) score += 2;
    if (v.channel && OFFICIAL.test(v.channel)) score += 3;
    if (/trailer/i.test(t) && !/bande/i.test(t)) score -= 1;
    if (year && new RegExp(`\\b${year}\\b`).test(t)) score += 2;
    if (v.duration >= 40 && v.duration <= 420) score += 2;
    else if (v.duration > 900) score -= 6;
    if (!best || score > best.score) best = { ...v, score };
  }
  return best && best.score >= 4 ? best : null;
}

let src = await fs.readFile(DATA, "utf8");
const lines = src.split(/\r?\n/);

const entryRe = /^(\s*)\{\s*title:"((?:[^"\\]|\\.)*)"(.*?)\},?\s*$/;
let todo = 0, ok = 0, miss = [];
const LIMIT = parseInt(process.env.LIMIT || "0", 10);

for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(entryRe);
  if (!m) continue;
  if (/trailer:/.test(lines[i])) continue;
  if (LIMIT && todo >= LIMIT) break;
  const title = m[2].replace(/\\"/g, '"');
  const rest = m[3];
  const y = rest.match(/year:\s*(?:"(\d{0,4})"|(\d{4}))/);
  const year = y ? (y[1] || y[2]) : "";
  todo++;

  const queries = [
    `${title} ${year} bande annonce VF`,
    `${title} bande annonce VF`,
    `${title} ${year} trailer VF`,
    `${title} bande annonce officielle`
  ];

  let found = null;
  for (const q of queries) {
    const r = await search(q);
    await sleep(320);
    found = pick(title, year, r);
    if (found) break;
  }

  if (!found) { miss.push(title); continue; }

  const url = `https://www.youtube.com/watch?v=${found.id}`;
  lines[i] = lines[i].replace(/\s*\},?\s*$/, `, trailer:"${url}" },`);
  ok++;
  if(ok % 10 === 0) await fs.writeFile(DATA, lines.join("\n"), "utf8"); // sauvegarde régulière
  process.stdout.write(`✔ ${title} → ${found.title.slice(0, 60)} [${found.channel.slice(0, 24)}]\n`);
}

await fs.writeFile(DATA, lines.join("\n"), "utf8");
console.log(`\n${ok}/${todo} bandes-annonces trouvées.`);
if (miss.length) console.log("Sans bande-annonce (lien de recherche à la place) :\n  - " + miss.join("\n  - "));
