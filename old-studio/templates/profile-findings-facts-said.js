// Made by tools/bridge.mjs from apps/bridge/src/carried/profile-findings-facts-said.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/profile-findings-facts-said.ts
  function ways(o) {
    o = o || {};
    var str = function(v) {
      return String(v);
    }, row = Array.isArray(o.row) && o.row.length > 1 ? o.row : ["row", "rows"];
    return {
      count: typeof o.count === "function" ? o.count : str,
      share: typeof o.share === "function" ? o.share : function(p) {
        return Math.round(p) + "%";
      },
      figure: typeof o.figure === "function" ? o.figure : function(_, v) {
        return String(v);
      },
      month: typeof o.month === "function" ? o.month : str,
      low: typeof o.low === "function" ? o.low : str,
      one: row[0],
      many: row[1]
    };
  }
  function say(f, o) {
    var w = ways(o), g = w.count, W = w.many, R1 = function(n3) {
      return n3 === 1 ? w.one : W;
    };
    if (!f) return null;
    var n2 = f.n, label = f.label;
    if (f.kind === "empty") return { t: f.t, text: g(n2) + " of " + g(f.of) + " " + W + " with no " + w.low(label), sub: w.share(n2 / f.of * 100) + " of all " + W, go: f.go };
    if (f.kind === "below") return { t: f.t, text: g(n2) + " " + R1(n2) + " with " + w.low(label) + " below zero", sub: "Together " + w.figure(f.key, f.sum) };
    if (f.kind === "zero") return { t: f.t, text: g(n2) + " " + R1(n2) + " with zero " + w.low(label), sub: w.share(n2 / f.of * 100) + " of all " + W };
    if (f.kind === "nomonth") return { t: f.t, text: g(n2) + " " + R1(n2) + " with no month", sub: "Counted in no month" };
    if (f.kind === "gap") {
      var ms = f.months;
      return { t: f.t, text: "No " + W + " in " + ms.slice(0, 4).map(function(x) {
        return w.month(x);
      }).join(", ") + (ms.length > 4 ? " and " + (ms.length - 4) + " more months" : ""), sub: "Between " + w.month(f.first) + " and " + w.month(f.last) };
    }
    if (f.kind === "thin") return { t: f.t, text: "The latest month, " + w.month(f.month) + ", has " + g(n2) + " " + W + " against " + g(Math.round(f.mean)) + " on average in the months before", sub: "It may not be complete yet" };
    if (f.kind === "twice") return { t: f.t, text: g(n2) + " " + (n2 === 1 ? w.one + " stands" : W + " stand") + " a second time, word for word", sub: "Counted each time" };
    return null;
  }
  function line(c, o) {
    if (!c) return "";
    var w = ways(o), g = w.count, fig = function(v) {
      return w.figure(c.key, v);
    }, out = [];
    if (c.n && c.empty === c.n) return "empty on every row";
    if (c.unique) return "unique on every row";
    if (c.kind === "dim") {
      if (c.empty) out.push(g(c.empty) + " empty");
      out.push(g(c.distinct) + (c.distinct === 1 ? " value" : " values"));
    } else if (c.kind === "month") {
      if (c.first) out.push(c.first === c.last ? w.month(c.first) : w.month(c.first) + " to " + w.month(c.last));
    } else {
      if (c.below) out.push(g(c.below) + " below 0");
      if (c.min !== null) out.push(c.min === c.max ? fig(c.min) : fig(c.min) + " to " + fig(c.max));
    }
    return out.join(" \xB7 ");
  }

  // apps/bridge/src/carried/profile-findings-facts-said.ts
  var names = { cutProfileFindingsFactsSaid: { line: line, say: say } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/profile-findings-facts-said.ts", "carried": ["cutProfileFindingsFactsSaid"], "dropped": [], "where": [] });
})();
