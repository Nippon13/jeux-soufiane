/* ============================================================
   MA MÉDIATHÈQUE : moteur de rendu
   Jeux  : data/games.js  → window.GAMES
   Films : data/films.js  → window.FILMS
   Un seul rendu de cartes, deux univers, filtres contextuels.
   ============================================================ */

/* ---------- taxonomies ---------- */
const PLATFORMS = {
  PC: { color:"var(--pc)",  label:"PC",  ico:"🖥️" },
  PS5:{ color:"var(--ps5)", label:"PS5", ico:"🎮" },
  PS4:{ color:"var(--ps4)", label:"PS4", ico:"🕹️" },
  PS3:{ color:"var(--ps3)", label:"PS3", ico:"💿" },
  PS2:{ color:"var(--ps2)", label:"PS2", ico:"🎲" }
};

const THEMES = {
  gangster: { label:"Gangster & Mafia",       nav:"Gangster",   ico:"🕴️", hue:348 },
  rue:      { label:"Rue & Drogue",           nav:"Rue & Drogue", ico:"💊", hue:8   },
  policier: { label:"Policier",                nav:"Policier",   ico:"🚔", hue:215 },
  braquage: { label:"Braquages",               nav:"Braquages",  ico:"💰", hue:15  },
  action:   { label:"Action & Arts martiaux", nav:"Action",     ico:"🥊", hue:35  },
  japon:    { label:"Films japonais",         nav:"Japon",      ico:"🗾", hue:250 },
  marvel:   { label:"Marvel",                  nav:"Marvel",     ico:"🦸", hue:350 },
  sf:       { label:"Science Fiction",        nav:"Science Fiction", ico:"🛸", hue:185 },
  fantastique: { label:"Fantastique",         nav:"Fantastique", ico:"🧙", hue:320 },
  espion:   { label:"Espionnage & Politique", nav:"Espionnage", ico:"🕵️", hue:270 },
  guerre:   { label:"Guerre & Histoire",      nav:"Guerre",     ico:"🎖️", hue:55  },
  finance:  { label:"Finance & Business",     nav:"Finance",    ico:"💸", hue:145 },
  humour:   { label:"Humour",                 nav:"Humour",     ico:"😂", hue:100 },
  drame:    { label:"Drame",                  nav:"Drame",      ico:"🎭", hue:300 }
};

const KINDS = {
  film:  { label:"Film",  plural:"Films",  ico:"🎬" },
  serie: { label:"Série", plural:"Séries", ico:"📺" },
  anime: { label:"Anime", plural:"Anime", ico:"🍥" }
};

const ST_JEUX = {
  encours:{ label:"En cours", cls:"en-cours", color:"var(--st-encours)", ico:"🔥", mini:"En cours", miniOne:"En cours" },
  ajouer: { label:"À jouer",  cls:"a-jouer",  color:"var(--st-ajouer)",  ico:"⏳", mini:"À jouer",  miniOne:"À jouer" },
  joue:   { label:"Joué",     cls:"joue",     color:"var(--st-vu)",      ico:"✅", mini:"Joués",    miniOne:"Joué" }
};
const ST_FILMS = {
  avoir:  { label:"À voir",  cls:"a-jouer",  color:"var(--st-ajouer)",  ico:"👀", mini:"À voir",   miniOne:"À voir" },
  encours:{ label:"En cours",cls:"en-cours", color:"var(--st-encours)", ico:"🔥", mini:"En cours", miniOne:"En cours" },
  vu:     { label:"Déjà vu", cls:"joue",     color:"var(--st-vu)",      ico:"✅", mini:"Déjà vus", miniOne:"Déjà vu" }
};

/* ---------- univers ---------- */
const UNIV = {
  jeux: {
    label:"Jeux", ico:"🎮", accent:"#4f8dff",
    brand:"Ma pile de jeux", sub:"Bibliothèque",
    groups:PLATFORMS, groupKey:"platform", groupLabel:"Consoles", groupIco:"🎛️", groupAll:"Toutes les consoles", groupAllIco:"🌐",
    statuses:ST_JEUX, noun:"jeu", nounPlural:"jeux",
    search:"Chercher un jeu…",
    progressLabel:"Collection jouée",
    doneKey:"joue",
    emptyIco:"🕹️",
    emptyTitle:"Aucun jeu ici",
    emptyHint:"Change de filtre ou ajoute une entrée dans data/games.js."
  },
  films: {
    label:"Films & Séries", ico:"🎬", accent:"#f59e0b",
    brand:"Ma pile de films", sub:"Cinéma & séries",
    groups:THEMES, groupKey:"theme", groupLabel:"Thèmes", groupIco:"🎞️", groupAll:"Tous les thèmes", groupAllIco:"🌐",
    kinds:KINDS, statuses:ST_FILMS, noun:"titre", nounPlural:"titres",
    search:"Chercher un film, une série…",
    progressLabel:"Films & séries vus",
    doneKey:"vu",
    emptyIco:"🎬",
    emptyTitle:"Rien à l'affiche",
    emptyHint:"Change de thème ou ajoute une entrée dans data/films.js."
  }
};

