// Made by tools/bridge.mjs from apps/bridge/src/carried/living-figures-read-worked.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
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

  // packages/ground-formulas/src/living-figures-read-worked.ts
  function livingFigures(ask) {
    var LIM = ask.LIM, FIG = /(?:[€$£¥]\s?)?-?\d[\d,]*(?:\.\d+)?(?:\s?(?:%|[KMBkmb]n?\b))?/g;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function tokens(text) {
      var out = [], m;
      text = String(text || "");
      FIG.lastIndex = 0;
      while ((m = FIG.exec(text)) && out.length < LIM.n) {
        var t = m[0].replace(/\s+$/, "");
        if (!/\d/.test(t)) continue;
        out.push({ a: m.index, b: m.index + t.length, t: t });
      }
      return out;
    }
    function read(t) {
      var c = ask.count(String(t || ""));
      if (!c) return null;
      var v = +c.end;
      if (/-$/.test(c.pre)) {
        c = Object.assign({}, c, { pre: c.pre.slice(0, -1) });
        v = -v;
      }
      return isFinite(v) ? { v: v, c: c } : null;
    }
    function letters(c) {
      var s = "";
      c++;
      while (c > 0) {
        s = String.fromCharCode(65 + (c - 1) % 26) + s;
        c = Math.floor((c - 1) / 26);
      }
      return s;
    }
    function name(i, row) {
      return letters(i) + (row || 1);
    }
    function decOf(v) {
      var s = String(v);
      return s.indexOf(".") >= 0 ? Math.min(4, s.length - s.indexOf(".") - 1) : 0;
    }
    function range(lv, i, v) {
      var x = lv && lv.n ? lv.n[String(i)] : null, lo = x && x.lo !== void 0 ? x.lo : Math.min(0, v * 2), hi = x && x.hi !== void 0 ? x.hi : v ? Math.max(0, v * 2) : 100;
      var span = Math.abs(hi - lo) || 1, step = Math.pow(10, Math.floor(Math.log(span) / Math.LN10) - 2);
      return [lo, hi, step];
    }
    function work(lv, nums, words, calc) {
      lv = lv || {};
      nums = nums || [];
      words = words || [];
      var N = lv.n || {}, W = lv.w || [], m = Math.max(nums.length, W.length, 1);
      function pad(row) {
        while (row.length < m) row.push({ t: "" });
        return row;
      }
      var r1 = pad(nums.map(function(x, i) {
        var s = N[String(i)];
        return s && s.fm ? { t: "", fm: s.fm } : { t: x && x.v !== void 0 ? String(x.v) : "" };
      }));
      var r2 = pad(W.map(function(x, j) {
        var w = words[j] || {};
        return x.fm ? { t: "", fm: x.fm } : { t: String((w.i || 0) + 1) };
      }));
      var R = null;
      try {
        R = typeof calc === "function" ? calc({ rows: [r1, r2] }) : null;
      } catch (e) {
        R = null;
      }
      var outN = nums.map(function(x, i) {
        var s = N[String(i)], got = R && R[0] && R[0][i], rd = read(x && x.t);
        if (!(s && s.fm)) return { v: x.v, t: rd && x.v !== void 0 && x.v !== rd.v ? ask.write(Object.assign({}, rd.c, { dec: Math.max(rd.c.dec || 0, decOf(x.v)) }), x.v) : x.t };
        if (!got) return { v: void 0, t: x.t };
        if (typeof got.v === "number" && rd) return { v: got.v, t: ask.write(rd.c, got.v) };
        return { v: got.v, t: isObj(got.v) ? String(got.t) : String(got.v == null ? "" : got.t) };
      });
      var outW = W.map(function(x, j) {
        if (!x.fm) {
          var i = Math.max(0, Math.min(x.ch.length - 1, (words[j] || {}).i || 0));
          return { v: i + 1, t: x.ch[i] };
        }
        var got = R && R[1] && R[1][j];
        return got ? { v: got.v, t: String(got.t).slice(0, LIM.word) } : { v: void 0, t: x.t };
      });
      return { n: outN, w: outW };
    }
    return { tokens: tokens, read: read, name: name, range: range, work: work };
  }

  // apps/bridge/src/carried/living-figures-read-worked.ts
  var names = { cutLivingFiguresReadWorked: { livingFigures: livingFigures } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/living-figures-read-worked.ts", "carried": ["cutLivingFiguresReadWorked"], "dropped": [], "where": [] });
})();
