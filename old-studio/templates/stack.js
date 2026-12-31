// Made by tools/bridge.mjs from apps/bridge/src/carried/stack.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order2 = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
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

  // packages/ground-counting/src/stack.ts
  function above(v) {
    var n = +v;
    return isFinite(n) && n > 0 ? n : 0;
  }
  function stackParts(values) {
    var vs = (Array.isArray(values) ? values : []).map(above), total = vs.reduce(function(a, v) {
      return a + v;
    }, 0), out = [], run = 0;
    if (!(total > 0)) return { total: 0, parts: [] };
    var last = -1;
    vs.forEach(function(v, i) {
      if (v > 0) last = i;
    });
    vs.forEach(function(v, i) {
      if (!(v > 0)) return;
      run += v;
      out.push({ i: i, v: v, top: i === last ? 100 : Math.round(run / total * 1e4) / 100 });
    });
    out.forEach(function(p, k) {
      p.z = out.length - k;
    });
    return { total: total, parts: out };
  }
  function stackSigned(values) {
    var vs = Array.isArray(values) ? values : [], up = stackParts(vs), down = stackParts(vs.map(function(v) {
      return -v;
    }));
    return { up: up, down: down, hi: up.total, lo: down.total ? -down.total : 0 };
  }
  function stackTops(values) {
    var run = 0;
    return (Array.isArray(values) ? values : []).map(function(v) {
      run += above(v);
      return run;
    });
  }
  function stackOrder(n) {
    var o = [];
    for (var i = Math.max(0, Math.floor(+n || 0)) - 1; i >= 0; i--) o.push(i);
    return o;
  }
  var stackRules = { parts: stackParts, signed: stackSigned, tops: stackTops, order: stackOrder };

  // apps/bridge/src/carried/stack.ts
  var names = { stack: stackRules };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/stack.ts", "carried": ["stack"], "dropped": [], "where": [] });
})();
