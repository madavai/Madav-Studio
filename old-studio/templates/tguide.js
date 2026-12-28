// What helps over the cards of a table's panel (PORTAL.tguide; step PV2 of the one table engine; the owner, 23 December 2026, chosen in a prompt, all of them: "It opens what you
// need", "Used lately", "Find a setting"; "The right panel section is too congested"). Three things stand between the panel's head and its cards, and none of them holds a word, an
// act or a rule of its own of what the cards offer:
//   It opens what fits    what kind of thing is chosen is the engine's one answer (PORTAL.cells `kind`); the card that fits it opens, the others shut, and a quiet line says why.
//                         The reader's own hand wins: a card opened or shut by hand, and the panel follows no more until the next kind of choice is made by the mouse (a finger) in
//                         the sheet. It follows at the end of a choice, never while a range is dragged; a card in work is never shut; nothing of it is kept: a reader's cards are
//   Used lately           the reader's last choices of look as chips (PORTAL.tcards `lately`): one press puts one on the cells in hand
//   Find a setting        the magnifier in the head: a word lists the rows and the options of the cards themselves (their sections' values: `label`, `opts`, `find`), in the reader's
//                         language and in English; a press opens the card, brings the row into view and lights it. A row that waits for another choice says which (`when.need`)
//
//   PORTAL.tguide(host) -> { el, key, take(pn, secs, ctx), chose(), hand(), paint(off), shut() }
//     el, key    what stands over the cards; the magnifier for the head
//     take       the panel as it was just built (PORTAL.panel.build), its sections and its ctx
//     chose()    the place tells that another choice was made;  hand()  the reader was led to a card (a menu's line): as by hand
//     paint(off) the panel is painted again; `off`: something else stands in it (a column's card)
//   host: id     its ids begin with it, as the cards' do (`<id>-number`);  sheet  the sheet's element;  cards  the element the panel stands in
//         sum    the tile that puts a total in one press;  formula()  whether the one cell in hand holds a formula;  kind(), lately()   the cards' own;  busy(kind)  whether a card is in work and must not be shut;  looks()  whether the sheet takes looks alone (step OE1);  paint()  the place paints its panel;  back()  the keys to the sheet
PORTAL.tguide = (function () {
  "use strict";
  // which card fits a kind of choice, and why it is open. An empty cell elsewhere has none: what stands open stays. A cell that holds a formula keeps the card Formula where that stands
  // open (it shows the cell's sentence); else it is a figure or words as any other
  var FITS = { figures: ["number", "Number is open because you chose figures."], days: ["number", "Number is open because you chose dates."], words: ["look", "Look is open because you chose words."],
    cols: ["lines", "Rows and columns is open because you chose a whole column."], rows: ["lines", "Rows and columns is open because you chose a whole row."], all: ["lines", "Rows and columns is open because you chose the whole sheet."],
    sum: ["formula", "Formula is open because this empty cell stands by figures: Sum is ready.", true], formula: ["formula", "Formula is open because this cell holds a formula."] }, LEAD = "Sum is ready: press Formula.";
  var REST = 450, LIT = 1800, WAITS = "There is nothing to set with it for what is chosen.";
  function h(tag, at, kids) { var n = document.createElement(tag), k; for (k in at || {}) { if (at[k] == null) continue; if (k === "text") n.textContent = at[k]; else if (k === "cls") n.className = at[k]; else n.setAttribute(k, at[k]); } (kids || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }
  function T(t) { var L = PORTAL.shell && PORTAL.shell.lang; return L && L.t ? L.t(t) : t; }
  function plain(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f\u2060]/g, "").replace(/\u2019/g, "'").toLowerCase(); }
  function both(l) { return plain(l.filter(Boolean).map(function (t) { return t + " " + T(t); }).join(" ")); }
  // a word without the mark that tells it from its twin ("Left\u2060", the side): taken off once it is translated, never before
  function name(t) { return String(t || "").replace(/\u2060/g, ""); }

  // ---- what the cards hold, read from their sections as they stand: a line a row and a line an option. Pure but for what a row answers of itself
  //   list(secs, ctx) -> [{ sec, card, row, k (an option's), t: [the row's name, the option's], why ("" it can be used now), open (what unfolds it first) }]
  function list(secs, ctx) {
    var say = function (t) { return typeof t === "function" ? t(ctx) : t; }, out = [], all = [].concat.apply([], secs.map(function (s) { return s.rows; })).filter(Boolean), seen = {};
    var worn = function (n) { var r = rowOf(n[0]), v = r && r.on ? n[1].filter(function (k) { return r.on(ctx, k); }) : []; if (v.length) return true; return n[1].indexOf(ctx.get(n[0])) >= 0; };
    function rowOf(k) { return all.filter(function (r) { return r.id === k || r.key === k; })[0] || all.filter(function (r) { return r.kind === "many" && r.opts.some(function (o) { return o[0] === k; }); })[0]; }
    function first(need) {      // "Choose first: Money, Short (Format)": the first of what it waits for that is not so
      var n = need.filter(function (n) { try { return !worn(n); } catch (e) { return true; } })[0], r = n && rowOf(n[0]); if (!r) return "";
      var w = r.opts.filter(function (o) { return n[1].indexOf(o[0]) >= 0 || o[0] === n[0]; }).slice(0, 4).map(function (o) { return name(T(say(o[3]) || say(o[1]))); }); return w.length ? T("Choose first:") + " " + w.join(", ") + " (" + T(r.label) + ")" : "";
    }
    secs.forEach(function (s) {
      if (s.when && !s.when(ctx)) return; s.rows.forEach(function (r) {
        if (!r || !r.label) return; var there = !r.when || !!r.when(ctx), wait = there ? "" : (r.when.need && first(r.when.need)) || (r.when.open ? "" : T(WAITS)), opts = r.opts || [], per = r.off && opts.length;
        var put = function (o, why) {
          var id = s.id + "|" + r.label + "|" + (o ? say(o[1]) : ""), e = { sec: s.id, card: s.title, row: r, k: o ? o[0] : null, w: o ? [say(o[1]), say(o[3])] : null, t: o ? [r.label, say(o[1])] : [r.label], why: wait || (why ? T(why) : ""), open: there || wait ? null : r.when.open }, was = seen[id];
          if (was != null) { if (out[was].why && !e.why) out[was] = e; return; } seen[id] = out.length; out.push(e);
        };
        var whys = per ? opts.map(function (o) { return wait ? "" : r.off(ctx, o[0]); }) : []; put(null, wait ? "" : per ? (whys.every(Boolean) ? whys[0] : "") : r.off && !opts.length ? r.off(ctx) : ""); opts.forEach(function (o, i) { put(o, whys[i]); });
      });
    });
    return out;
  }
  // the lines a word finds, the nearest first: a row by its own name, an option by its, then a row by its other words, then by its card's name; what can be used before what cannot
  function find(all, q) {
    var ws = plain(q).split(/\s+/).filter(Boolean), out = []; if (!ws.length) return out; var has = function (t) { return ws.every(function (w) { for (var i = t.indexOf(w); i >= 0; i = t.indexOf(w, i + 1)) if (!i || !/[a-z0-9]/.test(t.charAt(i - 1))) return true; return false; }); };      // each word typed begins one of theirs
    all.forEach(function (e, i) {
      var row = both([e.t[0]]), mine = has(row), n = -1;
      if (e.w) n = !mine && has(both([e.t[0]].concat(e.w))) ? 2 : -1;      // an option of a row found by its own name is not said again
      else n = mine ? ([T(e.t[0]), e.t[0]].some(function (t) { return plain(t).indexOf(ws[0]) === 0; }) ? 0 : 1) : has(both([e.t[0], e.row.find])) ? 3 : has(both([e.t[0], e.card])) ? 4 : -1;
      if (n >= 0) out.push([n + (e.why ? .5 : 0), i, e]);
    });
    return out.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
  }

  function make(H) {
    var P = H.id, PN = null, SECS = [], CTX = null, HAND = false, WAS = "", FX = false, DOWN = false, MOUSE = false, DUE = false, RIPE = false, timer = 0, litT = 0, LIT_AT = null, READY = null, off = false, chips = "";
    // find a setting: the one field that finds by a word (PORTAL.finder, templates/finder.js); the lines are the cards' own, and what taking one does is `go`
    var FD = PORTAL.finder({ id: P + "-find", label: "Find a setting", place: "Find a setting: border, euro, sort", list: "Settings found", lines: function (q) { return q ? find(list(SECS, CTX), q) : []; },
      said: function (n) { return n ? [[n.toLocaleString("en-US"), true], [n === 1 ? "setting found" : "settings found"]] : [["Nothing by that word. Try border, euro or sort."]]; },
      row: function (e) { var t = e.t.map(function (x) { return name(T(x)); }).join(": "), w = h("span", { cls: "tg-t", translate: "no", text: t }); if (e.why) w.appendChild(h("small", { text: e.why })); return { t: w, s: e.card, dim: !!e.why, title: e.why || null, at: { "data-row": e.row.id || e.row.key, "data-v": e.k } }; },
      take: function (e) { go(e); }, opened: function (on) { help.hidden = H.cards.hidden = on; } }), key = FD.key, seek = FD.seek;
    var late = h("div", { cls: "tg-late", id: P + "-late", role: "group", "aria-label": "Used lately" }), why = h("p", { cls: "tg-why", id: P + "-why", role: "status" }), help = h("div", { cls: "tg-help" }, [late, why]), el = h("div", { cls: "tg", id: P + "-guide" }, [seek, help]);

    // ---- it opens what fits
    function said(t) { if (why.textContent === t || (!t && !why.firstChild)) return; why.style.minHeight = t ? "" : why.offsetHeight + "px"; why.textContent = ""; if (t) why.appendChild(h("span", { text: t })); }      // gone, its line keeps its room: no card moves under the hand
    function ready(id) { if (READY) { READY.classList.remove("tg-ready"); READY.removeAttribute("aria-describedby"); } READY = id && document.getElementById(id); if (READY) { READY.classList.add("tg-ready"); READY.setAttribute("aria-describedby", P + "-why"); } }
    function hand() { clearTimeout(timer); HAND = true; WAS = H.kind() || WAS; DUE = false; said(""); ready(""); }
    function chose() { DUE = true; RIPE = false; clearTimeout(timer); if (DOWN) return; if (MOUSE) { RIPE = true; follow(); } else timer = setTimeout(function () { RIPE = true; follow(); }, REST); }      // by the keys once they rest: a walk through the cells opens nothing on its way
    function follow() {
      if (!DUE || !RIPE || DOWN || off || !PN || !PN.el.isConnected || !seek.hidden) return; var k = H.kind(); if (!k) return;      // not counted yet: asked again as the panel is painted with the count
      DUE = false; var F = PN.el.querySelector('[data-sec="' + P + '-formula"]'), fx = H.formula() && !!F && F.classList.contains("open"), other = k !== WAS || (!HAND && fx !== FX), f = H.looks && H.looks() && /^(cols|all)$/.test(k) ? ["look", "Look is open: here a look goes on whole columns."] : FITS[fx ? "formula" : k], s; if (HAND && !(other && MOUSE)) return; if (H.busy(k)) return;
      if (!other && !HAND) return; WAS = k; FX = fx; HAND = false; s = f && SECS.filter(function (x) { return x.id === P + "-" + f[0] && (!x.when || x.when(CTX)); })[0]; ready(""); if (!s) { said(""); return; }
      // a card that leads to a place of its own (a section's `lead`, step FV2) is never gone to by itself: its row is lit and a line says what is ready there; the other cards stay as they are
      if (s.lead) { said(LEAD); ready("pn-sec-" + s.id); if (READY) READY.scrollIntoView({ block: "nearest" }); return; }
      SECS.forEach(function (x) { PN.open(x.id, x === s); }); said(f[1]); if (f[2]) ready(H.sum); show(P + "-" + f[0]);
    }
    // the card that opened in view, whole where there is room, its head at the top where there is none; worked out from what the cards will be as high as, so it moves once, with them
    function show(id) {
      var l = [].slice.call(PN.el.querySelectorAll(".pn-sec")).filter(function (x) { return !x.hidden; }), y = 8, gap = 8, top = 0, end = 0, full; l.forEach(function (x) { full = x.firstElementChild.offsetHeight + 2; if (x.getAttribute("data-sec") === id) { full += x.querySelector(".pn-bi").scrollHeight; top = y; end = y + full; } y += full + gap; });
      var to = Math.max(0, Math.min(end + 8 - H.cards.clientHeight, top - 8)), n = 0, go = function () { if (!PN) return; H.cards.scrollTop = to; if (to && ++n < 24 && Math.abs(H.cards.scrollTop - to) > 1) requestAnimationFrame(go); }; go();
    }
    function down(e) { MOUSE = true; if (e.button) return; DOWN = true; } function up() { if (!DOWN) return; DOWN = false; if (DUE) { RIPE = true; follow(); } } function typed() { MOUSE = false; }
    H.sheet.addEventListener("pointerdown", down, true); H.sheet.addEventListener("keydown", typed, true); ["pointerup", "pointercancel"].forEach(function (k) { window.addEventListener(k, up, true); });

    // ---- used lately
    function lately() {
      var l = H.lately(), sig; late.hidden = !l; if (!l) return; sig = JSON.stringify(l.map(function (c) { return [c.id, c.t, c.dot, c.on]; })); if (sig === chips) return; chips = sig; var had = late.contains(document.activeElement) && document.activeElement.id; late.textContent = "";
      late.appendChild(h("span", { cls: "tg-h", text: "Used lately" })); if (!l.length) late.appendChild(h("span", { cls: "tg-none", text: "Your last choices stand here." }));
      l.forEach(function (c) {
        var t = c.say.map(function (x) { return name(T(x)); }).join(": "), b = h("button", { type: "button", cls: "pn-chip tg-chip" + (c.on ? " on" : ""), id: c.id, title: t, "aria-label": t, "aria-current": c.on ? "true" : null }, [c.dot ? h("i", { cls: "tg-dot", style: "--c:" + c.dot }) : null].concat(c.t.map(function (x) { return h("span", { text: x[0], translate: x[1] ? "no" : null }); })));
        b.addEventListener("click", function () { c.fn(); }); late.appendChild(b);
      });
      if (had) { var b = document.getElementById(had); if (b) b.focus({ preventScroll: true }); } fit();
    }
    function fit() { var l = [].slice.call(late.querySelectorAll(".tg-chip")); l.forEach(function (b) { b.hidden = false; }); if (l.length && late.clientWidth) l.forEach(function (b) { if (b.offsetTop > l[0].offsetTop + 4) b.hidden = true; }); }      // one row: what has no room there waits
    late.addEventListener("keydown", function (e) { var l = [].slice.call(late.querySelectorAll(".tg-chip:not([hidden])")), i = l.indexOf(document.activeElement), j = i < 0 ? null : PORTAL.menu.step(l.length, i, e.key); if (j == null) return; e.preventDefault(); e.stopPropagation(); l[j].focus(); });

    // ---- find a setting: a line taken opens its card, brings its row into view and lights it
    function open(on) { FD.open(on); }
    function go(e) {
      if (e.why) { PORTAL.said.say(e.why, { undo: false }); return; } open(false); hand(); var L = SECS.filter(function (x) { return x.id === e.sec; })[0]; if (L && L.lead) L.lead(); if (e.open) e.open(); if (!L || !L.lead) PN.open(e.sec, true); H.paint();
      var at = document.getElementById(e.row.id), sec = PN.el.querySelector('[data-sec="' + e.sec + '"]'), row = at && at.closest(".pn-row") || sec.querySelector('.pn-row[data-key="' + (e.row.dkey || e.row.key) + '"]'), b = row && (e.k != null && document.getElementById(e.row.id + "-" + e.k) || row.querySelector("button:not(:disabled):not([tabindex='-1']),input,select,textarea")); if (!row) return;
      if (LIT_AT) LIT_AT.classList.remove("tg-lit"); clearTimeout(litT); LIT_AT = row; row.classList.add("tg-lit"); litT = setTimeout(function () { row.classList.remove("tg-lit"); }, LIT); if (b) b.focus({ preventScroll: true });
      var C = H.cards.getBoundingClientRect(), R = row.getBoundingClientRect(); if (R.top < C.top + 8 || R.bottom > C.bottom - 8) H.cards.scrollTop += R.top - C.top - Math.max(8, (C.height - R.height) / 3);
    }
    var RO = window.ResizeObserver ? new ResizeObserver(fit) : null; if (RO) RO.observe(el);
    return { el: el, key: key, chose: chose, hand: hand,
      take: function (pn, secs, ctx) { PN = pn; SECS = secs; CTX = ctx; WAS = HAND ? WAS : ""; DUE = true; RIPE = RIPE || !DOWN; ready(""); pn.el.addEventListener("click", function (e) { if (e.target.closest(".pn-fold")) hand(); }, true); },
      paint: function (no) { off = !!no; key.hidden = el.hidden = off; if (off) { if (!seek.hidden) open(false); return; } if (H.cards.hidden && seek.hidden) H.cards.hidden = false; lately(); follow(); },
      shut: function () { clearTimeout(timer); clearTimeout(litT); H.sheet.removeEventListener("pointerdown", down, true); H.sheet.removeEventListener("keydown", typed, true); ["pointerup", "pointercancel"].forEach(function (k) { window.removeEventListener(k, up, true); }); if (RO) RO.disconnect(); PN = null; } };
  }
  make.list = list; make.find = find; make.FITS = FITS; return make;
})();
// its words, the words the cards' rows are found by, and the words of why, in French and Spanish (as templates/tcards.js hands its own)
// ("Used lately" is the shell's own word, the Colours window's too: written here a second time with other words it took that one's place, step WK-A)
PORTAL.shell.lang.more([
  ["Sum is ready: press Formula.", "Somme est prête : cliquez sur Formule.", "Suma está lista: pulse Fórmula."],
  ["Number is open because you chose figures.", "Nombre est ouvert parce que vous avez choisi des chiffres.", "Número está abierto porque eligió cifras."], ["Number is open because you chose dates.", "Nombre est ouvert parce que vous avez choisi des dates.", "Número está abierto porque eligió fechas."],
  ["Look is open because you chose words.", "Aspect est ouvert parce que vous avez choisi des mots.", "Aspecto está abierto porque eligió palabras."], ["Rows and columns is open because you chose a whole column.", "Lignes et colonnes est ouvert parce que vous avez choisi une colonne entière.", "Filas y columnas está abierto porque eligió una columna entera."],
  ["Rows and columns is open because you chose a whole row.", "Lignes et colonnes est ouvert parce que vous avez choisi une ligne entière.", "Filas y columnas está abierto porque eligió una fila entera."], ["Rows and columns is open because you chose the whole sheet.", "Lignes et colonnes est ouvert parce que vous avez choisi toute la feuille.", "Filas y columnas está abierto porque eligió toda la hoja."],
  ["Formula is open because this empty cell stands by figures: Sum is ready.", "Formule est ouvert parce que cette cellule vide est près de chiffres : Somme est prête.", "Fórmula está abierto porque esta celda vacía está junto a cifras: Suma está lista."],
  ["Your last choices stand here.", "Vos derniers choix se tiennent ici.", "Aquí están sus últimas elecciones."], ["The chosen cells wear it already.", "Les cellules choisies l’ont déjà.", "Las celdas elegidas ya lo tienen."],
  ["Find a setting", "Trouver un réglage", "Buscar un ajuste"], ["Find a setting: border, euro, sort", "Trouver un réglage : bordure, euro, tri", "Buscar un ajuste: borde, euro, ordenar"], ["Settings found", "Réglages trouvés", "Ajustes encontrados"], ["setting found", "réglage trouvé", "ajuste encontrado"], ["settings found", "réglages trouvés", "ajustes encontrados"],
  ["Nothing by that word. Try border, euro or sort.", "Rien avec ce mot. Essayez bordure, euro ou tri.", "Nada con esa palabra. Pruebe borde, euro u ordenar."], ["Choose first:", "Choisissez d’abord :", "Elija primero:"],
  ["centre middle", "centrer milieu", "centrar medio"], ["typeface", "police caractères", "tipografía letra"], ["frame edge line", "cadre bord trait", "marco borde línea"], ["frame edge", "cadre bord", "marco borde"], ["background shade", "arrière-plan ombrage", "fondo sombreado"], ["text font colour", "texte police couleur", "texto fuente color"], ["marker", "surligneur", "marcador"],
  ["format painter", "reproduire mise en forme", "copiar formato"], ["currency euro dollar percent", "monnaie devise euro dollar pourcentage", "moneda divisa euro dólar porcentaje"], ["round places", "arrondir virgule", "redondear coma"], ["currency euro dollar pound", "monnaie devise euro dollar livre", "moneda divisa euro dólar libra"], ["negative", "négatif", "negativo"],
  ["conditional heat map", "conditionnelle carte de chaleur", "condicional mapa de calor"], ["banded theme", "bandes thème", "bandas tema"], ["add new", "ajouter nouvelle", "añadir nueva"], ["remove", "supprimer enlever", "quitar eliminar"], ["pin lock", "épingler verrouiller", "fijar bloquear"], ["search replace", "chercher remplacer", "buscar reemplazar"], ["join", "joindre réunir", "unir juntar"], ["order", "ordre ranger", "orden clasificar"],
  ["checkbox drop-down", "case à cocher liste déroulante", "casilla lista desplegable"], ["clean duplicates spaces", "nettoyer doublons espaces", "limpiar duplicados espacios"], ["total add up", "total additionner", "total sumar"]
]);
