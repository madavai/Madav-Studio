// Made by tools/bridge.mjs from apps/bridge/src/carried/periods.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers2 = Object.keys(offered);
    for (var i = 0; i < offers2.length; i += 1) {
      var name = offers2[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order2 = list.carried.slice().sort(function(a2, b) { return a2.split(".").length - b.split(".").length || (a2 < b ? -1 : a2 > b ? 1 : 0) });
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
      var next2 = holder[steps[i]];
      if (!isHolder(next2) && list.where.includes(name)) return;
      if (!isHolder(next2)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next2;
    }
    holder[last] = offered[name];
  }

  // packages/ground-counting/src/periods-words.ts
  var MONTH_KEY = /^(\d{4})-(\d\d)$/;
  var DAY_KEY = /^(\d{4})-(\d\d)-(\d\d)$/;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var BARE = /^(\d\d|Q[1-4]|W\d\d|\d\d-\d\d)$/;
  function periodName(k, long) {
    k = String(k == null ? "" : k);
    var x;
    if (BARE.test(k)) return periodName("2000-" + k, long).replace(/,? 2000$/, "");
    if (/^\d{4}$/.test(k)) return k;
    if (x = /^(\d{4})-Q([1-4])$/.exec(k)) return "Q" + x[2] + " " + x[1];
    if (x = /^(\d{4})-W(\d\d)$/.exec(k)) return "Week " + +x[2] + ", " + x[1];
    if (x = MONTH_KEY.exec(k)) return ((long ? LONG : MON)[+x[2] - 1] || x[2]) + " " + x[1];
    if (x = DAY_KEY.exec(k)) return +x[3] + " " + ((long ? LONG : MON)[+x[2] - 1] || x[2]) + " " + x[1];
    return k || "No date";
  }
  function periodParts(k) {
    var x;
    k = String(k);
    if (/^\d{4}$/.test(k)) return { g: "y", y: +k };
    if (x = /^(\d{4})-([QW])(\d+)$/.exec(k)) return { g: x[2].toLowerCase(), y: +x[1], n: +x[3] };
    return (x = DAY_KEY.exec(k)) ? { g: "d", y: +x[1], n: +x[2], d: +x[3] } : (x = MONTH_KEY.exec(k)) ? { g: "m", y: +x[1], n: +x[2] } : null;
  }
  function periodShort(k, year) {
    var x = periodParts(k), y = x && year ? " " + String(k).slice(2, 4) : "";
    if (!x) return BARE.test(k) ? periodShort("2000-" + k) : periodName(k);
    return x.g === "y" ? String(k) : (x.g === "q" ? "Q" + x.n : x.g === "w" ? "W" + x.n : x.g === "m" ? MON[x.n - 1] || k : x.d + " " + (MON[x.n - 1] || k)) + y;
  }

  // packages/ground-counting/src/periods.ts
  var GROUPS = [["y", "Year"], ["q", "Quarter"], ["m", "Month"], ["w", "Week"], ["d", "Day"]];
  var WORDS = { y: ["years", "a year"], q: ["quarters", "a quarter"], m: ["months", "a month"], w: ["weeks", "a week"], d: ["days", "a day"] };
  var PART = /^(.+):([yqmwd])([+-]?)$/;
  function two(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function offers(days) {
    return GROUPS.slice(0, days ? 5 : 3).map(function(g) {
      return g[0];
    });
  }
  function holds(keys) {
    var d = 0, m = 0, n = 0;
    (keys || []).forEach(function(v) {
      var k = String(v == null ? "" : v);
      if (!k) return;
      n++;
      if (DAY_KEY.test(k)) d++;
      else if (MONTH_KEY.test(k)) m++;
    });
    return n && d === n ? "d" : n && m === n ? "m" : "";
  }
  function count(y, m, d) {
    y -= m <= 2 ? 1 : 0;
    var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1;
    return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  }
  function week(y, m, d) {
    var n = count(y, m, d), wd = ((n + 2) % 7 + 7) % 7 + 1, thu = n - wd + 4, lo = y - 1, hi = y + 1;
    var yr = thu < count(y, 1, 1) ? lo : thu >= count(hi, 1, 1) ? hi : y;
    return yr + "-W" + two(Math.floor((thu - count(yr, 1, 1)) / 7) + 1);
  }
  function day(n) {
    var z = Math.floor(n) + 693899, era, doe, yoe, doy, mp, m;
    era = Math.floor(z / 146097);
    doe = z - era * 146097;
    yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
    doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
    mp = Math.floor((5 * doy + 2) / 153);
    m = mp + (mp < 10 ? 3 : -9);
    return ("000" + (yoe + era * 400 + (m <= 2 ? 1 : 0))).slice(-4) + "-" + two(m) + "-" + two(doy - Math.floor((153 * mp + 2) / 5) + 1);
  }
  function key(k, g) {
    k = String(k == null ? "" : k);
    var d = DAY_KEY.exec(k), m = d || MONTH_KEY.exec(k);
    if (!m) return "";
    if (g === "y") return m[1];
    if (g === "q") return m[1] + "-Q" + Math.ceil(+m[2] / 3);
    if (g === "m" || !d) return m[1] + "-" + m[2];
    return g === "w" ? week(+d[1], +d[2], +d[3]) : k;
  }
  function called(v) {
    var l = [];
    GROUPS.forEach(function(g) {
      var k = key(v, g[0]);
      if (k) [k, of(k, "-"), of(k, "+")].forEach(function(x) {
        l.push(x, periodName(x), periodName(x, true), periodShort(x, true), periodShort(x, false));
      });
    });
    return l;
  }
  function many(g) {
    return (WORDS[g] || WORDS.m)[0];
  }
  function a(g) {
    return (WORDS[g] || WORDS.m)[1];
  }
  function dim(k, g, w) {
    return k + ":" + g + (w || "");
  }
  function part(d) {
    var x = PART.exec(String(d == null ? "" : d));
    return x ? { k: x[1], g: x[2], w: x[3] } : null;
  }
  function of(k, w) {
    k = String(k == null ? "" : k);
    return !w || !k ? k : w === "+" ? k.slice(0, 4) : k.slice(5) || k;
  }
  function all(g) {
    var n = g === "m" ? 12 : g === "q" ? 4 : 0, o = [], i;
    for (i = 1; i <= n; i++) o.push(g === "q" ? "Q" + i : two(i));
    return o;
  }
  function back(k) {
    k = String(k);
    return /^\d{4}/.test(k) ? ("000" + (+k.slice(0, 4) - 1)).slice(-4) + k.slice(4) : k;
  }
  function next(k) {
    var x = periodParts(k);
    if (!x) return k;
    if (x.g === "y") return String(x.y + 1);
    if (x.g === "q") return x.n > 3 ? x.y + 1 + "-Q1" : x.y + "-Q" + (x.n + 1);
    if (x.g === "m") return x.n > 11 ? x.y + 1 + "-01" : x.y + "-" + two(x.n + 1);
    if (x.g === "d") return day(count(x.y, x.n, x.d) - 693899 + 1);
    var n = count(x.y, 1, 4);
    n = n - ((n + 2) % 7 + 7) % 7 + x.n * 7;
    return key(day(n - 693899), "w");
  }
  function word(g) {
    var f = GROUPS.filter(function(x) {
      return x[0] === g;
    })[0];
    return f ? f[1] : "";
  }
  var periodRules = { GROUPS: GROUPS, offers: offers, holds: holds, key: key, day: day, name: periodName, word: word, many: many, a: a, dim: dim, part: part, of: of, all: all, back: back, next: next, short: periodShort, called: called };

  // apps/bridge/src/carried/periods.ts
  var names = { periods: periodRules };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/periods.ts", "carried": ["periods"], "dropped": [], "where": [] });
})();
