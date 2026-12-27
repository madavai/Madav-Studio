// The quick bar at the cells (PORTAL.quickbar; step PV5 of the one table engine; the owner, 23 December 2026: "Quick bar is good. I would say a very
// small floating icon where you can minimize it into a small icon or bring that quick bar back. Try to give quick bar options that are most regularly
// used", and "whatever the right panel offers should be part of that list in the quick bar, so the user can choose"). One small bar with what is used
// most, open in the middle of the page each time a sheet is edited (the owner: "make sure you show the floating toolbar in the center of the screen"); it floats, is dragged anywhere, and its cross makes it one tile of the place's own row of tools (step ER1; round and floating before). **It holds no act, word or icon of its
// own**: what it offers is read from the cards' own rows (`secs`), each button does what its row does and is greyed as its row is, by its row's
// words; so a tile added to a card is offered at once. Nothing here knows a table, a place or a sheet.
//
//   PORTAL.quickbar(host) -> { paint(), settle(), shut(), el }
//     paint()    what is chosen changed, or what it wears: which buttons are lit or greyed, and where the bar stands. No measuring
//     flip()     small, or open again: the tile's press
//     settle()   where the sheet stands changed (its size, the page scrolled): the host's `spot(true)` is asked again
//   host: secs()     the panel's sections as PORTAL.panel.build takes them; one may give `by(fn)`: how an act of it is done (its card opened first), and `pre`: what its entries' names begin with
//         get(k), set(k, v, o)   the panel's own (its `ctx`);  quick()  what the cards say of the bar (PORTAL.tcards `quick`)
//         on()       whether the bar stands now;  spot(fresh) -> { l, r, m, y, under, clear }: the sheet's two edges, the middle of the title's line, the top and the foot of the formula
//                    bar, what is left free on the title's line ([[left, top, right, bottom]]);  held() the place's object for one time of editing: { min (1 small, 0 opened by the reader), at: [x, y] }
//         tile(how)  the place's own tile for it: "small" (it opens the bar), "open" (lit: it makes the bar small), "" (none);  may()  whether there is a bar at all here, typed in or not
//         to(id)     the panel opened at that field;  back()  the keys given to the sheet again
//   What it can hold (step QB2): a row of the panel whole, as one button with its arrow, any of its values as a button of its own, or both; at most 30 buttons, a whole row one of them.
//   Kept on this device by the one rule PORTAL.quickKept (templates/shell/settings.js): { off, ch: { id: 1 | 0 } (what differs from the
//   usual), last: { id: the choice last used } }, never sent.
// Every press goes through `go` of its entry, so a choice shown by pointing (step PV3) has one place to be asked from.
PORTAL.quickbar = (function () {
  "use strict";
  var USUAL = ["f.pt", "f.b", "f.i", "f.fill", "f.c", "bd", "f.al", "mergec", "nf.k:cur", "nf.k:pct", "nf.k:num", "nf.d", "lk:copy", "sum"], EDGE = 8, GAP = 4, TALL = 38, LEAST = 260, MOST = 30;
  var IC = { low: ["M6 9l6 6 6-6"], x: ["M6 6l12 12", "M18 6L6 18"], more: ["M9 6l6 6-6 6"], back: ["M4 12a8 8 0 1 0 2.4-5.7", "M4 4v4h4"], grip: ["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"], gear: ["M4 7h9", "M17 7h3", "M15 5v4", "M4 17h3", "M11 17h9", "M9 15v4"] };
  var FULL = "The bar holds 30. Take one off first.";
  var NOTHING = "There is nothing to set with it for what is chosen.";
  function h(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { if (at[k] == null) return; if (k === "cls") n.className = at[k]; else if (k === "text") n.textContent = at[k]; else n.setAttribute(k, at[k]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
  function drawn(p) { var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.forEach(function (d) { var x = document.createElementNS(NS, "path"); x.setAttribute("d", d); s.appendChild(x); }); return s; }
  function T(t) { var L = PORTAL.shell && PORTAL.shell.lang; return L && L.t ? L.t(t) : t; }
  function tail(r) { return String(r.id || r.key).split("-").pop(); }
  function word(r) { return r.label || r.name; }
  function say(w) { return [].concat(w).map(T).join(": "); }
  function signed(ic, s) { return function () { return h("span", { cls: "qb-pm" }, [pic(ic), h("sup", { text: s, translate: "no" })]); }; }      // a figure's two steps: its drawing with less or more
  function pic(ic, word) { return Array.isArray(ic) ? drawn(ic) : typeof ic === "function" ? ic() : ic && ic.nodeType ? ic : h("span", { cls: "qb-w", text: ic || say(word), translate: "no" }); }

  return function (H) {
    var kept = PORTAL.quickKept, K = kept(), Q = H.quick(), ALL = null, LIST = [], SHOWN = [], el = null, small = false, drawn1 = false, mid = null, more = null, rest = null, gear = null, size = [0, 0], room = -1, card = null, drag = false, seen = false, RO = null, P = H.held();      // small or dragged elsewhere: held until the editing ends, never kept
    function keep() { kept(K); }
    function has(id) { return K.ch && id in K.ch ? !!K.ch[id] : USUAL.indexOf(id) >= 0; }
    function kept1(id) { var v = Q.last(id); return v != null ? v : (K.last || {})[id]; }      // a look is kept once, with the cards' Used lately (step PV2); here what is no look (Merge, Sum), and what a look's button held before that list was there
    function last(e) { var v = kept1(e.id); return e.vals.filter(function (x) { return x.v === v; })[0] || e.vals.filter(function (x) { return x.v === e.first; })[0]; }
    function used(id, v) { if (Q.last(id) !== undefined) return; (K.last = K.last || {})[id] = v; keep(); }

    function away() { if (card) PORTAL.menu.shut(card.el); }      // what leads to the panel leaves it in view

    // ---- what can stand in the bar: the panel's rows read once, in the panel's order. A row of several choices or acts is a group (step QB2): it can stand whole, as one
    // button with its arrow (`k: "pick"`, `vals`), and each of its values by itself (`k: "act"`, `of`: the group's); a row of one thing is that thing alone. `LIST`: the rows, for the gear
    function read() {
      var out = [], twice = {}; LIST = []; H.secs().forEach(function (sec) {
        if (sec.when && !sec.when(H)) return; var by = sec.by ? function (fn) { away(); sec.by(fn); } : function (fn) { fn(); };
        // `name`: the row's id as one button (a choice's own key; a row of acts: "g:" and its own); `l`: its values
        var put = function (r, name, l, o) {
          o = o || {}; var when = r && r.when && !sec.by ? function () { return Q.unfolded(function () { return r.when(H); }); } : null, own = function (id) { if (id.indexOf(Q.key) === 0) id = id.slice(Q.key.length); if (twice[id] && r) id += ":" + tail(r); return id; }, label = o.word || (r && word(r)) || sec.title;
          l = l.filter(function (e) { if (Q.skip.indexOf(e.id) >= 0) return false; e.id = own(e.id); if (twice[e.id]) return false; twice[e.id] = 1; e.t = [].concat(e.word).pop(); if (r) e.grp = word(r); if (e.grp && !o.one && (Q.named.test(e.id) || (r.ctl === "samples" && r.when))) e.word = [e.grp, e.word]; e.sec = sec.title; e.when = when; e.ic = Q.signs[e.id] || e.ic; return true; });
          if (!l.length) return; var g = null; if (l.length > 1) { g = { k: "pick", id: own(name), word: label, t: label, vals: l, sec: sec.title, grp: r && word(r), when: when, many: o.many, one: o.one }; twice[g.id] = 1; if (o.one) l.forEach(function (e) { e.id = g.id + ":" + e.v; e.word = [label, e.t]; e.of = g; e.ic = Q.signs[e.id] || e.ic; }); var f = Q.first[g.id]; g.first = f != null ? f : (l.filter(function (e) { return e.v !== ""; })[0] || l[0]).v; out.push(g); }
          l.forEach(function (e) { out.push(e); }); LIST.push({ sec: sec.title, name: g ? label : l[0].t, whole: g || l[0], vals: g ? l : [] });
        };
        (function walk(rows) { rows.forEach(function (r) {
          var opts = r.opts || [], off = function (k) { return r.off ? r.off(H, k) : ""; }, each = function (fn) { return opts.map(function (o) { var e = fn(o); e.k = "act"; e.v = o[0]; e.word = o[3] || o[1].plain || o[1]; if (e.ic === undefined) e.ic = o[2]; if (!e.off) e.off = function () { return off(o[0]); }; return e; }); };
          if (r.ctl === "line") { walk(r.rows); return; }
          if (r.ctl === "flags" || (r.ctl === "tiles" && r.kind === "many")) put(r, "g:" + tail(r), each(function (o) { return { id: o[0], on: function () { return !!H.get(o[0]); }, go: function () { H.set(o[0], !H.get(o[0])); } }; }), { many: true });
          else if (r.ctl === "samples" || r.ctl === "seg" || (r.ctl === "tiles" && r.kind === "one")) put(r, r.key, each(function (o) { return { id: r.key + ":" + o[0], on: function () { return H.get(r.key) === o[0]; }, go: function () { H.set(r.key, o[0]); } }; }), { one: r.ctl !== "samples" });
          else if ((r.ctl === "tiles" || r.ctl === "words") && r.act) {
            // acts: a choice where every one of them says whether it is worn (the borders, a table's styles), else each by itself
            if (r.on && opts.every(function (o) { return typeof r.on(H, o[0]) === "boolean"; })) put(r, tail(r), each(function (o) { return { id: tail(r) + ":" + o[0], ic: Q.pics[tail(r)] ? function () { return Q.pics[tail(r)](o[0]); } : undefined, worn: Q.pics[tail(r)] ? Q.worn : null, on: function () { return !!r.on(H, o[0]); }, go: function (b) { r.act(H, o[0], b); } }; }), { one: true, word: Q.pics[tail(r)] ? sec.title : null });
            else put(r, "g:" + (sec.pre || "") + tail(r), each(function (o) { return { id: (sec.pre || (r.on ? tail(r) + ":" : "")) + o[0], on: r.on ? function () { return !!r.on(H, o[0]); } : null, go: function (b) { if (Q.to[o[0]]) { away(); H.to(Q.to[o[0]]()); } else by(function () { r.act(H, o[0], b); }); } }; }));
          } else if (r.ctl === "colour") put(r, "", [{ k: "colour", id: r.key, word: word(r), row: r }]);
          else if (r.ctl === "num") put(r, "", [{ k: "step", id: r.key, word: word(r), row: r, pair: Q.pairs[r.key.slice(Q.key.length)] }]);
          else if (r.ctl === "font") put(r, "", [{ k: "act", id: r.key, word: word(r), ic: "Aa", low: true, go: function (b) { fonts(r, b); } }]);
          else if (r.ctl === "button" && typeof r.words === "function") put(r, "", [{ k: "act", id: r.key, word: word(r), ic: null, low: true, go: function (b) { r.act(H, b); } }]);
          else if (r.ctl === "text") put(r, "", [{ k: "act", id: r.key, word: word(r), ic: null, go: function () { away(); H.to(r.id); } }]);
        }); })(sec.rows.filter(Boolean));
        Q.groups.forEach(function (g) { if (g.at === sec.id) put(null, g.id, g.opts.map(function (o) { return { k: "act", v: o[0], id: g.id + ":" + o[0], word: o[1], ic: o[2], on: null, off: function () { return g.off(o[0]); }, go: function (b) { g.go(o[0], b); } }; }), { one: true, word: g.name }); });
      });
      // two of one word: each with its group's name, else its card's, else its first choice; a choice's values say their group's name as they are
      [function (e) { return e.grp; }, function (e) { return e.sec; }, function (e) { return e.vals && e.vals[0].t; }].forEach(function (of, i) { var n = {}, m = {}, L = out.filter(function (e) { return !e.of; }); L.forEach(function (e) { var k = e.sec + "|" + e.word; n[e.word] = (n[e.word] || 0) + 1; m[k] = (m[k] || 0) + 1; }); L.forEach(function (e) { var w = of(e); if (n[e.word] > 1 && w && w !== e.word && !(i === 1 && m[e.sec + "|" + e.word] > 1)) e.word = i < 2 ? [w].concat(e.word) : [].concat(e.word, w); }); });
      return out;
    }
    function fonts(r, b) {
      var L = r.list(H), now = H.get(r.key), w = b.parentNode; if (!PORTAL.shell.fontMenu) return;
      PORTAL.shell.fontMenu(w, b, { id: "qb-font-list", label: r.label, heads: ["The house fonts", "On this device"], now: function () { return now; }, name: function (k) { return k; }, stack: r.stack,
        groups: function () { return { theme: L.theme.map(function (x) { return { k: x.k, name: x.k, hint: x.hint || "" }; }), dev: L.dev.filter(function (k) { return !L.theme.some(function (x) { return x.k === k; }); }).map(function (k) { return { k: k, name: k, hint: "" }; }) }; },
        on: function (k) { return k === now; }, pick: function (k) { H.set(r.key, k); H.back(); } });
    }

    // ---- a button, and the arrow of one with several choices
    function button(e, sub, ic, word, go) {
      var b = h("button", { type: "button", cls: "qb-b", id: "qb-" + e.id.replace(/[^A-Za-z0-9]+/g, "-") + (sub ? "-" + sub : ""), "data-q": e.id }, [pic(ic, word)]); b._say = word;
      b.addEventListener("click", function () { var y = b._no; if (y) { PORTAL.said.say(T(y), { undo: false }); return; } go(b); });
      if (e.low) { b.classList.add("qb-list"); b.appendChild(drawn(IC.low)); b.setAttribute("aria-haspopup", "true"); down(b, function () { b.click(); }); } return b;
    }
    function down(b, fn) { b.addEventListener("keydown", function (e) { if (e.key !== "ArrowDown") return; e.preventDefault(); e.stopPropagation(); fn(); }); }
    function lists(e, main, rows) {      // the small arrow at the right of its button: the other choices as the app's one menu, the one in force ticked
      var a = h("button", { type: "button", cls: "qb-a", id: main.id + "-more", "aria-haspopup": "menu", "aria-expanded": "false", "aria-label": say(e.word), title: say(e.word) }, [drawn(IC.low)]), open = function (keys) {
        if (e.many) { switches(e, main, a, keys); return; }
        PORTAL.menu.open({ by: a, id: main.id + "-list", cls: "qb-menu", label: say(e.word), rows: rows(), back: function () { if (keys) return main; H.back(); return null; } }); };
      a.addEventListener("click", function (v) { open(!v.detail); }); down(a, function () { open(true); }); down(main, function () { open(true); }); return a;
    }
    function switches(e, main, a, keys) {      // a row of switches: the app's one list of values to tick, which stays while several are pressed
      var flip = function (v) { var y = v.off ? v.off() : ""; if (y) { PORTAL.said.say(T(y), { undo: false }); return; } used(e.id, v.v); v.go(main); paint(); }, by = {}; e.vals.forEach(function (v) { by[v.v] = v; });
      PORTAL.ticks.open({ by: a, id: main.id + "-list", cls: "qb-menu", label: say(e.word), list: e.vals.map(function (v) { return [v.v, null, ""]; }), text: function (k) { return T(by[k].t); }, on: function (k) { return !!by[k].on(); }, toggle: function (k) { flip(by[k]); },
        clear: function () { e.vals.forEach(function (v) { if (v.on()) v.go(main); }); paint(); }, back: function () { if (keys) return main; H.back(); return null; } });
    }
    function build(e) {
      var w = h("span", { cls: "qb-i", "data-of": e.id }), b, a, r = e.row; e.el = w; e.paint = null;
      var fresh = function (v, b) { var s = v.id + (v.worn ? v.worn() : ""); if (b._pic === s) return; b._pic = s; b.replaceChildren(pic(v.ic, v.word)); };      // drawn again only where another value stands on it, or what a small picture is drawn from changed
      if (e.k === "act") { b = button(e, "", e.low ? e.ic : null, e.word, e.go); w.appendChild(b); e.paint = function (no) { if (!e.low) fresh(e, b); mark(b, no || (e.off && e.off()), e.on && e.on(), e.word, Q.keys[e.id]); }; }
      if (e.k === "pick") {
        var go = function (v, by) { var y = v.off ? v.off() : ""; if (y) { PORTAL.said.say(T(y), { undo: false }); return; } used(e.id, v.v); v.go(by); paint(); };
        b = button(e, "", null, e.word, function () { go(last(e), b); }); a = lists(e, b, function () { return e.vals.map(function (v) { var y = v.off ? v.off() : ""; return { ic: pic(v.ic, v.word), t: v.t, role: v.on ? "menuitemradio" : "menuitem", on: v.on ? v.on() : null, dim: !!y, title: y || null, at: { "data-v": v.v }, fn: function () { go(v, b); H.back(); } }; }); }); w.appendChild(b); w.appendChild(a);
        e.paint = function (no) { var v = last(e); fresh(v, b); mark(b, no || (v.off && v.off()), v.on && v.on(), e.one ? [].concat(e.word, v.t) : v.word, Q.keys[v.id]); a.disabled = !!no || e.vals.every(function (x) { return x.off && x.off(); }); };
      }
      if (e.k === "colour") {
        // the colour last used, kept by the theme's name where it is one of the theme's, so it follows the theme
        var theme = function () { return r.theme(H); }, hex = function () { var v = kept1(e.id), l = theme(), t = l.filter(function (x) { return x[1] === v; })[0]; return t || (/^#[0-9a-f]{6}$/i.test(v || "") ? [v, "Your colour"] : l.filter(function (x) { return x[1] === "Brand"; })[0] || l[0]); };
        var give = function (x, o) { if (x) used(e.id, x[1] === "Your colour" ? x[0] : x[1]); H.set(r.key, x ? x[0] : "", o); paint(); }, sw = h("span", { cls: "qb-sw" }), ic = Q.inks[e.id];
        b = button(e, "", h("span", { cls: "qb-ink" + (ic ? "" : " qb-fill") }, [ic ? pic(ic) : null, sw]), e.word, function () { give(hex()); });
        a = lists(e, b, function () {
          var s = r.show(H) || {}, now = String(s.hex || "").toUpperCase(), dot = function (c) { return h("i", { cls: "qb-dot", style: "--c:" + c }); }, line = function (c, t, on, fn) { return { ic: dot(c), t: t, role: "menuitemradio", on: on, at: { "data-v": t }, fn: function () { fn(); H.back(); } }; };
          return theme().map(function (x) { return line(x[0], x[1], now === String(x[0]).toUpperCase(), function () { give(x); }); }).concat([line("transparent", "None", !now && s.words === "None", function () { give(null); }), null, { ic: Q.drop, t: "Another colour\u2026", fn: function () { colours(e, r, b, now || hex()[0], give); } }]);
        }); w.appendChild(b); w.appendChild(a);
        e.paint = function (no) { var x = hex(); sw.style.setProperty("--c", x[0]); mark(b, no || (r.off && r.off(H)), false, [].concat(e.word, x[1])); a.disabled = !!(no || (r.off && r.off(H))); };
      }
      if (e.k === "step") {
        var P = e.pair, fix = function (v) { return +v.toFixed(r.dec != null ? r.dec : 2); }, step = function (d) { var v = parseFloat(H.get(r.key)); H.set(r.key, fix(Math.max(r.min, Math.min(r.max, isFinite(v) ? v + d * (r.step || 1) : d < 0 && r.fewer ? r.fewer() : r.start != null ? r.start : r.min)))); paint(); };
        b = button(e, "less", P ? P[0][1] : signed(e.ic, "\u2212"), P ? P[0][0] : [].concat(e.word, "less"), function () { step(-1); }); a = button(e, "more", P ? P[1][1] : signed(e.ic, "+"), P ? P[1][0] : [].concat(e.word, "more"), function () { step(1); }); w.appendChild(b); w.appendChild(a);
        e.paint = function (no) { var v = parseFloat(H.get(r.key)), off = no || (r.off && r.off(H)), n = isFinite(v) ? String(fix(v)) : ""; mark(b, off, false, b._say, n); mark(a, off, false, a._say, n); };
      }
      return w;
    }
    function colours(e, r, by, now, give) {
      var CO = PORTAL.colour, was = H.get(r.key), d = r.def(H); if (!CO || !CO.open) return; var cancel = function () { H.set(r.key, was, { live: true, cancel: true }); };
      CO.open({ value: now, label: say(e.word), theme: r.theme(H), from: by, def: d, ondef: function (x) { cancel(); H.set(r.key, x); paint(); }, oninput: function (x) { H.set(r.key, x, { live: true }); }, ondone: function (x) { give([x, "Your colour"]); H.back(); }, oncancel: cancel });
    }
    // lit, greyed with its reason, and what it says on hover: its word, the choice it holds, its key
    function mark(b, no, on, word, key) {
      var said = say(word) + (key ? " (" + key + ")" : ""), t = no ? said + ". " + T(no) : said; b._no = no || ""; b.classList.toggle("on", !!on); if (on != null) b.setAttribute("aria-pressed", String(!!on));
      if (no) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled"); if (b.title !== t) b.title = t; if (b.getAttribute("aria-label") !== said) b.setAttribute("aria-label", said);
    }

    // ---- the bar itself
    function tool(cls, ic, word, fn) { var b = h("button", { type: "button", cls: "qb-b " + cls, id: "qb-" + cls.slice(3), title: T(word), "aria-label": T(word) }, [ic]); if (fn) b.addEventListener("click", function () { fn(b); }); return b; }
    function draw() {
      if (card) PORTAL.menu.shut(card.el); if (el) el.remove(); el = null; K = kept(); room = -1; SHOWN = []; size = [0, 0]; mid = gear = rest = more = null; H.tile("open"); small = tight();      // its tile stands before the room is measured
      drawn1 = true; if (small) { H.tile("small"); return; }
      var grip = h("span", { cls: "qb-grip", id: "qb-grip", title: T("Drag to put the quick bar anywhere. Press twice to put it back in the middle.") }, [drawn(IC.grip)]); mid = h("div", { cls: "qb-mid" }); rest = h("div", { cls: "qb-rest" });
      hold(grip); grip.addEventListener("dblclick", function () { delete P.at; settle(); });
      more = tool("qb-further", drawn(IC.more), "More", function (b) { card = PORTAL.menu.card({ by: b, cls: "qb-card", id: "qb-card", label: "More", kids: [rest], shut: function () { card = null; } }); }); more.hidden = true;
      gear = tool("qb-gear", drawn(IC.gear), "Choose what the quick bar holds", choose);
      el = h("div", { cls: "qb", id: "qb", role: "toolbar", "aria-label": T("Quick bar") }, [grip, mid, more, h("i"), gear, tool("qb-x", drawn(IC.x), "Make the quick bar small", flip)]);
      fill();
      el.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { e.preventDefault(); H.back(); return; } if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        var l = [].slice.call(el.querySelectorAll("button:not([hidden]):not(:disabled)")), i = l.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); l[(i + (e.key === "ArrowRight" ? 1 : l.length - 1)) % l.length].focus();
      });
      el.addEventListener("mousedown", function (e) { e.preventDefault(); });      // the cell keeps the keys
      document.body.appendChild(el); settle();
    }
    function fill() {      // the buttons ticked, in the panel's order, a thin line where another card begins
      mid.textContent = ""; rest.textContent = ""; ALL = ALL || read(); SHOWN = ALL.filter(function (e) { return has(e.id); }); var was = ""; SHOWN.forEach(function (e) { var w = build(e); w.classList.toggle("qb-new", !!was && was !== e.sec); was = e.sec; mid.appendChild(w); }); wear(); room = -1;      // drawn as they are worn before they are measured
    }
    // what does not fit goes behind the arrow at the end, never on a second row; asked again only when the room or what stands in it changed
    function fit(w) {
      if (!mid || w === room) return; room = w; if (card) PORTAL.menu.shut(card.el); SHOWN.forEach(function (e) { mid.appendChild(e.el); }); more.hidden = true; if (el.offsetWidth <= w) return;
      more.hidden = false; var left = w - (el.offsetWidth - mid.offsetWidth), x0 = mid.offsetLeft, i = 0; while (i < SHOWN.length && SHOWN[i].el.offsetLeft + SHOWN[i].el.offsetWidth - x0 <= left) i++; SHOWN.slice(i).forEach(function (e) { rest.appendChild(e.el); });
    }
    // small by the reader's cross; and, until the reader opened or moved it, where the sheet is too narrow for it to stand in the middle
    function tight() { if (P.min || P.min === 0 || P.at) return !!P.min; var s = H.spot(true); return !!s && !line(s, TALL).title && s.r - s.l < 480; }
    // the middle of the sheet's own width, on the title's line, as wide as what is free on both sides alike; where that is too little, on that line as near the middle as nothing
    // is covered; where the line has no room at all (a narrow sheet), in the middle under the formula bar, on the line of the letters
    function line(s, tall) {
      var c = (s.l + s.r) / 2, y = s.m - tall / 2, a = s.l, z = s.r, w; s.clear.forEach(function (q) { if (q[3] <= y || q[1] >= y + tall) return; if (q[0] + q[2] < 2 * c) a = Math.max(a, q[2] + EDGE); else z = Math.min(z, q[0] - EDGE); });
      w = 2 * Math.min(c - a, z - c); if (y + tall > s.y || z - a < LEAST) return { c: c, y: s.under + GAP, a: s.l, z: s.r, w: s.r - s.l }; return { title: true, c: c, y: y, a: a, z: z, w: w < LEAST ? z - a : w };
    }
    function settle() {
      if (!drawn1 || !seen) { paint(); return; } var s = H.spot(true); if (!s) return; if (tight() !== small) { draw(); return; } if (small) return; if (!size[1]) size = [el.offsetWidth, el.offsetHeight]; var f = line(s, size[1]); fit(Math.min(window.innerWidth - 2 * EDGE, P.at ? Infinity : f.w)); size = [el.offsetWidth, el.offsetHeight]; paint();
    }
    function place(s) {
      var W = window.innerWidth, V = window.innerHeight, x, y, f; if (P.at) { x = P.at[0]; y = P.at[1]; } else { f = line(s, size[1]); x = Math.max(f.a, Math.min(f.c - size[0] / 2, f.z - size[0])); y = f.y; }
      el.style.left = Math.round(Math.max(EDGE, Math.min(x, W - EDGE - size[0]))) + "px"; el.style.top = Math.round(Math.max(EDGE, Math.min(y, V - EDGE - size[1]))) + "px";
    }
    function wear() { SHOWN.forEach(function (e) { e.paint(e.when && !e.when() ? NOTHING : ""); }); }
    function paint() {
      var on = H.on() && !K.off; if (K.off || !H.may()) H.tile(""); else if (drawn1) H.tile(small ? "small" : "open"); if (!on) { seen = false; if (el) { el.hidden = true; if (card) PORTAL.menu.shut(card.el); } return; }
      if (!drawn1) { seen = true; draw(); return; } if (!seen) { seen = true; if (el) el.hidden = false; settle(); return; } if (small) return;
      wear(); if (!drag) place(H.spot());
    }
    // taken hold of by its dots and put anywhere
    function hold(g) {
      g.addEventListener("pointerdown", function (e) {
        if (e.button) return; var r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top, x0 = e.clientX, y0 = e.clientY, moved = false; try { g.setPointerCapture(e.pointerId); } catch (x) {}
        var go = function (v) { if (!moved && Math.hypot(v.clientX - x0, v.clientY - y0) < 4) return; moved = drag = true; el.classList.add("qb-held"); P.at = [v.clientX - dx, v.clientY - dy]; place(); };
        var end = function (v) { ["pointermove", "pointerup", "pointercancel"].forEach(function (k) { g.removeEventListener(k, k === "pointermove" ? go : end); }); drag = false; el.classList.remove("qb-held"); if (moved) { P.at = [parseInt(el.style.left, 10), parseInt(el.style.top, 10)]; settle(); } };
        g.addEventListener("pointermove", go); g.addEventListener("pointerup", end); g.addEventListener("pointercancel", end);
      });
    }
    function flip() { P.min = small ? 0 : 1; draw(); }      // small by its cross or its tile, open again where it last stood
    // the gear (step QB2): everything the panel offers, a row a group under its card's name; at its left the group as one button, then its values, each a button of its own
    function count() { return ALL.filter(function (e) { return has(e.id); }).length; }
    function choose(b) {
      var tick = function (id, on) { K.ch = K.ch || {}; if (on === (USUAL.indexOf(id) >= 0)) delete K.ch[id]; else K.ch[id] = on ? 1 : 0; }, done = function () { keep(); fill(); settle(); marks(); }, all = [], rows = [], over = "", m;
      var put = function (n, e) { n.setAttribute("data-v", e.id); n.tabIndex = -1; n._e = e; n.addEventListener("click", function () { var on = has(e.id); if (!on && count() >= MOST) { PORTAL.said.say(T(FULL), { undo: false }); return; } tick(e.id, !on); done(); stand(n); }); all.push(n); return n; };
      var face = function (e) { var v = e.vals ? last(e) : e, i = Q.inks[e.id]; return v.k === "colour" ? i ? pic(i) : pic(Q.drop) : v.k === "step" ? pic(v.pair ? v.pair[1][1] : v.ic) : pic(v.ic, v.word); };
      var find = h("input", { type: "search", placeholder: T("Search what the panel offers"), "aria-label": T("Search what the panel offers") }), n = h("span", { cls: "qb-of", id: "qb-of", role: "status" }), list = h("div", { cls: "qb-ls" }), none = h("div", { cls: "muted", text: T("No match."), hidden: "" });
      LIST.forEach(function (g) {
        if (g.sec !== over) list.appendChild(PORTAL.menu.row({ head: (over = g.sec) }));
        var t = put(h("button", { type: "button", cls: "qb-t", role: "checkbox" }, [h("i", { cls: "qb-tk" }), h("span", { cls: "qb-fc" }, [face(g.whole)]), h("span", { cls: "qb-nm", text: T(g.name) })]), g.whole);
        var v = g.vals.map(function (e) { return put(h("button", { type: "button", cls: "qb-b", "aria-label": T(e.t) }, [pic(e.ic, e.word)]), e); }), row = h("div", { cls: "qb-g", role: "group", "aria-label": T(g.name) }, [t, v.length ? h("div", { cls: "qb-vs" }, v) : null]); row._t = t; row._v = v; rows.push(row); list.appendChild(row);
      });
      function stand(n) { all.forEach(function (x) { x.tabIndex = x === n ? 0 : -1; }); }
      function marks() {
        var c = count(); n.textContent = T("{n} of 30").replace("{n}", c);
        all.forEach(function (x) { var on = has(x._e.id), no = !on && c >= MOST, one = x.classList.contains("qb-t"), t = no ? T(FULL) : one ? x._e.vals ? T("The whole group, one button") : "" : T(x._e.t); x.setAttribute(one ? "aria-checked" : "aria-pressed", String(on)); x.classList.toggle("on", on); x.title = t; if (no) x.setAttribute("aria-disabled", "true"); else x.removeAttribute("aria-disabled"); });
      }
      function seek() {      // a word finds a group, and a value in its row, which is lit
        var s = find.value.trim().toLowerCase(), hit = function (w) { return !!s && T(w).toLowerCase().indexOf(s) >= 0; }, any = false, head = null;
        [].forEach.call(list.children, function (r) { if (!r._t) { head = r; r.hidden = true; return; } var l = r._v.filter(function (x) { var y = hit(x._e.t); x.classList.toggle("qb-hit", y); return y; }), show = !s || l.length || hit(r.getAttribute("aria-label")) || hit(r._t._e.t); r.hidden = !show; r._hit = l[0]; if (show) { head.hidden = false; any = true; } }); none.hidden = any; stand(first());
      }
      function first() { var r = rows.filter(function (x) { return !x.hidden; })[0]; return r && (r._hit || r._t); }
      find.addEventListener("input", seek); find.addEventListener("keydown", function (e) { var f = e.key === "Enter" || e.key === "ArrowDown" ? first() : null; if (!f) return; e.preventDefault(); e.stopPropagation(); if (e.key === "Enter") f.click(); else f.focus(); });
      list.addEventListener("keydown", function (e) {      // one stop for Tab; the arrows go along a row and from row to row
        var x = e.target, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key], r = x.closest && x.closest(".qb-g"), l, i; if (!d || !r) return; e.preventDefault(); e.stopPropagation();
        if (/Right|Left/.test(e.key)) { l = [r._t].concat(r._v); i = l.indexOf(x); } else { l = rows.filter(function (y) { return !y.hidden; }).map(function (y) { return y._t; }); i = l.indexOf(r._t); }
        x = l[i + d]; if (x) { stand(x); x.focus(); }
      });
      var key = function (w, c, id, fn) { var k = h("button", { type: "button", cls: "chipx" + c, id: id, text: T(w) }); k.addEventListener("click", fn); return k; };
      marks(); stand(all[0]); m = PORTAL.menu.card({ by: b, id: "qb-list", cls: "tks qb-pick", side: "end", label: "Choose what the quick bar holds", focus: window.matchMedia("(pointer:coarse)").matches ? null : "field", kids: [h("div", { cls: "qb-hd" }, [find, n]), list, none,
        PORTAL.menu.row({ ic: IC.back, t: "Back to the usual", id: "qb-usual", stay: true, fn: function () { delete K.ch; delete K.last; delete P.at; done(); } }), h("div", { cls: "popf" }, [key("Clear", " clear", "qb-ls-clear", function () { ALL.forEach(function (e) { tick(e.id, false); }); done(); }), key("Done", "", "qb-ls-done", function () { PORTAL.menu.shut(m.el, true); })])] });
    }
    function again() { K = kept(); settle(); }      // switched off or on in the right click or in Settings
    document.addEventListener("portal.quick", again); window.addEventListener("resize", settle); window.addEventListener("scroll", settle, { passive: true });
    if (window.ResizeObserver && H.el) { RO = new ResizeObserver(settle); RO.observe(H.el); }
    return { paint: paint, settle: settle, flip: flip, shut: function () { document.removeEventListener("portal.quick", again); window.removeEventListener("resize", settle); window.removeEventListener("scroll", settle); if (RO) RO.disconnect(); if (card) PORTAL.menu.shut(card.el); if (el) el.remove(); el = null; H.tile(""); } };
  };
})();
// its words in French and Spanish (as templates/tcards.js hands its own)
PORTAL.shell.lang.more([
  ["Quick bar", "Barre rapide", "Barra rápida"],
  ["Drag to put the quick bar anywhere. Press twice to put it back in the middle.", "Faites glisser la barre rapide où vous voulez. Cliquez deux fois pour la remettre au milieu.", "Arrastre la barra rápida a donde quiera. Pulse dos veces para devolverla al centro."], ["Open the quick bar", "Ouvrir la barre rapide", "Abrir la barra rápida"],
  ["Choose what the quick bar holds", "Choisir le contenu de la barre rapide", "Elegir qué contiene la barra rápida"], ["Make the quick bar small", "Réduire la barre rapide", "Reducir la barra rápida"],
  ["There is nothing to set with it for what is chosen.", "Rien à régler ici pour ce qui est choisi.", "No hay nada que ajustar aquí para lo elegido."], ["{n} of 30", "{n} sur 30", "{n} de 30"], ["The bar holds 30. Take one off first.", "La barre en contient 30. Retirez-en un d’abord.", "La barra tiene 30. Quite uno primero."], ["The whole group, one button", "Tout le groupe, en un bouton", "Todo el grupo, en un botón"], ["Back to the usual", "Revenir à l’habituel", "Volver a lo habitual"], ["Another colour…", "Une autre couleur…", "Otro color…"],
  ["Search what the panel offers", "Chercher dans le panneau", "Buscar en el panel"], ["Smaller words", "Mots plus petits", "Palabras más pequeñas"], ["Larger words", "Mots plus grands", "Palabras más grandes"], ["One decimal fewer", "Une décimale de moins", "Un decimal menos"], ["One decimal more", "Une décimale de plus", "Un decimal más"],
  ["Merge and centre", "Fusionner et centrer", "Combinar y centrar"], ["Your colour", "Votre couleur", "Su color"], ["It opens in the middle while a sheet is edited.", "Elle s’ouvre au milieu pendant la modification d’une feuille.", "Se abre en el centro mientras se edita una hoja."], ["It is off on this device.", "Elle est désactivée sur cet appareil.", "Está desactivada en este dispositivo."], ["The small bar over a sheet that is edited", "La petite barre au-dessus d’une feuille en cours de modification", "La barra pequeña sobre una hoja que se edita"], ["Turn off", "Désactiver", "Desactivar"], ["Turn on", "Activer", "Activar"], ["less", "moins", "menos"], ["more", "plus", "más"]
]);
