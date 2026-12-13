/* ============================================================
   scripts/fetch-covers.mjs
   Télécharge les jaquettes des jeux (Steam CDN / Wikipédia) dans img/games/
   et remplace l'URL par le fichier local dans data/games.js.

   Usage : node scripts/fetch-covers.mjs
   ============================================================ */
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const DATA = path.join(ROOT, "data", "games.js");
const OUT_DIR = path.join(ROOT, "img", "games");
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) MediathequePerso/1.0" };

const slug = (s) => String(s)
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);

let src = await fs.readFile(DATA, "utf8");
await fs.mkdir(OUT_DIR, { recursive: true });

let ok = 0, fail = [], skip = 0, todo = 0;
const edits = [];

/* les entrées de games.js sont multi-lignes : on traite bloc par bloc */
const blocks = [...src.matchAll(/\{[^{}]*\}/g)];

for (const m of blocks) {
  const block = m[0];
  const imgM = block.match(/img:\s*"([^"]*)"/);
  if (!imgM) continue;
  const url = imgM[1];
  if (!/^https?:/i.test(url)) { skip++; continue; }

  const title = (block.match(/title:\s*"((?:[^"\\]|\\.)*)"/) || [])[1] || "jeu";
  todo++;
  const file = `${slug(title)}.jpg`;
  const dest = path.join(OUT_DIR, file);

  let done = false;
  try { await fs.access(dest); done = true; } catch {}

  if (!done) {
    for (let attempt = 0; attempt < 3 && !done; attempt++) {
      try {
        if (attempt) await new Promise(r => setTimeout(r, 2500 * attempt));
        const res = await fetch(url, { headers: UA });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const type = res.headers.get("content-type") || "";
        if (!type.startsWith("image/")) throw new Error("pas une image (" + type + ")");
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 4000) throw new Error("fichier trop petit");
        await fs.writeFile(dest, buf);
        done = true;
      } catch (e) {
        if (attempt === 2) fail.push(`${title} — ${e.message}`);
      }
    }
  }

  if (done) {
    const newBlock = block.replace(imgM[0], `img: "img/games/${file}"`);
    edits.push({ index:m.index, len:block.length, text:newBlock });
    ok++;
    process.stdout.write(`✔ ${title}\n`);
  }
}

/* remplacement du bas vers le haut pour ne pas décaler les index */
edits.sort((a, b) => b.index - a.index).forEach(e => {
  src = src.slice(0, e.index) + e.text + src.slice(e.index + e.len);
});

await fs.writeFile(DATA, src, "utf8");
console.log(`\n${ok}/${todo} jaquettes locales, ${skip} déjà locales, ${fail.length} échecs.`);
if (fail.length) console.log("  - " + fail.join("\n  - "));
