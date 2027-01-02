// Made by tools/bridge.mjs from apps/bridge/src/carried/chapters-view-shown-linked.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-links/src/chapters-view-chart-shows.ts
  function chartViews(ask) {
    var NAME = /^[A-Za-z0-9_.:-]{1,80}$/;
    function list(a) {
      return Array.isArray(a) ? a.filter(function(x) {
        return x != null && x !== "";
      }).map(String).slice(0, 200) : [];
    }
    function fOf(f) {
      var kept = ask.fOf();
      if (kept) return kept(f);
      if (!f) return null;
      var F = {}, n = 0;
      Object.keys(f.F || {}).forEach(function(k) {
        var l = list(f.F[k]);
        if (l.length) {
          F[k] = l;
          n++;
        }
      });
      var ms = list(f.months);
      return n || ms.length ? { months: ms, F: F } : null;
    }
    function view(kpi, lens, alone) {
      var f = kpi && typeof kpi === "object" && kpi.f && typeof kpi.f === "object" && !Array.isArray(kpi.f) ? kpi.f : null, out = { months: [], F: {} }, n = 0;
      if (f) Object.keys(f).forEach(function(k) {
        var l = ask.rule(f[k]) ? f[k] : list(f[k]);
        if (Array.isArray(l) && !l.length || !NAME.test(k)) return;
        n++;
        if (k === "month" && Array.isArray(l)) out.months = l;
        else out.F[k] = l;
      });
      if (n && alone) return fOf(out);
      var got = null;
      try {
        got = lens && typeof lens.get === "function" ? lens.get() : null;
      } catch (e) {
        got = null;
      }
      if (n && got) {
        if (!out.months.length && !out.F.month) {
          out.months = got.months || [];
          if (got.F && got.F.month) out.F.month = got.F.month;
        }
        Object.keys(got.F || {}).forEach(function(k) {
          if (k !== "month" && !out.F[k]) out.F[k] = got.F[k];
        });
      }
      return fOf(n ? out : got);
    }
    function on(where) {
      var C = ask.core();
      return !C || !C.row("chap") ? true : C.allowed("chap", C.surface(where));
    }
    return { view: view, on: on };
  }

  // packages/ground-links/src/sources-who-reads-joins.ts
  var FIGURE = String.fromCharCode(1);
  var END = String.fromCharCode(2);

  // packages/ground-links/src/viewlink-view-in-address.ts
  function viewLinks(ask) {
    var MOST = 6e3, KEY = /^[A-Za-z][\w|-]{0,89}$/, ID = /^[a-z0-9]{4,12}$/;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function word(v, n) {
      return typeof v === "string" || typeof v === "number" ? String(v).replace(/[\u0000-\u001f]/g, " ").slice(0, n) : "";
    }
    function clean2(v) {
      if (!isObj(v)) return null;
      var out = {}, F = {}, L = {}, f = isObj(v.f) ? v.f : {}, put = function(k, x) {
        x = ask.filter(x);
        if (!KEY.test(k) || !x || Array.isArray(x) && !x.length) return;
        F[k] = x;
      };
      Object.keys(isObj(f.F) ? f.F : {}).slice(0, 40).forEach(function(k) {
        put(k, f.F[k]);
      });
      if (Array.isArray(f.months) && f.months.length && !F.month) put("month", f.months);
      if (isObj(v.f)) {
        out.f = { months: [], F: F };
        Object.keys(F).forEach(function(k) {
          var w = isObj(v.l) && Object.prototype.hasOwnProperty.call(v.l, k) ? word(v.l[k], 200) : "";
          if (w) L[k] = w;
        });
        if (Object.keys(L).length) out.l = L;
      }
      if (typeof v.t === "string") out.t = word(v.t, 24);
      if (v.w === "" || ID.test(String(v.w || "-"))) out.w = v.w;
      if (out.w && word(v.n, 40)) out.n = word(v.n, 40);
      var c = {}, m = 0;
      if (isObj(v.c)) Object.keys(v.c).slice(0, 40).forEach(function(k) {
        var x = v.c[k];
        if (!/^[A-Za-z][\w-]{0,60}$/.test(k)) return;
        if (typeof x === "number" && isFinite(x)) {
          c[k] = x;
          m++;
        } else if (typeof x === "string" && x) {
          c[k] = word(x, 80);
          m++;
        }
      });
      if (m) out.c = c;
      return Object.keys(out).length ? out : null;
    }
    function code2(v) {
      v = clean2(v);
      var A = ask.anywhere();
      if (!v || !A || JSON.stringify(v).length > MOST) return "";
      return A.pack(v);
    }
    function read2(s) {
      var A = ask.anywhere();
      if (!A || typeof s !== "string" || !s || s.length > MOST * 4) return null;
      return clean2(A.unpack(s));
    }
    function of(hash) {
      var m = /^#(page-[a-z0-9]{4,12})\?view=([^&]*)$/.exec(String(hash || ""));
      return m ? { key: m[1], code: m[2] } : null;
    }
    function address2(base2, key, v) {
      var c = code2(v);
      return base2 && c && /^page-[a-z0-9]{4,12}$/.test(key) ? base2 + "#" + key + "?view=" + c : "";
    }
    function base(o) {
      o = o || {};
      if (o.file) return "";
      if (!o.inClaude && /^(https?|file):$/.test(o.protocol || "")) return String(o.href || "").replace(/[?#].*$/, "");
      var A = ask.anywhere();
      return A ? A.baseOf({ own: o.own }) : "";
    }
    return { MOST: MOST, clean: clean2, code: code2, read: read2, of: of, address: address2, base: base };
  }

  // apps/bridge/src/carried/chapters-view-shown-linked.ts
  var names = { cutChaptersViewShownLinked: { chartViews: chartViews, viewLinks: viewLinks } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/chapters-view-shown-linked.ts", "carried": ["cutChaptersViewShownLinked"], "dropped": [], "where": [] });
})();
