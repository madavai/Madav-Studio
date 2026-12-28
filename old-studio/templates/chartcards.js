// The right panel's cards of every chart but the pivot (PORTAL.chartCards; step CP1; the owner, 23 December 2026: "I need the exact same
// functionality on the right panel ... drag, drop, pick, choose, click"; "Same design theme as the right panel in the data source"). Values and
// functions only, as the pivot's (templates/pivotcards.js): every card is a section of the one panel in the form of the data source's
// (`form: "top"`), its boxes PORTAL.fieldBoxes'. Which places a form has, what a move makes of the chart, which option stands in which card and
// the sentence are PORTAL.stand's (templates/stand.js). A move is one option of the engine set by its key (`mv`), so it is checked by the
// engine and is one step of the one Undo on a dashboard, on a slide and in the window "Create a chart" alike. The part in hand and a filter that
// waits for its names are the visit's, never kept.
//
//   secs(X, old) -> { say: the sentence's row, for the place's own card Chart, cards: the sections: Fields, Where they stand, the part in hand, then
//                   the options' cards }
//     X: what the engine says (widgets/options.js `standCards`): dim(e): a date as it stands there ("Quarter"), "" of any other field, id, d, fields [{ k, label, kind }], K, val(v), only(k, names), members(k), own
//     old: the engine's option rows in their sections (`optsOf`)
//   at(tile, e)  -> the part of a drawn chart a press is on, light(tile, part) lights it (point C4)
//   hand(id, v?) -> the part in hand ("ax:0"), set where `v` is given
// Read after the first screen, before the panel (templates/shell.html, the script `shell-boxes`); never in a downloaded file.
PORTAL.chartCards = (function () {
  "use strict";
  var P = PORTAL, HAND = {}, MARK = {}, WAIT = {}, DO = { up: ["M12 19V5", "M6 11l6-6 6 6"], down: ["M12 5v14", "M6 13l6 6 6-6"], out: ["M6 6l12 12", "M18 6L6 18"], swap: ["M7 4v13", "M4 14l3 3 3-3", "M17 20V7", "M14 10l3-3 3 3"] };
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function h(tag, at, kids) { var n = document.createElement(tag), k; for (k in at || {}) { if (at[k] == null || at[k] === false) continue; if (k === "text") n.textContent = at[k]; else if (k === "cls") n.className = at[k]; else n.setAttribute(k, at[k]); } (kids || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }

  // the forms whose marks can wear a colour of their own
  var PAINTS = { columns: 1, bars: 1, line: 1, area: 1, combo: 1, mix: 1, pareto: 1, waterfall: 1, bridge: 1, funnel: 1, scatter: 1, bubble: 1, map: 1, radar: 1, pie: 1, ring: 1, pie2: 1, treemap: 1, sun: 1 };
  function secs(X0, old) {
    var S = P.stand, ID = X0.id, IC = {}, CTX = null, NOW = function () { return X0; };
    P.sources.KINDS.forEach(function (x) { IC[x[0]] = x[2]; });
    function field(X, k) { return X.fields.filter(function (f) { return f.k === k; })[0] || { k: k, label: k, kind: "dim" }; }
    function parts(X) { return S.read(X.d, WAIT[ID]); }
    // the part in hand: the first value where nothing else is
    function hand(X) { var m = /^(\w+):(.+)$/.exec(HAND[ID] || ""), R = parts(X), e = m && R[m[1]] ? R[m[1]][+m[2]] : null; return e ? { box: m[1], i: +m[2], e: e } : R.vals && R.vals.length ? { box: "vals", i: 0, e: R.vals[0] } : R.ax && R.ax.length ? { box: "ax", i: 0, e: R.ax[0] } : null; }
    function mineOf(k) { return k !== "month" && k !== "rows"; }      // a column's name is a person's own, never put into another language
    function keyOf(box, e) { return e.k && box !== "vals" ? e.k : e.uname ? "" : e.dim && e.calc === "count" ? e.dim : e.m; }
    function words(X, box, e) {
      if (box === "vals") return X.val(e); if (box === "cols") return X.col(e);
      var f = field(X, e.k); if (box !== "filt") return dated(X, e) || f.label; return f.label + (box === "filt" ? ": " + (Array.isArray(e.v) && !e.v.length ? T("all") : X.only(e.k, e.v)) : "");
    }
    function dated(X, e) { var t = X.dim ? X.dim(e) : "", i; if (!t) return ""; if (e.k === "month") return T(t); i = t.lastIndexOf(", "); return i < 0 ? t : t.slice(0, i + 2) + T(t.slice(i + 2)); }      // the column's name as written, the period in the reader's language
    function iconOf(X, box, e) { var k = keyOf(box, e); return IC[field(X, k).kind] || IC.sum; }
    function what(X, w) { if (w.field != null) return { f: w.field, from: "" }; var i = +String(w.id).split(":")[1], e = parts(X)[w.box][i]; return { f: keyOf(w.box, e || {}), from: w.box, i: i }; }
    function move(X, w, box, at) { var a = what(X, w); a.to = box; a.at = at; return a; }
    function why(X, w, box) { var r = S.move(X.d, move(X, w, box, null), X.K); return r.why ? T(r.why) : ""; }
    // the mark in hand, where it can wear a colour of its own; in a combined chart it is the measure's
    function part9(X) {
      var k = MARK[ID], f = X.d.form; if (!k) return null; if (f === "mix") return k.at >= 0 ? { m: k.at, who: "", name: words(X, "vals", (parts(X).vals || [])[k.at] || {}), hex: k.hex, k: k } : null;
      if (!k.who || !PAINTS[f]) return null; if (X.d.split && !k.leg) return null; return { who: k.who, leg: k.leg, name: k.who, hex: k.hex, std: k.std, k: k };
    }
    function colNow(X) { var p = part9(X), d = X.d; if (!p) return ""; if (p.m != null) { var e = (parts(X).vals || [])[p.m]; return e && d.pc && d.pc["=" + field(X, e.m).label] || ""; } return p.leg ? (d.colors || {})[p.who] || "" : (d.pc || {})[p.who] || ""; }
    function make(io) {
      var KEY = io.pre + "mv", HKEY = io.pre + "mv.hand", id = function (n) { return io.id("mv-" + n); };
      function now() { var r = io.now("mv"); return r && r.v || X0; }
      NOW = now;
      function seen(ctx) { CTX = ctx; return now(); }
      // one move: a filter that waits for its names is only noted; anything else is the engine's own key, one step of Undo. -> the id it has then
      function go(ctx, a) {
        var X = now(), r = S.move(X.d, a, X.K); if (r.why) { if (ctx.say) ctx.say(T(r.why)); return ""; }
        if (a.from === "filt") WAIT[ID] = (WAIT[ID] || []).filter(function (k) { return k !== a.f; });
        if (r.ask) WAIT[ID] = (WAIT[ID] || []).filter(function (k) { return k !== r.ask; }).concat([r.ask]);
        var R = S.read(r.d, WAIT[ID]), at = "", was = HAND[ID];
        if (a.to) (R[a.to] || []).some(function (e, i) { if (keyOf(a.to, e) === a.f || (!e.k && i === (a.at == null ? R[a.to].length - 1 : a.at))) { at = a.to + ":" + i; return true; } return false; });
        HAND[ID] = at || (a.to ? was : "");
        if (JSON.stringify(r.d) !== JSON.stringify(X.d)) ctx.set(KEY, a); else ctx.set(HKEY, HAND[ID]); return HAND[ID] || " ";
      }
      function where(ctx) { return S.boxes(seen(ctx).d.form); }
      return {
        // the colour of the very mark that was pressed, that part alone (point C41): the legend's own round swatch
        colour: [{ ctl: "colour", id: id("pcol"), key: io.pre + "mv.pcol", label: "Colour of this part", theme: io.theme, line: function () { var p = part9(now()); return p ? p.name : ""; }, when: function () { return !!part9(now()); }, get: function () { return colNow(now()); },
          wrote: function () { var X = now(), p = part9(X); return !!p && mineOf(p.m != null ? ((parts(X).vals || [])[p.m] || {}).m : p.leg ? X.d.split : (X.d.dims || [])[0]); },      // a part's name is the data's; a month's and the count of rows are the app's
          set: function (v, o) { var p = part9(now()); if (!p || (o && (o.live || o.cancel)) || !CTX || !CTX.set) return; CTX.set(io.pre + "pcol", { n: p.who, leg: p.leg ? 1 : 0, m: p.m, c: v || "" }); },
          def: function () { var p = part9(now()); return p && p.hex && !colNow(now()) ? { hex: p.hex, words: "Standard colour" } : p && p.std ? { hex: p.std, words: "Standard colour" } : null; },
          show: function (ctx) { seen(ctx); var p = part9(now()), c = colNow(now()); return p ? { hex: c || p.hex, words: p.name, hint: p.name } : {}; } }],
        say: [{ ctl: "custom", key: io.pre + "mv.say", wide: true, say: false, make: function (ctx, paint) {
          var p = h("p", { cls: "pc-say", id: id("say") });
          paint(function () { var X = seen(ctx), l = S.says(X.d, { dim: function (k, e) { return (e && dated(X, e)) || field(X, k).label; }, val: X.val, only: X.only }), sig = JSON.stringify(l); if (p._s === sig) return; p._s = sig; p.textContent = ""; l.forEach(function (x) { p.appendChild(x[1] ? h("b", { translate: "no", text: x[0] }) : h("span", { text: x[0] })); }); });
          return p; } }],
        fields: [{ ctl: "tiles", id: id("fields"), key: io.pre + "mv.fields", name: "Fields", kind: "acts", cols: 4, drag: true, tall: 3, mine: mineOf,
          finds: X0.fields.length > 8 ? { label: "Find a field", place: T("Find a field"), words: function (k) { var l = field(X0, k).label; return [l, T(l)]; }, said: function (n) { return n ? [[String(n), true], [n === 1 ? "field found" : "fields found"]] : [["No field by that word."]]; } } : null,
          opts: X0.fields.map(function (f) { return [f.k, f.label, IC[f.kind] || IC.sum, function () { var n = mineOf(f.k) ? f.label : T(f.label), L = P.shell && P.shell.lang, s = n + ": press it, or drag it into a box"; return L && L.say ? L.say(s, n) : s; }]; }),
          on: function (ctx, k) { var X = seen(ctx), R = parts(X); return Object.keys(R).some(function (b) { return R[b].some(function (e) { return keyOf(b, e) === k || (e.uname && field(X, k).label === e.uname); }); }); },
          act: function (ctx, k, b) {
            var X = now(); io.menu(b, KEY, { label: T("Where it goes"), rows: [{ head: T("Where it goes") }].concat(where(ctx).map(function (x) { var w = why(X, { field: k }, x.id); return { t: T(x.word), dim: !!w, title: w || null, fn: function () { if (w) { if (ctx.say) ctx.say(w); return; } go(ctx, move(now(), { field: k }, x.id, null)); } }; })) });
          } }],
        boxes: [{ ctl: "boxes", id: id("boxes"), key: HKEY, name: "Where they stand", say: false, get: function () { return HAND[ID] || ""; }, set: function (v) { HAND[ID] = v; MARK[ID] = null; }, empty: "Drop a field here",
          boxes: function (ctx) { return where(ctx).map(function (x) { return [x.id, x.word, "", x.icon]; }); },
          items: function (ctx, box) { var X = seen(ctx); return (parts(X)[box] || []).map(function (e, i) { return { id: box + ":" + i, t: words(X, box, e), own: true, icon: iconOf(X, box, e) }; }); },
          hand: function (ctx) { var H = hand(seen(ctx)); return H ? H.box + ":" + H.i : ""; },
          press: function (ctx, box, pid) { ctx.set(HKEY, pid); },
          past: function (ctx, w, box) { var X = seen(ctx), b = where(ctx).filter(function (x) { return x.id === box; })[0], word = X.K.dim(what(X, w).f); return !!b && (b.takes === "fig" ? word : b.takes === "word" ? !word : false); },      // the keys go past a box of the other kind: the values stand between the axis and the colours
          can: function (ctx, w, box) { return why(seen(ctx), w, box); },
          put: function (ctx, w, box, at) { return go(ctx, move(now(), w, box, at)); },
          out: function (ctx, box, pid) { go(ctx, move(now(), { box: box, id: pid }, "", null)); } }],
        acts: [{ ctl: "tiles", id: id("do"), key: io.pre + "mv.do", label: "In its box", kind: "acts", cols: 4, opts: [["up", "Earlier", DO.up], ["down", "Later", DO.down], ["out", "Take it out", DO.out]].concat(S.boxes(X0.d.form).filter(function (x) { return x.id === "sp" || (x.id === "ax" && !x.fix); }).length > 1 ? [["swap", "Swap", DO.swap, "Along the axis and the colours change places"]] : []), on: function () { return null; }, when: function (ctx) { var X = seen(ctx), H = hand(X); return !!H && ["up", "down", "out", "swap"].some(function (k) { return !stuck(X, H, k); }); },
          off: function (ctx, k) { var X = now(); return stuck(X, hand(X), k); },
          act: function (ctx, k) { var X = now(), H = hand(X); if (H) go(ctx, step(X, H, k)); } }]
      };
      // why the part in hand cannot go earlier, later or out, or ""
      function stuck(X, H, k) {
        var n, r; if (!H) return ""; n = parts(X)[H.box].length; if (k === "swap") { r = S.move(X.d, step(X, H, k), X.K); return r.why ? T(r.why) : ""; } if (k === "up" && !H.i) return T("It stands first."); if (k === "down" && H.i === n - 1) return T("It stands last.");
        if (H.box === "filt" && k !== "out") return T("Filters have no order."); r = S.move(X.d, step(X, H, k), X.K); return r.why ? T(r.why) : "";
      }
      function step(X, H, k) { return k === "swap" ? { swap: true, f: keyOf(H.box, H.e), from: H.box, i: H.i, to: H.box === "sp" ? "ax" : H.box === "ax" ? "sp" : "" } : { f: keyOf(H.box, H.e), from: H.box, i: H.i, to: k === "out" ? "" : H.box, at: k === "up" ? H.i - 1 : k === "down" ? H.i + 2 : null }; }
    }
    var made = typeof WeakMap === "function" ? new WeakMap() : null;
    function rowsOf(part) { return function (io) { var m = made && made.get(io); if (!m) { m = make(io); if (made) made.set(io, m); } return m[part]; }; }
    function own(k, part) { return { k: k, label: "", kind: "own", v: k === "mv" ? X0 : null, rows: rowsOf(part) }; }
    // what a folded card says at its right: what is chosen in it, the switches that are on, else that it is as it comes. An axis whose gridlines alone can be chosen (stacked
    // columns) starts at zero and says so: "Hidden" would be read of the axis
    function state(rows) {
      return function () {
        var said = [], X = NOW(), secs = X.secs || old, by = {}; secs.forEach(function (s) { s.rows.forEach(function (r) { by[r.k] = r; }); });
        rows.forEach(function (r) {
          if (r.kind === "flips") { if (rows.length === 1 && r.tiles.length === 1) { var t0 = r.tiles[0], on0 = !!(by[t0[0]] || {}).v; said.push(T(t0[0] !== "grid" ? (on0 ? "Shown" : "Hidden") : on0 ? "Gridlines" : "From zero")); } else r.tiles.forEach(function (t) { if ((by[t[0]] || {}).v) said.push(T(t[1])); }); return; }
          var c = by[r.k], v = c ? c.v : null; if (!c || v == null || v === "" || v === "0" || v === 0 || (Array.isArray(v) && !v.length)) return;
          if (r.tiles) r.tiles.forEach(function (t) { if (String(t[0]) === String(v)) said.push(T(t[1])); }); else said.push(PORTAL.optRows.chosen(c, T));
        });
        if (!said.length) rows.some(function (r) { if (!r.tiles || r.kind === "flips") return false; var v = (by[r.k] || {}).v; return r.tiles.some(function (t) { if (String(t[0]) !== String(v)) return false; said.push(T(t[1])); return true; }); });
        return (said.slice(0, 2).join(" \u00b7 ").length > 24 ? said[0] : said.slice(0, 2).join(" \u00b7 ")) || T("None");      // short beside the card's name, which is never cut
      };
    }
    // whether an option's row is of the part in hand
    function mine(at) { return function () { var X = NOW(), H = hand(X); return !!H && H.box === at.box && (at.k ? H.e.k === at.k : at.i == null || H.i === at.i); }; }
    var boxes = S.boxes(X0.d.form), cards = S.cards(old, X0.d), out = [];
    out.push({ id: "fields", title: "Fields", icon: IC.dim, form: "top", summary: function () { return T("Drag one, or press it"); }, open: true, rows: [own("mv.f", "fields")] });
    out.push({ id: "where", title: "Where they stand", icon: S.IC.ax, form: "top", summary: false, open: true, rows: [own("mv.w", "boxes")] });
    cards.forEach(function (c) {
      var o = { id: c.id, title: c.title, icon: c.icon, form: "top", fold: c.fold, rows: c.rows };
      if (c.id === "part") {
        o.open = true; o.icon = S.IC.vals; o.rows = c.rows.map(function (r) { var q = {}; Object.keys(r).forEach(function (k) { q[k] = r[k]; }); q.when = mine(r.at); return q; }).concat([own("mv.a", "acts")]); o.rows.unshift(own("mv.c", "colour"));
        o.title = function () { var X = NOW(), H = hand(X); return H ? words(X, H.box, H.e) : T("The part in hand"); };
        o.mine = function () { var X = NOW(), H = hand(X); return !!H && mineOf(keyOf(H.box, H.e)); };
        o.summary = function () { var X = NOW(), H = hand(X), b = H && S.boxes(X.d.form).filter(function (x) { return x.id === H.box; })[0]; return b ? T(b.word) : ""; };
        o.when = function () { return !!hand(NOW()); };
      }
      else if (c.says != null) o.summary = function () { var s = (NOW().secs || old).filter(function (x) { return x.id === c.id; })[0]; return s && s.says ? T(s.says) : ""; };      // a card that says its own (a figure's goal)
      else o.summary = state(o.rows);
      out.push(o);
    });
    return { say: { id: "says", rows: [own("mv", "say")] }, cards: out };
  }
  // ---- the part of a drawn chart under the pointer (point C4): what the drawing's own classes say, told by where it stands, so that it holds where another
  // layer takes the press (a slide's editing screen) -> { card, i: which of its colours, in the legend's order }, or null: its ground
  var AT = [["title", "leg", ".panel-head h3,.panel-head h4", 1], ["leg", "leg", ".legend", 2], ["fig", "fig", ".col .v:not(.v-off),.rk .val,.rk .pct,.wg-hubt,.wg-key .val,.wg-key .pct,.wg-cell span,.wg-fn .val,.wg-mid,.wg-gmid b,.wg-fig b", 1],
    ["axis", "axis", ".axis,.wg-scales > span,.rk .lab,.wg-rlab,.wg-xl,.wg-yl,.rowh,.wg-key .lab,.wg-fn .lab", 1], ["aim", "ref", ".wg-aim", 4], ["trend", "trend", ".wg-trend path", 6], ["mark", "part", ".col .sg,.rk .track i,.wg-slice,.wg-hub circle,.wg-cell,.wg-rdot,.wg-dot,.wg-pt,.wg-bx,.wg-fn,.wg-ocs", 1], ["mark", "part", ".tr-svg:not(.wg-trend) path", 8]];
  function near(p, x, y) {      // how far a drawn line is from a place on the screen, in its pixels
    var b = p.ownerSVGElement.getBoundingClientRect(), v = p.ownerSVGElement.viewBox.baseVal, n = p.getTotalLength(), best = Infinity, i, q; for (i = 0; i <= 80; i++) { q = p.getPointAtLength(n * i / 80); best = Math.min(best, Math.hypot(b.left + (q.x - v.x) / v.width * b.width - x, b.top + (q.y - v.y) / v.height * b.height - y)); } return best;
  }
  function ink(n) { var m = /(?:--c|fill|stroke):\s*((?!none)[^;]+)/.exec(n.getAttribute("style") || ""); return m ? m[1].trim() : ""; }
  // a thing of the tile's own that takes the press itself (the head's buttons and their lists, a pager, a field) is no part of the drawing, whatever lies under it
  var CTL = "a,button,input,select,textarea,label,summary,[contenteditable],[role=button],[role=menu],[role=menuitem],[role=menuitemradio],[role=listbox],[role=option],[role=dialog],.wg-hr,.wg-menu,.pn-card", ANY = AT.map(function (A) { return A[2]; }).join(",");
  function theirs(tile, T) { var c = T && T.closest && tile.contains(T) && !T.closest(ANY) ? T.closest(CTL) : null; return !!c && c !== tile && tile.contains(c) && !c.querySelector(ANY); }
  function at(tile, e) {
    if (theirs(tile, e.target)) return null;
    var x = e.clientX, y = e.clientY, T = e.target, out = null; if (e.type === "click" && !e.detail && T && T.getBoundingClientRect) { var k = T.querySelector && T.querySelector(".sg,.track i") || T, r0 = k.getBoundingClientRect(); x = r0.left + r0.width / 2; y = r0.top + r0.height / 2; }      // the keys: the middle of what has the focus
    AT.some(function (A) {
      var hit = T && T.closest && tile.contains(T) ? T.closest(A[2]) : null, area = hit ? -1 : Infinity; [].forEach.call(tile.querySelectorAll(A[2]), function (n) {
        if (n.tagName === "path" && n.closest(".tr-svg")) { if (near(n, x, y) <= A[3] && !hit) { hit = n; area = 0; } return; }
        var r = n.getBoundingClientRect(); if (!(r.width || r.height) || x < r.left - A[3] || x > r.right + A[3] || y < r.top - A[3] || y > r.bottom + A[3]) return; if (r.width * r.height < area) { area = r.width * r.height; hit = n; } });
      if (!hit) return false; var c = A[0] === "mark" ? ink(hit) : "", i = c ? [].map.call(tile.querySelectorAll(".legend .wg-lk i"), ink).indexOf(c) : -1; out = { kind: A[0], card: A[1], c: c, i: Math.max(0, i) };
      if (A[0] === "mark") {      // whose mark it is, for a colour of its own (step CP1b, point C41): a colour of the legend by the legend's own name, a measure of a combined chart by its place, else the member
        var lk = i >= 0 ? tile.querySelectorAll(".legend .wg-lk")[i] : null, s9 = getComputedStyle(hit), rgb = (/^rgba?\(0, 0, 0, 0\)$/.test(s9.backgroundColor) || hit.ownerSVGElement ? s9.fill === "none" ? s9.stroke : s9.fill : s9.backgroundColor).match(/[\d.]+/g);
        out.who = lk ? lk.getAttribute("data-n") || "" : P.partCol.who(hit, tile); out.leg = !!lk || !!hit.closest(".wg-slice,.wg-key,.wg-cell"); out.at = [].map.call(tile.querySelectorAll(".legend i"), ink).indexOf(c); out.hex = rgb && rgb.length >= 3 ? "#" + rgb.slice(0, 3).map(function (n) { return (Math.round(+n) + 256).toString(16).slice(1); }).join("").toUpperCase() : "";
      }
      return true;
    }); return out;
  }
  // that part lit in its drawing; `p` null puts it out
  function light(tile, p) {
    [].forEach.call(tile.querySelectorAll("[data-lit-part]"), function (n) { n.removeAttribute("data-lit-part"); }); if (!p) return;
    AT.forEach(function (A) { if (A[0] !== p.kind) return; [].forEach.call(tile.querySelectorAll(A[2]), function (n) { if (p.kind !== "mark" || !p.c || ink(n) === p.c) n.setAttribute("data-lit-part", ""); }); });
  }
  return { at: at, light: light, secs: secs, hand: function (id, v, mark) { if (arguments.length > 1) { HAND[id] = v; MARK[id] = mark || null; } return HAND[id] || ""; } };
})();
