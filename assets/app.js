/* ============================================================
   MA MÉDIATHÈQUE — moteur de rendu
   Jeux  : data/games.js  → window.GAMES
   Films : data/films.js  → window.FILMS
   Un seul rendu de cartes, deux univers, filtres contextuels.
   ============================================================ */

/* ---------- taxonomies ---------- */
const PLATFORMS = {
  PS2:{ color:"var(--ps2)", label:"PS2", ico:"🕹️" },
  PS3:{ color:"var(--ps3)", label:"PS3", ico:"💿" },
  PS5:{ color:"var(--ps5)", label:"PS5", ico:"🎮" },
  PC: { color:"var(--pc)",  label:"PC",  ico:"🖥️" }
};

const THEMES = {
  polar:    { label:"Polar & Gangster",   nav:"Polar",    ico:"🕶️", hue:345 },
  finance:  { label:"Marketing & Finance",nav:"Business", ico:"💸", hue:150 },
  histoire: { label:"Histoire & Guerre",  nav:"Histoire", ico:"🎖️", hue:40  },
  divert:   { label:"Divertissement",     nav:"Divert.",  ico:"🍿", hue:195 },
  yakuza:   { label:"Yakuza",             nav:"Yakuza",   ico:"🐉", hue:285 },
  anime:    { label:"Anime",              nav:"Anime",    ico:"🍥", hue:320 },
  series:   { label:"Séries TV",          nav:"Séries",   ico:"📺", hue:215 }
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
  vu:     { label:"Vu",      cls:"joue",     color:"var(--st-vu)",      ico:"✅", mini:"Vus",      miniOne:"Vu" }
};