/* ---------- données ---------- */
const DATA = {
  jeux: window.GAMES || [],
  films: window.FILMS || []
};
Object.entries(DATA).forEach(([u, arr]) => {
  arr.forEach(it => { it.__u = u; it.__id = it.title; });
});

/* ---------- statuts mémorisés ---------- */
const LS = { jeux:"mediatheque.jeux.statuts.v2", films:"mediatheque.films.statuts.v1" };
const OLD_GAMES_KEY = "ma-pile-de-jeux.statuts.v1";

let overrides = { jeux:{}, films:{} };
try {
  overrides.jeux = JSON.parse(localStorage.getItem(LS.jeux) || localStorage.getItem(OLD_GAMES_KEY) || "{}") || {};
} catch(e){ overrides.jeux = {}; }
try {
  overrides.films = JSON.parse(localStorage.getItem(LS.films) || "{}") || {};
} catch(e){ overrides.films = {}; }

function statusOf(it){
  const cfg = UNIV[it.__u];
  const k = overrides[it.__u] && overrides[it.__u][it.__id];
  if(k && cfg.statuses[k]) return k;
  return cfg.statuses[it.status] ? it.status : Object.keys(cfg.statuses)[0];
}

function saveOverrides(){
  try {
    localStorage.setItem(LS.jeux, JSON.stringify(overrides.jeux));
    localStorage.setItem(LS.films, JSON.stringify(overrides.films));
  } catch(e){}
}

function setStatus(it, key){
  if(!UNIV[it.__u].statuses[key]) return;
  overrides[it.__u][it.__id] = key;
  saveOverrides();
  renderStats();
  renderNav();
  render(false);
}

