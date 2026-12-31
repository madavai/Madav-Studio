// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-order-members-stand.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/order.ts
  function orderRules(ask) {
    var HOWS = [["value", "Largest first", "Smallest first"], ["name", "By name", "Z to A"], ["data", "As in the data", "Last row first"], ["by", "By another figure", "Its smallest first"], ["hand", "By hand", "Turned round"]], ALL = "*", MOST = 300;
    function names2(l) {
      var seen = {};
      return (Array.isArray(l) ? l : []).map(String).filter(function(n) {
        if (n.length > 200 || seen["=" + n]) return false;
        seen["=" + n] = 1;
        return true;
      }).slice(0, MOST);
    }
    function plain(d) {
      return !d.up && !d.so && d.sort !== "by" && d.sort !== "hand";
    }
    function clean(d, meas) {
      var o = {}, h = {};
      if (d.sort === "by" || d.sort === "hand") o.sort = d.sort;
      if (d.sort === "by") {
        if (d.sb && meas(String(d.sb))) o.sb = String(d.sb);
        else delete o.sort;
      }
      if (d.hand && typeof d.hand === "object" && !Array.isArray(d.hand)) Object.keys(d.hand).slice(0, 6).forEach(function(k) {
        var l = names2(d.hand[k]);
        if (l.length && /^[\w~:*-]{1,40}$/.test(k)) h[k] = l;
      });
      if (o.sort === "hand") {
        if (Object.keys(h).length) o.hand = h;
        else delete o.sort;
      }
      if (d.up) o.up = 1;
      if (d.tl && +d.top) o.tl = 1;
      if (d.so && (o.up || o.sort || d.sort === "name" || d.sort === "data")) o.so = 1;
      return o;
    }
    function for2(d) {
      return d.sort === "data" && !d.up ? { sort: "data" } : d.so ? d : { sort: "value" };
    }
    function sort(keys, d, o) {
      var how = d.sort || "value", rest = keys.indexOf("~") >= 0, l = keys.filter(function(k) {
        return k !== "~";
      }), turn = d.up ? -1 : 1, IN = ask.inData, at = {}, nm = {};
      function figs(f) {
        l.sort(function(x, y) {
          var a = f(x), b = f(y);
          if (a == null || b == null) return a == null && b == null ? IN(x, y) : a == null ? 1 : -1;
          return (b - a) * turn || IN(x, y);
        });
      }
      if (how === "hand" && o.hand) {
        o.hand.forEach(function(n, i) {
          at["=" + n] = i + 1;
        });
        l.forEach(function(k) {
          nm[k] = at["=" + o.name(k)] || 0;
        });
        l.sort(function(x, y) {
          var a = nm[x], b = nm[y];
          return !a || !b ? a ? -1 : b ? 1 : IN(x, y) : (a - b) * turn;
        });
      } else if (how === "name") {
        l.forEach(function(k) {
          nm[k] = String(o.name(k));
        });
        l.sort(function(x, y) {
          return (o.sorter ? o.sorter(nm[x], nm[y]) : nm[x].localeCompare(nm[y])) * turn;
        });
      } else if (how === "data") l.sort(function(x, y) {
        return IN(x, y) * turn;
      });
      else if (how === "by" && o.by) figs(o.by);
      else figs(o.val);
      return rest ? l.concat("~") : l;
    }
    function which(d, stood) {
      d = d || {};
      return stood || d.sort === "name" || d.sort === "by" || d.sort === "hand" || d.up && d.sort === "data" ? "first" : d.up && (d.sort || "value") === "value" ? "smallest" : "largest";
    }
    function moved(list, from, to) {
      var l = list.slice(), x = l.splice(from, 1)[0];
      if (x !== void 0) l.splice(Math.max(0, Math.min(l.length, to)), 0, x);
      return l;
    }
    return { HOWS: HOWS, ALL: ALL, clean: clean, plain: plain, for2: for2, sort: sort, which: which, moved: moved };
  }

  // apps/bridge/src/carried/views/lib/widgets-order-members-stand.ts
  var names = { cutWidgetsOrderMembersStand: { orderRules: orderRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-order-members-stand.ts", "carried": ["cutWidgetsOrderMembersStand"], "dropped": [], "where": [] });
})();
