// Made by tools/bridge.mjs from apps/bridge/src/carried/collect-piece-cleaned.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-values/src/collect-piece-cleaned.ts
  function basketPieces() {
    var MAX = 40;
    function text(v, n) {
      return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
    }
    function okKey(k) {
      return /^[a-z0-9][a-z0-9-]{0,60}$/.test(String(k || ""));
    }
    function one(p) {
      if (!p || typeof p !== "object" || Array.isArray(p) || !okKey(p.from)) return null;
      var o = { from: String(p.from) };
      if (/^[\w-]{1,40}$/.test(String(p.std || ""))) o.std = String(p.std);
      else if (p.kpi && typeof p.kpi === "object" && !Array.isArray(p.kpi)) {
        var k = "";
        try {
          k = JSON.stringify(p.kpi);
        } catch (e) {
          return null;
        }
        if (k.length > 6e3) return null;
        o.kpi = JSON.parse(k);
        ["id", "tab", "at", "over", "hide", "shows", "se", "pk"].forEach(function(f) {
          delete o.kpi[f];
        });
      } else return null;
      var n = text(p.name, 80);
      if (n) o.name = n;
      if (okKey(p.at)) o.at = String(p.at);
      return o;
    }
    function sig(p) {
      return p.from + "" + (p.std ? "s" + p.std : "k" + JSON.stringify(p.kpi));
    }
    function clean(raw) {
      var l = raw && typeof raw === "object" && Array.isArray(raw.list) ? raw.list : [], seen = {}, out = [];
      l.forEach(function(x) {
        var p = one(x);
        if (!p || out.length >= MAX) return;
        var s = sig(p);
        if (seen[s]) return;
        seen[s] = 1;
        out.push(p);
      });
      return { list: out, keep: raw && raw.keep ? 1 : 0 };
    }
    function has(b, p) {
      var q = one(p);
      if (!q) return false;
      var s = sig(q);
      return clean(b).list.some(function(x) {
        return sig(x) === s;
      });
    }
    function add(b, p) {
      var c = clean(b), q = one(p);
      if (!q || has(c, q)) return { b: c, added: false, full: false };
      if (c.list.length >= MAX) return { b: c, added: false, full: true };
      c.list.push(q);
      return { b: c, added: true, full: false };
    }
    function drop(b, p) {
      var c = clean(b), q = one(p);
      if (!q) return c;
      var s = sig(q);
      c.list = c.list.filter(function(x) {
        return sig(x) !== s;
      });
      return c;
    }
    function empty(b) {
      var c = clean(b);
      c.list = [];
      return c;
    }
    function keeping(b, on) {
      var c = clean(b);
      c.keep = on ? 1 : 0;
      return c;
    }
    function pages(b) {
      var at = {};
      clean(b).list.forEach(function(x) {
        at[x.at || x.from] = 1;
      });
      return Object.keys(at).length;
    }
    function says(b) {
      var n = clean(b).list.length, m = pages(b);
      return n + " from " + m + (m === 1 ? " dashboard" : " dashboards");
    }
    function tile(p, id) {
      var q = one(p);
      if (!q) return null;
      var o = { id: String(id || ""), type: "far", from: q.from, size: "w6" };
      if (q.std) {
        o.std = q.std;
        if (q.name) o.name = q.name;
      } else {
        o.kpi = q.kpi;
        if (q.kpi.size && /^w(3|4|5|6|8|9|12)$/.test(String(q.kpi.size))) o.size = q.kpi.size;
        delete o.kpi.size;
      }
      return o;
    }
    return { MAX: MAX, one: one, sig: sig, clean: clean, has: has, add: add, drop: drop, empty: empty, keeping: keeping, pages: pages, says: says, tile: tile };
  }

  // apps/bridge/src/carried/collect-piece-cleaned.ts
  var names = { cutCollectPieceCleaned: { basketPieces: basketPieces } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/collect-piece-cleaned.ts", "carried": ["cutCollectPieceCleaned"], "dropped": [], "where": [] });
})();
