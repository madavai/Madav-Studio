// Made by tools/bridge.mjs from apps/bridge/src/carried/handle-sentence-if-plan.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/handle-sentence-if-plan.ts
  var fin = function(v) {
    var x = +v;
    return isFinite(x) ? x : 0;
  };
  function handleSays(o) {
    o = o || {};
    var fmt = typeof o.fmt === "function" ? o.fmt : function(v) {
      return String(Math.round(v));
    }, ch = fin(o.total) - fin(o.real);
    if (o.kind === "plan") return "Plan, not data: " + (o.n === 1 ? "1 move" : fin(o.n) + " moves") + " \xB7 the total stays " + fmt(fin(o.total));
    return "What if " + fmt(fin(o.total)) + " \xB7 really " + fmt(fin(o.real)) + ", " + (ch >= 0 ? "+" : "\u2212") + fmt(Math.abs(ch));
  }

  // apps/bridge/src/carried/handle-sentence-if-plan.ts
  var names = { cutHandleSentenceIfPlan: { handleSays: handleSays } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/handle-sentence-if-plan.ts", "carried": ["cutHandleSentenceIfPlan"], "dropped": [], "where": [] });
})();