/* ---------- état + routing ---------- */
const state = { page:"lib", u:"jeux", g:"all", k:"all", s:"all", q:"", sort:"note" };
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hashNum = (s) => { let h = 0; for(const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };

function pageAccent(){
  const cfg = UNIV[state.u];
  if(state.u === "films" && state.g !== "all" && cfg.groups[state.g]){
    return `hsl(${cfg.groups[state.g].hue} 78% 60%)`;
  }
  return cfg.accent;
}

function accentOf(it){
  if(it.__u === "jeux") return PLATFORMS[it.platform] ? PLATFORMS[it.platform].color : "var(--ps5)";
  const th = THEMES[it.theme];
  const base = th ? th.hue : 210;
  const j = (hashNum(it.__id) % 21) - 10;
  return `hsl(${base + j} 72% 58%)`;
}

function validGroup(u, g){
  return g === "all" || !!UNIV[u].groups[g];
}
function validKind(u, k){
  return !UNIV[u].kinds || k === "all" || !!UNIV[u].kinds[k];
}
function validStatus(u, s){
  return s === "all" || !!UNIV[u].statuses[s];
}

function buildHash(){
  if(state.page === "stats") return "#stats";
  const p = new URLSearchParams();
  if(state.g !== "all") p.set("g", state.g);
  if(state.k !== "all") p.set("k", state.k);
  if(state.s !== "all") p.set("s", state.s);
  if(state.q) p.set("q", state.q);
  if(state.sort !== "note") p.set("o", state.sort);
  const qs = p.toString();
  return "#" + state.u + (qs ? "?" + qs : "");
}

const SORTS = ["titre", "titre-desc", "annee-recent", "annee-ancien", "note"];

function applyHash(){
  const raw = String(location.hash || "").replace(/^#/, "");
  if(!raw) return false;
  const [u, qs] = raw.split("?");
  const p = new URLSearchParams(qs || "");
  if(u === "stats"){
    state.page = "stats";
    const su = p.get("u");
    if(su && UNIV[su]) state.u = su;
    return true;
  }
  if(!UNIV[u]) return false;
  state.page = "lib";
  state.u = u;
  const g = p.get("g") || "all", k = p.get("k") || "all", s = p.get("s") || "all";
  state.g = validGroup(u, g) ? g : "all";
  state.k = validKind(u, k) ? k : "all";
  state.s = validStatus(u, s) ? s : "all";
  state.q = p.get("q") || "";
  const o = p.get("o");
  state.sort = SORTS.includes(o) ? o : "note";
  return true;
}

function commit(patch, { push = true, animate = true } = {}){
  Object.assign(state, patch);
  const h = buildHash();
  if(location.hash !== h){
    if(push) history.pushState(null, "", h);
    else history.replaceState(null, "", h);
  }
  renderAll(animate);
}

/* ---------- statistiques ---------- */
function counts(){
  const cfg = UNIV[state.u];
  const list = DATA[state.u];
  const c = { total:list.length };
  Object.keys(cfg.statuses).forEach(k => c[k] = 0);
  list.forEach(it => { const s = statusOf(it); if(c[s] != null) c[s]++; });
  return c;
}

function renderStats(){
  const cfg = UNIV[state.u];
  const c = counts();
  const box = $("#stats");
  if(box){
    const tiles = [
      { v:c.total, label:`${cfg.ico} ${cfg.nounPlural}`, color:cfg.accent },
      ...Object.entries(cfg.statuses).map(([k, s]) => ({
        v:c[k], label:`${s.ico} ${s.mini}`, color:s.color
      }))
    ];
    box.innerHTML = tiles.map(t =>
      `<div class="mini" style="--c:${t.color}"><b>${t.v}</b><span>${esc(t.label)}</span></div>`
    ).join("");
  }

  const done = c[cfg.doneKey] || 0;
  const pct = Math.round(done / (c.total || 1) * 100);
  const pctEl = $("#globalPct"), barEl = $("#globalBar"), hintEl = $("#globalHint"), lblEl = $("#globalLabel");
  if(pctEl) pctEl.textContent = pct + "%";
  if(barEl) barEl.style.width = pct + "%";
  if(hintEl){
    const one = done > 1 ? cfg.statuses[cfg.doneKey].mini.toLowerCase() : cfg.statuses[cfg.doneKey].miniOne.toLowerCase();
    hintEl.textContent = `${done} ${one} sur ${c.total}`;
  }
  if(lblEl) lblEl.textContent = cfg.progressLabel;
  document.querySelector(".sidebar").dataset.univ = state.u;
}

/* ---------- navigation ---------- */
function navBtn({ label, count, active, color, ico = "", onClick }){
  const b = document.createElement("button");
  b.type = "button";
  if(active) b.classList.add("on");
  b.style.setProperty("--ac", color);
  b.setAttribute("aria-pressed", String(!!active));
  b.innerHTML = `${ico ? `<span class="ico">${ico}</span>` : ""}<span>${esc(label)}</span><span class="n">${count}</span>`;
  b.addEventListener("click", onClick);
  return b;
}

function renderNav(){
  const cfg = UNIV[state.u];
  const list = DATA[state.u];
  const sidebarTitle = state.u === "jeux"
    ? "Explorer les jeux"
    : ({ film:"Explorer les films", serie:"Explorer les séries", anime:"Explorer les animés" }[state.k] || "Explorer les films et séries");
  $("#sidebarTitle").textContent = sidebarTitle;

  /* onglets des quatre bibliothèques */
  const ub = $("#univ");
  ub.innerHTML = "";
  const tabs = [
    { u:"jeux", k:"all", label:"Jeux", ico:"🕹️", count:DATA.jeux.length },
    { u:"films", k:"film", label:"Film", ico:"🎬", count:DATA.films.filter(it => it.kind === "film").length },
    { u:"films", k:"serie", label:"Séries", ico:"📺", count:DATA.films.filter(it => it.kind === "serie").length },
    { u:"films", k:"anime", label:"Anime", ico:"🍥", count:DATA.films.filter(it => it.kind === "anime").length }
  ];
  tabs.forEach(tab => {
    const b = document.createElement("button");
    b.type = "button";
    const active = state.page === "lib" && state.u === tab.u && (tab.u === "jeux" || state.k === tab.k);
    b.className = "univ-btn" + (active ? " on" : "");
    b.setAttribute("aria-pressed", String(active));
    b.innerHTML = `<span class="ue">${tab.ico}</span><span class="ul">${esc(tab.label)}</span><span class="un">${tab.count}</span>`;
    b.addEventListener("click", () => switchSection(tab.u, tab.k));
    ub.appendChild(b);
  });

  /* bouton vue d'ensemble */
  const onav = $("#overviewNav");
  onav.innerHTML = "";
  onav.appendChild(navBtn({
    label:"Vue d'ensemble", count:DATA.jeux.length + DATA.films.length,
    active:state.page === "stats", color:"var(--ac)", ico:"📊",
    onClick:() => commit({ page:"stats" })
  }));

  /* groupes (plateformes / thèmes), limités au format actif */
  const inScope = (it) => !cfg.kinds || state.k === "all" || it.kind === state.k;
  const scoped = list.filter(inScope);
  const hideGroups = !!cfg.kinds && state.k === "anime";
  $("#lblGroups").hidden = hideGroups;
  $("#lblGroups").textContent = `${cfg.groupIco} ${cfg.groupLabel}`;
  const gbox = $("#groups");
  gbox.hidden = hideGroups;
  gbox.innerHTML = "";
  const groupAllLabel = cfg.kinds
    ? ({ film:"Tous les films", serie:"Toutes les séries", anime:"Tous les animés" }[state.k] || "Tous les films et séries")
    : cfg.groupAll;
  gbox.appendChild(navBtn({
    label:groupAllLabel, count:scoped.length, active:state.g === "all",
    color:cfg.accent, ico:cfg.groupAllIco,
    onClick:() => commit({ g:"all", s:"all" })
  }));
  Object.entries(cfg.groups).forEach(([key, grp]) => {
    const n = scoped.filter(it => it[cfg.groupKey] === key).length;
    if(cfg.kinds && !n) return;
    gbox.appendChild(navBtn({
      label:grp.nav || grp.label, count:n, active:state.g === key,
      color:grp.color || `hsl(${grp.hue} 72% 58%)`, ico:grp.ico,
      onClick:() => commit({ g:key, s:"all" })
    }));
  });

  /* format (films uniquement) */
  $("#secKinds").hidden = !cfg.kinds;
  if(cfg.kinds){
    const kbox = $("#kinds");
    kbox.innerHTML = "";
    kbox.appendChild(navBtn({
      label:"Tous les formats", count:list.length, active:state.k === "all",
      color:cfg.accent, ico:"🎞️",
      onClick:() => commit({ k:"all" })
    }));
    Object.entries(cfg.kinds).forEach(([key, kind]) => {
      const n = list.filter(it => it.kind === key).length;
      if(!n) return;
      kbox.appendChild(navBtn({
        label: n > 1 ? kind.plural : kind.label, count:n, active:state.k === key,
        color:cfg.accent, ico:kind.ico,
        onClick:() => commit({ k:key })
      }));
    });
  }

  /* statuts */
  const sbox = $("#statuses");
  sbox.innerHTML = "";
  sbox.appendChild(navBtn({
    label:"Tous", count:list.length, active:state.s === "all",
    color:cfg.accent, ico:"🌐",
    onClick:() => commit({ s:"all" })
  }));
  Object.entries(cfg.statuses).forEach(([key, s]) => {
    const n = list.filter(it => statusOf(it) === key).length;
    sbox.appendChild(navBtn({
      label:s.label, count:n, active:state.s === key,
      color:s.color, ico:s.ico,
      onClick:() => commit({ s:key })
    }));
  });
}

/* ---------- filtrage ---------- */
const deaccent = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function sortList(list){
  const arr = list.slice();
  const t = (x) => deaccent(x.title || "");
  switch(state.sort){
    case "titre-desc":   arr.sort((a, b) => t(b).localeCompare(t(a), "fr")); break;
    case "annee-recent": arr.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0)); break;
    case "annee-ancien": arr.sort((a, b) => (Number(a.year) || 9999) - (Number(b.year) || 9999)); break;
    case "note":         arr.sort((a, b) => ((Number(b.note) || 0) - (Number(a.note) || 0)) || t(a).localeCompare(t(b), "fr")); break;
    default:             arr.sort((a, b) => t(a).localeCompare(t(b), "fr"));
  }
  return arr;
}

