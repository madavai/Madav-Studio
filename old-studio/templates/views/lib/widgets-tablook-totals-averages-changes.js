// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-tablook-totals-averages-changes.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/tablook-totals-averages-changes.ts
  function figureOf(c, r) {
    var v = c.fig ? c.fig(r) : c.val(r);
    return typeof v === "number" && isFinite(v) ? v : null;
  }
  function tableCounts(d) {
    return !!(d.cv && d.cv.length || d.tot === "avg" || d.tot === "count");
  }
  function tableWhole(kind, ks, map, tot, adds, had) {
    var n = 0, t = 0;
    if (kind === "count") return null;
    if (kind === "sum" && !adds) return tot;
    ks.forEach(function(k) {
      if (map[k] == null || kind === "avg" && (k === "~" || had && !had[k])) return;
      n++;
      t += map[k];
    });
    return !n ? null : kind === "avg" ? t / n : t;
  }
  function tableChange(ks, a, b, had) {
    var o = { a: {}, b: {}, had: {}, none: {} };
    ks.forEach(function(k) {
      if (a[k] === null || b[k] === null) {
        o.none[k] = 1;
        return;
      }
      if (a[k] == null && b[k] == null) return;
      o.a[k] = a[k] || 0;
      o.b[k] = b[k] || 0;
      if (!had || had[k]) o.had[k] = 1;
    });
    return o;
  }
  function tableSeen(a, d, least) {
    return !!d && (Math.abs(d) >= least || Math.abs(a) < 1 || Math.abs(a + d) < 1);
  }
  function tableMoved(a, d, least, signed, pct) {
    return d == null ? "\u2013" : tableSeen(a, d, least) ? signed(d) + (a ? "  " + (d >= 0 ? "\u25B2" : "\u25BC") + pct(Math.abs(d / a * 100)) : "  new") : "";
  }
  function tableCount(c, list) {
    return list.filter(function(r) {
      return r.k !== "~" && figureOf(c, r) != null;
    }).length;
  }

  // apps/bridge/src/carried/views/lib/widgets-tablook-totals-averages-changes.ts
  var names = {
    cutWidgetsTablookTotalsAveragesChanges: { tableCounts: tableCounts, tableWhole: tableWhole, tableChange: tableChange, tableSeen: tableSeen, tableMoved: tableMoved, tableCount: tableCount }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-tablook-totals-averages-changes.ts", "carried": ["cutWidgetsTablookTotalsAveragesChanges"], "dropped": [], "where": [] });
})();
