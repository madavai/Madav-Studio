// Made by tools/bridge.mjs from apps/bridge/src/carried/exact.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-figures/src/exact.ts
  var S = 1e4;
  var MAX = 9007199254740991;
  function units(x) {
    if (typeof x !== "number" || !isFinite(x)) return null;
    var n2 = Math.round(x * S);
    return n2 / S === x && Math.abs(n2) <= MAX ? n2 : null;
  }
  function whole(v) {
    var n2 = Math.round(Math.abs(v));
    return v < 0 && n2 ? -n2 : n2;
  }
  function plain(v) {
    var a = Math.abs(v), t;
    if (a >= 1 && a < 1e3) {
      t = a < 100 ? 100 : 10;
      var n2 = units(a);
      a = Math.round(n2 === null ? a * t : n2 * t / S) / t;
      if (a % 1) return (v < 0 ? "-" : "") + a;
    }
    if (!(a > 0 && a < 1)) return (v < 0 ? "-" : "") + String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    t = a.toFixed(4);
    if (!+t) t = a.toFixed(Math.min(20, Math.ceil(-Math.log(a) / Math.LN10)));
    t = t.replace(/\.?0+$/, "") || "0";
    return (v < 0 && t !== "0" ? "-" : "") + t;
  }
  function pct(v) {
    var a = Math.abs(v);
    var t = a >= 10 || !a ? String(Math.round(a)) : a.toFixed(1);
    if (a && !+t) t = plain(+a.toPrecision(1));
    return (v < 0 && +t ? "-" : "") + t + "%";
  }
  function cell(v) {
    return v == null ? "" : Math.abs(v) < 1 ? +plain(v) : Math.round(v * 100) / 100;
  }
  function parts(a, dec) {
    var t = a.toFixed(dec).split(".");
    t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return t.join(".");
  }
  function shape(v, o) {
    if (v == null || isNaN(v)) return "\u2013";
    var nf = o.nf || "", dec = o.dec === "" || o.dec == null ? null : +o.dec, a = Math.abs(v);
    if (nf === "acc" && !a) return "\u2013";
    var cur = nf === "cur" || nf === "acc" || nf !== "num" && o.money ? o.cur || "" : "", tail = nf === "cur" || nf === "acc" ? "" : o.tail || "";
    var t = nf === "k" ? parts(a / 1e3, dec == null ? 1 : dec) + "K" : nf === "mil" ? parts(a / 1e6, dec == null ? 2 : dec) + "M" : dec == null ? plain(a) : parts(a, dec);
    return nf === "acc" ? v < 0 ? "(" + cur + t + ")" : cur + t : (v < 0 ? "-" : "") + cur + t + tail;
  }
  function word(given) {
    var name = String(given == null ? "" : given);
    return /^[A-Z][^A-Z]*$/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
  }
  var exact = { shape: shape, plain: plain, cell: cell, pct: pct, word: word, whole: whole };

  // apps/bridge/src/carried/exact.ts
  var names = { exact: exact };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/exact.ts", "carried": ["exact"], "dropped": [], "where": [] });
})();
