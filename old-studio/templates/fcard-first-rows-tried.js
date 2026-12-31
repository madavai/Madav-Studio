// Made by tools/bridge.mjs from apps/bridge/src/carried/fcard-first-rows-tried.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-formulas/src/fcard-first-rows-tried.ts
  function cardFirstRows(ask) {
    var H = ask.place, FC = ask.hand, fcCard = ask.card, fcText = ask.text, fnV = ask.typing, form = ask.form, fcBox = ask.box, say = ask.say, big = ask.big;
    var fsWhole = ask.headings.whole, fsAt = ask.headings.at, fsHead = ask.headings.head, fsName = ask.headings.name, fsLike = ask.headings.like;
    function fsPrev() {
      var V = fnV(), c = V ? { k: "", parts: [] } : fcCard(), A = c && !(V && V.short) && (H.sheet && V || fsWhole(c) || c.k === "if") ? fsAt() : null, F = ask.formula(), X = ask.cells(), t = A && (V ? F.home(V.shut) : fcText()), T = A && A.own, k;
      if (!t) return null;
      k = [t, A.at.r, A.c].join();
      var fs = V ? [] : FC.vals.map(F.farAt);
      if (FC.prev && FC.prev.s === A.s && FC.prev.k === k && FC.prev.fs.every(function(x2, i) {
        return x2 === fs[i];
      })) return FC.prev;
      var o = FC.prev = { s: A.s, k: k, fs: fs, away: fs.filter(function(x2) {
        return typeof x2 === "string";
      })[0] || "", A: A, rows: [], fills: false, same: F.shift(t, 1, 0) === t || c.parts.some(function(q) {
        return q.k === "cells";
      }), whole: "", cell: "", over: false }, at0 = T ? fsFirst(A) : 0, from = T ? F.shift(V ? t : F.write({ k: c.k, vals: FC.vals.map(function(v, i) {
        return c.parts[i].k === "col" && v ? F.fixed(v) : v;
      }) }), at0 - A.r, 0) : t, R = F.refs(t).map(function(x2) {
        return x2.box;
      }), r, key = c.k === "find" ? fsHead(A, 2) : null, by;
      var SELF = "This formula reads the column it would stand in. Choose a cell in an empty column first.";
      o.text = from;
      o.r0 = at0;
      if (F.wide(t)) {
        r = X.trial(A.s, t, A.at.r, A.c);
        r = r.box || r.no && r.no.size;
        if (r && r[0] > 1) o.same = o.fills = true;
      }
      if (R.some(function(b) {
        return A.c >= b.c0 && A.c <= b.c1 && A.at.r >= b.r0 && A.at.r <= b.r1;
      })) o.cell = SELF;
      else if (T && A.at.r === T.r) o.cell = H.room ? "This is the row of the headings: fill the whole column, or press a cell under it." : "This is the row of the headings: The whole column puts it in every row under it.";
      else if (!A.rows && !o.same && A.r !== A.at.r) o.cell = "This cell stands beside no row under the headings.";
      if (T && R.some(function(b) {
        return A.c >= b.c0 && A.c <= b.c1 && T.a <= b.r1 && T.b >= b.r0;
      })) o.whole = SELF;
      if (!T) return o;
      if (!o.whole) {
        o.over = !/^=/.test(X.raw(A.s, T.a, A.c)) && X.letters(A.s, A.c, T.a, T.b) > 0;
      }
      if (o.same || o.whole || o.away) return o;
      if (r = fsRises(A, t, at0)) {
        o.whole = r;
        return o;
      }
      by = key && key.mine ? key.c : T.c0 === A.c ? Math.min(T.c1, T.c0 + 1) : T.c0;
      for (r = at0; r >= 0 && r <= T.b && o.rows.length < 3; r = fsNext(A, r + 1)) {
        var x = X.trial(A.s, F.shift(from, r - at0, 0), r, A.c, X.cell(A.s, r, A.c).nf || (V ? null : form(from)));
        o.rows.push({ r: r, name: String(X.shows(A.s, r, by)), t: String(x.t), e: x.v && x.v.e ? x.v : "" });
      }
      if (key && key.mine && fs[1]) o.look = [{ c: key.c, r0: T.a, r1: T.b }, { far: { s: A.T[fsHead(A, 1).tab].far, c: A.T[fsHead(A, 1).tab].keys[fsHead(A, 1).c] }, n: fs[1].vals.length }];
      else if (key && key.mine && fcBox(FC.vals[1])) o.look = [{ c: key.c, r0: T.a, r1: T.b }, fcBox(FC.vals[1])];
      return o;
    }
    function fsRuns(A) {
      var X = ask.cells();
      return H.room && X.runs && !(X.takes && X.takes(A.s, A.c)) ? X.runs(A.s) : null;
    }
    function fsNext(A, r) {
      var K = fsRuns(A);
      return K ? K.next(r) : r;
    }
    function fsFirst(A) {
      var r = fsNext(A, A.own.a);
      return r < 0 || r > A.own.b ? A.own.a : r;
    }
    function fsRises(A, t, r0) {
      var F = ask.formula(), X = ask.cells(), T = A.own, bare = fsBare(A), title = bare ? fsTitle(A) : "", words = function(r, c) {
        return bare && r === T.r && c === A.c ? title : c < X.cols(A.s) ? X.shows(A.s, r, c) : "";
      }, q = F.rise(t, A.r, r0, T.b, T.a, { own: A.s.own, words: words, next: function(r) {
        return fsNext(A, r);
      }, figure: function(w) {
        return !!X.tnum(w) || F.day(w) || /^\s*(TRUE|FALSE)\s*$/i.test(w);
      }, ask: function(x, r, cells) {
        return X.trial(A.s, x, r, A.c, null, cells);
      } });
      return !q ? "" : (q.at || q.far ? "In row " + (q.r + 1) + " this formula would read " + (q.far || F.addr(q.at[0], q.at[1])) + ", over the first row of the data." : "In row " + (q.r + 1) + " this formula would name a cell over the sheet.") + " Hold that cell with $, or fill down from here.";
    }
    function fsFound() {
      var o = fsPrev(), J;
      if (!o || !o.look || !o.look[1].far && o.look[1].c0 !== o.look[1].c1) return "";
      J = FC.job;
      if (!J || J.of !== o) {
        J = FC.job = { of: o, w: ask.cells().found(o.s, o.look[0], o.look[1].far ? o.look[1] : { c: o.look[1].c0, r0: o.look[1].r0, r1: o.look[1].r1 }), sum: null };
        if (J.w.more((o.look[1].far ? o.look[1].n : o.look[1].r1 - o.look[1].r0) < 2e4 ? 2e4 : 0)) J.sum = J.w.sum();
        else (function run() {
          ask.later(function() {
            if (FC.job !== J) return;
            if (!J.w.more(2e4)) {
              run();
              return;
            }
            J.sum = J.w.sum();
            ask.again();
          });
        })();
      }
      if (!J.sum) return "Counting\u2026";
      var y = J.sum.yes, n = J.sum.no, rows = function(k) {
        return k === 1 ? "1 row" : big(k) + " rows";
      };
      return !n ? "Found for every row." : !y ? "Found for no row." : "Found for " + rows(y) + ", not for " + big(n) + ".";
    }
    function fsTitle(A) {
      var k = FC.card, at = function(i) {
        var y = fsHead(A, i);
        return y ? fsName(A.T[y.tab], y.c) : "";
      }, a = at(0), of = function(w) {
        return say(w) + " " + a;
      }, had = (A.own.heads || []).map(fsLike), t, n = 1;
      t = k === "find" ? a : k === "sumif" ? of("Total of") : k === "avgif" ? of("Average of") : k === "maxif" ? of("Largest of") : k === "minif" ? of("Smallest of") : k === "work" ? say("Working days") : k === "countif" ? say("Number of rows") : k === "share" ? of("Share of") : k === "grow" ? of("Growth of") : k === "run" ? of("Running total of") : k === "rank" ? of("Rank by") : k === "math" ? a + " " + told1(1) + " " + (at(2) || ask.formula().shown(FC.vals[2])) : k === "join" ? a + ", " + at(2) : k === "round" ? of("Rounded") : k === "days" ? say("Days") : k === "month" ? say("Month") : k === "part" ? at(2) : k === "look" ? a : "";
      t = String(t).trim() || say("Result");
      a = t;
      while (had.indexOf(fsLike(t)) >= 0) t = a + " " + ++n;
      return t;
    }
    function fsBare(A) {
      return A.own.r >= 0 && !String(ask.cells().raw(A.s, A.own.r, A.c)).trim();
    }
    function told1(i) {
      return fcCard().parts[i].list.filter(function(o) {
        return o[0] === FC.vals[i];
      })[0][2];
    }
    return { prev: fsPrev, runs: fsRuns, found: fsFound, title: fsTitle, bare: fsBare };
  }

  // apps/bridge/src/carried/fcard-first-rows-tried.ts
  var names = { cutFcardFirstRowsTried: { cardFirstRows: cardFirstRows } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fcard-first-rows-tried.ts", "carried": ["cutFcardFirstRowsTried"], "dropped": [], "where": [] });
})();
