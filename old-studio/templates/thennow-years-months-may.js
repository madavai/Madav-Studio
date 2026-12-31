// Made by tools/bridge.mjs from apps/bridge/src/carried/thennow-years-months-may.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/thennow-years-months-may.ts
  var K = /^\d{4}(-\d{2})?$/;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function thenNowClean(tn) {
    if (tn === 1 || tn === true) return {};
    if (!isObj(tn)) return null;
    var o = {};
    if (typeof tn.a === "string" && K.test(tn.a)) o.a = tn.a;
    if (typeof tn.b === "string" && K.test(tn.b)) o.b = tn.b;
    if (o.a && o.a === o.b) delete o.b;
    return o;
  }
  function ms(months) {
    return (Array.isArray(months) ? months : []).map(String).filter(function(m) {
      return /^\d{4}-\d{2}$/.test(m);
    }).sort().filter(function(m, i, a) {
      return a.indexOf(m) === i;
    });
  }
  function thenNowName(k) {
    return k.length === 4 ? k : (MON[+k.slice(5) - 1] || k.slice(5)) + " " + k.slice(0, 4);
  }
  function thenNowPeriods(months) {
    var M = ms(months), Y = [];
    M.forEach(function(m) {
      var y = m.slice(0, 4);
      if (Y.indexOf(y) < 0) Y.push(y);
    });
    return (Y.length > 1 ? Y : []).concat(M).map(function(k) {
      return { k: k, n: thenNowName(k) };
    });
  }
  function of(M, k) {
    return k.length === 4 ? M.filter(function(m) {
      return m.slice(0, 4) === k;
    }) : M.indexOf(k) >= 0 ? [k] : [];
  }
  function thenNowPick(months, tn) {
    var M = ms(months);
    if (M.length < 2) return null;
    var t = thenNowClean(tn) || {};
    var Y = [];
    M.forEach(function(m) {
      var y = m.slice(0, 4);
      if (Y.indexOf(y) < 0) Y.push(y);
    });
    var a = t.a && of(M, t.a).length ? t.a : Y.length > 1 ? Y[0] : M[0], b = t.b && of(M, t.b).length ? t.b : Y.length > 1 ? Y[Y.length - 1] : M[M.length - 1];
    if (a === b) {
      b = a === M[M.length - 1] ? M[0] : M[M.length - 1];
    }
    return { a: { k: a, n: thenNowName(a), m: of(M, a) }, b: { k: b, n: thenNowName(b), m: of(M, b) } };
  }

  // apps/bridge/src/carried/thennow-years-months-may.ts
  var names = { cutThennowYearsMonthsMay: { thenNowClean: thenNowClean, thenNowName: thenNowName, thenNowPeriods: thenNowPeriods, thenNowPick: thenNowPick } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/thennow-years-months-may.ts", "carried": ["cutThennowYearsMonthsMay"], "dropped": [], "where": [] });
})();
