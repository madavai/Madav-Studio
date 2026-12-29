/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: optRows
uses on PORTAL order.js: order
*/
// A chart's options as rows of the one panel (step EN7; observation 459, row 7 of the audit EN1, the owner: "Same cards as panel"). The
// engine says a chart's options as plain rows in sections (`optsOf`, widgets/options.js); this part makes each of them a row of
// PORTAL.panel, once, for every place that shows a chart's options: the editing screen's panel (a chart on a slide, a dashboard's tile,
// a living block's figures) and Create a chart (step AC1). A place hands only what is its own: where an option's row is read as it
// stands, its keys and ids, and how a list opens there. No rule of a chart stands here, and no place makes a field of a chart's option
// itself (tests/test_core_engine.py, `chart_twins`; tools/check-optrows.mjs): a new choice of a chart is a row of `optsOf` and shows in every place by itself.
//   io: { now(k) -> the option's row as it stands now, pre: what its keys start with, id(k) -> its id, menu(button, key, m) -> a list
//         standing open from that key of the row, by the place's own way of opening one (m: PORTAL.menu.open's) }
//   pick(io, key, label, id, opts, words, multi, hint) -> a row whose field opens a list, one of it chosen or (`multi`: { many }) several
//                   ticked in the one list of values to tick; opts() -> [[value, words, the user's own?, lines]], words(value) -> [said, own?]
//   rows(sec, io) -> the rows of one section; a row that does not apply to the chart as it stands (`off`) is not shown; a switch that waits for another
//                   row (`idle`) stands greyed, so that a list open from that row keeps its key (step FL1b); a row of the kind
//                   "own" is the rows a late part makes for it (`rows(io)`), rows of the one panel like the others
//   cards(secs, io, first, secOf) -> the sections as cards; `first`: rows that stand first in its Look (a chart's own colours), or, for cards in the
//                   form of the data source's panel, { <card>: the place's own rows in it };
//                   secOf(id): the section as it stands now, for what its head says
//   chosen(row, T) -> what an option has chosen, in words, for the head of a folded card
PORTAL.optRows = (function () {
  /*app<*/
  var P = PORTAL, NS = "http://www.w3.org/2000/svg", CHEV = ["M9 6l6 6-6 6"];
  function el(tag, at, kids) { var e = document.createElement(tag), k; for (k in at || {}) { if (at[k] == null || at[k] === false) continue; if (k === "text") e.textContent = at[k]; else e.setAttribute(k, at[k]); } (kids || []).forEach(function (c) { if (c) e.appendChild(c); }); return e; }
  function icon(paths) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); }); return s; }
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function colon(a, b) { var L = P.shell && P.shell.lang, s = a + (L && L.now && L.now() === "fr" ? " : " : ": ") + b; return L && L.said ? L.said(s) : s; }
  // the rows that list measures, columns or members, and `named` rows (a filter of the chart's own), whose label is a column: a person's own words among the app's (step FX26)
  var DATA = /^(m|m2|mz|mb|gm|per|wa|wb|split|sln|ta|multi|slice|cols|xm|figs\.\d+\.(m|dim|sub|value2?)|(more|dim|f|xf|lo)\..+|hlo\.[hlo])$/;
  function D(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s, true) : s; }
  function pick(io, key, label, id, opts, words, multi, hint, named) {
    return { ctl: "custom", key: key, label: label, own: !!named, hint: hint, make: function (ctx, paint) {
      var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: id, "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(CHEV));
      b.addEventListener("click", function () {
        var was = P.menu.of(b); if (was) { was.shut(); return; }
        var set = function (v) { ctx.set(key, v); }, cur = function () { return ctx.get(key) || []; };
        if (multi) {      // several at once: the one list of values to tick (step EN5)
          var L = opts(); P.ticks.open({ by: b, id: "ed-menu", cls: "ed-menu", label: label, many: multi.many, own: L.every(function (x) { return x[2]; }), none: T("Nothing to choose from."), list: L.map(function (x) { return [x[0], x[3], x[2] ? x[1] : T(x[1])]; }),
            on: function (v) { return cur().indexOf(v) >= 0; }, toggle: function (v) { set(cur().indexOf(v) >= 0 ? cur().filter(function (x) { return x !== v; }) : cur().concat([v])); }, clear: function () { set([]); }, open: function (m) { return io.menu(b, key, m); } });
          return;
        }
        // a list of words is a menu: the one menu's box, the chosen line with its tick; a search over more than twelve
        var M = el("div", { class: "ed-trg ed-tol pl-menu ed-menu ed-gal", id: "ed-menu" }), now = ctx.get(key);
        var all = opts(), find = all.length > 12 ? el("input", { type: "search", class: "ed-chq", placeholder: T("Search"), "aria-label": T("Search") }) : null;
        if (find) { M.appendChild(find); find.addEventListener("input", function () { var ql = find.value.toLowerCase(); Array.prototype.forEach.call(M.querySelectorAll("button"), function (x) { x.hidden = !!ql && x.textContent.toLowerCase().indexOf(ql) < 0; }); }); }
        all.forEach(function (x) {
          var on = String(now == null ? "" : now) === String(x[0]);
          var it = el("button", { type: "button", role: "menuitem", "data-v": String(x[0]), class: "mn-r" + (on ? " on mn-on" : "") }, [el("span", { translate: x[2] ? "no" : null, text: x[2] ? x[1] : T(x[1]) })]);
          it.addEventListener("click", function () { P.menu.shut(M); ctx.set(key, x[0]); b.focus(); });
          M.appendChild(it);
        });
        P.menu.box({ box: M, role: "dialog" }); io.menu(b, key, { box: M, gap: 8, focus: "field" });
      });
      paint(function () { var w = words(ctx.get(key)); nm.textContent = w[1] ? w[0] : T(w[0]); if (w[1]) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(named ? label : T(label), nm.textContent)); });
      return b;
    } };
  }
  function under(r, now) { return r.under == null ? null : function () { var c = now(r.k); return c && c.under ? c.under : ""; }; }      // a quiet line under a row, as it reads now
  // a tile's drawing: paths, or what the choice writes ("1K")
  function art(x) { return Array.isArray(x) ? x : function () { return el("b", { class: "fb-g", translate: "no", text: x }); }; }
  // a colour of the page's own by its name ("var(--acc)"), as the round swatch shows it
  function hexOf(c) { var m = /^var\((--[\w-]+)\)$/.exec(c || ""), v = m ? getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() : String(c || ""); if (/^#[0-9a-f]{3}$/i.test(v)) v = v.replace(/[0-9a-f]/gi, "$&$&"); if (/^#[0-9a-f]{6}/i.test(v)) return v.slice(0, 7).toUpperCase(); m = v.match(/[\d.]+/g) || []; return /^rgb/.test(v) && m.length >= 3 ? "#" + m.slice(0, 3).map(function (n) { return (Math.round(+n) + 256).toString(16).slice(1); }).join("").toUpperCase() : ""; }
  // a tile's word that changes: the short one the word list has for a narrow tile, as the panel takes it for a word that stays (`short`, templates/panel.js)
  function narrow(w) { var s = w + "\u2060\u2060", t = T(s); return t !== s && t.indexOf("\u2060") < 0 ? s : w; }
  function rows(sec, io) {
    var now = io.now, out = [];
    sec.rows.forEach(function (r) {
      var from = out.length; if (r.off) return;                                              // what does not apply to the chart as it stands is not shown (its card says its value)
      var key = (io.pre || "") + r.k, id = io.id(r.k), label = r.label, data = DATA.test(r.k);
      if (r.kind === "pick") out.push(pick(io, key, label, id, function () { var c = now(r.k); return c ? c.opts.map(function (x) { return data ? [x[0], D(x[1]), true] : [x[0], x[1]]; }) : []; }, function (v) { var c = now(r.k), hit = c ? c.opts.filter(function (x) { return String(x[0]) === String(v == null ? "" : v); })[0] : null; var w = hit ? hit[2] || hit[1] : ""; return data ? [D(w), true] : [w]; }, null, r.hint));
      else if (r.kind === "multi") out.push(pick(io, key, label, id, function () { var c = now(r.k); return c ? c.opts().map(function (x) { return [x[0], data && !r.own ? D(x[1]) : x[1], data || !!r.own, x[2]]; }) : []; }, function () { var c = now(r.k), on = c ? c.says || [] : []; return on.length ? [on.length > 2 ? on.slice(0, 2).join(", ") + " +" + (on.length - 2) : on.join(", "), true] : ["All"]; }, { many: r.many }, r.hint, r.own));
      else if (r.kind === "seg" && r.tiles && r.turn) out.push({ ctl: "tiles", kind: "acts", cols: 4, key: key, label: label, id: id, hint: r.hint,      // a second press on the way it has turns it round (point C7): its word says which way it stands
        opts: r.tiles.map(function (x) { var word = function () { var c = now(r.k); return c && c.v === x[0] && c.up ? r.turn[x[0]] || x[1] : x[1]; }; return [x[0], function () { return narrow(word()); }, art(x[2]), function () { var c = now(r.k); return T(word()) + (c && c.v === x[0] ? " \u00b7 " + T("Press it again to turn it round") : ""); }]; }),
        on: function (ctx, k) { var c = now(r.k); return !!c && c.v === k; }, act: function (ctx, k) { var c = now(r.k); if (c && c.v === k) ctx.set((io.pre || "") + "up", c.up ? "" : "1"); else ctx.set(key, k); } });
      else if (r.kind === "seg" && r.tiles) out.push({ ctl: "tiles", kind: "one", cols: 4, key: key, label: label, id: id, hint: r.hint, opts: r.tiles.map(function (x) { return [x[0], x[1], x[2] === 1 ? function () { return el("b", { class: "fb-g", translate: "no", text: T(x[1]).charAt(0) }); } : art(x[2]), x[3]]; }), off: r.no ? function (ctx, v) { var c = now(r.k); return c && c.no && c.no[v] ? T(c.no[v]) : ""; } : null });      // (`no`: a choice greyed with its reason; a drawing 1: its word's first letter)  a card in the form of the data source's panel: each choice a tile (step CP1)
      else if (r.kind === "colour") out.push({ ctl: "colour", key: key, label: label, id: id, hint: r.hint, theme: io.theme, def: function () { return { hex: hexOf(r.std), words: "Standard colour" }; }, show: function () { var c = now(r.k); return { hex: c && c.v || "" }; } });      // a colour of a chart's own (step CP1b, point C41)
      else if (r.kind === "hand") out.push({ ctl: "boxes", key: key, id: id, name: label, one: true, say: false, tip: "Drag it by its grip to move it; Alt and the arrows move it by the keys.", empty: "Nothing to put in order.",      // members in an order by hand (step CP1b, point C7): one box, a line each
        boxes: [["hand", label, "", ["M7 5v14", "M4 16l3 3 3-3", "M13 7h7", "M13 12h5", "M13 17h3"]]],
        items: function () { var c = now(r.k); return ((c && c.v) || []).map(function (n, i) { return { id: "h:" + i, t: n === "" ? T("Not given") : n, own: true, icon: ["M9 6h.01", "M9 12h.01", "M9 18h.01", "M15 6h.01", "M15 12h.01", "M15 18h.01"] }; }); },
        can: function (ctx, w) { return w.box === "hand" && /^h:\d+$/.test(w.id || "") ? "" : T("Only what stands in this list is put in order here."); }, press: function () {}, out: function () {},
        put: function (ctx, w, box, at) { var c = now(r.k), l = (c && c.v) || [], i = +String(w.id).slice(2), to = at == null ? l.length - 1 : at; if (to !== i && to >= 0 && to < l.length) { ctx.set(key, PORTAL.order.moved(l, i, to)); return "h:" + to; } return w.id; } });
      else if (r.kind === "flips") out.push({ ctl: "tiles", kind: "many", cols: 4, key: key, label: label || null, name: "Show", id: id, opts: r.tiles.map(function (x) { return [(io.pre || "") + x[0], x[1], art(x[2]), x[3]]; }) });
      else if (r.kind === "seg") {
        var icons = r.opts.every(function (x) { return Array.isArray(x[2]); }), wordy = r.opts.length > 2 && r.opts.some(function (x) { return typeof x[2] === "string"; });
        // three or more short words would be cut in the field's column: each choice a small tile drawn as what it writes ("1,234", ".00")
        if (wordy) out.push({ ctl: "seg", tiles: true, small: true, cols: r.opts.length, key: key, label: label, id: id, hint: r.hint, opts: r.opts.map(function (x) { return [x[0], x[1], Array.isArray(x[2]) ? x[2] : function () { return el("span", { class: "ed-chg", text: T(x[2]) }); }]; }) });
        else out.push({ ctl: "seg", key: key, label: label, id: id, only: icons, hint: r.hint, opts: r.opts.map(function (x) { return Array.isArray(x[2]) ? [x[0], x[1], x[2], null, true] : typeof x[2] === "string" ? [x[0], x[2], null, x[1]] : [x[0], x[1]]; }) });
      }
      else if (r.kind === "tiles") out.push({ ctl: "tiles", kind: "one", key: key, label: label, id: id, cols: r.cols || 4, opts: r.opts, under: under(r, now) });      // a grid of icon tiles, each its icon over its word (step GF1)
      else if (r.kind === "switch") out.push({ ctl: "switch", key: key, label: label, words: r.words || label, id: id, hint: r.hint, off: r.idle === undefined ? null : function () { var c = now(r.k); return !!(c && c.idle); } });
      else if (r.kind === "num") out.push({ ctl: "num", big: true, key: key, label: label, id: id, none: true, dec: 2, step: 1, late: r.late, place: T(r.place || "None"), hint: r.hint, under: under(r, now) });
      else if (r.kind === "text") out.push({ ctl: "text", key: key, label: label, id: id, max: r.max || 40, lines: r.lines, place: D(r.place || ""), hint: r.hint });
      else if (r.kind === "own") [].push.apply(out, r.rows(io));      // rows a late part makes itself, as rows of the one panel (a pivot's boxes: templates/pivotcards.js)
      else if (r.kind === "act") out.push({ ctl: "button", key: key, label: label, id: id, hint: r.hint, words: function () { var c = now(r.k); return c ? c.words : r.words; }, act: function (ctx) { ctx.set(key, 1); } });
      if (r.when) out.slice(from).forEach(function (q) { q.when = r.when; });
    });
    return out;
  }
  // the cards in the form of the data source's panel (step CP1; PORTAL.chartCards made them): `own` holds the place's own rows by the card they
  // stand in, before the options (after the boxes); a card the chart has no option in stands for them alone
  function dealt(secs, io, own) {
    var LOST = { leg: "Title and legend", look: "Look" }, have = {};
    var out = secs.map(function (s) { var c = {}, mine = own[s.id] || []; Object.keys(s).forEach(function (k) { c[k] = s[k]; }); have[s.id] = 1; c.id = "ch-" + s.id; c.rows = s.id === "where" ? rows(s, io).concat(mine) : mine.concat(rows(s, io)); return c; });
    Object.keys(LOST).forEach(function (k) { if (!have[k] && (own[k] || []).length) out.push({ id: "ch-" + k, title: LOST[k], form: "top", fold: true, rows: own[k] }); });
    return out;
  }
  function cards(secs, io, first, secOf) {
    if (first && !Array.isArray(first)) return dealt(secs, io, first);
    var out = [], look = false;
    (secs || []).forEach(function (sc) {
      var rs = rows(sc, io); if (sc.id === "look") { rs = (first || []).concat(rs); look = true; }
      if (!rs.length) return;
      var card = { id: "ch-" + sc.id, title: sc.title, fold: !!sc.fold, rows: rs };
      ["form", "icon", "badge", "when", "open", "summary"].forEach(function (k) { if (sc[k] != null) card[k] = sc[k]; });
      if (sc.says) card.summary = function () { var s2 = secOf(sc.id); return s2 && s2.says ? T(s2.says) : ""; };
      out.push(card);
    });
    if (!look && (first || []).length) out.push({ id: "ch-look", title: "Look", fold: !!(secs || []).length, rows: first });
    return out;
  }
  // what an option that is no row of tiles has chosen, in a few words (a folded card says it at its right, step CP1a); `T` says a word in the reader's language
  function chosen(r, T) {
    var v = String(r.v); if (r.kind === "multi") return (r.says || []).join(", ");
    if (r.kind === "pick") r.opts.forEach(function (o) { if (String(o[0]) === String(r.v)) v = (DATA.test(r.k) ? D : T)(o[2] || o[1]); }); return v;
  }
  return { pick: pick, rows: rows, cards: cards, chosen: chosen };
  /*>app*/
})();