function filtered(){
  const cfg = UNIV[state.u];
  const terms = deaccent(state.q).split(/[^a-z0-9]+/).filter(Boolean);
  const list = DATA[state.u].filter(it => {
    if(state.g !== "all" && it[cfg.groupKey] !== state.g) return false;
    if(cfg.kinds && state.k !== "all" && it.kind !== state.k) return false;
    if(state.s !== "all" && statusOf(it) !== state.s) return false;
    if(terms.length){
      const grp = cfg.groups[it[cfg.groupKey]];
      const hay = deaccent([
        it.title, it.by, it.studio, it.support, it.info, it.year,
        grp ? grp.label : "", grp ? grp.nav : "",
        it.kind && KINDS[it.kind] ? KINDS[it.kind].label : ""
      ].filter(Boolean).join(" "));
      if(!terms.every(t => hay.includes(t))) return false;
    }
    return true;
  });
  return sortList(list);
}

function initials(title){
  const words = String(title).replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean);
  const strong = words.filter(w => w.length > 2);
  const pick = strong.length ? strong : words;
  if(pick.length === 1) return pick[0].slice(0, 2).toUpperCase();
  return (pick[0][0] + pick[1][0]).toUpperCase();
}

/* ---------- cartes ---------- */
function card(it, i){
  const cfg = UNIV[it.__u];
  const stKey = statusOf(it);
  const st = cfg.statuses[stKey];
  const ac = accentOf(it);
  const isGame = it.__u === "jeux";

  const badgeLabel = isGame
    ? (PLATFORMS[it.platform] ? PLATFORMS[it.platform].label : (it.platform || "Non précisé"))
    : (it.support || (KINDS[it.kind] ? KINDS[it.kind].label : "Film"));
  const badgeIco = isGame
    ? (PLATFORMS[it.platform] ? PLATFORMS[it.platform].ico : "🎮")
    : (it.support ? "📡" : (KINDS[it.kind] ? KINDS[it.kind].ico : "🎬"));

  const metaHtml = it.year
    ? `<p class="meta"><span class="meta-year">${esc(it.year)}</span></p>`
    : "";

  const trailerHref = it.trailer
    ? it.trailer
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(it.title + " " + (isGame ? "trailer" : "bande annonce VF"))}`;

  const trailerLabel = isGame ? "Trailer" : "Bande-annonce";
  const watchHref = "https://cineflix.fr/catalogue?search=" + encodeURIComponent(it.title).replace(/%20/g, "+");
  const watchBtn = isGame ? "" : `<a class="cbtn watch" href="${esc(watchHref)}" target="_blank" rel="noopener"
         title="Voir ${esc(it.title)} sur Cineflix" aria-label="Voir ${esc(it.title)} sur Cineflix"><span class="action-icon">👁</span><span>Voir</span></a>`;
  const actions = `<div class="cact">
      <a class="cbtn play" href="${esc(trailerHref)}" target="_blank" rel="noopener"
         title="${trailerLabel}" aria-label="${trailerLabel} de ${esc(it.title)}"><span class="action-icon">▶</span><span>${trailerLabel}</span></a>
      <button class="cbtn more" type="button" data-pop
              title="Changer le statut" aria-label="Changer le statut de ${esc(it.title)}"
              aria-haspopup="menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
             stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 3.6h12a1.4 1.4 0 0 1 1.4 1.4V21l-7.4-4.7L4.6 21V5A1.4 1.4 0 0 1 6 3.6Z"/>
        </svg>
        <span>Statut</span>
      </button>
      ${watchBtn}
    </div>`;
  const imageBadges = `
      <span class="badge"><span class="be">${badgeIco}</span>${esc(badgeLabel)}</span>
      <span class="status ${st.cls}"><span class="se">${st.ico}</span>${esc(st.label)}</span>`;

  const el = document.createElement("article");
  el.className = "card" + (isGame ? " game-card" : ` media-${it.kind || "film"}`) + (i != null ? " anim" : "");
  el.style.setProperty("--ac", ac);
  if(i != null) el.style.animationDelay = `${Math.min(i * 16, 260)}ms`;

  const contain = it.fit === "contain";
  el.innerHTML = `
    <div class="art${contain ? " contain" : ""}">
      <div class="mono">
        <span class="mono-k">${esc(badgeLabel)}</span>
        <b class="mono-b">${esc(initials(it.title))}</b>
        <i class="mono-rule"></i>
        <span class="mono-y">${esc(it.year || "")}</span>
      </div>
      ${contain && it.img ? `<img class="artbg" src="${esc(it.img)}" alt="" aria-hidden="true" decoding="async">` : ""}
      ${it.img ? `<img class="artimg" src="${esc(it.img)}" alt="" decoding="async">` : ""}
      ${imageBadges}
    </div>
    <div class="body">
      <h3 class="title">${esc(it.title)}</h3>
      ${metaHtml}
      ${actions}
    </div>
  `;

  const img = el.querySelector(".artimg");
  if(img){
    const mono = el.querySelector(".mono");
    const hideMono = () => { if(mono) mono.style.display = "none"; };
    if(img.complete && img.naturalWidth > 8) hideMono();
    img.addEventListener("load", hideMono);
    img.addEventListener("error", () => img.remove());
  }
  el.querySelector("[data-pop]").addEventListener("click", ev => {
    ev.preventDefault(); ev.stopPropagation();
    openPopover(ev.currentTarget, it);
  });
  el.querySelector(".cbtn.play").addEventListener("click", ev => ev.stopPropagation());
  return el;
}

/* ---------- vue d'ensemble ---------- */
function universeSummary(u){
  const cfg = UNIV[u];
  const list = DATA[u];
  const c = {};
  Object.keys(cfg.statuses).forEach(k => c[k] = 0);
  list.forEach(it => { const s = statusOf(it); if(c[s] != null) c[s]++; });
  const groups = Object.entries(cfg.groups)
    .map(([k, grp]) => ({ k, grp, n: list.filter(it => it[cfg.groupKey] === k).length }))
    .filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n);
  const kinds = cfg.kinds ? Object.entries(cfg.kinds)
    .map(([k, kind]) => ({ k, kind, n: list.filter(it => it.kind === k).length }))
    .filter(x => x.n > 0) : [];
  return { u, cfg, list, c, groups, kinds, total:list.length, done:c[cfg.doneKey] || 0 };
}

function ovRows(rows, max, u, attr){
  return rows.map(r => `
    <button class="ov-row" data-go="${u}" data-${attr}="${r.k}" style="--c:${r.color}">
      <span class="ov-lab">${r.ico ? `<i>${r.ico}</i>` : ""}<span>${esc(r.label)}</span></span>
      <span class="ov-bar"><i style="width:${Math.round(r.n / (max || 1) * 100)}%"></i></span>
      <b>${r.n}</b>
    </button>`).join("");
}

function renderOverview(){
  const jeux = universeSummary("jeux");
  const films = universeSummary("films");

  const hero = (s) => {
    const pct = Math.round(s.done / (s.total || 1) * 100);
    const doneLabel = s.cfg.statuses[s.cfg.doneKey].mini.toLowerCase();
    return `<article class="ov-hero" style="--ac:${s.cfg.accent}">
      <div class="ov-hero-top">
        <span class="ov-ico">${s.cfg.ico}</span>
        <div class="ov-hero-txt">
          <h2>${esc(s.cfg.label)}</h2>
      <p>${s.total} ${esc(s.cfg.nounPlural)}, ${s.done} ${esc(doneLabel)}</p>
        </div>
        <b class="ov-pct">${pct}%</b>
      </div>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <div class="ov-legend">
        ${Object.entries(s.cfg.statuses).map(([k, st]) => `<span style="--c:${st.color}"><i>${st.ico}</i><b>${s.c[k]}</b>${esc(st.mini)}</span>`).join("")}
      </div>
      <button class="ov-link" data-go="${s.u}" ${s.u === "films" ? 'data-k="film"' : ""}>Ouvrir la bibliothèque →</button>
    </article>`;
  };

  const panel = (title, ico, html) => `<section class="ov-card">
    <h3><span>${ico}</span>${esc(title)}</h3>
    <div class="ov-rows">${html || `<p class="ov-empty">Rien pour l'instant</p>`}</div>
  </section>`;

  const gRows = (s) => s.groups.map(({ k, grp, n }) => ({
    k, n, label:grp.label, ico:grp.ico,
    color:grp.color || `hsl(${grp.hue} 72% 58%)`
  }));
  const kRows = (s) => s.kinds.map(({ k, kind, n }) => ({
    k, n, label:kind.plural || kind.label, ico:kind.ico, color:s.cfg.accent
  }));
  const sRows = (s) => Object.entries(s.cfg.statuses).map(([k, st]) => ({
    k, n:s.c[k], label:st.label, ico:st.ico, color:st.color
  }));

  const jg = gRows(jeux), fg = gRows(films);
  const max = Math.max(...jg.map(x => x.n), ...fg.map(x => x.n), 1);

  $("#statuses").hidden = true;
  $("#mobileFilterToggle").hidden = true;
  closeMobileFilters();
  $("#overview").innerHTML = `
    <div class="ov-heroes">${hero(jeux)}${hero(films)}</div>
    <div class="ov-grid">
      ${panel("Consoles", "🎮", ovRows(jg, max, "jeux", "g"))}
      ${panel("Genres", "🎞️", ovRows(fg, max, "films", "g"))}
      ${panel("Formats", "📺", ovRows(kRows(films), max, "films", "k"))}
      ${panel("Statuts, Jeux", "📌", ovRows(sRows(jeux), jeux.total, "jeux", "s"))}
      ${panel("Statuts, Films", "📌", ovRows(sRows(films), films.total, "films", "s"))}
    </div>`;

  $("#cards").hidden = true;
  $("#overview").hidden = false;
  document.querySelector(".shell").classList.add("overview-page");

  $("#pageTitle").textContent = "📊 Ma collection";
  $("#pageSub").textContent = "Jeux, films, séries et animés, répartis par catégorie.";
  $("#shown").textContent = jeux.total + films.total;
  $("#shownNoun").textContent = "titres";
}

/* ---------- rendu principal ---------- */
function render(animate = true){
  const cfg = UNIV[state.u];
  const list = filtered();
  closePopover();

  $("#overview").hidden = true;
  $("#cards").hidden = false;
  $("#statuses").hidden = false;
  $("#mobileFilterToggle").hidden = false;
  $("#sortBy").value = state.sort;
  document.querySelector(".shell").classList.remove("overview-page");

  document.documentElement.style.setProperty("--ac", pageAccent());

  const box = $("#cards");
  box.innerHTML = "";
  if(!list.length){
    const hasFilters = state.g !== "all" || state.k !== "all" || state.s !== "all" || state.q;
    box.innerHTML = `<div class="empty">
      <b>${cfg.emptyIco} ${esc(cfg.emptyTitle)}</b>
      ${esc(cfg.emptyHint)}
      ${hasFilters ? `<button class="chip clear" type="button" data-clear="all">↺ Réinitialiser les filtres</button>` : ""}
    </div>`;
  } else {
    list.forEach((it, i) => box.appendChild(card(it, animate ? i : null)));
  }

  /* titre et compteurs */
  const sectionTitle = state.u === "jeux"
    ? "🎮 Ma collection de jeux"
    : ({ film:"🎬 Mes films", serie:"📺 Mes séries", anime:"🍥 Mes animés" }[state.k] || "🎬 Ma collection vidéo");
  $("#pageTitle").textContent = sectionTitle;
  $("#shown").textContent = list.length;
  $("#shownNoun").textContent = list.length > 1 ? cfg.nounPlural : cfg.noun;
  $("#q").placeholder = cfg.search;
  if($("#q").value !== state.q) $("#q").value = state.q;

  /* sous-titre : counts de la liste filtrée */
  const c = {};
  Object.keys(cfg.statuses).forEach(k => c[k] = 0);
  list.forEach(it => { const s = statusOf(it); if(c[s] != null) c[s]++; });
  const parts = Object.entries(cfg.statuses).map(([k, s]) => {
    const label = c[k] > 1 ? s.mini.toLowerCase() : s.miniOne.toLowerCase();
    return `<span class="sub-stat">${s.ico} <b>${c[k]}</b> ${esc(label)}</span>`;
  });
  $("#pageSub").innerHTML = parts.join("");

}

function renderAll(animate = true){
  renderStats();
  renderNav();
  if(state.page === "stats") renderOverview();
  else render(animate);
  saveOverrides();
}

function switchSection(u, k){
  if(!UNIV[u]) return;
  if(u === state.u && k === state.k && state.page === "lib") return;
  commit({ page:"lib", u, g:"all", k, s:"all", q:"" }, { animate:true });
}

/* clic sur une ligne de la vue d'ensemble → filtre correspondant */
$("#overview").addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if(!b) return;
  const u = b.dataset.go;
  commit({
    page:"lib", u,
    g: b.dataset.g || "all",
    k: b.dataset.k || "all",
    s: b.dataset.s || "all",
    q:""
  });
});

/* ---------- popup de statut ---------- */
const pop = $("#popover");
let popItem = null;

function closePopover(){
  const open = document.querySelectorAll('.cbtn.more[aria-expanded="true"]');
  open.forEach(b => {
    b.setAttribute("aria-expanded", "false");
    const c = b.closest(".card");
    if(c) c.classList.remove("pop-open");
  });
  if(!pop.hidden) pop.hidden = true;
  popItem = null;
}

function openPopover(btn, it){
  if(popItem && popItem.__u === it.__u && popItem.__id === it.__id && !pop.hidden){
    closePopover();
    return;
  }
  closePopover();
  popItem = it;

  const cfg = UNIV[it.__u];
  const cur = statusOf(it);
  pop.style.setProperty("--ac", accentOf(it));
  pop.innerHTML = `<p class="pop-t">${esc(it.title)}</p>` +
    Object.entries(cfg.statuses).map(([k, s]) => `
      <button type="button" role="menuitemradio" aria-checked="${k === cur}" data-k="${k}" class="${k === cur ? "on" : ""}">
        <span class="pi">${s.ico}</span><span>${esc(s.label)}</span>${k === cur ? '<span class="pk">✓</span>' : ""}
      </button>`).join("");

  pop.hidden = false;
  const r = btn.getBoundingClientRect();
  const w = pop.offsetWidth, h = pop.offsetHeight;
  const left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8));
  let top = r.top - h - 8;
  if(top < 8) top = r.bottom + 8;
  top = Math.max(8, Math.min(top, window.innerHeight - h - 8));
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;

  btn.setAttribute("aria-expanded", "true");
  const c = btn.closest(".card");
  if(c) c.classList.add("pop-open");

  pop.querySelectorAll("button[data-k]").forEach(b => {
    b.addEventListener("click", () => {
      const target = popItem;
      const key = b.dataset.k;
      closePopover();
      setStatus(target, key);
    });
  });
}

document.addEventListener("click", e => {
  if(pop.hidden) return;
  if(pop.contains(e.target) || e.target.closest("[data-pop]")) return;
  closePopover();
});
window.addEventListener("scroll", () => { if(!pop.hidden) closePopover(); }, true);
window.addEventListener("resize", () => { if(!pop.hidden) closePopover(); });

/* ---------- interactions ---------- */
const shellElement = document.querySelector(".shell");
const mobileBackdrop = $("#mobileBackdrop");
const mobileFilterToggle = $("#mobileFilterToggle");

function closeMobileFilters(){
  shellElement.classList.remove("mobile-filters-open");
  mobileBackdrop.hidden = true;
  mobileFilterToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("mobile-menu-open");
}

mobileFilterToggle.addEventListener("click", () => {
  const open = !shellElement.classList.contains("mobile-filters-open");
  shellElement.classList.toggle("mobile-filters-open", open);
  mobileBackdrop.hidden = !open;
  mobileFilterToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("mobile-menu-open", open);
});
$("#mobileFilterClose").addEventListener("click", closeMobileFilters);
mobileBackdrop.addEventListener("click", closeMobileFilters);

/* ---------- sauvegarde durable des statuts ---------- */
function effectiveStatuses(){
  const out = { jeux:{}, films:{} };
  Object.entries(DATA).forEach(([u, arr]) => {
    arr.forEach(it => { out[u][it.__id] = statusOf(it); });
  });
  return out;
}

$("#exportStatuses").addEventListener("click", () => {
  const payload = JSON.stringify({ app:"playbox-statuts", exportedAt:new Date().toISOString(), statuts:effectiveStatuses() }, null, 2);
  const blob = new Blob([payload], { type:"application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "playbox-statuts.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$("#importStatusesBtn").addEventListener("click", () => $("#importStatuses").click());
$("#importStatuses").addEventListener("change", async e => {
  const file = e.target.files[0];
  e.target.value = "";
  if(!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const source = parsed.statuts || parsed;
    let applied = 0;
    Object.entries(UNIV).forEach(([u, cfg]) => {
      const incoming = source[u] || {};
      const known = new Set(DATA[u].map(it => it.__id));
      Object.entries(incoming).forEach(([title, key]) => {
        if(cfg.statuses[key] && known.has(title)){
          overrides[u][title] = key;
          applied++;
        }
      });
    });
    saveOverrides();
    renderAll(false);
    alert(applied + " statut(s) importé(s).");
  } catch(err){
    alert("Fichier illisible : exporte d'abord tes statuts depuis le site.");
  }
});

$("#q").addEventListener("input", e => {
  commit({ q:e.target.value.trim() }, { push:false, animate:false });
});

$("#sortBy").addEventListener("change", e => {
  commit({ sort:e.target.value });
});

document.addEventListener("click", e => {
  if(e.target.closest("#sidebar .nav button")) closeMobileFilters();
  const b = e.target.closest("[data-clear]");
  if(!b) return;
  const k = b.dataset.clear;
  if(k === "all") commit({ g:"all", k:"all", s:"all", q:"" });
  else if(k === "q") commit({ q:"" });
  else commit({ [k]:"all" });
});

document.addEventListener("keydown", e => {
  if(e.key === "/" && document.activeElement !== $("#q")){ e.preventDefault(); $("#q").focus(); }
  if(e.key === "Escape" && document.activeElement === $("#q")){
    $("#q").value = ""; commit({ q:"" }, { push:false, animate:false }); $("#q").blur();
  }
  if(e.key === "Escape") closeMobileFilters();
  if(e.key === "Escape") closePopover();
});

window.addEventListener("resize", () => {
  if(window.innerWidth > 760) closeMobileFilters();
});

window.addEventListener("popstate", () => {
  if(applyHash()) renderAll(false);
});
window.addEventListener("hashchange", () => {
  if(applyHash()) renderAll(false);
});

/* ---------- démarrage ---------- */
applyHash();
renderAll(true);
