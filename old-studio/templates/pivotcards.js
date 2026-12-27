// The right panel's cards of a pivot table (PORTAL.pivotCards; step PT1b; the owner, 23 December 2026: "when a user selects a pivot table, the
// right panel gives this capability for the user to play with the pivot table"; "drag, drop, click options. The user should not use their brain";
// "Same design theme as the right panel in the data source"). Values and functions only: every card is a section of the one panel in the form of
// the data source's (`form: "top"`), every row a row of PORTAL.panel (tiles, the boxes of PORTAL.fieldBoxes, a figure, a short choice); nothing is
// drawn here but the sentence. What may stand where and what a move makes of a part is the pivot's own rule (PORTAL.pivot `why`, `move`, `out`):
// a drag, a press and the keys ask the same one. Every act sets the pivot's one value `pv` through the place's own doorway (`ctx.set`), so it is
// one step of the one Undo on a dashboard, on a slide and in the window "A new chart" alike. The part in hand is a visit's, never kept.
//
//   secs(X, old) -> the sections of a pivot's options: the sentence, Fields, Where they stand, the part in hand, Start from, then the option cards
//                   of before with what the boxes now say taken out of them (each option keeps a place: `PLACE` says where)
//     X: what the engine says of the data (widgets/pivots.js `pvCards`): id, pv, K, fields [{ k, label, kind, n, years, days, adds, v }], days,
//        members(e) -> { keys, own, name(k) }
//   PLACE: where each option row of a pivot made before this step stands now (its own key still, or the card that says it)
// Read after the first screen, before the panel (templates/shell.html, the script `shell-boxes`); never in a downloaded file.
PORTAL.pivotCards = (function () {
  "use strict";
  var P = PORTAL, HAND = {};
  var IC = { word: ["M6 6h12", "M12 6v12"], day: ["M5 6h14v14H5z", "M5 10h14", "M9 4v4", "M15 4v4"], fig: ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M4 15h16"], own: ["M17 5H7l6 7-6 7h10"],
    f: ["M4 5h16l-6 7v6l-4 2v-8z"], c: ["M6 4v16", "M12 4v16", "M18 4v16"], r: ["M4 6h16", "M4 12h16", "M4 18h16"], v: ["M17 5H7l6 7-6 7h10"], table: ["M4 5h16v14H4z", "M4 10h16", "M10 5v14"],
    up: ["M12 19V5", "M6 11l6-6 6 6"], down: ["M12 5v14", "M6 13l6 6 6-6"], pick: ["M4 7l2 2 3-4", "M12 7h8", "M4 15l2 2 3-4", "M12 15h8"], out: ["M6 6l12 12", "M18 6L6 18"],
    place: ["M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11z", "M12 8a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"], time: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 8v4l3 2"], best: ["M12 4l2.400 5 5.600.600-4.200 3.800 1.200 5.600L12 16.200 6.900 19l1.200-5.600L4 9.600l5.600-.600z"], two: ["M5 17V9", "M10 17V5", "M15 17v-6", "M20 17V8"] };
  var AGI = { sum: "\u03a3", avg: "x\u0304", count: "#", diff: "\u2260", min: "\u2193", max: "\u2191", med: "\u00bd", sd: "\u03c3" };
  var SHI = { "": "12", row: "\u2192%", col: "\u2193%", tot: "%", par: "(%)", run: "\u03a3\u2192", rup: "\u03a3%", dif: "\u00b1", pdf: "\u00b1%", rank: "1st", rnk: "1\u2191", idx: "\u00d7" };
  // where each option row of a pivot made before this step stands now: its own key (a row as before) or the card that says it
  var PLACE = { m: "pvw", "more.0.m": "pvw", "more.add": "pvf", "dim.0": "pvw", "dim.1": "pvw", "dim.add": "pvf", split: "pvw", top: "pvp", pas: "pvp" };
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function tipOf(name, app) { var L = P.shell && P.shell.lang, s = (app ? T(name) : name) + ": press it, or drag it into a box"; return L && L.say ? L.say(s, app ? T(name) : name) : s; }      // a column's name as it is written (step LN1)
  function h(tag, at, kids) { var n = document.createElement(tag), k; for (k in at || {}) { if (at[k] == null || at[k] === false) continue; if (k === "text") n.textContent = at[k]; else if (k === "cls") n.className = at[k]; else n.setAttribute(k, at[k]); } (kids || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }
  // a ready pivot drawn small: its first three rows with their real figures (the engine hands them, `X.peek`), else its sign
  function small(lines, paths) {
    if (lines.length) return h("span", { cls: "pc-peek", translate: "no" }, lines.map(function (l) { return h("span", {}, [h("i", { text: l[0] }), h("b", { text: l[1] })]); }));
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); paths.forEach(function (d) { var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); s.appendChild(p); }); return s;
  }
  function glyph(t) { return function () { return h("b", { cls: "fb-g", translate: "no", text: t }); }; }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }

  function secs(X, old) {
    var PV = P.pivot, PE = P.periods, F = {}, CTX = null, NOW = null; X.fields.forEach(function (f) { F[f.k] = f; });
    function label(k) { return (F[k] || {}).label || k; }
    function fname(e) { var l = label(e.k), n = PV.fieldName(e, l); return n === l || n.indexOf(l + ", ") ? n : l + n.slice(l.length).split(", ").map(function (w) { var s = /^in steps of (.+)$/.exec(w); return s ? T("in steps of") + " " + s[1] : T(w); }).join(", "); }      // "Order date, trimestre": the name as written, the app's words in the reader's language (the reviewer's F80)
    function named(x) { return x.uname ? X.fields.filter(function (f) { return f.v && f.v.uname === x.uname && f.v.m === x.m; })[0] : null; }
    function vname(x) {
      var base = x.k ? label(x.k) : label(x.m) + (x.per ? " / " + label(x.per) : x.op ? " " + { sub: "\u2212", mul: "\u00d7", pct: "%" }[x.op] + " " + label(x.mb) : ""), n = PV.valueName(x, base); if (x.uname) return n;
      var sh = x.as ? PV.SHOWS.filter(function (a) { return a[0] === x.as; })[0] : null, as = sh ? n.length - sh[1].length - 2 : -1, head = as < 0 ? n : n.slice(0, as), ag = x.k ? x.ag || "count" : x.ag || "", way = { avg: "Average of", count: "Count of", diff: "Different", min: "Smallest", max: "Largest", med: "Middle\u2060", sd: "Spread of" }[ag];
      if (way && T(way) !== way) head = T(way) + " " + base;      // the way in the reader's language, the name as written
      return head + (as < 0 ? "" : ", " + T(n.slice(as + 2)));
    }
    function kindOf(k) { return X.K.day(k) ? "day" : X.K.dim(k) ? "word" : "fig"; }
    function partIc(box, e) { return IC[box === "v" ? (e.k ? "word" : X.K.fig(e.m) ? "fig" : "own") : kindOf(e.k)]; }
    // whether a value adds up, so that a share of it says something: a count and a sum do; an average, a smallest, a rate do not
    function adds(x) { if (x.k) return x.ag !== "diff"; if (x.ag && x.ag !== "sum" && x.ag !== "count") return false; if (x.per || x.op === "pct") return false; var f = named(x) || F[x.m]; return !f || f.adds !== false; }
    var SHARE = { row: 1, col: 1, tot: 1, par: 1, rup: 1, idx: 1 };
    function kept(e) { var M = X.members(e), ks = M.keys.filter(function (k) { return e.out.indexOf(k) < 0; }); return ks.length > 2 ? T(ks.length + " kept") : ks.map(M.name).join(", ") || T("none"); }
    // the members a part keeps, in words ("Online"; "3 kept"): what the sentence and its chip say of a filter. The largest only and at least are
    // said by the part's card and by the table's own note, never here (a pivot kept before keeps its twelve across without a word)
    function only(e) { return (e.out || []).length ? kept(e) : ""; }
    function inUse(pv, k) { var f = F[k]; return pv.r.concat(pv.c, pv.f).some(function (e) { return e.k === k; }) || pv.v.some(function (x) { return f && f.v ? x.uname === f.v.uname && x.m === f.v.m : x.k === k || (x.m === k && !x.uname); }); }

    // the rows of the cards, made as a panel asks for them: `io` is the place's (PORTAL.optRows: now, pre, id, menu)
    function make(io) {
      var KEY = io.pre + "pv", HKEY = io.pre + "pv.hand", id = function (n) { return io.id("pv-" + n); };
      function now() { var r = io.now("pv"); return PV.clean((r && r.v) || X.pv, X.K); }
      NOW = now;
      function put(ctx, p2) { (ctx || CTX).set(KEY, p2); }
      function hand(pv) { var m = /^([frcv]):(\d+)$/.exec(HAND[X.id] || ""); pv = pv || now(); return m && pv[m[1]][+m[2]] ? { box: m[1], ix: +m[2], e: pv[m[1]][+m[2]] } : null; }
      function what(w) { if (w.field != null) return { field: F[w.field] || { k: w.field, kind: "own" } }; var m = /^([frcv]):(\d+)$/.exec(w.id || ""); return m ? { box: m[1], ix: +m[2] } : { box: w.box, ix: w.ix }; }
      function why(w, box) { return T(PV.why(now(), what(w), box, X.K, X.days)); }
      function move(ctx, w, box, at) { var m = PV.move(now(), what(w), box, at, X.K, X.days); if (m.why) { if (ctx.say) ctx.say(T(m.why)); return false; } HAND[X.id] = box + ":" + m.ix; put(ctx, m.pv); return true; }
      function edit(ctx, fn) { var pv = now(), H = hand(pv); if (!H) return; var p2 = copy(pv); fn(p2[H.box][H.ix], p2, H); put(ctx, p2); }
      function seen(ctx) { CTX = ctx; return now(); }
      function isV(c) { var H = hand(seen(c)); return !!H && H.box === "v"; }
      function isF(c, kind, boxes) { var H = hand(seen(c)); return !!H && H.box !== "v" && (!kind || kindOf(H.e.k) === kind) && (!boxes || boxes.indexOf(H.box) >= 0); }
      function mine(key, get, set) { return { key: io.pre + "pv." + key, get: function () { var H = hand(); return get(H ? H.e : null, now()); }, set: function (v, o) { if (o && (o.live || o.cancel)) return; edit(CTX, function (e, p2) { set(e, v, p2); }); } }; }
      return {
        say: [{ ctl: "custom", key: io.pre + "pv.say", wide: true, say: false, make: function (ctx, paint) {
          var p = h("p", { cls: "pc-say", id: id("say") });
          paint(function () { var parts = PV.says(seen(ctx), { field: fname, value: vname, only: only, words: function (w) { return T(w); }, num: X.num, own: X.own, cuts: function (e) { try { return X.members(e).keys.length > e.top; } catch (x) { return true; } } }), sig = JSON.stringify(parts); if (p._s === sig) return; p._s = sig; p.textContent = ""; parts.forEach(function (x) { p.appendChild(x[1] ? h("b", { translate: "no", text: x[0] }) : h("span", { text: x[0] })); }); });
          return p; } }],
        fields: [{ ctl: "tiles", id: id("fields"), key: io.pre + "pv.fields", name: "Fields", kind: "acts", cols: 4, drag: true, tall: 3, owns: function (k) { return !(F[k] || {}).app; },
          finds: X.fields.length > 8 ? { label: "Find a field", place: T("Find a field"), words: function (k) { return [label(k), T(label(k))]; }, said: function (n) { return n ? [[String(n), true], [n === 1 ? "field found" : "fields found"]] : [["No field by that word."]]; } } : null,
          opts: X.fields.map(function (f) { return [f.k, f.label, IC[f.kind], function () { return tipOf(f.label, f.app); }]; }),
          on: function (ctx, k) { return inUse(seen(ctx), k); },
          act: function (ctx, k, b) {
            io.menu(b, KEY, { label: T("Where it goes"), rows: [{ head: T("Where it goes") }].concat(PV.BOXES.slice().reverse().map(function (x) { var w = why({ field: k }, x[0]); return { t: T(x[1]), s: T(x[2]), dim: !!w, title: w || null, fn: function () { if (w) { if (ctx.say) ctx.say(w); return; } move(ctx, { field: k }, x[0], null); } }; })) });
          } }],
        boxes: [{ ctl: "boxes", id: id("boxes"), key: HKEY, name: "Where they stand", say: false, get: function () { return HAND[X.id] || ""; }, set: function (v) { HAND[X.id] = v; },
          boxes: PV.BOXES.map(function (b) { return [b[0], b[1], b[2], IC[b[0]]]; }), empty: "Drop a field here",
          items: function (ctx, box) { return seen(ctx)[box].map(function (e, i) { var o = box !== "v" ? only(e) : ""; return { id: box + ":" + i, t: (box === "v" ? vname(e) : fname(e)) + (o ? ": " + o : ""), own: true, icon: partIc(box, e) }; }); },
          hand: function () { return HAND[X.id] || ""; },
          press: function (ctx, box, pid) { ctx.set(HKEY, HAND[X.id] === pid ? "" : pid); },
          can: function (ctx, w, box) { return why(w, box); },
          put: function (ctx, w, box, at) { return move(ctx, w, box, at) ? HAND[X.id] : ""; },
          out: function (ctx, box, pid) { var m = what({ id: pid }), H = hand(); if (H && H.box === m.box) HAND[X.id] = H.ix === m.ix ? "" : H.box + ":" + (H.ix > m.ix ? H.ix - 1 : H.ix); put(ctx, PV.out(now(), m.box, m.ix)); } }],      // the part in hand stays in hand where another is taken out
        part: [
          { ctl: "tiles", id: id("ag"), key: io.pre + "pv.ag", label: "Work it out as", kind: "acts", cols: 4, opts: PV.AGS.map(function (a) { return [a[0], a[0] === "med" ? "Middle\u2060" : a[1], glyph(AGI[a[0]])]; }), when: isV,
            on: function (ctx, k) { var H = hand(seen(ctx)), x = H && H.e; if (!x) return false; return x.k ? (x.ag || "count") === k : !x.op && !x.per && X.K.fig(x.m) ? (x.ag || "sum") === k : false; },
            off: function (ctx, k) { var H = hand(), x = H && H.e; if (!x) return ""; if (x.k) return k === "count" || k === "diff" ? "" : T("A grouping is counted: how many rows, or how many different ones."); return !x.op && !x.per && X.K.fig(x.m) ? "" : T("This measure is worked out by its own rule, the same for every total."); },
            act: function (ctx, k) { edit(ctx, function (x) { if (k === (x.k ? "count" : "sum")) delete x.ag; else x.ag = k; if (SHARE[x.as] && !adds(x)) delete x.as; }); } },      // a share of what no longer adds up is shown as it is
          { ctl: "tiles", id: id("as"), key: io.pre + "pv.as", label: "Show it as", kind: "acts", cols: 4, opts: PV.SHOWS.map(function (a) { return [a[0] || "is", a[1], glyph(T(SHI[a[0]]))]; }), when: isV,
            on: function (ctx, k) { var H = hand(seen(ctx)); return !!H && (H.e.as || "is") === k; },
            off: function (ctx, k) { var pv = now(), H = hand(pv), x = H && H.e; if (!x || k === "is") return ""; if ({ run: 1, rup: 1, dif: 1, pdf: 1 }[k] && !pv.c.length) return T("Needs a field in Columns: it runs along them."); if (SHARE[k] && !adds(x)) return T("A share needs a figure that adds up: this one does not."); return ""; },
            act: function (ctx, k) { edit(ctx, function (x) { if (k !== "is") x.as = k; else delete x.as; }); } },
          { ctl: "tiles", id: id("g"), key: io.pre + "pv.g", label: "Group its days by", kind: "acts", cols: 4, opts: X.days.map(function (g) { return [g, PE.word(g), glyph(T(PE.word(g)).charAt(0))]; }), when: function (c) { return isF(c, "day"); },
            on: function (ctx, k) { var H = hand(seen(ctx)); return !!H && (H.e.g || "m") === k; },
            off: function (ctx, k) { var pv = now(), H = hand(pv); if (!H || (H.e.g || "m") === k) return ""; if (PE.offers(X.K.day(H.e.k) === "d").indexOf(k) < 0) return T("This date holds months alone: its days are not in the file."); return (H.box === "f" ? pv.f : pv.r.concat(pv.c)).some(function (e) { return e !== H.e && e.k === H.e.k && (e.g || "m") === k; }) ? T("It already stands by that.") : ""; },
            act: function (ctx, k) { edit(ctx, function (e) { e.g = k; }); } },
          Object.assign({ ctl: "num", big: "typed", id: id("w"), label: "In steps of", none: true, min: 0, dec: 2, step: 1, place: T("As fits"), when: function (c) { return isF(c, "fig"); } }, mine("w", function (e) { return e && e.w != null ? e.w : null; }, function (e, v) { if (v == null || v === "" || !(+v > 0)) delete e.w; else e.w = +v; })),
          { ctl: "tiles", id: id("top"), key: io.pre + "pv.top", label: "Keep", kind: "acts", cols: 4, opts: [["all", "All", glyph("\u2217")], ["3", "Top 3", glyph("3")], ["5", "Top 5", glyph("5")], ["10", "Top 10", glyph("10")]], when: function (c) { return isF(c, "", ["r", "c"]); },
            on: function (ctx, k) { var pv = seen(ctx), H = hand(pv); return !!H && String(H.e.top || "all") === k && !(k === "all" && pv.cut && H.box === "r"); },
            off: function (ctx, k) { return k !== "all" && !now().v.length ? T("Put a figure in Values first: the largest are the largest by it.") : ""; },
            under: function () { var pv = now(), H = hand(pv); return H && H.box === "r" && pv.cut ? "It keeps its " + pv.cut + " largest combinations of all its rows, as it was made. A choice here replaces that." : ""; },
            act: function (ctx, k) { edit(ctx, function (e, p2, H) { if (k !== "all") e.top = +k; else delete e.top; if (H.box === "r") delete p2.cut; }); } },
          Object.assign({ ctl: "num", big: "typed", id: id("min"), label: "Or those of at least", none: true, dec: 2, step: 1, place: T("None"), when: function (c) { return isF(c, "", ["r", "c"]); } }, mine("min", function (e) { return e && e.min != null ? e.min : null; }, function (e, v, p2) { if (v == null || v === "" || !isFinite(+v)) delete e.min; else { e.min = +v; delete p2.cut; } })),
          Object.assign({ ctl: "seg", id: id("rest"), label: "All others", opts: [["1", "In one row"], ["0", "Left out\u2060"]], line: "Left out, they still count in every total.", when: function (c) { var H = hand(seen(c)); return isF(c, "", ["r", "c"]) && !!H && (!!H.e.top || H.e.min != null); } }, mine("rest", function (e) { return e && e.rest === 0 ? "0" : "1"; }, function (e, v) { if (v === "0") e.rest = 0; else delete e.rest; })),
          { ctl: "tiles", id: id("to"), key: io.pre + "pv.to", label: "Move it to", kind: "acts", cols: 4, opts: PV.BOXES.map(function (b) { return [b[0], b[1], IC[b[0]]]; }),
            on: function (ctx, k) { var H = hand(seen(ctx)); return !!H && H.box === k; },
            off: function (ctx, k) { var H = hand(); return !H || H.box === k ? "" : why({ box: H.box, ix: H.ix }, k); },
            act: function (ctx, k) { var H = hand(); if (H && H.box !== k) move(ctx, { box: H.box, ix: H.ix }, k, null); } },
          { ctl: "tiles", id: id("do"), key: io.pre + "pv.do", label: "In its box", kind: "acts", cols: 4, opts: [["up", "Earlier", IC.up], ["down", "Later", IC.down], ["pick", "Choose which", IC.pick], ["out", "Take it out", IC.out]], on: function () { return null; },
            off: function (ctx, k) { var pv = now(), H = hand(pv); if (!H) return ""; return k === "up" && !H.ix ? T("It stands first.") : k === "down" && H.ix === pv[H.box].length - 1 ? T("It stands last.") : k === "pick" && H.box === "v" ? T("A value has no members to choose from: filter by a field.") : ""; },
            act: function (ctx, k, b) {
              var pv = now(), H = hand(pv); if (!H) return;
              if (k === "out") { HAND[X.id] = ""; put(ctx, PV.out(pv, H.box, H.ix)); return; }
              if (k === "up" || k === "down") { move(ctx, { box: H.box, ix: H.ix }, H.box, H.ix + (k === "up" ? -1 : 1)); return; }
              var M = X.members(H.e), outs = function () { var H2 = hand(); return (H2 && H2.e.out) || []; }, set = function (o2) { edit(ctx, function (e) { if (o2.length && o2.length < M.keys.length) e.out = o2; else delete e.out; }); };
              P.ticks.open({ by: b, id: "ed-menu", cls: "ed-menu", label: "Choose which: " + fname(H.e), many: label(H.e.k).toLowerCase() + " values", own: M.own, none: T("Nothing to choose from."), list: M.keys.map(function (k2) { return [k2, null, M.name(k2)]; }),
                on: function (k2) { var o = outs(); return o.length > 0 && o.indexOf(k2) < 0; },
                toggle: function (k2) { var o = outs(); set(!o.length ? M.keys.filter(function (y) { return y !== k2; }) : o.indexOf(k2) >= 0 ? o.filter(function (y) { return y !== k2; }) : o.concat([k2])); }, clear: function () { set([]); }, open: function (m) { return io.menu(b, KEY, m); } });
            } }],
        ready: [{ ctl: "tiles", id: id("ready"), key: io.pre + "pv.ready", name: "Start from", kind: "acts", cols: 2, opts: READY.map(function (r) { return [r.id, r.name, function () { return peek(r); }]; }),
          on: function (ctx, k) { var r = READY.filter(function (x) { return x.id === k; })[0], pv = seen(ctx); return !!r && JSON.stringify([r.pv.r, r.pv.c, r.pv.v]) === JSON.stringify([pv.r, pv.c, pv.v]); },
          act: function (ctx, k) { var r = READY.filter(function (x) { return x.id === k; })[0]; if (!r) return; HAND[X.id] = ""; var p2 = copy(r.pv), was = now(); ["lay", "tot", "sub"].forEach(function (n) { if (was[n] != null) p2[n] = was[n]; }); put(ctx, p2); } }],
        look: [
          Object.assign({ ctl: "seg", id: id("lay"), label: "Row fields", opts: [["", "One column"], ["side", "Side by side"]] }, whole("lay", function (pv) { return pv.lay || ""; }, function (p2, v) { if (v) p2.lay = v; else delete p2.lay; })),
          Object.assign({ ctl: "seg", id: id("tot"), label: "Totals", opts: [["1", "Shown"], ["0", "Hidden"]] }, whole("tot", function (pv) { return pv.tot === 0 ? "0" : "1"; }, function (p2, v) { if (v === "0") p2.tot = 0; else delete p2.tot; })),
          Object.assign({ ctl: "seg", id: id("sub"), label: "Sub-totals", opts: [["1", "Shown"], ["0", "Hidden"]], when: function () { var pv = now(); return pv.r.length > 1 || pv.c.length > 1; } }, whole("sub", function (pv) { return pv.sub === 0 ? "0" : "1"; }, function (p2, v) { if (v === "0") p2.sub = 0; else delete p2.sub; })),
          Object.assign({ ctl: "seg", id: id("xv"), label: "Further values", opts: [["", "Each column"], ["tot", "Total only"]], when: function () { var pv = now(); return pv.c.length > 0 && pv.v.length > 1; } }, whole("xv", function (pv) { return pv.xv || ""; }, function (p2, v) { if (v) p2.xv = v; else delete p2.xv; })),
          Object.assign({ ctl: "seg", id: id("st"), label: "It starts", opts: [["", "All open"], ["shut", "All shut"]], when: function () { return now().r.length > 1; } }, whole("st", function (pv) { return pv.st || ""; }, function (p2, v) { if (v) p2.st = v; else delete p2.st; delete p2.op; }))]
      };
      function whole(key, get, set) { return { key: io.pre + "pv." + key, get: function () { return get(now()); }, set: function (v) { var p2 = copy(now()); set(p2, v); put(CTX, p2); } }; }
    }
    function peek(r) { var l = []; try { l = X.peek ? X.peek(r.pv, r.id === "two") || [] : []; } catch (e) {} return small(l, IC[r.id] || IC.table); }      // (year on year: its years, so that it does not look like By place)
    var READY = PV.ready(X.fields.filter(function (f) { return !f.v; })), made = typeof WeakMap === "function" ? new WeakMap() : null;
    function rowsOf(part) { return function (io) { var m = made && made.get(io); if (!m) { m = make(io); if (made) made.set(io, m); } return m[part]; }; }
    function own(k, part, v) { return { k: k, label: "", kind: "own", v: v, rows: rowsOf(part) }; }
    function partNow() { var pv = NOW ? NOW() : PV.clean(X.pv, X.K), m = /^([frcv]):(\d+)$/.exec(HAND[X.id] || ""); return m && pv[m[1]][+m[2]] ? { box: m[1], e: pv[m[1]][+m[2]] } : null; }
    var mineSecs = [
      { id: "pvs", title: "Pivot table", icon: IC.table, form: "top", summary: false, open: true, rows: [own("pv", "say", X.pv)] },
      { id: "pvf", title: "Fields", icon: IC.r, form: "top", summary: false, open: true, rows: [own("pv.f", "fields")] },
      { id: "pvw", title: "Where they stand", icon: IC.c, form: "top", summary: false, open: true, rows: [own("pv.w", "boxes")] },
      { id: "pvp", title: function () { var H = partNow(); return H ? (H.box === "v" ? vname(H.e) : fname(H.e)) : T("The part in hand"); }, icon: IC.pick, form: "top", open: true,
        summary: function () { var H = partNow(), b = H && PV.BOXES.filter(function (x) { return x[0] === H.box; })[0]; return b ? T("in " + b[1]) : ""; }, when: function () { return !!partNow(); }, rows: [own("pv.p", "part")] }];
    // how the table stands, a card of the pivot's own in the panel's one form: each choice under its name, as wide as the card, so that no word is cut in any language (the reviewer's F76)
    mineSecs.push({ id: "pvl", title: "Layout", icon: IC.table, form: "top", summary: false, fold: true, rows: [own("pv.l", "look")] });
    if (READY.length) mineSecs.push({ id: "pvg", title: "Start from", icon: IC.best, form: "top", summary: false, fold: true, rows: [own("pv.g", "ready")] });
    // the option cards of before: what the boxes say now leaves them (PLACE), every other row stays where it stood
    var gone = function (k) { return /^(m|split|top|pas|more\.\d+\.m|more\.add|dim\.\d+|dim\.add)$/.test(k); };
    var rest = (old || []).map(function (s) {
      var o = Object.assign({}, s, { rows: s.rows.filter(function (r) { return !gone(r.k); }) });
      if (s.id === "what" || s.id === "by") o.fold = true;      // their names stay ("What it counts": a measure of its own; "Grouped by": how many, how many shown, the order, a filter on the tile)

      return o;
    });
    return mineSecs.concat(rest);
  }
  return { secs: secs, PLACE: PLACE, hand: function (id, v) { if (arguments.length > 1) HAND[id] = v; return HAND[id] || ""; } };
})();
