// Made by tools/bridge.mjs from apps/bridge/src/carried/handle-sentence-if-plan.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order2 = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
    for (var i2 = 0; i2 < order2.length; i2 += 1) hang(shared, offered, list, order2[i2]);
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

  // packages/ground-counting/src/handle.ts
  function handleRules(ask) {
    var one = ask.one, fin2 = ask.fin, NMOVE = 40, NCHART = 200, KEY = /^[\w-]{1,60}\|[\w-]{1,60}$/;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function r2(v) {
      return Math.round(v * 100) / 100;
    }
    function what(q, o) {
      o = o || {};
      var f = isFinite(+o.f) && +o.f > 0 ? +o.f : 1, mk = ask.marks(o.marks), name = typeof o.name === "function" ? o.name : String, v = {}, total = 0, real = 0, moved = [];
      (q && q.keys || []).forEach(function(k) {
        var x = q.v ? q.v[k] : null;
        if (x == null || !isFinite(+x)) return;
        x = +x;
        var nm = one(name(k)), p = mk[nm] || 0;
        v[k] = x * f * (1 + p / 100);
        total += v[k];
        real += x;
        if (p) moved.push([nm, p]);
      });
      return { v: v, total: total, real: real, moved: moved };
    }
    function moves(m) {
      var out = [];
      (Array.isArray(m) ? m : []).forEach(function(x) {
        if (out.length >= NMOVE || !Array.isArray(x) || x.length !== 3) return;
        var a = one(x[0]), b = one(x[1]), amt = r2(fin2(x[2]));
        if (!a || !b || a === b || !(amt > 0)) return;
        out.push([a, b, amt]);
      });
      return out;
    }
    function poured(v, m) {
      var out = {};
      Object.keys(isObj(v) ? v : {}).forEach(function(k) {
        out[k] = fin2(v[k]);
      });
      moves(m).forEach(function(x) {
        if (out[x[0]] === void 0 || out[x[1]] === void 0) return;
        out[x[0]] = r2(out[x[0]] - x[2]);
        out[x[1]] = r2(out[x[1]] + x[2]);
      });
      return out;
    }
    function pour(m, from, to, amt, v) {
      m = moves(m);
      from = one(from);
      to = one(to);
      amt = r2(fin2(amt));
      if (!from || !to || from === to || !(amt > 0) || !isObj(v) || v[from] === void 0 || v[to] === void 0) return { m: m, got: 0 };
      var left = poured(v, m)[from];
      if (!(left > 0)) return { m: m, got: 0 };
      var got = r2(Math.min(amt, left));
      if (!(got > 0)) return { m: m, got: 0 };
      var last = m[m.length - 1];
      if (last && last[0] === from && last[1] === to) m[m.length - 1] = [from, to, r2(last[2] + got)];
      else {
        if (m.length >= NMOVE) return { m: m, got: 0 };
        m.push([from, to, got]);
      }
      return { m: m, got: got };
    }
    function table(t) {
      var out = {}, n2 = 0;
      if (!isObj(t)) return out;
      Object.keys(t).forEach(function(k) {
        if (n2 >= NCHART || !KEY.test(k)) return;
        var mv = moves(t[k]);
        if (!mv.length) return;
        out[k] = mv;
        n2++;
      });
      return out;
    }
    function under(n2, x, w) {
      n2 = Math.round(fin2(n2));
      w = fin2(w);
      if (n2 < 1 || !(w > 0)) return -1;
      return Math.max(0, Math.min(n2 - 1, Math.floor(fin2(x) / w * n2)));
    }
    return { NMOVE: NMOVE, what: what, moves: moves, pour: pour, poured: poured, table: table, under: under };
  }

  // packages/ground-values/src/handle-marks-person-moved.ts
  function movedMarks() {
    var LIM = [-50, 50], NM = 24;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function one(t) {
      return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    }
    function fin2(v) {
      v = +v;
      return isFinite(v) ? v : 0;
    }
    function pct(v) {
      v = Math.round(+v);
      return isFinite(v) ? Math.max(LIM[0], Math.min(LIM[1], v)) : 0;
    }
    function by(v0, v1) {
      v0 = fin2(v0);
      v1 = fin2(v1);
      return v0 ? pct((v1 / v0 - 1) * 100) : 0;
    }
    function marks(m) {
      var out = {}, n2 = 0;
      if (!isObj(m)) return out;
      Object.keys(m).forEach(function(k) {
        var nm = one(k), p = pct(m[k]);
        if (!nm || !p || n2 >= NM || out[nm] !== void 0) return;
        out[nm] = p;
        n2++;
      });
      return out;
    }
    return { LIM: LIM, NM: NM, one: one, fin: fin2, pct: pct, by: by, marks: marks };
  }

  // packages/ground-words/src/handle-sentence-if-plan.ts
  var fin = function(v) {
    var x = +v;
    return isFinite(x) ? x : 0;
  };
  function handleSays(o) {
    o = o || {};
    var fmt = typeof o.fmt === "function" ? o.fmt : function(v) { return String(Math.round(v)) }, ch = fin(o.total) - fin(o.real);
    if (o.kind === "plan") return "Plan, not data: " + (o.n === 1 ? "1 move" : fin(o.n) + " moves") + " \xB7 the total stays " + fmt(fin(o.total));
    return "What if " + fmt(fin(o.total)) + " \xB7 really " + fmt(fin(o.real)) + ", " + (ch >= 0 ? "+" : "\u2212") + fmt(Math.abs(ch));
  }

  // apps/bridge/src/carried/handle-sentence-if-plan.ts
  var names = { cutHandleSentenceIfPlan: { handleRules: handleRules, handleSays: handleSays, movedMarks: movedMarks } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/handle-sentence-if-plan.ts", "carried": ["cutHandleSentenceIfPlan"], "dropped": [], "where": [] });
})();
