"use strict";
/* La ville branchée sur le cœur de l'appli : écrans, compte exemple, tableau de bord, relevé, réglages de jeu. */
const CLR = "portefeuille-ville-reg";
const Reg = (window.Reg = Object.assign({ pion: "pion", son: true, qualite: "auto", simple: false, ia: "demander", claude: true }, (() => { try { return JSON.parse(localStorage.getItem(CLR)) } catch (e) { return null } })()));
const gardeReg = () => { try { localStorage.setItem(CLR, JSON.stringify(Reg)) } catch (e) {} };
const simple = () => Reg.simple || document.body.classList.contains("plat");
const V3D = (f, ...a) => (!simple() && window.Ville && Ville.ok && Ville[f] ? Ville[f](...a) : undefined);
const FERMX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', FAUX = "releve-exemple.csv";
window.VeutNuit = () => estSombre();

/* ---------- couleurs : un quartier, une couleur ---------- */
const CQV = Object.create(null), icDe = (n) => (ICAT.find((r) => r[0].test(M.plat(n || ""))) || [0, ""])[1];
const TEINTE = { cart: "#2fce7d", fork: "#ff5a6e", bus: "#4abfff", car: "#4abfff", fuel: "#4abfff", tick: "#ffc61a", palm: "#ffc61a", shirt: "#ff6fb5", bag: "#ff6fb5", box: "#ff6fb5", gift: "#ff6fb5", cross: "#ff9a3c", scis: "#c79bff", paw: "#d79a68", kid: "#54d6c8", gym: "#a4e04a", home: "#93a0ff", tool: "#b8c2e4", cash: "#8fdc9f" };
const RESTE = ["#c79bff", "#54d6c8", "#d79a68", "#a4e04a", "#93a0ff", "#ff9a3c", "#ffc61a", "#4abfff", "#ff6fb5", "#2fce7d", "#ff5a6e", "#b8c2e4"];
const BATI = { cart: "courses", fork: "restos", bus: "transport", car: "voiture", fuel: "voiture", tick: "sorties", palm: "sorties", gym: "sorties", shirt: "shopping", bag: "shopping", box: "shopping", gift: "shopping", cross: "sante", scis: "sante", paw: "animaux", home: "maison", tool: "maison", kid: "maison", bolt: "maison" };
const CEP = ["#5f8bff", "#2fce7d", "#ffc61a", "#ff6fb5", "#ff9a3c", "#54d6c8"], CE = (e) => CEP[Math.max(0, E.env.indexOf(e)) % 6];
const HEX = {}, hex = (v) => { const k = v.replace(/var\(|\)/g, ""); return v[0] === "#" ? v : getComputedStyle(document.documentElement).getPropertyValue(k).trim() || "#aab4d6" };
const CC = (n, g) => CQV[n] || GC[g] || GC[CL], CCh = (n, g) => (n === CL ? "#c9d0ea" : hex(CC(n, g)));
let QU = [];
function quartiers() {
  const fx = new Set(E.fixes.map((f) => f.c)), D = E.cats.filter((c) => c.t === "D" && !fx.has(c.n));
  let L = D.filter((c) => c.b > 0).sort((a, b) => b.b - a.b).slice(0, 6);
  if (!L.length) { const S = stats(moisSel()).ops, t = (c) => -S.filter((o) => o.c === c.n && o.t === "D").reduce((a, o) => a + o.m, 0); L = D.map((c) => [c, t(c)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 6).map((x) => x[0]) }
  if (!L.length) L = ["Courses", "Restaurants", "Carburant", "Sorties & loisirs", "Vêtements", "Médecin / pharmacie"].map((n) => CATI[existe(n)]).filter(Boolean);
  if (!L.length) L = D.slice(0, 6);
  QU = L.sort((a, b) => E.cats.indexOf(a) - E.cats.indexOf(b)); for (const k in CQV) delete CQV[k];
  const pris = new Set(); QU.forEach((c) => { let t = TEINTE[icDe(c.n)]; if (!t || pris.has(t)) t = RESTE.find((x) => !pris.has(x)); pris.add(t); CQV[c.n] = t });
}
const deriver0 = deriver; deriver = function () { deriver0(); quartiers() };

/* ---------- compte exemple ---------- */
const demoJour = () => { const d = new Date(); if (d.getDate() < 12) { d.setDate(0); d.setDate(24) } return iso(d) };
demo = function () {
  E = neuf(); E.demo = E.pret = true; E.prof = { prenom: "Camille", nom: "", debut: 1, coul: 0, ryt: 15, th: 0, gr: 0 };
  let z = 11; const r = () => (z = (z * 16807) % 2147483647) / 2147483647, t = auj(), L = [], T0 = t.slice(0, 7);
  const F0 = [["Loyer", 620, 3, "Loyer / crédit immobilier"], ["Forfait mobile", 14.99, 5, "Internet / téléphone"], ["Électricité", 62, 10, "Électricité / gaz"], ["Assurance auto", 41.5, 12, "Assurance auto"], ["Netflix", 14.99, 18, "Abonnements"], ["Box internet", 29.99, 20, "Internet / téléphone"], ["Spotify", 12.14, 22, "Abonnements"], ["Basic-Fit", 24.99, 28, "Sport"], ["iCloud", 2.99, 30, "Abonnements"]];
  const A0 = [[1, "Station-service", 52.4, "Carburant"], [2, "Carrefour", 61.8, "Courses"], [4, "Boulangerie", 4.6, "Courses"], [5, "Pizzeria", 27.5, "Restaurants"], [6, "Cinéma", 21, "Sorties & loisirs"], [7, "Lidl", 43.35, "Courses"], [8, "Pull en laine", 45, "Vêtements"], [9, "Pharmacie", 11.4, "Médecin / pharmacie"], [10, "Marché", 19.5, "Courses"], [12, "Sushi", 24, "Restaurants"], [13, "Concert", 28, "Sorties & loisirs"], [14, "Carrefour", 52.6, "Courses"], [16, "Boulangerie", 5.3, "Courses"], [17, "Burger", 16.5, "Restaurants"], [18, "Station-service", 38.2, "Carburant"], [19, "Lidl", 36.2, "Courses"], [21, "Baskets", 39, "Vêtements"], [22, "Picard", 24.9, "Courses"], [23, "Café", 7.8, "Restaurants"], [24, "Marché", 31, "Courses"], [26, "Boulangerie", 6.2, "Courses"], [27, "Bowling", 18, "Sorties & loisirs"], [28, "Lidl", 28.4, "Courses"], [29, "Café", 5.2, "Restaurants"], [30, "Boulangerie", 4.8, "Courses"]];
  const V = [["Carrefour", 38, 74, "Courses", 3], ["Lidl", 24, 48, "Courses", 2], ["Boulangerie", 3, 9, "Courses", 5], ["Restaurant", 14, 38, "Restaurants", 3], ["Café", 4, 12, "Restaurants", 2], ["Station-service", 35, 58, "Carburant", 2], ["Pharmacie", 6, 32, "Médecin / pharmacie", 1], ["Zara", 25, 95, "Vêtements", 1], ["Cinéma", 9, 28, "Sorties & loisirs", 2]];
  const add = (l, v, m, j, c, ty) => { const d = jourDu(m, j); if (d <= t) L.push({ i: M.uid(), d, m: M.r2(v), l, c, a: "Compte courant", ty, man: 0 }) };
  for (let k = 7; k >= 0; k--) {
    const m = M.addM(T0, -k); add("Salaire", 1980 + Math.round(r() * 40), m, 1, "Salaire", "vir"); if (r() > 0.45) add("Vente en ligne", 15 + r() * 40, m, 14, "Remboursements & ventes", "vir");
    F0.forEach((f) => add(f[0], -f[1], m, f[2], f[3], "prlv"));
    if (k) V.forEach((v) => { for (let i = 0; i < v[4]; i++) add(v[0], -(v[1] + r() * (v[2] - v[1])) * (k === 3 ? 1.25 : k === 5 ? 0.8 : 1), m, 1 + Math.floor(r() * 27), v[3], "carte") });
    else { A0.forEach(([j, l, v, c]) => add(l, -v, m, j, c, "carte")); add("Atelier Lila", -24.9, m, Math.max(1, +t.slice(8) - 2), CL, "carte"); add("Maison Oriel", -18.5, m, Math.max(1, +t.slice(8) - 5), CL, "carte") }
  }
  for (let k = 11; k >= 8; k--) {
    const m = M.addM(T0, -k), g = [0.85, 1.05, 1.9, 0.95][11 - k]; add("Salaire", 1980 + Math.round(r() * 40), m, 1, "Salaire", "vir");
    F0.forEach((f) => add(f[0], -f[1], m, f[2], f[3], "prlv")); V.forEach((v) => { for (let i = 0; i < v[4]; i++) add(v[0], -(v[1] + r() * (v[2] - v[1])) * g, m, 1 + Math.floor(r() * 27), v[3], "carte") });
  }
  E.ops = L; E.fixes = F0.map((f) => ({ s: M.cleFixe({ l: f[0], c: f[3] }), nom: f[0], montant: f[1], jour: f[2], c: f[3] })); deriver();
  const b = { Courses: 380, Restaurants: 130, Carburant: 120, "Médecin / pharmacie": 40, Vêtements: 130, "Sorties & loisirs": 110 };
  E.fixes.forEach((f) => (b[f.c] = (b[f.c] || 0) + f.montant)); for (const c in b) CATI[c].b = Math.round(b[c]);
  E.soldes = [{ a: "Compte courant", d: t, m: 684.2, x: 0 }, { a: "Livret A", d: t, m: 2350, x: 1 }, { a: "Compte joint", d: t, m: 412.35, x: 1 }];
  E.env = [{ i: "d1", n: "Voyage au Japon", cible: 2400, ech: M.addM(T0, 9), an: 0, c: "", mis: 1240, fait: "", cre: T0 }, { i: "d2", n: "Vélo", cible: 600, ech: "", an: 0, c: "", mis: 380, pm: 60, fait: "", cre: T0 }, { i: "d3", n: "Coup dur", cible: 1500, ech: "", an: 0, c: "", mis: 900, pm: 50, fait: "", cre: T0 }, { i: "d4", n: "Taxe foncière", cible: 780, ech: M.addM(T0, 10), an: 1, c: "Impôts", mis: 130, fait: "", cre: T0 }];
  $("ob").classList.remove("on"); ET = 9; SEL = null; MODE = "mois"; TAB = "accueil"; COURS = JSON.stringify(E); fermer(); rendre();
};

/* ---------- écrans ---------- */
// — bilan : un immeuble par mois choisi, avec la limite du budget
const limiteDe = (m) => E.cats.filter((c) => c.t === "D").reduce((a, c) => a + (+c.b || 0) + annuelsDe(c.n, [m]), 0);
const moisAff = () => { const L = moisSel(), n = MODE === "mois" ? 1 : DUR === "tout" ? L.length : Math.max(L.length, +DUR || 1); return Array.from({ length: n }, (_, i) => M.addM(L[L.length - 1], i - n + 1)) };
const motLimite = (L) => { const a = L.map((x) => Math.round(x.lim)), z = a[a.length - 1]; return `Limite ${eur(z)}${a.some((v) => v !== z) ? " en " + MAB[+L[L.length - 1].m.slice(5) - 1] : ""}` };
// où poser l'étiquette pour ne cacher aucun immeuble qui dépasse : premier emplacement libre, sinon -1
const placeLimite = (L, k) => { for (let i = 0; i + k <= L.length; i++) if (L.slice(i, i + k).every((x) => x.dep <= x.lim)) return i; return -1 };
window.placeLimite = placeLimite;
function immeubles(h) {
  const st = moisAff().map((m) => Object.assign({ m, lim: Math.round(limiteDe(m)), vide: !MLIST.includes(m) }, stats(m))), n = st.length, R = st.filter((x) => !x.vide), LIM = st[n - 1].lim > 0, mx = Math.max(1, ...st.map((x) => Math.max(x.dep, LIM ? x.lim : 0))), HT = 132, px = (v) => (v / mx) * HT, ov = R.filter((x) => LIM && x.dep > x.lim + 0.5).length, d = st[n - 1].lim - st[n - 1].dep;
  vueEvol.st = st;
  const mot = !LIM ? "" : n === 1 ? (d >= -0.5 ? `<b class="ok">${eur(Math.max(0, d))}</b> sous la limite` : `<b class="ko">${eur(-d)}</b> au-dessus de la limite`) : ov ? `<b class="ko">${ov} mois sur ${R.length}</b> ${ov > 1 ? "dépassent" : "dépasse"} la limite` : `<b class="ok">Aucun mois</b> ne dépasse la limite`;
  const k = Math.min(n, Math.ceil(n / 2)), ou = n === 1 ? -1 : placeLimite(st, k), haut = n === 1 ? px(st[0].lim) : ou < 0 ? px(st[0].lim) - 18 : px(Math.max(...st.slice(ou, ou + k).map((x) => x.lim)));
  const col = st.map((x, i) => { const nom = cap(moLab(x.m)), H = Math.max(4, px(x.dep)), o = LIM && x.dep > x.lim ? px(x.dep - x.lim) : 0, T = n === 1 ? "div" : "button";
    return `<${T} class="im${x.vide ? " vide" : o ? " trop" : ""}" ${n === 1 ? 'role="img"' : `data-a="choisir" data-x="${x.m}" ${x.vide ? "disabled" : ""}`} aria-label="${nom} : ${x.vide ? "aucune opération" : eur(x.dep) + " dépensés" + (LIM ? ", limite " + eur(x.lim) : "")}" style="--i:${i}"><span class="tr"><i style="height:${x.vide ? 4 : H.toFixed(1)}px">${o ? `<u style="height:${o.toFixed(1)}px"></u>` : ""}</i>${LIM ? `<s style="bottom:${px(x.lim).toFixed(1)}px"></s>` : ""}</span><b>${n > 6 ? MAB[+x.m.slice(5) - 1][0].toUpperCase() : cap(MAB[+x.m.slice(5) - 1])}</b>${n <= 6 ? `<small class="num">${x.vide ? "" : n > 3 && x.dep >= 10000 ? eur(x.dep).replace(/\s*€/, "") : eur(x.dep)}</small>` : ""}</${T}>` }).join("");
  return h.replace(/<div class="col"[\s\S]*?<\/div>\s*<p class="hint">[\s\S]*?<\/p>/, `<p class="verd">${mot}</p><div class="imms n${n}" role="group" aria-label="Dépenses par mois">${col}${LIM ? `<span class="lpan" style="bottom:${(haut + (n > 6 ? 27 : 47)).toFixed(1)}px;left:${ou > 0 ? ((ou / n) * 100).toFixed(2) + "%" : 0}">${motLimite(st)}</span>` : ""}</div><p class="hint">${n > 1 ? "Touche un mois pour le voir seul." : "Choisis plus de mois pour comparer."}</p>`);
}
A.demo = () => demo();
A.choisir = (m) => { if (!MLIST.includes(m)) return; MODE = "mois"; DUR = 1; SEL = m; rendre() };
// — factures : ce qui revient tous les mois
function vueFactures() {
  const { MS, NM, PER, ICI, LAST } = donnees(), F = etatFixes(MS), tot = F.reduce((a, f) => a + f.montant, 0), pas = F.reduce((a, f) => a + f.p, 0), av = F.filter((f) => f.e === "wait" || f.e === "miss").reduce((a, f) => a + f.montant, 0), men = E.fixes.reduce((a, f) => a + f.montant, 0), nb = F.filter((f) => f.e === "ok").length;
  const AB = E.fixes.map((f, ix) => ({ ...f, ix })).filter((f) => /ABONN|SPORT|INTERNET/.test(M.plat(f.c))).sort((a, b) => b.montant - a.montant), ta = AB.reduce((a, f) => a + f.montant, 0), nm = PER ? "sur la période" : "en " + MOIS[+LAST.slice(5) - 1];
  const tete = `<div class="titre"><h1>Factures</h1></div>`; if (!E.fixes.length) return tete + `<section class="hero evo fac"><div class="k">Ce qui revient tous les mois</div><p class="verd">Ajoute ton loyer, ton électricité ou tes abonnements : tu sauras toujours ce qu'il reste à payer.</p></section>` + vuePrel(MS, PER, NM).replace(/<div class="duo3">[\s\S]*?<\/div><\/div>/, "").replace(/<div class="empty">[\s\S]*?<\/div>/, "");
  return tete + `<section class="hero evo fac"><div class="hbar">${pp()}</div><div class="k">${PER || !av ? "Payé " + nm : ICI ? "Encore à payer " + nm : "Pas vu passer " + nm}</div><div class="big num">${eur(PER || !av ? pas : av)}</div><div class="jauge" role="img" aria-label="${eur(pas)} payés sur ${eur(tot)}"><i style="width:${lim2(tot ? (1 - av / tot) * 100 : 0, 0, 100)}%"></i></div><p class="verd">${PER ? (av ? `Il manque <b>${eur(av, av % 1 ? 2 : 0)}</b> sur ${eur(tot)}` : `<b class="ok">Tout est payé</b>`) : !av ? `<b class="ok">Tout est payé</b>, ${F.length} facture${F.length > 1 ? "s" : ""}` : `<b class="${nb === F.length ? "ok" : ""}">${nb} sur ${F.length}</b> payées, soit ${eur(pas)}`}</p></section>` +
    vuePrel(MS, PER, NM).replace(/<div class="duo3">[\s\S]*?<\/div><\/div>/, "") +
    `<div class="tt"><h2>Sur un an</h2></div><div class="duo3" style="margin-top:0"><div><span>Toutes tes factures</span><b class="num">${eur(men * 12)}</b></div><div><span>Dont abonnements</span><b class="num">${eur(ta * 12)}</b></div></div>` +
    (AB.length ? `<div class="bloc" style="margin-top:10px">${AB.map((f) => `<button class="fx" data-a="fixe" data-x="${f.ix}">${rond(f.nom, f.c, (CATI[f.c] || {}).g)}<span class="n"><b>${esc(f.nom)}</b><small>${eur(f.montant, 2)} par mois</small></span><span class="a num">${eur(f.montant * 12)}</span></button>`).join("")}</div>` : "");
}
const VUES = {
  accueil: () => "", factures: () => vueFactures(), budget: () => vueBudget().replace(/<button role="tab"[^>]*data-x="prel"[^>]*>[^<]*<\/button>/, "").replace('class="seg2"', 'class="seg2 deux"'), ops: () => {
    const n = aClasser().reduce((a, x) => a + x.ops.length, 0);
    return vueOps().replace('<div class="prz">', `<div class="paquets">${n ? `<button class="carte" data-a="classer"><span class="r" aria-hidden="true">?</span><div><b>${n > 1 ? n + " achats à classer" : "1 achat à classer"}</b><small>Tu réponds, l'appli retient</small></div>${chev()}</button>` : ""}<button class="carte" data-a="importer"><span class="r" style="--c:var(--g10)">${svg("imp", 22)}</span><div><b>Importer un relevé</b><small>Le fichier de ta banque</small></div>${chev()}</button></div><div class="prz">`).replace(/<button class="ib" data-a="importer".*?<\/button>/, "");
  },
  epargne: () => { const D = donnees(); return `<div class="titre"><h1>Épargne</h1></div>${carteEnv(D.CUR)}${carteSolde()}${cartesComptes(D.t)}` }, evol: () => { const h = '<div class="titre"><h1>Bilan</h1></div>' + immeubles(vueEvol().replace('<div class="titre"><h1>Bilan</h1></div>', "")); if (!simple()) return h; const t = document.createElement("template"); t.innerHTML = h; [...t.content.children].forEach((e) => e.matches(".titre,.hero,.trio,.more") || e.remove()); return t.innerHTML },
};
const LIEU = { accueil: "accueil", budget: "mois", ops: "achats", epargne: "epargne", evol: "bilan", factures: "factures" };
BSUB = "mois";
const rendre0 = rendre; rendre = function () { rendre0(); const bt = TAB !== "accueil" && document.querySelector("#app > .titre"); if (bt) { const x = bt.querySelector('[data-x="accueil"]'); x && x.remove(); bt.insertAdjacentHTML("afterbegin", `<button class="ret" data-a="onglet" data-x="accueil" aria-label="Retour à l'accueil" title="Retour à l'accueil"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5.5L4.5 12l6.5 6.5"/></svg></button>`) } if (simple() && TAB === "accueil" && E.pret) { $("app").innerHTML = fine(vueSimple()); anime($("sGros"), $("sGros").dataset.v * 1, eur, "sgros") } $("exe").hidden = !E.demo; $("moi").src = `img/${Reg.pion}.png`; hud(); V3D("maj", true); if (rendre.p !== TAB) { rendre.p = TAB; V3D("page", LIEU[TAB]); $("app").scrollTop = 0 } };
const habiller0 = habiller; habiller = function () { habiller0(); document.body.classList.toggle("nuit", estSombre()); V3D("ciel") };
A.onglet = (x) => { fermePeriode(); if (x === "accueil" && TAB === x) V3D("page", "accueil"); if (TAB === x) return $("app").scrollTo({ top: 0, behavior: DOUX.matches ? "auto" : "smooth" }); if (x !== "accueil" || TAB !== "budget") Son.glisse(); TAB = x; rendre() };
A.monMois = () => { BSUB = "mois"; TAB = "budget"; rendre() };
const vPrel = A.voirPrel; A.voirPrel = () => A.onglet("factures"); const bsub0 = A.bsub; A.bsub = (x) => (x === "prel" ? A.voirPrel() : bsub0(x)); A.depassees = () => { CATMODE = "over"; BSUB = "cat"; TAB = "budget"; rendre() };

/* ---------- tableau de bord ---------- */
function hud() {
  if (!E.pret) return ($("hud").innerHTML = "");
  const D = donnees(), { AB, reste, btot, S, PER, NM, ICI, t, FIN } = D, k = AB ? Math.max(0, Math.min(1, reste / btot)) : 0, jr = ICI ? M.jours(t, FIN) + 1 : 0, val = AB ? Math.abs(reste) : reste, tx = AB ? eur(val) : sg(val);
  const n = aClasser().reduce((a, x) => a + x.ops.length, 0), av = ICI ? etatFixes([D.CUR]).filter((f) => f.e === "wait")[0] : null, SO = ICI ? calculSolde() : { n: 0 }, al = ICI ? alertes(D.CUR).length + listeDoutes().length : 0;
  let av2 = ""; if (ICI && AB && reste > 0 && TAB === "accueil") { const c = courbe(D).ec; if (Math.abs(c) >= 1) av2 = c < 0 ? `, ${eur(-c)} de retard` : `, ${eur(c)} d'avance` }
  $("hud").innerHTML = fine(`<div class="hp">${pp()}</div><p class="reste">${AB ? (reste < 0 ? "Tu as dépassé de" : "Il te reste") : PER ? "Solde de la période" : "Solde du mois"}</p><p class="gros${tx.length > 8 ? " tres" : tx.length > 6 ? " long" : ""}"><span id="gros"></span></p>${AB ? `<div class="jauge" role="img" aria-label="${Math.round(k * 100)} % du budget"><i style="width:${k * 100}%"></i></div>` : ""}<p class="pjo">${!AB ? `${eur(S.dep)} dépensés` : reste < 0 ? `${eur(S.dep)} dépensés sur ${eur(btot)}` : jr ? `<b>${eur(Math.floor(reste / jr))}</b> par jour${av2}` : `${eur(S.dep)} dépensés sur ${eur(btot)}`}</p><div class="pucs">${!AB ? `<button class="puce fort" data-a="budgetPas">Fixer mon budget</button>` : `<button class="puce fort" data-a="monMois">Mon budget</button>`}<button class="puce" data-a="jours">Jour par jour</button>${n ? `<button class="puce" data-a="classer"><b>${n}</b> à classer</button>` : ""}${al ? `<button class="puce" data-a="monMois"><b>${al}</b> à regarder</button>` : ""}${SO.n ? `<button class="puce" data-a="solde"><b>${eur(SO.dis)}</b> ${SO.dis < 0 ? "manqueront" : "disponibles"}</button>` : ""}${av ? `<button class="puce" data-a="fixe" data-x="${av.ix}"><b>Le ${+av.d.slice(8)}</b> ${esc(av.nom)}, ${eur(av.montant, av.montant % 1 ? 2 : 0)}</button>` : ""}</div><button class="paquet" data-a="surprise"><u></u><u></u><u><i>?</i><span>Surprise</span></u></button>`);
  anime($("gros"), val, (v) => (AB ? eur(v) : sg(v)), "gros");
}
window.hudMonte = () => { if (DOUX.matches) return; anime.gros = 0; hud(); [...$("hud").children].forEach((e, i) => e.animate([{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: i * 50, easing: "cubic-bezier(.23,1,.32,1)", fill: "backwards" })) };

/* ---------- ce que la ville doit montrer ---------- */
window.Monde = () => {
  const m = moisSel().slice(-1)[0], [DEB, FIN] = M.bornes(m, E.prof.debut), t = auj(), CUR = M.moisDe(t, E.prof.debut), ici = m === CUR, nb = M.jours(DEB, FIN) + 1, ix = (d) => lim2(M.jours(DEB, d) + 1, 1, nb), S = stats([m]);
  const jours = Array.from({ length: nb }, (_, i) => { const d = new Date(DEB + "T12:00"); d.setDate(d.getDate() + i); return d.getDate() }), dep = S.ops.filter((o) => o.t === "D" && o.m < 0);
  const fin7 = ici ? t : FIN, port = Array.from({ length: 7 }, (_, i) => { const d = new Date(fin7 + "T12:00"); d.setDate(d.getDate() - 6 + i); const s = iso(d), L = OPS.filter((o) => o.d === s && o.t === "D" && o.m < 0).sort((a, b) => a.m - b.m), v = -L.reduce((a, o) => a + o.m, 0); return { nom: s === t ? "Auj." : cap(JOURS[d.getDay()].slice(0, 3)) + " " + d.getDate(), ici: s === t, t: v ? eur(v) : "", ops: L.map((o) => ({ i: o.i, m: -o.m, c: CCh(o.c, o.g), q: o.c === CL })) } });
  const n = aClasser().reduce((a, x) => a + x.ops.length, 0), mis = E.env.reduce((a, e) => a + e.mis, 0), p = stats([m]);
  return { mo: +m.slice(5) - 1, ambiance: (AMB[E.prof.coul] || AMB[0])[1], qualite: Reg.qualite, pion: Reg.pion, nb, ici, j: ici ? ix(t) : nb, jours, revenu: S.sal ? eur(Math.round(S.sal)) : "",
    quartiers: QU.map((c) => { const sp = -dep.concat(S.ops.filter((o) => o.t === "D" && o.m >= 0)).reduce((a, o) => a + (o.c === c.n ? o.m : 0), 0), mx = (+c.b || 0) + annuelsDe(c.n, [m]); return { id: c.n, nom: c.n.split(/ \/ | & /)[0], c: CQV[c.n], type: BATI[icDe(c.n)] || "autre", max: mx, reste: mx - sp, txt: mx ? eur(mx - sp) : eur(sp) } }),
    achats: dep.filter((o) => !o.n).sort((a, b) => (a.d < b.d ? -1 : 1)).map((o) => ({ j: ix(o.d), m: -o.m, c: CCh(o.c, o.g) })), fixes: etatFixes([m]).map((x) => ({ j: ix(x.d), trace: I[icDe(x.c)] || I.fix })), port, aClasser: n,
    projets: E.env.slice(0, 6).map((e) => ({ id: e.i, nom: e.n, c: CE(e), k: e.cible ? Math.max(0, Math.min(1, e.mis / e.cible)) : 0 })), mois: moisAff().map((x) => ({ m: x, nom: cap(MAB[+x.slice(5) - 1]), dep: stats([x]).dep, lim: Math.round(limiteDe(x)), vide: !MLIST.includes(x) })), factures: (() => { const L = etatFixes([m]).map((f) => ({ ix: f.ix, nom: f.nom, j: +f.d.slice(8), m: f.montant, e: f.e === "part" ? "ok" : f.e, c: CCh(f.c, (CATI[f.c] || {}).g), ic: svg(icDe(f.c), 18), court: eur(f.montant), t: eur(f.montant, f.montant % 1 ? 2 : 0) })); if (L.length < 15) return L; const G = L.filter((f) => f.e !== "ok").concat(L.filter((f) => f.e === "ok").sort((a, b) => b.m - a.m)), R = G.slice(13), m2 = R.reduce((a, f) => a + f.m, 0); return G.slice(0, 13).sort((a, b) => a.j - b.j).concat({ ix: -1, nom: "Les autres", j: "+" + R.length, m: m2, e: R.some((f) => f.e !== "ok") ? "wait" : "ok", c: "#b7a2ff", ic: svg("plus", 18), court: eur(m2), t: eur(m2) }) })(), get motLimite() { return motLimite(this.mois) },
    panneaux: { achats: { nom: "Achats", x: "ops", t: n ? n + " à classer" : pl(dep.length, "achat") }, epargne: { nom: "Épargne", x: "epargne", t: mis ? eur(mis) : "Créer un projet" }, factures: { nom: "Factures", x: "factures", t: (() => { if (!E.fixes.length) return "À remplir"; const L = etatFixes([m]).filter((f) => f.e === "wait" || f.e === "miss"); return L.length ? eur(L.reduce((a, f) => a + f.montant, 0)) + (ici ? " à payer" : " pas vus") : "Tout est payé" })() }, bilan: { nom: "Bilan", x: "evol", t: p.ent ? sg(p.sol) : eur(p.dep) } } };
};
const lim2 = (v, a, b) => Math.max(a, Math.min(b, v));
window.Touche = (t, id) => { Son.clic(); if (t === "cat") A.quartier(id); else if (t === "projet") A.env(id); else if (t === "mois") A.choisir(id); else if (t === "achat") { const o = E.ops.find((x) => x.i === id); o && o.c === CL ? A.classer() : A.op(id) } else if (t === "facture") { if (id >= 0) A.fixe(id) } else if (t === "page") A.onglet(id); else if (t === "jour") A.jourVille(id) };
/* ce qu'il restait au soir de chaque jour : même calcul que l'accueil, budget du mois moins tout ce qui était dépensé */
const plusJ = (d, k) => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() + k); return iso(x) };
function resteJours(m, cat) {
  const [DEB, FIN] = M.bornes(m, E.prof.debut), t = auj(), n = M.jours(DEB, FIN) + 1, S = stats([m]), dep = new Array(n).fill(0), ent = new Array(n).fill(0);
  const B = E.cats.filter((c) => c.t === "D" && (!cat || c.n === cat)), avB = E.cats.some((c) => c.t === "D" && c.b > 0), b = B.reduce((a, c) => a + (+c.b || 0) + (avB ? annuelsDe(c.n, [m]) : 0), 0), AB = b > 0;
  S.ops.forEach((o) => { if ((o.t !== "D" && o.t !== "E") || (cat && o.c !== cat)) return; const k = lim2(M.jours(DEB, o.d), 0, n - 1); if (o.t === "D") dep[k] -= o.m; else ent[k] += o.m });
  const ti = t < DEB ? -1 : t > FIN ? n - 1 : M.jours(DEB, t); let c = AB ? b : 0;
  const J = Array.from({ length: n }, (_, k) => ({ d: plusJ(DEB, k), dep: dep[k], v: (c += (AB ? 0 : ent[k]) - dep[k]), futur: k > ti }));
  if (ti >= 0 && ti < n - 1) J[ti].v = c; // aujourd'hui : exactement le chiffre de l'accueil
  return { J, AB, b, DEB, FIN, n };
}
A.jourVille = (i) => A.jours(plusJ(M.bornes(moisSel().slice(-1)[0], E.prof.debut)[0], +i - 1));
A.jours = (d) => {
  const t = auj(), sel = moisSel().slice(-1)[0]; if (!d) { const [a, b] = M.bornes(sel, E.prof.debut); d = t < a ? a : t > b ? b : t }
  const m = M.moisDe(d, E.prof.debut), { J, AB, b, DEB, FIN, n } = resteJours(m), k = M.jours(DEB, d), x = J[k], dt = new Date(d + "T12:00"), ici = d === t, L = OPS.filter((o) => o.d === d && o.t !== "H"), fx = etatFixes([m]).filter((f) => f.d === d && f.e !== "ok"), rj = n - k, av = plusJ(d, -1), ap = plusJ(d, 1), premier = MLIST.length ? M.bornes(MLIST[0], E.prof.debut)[0] : DEB;
  const mot = x.futur ? "Pas encore arrivé" : AB ? (x.v < -0.5 ? (ici ? "Tu as dépassé de" : "Tu avais dépassé de") : ici ? "Il te reste" : "Il te restait, le soir") : ici ? "Solde du mois" : "Solde du mois, ce soir-là";
  const fin = `${+FIN.slice(8)} ${MAB[+FIN.slice(5, 7) - 1]}`, sous = x.futur ? (fx.length ? "" : "Rien de prévu ce jour-là") : AB && x.v > 0 && rj > 1 ? `soit ${eur(Math.floor(x.v / (ici ? rj : rj - 1)))} par jour jusqu'au ${fin}` : AB ? `sur ${eur(b)} de budget` : "entrées moins dépenses";
  const vide = (new Date(DEB + "T12:00").getDay() + 6) % 7, foc = document.activeElement && document.activeElement.closest && document.activeElement.closest("#mod [data-a=jours]") ? document.activeElement.className : "";
  feuille(`<h3>Jour par jour</h3><div class="jtop"><button class="jfl av" data-a="jours" data-x="${av}" aria-label="Jour précédent" ${av < premier ? "disabled" : ""}>${chev()}</button><div aria-live="polite"><b>${ici ? "Aujourd'hui," : cap(JOURS[dt.getDay()])} ${dt.getDate()} ${MOIS[dt.getMonth()]}</b><span>${mot}</span>${x.futur ? "" : `<strong class="num ${x.v < -0.5 ? "ko" : ""}">${AB ? eur(Math.abs(x.v)) : sg(x.v)}</strong>`}<small>${sous}</small></div><button class="jfl ap" data-a="jours" data-x="${ap}" aria-label="Jour suivant" ${ap > (t > FIN ? t : FIN) ? "disabled" : ""}>${chev()}</button></div>
  <div class="jgr" role="group" aria-label="Ce qu'il restait chaque jour, en euros">${["L", "M", "M", "J", "V", "S", "D"].map((l) => `<i aria-hidden="true">${l}</i>`).join("")}${J.map((j, q) => `<button class="jca${j.d === d ? " on" : ""}${j.d === t ? " auj" : ""}${j.futur ? " fut" : j.v < -0.5 ? " neg" : ""}" ${q ? "" : `style="grid-column:${vide + 1}"`} data-a="jours" data-x="${j.d}" aria-pressed="${j.d === d}" aria-label="${+j.d.slice(8)} ${MOIS[+j.d.slice(5, 7) - 1]}${j.futur ? ", à venir" : ", " + eur(j.v)}"><b>${+j.d.slice(8)}</b><span>${j.futur ? "" : Math.round(j.v).toLocaleString("fr-FR")}</span></button>`).join("")}</div><p class="sub jlg">Dans chaque case : ${AB ? "ce qu'il restait le soir" : "le solde du mois, le soir"}, en euros.</p>
  ${x.futur && !fx.length ? "" : `<h4 class="jh4">${x.futur ? "Prévu ce jour-là" : x.dep > 0 ? eur(x.dep, 2) + " dépensés ce jour-là" : "Rien dépensé ce jour-là"}</h4>`}${L.map((o) => ligneOp(o)).join("")}${fx.map((f) => `<button class="fx" data-a="fixe" data-x="${f.ix}">${rond(f.nom, f.c, (CATI[f.c] || {}).g)}<span class="n"><b>${esc(f.nom)}</b><small>prélèvement prévu</small></span><span class="a num">${eur(f.montant, 2)}</span></button>`).join("")}${d <= t ? `<button class="btn primary full" data-a="ajoutJour" data-x="${d}">Ajouter un achat ce jour-là</button>` : ""}<button class="btn ghost full" data-a="fermer">Fermer</button>`);
  if (foc) { const e = $("mod").querySelector(/jfl av/.test(foc) ? ".jfl.av" : /jfl ap/.test(foc) ? ".jfl.ap" : ".jca.on"); e && e.focus({ preventScroll: true }) }
};
A.ajoutJour = (d) => { formOp(null); $("fD").value = d };
A.quartier = (n) => {
  const c = CATI[n]; if (!c) return; const m = moisSel(), L = OPS.filter((o) => o.c === n && m.includes(o.mo)).sort((a, b) => b.d.localeCompare(a.d)), sp = -L.reduce((a, o) => a + o.m, 0), mx = c.b * m.length + annuelsDe(n, m), r = mx - sp, a = moyennes()[n];
  F = { c }; feuille(`<div class="bande" style="--c:${CCh(n, c.g)}">${icCat(n)}<h3>${esc(n)}</h3></div><div class="titreP" style="--c:${CCh(n, c.g)}"><span>${mx ? (r < -0.5 ? "Dépassé de" : "Il te reste") : "Dépensé"}</span><div class="bg num ${mx && r < -0.5 ? "ko" : ""}">${mx ? eur(Math.abs(r)) : eur(sp)}</div>${mx ? `<span class="bar" aria-hidden="true"><i style="width:${lim2((r / mx) * 100, 0, 100)}%"></i></span>` : ""}<dl>${mx ? `<div><dt>Budget</dt><dd class="num">${eur(mx)}</dd></div><div><dt>Dépensé</dt><dd class="num">${eur(sp)}</dd></div>` : ""}${a > 0.5 ? `<div><dt>D'habitude, par mois</dt><dd class="num">${eur(a)}</dd></div>` : ""}</dl></div><div class="row2"><button class="btn primary full" data-a="achatEn" data-x="${esc(n)}">Ajouter un achat</button><button class="btn full" data-a="cat" data-x="${esc(n)}">Régler le budget</button></div><div style="height:12px"></div>${L.slice(0, 8).map((o) => ligneOp(o)).join("") || '<div class="empty">Aucun achat ce mois-ci</div>'}${L.length > 8 ? `<button class="more" data-a="voirCat">Tout voir (${L.length})</button>` : ""}<button class="btn ghost full" data-a="fermer">Fermer</button>`);
};
A.achatEn = (n) => { formOp(null); F.c = n; F.main = 1; $("grl").innerHTML = choix() };

/* ---------- payer avec des billets ---------- */
const BIL = [[5, "#a9b8c9"], [10, "#f0857d"], [20, "#6fa8f5"], [50, "#f7a94a"], [100, "#6fcf7d"], [200, "#f2cf4a"]], billet = (v, c, x = "") => `<button type="button" class="billet" style="--b:${c}" ${x} aria-label="Ajouter ${v} euros"><i>${v}</i><b>${v}</b><i>${v}</i></button>`;
const formOp0 = formOp; formOp = function (o) { formOp0(o); if ((!o || o.man) && $("fM")) $("fM").closest(".f").insertAdjacentHTML("afterend", `<div class="caisse">${BIL.map(([v, c]) => billet(v, c, `data-a="billet" data-x="${v}"`)).join("")}</div>`) };
A.billet = (v) => { const e = $("fM"), t = M.r2((M.montant(e.value) || 0) + +v); e.value = String(t).replace(".", ","); Son.billet(); if (!DOUX.matches) e.animate([{ transform: "scale(1.06)" }, { transform: "none" }], { duration: 180, easing: "ease-out" }) };
function vole(m) { if (DOUX.matches) return; let r = m; const L = []; for (const [v, c] of BIL.slice().reverse()) while (r >= v && L.length < 5) { L.push([v, c]); r -= v } if (!L.length) L.push(BIL[0]); L.forEach(([v, c], i) => { const d = document.createElement("div"); d.innerHTML = billet(v, c); $("vol").append(d); const x = innerWidth / 2 - 46, y = innerHeight * 0.62, q = QU.length ? innerWidth * (innerWidth < 900 ? 0.5 : 0.6) - 46 : x; d.animate([{ transform: `translate(${x}px,${y}px) rotate(0) scale(1)`, opacity: 1 }, { transform: `translate(${(x + q) / 2 + (i - 2) * 30}px,${y - 210}px) rotate(${i * 40 - 60}deg) scale(1.1)`, opacity: 1, offset: 0.5 }, { transform: `translate(${q}px,${innerHeight * 0.45}px) rotate(${i * 80 - 160}deg) scale(.2)`, opacity: 0 }], { duration: 760, delay: i * 70, easing: "cubic-bezier(.3,.1,.3,1)", fill: "both" }).onfinish = () => d.remove() }) }
const opOk0 = A.opOk; A.opOk = () => { const n = E.ops.length, neufO = !F.o; opOk0(); if (neufO && E.ops.length > n) fetePaye(E.ops[E.ops.length - 1]) };
function fetePaye(o) { if (o.m >= 0) { Son.gagne(); return V3D("fete") } Son.caisse(); vole(-o.m); const m = moisSel().slice(-1)[0]; if (o.mo === m) V3D("paye", o.c, lim2(M.jours(M.bornes(m, E.prof.debut)[0], o.d) + 1, 1, 31)) }
["envMisOk", "envOk", "envPaye"].forEach((k) => { const f = A[k]; A[k] = () => { const a = OUV; f(); if (a && !OUV) Son.gagne() } });

/* ---------- importer un relevé ---------- */
const importer0 = importer; importer = function (fin) { importer0(fin); const d = $("mod").querySelector(".drop"); if (d && !$("fauxB") && OUV) d.insertAdjacentHTML("afterend", '<button class="btn full" id="fauxB" data-a="faux" style="margin:-4px 0 14px">Essayer avec un faux relevé</button>') };
A.faux = async () => {
  if (!E.demo && !confirmeFaux.ok) return confirmeFaux(); confirmeFaux.ok = 0;
  const t = auj(), J = (k) => { const d = new Date(t + "T12:00"); d.setDate(d.getDate() - k); return jma(iso(d)) }, u = Date.now() % 90;
  const L = [[0, "CARTE CARREFOUR CITY", -(18.4 + u / 100)], [0, "CARTE BOULANGERIE PAUL", -6.8], [1, "CARTE UBER EATS", -21.9], [1, "CARTE SNCF CONNECT", -(29 + u / 100)], [2, "CARTE FNAC", -34.99], [2, "CARTE PHARMACIE CENTRALE", -8.6], [3, "CARTE LIDL", -(27.15 + u / 100)], [3, "CARTE MCDONALDS", -11.4], [4, "VIR RECU LEA MARTIN REMBOURSEMENT", 32], [4, "CARTE DECATHLON", -24.99], [5, "CARTE LE COMPTOIR DU COIN", -14.5], [6, "CARTE PATHE CINEMA", -13.5]];
  const csv = "Date;Libellé;Montant\n" + L.map(([k, l, m]) => `${J(k)};${l};${m.toFixed(2).replace(".", ",")}`).join("\n");
  await lireFichiers([new File([csv], FAUX, { type: "text/csv" })]); IMP.forEach((x) => (x.compte = "Compte courant")); if ($("ic0")) $("ic0").value = "Compte courant";
};
function confirmeFaux() { feuille(`<h3>Ajouter de fausses opérations ?</h3><p class="sub">Tu es sur tes vrais chiffres. Le faux relevé ajoute 12 opérations inventées à tes comptes. Tu pourras annuler juste après.</p><button class="btn full" data-a="fauxOui">Les ajouter quand même</button><button class="btn primary full" data-a="fermer">Non, garder mes comptes propres</button>`) }
A.fauxOui = () => { confirmeFaux.ok = 1; A.faux() };
const impOk0 = A.impOk; A.impOk = () => {
  if (ET === 3 || simple() || !(window.Ville && Ville.ok) || DOUX.matches) return impOk0();
  const f0 = feuille; let suite = null; if (OUV) { FERM = null; fermer() } TAB = "ops"; feuille = (h, f) => { suite = [h, f] }; try { impOk0() } finally { feuille = f0 }
  toast("Ton relevé arrive au port"); Promise.race([V3D("livraison"), new Promise((o) => setTimeout(o, 8500))]).then(() => suite && !OUV && feuille(...suite));
};

/* ---------- surprise : une carte tirée au hasard, calculée sur tes chiffres ---------- */
let TIR = 0;
function pioche() {
  const D = donnees(), L = [], Q = D.cats.filter((c) => c.b > 0 && !E.fixes.some((f) => f.c === c.n)), j = D.ICI ? M.jours(D.t, D.FIN) + 1 : 0, A1 = D.S.ops.filter((o) => o.t === "D" && !o.n && o.m < 0);
  const p = Q.slice().sort((a, b) => (a.b - a.sp) / a.b - (b.b - b.sp) / b.b)[0]; if (p) { const r = p.b - p.sp; L.push(r < 0 ? ["Retourne au départ", `Tu as dépassé ${p.n} de ${eur(-r)}.`] : ["Attention à la prochaine case", `Il ne te reste que ${eur(r)} pour ${p.n}${j ? `, et le mois finit dans ${pl(j, "jour")}` : ""}.`]) }
  if (A1.length) { const g = A1.reduce((a, b) => (b.m < a.m ? b : a)), t = -A1.reduce((a, o) => a + o.m, 0); L.push(["Le plus gros coup du mois", `${g.l} : ${eur(-g.m)}, soit ${Math.round((-g.m / t) * 100)} % de tes achats.`]) }
  if (D.ICI) { const v = new Set(A1.map((o) => o.d)).size, k = M.jours(D.DEB, D.t) + 1 - v; if (k > 0) L.push(["Bien joué", `${pl(k, "jour")} sans rien acheter depuis le début du mois.`]); const f = etatFixes([D.CUR]).filter((f) => f.e === "wait")[0]; if (f) L.push(["Prochaine case à payer", `${f.nom}, ${eur(f.montant, 2)}, le ${+f.d.slice(8)}. C'est déjà compté dans ton budget.`]); const S = calculSolde(); if (S.est != null) L.push(["La boule de cristal", `En dépensant comme d'habitude, il te restera environ ${eur(Math.round(S.est / 10) * 10)} sur ton compte à la fin du mois.`]) }
  const a = E.fixes.filter((f) => f.c === existe("Abonnements")); if (a.length) L.push(["Taxe de luxe", `${pl(a.length, "abonnement")}, ${eur(a.reduce((s, f) => s + f.montant, 0) * 12)} par an.`]);
  const e = E.env.filter((e) => e.mis < e.cible).sort((x, y) => x.cible - x.mis - (y.cible - y.mis))[0]; if (e) L.push(["Bientôt propriétaire", `Plus que ${eur(e.cible - e.mis)} pour « ${e.n} ».`]);
  if (!L.length) L.push(["La partie commence", "Ajoute un premier achat et reviens piocher."]); return L[TIR++ % L.length];
}
A.surprise = () => { const [t, p] = pioche(); Son.carte(); feuille(`<div class="surprise"><h2>${esc(t)}</h2><p>${esc(p)}</p><button class="btn full" data-a="surprise">Piocher encore</button><button class="lnk" data-a="fermer">Ranger la carte</button></div>`); $("mod").classList.add("carteS"); if (!DOUX.matches) $("mod").firstElementChild.animate([{ transform: "perspective(1200px) rotateY(90deg) scale(.85)" }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.23,1,.32,1)" }) };
const BANDES = [[/supprimer|effacer|attention/i, /^$/, "#ff8f86"], [/import|bien ça|relevé|sauveg|restaur|export|fichier/i, /^$/, "#7fd3fb"], [/projet|côté|solde/i, /id="eN"|id="eC"/, "#58d98a"], [/opération|classe/i, /id="fM"|clOk/, "#ff9d52"], [/^/, /^/, "#ffd02e"]];
const feuille0 = feuille; feuille = function (h, f) { $("mod").classList.remove("carteS"); if (window.fermerIA) fermerIA(); if (!OUV) Son.carte(); h = h.replace(/^\s*(<p class="sub"[^>]*>(?:Étape )?\d+ sur \d+<\/p>)(<h3>[\s\S]*?<\/h3>)/, "$2$1"); feuille0(h, f); const t = (h.match(/<h3[^>]*>([^<]*)/) || [, ""])[1]; $("mod").style.setProperty("--bm", BANDES.find((b) => b[0].test(t) || b[1].test(h))[2]) };

/* ---------- la version simple : la même appli, à plat, sans la ville ---------- */
function vueSimple() {
  const D = donnees(), { AB, reste, btot, S, ICI, t, FIN } = D, k = AB ? lim2(reste / btot, 0, 1) : 0, jr = ICI ? M.jours(t, FIN) + 1 : 0, m = moisSel(), nm = m.length;
  const n = aClasser().reduce((a, x) => a + x.ops.length, 0), av = ICI ? etatFixes([D.CUR]).filter((f) => f.e === "wait").slice(0, 3) : [], val = AB ? Math.abs(reste) : S.dep;
  const L = QU.filter((c) => c.b > 0).map((c) => { const sp = -S.ops.filter((o) => o.c === c.n && o.t === "D").reduce((a, o) => a + o.m, 0), mx = c.b * nm + annuelsDe(c.n, m); return { c, r: mx - sp, mx } }), der = S.ops.slice().sort((a, b) => b.d.localeCompare(a.d)).slice(0, 4);
  return `<div class="hbar">${pp()}</div><div class="sgr"><div class="sco"><section class="scar sres"><h2>${AB ? (reste < 0 ? "Tu as dépassé de" : "Il te reste") : "Dépensé"}</h2><p class="sgros num${eur(val).length > 7 ? " long" : ""}" id="sGros" data-v="${val}">${eur(val)}</p>${AB ? `<div class="jauge" role="img" aria-label="${Math.round(k * 100)} % du budget"><i style="width:${k * 100}%"></i></div><p>${reste >= 0 && jr ? `<b>${eur(Math.floor(reste / jr))}</b> par jour jusqu'au ${+FIN.slice(8)} ${MOIS[+FIN.slice(5, 7) - 1]}` : `${eur(S.dep)} dépensés sur ${eur(btot)}`}</p><div class="row2"><button class="btn full" data-a="monMois">Mon budget</button><button class="btn full" data-a="jours">Jour par jour</button></div>` : `<button class="btn full" data-a="budgetPas">Fixer mon budget</button>`}</section>${n ? `<button class="scl" data-a="classer"><i aria-hidden="true">?</i><b>${n > 1 ? n + " achats à classer" : "1 achat à classer"}</b>${chev()}</button>` : ""}${av.length ? `<section class="scar"><h2>Bientôt prélevé</h2>${av.map((f) => `<button class="sli" data-a="fixe" data-x="${f.ix}"><span class="sj">${+f.d.slice(8)}<small>${MAB[+f.d.slice(5, 7) - 1]}</small></span><b>${esc(f.nom)}</b><strong class="num">${eur(f.montant, 2)}</strong></button>`).join("")}</section>` : ""}</div><div class="sco">${L.length ? `<section class="scar"><h2>Reste par budget</h2>${L.map(({ c, r, mx }) => `<button class="sli bud" data-a="quartier" data-x="${esc(c.n)}" style="--c:${CCh(c.n, c.g)}">${pastille(c.n, c.g)}<b>${esc(c.n)}</b><strong class="num ${r < -0.5 ? "ko" : ""}">${r < -0.5 ? "−" + eur(-r) : eur(r)}</strong><span class="bar" aria-hidden="true"><i style="width:${lim2((r / mx) * 100, 0, 100)}%"></i></span></button>`).join("")}</section>` : ""}<section class="scar"><h2>Derniers achats</h2>${der.map((o) => ligneOp(o)).join("") || '<div class="empty">Rien ce mois-ci</div>'}</section></div></div>`;
}
function poseVue() {
  const s = simple(), b = $("bVue"); document.body.classList.toggle("simple", s);
  b.innerHTML = s ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V10l6-4v15M10 21h10V12h-10M7 12v.01M7 16v.01M14 16v.01M17 16v.01"/></svg><span><i>Voir la </i>ville</span>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14M5 12h14M5 18h9"/></svg><span><i>Version </i>simple</span>';
  b.setAttribute("aria-label", s ? "Revenir à la ville en 3D" : "Passer à la version simple");
}
A.vue = () => {
  if (document.body.classList.contains("plat")) return toast("Cet appareil ne peut pas afficher la ville en 3D");
  if (window.fermerIA) fermerIA(); Reg.simple = !Reg.simple; gardeReg(); if (Reg.simple && window.Ville && Ville.pause) Ville.pause(true); poseVue(); if (TAB === "budget") TAB = "accueil"; rendre.p = null;
  if (Reg.simple) return rendre();
  if (!window.Ville) { $("load").classList.remove("off"); rendre(); return chargeVille() }
  rendre(); V3D("ciel", true); V3D("qualite", Reg.qualite); V3D("page", LIEU[TAB]); Ville.pause(false); hudMonte();
};

/* ---------- réglages de jeu ---------- */
const segR = (a, v, L) => `<div class="seg">${L.map(([x, l]) => `<button class="${x === v ? "on" : ""}" data-a="${a}" data-x="${x}" aria-pressed="${x === v}">${l}</button>`).join("")}</div>`;
A.jeu = () => feuille(`<h3>Jeu</h3><div class="f" style="margin:10px 0 6px"><label>Ton pion</label></div><div class="pions">${[["pion", "Pion"], ["chapeau", "Chapeau"], ["coupe", "Coupe"], ["fusee", "Fusée"]].map(([k, n]) => `<button data-a="pion" data-x="${k}" aria-pressed="${Reg.pion === k}"><img src="img/${k}.png" alt="">${n}</button>`).join("")}</div><div class="f" style="margin:16px 0 6px"><label>Sons</label></div>${segR("son", Reg.son ? "1" : "", [["1", "Avec"], ["", "Sans"]])}<div class="f" style="margin-bottom:6px"><label>Images</label></div>${segR("qualite", Reg.qualite, [["auto", "Automatique"], ["belle", "Belles"], ["legere", "Légères"]])}<p class="sub">En automatique, la ville baisse un peu sa netteté dès que ton appareil ralentit.</p><button class="btn full" data-a="rejouer">Revoir l'arrivée</button><button class="btn primary full" data-a="fermer">Terminé</button>`);
A.pion = (x) => { Reg.pion = x; gardeReg(); A.jeu(); $("moi").src = `img/${x}.png`; V3D("maj", false); Son.pas(1) };
A.son = (x) => { Reg.son = !!x; gardeReg(); A.jeu(); Son.reveil(); Son.clic() }; A.qualite = (x) => { Reg.qualite = x; gardeReg(); V3D("qualite", x); A.jeu() };
A.rejouer = () => { fermer(); TAB = "accueil"; rendre(); document.body.classList.add("film"); setTimeout(() => V3D("intro"), 260) };

/* ---------- fichiers : par l'aperçu quand il le permet, sinon par le navigateur ---------- */
let TEL = null; if (window.claude && claude.use) { try { claude.use("downloads").then((d) => (TEL = d), () => {}) } catch (e) {} }
async function sauveFichier(f) { if (TEL) { await TEL.save({ filename: f.name, data: f }); return } const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) }
const essaie = async (f, bien) => { try { await sauveFichier(f); bien() } catch (e) { toast("Le fichier n'a pas été enregistré") } };
telechargerExcel = () => essaie(fichierExcel(), () => toast("✓ Fichier Excel enregistré")); A.excel = () => { fermer(); telechargerExcel() }; A.sheetsT = telechargerExcel;
A.sauvT = () => essaie(new File([contenu()], nomSauv(), { type: "text/plain" }), sauvOk);

/* ---------- clavier et sons ---------- */
document.addEventListener("pointerdown", () => Son.reveil(), { passive: true });
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("button"); if (b && !["billet", "opOk", "onglet", "surprise"].includes(b.dataset.a)) Son.clic() }, true);
document.addEventListener("keydown", (e) => {
  if (OUV || $("ob").classList.contains("on") || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input,select,textarea,[role=slider],.pop,#ia")) return;
  if (e.key === "Escape" && TAB !== "accueil") return A.onglet("accueil"); const V = { accueil: { ArrowLeft: "ops", ArrowRight: "evol", ArrowUp: "epargne", ArrowDown: "factures" }, factures: { ArrowUp: "accueil" }, ops: { ArrowRight: "accueil" }, evol: { ArrowLeft: "accueil" }, epargne: { ArrowDown: "accueil" }, budget: {} }[TAB][e.key];
  if (V && !e.target.closest("#app")) { e.preventDefault(); A.onglet(V) }
});
A.voirCat = ((f) => () => { f() })(A.voirCat);

/* ---------- démarrage ---------- */
async function lancer() {
  $("bParler").innerHTML = svg("ia", 24);
  try { DB = await ouvrirDB(); const s = await dbGet("etat"); if (s && !(await dbGet("etat-avant-ville"))) await dbPut("etat-avant-ville", s).catch(() => {}); if (s) { const x = JSON.parse(s), p = x.pret; E = assainir(x); E.pret = p; COURS = JSON.stringify(E) } } catch (e) { if (!DB) setTimeout(() => toast("Navigation privée : rien ne sera gardé"), 600) }
  if (!E.pret && ob[E.prof.et]) { ET = E.prof.et; deriver(); ob[ET](); habiller() } else if (!E.pret) { E = neuf(); deriver(); accueil(); habiller() } else { ET = 9; rendre() }
  poseVue(); if (Reg.simple) { document.body.classList.remove("film"); return $("load").classList.add("off") }
  chargeVille();
}
function chargeVille() {
  const s = document.createElement("script"); s.type = "module"; s.src = "ville.js?v=" + VERSION; s.onerror = () => { window.Ville = { ok: false }; document.body.classList.add("plat"); Demarre() }; document.head.append(s);
}
window.Demarre = () => { 
  $("load").classList.add("off"); let vu = location.hash === "#net" || !E.pret; try { vu = vu || sessionStorage.getItem("arrivee"); sessionStorage.setItem("arrivee", "1") } catch (e) {}
  if (!Ville.ok) { document.body.classList.remove("film"); poseVue(); return E.pret && rendre() }
  V3D("page", LIEU[TAB]); if (vu || TAB !== "accueil") { document.body.classList.remove("film"); Ville.go(); return hudMonte() } Ville.go(); Ville.intro(); if (DOUX.matches) document.body.classList.remove("film");
};
