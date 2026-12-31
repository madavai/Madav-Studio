// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-times-period-line.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/times-period-line.ts
  function timesRules(ask) {
    var C = ask.C, D = ask.D, X = ask.X, DIM = ask.DIM;
    function tmFn(dim) {
      var PE = ask.periods(), p = DIM[dim].tm, day = p.g === "w" || p.g === "d" ? ask.tmDays(p.k) : null, col = C[p.k], names2 = p.k === "month" ? null : D.dims[p.k], seen = /* @__PURE__ */ new Map(), lag = ask.lag();
      return function(r) {
        var n = day ? day(r) : null, raw = n == null ? r[col] : null, id = n == null ? "m" + raw : Math.floor(n), v, b;
        if (n == null && raw == null) return null;
        v = seen.get(id);
        if (v === void 0) {
          b = n != null ? PE.day(id) : names2 ? names2[raw] : typeof raw === "number" ? (X.M || [])[raw] : raw;
          if (lag && n != null) b = +b.slice(0, 4) + 1 + b.slice(4);
          v = PE.of(PE.key(b, p.g), p.w);
          seen.set(id, v);
        }
        return v;
      };
    }
    function tmGroup(every, dim) {
      return ask.once(every, "tm|" + dim, function() {
        var f = tmFn(dim), at = new Int32Array(every.length), keys = [], ix = /* @__PURE__ */ new Map(), i, v, n;
        for (i = 0; i < every.length; i++) {
          v = f(every[i]);
          if (v == null) {
            at[i] = -1;
            continue;
          }
          n = ix.get(v);
          if (n === void 0) {
            n = keys.length;
            ix.set(v, n);
            keys.push(v);
          }
          at[i] = n;
        }
        return { at: at, keys: keys, n: keys.length };
      });
    }
    return { tmFn: tmFn, tmGroup: tmGroup };
  }

  // apps/bridge/src/carried/views/lib/widgets-times-period-line.ts
  var names = { cutWidgetsTimesPeriodLine: { timesRules: timesRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-times-period-line.ts", "carried": ["cutWidgetsTimesPeriodLine"], "dropped": [], "where": [] });
})();
