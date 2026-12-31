// Made by tools/bridge.mjs from apps/bridge/src/carried/canvas-guides-units.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-figures/src/guides-units.ts
  var UNIT_OF = {
    in: [1, 2, 0.1, 0.1, 0.5, 1, 0.5, 0.1],
    cm: [2.54, 2, 0.1, 0.2, 1, 1, 0.5, 0.1],
    pt: [72, 1, 1, 6, 36, 72, 36, 6]
  };
  var kept = function(x) {
    return Math.round(x * 100) / 100;
  };
  var UNITS = /* @__PURE__ */ Object.keys(UNIT_OF);
  function unit(name) {
    var u = Object.prototype.hasOwnProperty.call(UNIT_OF, name) ? name : "in", a = UNIT_OF[u];
    return { name: u, k: a[0], dec: a[1], step: a[2], snap: a[3], grid: a[4], fig: a[5], mid: a[6], tick: a[7] };
  }
  function inUnit(v, name, typed) {
    var U = unit(name), x = typeof v === "number" ? v : NaN;
    if (!isFinite(x)) return NaN;
    var want = kept(x);
    if (typeof typed === "number" && isFinite(typed) && kept(typed / U.k) === want) return typed;
    for (var d = 0; d <= U.dec; d++) {
      var p = Math.pow(10, d), s = Math.round(x * U.k * p) / p;
      if (kept(s / U.k) === want) return s;
    }
    return Math.round(x * U.k * Math.pow(10, U.dec)) / Math.pow(10, U.dec);
  }
  function ofUnit(f, name) {
    var U = unit(name), x = typeof f === "number" ? f : NaN;
    return isFinite(x) ? x / U.k : NaN;
  }

  // apps/bridge/src/carried/canvas-guides-units.ts
  var names = { "canvas.UNITS": UNITS, "canvas.unit": unit, "canvas.inUnit": inUnit, "canvas.ofUnit": ofUnit };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/canvas-guides-units.ts", "carried": ["canvas.UNITS", "canvas.unit", "canvas.inUnit", "canvas.ofUnit"], "dropped": [], "where": [] });
})();
