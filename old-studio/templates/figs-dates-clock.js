// Made by tools/bridge.mjs from apps/bridge/src/carried/figs-dates-clock.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/figs-dates-clock.ts
  var CLOCKS = ["open", "left", "date", "time", "rate"];
  var CLOCK_PER = { s: 1, m: 60, h: 3600, d: 86400 };
  var DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
  var MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    fr: ["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"],
    es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
  };
  var isObj = function(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  };
  function dayNo(y, m, d) {
    y -= m <= 2 ? 1 : 0;
    var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  }
  var two = function(n2) {
    return (n2 < 10 ? "0" : "") + n2;
  };
  function group(n2, lang) {
    var sep = lang === "fr" ? "\u202F" : lang === "es" ? "." : ",";
    return String(n2).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }
  function clock(fg, at2, lang) {
    if (!isObj(fg) || CLOCKS.indexOf(fg.ck) < 0 || !isObj(at2)) return "";
    var L = MONTHS[lang] ? lang : "en", gone = Math.max(0, Math.floor(((+at2.ms || 0) - (+at2.open || 0)) / 1e3));
    if (fg.ck === "open") {
      var hh = Math.floor(gone / 3600), mm = Math.floor(gone % 3600 / 60), ss = gone % 60;
      return hh ? hh + ":" + two(mm) + ":" + two(ss) : mm + ":" + two(ss);
    }
    if (fg.ck === "time") return two(+at2.h || 0) + ":" + two(+at2.mi || 0);
    if (fg.ck === "date") {
      var mn = MONTHS[L][Math.max(1, Math.min(12, +at2.mo || 1)) - 1], d = +at2.d || 1, y = +at2.y || 2e3;
      return L === "es" ? d + " de " + mn + " de " + y : d + " " + mn + " " + y;
    }
    if (fg.ck === "left") {
      var m = DAY.exec(String(fg.to || ""));
      return m ? String(Math.max(0, dayNo(+m[1], +m[2], +m[3]) - dayNo(+at2.y || 2e3, +at2.mo || 1, +at2.d || 1))) : "";
    }
    var per = CLOCK_PER[fg.per] || 1, r = typeof fg.r === "number" ? fg.r : 1;
    return group(Math.floor(r * gone / per), L);
  }

  // apps/bridge/src/carried/figs-dates-clock.ts
  var names = { cutFigsDatesClock: { clock: clock, CLOCKS: CLOCKS, CLOCK_PER: CLOCK_PER } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/figs-dates-clock.ts", "carried": ["cutFigsDatesClock"], "dropped": [], "where": [] });
})();
