// Made by tools/bridge.mjs from apps/bridge/src/carried/pivot-said-sentences.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/pivot-said-sentences.ts
  function pivotNotes(pv, W) {
    var out = [];
    if (pv.cut && W.folded(false, pv.r.length - 1)) out.push("the " + pv.cut + " largest of " + W.was(false, pv.r.length - 1) + ", the rest together");
    pv.r.forEach(function(e, d) {
      if (e.top && W.folded(false, d)) out.push((d ? "the " + e.top + " largest of each group" : "the " + e.top + " largest of " + W.was(false, d)) + (e.rest === 0 ? ", the rest not shown" : ", the rest together"));
    });
    return out;
  }
  function pivotValue(x, label, low, as) {
    if (x.uname) return x.uname;
    var ag = x.k ? x.ag || "count" : x.ag || "";
    var base = ag === "avg" ? "Average " + low(label) : ag === "count" ? "Count of " + low(label) : ag === "diff" ? "Different " + low(label) : ag === "min" ? "Smallest " + low(label) : ag === "max" ? "Largest " + low(label) : ag === "med" ? "Middle " + low(label) : ag === "sd" ? "Spread of " + low(label) : label;
    return x.as ? base + ", " + low(as) : base;
  }
  function pivotField(e, label, step, low) {
    return label + (step && step.toLowerCase() !== String(label).toLowerCase() ? ", " + low(step) : "") + (e.w ? ", in steps of " + e.w : "");
  }
  function pivotSays(pv, N) {
    var out = [];
    var put = function(t, b) {
      out.push(b ? [t, 1] : [t]);
    };
    var join = function(list, name, sep) {
      list.forEach(function(e, i) {
        if (i) put(sep);
        put(name(e), true);
      });
    };
    if (!pv.v.length) put("Nothing to work out yet");
    else {
      put("Shows ");
      join(pv.v, N.value, " and ");
    }
    if (pv.r.length) {
      put(" for each ");
      join(pv.r, N.field, ", then ");
    }
    if (pv.c.length) {
      put(", across ");
      join(pv.c, N.field, ", then ");
    }
    out = out.concat(pivotNarrows(pv, N));
    put(".");
    return out;
  }
  function pivotNarrows(pv, N) {
    var out = [], put = function(t, b) {
      out.push(b ? [t, 1] : [t]);
    };
    var only = pv.f.concat(pv.r, pv.c).map(function(e) {
      return N.only ? N.only(e) : "";
    }).filter(Boolean);
    if (only.length) {
      put(", only ");
      only.forEach(function(t, i) {
        if (i) put(" and ");
        put(t, true);
      });
    }
    pv.r.concat(pv.c).forEach(function(e) {
      if (e.top && (!N.cuts || N.cuts(e))) {
        put(", keeping ");
        put(N.words ? N.words("the " + e.top + " largest") : "the " + e.top + " largest", true);
        put(" of ");
        put(N.field(e), true);
      }
      if (e.min != null) {
        put(", keeping ");
        put(N.field(e), true);
        put(" of at least ");
        put(N.num ? N.num(e.min) : String(e.min), true);
      }
    });
    (N.own ? N.own() : []).forEach(function(t) {
      put(", where ");
      put(t, true);
    });
    return out;
  }

  // apps/bridge/src/carried/pivot-said-sentences.ts
  var names = { cutPivotSaidSentences: { pivotNotes: pivotNotes, pivotValue: pivotValue, pivotField: pivotField, pivotSays: pivotSays, pivotNarrows: pivotNarrows } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/pivot-said-sentences.ts", "carried": ["cutPivotSaidSentences"], "dropped": [], "where": [] });
})();
