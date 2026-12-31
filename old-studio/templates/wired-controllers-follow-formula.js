// Made by tools/bridge.mjs from apps/bridge/src/carried/wired-controllers-follow-formula.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-formulas/src/wired.ts
  var KINDS = ["slider", "dial", "stepper"];
  var NIN = 5;
  var ID = /^[A-Za-z0-9_-]{1,40}$/;
  var FM = /^=[A-Za-z0-9_.,+\-*\/^()<>=&%" ]{1,200}$/;
  var COLS = ["A1", "B1", "C1", "D1", "E1"];
  var OPS = [["mul", "*", "\xD7"], ["add", "+", "+"], ["sub", "-", "\u2212"], ["div", "/", "\xF7"]];
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function clean(v, ids, self) {
    if (!isObj(v) || typeof v.fm !== "string") return void 0;
    var fm = v.fm.replace(/\s+/g, " ").trim();
    if (!FM.test(fm)) return void 0;
    var ins = (Array.isArray(v["in"]) ? v["in"] : []).filter(function(id, i, a) {
      return typeof id === "string" && ID.test(id) && id !== self && a.indexOf(id) === i && (!Array.isArray(ids) || ids.indexOf(id) >= 0);
    }).slice(0, NIN);
    if (ins.length < 2) return void 0;
    var gw = Math.round(+v.gw);
    if (!(gw >= 0 && gw < ins.length)) gw = 0;
    return { fm: fm, "in": ins, gw: gw };
  }
  function make(op, n) {
    var o = OPS.filter(function(x) {
      return x[0] === op;
    })[0] || OPS[0];
    n = Math.max(2, Math.min(NIN, Math.round(+n) || 2));
    return "=" + COLS.slice(0, n).join(o[1]);
  }
  function opOf(fm, n) {
    var r = "";
    OPS.forEach(function(o) {
      if (!r && make(o[0], n) === String(fm).replace(/\s+/g, "")) r = o[0];
    });
    return r;
  }
  function words(fm, names2) {
    var s = String(fm || "").replace(/^=/, ""), N = Array.isArray(names2) ? names2 : [];
    OPS.forEach(function(o) {
      if (o[1] !== "+") s = s.split(o[1]).join(" " + o[2] + " ");
      else s = s.split("+").join(" + ");
    });
    return s.replace(/\b([A-E])1\b/g, function(m, c) {
      var i = c.charCodeAt(0) - 65;
      return N[i] ? String(N[i]) : m;
    }).replace(/\s+/g, " ").trim();
  }
  function cellOf(v) {
    var n = Math.round(+v * 1e9) / 1e9;
    return { t: isFinite(n) ? n.toFixed(9).replace(/\.?0+$/, "") : "" };
  }
  function value(wf, vals, calc) {
    if (!isObj(wf) || typeof calc !== "function") return NaN;
    var row = (Array.isArray(vals) ? vals : []).slice(0, wf["in"].length).map(cellOf);
    while (row.length < COLS.length) row.push({ t: "" });
    row.push({ fm: wf.fm, t: "" });
    var g = null;
    try {
      g = calc({ rows: [row] });
    } catch (e) {
      g = null;
    }
    var r = g && g[0] && g[0][row.length - 1];
    return r && typeof r.v === "number" && isFinite(r.v) ? r.v : NaN;
  }
  function clamp(c, v) {
    var lo = +c.lo, hi = +c.hi;
    if (!isFinite(v)) return void 0;
    if (isFinite(lo) && v < lo) v = lo;
    if (isFinite(hi) && v > hi) v = hi;
    return c.ck === "stepper" ? Math.round(v) : Math.round(v * 1e6) / 1e6;
  }
  function follow(ctls, moved, at, calc) {
    var L = (Array.isArray(ctls) ? ctls : []).filter(function(c) {
      return isObj(c) && typeof c.id === "string";
    }), by = {}, out = {};
    L.forEach(function(c) {
      by[c.id] = c;
    });
    var now = function(id) {
      return id === moved ? +at : +(by[id] || {}).at;
    };
    L.forEach(function(r) {
      var wf = r.wf;
      if (!isObj(wf) || !Array.isArray(wf["in"])) return;
      if (wf["in"].indexOf(moved) >= 0) {
        var v = clamp(r, value(wf, wf["in"].map(now), calc));
        if (v !== void 0 && v !== +r.at) out[r.id] = v;
        return;
      }
      if (r.id !== moved) return;
      var gid = wf["in"][wf.gw || 0], g = by[gid];
      if (!g) return;
      var lo = +g.lo, hi = +g.hi, aim = +at;
      if (!(isFinite(lo) && isFinite(hi) && hi > lo && isFinite(aim))) return;
      var f = function(x) {
        var vs = wf["in"].map(function(id) {
          return id === gid ? x : now(id);
        });
        return value(wf, vs, calc) - aim;
      };
      var a = lo, b = hi, fa = f(a), fb = f(b), best = Math.abs(fa) <= Math.abs(fb) ? a : b;
      if (isFinite(fa) && isFinite(fb) && fa * fb <= 0) {
        for (var i = 0; i < 60; i++) {
          var m = (a + b) / 2, fm = f(m);
          if (!isFinite(fm)) break;
          if (fa * fm <= 0) {
            b = m;
            fb = fm;
          } else {
            a = m;
            fa = fm;
          }
        }
        best = Math.abs(fa) <= Math.abs(fb) ? a : b;
      }
      var gv = clamp(g, best);
      if (gv !== void 0 && gv !== +g.at) out[gid] = gv;
    });
    return out;
  }
  var wired = { KINDS: KINDS, OPS: OPS, NIN: NIN, clean: clean, make: make, opOf: opOf, words: words, value: value, follow: follow };

  // apps/bridge/src/carried/wired-controllers-follow-formula.ts
  var names = { cutWiredControllersFollowFormula: { wired: wired } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/wired-controllers-follow-formula.ts", "carried": ["cutWiredControllersFollowFormula"], "dropped": [], "where": [] });
})();
