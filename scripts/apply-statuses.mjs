/* ============================================================
   scripts/apply-statuses.mjs
   Inscrit les statuts exportés du navigateur (playbox-statuts.json)
   dans data/games.js et data/films.js, pour qu'ils vivent dans le
   site (GitHub + Cloudflare) et pas seulement dans le navigateur.

   Usage :
     node scripts/apply-statuses.mjs [chemin/du/fichier.json]
   Par défaut : %USERPROFILE%/Downloads/playbox-statuts.json
   (le fichier téléchargé via le bouton « Exporter mes statuts »)
   ============================================================ */
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const ROOT = process.cwd();
const FILE = process.argv[2] || path.join(os.homedir(), "Downloads", "playbox-statuts.json");
const ALLOWED = {
  jeux: new Set(["encours", "ajouer", "joue"]),
  films: new Set(["avoir", "encours", "vu"])
};
const FILES = {
  jeux: path.join(ROOT, "data", "games.js"),
  films: path.join(ROOT, "data", "films.js")
};

const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let raw;
try {
  raw = await fs.readFile(FILE, "utf8");
} catch {
  console.error("Fichier introuvable :", FILE);
  console.error("Exporte d'abord tes statuts depuis le site (bouton dans la sidebar).");
  process.exit(1);
}

const parsed = JSON.parse(raw);
const source = parsed.statuts || parsed;

for (const [u, file] of Object.entries(FILES)) {
  const incoming = source[u] || {};
  if (!Object.keys(incoming).length) continue;
  let text = await fs.readFile(file, "utf8");
  let changed = 0, skipped = 0;
  for (const [title, status] of Object.entries(incoming)) {
    if (!ALLOWED[u].has(status)) { skipped++; continue; }
    const re = new RegExp(`(title:\\s*"${escRe(title)}"[\\s\\S]*?status:\\s*")([a-z]+)`, "");
    const m = text.match(re);
    if (!m) { skipped++; continue; }
    if (m[2] !== status) {
      text = text.replace(re, `$1${status}`);
      changed++;
    }
  }
  if (changed) await fs.writeFile(file, text, "utf8");
  console.log(`${u} : ${changed} statut(s) inscrit(s) dans ${path.basename(file)}` + (skipped ? `, ${skipped} ignoré(s)` : ""));
}
console.log("Terminé. Pense à committer et déployer.");
