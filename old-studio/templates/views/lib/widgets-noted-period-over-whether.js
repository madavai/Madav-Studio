// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-noted-period-over-whether.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/noted-period-over-whether.ts
  function notedRules(ask) {
    var C = ask.C, D = ask.D, DIMS = ask.DIMS, MEAS = ask.MEAS;
    function ntDays(k) {
      return k === "month" ? null : (D.dims || {})[k] || [];
    }
    function ntBases(d) {
      return [d.m].concat(d.op ? d.mb : d.per || []).map(function(k) {
        var m = MEAS[k];
        if (m && m.way) {
          k = m.base;
          m = MEAS[k];
        }
        return m && !m.way && ask.pvFig(m) ? k : "";
      }).filter(function(k, i, a) {
        return a.indexOf(k) === i;
      });
    }
    function ntLast(rows, k, b) {
      return ask.once(rows, "ntlast|" + k + "|" + b, function() {
        var l = ntStamps(rows, k, b ? ask.pvFig(MEAS[b]) : null), o = {};
        ["d", "w", "m", "q", "y"].forEach(function(g) {
          var p = ask.over(l, g);
          if (p !== null) o[g] = p;
        });
        return o;
      });
    }
    function ntGrow(d) {
      var m = MEAS[d.m], f, all, val = ask.value;
      if (!m || d.op || d.per && d.per.length || m.made || m.join) return false;
      if (m.way) return m.way === "count" || m.way === "diff";
      if (m.ratio || m.avg) return false;
      if (m.people || m.ids || m.one || m.count || d.m === "rows") return true;
      f = ask.pvFig(m);
      all = ask.bookData();
      if (!f || !m.sum || !all) return false;
      return ask.once(all, "ntgrow|" + d.m, function() {
        var i, n = all.length, c = typeof m.colsum === "number" ? m.colsum : typeof m.of === "function" ? null : m.col;
        if (typeof c === "number") {
          for (i = 0; i < n; i++) if (all[i][c] < 0) return { up: false };
        } else for (i = 0; i < n; i++) if (val(f(all[i])) < 0) return { up: false };
        return { up: true };
      }).up;
    }
    function ntOver(keys) {
      var out = {}, all = ask.bookData(), some;
      if (!all || !ask.ready()) return out;
      ["month"].concat(DIMS.map(function(x) {
        return x.key;
      })).forEach(function(k) {
        if (out[k] || C[k] === void 0 || !ask.tmOwn(k)) return;
        some = ask.ntSpan({}, k) || all;
        out[k] = {};
        [""].concat(keys).forEach(function(b) {
          if (!b || MEAS[b] && !MEAS[b].way && ask.pvFig(MEAS[b])) out[k][b] = ntLast(some, k, b);
        });
      });
      return out;
    }
    function ntStamps(rows, k, fig) {
      var f = ask.tmDays(k), col = C[k], names2 = ntDays(k), seen = {}, i, n, v, val = ask.value;
      for (i = 0; i < rows.length; i++) {
        n = f ? f(rows[i]) : null;
        v = n == null ? rows[i][col] : "d" + Math.floor(n);
        if (v != null && seen[v] === void 0 && (!fig || val(fig(rows[i])) !== null)) seen[v] = 1;
      }
      return Object.keys(seen).map(function(x) {
        return f && x.charAt(0) === "d" ? ask.day(+x.slice(1)) : names2 ? String(names2[x]) : x;
      });
    }
    function ntLeast(l) {
      return l.reduce(function(a, b) {
        return b == null ? a : a === null || b < a ? b : a;
      }, null);
    }
    return { ntDays: ntDays, ntBases: ntBases, ntLast: ntLast, ntGrow: ntGrow, ntOver: ntOver, ntStamps: ntStamps, ntLeast: ntLeast };
  }

  // apps/bridge/src/carried/views/lib/widgets-noted-period-over-whether.ts
  var names = { cutWidgetsNotedPeriodOverWhether: { notedRules: notedRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-noted-period-over-whether.ts", "carried": ["cutWidgetsNotedPeriodOverWhether"], "dropped": [], "where": [] });
})();
