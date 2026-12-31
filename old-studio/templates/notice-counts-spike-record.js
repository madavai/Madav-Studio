// Made by tools/bridge.mjs from apps/bridge/src/carried/notice-counts-spike-record.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order2 = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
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

  // packages/ground-counting/src/notice-counts-spike-record.ts
  var NOTICE_KINDS = ["spike", "dip", "high", "low", "breakUp", "breakDown"];
  var SD = 2.5;
  var AWAY = 0.2;
  var RUN = 3;
  var REC = 5;
  var BEFORE = 3;
  var HALF = 0.5;
  var USUAL = 2;
  var SHARE = 10;
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function num(v) {
    return typeof v === "number" && isFinite(v) ? v : null;
  }
  function txt(v, n) {
    return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120);
  }
  function series(F) {
    if (!isObj(F) || !isObj(F.tot) || !Array.isArray(F.tot.v) || !Array.isArray(F.months)) return null;
    var v = F.tot.v.map(num), s = Array.isArray(F.tot.s) ? F.tot.s : [], names2 = Array.isArray(F.names) ? F.names : F.months;
    return { v: v, s: s, names: names2, months: F.months.map(String) };
  }
  function noticeFind(F) {
    return still(F) && findAt(F, true) || findAt(F, false);
  }
  function still(F) {
    return isObj(F) && F.late === 1 && !!F.up;
  }
  function findAt(F, now) {
    var S = series(F), n = S ? S.v.length - 1 : -1, x = !S ? null : now ? finds(S, n, true) : finds(S, n - (F.late > 0 ? F.late : 0));
    if (x && /^[dwqy]$/.test(F.g)) x.g = F.g;
    return x;
  }
  function finds(S, L, waits) {
    var v = S.v, then = v.slice(L + 1).filter(function(y) {
      return y != null;
    });
    if (L < BEFORE || v[L] == null) return null;
    var prev = v.slice(0, L).filter(function(x2) {
      return x2 != null;
    });
    if (prev.length < BEFORE) return null;
    var at = { m: txt(S.names[L], 40), v: txt(S.s[L] != null ? S.s[L] : v[L], 40) }, x = v[L];
    var mu = prev.reduce(function(a, b) {
      return a + b;
    }, 0) / prev.length;
    var sd = Math.sqrt(prev.reduce(function(a, b) {
      return a + (b - mu) * (b - mu);
    }, 0) / prev.length);
    var side = Math.abs(mu) >= HALF * prev.reduce(function(a, b) {
      return a + Math.abs(b);
    }, 0) / prev.length;
    if (mu !== 0 && side && !(waits && x < mu) && Math.abs(x - mu) > SD * sd && Math.abs(x - mu) / Math.abs(mu) >= AWAY)
      return { kind: x > mu ? "spike" : "dip", m: at.m, v: at.v, p: (x - mu) / Math.abs(mu), n: prev.length };
    if (prev.length >= REC) {
      if (x > Math.max.apply(null, prev) && !then.some(function(y) {
        return y > x;
      })) return { kind: "high", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
      if (!waits && x < Math.min.apply(null, prev) && !then.some(function(y) {
        return y < x;
      })) return { kind: "low", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
    }
    var dir = 0, run = 0;
    for (var i = L - 1; i > 0; i--) {
      if (v[i] == null || v[i - 1] == null || v[i] === v[i - 1]) break;
      var d = v[i] > v[i - 1] ? 1 : -1;
      if (dir && d !== dir) break;
      dir = d;
      run++;
    }
    if (run >= RUN && v[L - 1] != null && v[L] !== v[L - 1] && (v[L] > v[L - 1] ? 1 : -1) === -dir && !(waits && dir > 0))
      return { kind: dir > 0 ? "breakUp" : "breakDown", m: at.m, v: at.v, p: 0, n: run + 1 };
    return null;
  }
  function noticePick(F, time) {
    return still(F) && pickAt(F, time, true) || pickAt(F, time, false);
  }
  function pickAt(F, time, now) {
    var w = findAt(F, now);
    if (w && time) return w;
    var best = null;
    if (isObj(F) && Array.isArray(F.rows)) F.rows.forEach(function(r) {
      if (!isObj(r) || !Array.isArray(r.v) || r.v.length !== (F.months || []).length) return;
      var x = findAt({ months: F.months, names: F.names, late: F.late, tot: { v: r.v, s: r.s } }, now);
      if (!x) return;
      x.who = txt(r.n, 60);
      if (!best || NOTICE_KINDS.indexOf(x.kind) < NOTICE_KINDS.indexOf(best.kind) || x.kind === best.kind && (Math.abs(x.p) > Math.abs(best.p) || Math.abs(x.p) === Math.abs(best.p) && x.n > best.n)) best = x;
    });
    return best || w;
  }
  function into(s, g) {
    var y = +s.slice(0, 4), m = +s.slice(5, 7), d = s.length > 7 ? +s.slice(8, 10) : 0, n = m === 2 ? y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28 : m === 4 || m === 6 || m === 9 || m === 11 ? 30 : 31;
    if (g === "w") {
      var a = m < 3 ? y - 1 : y, w = (a + Math.floor(a / 4) - Math.floor(a / 100) + Math.floor(a / 400) + [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4][m - 1] + d + 6) % 7;
      return [0, w, 6 - w];
    }
    return [g === "q" ? 2 - (m - 1) % 3 : g === "y" ? 12 - m : 0, d || n, d ? n - d : 0];
  }
  function further(a, b) {
    return a[0] < b[0] || a[0] === b[0] && a[2] < b[2];
  }
  function whole2(a) {
    return a[0] === 0 && a[2] === 0;
  }
  function asEarly(a, b) {
    return !whole2(a) && (a[0] > b[0] || a[0] === b[0] && (a[1] <= b[1] || a[2] >= b[2]));
  }
  function noticeOver(stamps, g, periods) {
    var P = periods, far = {}, ks, l, n;
    (stamps || []).forEach(function(given) {
      var s = String(given == null ? "" : given);
      if (!/^\d{4}-\d\d(-\d\d)?$/.test(s) || s.length < 8 && (g === "w" || g === "d")) return;
      var k = P.key(s, g), i = into(s, g);
      if (!far[k] || further(i, far[k])) far[k] = i;
    });
    ks = Object.keys(far).sort();
    if (!ks.length) return null;
    l = ks.pop();
    if (g === "d" || whole2(far[l])) return l;
    n = ks.filter(function(k) {
      return asEarly(far[k], far[l]);
    }).length;
    return n >= USUAL && n * SHARE >= ks.length ? l : ks.length ? ks[ks.length - 1] : "";
  }

  // apps/bridge/src/carried/notice-counts-spike-record.ts
  var names = { cutNoticeCountsSpikeRecord: { NOTICE_KINDS: NOTICE_KINDS, noticeFind: noticeFind, noticePick: noticePick, noticeOver: noticeOver } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/notice-counts-spike-record.ts", "carried": ["cutNoticeCountsSpikeRecord"], "dropped": [], "where": [] });
})();
