// Made by tools/bridge.mjs from apps/bridge/src/carried/editor-tabletools-formula-typed-said.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-formulas/src/tabletools-formula-typed-said.ts
  function formulaTyped(ask) {
    function says(c, typing) {
      return typing ? c.t || "" : ask.spoken(c.fm) || c.t || "";
    }
    function words(v) {
      v = String(v == null ? "" : v).replace(/\r\n?/g, "\n").trim();
      if (/^=/.test(v)) v = v.replace(/\n+/g, " ");
      return v;
    }
    function into(t, a, v, nf) {
      var c = t.rows[a[0]][a[1]];
      c.t = v.slice(0, /^=./.test(v) ? ask.limits().fm : ask.limits().cell);
      delete c.runs;
      ask.read(c);
      ask.per(c);
      var dated = c.fm && !c.nf && ask.dated(t, a[0], a[1]);
      if (dated) c.nf = { k: "date", p: dated === "dt" ? "dt" : "d" };
      if (c.fm && nf && !c.nf) c.nf = JSON.parse(JSON.stringify(nf));
    }
    var FM_WHY = { "#REF!": "A cell this formula points to is not there.", "#DIV/0!": "This formula divides by nought.", "#NAME?": "This formula uses a name the app does not know.", "#VALUE!": "This formula needs a figure where it finds words.", "#N/A": "This formula found nothing to answer with.", "#NUM!": "This formula's figure is too large to write.", "#CYCLE!": "This formula points back at itself.", "#ERROR!": "This formula cannot be read." };
    function told(c, res, fl, whose) {
      var err = res && res.v && /^#(SPILL|CALC)!$/.test(res.v.e) && ask.why(res.v) + ask.mend(res.v) || res && FM_WHY[res.t] || "", by = fl && fl.by;
      var w = c.fm && c.ff ? 'This formula is not one the app works out. It shows the result the file saved, marked "from the file". Upload a newer file to refresh it.' : res && res.aw && ask.whyAway(res.aw) || res && res.v && res.v.why && ask.whyAway(res.v.why) || err;
      if (by) w = whose();
      else if (!w && fl && fl.box && !fl.old) w = "It fills " + ask.addr(fl.box.r0, fl.box.c0) + " to " + ask.addr(fl.box.r1, fl.box.c1) + ".";
      return { note: w, state: c.fm ? c.ff ? "file" : err ? "err" : "on" : "" };
    }
    return { says: says, words: words, into: into, told: told };
  }

  // packages/ground-values/src/hero-band-kept.ts
  function bandGround(rec, copy) {
    var f = {}, g = rec.g, s = g && Array.isArray(g.s) && g.s.length > 1 ? g.s : null;
    if (s) {
      f.fill = String(s[0].c).toUpperCase();
      f.fill2 = String(s[s.length - 1].c).toUpperCase();
      if (g.k === "rad") f.grad = "rad";
      f.gs = s.map(function(x) {
        var o1 = { p: +x.p || 0, c: String(x.c).toUpperCase() };
        if (+x.a) o1.a = +x.a;
        return o1;
      });
      var ga = ((+g.a || 0) - 90 + 360) % 360;
      if (ga !== 90) f.ga = ga;
    } else if (rec.colour) f.fill = String(rec.colour).toUpperCase();
    var gd = { id: "ground", k: "text", x: 0, y: 0, w: 1, h: 1, paras: [] };
    if (Object.keys(f).length) gd.f = f;
    if (rec.pic && typeof rec.pic.src === "string") {
      gd.pic = copy(rec.pic);
      delete f.fill2;
      delete f.gs;
      delete f.ga;
      delete f.grad;
      if (rec.colour) f.fill = String(rec.colour).toUpperCase();
      if (Object.keys(f).length) gd.f = f;
      else delete gd.f;
    }
    return gd;
  }

  // apps/bridge/src/carried/editor-tabletools-formula-typed-said.ts
  var names = { cutEditorTabletoolsFormulaTypedSaid: { bandGround: bandGround, formulaTyped: formulaTyped } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/editor-tabletools-formula-typed-said.ts", "carried": ["cutEditorTabletoolsFormulaTypedSaid"], "dropped": [], "where": [] });
})();
