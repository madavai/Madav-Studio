// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-goal-borders-change-same.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/goal-borders-change-same.ts
  function goalRules(ask) {
    var B = [100, 90], WORD = { g: "On goal", a: "Nearly", r: "Behind" };
    function num(v) {
      return typeof v === "number" && isFinite(v);
    }
    function borders(b) {
      var g = Array.isArray(b) ? +b[0] : NaN, a = Array.isArray(b) ? +b[1] : NaN;
      return g > 0 && g <= 1e3 && a > 0 && a <= g ? [g, a] : B.slice();
    }
    function clean(d) {
      var o = {}, b = borders(d.gb);
      if (d.form !== "figure" && d.form !== "spark") return o;
      if (d.gk === "year") o.gk = "year";
      else if (d.gk === "col" && d.gm) {
        o.gk = "col";
        o.gm = String(d.gm);
      } else if (d.gk === "type" && !num(d.target)) o.gk = "type";
      if (b[0] !== B[0] || b[1] !== B[1]) o.gb = b;
      if (d.gs === "ring" || d.gs === "line" || d.gs === "words") o.gs = d.gs;
      if (d.cw === "year" || d.cw === "month" || d.cw === "none") o.cw = d.cw;
      if (d.sm) o.sm = 1;
      return o;
    }
    function has(d) {
      return d.gk === "col" || d.gk === "year" || num(d.target);
    }
    function kind(d) {
      return d.gk || (num(d.target) ? "type" : "none");
    }
    function low(d, name) {
      return has(d) ? !!d.limit : !!ask.less(name);
    }
    function on(d) {
      return (d.form === "figure" || d.form === "spark") && (has(d) || !!(d.gk || d.gs || d.cw || d.sm));
    }
    function met(v, g, low2) {
      return low2 ? v <= g : v >= g;
    }
    function reach(v, g, low2) {
      return g > 0 && v > 0 ? (low2 ? g / v : v / g) * 100 : null;
    }
    function rate(v, g, low2, b) {
      if (!num(v) || !num(g)) return null;
      var p = reach(v, g, low2), c = borders(b), t = p == null ? met(v, g, low2) ? "g" : "r" : p >= c[0] - 1e-9 ? "g" : p >= c[1] - 1e-9 ? "a" : "r";
      return { tone: t, word: WORD[t], pct: p, shown: p == null ? null : p < 100 ? Math.min(99, Math.round(p)) : Math.round(p), off: Math.abs(v - g), over: v > g };
    }
    function share(v, g, pct) {
      var p = v / g * 100;
      return (p < 0 ? "\u2212" : "") + pct(Math.abs(p));
    }
    function write(v, fmt) {
      var a = Math.abs(v), own = fmt(a), z = fmt(0);
      if (Math.abs(a - Math.round(a)) < 1e-9 || !/\d/.test(z) || /\d\s?[kKMB](?![a-z])/.test(own)) return fmt(v);
      var t = (+a.toFixed(2) || +a.toPrecision(1)).toLocaleString("en-US", { maximumFractionDigits: 9 });
      return own.indexOf(t) >= 0 ? fmt(v) : (v < 0 ? "-" : "") + z.replace(/\d+(\.\d+)?/, t);
    }
    function edge(v, low2, fmt) {
      var e = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? 100 : Math.abs(v) >= 1e3 ? 100 : 10;
      return write((low2 ? Math.floor(v * e + 1e-6) : Math.ceil(v * e - 1e-6)) / e, fmt);
    }
    function from(g, low2, b) {
      return borders(b).map(function(x) {
        return low2 ? g / (x / 100) : g * x / 100;
      });
    }
    function back(m) {
      return +m.slice(0, 4) - 1 + m.slice(4);
    }
    function prior(shown, first) {
      var l = shown.slice().sort();
      if (!l.length) return { why: "none" };
      var a = l[0], z = l[l.length - 1];
      if ((+z.slice(0, 4) - +a.slice(0, 4)) * 12 + (+z.slice(5) - +a.slice(5)) > 11) return { why: "long" };
      return !first || back(a) < first ? { why: "none" } : { list: l.map(back) };
    }
    function some(asked, all) {
      return asked && !all.every(function(m) {
        return asked.indexOf(m) >= 0;
      }) ? asked : null;
    }
    function months(asked, shown, had) {
      return !asked ? shown : shown.concat(asked.filter(function(m) {
        return /^\d{4}-\d\d$/.test(m) && shown.indexOf(m) < 0 && had.indexOf(back(m)) >= 0;
      })).sort();
    }
    function lacks(asked, list, v, say) {
      var l = asked ? list.map(back).filter(function(m) {
        return !num(v[m]);
      }) : [], n = l.length;
      return !n || n === list.length ? "" : "No figure in " + (n > 3 ? n + " of the months a year before" : l.map(say).join(", "));
    }
    function out(list, lacks2) {
      return !!(list && lacks2 && list.some(function(m) {
        return lacks2.indexOf(m) >= 0;
      }));
    }
    function change(a, b, low2) {
      if (!num(a) || !num(b) || !a) return null;
      var r = (b - a) / Math.abs(a), d = r > 5e-4 ? 1 : r < -5e-4 ? -1 : 0;
      return { pct: Math.abs(r * 100), dir: d, tone: !d ? "" : d > 0 === !low2 ? "g" : "r" };
    }
    function blank(an, bn, a) {
      return "No figure in " + (a == null ? an : bn);
    }
    function against(a, b, low2, x) {
      if (a == null || b == null) return { out: 1, on: blank(x.a, x.b, a) };
      var c = change(a, b, low2);
      return c && { c: c, on: x.on, tip: x.tip };
    }
    return { clean: clean, on: on, has: has, kind: kind, low: low, met: met, reach: reach, rate: rate, share: share, edge: edge, from: from, write: write, borders: borders, some: some, months: months, lacks: lacks, prior: prior, out: out, change: change, blank: blank, against: against };
  }

  // apps/bridge/src/carried/views/lib/widgets-goal-borders-change-same.ts
  var names = { cutWidgetsGoalBordersChangeSame: { goalRules: goalRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-goal-borders-change-same.ts", "carried": ["cutWidgetsGoalBordersChangeSame"], "dropped": [], "where": [] });
})();