/* ---------- univers ---------- */
const UNIV = {
  jeux: {
    label:"Jeux", ico:"🎮", accent:"#4f8dff",
    brand:"Ma pile de jeux", sub:"Bibliothèque",
    groups:PLATFORMS, groupKey:"platform", groupLabel:"Plateformes", groupIco:"🎮", groupAll:"Toutes les plateformes", groupAllIco:"🌐",
    statuses:ST_JEUX, noun:"jeu", nounPlural:"jeux",
    search:"Chercher un jeu…",
    progressLabel:"Collection jouée",
    footHint:"Jaquettes : Steam CDN & Wikipédia",
    doneKey:"joue",
    emptyIco:"🕹️",
    emptyTitle:"Aucun jeu ici",
    emptyHint:"Change de filtre ou ajoute une entrée dans data/games.js."
  },
  films: {
    label:"Films & Séries", ico:"🎬", accent:"#f59e0b",
    brand:"Ma pile de films", sub:"Cinéma & séries",
    groups:THEMES, groupKey:"theme", groupLabel:"Thèmes", groupIco:"🎞️", groupAll:"Tous les thèmes", groupAllIco:"🎞️",
    kinds:KINDS, statuses:ST_FILMS, noun:"titre", nounPlural:"titres",
    search:"Chercher un film, une série…",
    progressLabel:"Films & séries vus",
    footHint:"Vignettes générées — ajoute « img: \"url\" » pour une vraie affiche",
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
  const btn = $("#resetStatuses");
  if(btn) btn.hidden = !Object.keys(overrides[state.u] || {}).length;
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
const state = { u:"jeux", g:"all", k:"all", s:"all", q:"" };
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
  const p = new URLSearchParams();
  if(state.g !== "all") p.set("g", state.g);
  if(state.k !== "all") p.set("k", state.k);
  if(state.s !== "all") p.set("s", state.s);
  if(state.q) p.set("q", state.q);
  const qs = p.toString();
  return "#" + state.u + (qs ? "?" + qs : "");
}

function applyHash(){
  const raw = String(location.hash || "").replace(/^#/, "");
  if(!raw) return false;
  const [u, qs] = raw.split("?");
  if(!UNIV[u]) return false;
  const p = new URLSearchParams(qs || "");
  state.u = u;
  const g = p.get("g") || "all", k = p.get("k") || "all", s = p.get("s") || "all";
  state.g = validGroup(u, g) ? g : "all";
  state.k = validKind(u, k) ? k : "all";
  state.s = validStatus(u, s) ? s : "all";
  state.q = p.get("q") || "";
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
  const tiles = [
    { v:c.total, label:`${cfg.ico} ${cfg.nounPlural}`, color:cfg.accent },
    ...Object.entries(cfg.statuses).map(([k, s]) => ({
      v:c[k], label:`${s.ico} ${s.mini}`, color:s.color
    }))
  ];
  $("#stats").innerHTML = tiles.map(t =>
    `<div class="mini" style="--c:${t.color}"><b>${t.v}</b><span>${esc(t.label)}</span></div>`
  ).join("");

  const done = c[cfg.doneKey] || 0;
  const pct = Math.round(done / (c.total || 1) * 100);
  $("#globalPct").textContent = pct + "%";
  $("#globalBar").style.width = pct + "%";
  const one = done > 1 ? cfg.statuses[cfg.doneKey].mini.toLowerCase() : cfg.statuses[cfg.doneKey].miniOne.toLowerCase();
  $("#globalHint").textContent = `${done} ${one} sur ${c.total}`;
  $("#globalLabel").textContent = cfg.progressLabel;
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

  /* switch d'univers */
  const ub = $("#univ");
  ub.innerHTML = "";
  Object.entries(UNIV).forEach(([key, u]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "univ-btn" + (state.u === key ? " on" : "");
    b.style.setProperty("--ac", u.accent);
    b.setAttribute("aria-pressed", String(state.u === key));
    b.innerHTML = `<span class="ue">${u.ico}</span><span class="ul">${esc(u.label)}</span><span class="un">${DATA[key].length}</span>`;
    b.addEventListener("click", () => switchUniv(key));
    ub.appendChild(b);
  });

  /* groupes (plateformes / thèmes) */
  $("#lblGroups").textContent = `${cfg.groupIco} ${cfg.groupLabel}`;
  const gbox = $("#groups");
  gbox.innerHTML = "";
  gbox.appendChild(navBtn({
    label:cfg.groupAll, count:list.length, active:state.g === "all",
    color:cfg.accent, ico:cfg.groupAllIco,
    onClick:() => commit({ g:"all", s:"all" })
  }));
  Object.entries(cfg.groups).forEach(([key, grp]) => {
    const n = list.filter(it => it[cfg.groupKey] === key).length;
    if(!n) return;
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
    label:"Tous les statuts", count:list.length, active:state.s === "all",
    color:cfg.accent, ico:"📋",
    onClick:() => commit({ s:"all" })
  }));
  Object.entries(cfg.statuses).forEach(([key, s]) => {
    const n = list.filter(it => statusOf(it) === key).length;
    if(!n) return;
    sbox.appendChild(navBtn({
      label:s.label, count:n, active:state.s === key,
      color:s.color, ico:s.ico,
      onClick:() => commit({ s:key })
    }));
  });
}

/* ---------- filtrage ---------- */
function filtered(){
  const cfg = UNIV[state.u];
  const q = state.q.trim().toLowerCase();
  return DATA[state.u].filter(it => {
    if(state.g !== "all" && it[cfg.groupKey] !== state.g) return false;
    if(cfg.kinds && state.k !== "all" && it.kind !== state.k) return false;
    if(state.s !== "all" && statusOf(it) !== state.s) return false;
    if(q){
      const grp = cfg.groups[it[cfg.groupKey]];
      const hay = [
        it.title, it.by, it.studio, it.support, it.info,
        grp ? grp.label : "", it.kind ? KINDS[it.kind].label : ""
      ].filter(Boolean).join(" ").toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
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
    ? (PLATFORMS[it.platform] ? PLATFORMS[it.platform].label : (it.platform || "—"))
    : (it.support || (KINDS[it.kind] ? KINDS[it.kind].label : "Film"));
  const badgeIco = isGame
    ? (PLATFORMS[it.platform] ? PLATFORMS[it.platform].ico : "🎮")
    : (it.support ? "📡" : (KINDS[it.kind] ? KINDS[it.kind].ico : "🎬"));

  const metaBits = [it.year, isGame ? it.studio : (it.by || it.info)].filter(x => x !== "" && x != null);
  const metaHtml = metaBits.length
    ? `<p class="meta">${metaBits.map(esc).join('<span class="sep">·</span>')}</p>`
    : "";

  let footer = "";
  if(isGame && stKey === "encours" && typeof it.progress === "number"){
    footer = `<div class="prog"><div class="bar small"><span style="width:${it.progress}%"></span></div><span class="pct">${it.progress}%</span></div>`;
  } else if(!isGame){
    const th = THEMES[it.theme];
    const tags = [];
    if(th) tags.push(`<span class="tag">${esc(th.label)}</span>`);
    if(it.info && it.by) tags.push(`<span class="tag">${esc(it.info)}</span>`);
    if(typeof it.note === "number" && it.note > 0) tags.push(`<span class="note">★ ${it.note}/10</span>`);
    if(tags.length) footer = `<div class="tags">${tags.join("")}</div>`;
  }

  const acts = `<div class="acts">${Object.entries(cfg.statuses).map(([k, s]) =>
    `<button type="button" data-st="${k}" class="${stKey === k ? "on" : ""}"
             aria-label="Marquer ${esc(it.title)} comme ${esc(s.label)}" title="${esc(s.label)}">
       <span>${s.ico}</span><em>${esc(s.label)}</em>
     </button>`).join("")}</div>`;

  const el = document.createElement("article");
  el.className = "card" + (i != null ? " anim" : "");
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
      <span class="badge"><span class="be">${badgeIco}</span>${esc(badgeLabel)}</span>
      <span class="status ${st.cls}"><span class="se">${st.ico}</span>${esc(st.label)}</span>
      ${acts}
    </div>
    <div class="body">
      <h3 class="title">${esc(it.title)}</h3>
      ${metaHtml}
      ${footer}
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
  el.querySelectorAll(".acts button").forEach(b => {
    b.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); setStatus(it, b.dataset.st); });
  });
  return el;
}

/* ---------- rendu principal ---------- */
function render(animate = true){
  const cfg = UNIV[state.u];
  const list = filtered();
  const g = state.g === "all" ? null : cfg.groups[state.g];

  document.documentElement.style.setProperty("--ac", pageAccent());

  const box = $("#cards");
  box.innerHTML = "";
  if(!list.length){
    box.innerHTML = `<div class="empty"><b>${cfg.emptyIco} ${esc(cfg.emptyTitle)}</b>${esc(cfg.emptyHint)}</div>`;
  } else {
    list.forEach((it, i) => box.appendChild(card(it, animate ? i : null)));
  }

  /* topbar */
  $("#crumbIco").textContent = cfg.ico;
  $("#crumbUniv").textContent = cfg.label;
  $("#crumbFilter").textContent = g ? (g.nav || g.label) : "Tout";
  $("#pageTitle").textContent = g ? `${g.ico || cfg.groupIco} ${g.label}` : `${cfg.ico} Tout`;
  $("#shown").textContent = list.length;
  $("#shownNoun").textContent = list.length > 1 ? cfg.nounPlural : cfg.noun;
  $("#q").placeholder = cfg.search;
  if($("#q").value !== state.q) $("#q").value = state.q;
  $("#footHint").textContent = cfg.footHint;
  $("#resetStatuses").textContent = `↺ Réinitialiser les statuts ${cfg.nounPlural}`;

  /* sous-titre : counts de la liste filtrée */
  const c = {};
  Object.keys(cfg.statuses).forEach(k => c[k] = 0);
  list.forEach(it => { const s = statusOf(it); if(c[s] != null) c[s]++; });
  const parts = Object.entries(cfg.statuses).map(([k, s]) => {
    const label = c[k] > 1 ? s.mini.toLowerCase() : s.miniOne.toLowerCase();
    return `${s.ico} <b>${c[k]}</b> ${esc(label)}`;
  });
  if(state.k !== "all" && cfg.kinds) parts.unshift(`🎞️ <b>${esc(list.length > 1 ? cfg.kinds[state.k].plural : cfg.kinds[state.k].label)}</b>`);
  if(state.q) parts.unshift(`Recherche « ${esc(state.q)} »`);
  $("#pageSub").innerHTML = parts.join(" · ");

  /* légende */
  const legend = Object.entries(cfg.statuses).map(([, s]) => `<span>${s.ico} ${esc(s.label)}</span>`);
  Object.entries(cfg.groups).forEach(([k, grp]) => {
    if(DATA[state.u].some(it => it[cfg.groupKey] === k)) legend.push(`<span>${grp.ico || ""} ${esc(grp.nav || grp.label)}</span>`);
  });
  $("#legend").innerHTML = legend.join("");
}

function renderAll(animate = true){
  renderStats();
  renderNav();
  render(animate);
  saveOverrides();
}

function switchUniv(key){
  if(!UNIV[key] || key === state.u) return;
  commit({ u:key, g:"all", k:"all", s:"all", q:"" }, { animate:true });
}

/* ---------- interactions ---------- */
$("#q").addEventListener("input", e => {
  commit({ q:e.target.value.trim() }, { push:false, animate:false });
});

document.addEventListener("keydown", e => {
  if(e.key === "/" && document.activeElement !== $("#q")){ e.preventDefault(); $("#q").focus(); }
  if(e.key === "Escape" && document.activeElement === $("#q")){
    $("#q").value = ""; commit({ q:"" }, { push:false, animate:false }); $("#q").blur();
  }
});

$("#resetStatuses").addEventListener("click", () => {
  overrides[state.u] = {};
  saveOverrides();
  renderStats(); renderNav(); render(false);
});

window.addEventListener("popstate", () => {
  if(applyHash()) renderAll(false);
});

/* ---------- démarrage ---------- */
applyHash();
renderAll(true);
