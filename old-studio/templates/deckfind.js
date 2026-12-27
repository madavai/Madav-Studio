// Find and replace through a presentation (step PS1; the point P37 of the deep dive): the app's one find bar (PORTAL.findbar) asked for a whole
// presentation: its slides' titles, texts, shapes, tables and notes, its cover and its closing. It stands over the page while a slide, a cover
// or the page of slides is read (find alone) and over the editing screen (find and replace), goes to the slide of each place and rings the word.
//
//   PORTAL.deckfind = { open(replace), shut(), can(), typing() (its field holds the keys), rules }
//   rules (pure; no page, no store): what the bar asks of a table of cells, of a presentation as a value:
//     { list: [{ key, title, lead, objs, note }] }      its slides in their order, as they are kept
//     units(d)            -> [{ i, at, t, k }] every text there is, in reading order: the slide's place `i`, where it stands (`at`) and what holds it
//                            (`k`: title, lead, text, cell, fm (a formula's result: found, never changed), note); `off` 1: it does not show (a
//                            hidden thing, a table's hidden or filtered row): counted as hidden and said, never led to or changed, as on a sheet
//     seek(d, w, how)     -> the bar's own answer (more, rest, count, hidden, next, place, within, bands, cells); a place is [unit, letter]
//     act(d, a)           -> the presentation with the places `a.cells` written anew (`a.w`, `a.by`, `a.caps`), one value; a word's look stays
//     replaced(d, to, l)  -> { done, fm, left }
// What is replaced is one step of the page of slides' Undo (PORTAL.shell.slides.words), so one Undo brings all of it back, notes too.
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, J = JSON.stringify;
  function copy(x) { return JSON.parse(J(x)); }
  function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  // ---- the rules
  function parts(q) {                                                 // the texts of one thing: [where, words, kind]
    var L = [], C = P.canvas || {}, S = q.k === "table" && C.tshow ? C.tshow(q) : null, H = S ? C.thid(q).c : {}, G = S ? C.tgroups(q, S) : {};
    if ((q.k === "title" || q.k === "subtitle") && q.t) L.push([["t"], q.t, "title"]);
    else if (q.k === "text" || q.k === "shape") { if (Array.isArray(q.paras)) q.paras.forEach(function (p, n) { if (p && p.t) L.push([["paras", n], p.t, "text"]); }); else if (q.t) L.push([["t"], q.t, "text"]); }
    else if (q.k === "table") (q.rows || []).forEach(function (r, a) { (r || []).forEach(function (c, b) { if (c && c.t) L.push([["rows", a, b], c.t, typeof c.fm === "string" ? "fm" : "cell", (S && (!S.rows[a] || H[b])) || (G.shutRow && G.shutRow[a]) ? 1 : 0]); }); });
    return L;
  }
  function units(d) {
    var U = [];
    (d.list || []).forEach(function (s, i) {
      if (s.title) U.push({ i: i, at: ["title"], t: s.title, k: "title" }); if (s.lead) U.push({ i: i, at: ["lead"], t: s.lead, k: "lead" });
      (s.objs || []).map(function (q, n) { return [q, n]; }).filter(function (x) { return isObj(x[0]); }).sort(function (a, b) { return (a[0].y - b[0].y) || (a[0].x - b[0].x) || a[1] - b[1]; })
        .forEach(function (x) { parts(x[0]).forEach(function (p) { var u = { i: i, at: ["objs", x[1]].concat(p[0]), t: String(p[1]), k: p[2], id: x[0].id }; if (x[0].hide || p[3]) u.off = 1; U.push(u); }); });
      if (s.note) U.push({ i: i, at: ["note"], t: s.note, k: "note" });
    });
    return U;
  }
  function low(t, how) { if (how.caps) return t; var l = t.toLowerCase(); return l.length === t.length ? l : t.replace(/[^]/g, function (c) { var x = c.toLowerCase(); return x.length === 1 ? x : c; }); }      // a letter whose small form is longer stays, so each place keeps its count
  function hits(t, w, how) { var out = [], a = low(t, how), b = low(w, how), n = a.indexOf(b); while (b && n >= 0) { out.push(n); n = a.indexOf(b, n + b.length); } return out; }
  function seek(d, w, how) {
    how = how || {}; var L = [], off = 0; units(d).forEach(function (u, r) { var l = hits(u.t, w, how); if (u.off) off += l.length; else l.forEach(function (c) { L.push([r, c]); }); });
    function after(r, c, own) { for (var i = 0; i < L.length; i++) if (L[i][0] > r || (L[i][0] === r && (own ? L[i][1] >= c : L[i][1] > c))) return i; return L.length; }
    return { more: function () { return true; }, rest: function () { return true; }, count: function () { return L.length; }, hidden: function () { return off; },
      next: function (r, c, dir, own) { if (!L.length) return null; if (dir > 0) return L[after(r, c, own) % L.length].slice(); var i = after(r, c, true) - 1; return L[(i + L.length) % L.length].slice(); },
      place: function (r, c) { for (var i = 0; i < L.length; i++) if (L[i][0] === r && L[i][1] === c) return i + 1; return 0; },
      within: function () { return []; }, bands: function () { return 1; }, cells: function () { return L.map(function (x) { return x.slice(); }); } };
  }
  function holder(d, u) { var o = d.list[u.i]; u.at.slice(0, -1).forEach(function (k) { o = o[k]; }); return [o, u.at[u.at.length - 1]]; }
  function put(t, c, n, by) { return t.slice(0, c) + by + t.slice(c + n); }
  // one place of one text written anew; a text in pieces (`runs`): the new words wear the look of the piece the word began in; a live figure is never touched
  function write(d, u, c, w, by) {
    var h = holder(d, u), x = h[0][h[1]];
    if (typeof x === "string") { h[0][h[1]] = put(x, c, w.length, by); return true; }
    if (!isObj(x) || typeof x.fm === "string") return false;
    var end = c + w.length;
    if (Array.isArray(x.runs) && x.runs.length) {
      var at = 0, hit = x.runs.map(function (r) { var a = at; at += (r.t || "").length; return [r, a, at]; }).filter(function (y) { return y[1] < end && y[2] > c; }), first = true;
      if (hit.some(function (y) { return y[0].fg; })) return false;
      hit.forEach(function (y) { var r = y[0], a = Math.max(0, c - y[1]), z = Math.min(r.t.length, end - y[1]); r.t = r.t.slice(0, a) + (first ? by : "") + r.t.slice(z); first = false; });
      x.runs = x.runs.filter(function (r) { return r.t; });
    }
    x.t = put(x.t, c, w.length, by); return true;
  }
  function act(d, a) {
    var to = copy(d), U = units(d), w = String(a.w || ""), by = String(a.by == null ? "" : a.by);
    if (a.k !== "replace" || !w) return d;
    (a.cells || []).slice().sort(function (x, y) { return y[0] - x[0] || y[1] - x[1]; }).forEach(function (p) { if (U[p[0]]) write(to, U[p[0]], p[1], w, by); });
    return J(to) === J(d) ? d : to;
  }
  function replaced(d, to, cells) {
    var U = units(d), o = { done: 0, fm: 0, left: 0 }, word = function (x, u) { var h = holder(x, u), v = h[0] && h[0][h[1]]; return typeof v === "string" ? v : (v || {}).t; };
    cells.forEach(function (p) { var u = U[p[0]]; if (!u) return; if (word(to, u) !== u.t) o.done++; else if (u.k === "fm") o.fm++; else o.left++; }); return o;
  }
  var RULES = { units: units, seek: seek, act: act, replaced: replaced };
  // ---- the bar over a presentation
  var SH = function () { return P.shell || {}; }, F = { bar: null, box: null, ring: null, at: [0, 0], doc: null, sig: "", go: 0, key: "" };
  function editor() { return P.editor && P.editor.current ? P.editor.current() : null; }
  // the slide in hand: the one the editing screen holds, else the one that is read, else the presentation whose page of slides shows
  function here() { var e = editor(); return e ? (e.slide ? "slide-" + e.slide : e.end || "") : (location.hash || "").replace(/^#/, ""); }
  function can() { var k = here(); if (!P.findbar || P.presenting() || document.documentElement.hasAttribute("data-file") || !SH().slides || !SH().decks || (P.core && !P.core.allowed("text", "slides"))) return false; return /^(slide|cover|closing|deck)-/.test(k) && (!/^slide-/.test(k) || !!SH().slides.get(k.slice(6))); }
  function writes() { return !!editor(); }
  function keysOf(k) {
    var D = SH().decks, m = /^(?:deck|cover|closing)-([a-z0-9]+)$/.exec(k), id = m ? m[1] : "";
    if (!id && /^slide-/.test(k)) { var d = D.list().filter(function (x) { return (x.slides || []).indexOf(k.slice(6)) >= 0; })[0]; id = d ? d.id : ""; }
    return id ? D.ends.seq(id) : [k];
  }
  function read(k) {
    var S = SH(), m = /^(cover|closing)-([a-z0-9]+)$/.exec(k), note = S.notes ? S.notes.get(k) : "";
    if (m) { var d = S.decks.get(m[2]) || {}, e = d[m[1]] || {}; return { key: k, objs: copy(e.objs || []), note: note }; }
    var s = S.slides.get(k.slice(6)) || {}, c = S.slides.canvas(k.slice(6)) || {}; return { key: k, title: s.title || "", lead: s.lead || "", objs: copy(c.objs || []), note: note };
  }
  // the presentation as it is kept now, one value as long as nothing of it changed
  function sheet() {
    var e = editor(); if (e && e.kept) e.kept();                      // what waits to be kept of the slide being made is kept first
    var d = { list: keysOf(here()).map(read) }, s = J(d); if (s !== F.sig) { F.doc = d; F.sig = s; } return F.doc;
  }
  function keep(to, say) { clear(); var e = editor(), go = function () { return SH().slides.words(here(), F.doc, to, say); }, ok = e && e.step ? e.step(go) : go(); F.doc = null; F.sig = ""; return ok; }
  // where a thing of the slide in hand is drawn
  function root(k) {
    var S = SH(), H = S.hosts || {}, e = editor(), n;
    if (e) { n = document.getElementById("ed-slide"); return here() === k && n && n.shadowRoot || null; }
    if ((location.hash || "").slice(1) !== k) return null;
    n = /^slide-/.test(k) ? H[k] : H.home; n = n && n.shadowRoot; return n && n.querySelector(/^slide-/.test(k) ? ".slv-card" : "#end-card");
  }
  function clear() { if (F.ring) { F.ring.remove(); F.ring = null; } }
  // the words of one place as they are drawn: the letters of the thing's text nodes, found from the texts before it on
  function range(R, u, c, n) {
    var id = u.k === "title" && !u.id ? "title" : u.k === "lead" ? "subtitle" : u.id, th = R.querySelector('[data-cv="' + id + '"]'); if (!th) return null;
    var N = [], all = "", w = document.createTreeWalker(th, 4), x; while ((x = w.nextNode())) { N.push([x, all.length]); all += x.nodeValue; }
    var from = 0; units(F.doc).filter(function (y) { return !y.off && y.i === u.i && y.id === u.id && y.k === u.k; }).some(function (y) { var a = all.indexOf(y.t, from); if (a < 0) return false; if (J(y.at) === J(u.at)) { from = a; return true; } from = a + y.t.length; return false; });
    if (all.substr(from, u.t.length) !== u.t) return th;              // written another way than typed (a figure in its format): the whole thing
    var g = document.createRange(), a0 = from + c, z0 = a0 + n, s = N.filter(function (y) { return y[1] <= a0 && a0 < y[1] + y[0].nodeValue.length; })[0], z = N.filter(function (y) { return y[1] < z0 && z0 <= y[1] + y[0].nodeValue.length; })[0];
    if (!s || !z) return th; g.setStart(s[0], a0 - s[1]); g.setEnd(z[0], z0 - z[1]); return g;
  }
  function el(tag, cls) { var e = document.createElement(tag); e.className = cls; return e; }
  function lay() {
    if (!F.ring || !F.ring._of) return; var b = F.ring._of.getBoundingClientRect(), s = F.ring.style; if (!b.width) { F.ring.hidden = true; return; }
    F.ring.hidden = false; s.left = b.left - 3 + "px"; s.top = b.top - 2 + "px"; s.width = b.width + 6 + "px"; s.height = b.height + 4 + "px";
  }
  function noted(u, c, n) {                                           // a note: in its field under the slide while it is edited, else in a line under the bar
    var f = editor() && document.getElementById("ed-sl-notes");
    if (f) { var fo = document.getElementById("ed-notes-fold"); if (f.hidden && fo) { fo.click(); f = document.getElementById("ed-sl-notes"); F.bar.el.querySelector("input").focus({ preventScroll: true }); } if (f) { try { f.setSelectionRange(c, c + n); } catch (e) {} return f; } }
    var p = F.box.querySelector(".df-note"); p.hidden = false; p.textContent = ""; var a = Math.max(0, c - 60), b = document.createElement("b"), t = document.createElement("span"); t.textContent = "Notes"; b.textContent = u.t.substr(c, n);
    p.appendChild(t); var q = document.createElement("q"); q.setAttribute("translate", "no"); q.appendChild(document.createTextNode((a ? "…" : "") + u.t.slice(a, c))); q.appendChild(b); q.appendChild(document.createTextNode(u.t.substr(c + n, 80) + (u.t.length > c + n + 80 ? "…" : ""))); p.appendChild(q); return null;
  }
  // the place chosen: its slide first, then the ring round its words once they are drawn there
  function choose(r, c) {
    F.at = [r, c]; clear(); F.box.querySelector(".df-note").hidden = true;
    var d = F.doc || sheet(), u = units(d)[r], w = F.bar.el.querySelector("input").value, k = u && d.list[u.i].key, mark = ++F.go, t0 = Date.now(); if (!u) return;
    if (here() !== k) { if (editor()) SH().slides.edit(k); else location.hash = "#" + k; }
    (function look() {
      if (mark !== F.go || F.box.hidden) return; var R = root(k), g = R && (u.k === "note" ? (noted(u, c, w.length) || 1) : range(R, u, c, w.length));
      if (!g) { if (Date.now() - t0 < 6000) setTimeout(look, 60); return; } if (g === 1) return;
      var n = g.nodeType ? g : g.startContainer.parentNode, b = g.getBoundingClientRect(); if (b.width && (b.top < 60 || b.bottom > innerHeight - 20)) n.scrollIntoView({ block: "center" });
      clear(); F.ring = el("div", "df-ring"); F.ring.setAttribute("aria-hidden", "true"); F.ring._of = g; document.body.appendChild(F.ring); lay();
      if (Date.now() - t0 < 1500) setTimeout(function () { if (mark === F.go && F.ring && !F.ring._of.getBoundingClientRect().width) look(); else lay(); }, 350);      // drawn again meanwhile (a chart of the slide came in)
    })();
  }
  function make() {
    var icon = function (ds) { var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); ds.forEach(function (x) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", x); s.appendChild(p); }); return s; };
    var step = function (way) { var e = editor(), H = SH().slides.hist; if (e && e[way]) e[way](); else if (H) H[way](); F.sig = ""; F.bar.changed(); };
    F.bar = P.findbar({ id: "df-fb", icon: icon, rules: RULES, how: ["caps"], sheet: sheet, cur: function () { return F.at; }, boxes: function () { return [{ r0: 0, r1: 0, c0: 0, c1: 0 }]; }, choose: choose, marks: function (fn) { if (!fn) clear(); },
      act: function (a) { var s = sheet(), to = act(s, a); if (to !== s) keep(to, "1 replaced"); }, became: function (to) { keep(to, "Replaced through the presentation"); }, undo: function () { step("undo"); }, redo: function () { step("redo"); }, stand: function () { shut(); } });
    F.box = el("div", "ed-fb df"); F.box.appendChild(F.bar.el); F.bar.el.querySelector("#df-fb-hid").title = "In something hidden, or in a table's hidden row or column. They stay as they are."; var p = el("p", "df-note"); p.hidden = true; F.box.appendChild(p); document.body.appendChild(F.box);
    window.addEventListener("resize", lay); document.addEventListener("scroll", lay, true);
    // another page than this presentation's, or the show: it goes; the same presentation: it stays
    window.addEventListener("hashchange", function () { setTimeout(function () { if (!F.box.hidden && (!can() || keysOf(here()).join() !== F.key)) F.bar.shut(); }, 0); });
    F.bar.el.addEventListener("focusin", function () { if (!F.box.hidden && F.sig) { var was = F.sig; sheet(); if (F.sig !== was) F.bar.changed(); } });
    if (SH().slides.hist && SH().slides.hist.listen) SH().slides.hist.listen(function () { if (!F.box.hidden) { F.box.classList.toggle("df-read", !writes()); F.bar.changed(); } });
  }
  function shut() { clear(); F.go++; F.box.hidden = true; F.key = ""; }
  function open(rep) {
    if (!can()) return false; if (!F.bar) make();
    F.box.hidden = false; F.box.querySelector(".df-note").hidden = true; F.box.classList.toggle("df-read", !writes()); F.key = keysOf(here()).join(); F.sig = ""; var d = sheet(), k = here(), i = Math.max(0, d.list.map(function (s) { return s.key; }).indexOf(k)), U = units(d), r = 0; while (r < U.length && U[r].i < i) r++;
    F.at = [r < U.length ? r : 0, 0]; F.bar.open(!!rep && writes()); return true;
  }
  // Ctrl+F and Ctrl+H (Command on a Mac) wherever a presentation is in hand, words being typed too; a table's cell in hand keeps its own bar
  window.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase(), ed = editor(); if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || (k !== "f" && k !== "h") || !can() || (ed && ed.cell && ed.cell()) || document.querySelector("dialog[open], .pz-back")) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(k === "h");
  }, true);
  P.deckfind = { open: open, typing: function () { return !!F.box && !F.box.hidden && F.bar.el.contains(document.activeElement); }, shut: function () { if (F.bar) F.bar.shut(); }, can: can, rules: RULES };
})();
