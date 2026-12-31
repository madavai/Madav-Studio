// Made by tools/bridge.mjs from apps/bridge/src/carried/board-foot-words-three.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-counting/src/board.ts
  function boardRules(ask) {
    var DAY = /^\d{4}-\d{2}-\d{2}$/;
    function num2(v) {
      return typeof v === "number" && isFinite(v) ? v : 0;
    }
    function after(v, p) {
      return num2(v) * (100 + p) / 100;
    }
    function figs(cards, r, bd) {
      var C = ask.cols(bd), R = ask.row(r), out = { cols: C.map(function(x) {
        return { n: x[0], p: x[1], cards: [], now: 0, after: 0 };
      }), now: 0, after: 0 };
      (Array.isArray(cards) ? cards : []).forEach(function(c) {
        if (!c) return;
        var i = ask.col(R, c.k, C.length), x = out.cols[i], v = num2(c.v);
        x.cards.push(c.k);
        x.now += v;
        x.after += after(v, x.p);
        out.now += v;
        out.after += after(v, x.p);
      });
      return out;
    }
    function decide(r, day) {
      var o = ask.row(r);
      if (typeof day === "string" && DAY.test(day)) o.at = day;
      return o;
    }
    function undecide(r) {
      var o = ask.row(r);
      o.at = "";
      return o;
    }
    function decision(cards, r, bd) {
      var C = ask.cols(bd), R = ask.row(r);
      return (Array.isArray(cards) ? cards : []).filter(Boolean).map(function(c) {
        var i = ask.col(R, c.k, C.length);
        return [String(c.n != null ? c.n : c.k), C[i][0], num2(c.v), after(c.v, C[i][1])];
      });
    }
    return { figs: figs, decide: decide, undecide: undecide, decision: decision };
  }

  // packages/ground-words/src/board-foot-words-three.ts
  var num = function(v) { return typeof v === "number" && isFinite(v) ? v : 0 };
  var W = {
    en: { now: "Now", aft: "after the board", on: "Decided on", not: "Not decided" },
    fr: { now: "Maintenant", aft: "apr\xE8s le tableau", on: "D\xE9cid\xE9 le", not: "Pas d\xE9cid\xE9" },
    es: { now: "Ahora", aft: "tras el tablero", on: "Decidido el", not: "Sin decidir" }
  };
  function boardSays(f, o) {
    o = o || {};
    var w = W[o.lang] || W.en, fmt = typeof o.fmt === "function" ? o.fmt : function(v) { return String(Math.round(v)) }, ch = num(f && f.after) - num(f && f.now);
    return w.now + " " + fmt(num(f && f.now)) + " \xB7 " + w.aft + " " + fmt(num(f && f.after)) + ", " + (ch > 0 ? "+" : ch < 0 ? "\u2212" : "") + fmt(Math.abs(ch)) + " \xB7 " + (o.at ? w.on + " " + o.at : w.not);
  }

  // apps/bridge/src/carried/board-foot-words-three.ts
  var names = { cutBoardFootWordsThree: { boardRules: boardRules, boardSays: boardSays } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/board-foot-words-three.ts", "carried": ["cutBoardFootWordsThree"], "dropped": [], "where": [] });
})();
