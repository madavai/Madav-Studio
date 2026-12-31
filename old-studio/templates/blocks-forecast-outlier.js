// Made by tools/bridge.mjs from apps/bridge/src/carried/blocks-forecast-outlier.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/blocks-forecast-outlier.ts
  function zs(a) {
    var m = a.reduce(function(s, x) {
      return s + x;
    }, 0) / Math.max(1, a.length), sd = Math.sqrt(a.reduce(function(s, x) {
      return s + (x - m) * (x - m);
    }, 0) / Math.max(1, a.length));
    return a.map(function(x) {
      return sd ? (x - m) / sd : 0;
    });
  }
  function apart(P) {
    if (!P || P.list.length < 3) return -1;
    var zx = zs(P.list.map(function(p) {
      return p.x;
    })), zy = zs(P.list.map(function(p) {
      return p.y;
    }));
    var best = -1, d0 = -1;
    P.list.forEach(function(_, i) {
      var d = zx[i] * zx[i] + zy[i] * zy[i];
      if (d > d0 + 1e-9) {
        d0 = d;
        best = i;
      }
    });
    return d0 > 0 ? best : -1;
  }
  function median(a) {
    var b = a.slice().sort(function(x, y) {
      return x - y;
    }), n = b.length;
    return n ? n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2 : 0;
  }
  function quads(P) {
    return { x: median(P.list.map(function(p) {
      return p.x;
    })), y: median(P.list.map(function(p) {
      return p.y;
    })) };
  }
  function civil(y, m, d) {
    y += Math.floor((m - 1) / 12);
    m = ((m - 1) % 12 + 12) % 12 + 1;
    if (m <= 2) y--;
    var era = Math.floor(y / 400), yoe = y - era * 400, mp = (m + 9) % 12, doy = Math.floor((153 * mp + 2) / 5) + d - 1;
    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  }

  // apps/bridge/src/carried/blocks-forecast-outlier.ts
  var names = { cutBlocksForecastOutlier: { apart: apart, civil: civil, quads: quads } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/blocks-forecast-outlier.ts", "carried": ["cutBlocksForecastOutlier"], "dropped": [], "where": [] });
})();
