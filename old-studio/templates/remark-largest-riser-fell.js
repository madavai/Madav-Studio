// Made by tools/bridge.mjs from apps/bridge/src/carried/remark-largest-riser-fell.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/remark.ts
  function remarkRules(ask) {
    var KINDS = ["half", "big", "rise", "fall"];
    var F0 = {
      remHalf: "{n} alone is more than half of {t}: {p}.",
      remBig: "{n} is the largest of {t}: {v}, {p} of the whole.",
      remRise: "{n} rose fastest in {t}: up {p} in {m}, from {a} to {b}.",
      remFall: "{n} fell the most in {t}: down {p} in {m}, from {a} to {b}."
    };
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function num(v) {
      return typeof v === "number" && isFinite(v) ? v : null;
    }
    function txt2(v, n) {
      return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120);
    }
    function fill(fr, map) {
      return String(fr || "").replace(/\{(\w+)\}/g, function(m, k) {
        return map[k] != null ? String(map[k]) : "";
      });
    }
    function pct(x, lang) {
      var n = Math.round(Math.abs(x) * 100);
      return lang === "fr" ? n + "\xA0%" : n + "%";
    }
    function frame(o, k) {
      var f = o && isObj(o.frames) ? o.frames[k] : "";
      return typeof f === "string" && f ? f : F0[k];
    }
    function whole2(r, nm) {
      if (nm) {
        var w = num(r.w);
        if (w != null) return [w, txt2(r.ws != null ? r.ws : r.w, 40)];
      }
      var v = Array.isArray(r.v) ? num(r.v[r.v.length - 1]) : null;
      return v == null ? [null, ""] : [v, txt2(Array.isArray(r.s) ? r.s[r.s.length - 1] : v, 40)];
    }
    function one(t, o) {
      var F = t && isObj(t.F) ? t.F : null, out = [];
      if (!F || !Array.isArray(F.rows)) return out;
      var lang = o && o.lang, months = Array.isArray(F.months) ? F.months : [], nm = months.length, name2 = txt2(t.name, 80) || txt2(F.m, 80);
      var rows = F.rows.filter(function(r) {
        return isObj(r) && txt2(r.n, 80);
      });
      if (rows.length < 2) return out;
      var ws = rows.map(function(r) {
        return whole2(r, nm);
      }), tot = 0;
      ws.forEach(function(w) {
        if (w[0] != null && w[0] > 0) tot += w[0];
      });
      var all = F.all && num(F.all.v);
      if (all != null && all > tot) tot = all;
      var bi = -1;
      ws.forEach(function(w, i) {
        if (w[0] != null && (bi < 0 || w[0] > ws[bi][0])) bi = i;
      });
      if (bi >= 0 && tot > 0 && ws[bi][0] > 0) {
        var sh = ws[bi][0] / tot, n0 = txt2(rows[bi].n, 80);
        if (sh > 0.5) out.push({ id: t.id, part: n0, kind: "half", said: fill(frame(o, "remHalf"), { n: n0, t: name2, p: pct(sh, lang), v: ws[bi][1] }) });
        else out.push({ id: t.id, part: n0, kind: "big", said: fill(frame(o, "remBig"), { n: n0, t: name2, p: pct(sh, lang), v: ws[bi][1] }) });
      }
      if (nm >= 2) {
        var L = nm - 1, mn = txt2(Array.isArray(F.names) ? F.names[L] : months[L], 40), up = null, dn = null;
        rows.forEach(function(r) {
          var a = Array.isArray(r.v) ? num(r.v[L - 1]) : null, b = Array.isArray(r.v) ? num(r.v[L]) : null;
          if (a == null || b == null || a === 0 || Array.isArray(r.no) && (r.no.indexOf(L) >= 0 || r.no.indexOf(L - 1) >= 0)) return;
          var ch = (b - a) / Math.abs(a), x = { r: r, ch: ch };
          if (ch > 0 && (!up || ch > up.ch)) up = x;
          if (ch < 0 && (!dn || ch < dn.ch)) dn = x;
        });
        [[up, "rise", "remRise"], [dn, "fall", "remFall"]].forEach(function(k) {
          var x = k[0];
          if (!x) return;
          var r = x.r, n1 = txt2(r.n, 80), s = Array.isArray(r.s) ? r.s : [];
          out.push({ id: t.id, part: n1, kind: k[1], said: fill(frame(o, k[2]), { n: n1, t: name2, p: pct(x.ch, lang), m: mn, a: txt2(s[L - 1] != null ? s[L - 1] : r.v[L - 1], 40), b: txt2(s[L] != null ? s[L] : r.v[L], 40) }) });
        });
      }
      return out;
    }
    function facts(things, o) {
      var out = [];
      (Array.isArray(things) ? things : []).forEach(function(t) {
        if (isObj(t) && typeof t.id === "string" && t.id) one(t, o).forEach(function(f) {
          out.push(f);
        });
      });
      return out;
    }
    function sig(list) {
      var s = (Array.isArray(list) ? list : []).map(function(f) {
        return [f.id, f.kind, f.part, f.said].join("");
      }).join(""), h = 5381;
      for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
      return "r" + h.toString(36);
    }
    function name(q) {
      var far;
      return isObj(q) ? txt2(q.nm || isObj(q.kpi) && (q.k === "chart" && (far = ask.farTitle()) ? far(q) : q.kpi.title) || "", 80) : "";
    }
    return { KINDS: KINDS, F0: F0, facts: facts, sig: sig, name: name };
  }

  // apps/bridge/src/carried/remark-largest-riser-fell.ts
  var names = { cutRemarkLargestRiserFell: { remarkRules: remarkRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/remark-largest-riser-fell.ts", "carried": ["cutRemarkLargestRiserFell"], "dropped": [], "where": [] });
})();
