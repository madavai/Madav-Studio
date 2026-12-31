// Made by tools/bridge.mjs from apps/bridge/src/carried/notice-sentence-language.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/notice-sentence-language.ts
  var NOTICE_FRAMES = {
    ntSpike: "{t}: {m} jumped to {v}, {p} above the average of {b}.",
    ntDip: "{t}: {m} dropped to {v}, {p} below the average of {b}.",
    ntHigh: "{t}: {m} is a record, {v}, the highest of {c}.",
    ntLow: "{t}: {m} is a record low, {v}, the lowest of {c}.",
    ntBreakUp: "{t}: a rise of {c} broke in {m}, down to {v}.",
    ntBreakDown: "{t}: a fall of {c} broke in {m}, up to {v}.",
    // how many periods, before the last ({b}) and in all ({c}), by the period they run by
    ntBd: "the {n} days before",
    ntBw: "the {n} weeks before",
    ntBm: "the {n} months before",
    ntBq: "the {n} quarters before",
    ntBy: "the {n} years before",
    ntCd: "{n} days",
    ntCw: "{n} weeks",
    ntCm: "{n} months",
    ntCq: "{n} quarters",
    ntCy: "{n} years",
    ntQ: "Q",
    ntW: "W"
    // (and how a quarter's and a week's short name begins: "Q4 26", "W51 26")
  };
  var FRAME_OF = { spike: "ntSpike", dip: "ntDip", high: "ntHigh", low: "ntLow", breakUp: "ntBreakUp", breakDown: "ntBreakDown" };
  var isObj = function(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  };
  var txt = function(v, n2) {
    return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2);
  };
  var fill = function(fr, map) {
    return String(fr || "").replace(/\{(\w+)\}/g, function(_, k) {
      return map[k] != null ? String(map[k]) : "";
    });
  };
  function pct(x, lang) {
    var n2 = Math.round(Math.abs(x) * 100);
    return lang === "fr" ? n2 + "\xA0%" : n2 + "%";
  }
  function noticeSay(x, t, o) {
    if (!x || !isObj(x)) return "";
    var key = FRAME_OF[x.kind || x.k];
    if (!key) return "";
    var frame = function(k) {
      return o && o.frames && isObj(o.frames) && typeof o.frames[k] === "string" && o.frames[k] ? o.frames[k] : NOTICE_FRAMES[k];
    };
    var fr = frame(key), g = /^[dwqy]$/.test(x.g) ? x.g : "m";
    var mn = x.m;
    if (x.key && o && typeof o.month === "function") {
      try {
        mn = o.month(x.key) || mn;
      } catch (e) {
      }
    }
    if (o && typeof o.t === "function") mn = o.t(mn);
    if (x.g === "q" || x.g === "w") mn = String(mn).replace(x.g === "q" ? /^Q(?=[1-4]( |$))/ : /^W(?=\d)/, frame(x.g === "q" ? "ntQ" : "ntW"));
    return fill(fr, { t: txt(t, 80), m: txt(mn, 40), v: x.v, p: x.p != null ? pct(x.p, o && o.lang) : "", n: x.n, b: fill(frame("ntB" + g), { n: x.n }), c: fill(frame("ntC" + g), { n: x.n }) });
  }

  // apps/bridge/src/carried/notice-sentence-language.ts
  var names = { cutNoticeSentenceLanguage: { NOTICE_FRAMES: NOTICE_FRAMES, noticeSay: noticeSay } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/notice-sentence-language.ts", "carried": ["cutNoticeSentenceLanguage"], "dropped": [], "where": [] });
})();
