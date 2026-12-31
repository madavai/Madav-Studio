// Made by tools/bridge.mjs from apps/bridge/src/carried/blocks-records-pace-stock.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/blocks-figures.ts
  var fin = function(v) {
    return typeof v === "number" && isFinite(v);
  };
  function r3(v) {
    return Math.round(v * 1e3) / 1e3;
  }
  function whole(r) {
    return fin(r.w) ? r.w : r.v.reduce(function(a, b) {
      return a + b;
    }, 0);
  }
  function monthOf(key) {
    return /^(\d{4})-(\d{2})$/.exec(key);
  }

  // packages/ground-counting/src/blocks-forecast-outlier.ts
  function civil(y, m, d) {
    y += Math.floor((m - 1) / 12);
    m = ((m - 1) % 12 + 12) % 12 + 1;
    if (m <= 2) y--;
    var era = Math.floor(y / 400), yoe = y - era * 400, mp = (m + 9) % 12, doy = Math.floor((153 * mp + 2) / 5) + d - 1;
    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  }

  // packages/ground-counting/src/blocks-records-pace-stock.ts
  function lampOf(q, F) {
    var rows = F.rows.slice(0, 10), n = F.months.length, fig = function(r) {
      return n >= 1 ? r.v[n - 1] || 0 : whole(r);
    }, out = {};
    if (q && q.tg > 0) {
      var tg = q.tg;
      rows.forEach(function(r) {
        var v = fig(r);
        out[r.n] = v >= tg ? "ok" : v >= tg * 0.9 ? "warn" : "bad";
      });
      return { by: "tg", st: out };
    }
    var R = rows.map(function(r, i) {
      return { n: r.n, v: fig(r), i: i };
    }).sort(function(a, b) {
      return b.v - a.v || a.i - b.i;
    }), N = R.length;
    R.forEach(function(x, j) {
      out[x.n] = j < Math.ceil(N / 3) ? "ok" : j < N - Math.floor(N / 3) ? "warn" : "bad";
    });
    return { by: "rank", st: out };
  }
  function monthDays(key) {
    var m = monthOf(key || "");
    return m ? civil(+m[1], +m[2] + 1, 1) - civil(+m[1], +m[2], 1) : 0;
  }
  function rateOf(F) {
    var n = F.months.length, key = n ? F.months[n - 1] : "", d = monthDays(key);
    if (!d) return null;
    var v = F.tot.v[n - 1] || 0, day = v / d, big = Math.abs(day), span = big >= 1 || !v ? "day" : big * 7 >= 1 ? "week" : "month", per = span === "day" ? day : span === "week" ? day * 7 : v;
    return { day: r3(day), per: r3(per), span: span, days: d, month: F.names[n - 1] || key, v: v, s: F.tot.s[n - 1] || "" };
  }
  function stockOf(q, F) {
    var n = F.months.length, a = Math.max(0, n - 3);
    var sum = 0, m = 0;
    if (!n) return null;
    for (var j = a; j < n; j++) {
      var d = monthDays(F.months[j]);
      if (d) {
        sum += (F.tot.v[j] || 0) / d;
        m++;
      }
    }
    if (!m) return null;
    var pace = sum / m, on = q && q.tg > 0 ? q.tg : Math.max(0, F.all.v);
    if (!(pace > 0) || !(on > 0)) return null;
    return { on: on, pace: r3(pace), days: Math.round(on / pace * 10) / 10 };
  }

  // apps/bridge/src/carried/blocks-records-pace-stock.ts
  var names = { cutBlocksRecordsPaceStock: { lampOf: lampOf, rateOf: rateOf, stockOf: stockOf } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/blocks-records-pace-stock.ts", "carried": ["cutBlocksRecordsPaceStock"], "dropped": [], "where": [] });
})();
