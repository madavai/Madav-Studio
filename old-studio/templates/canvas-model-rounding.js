// Made by tools/bridge.mjs from apps/bridge/src/carried/canvas-model-rounding.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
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

  // packages/ground-figures/src/model-rounding.ts
  function fixed(x, nd) {
    if (!isFinite(x)) return String(x);
    var neg = x < 0, s = Math.abs(x).toFixed(Math.min(100, nd + 60)), dot = s.indexOf("."), whole = s.slice(0, dot), frac = s.slice(dot + 1);
    var keep = frac.slice(0, nd), rest = frac.slice(nd);
    var up;
    if (rest.charAt(0) > "5") up = true;
    else if (rest.charAt(0) < "5") up = false;
    else if (/[1-9]/.test(rest.slice(1))) up = true;
    else {
      var last = nd ? keep.charAt(nd - 1) : whole.charAt(whole.length - 1);
      up = +last % 2 === 1;
    }
    var digits = (whole + keep).split("").map(Number);
    if (up) {
      var i = digits.length - 1;
      while (i >= 0) {
        if (digits[i] === 9) {
          digits[i] = 0;
          i--;
        } else {
          digits[i]++;
          break;
        }
      }
      if (i < 0) digits.unshift(1);
    }
    var str = digits.join(""), w = str.slice(0, str.length - nd).replace(/^0+(?=\d)/, "") || "0", f = nd ? str.slice(str.length - nd) : "";
    var out = w + (nd ? "." + f : "");
    return neg && /[1-9]/.test(out) ? "-" + out : out;
  }
  function n(v) {
    var s = fixed(v, 3).replace(/0+$/, "").replace(/\.$/, "");
    return s === "" || s === "-0" ? "0" : s;
  }
  function int(v) {
    var k = parseInt(v, 10);
    if (isNaN(k)) throw new Error("not a number: " + v);
    return k;
  }

  // packages/ground-values/src/tabletools-chart-cleaner.ts
  function chartCleaner(ask) {
    function namedInks(c) {
      var o = {};
      Object.keys(c).slice(0, 60).forEach(function(k) {
        if (k.length <= 200 && !/[\u0000-\u001f]/.test(k) && k !== "__proto__" && typeof c[k] === "string" && ask.HEX.test(c[k])) o[k] = c[k].toUpperCase();
      });
      return o;
    }
    function chartPlain(k) {
      var o = plain(k, 0);
      ["colors", "pc"].forEach(function(x) {
        if (ask.isObj(k[x])) o[x] = namedInks(k[x]);
      });
      if (ask.isObj(k.hand) && Array.isArray(k.hand["*"])) {
        o.hand = ask.isObj(o.hand) ? o.hand : {};
        o.hand["*"] = plain(k.hand["*"], 1);
      }
      return o;
    }
    function plain(v, d) {
      if (v === null || typeof v === "boolean") return v;
      if (typeof v === "number") return isFinite(v) ? v : void 0;
      if (typeof v === "string") return v.slice(0, 600);
      if (d >= 6 || typeof v !== "object") return void 0;
      if (Array.isArray(v)) {
        var a = [];
        v.slice(0, 60).forEach(function(x) {
          x = plain(x, d + 1);
          if (x !== void 0) a.push(x);
        });
        return a;
      }
      var o = {};
      Object.keys(v).slice(0, 60).forEach(function(k) {
        if (!/^[A-Za-z_$][\w$-]{0,39}$/.test(k) || k === "__proto__" || k === "constructor" || k === "prototype") return;
        var x = plain(v[k], d + 1);
        if (x !== void 0) o[k] = x;
      });
      return o;
    }
    return { chartPlain: chartPlain, plain: plain };
  }

  // apps/bridge/src/carried/canvas-model-rounding.ts
  var names = { cutCanvasModelRounding: { chartCleaner: chartCleaner, fixed: fixed, int: int, n: n } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/canvas-model-rounding.ts", "carried": ["cutCanvasModelRounding"], "dropped": [], "where": [] });
})();
