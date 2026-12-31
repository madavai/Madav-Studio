// Made by tools/bridge.mjs from apps/bridge/src/carried/fpicks-functions-do-examples.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    for (var i3 = 0; i3 < order.length; i3 += 1) hang(shared, offered, list, order[i3]);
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

  // packages/ground-formulas/src/fpicks.ts
  function formulaPicks(ask) {
    var I = ask.inner, host = I.host, limits = I.limits, on = I.on, FNS = I.FNS, colAZ = I.colAZ, farHome = I.farHome, farLow = I.farLow, farName = I.farName, farPast = I.farPast, farSay = I.farSay, farSpoken = I.farSpoken, fmKnown = I.fmKnown, fmLex = I.fmLex, fmShift = I.fmShift, fmTree = I.fmTree, numSay = I.numSay, refSay = I.refSay, tnum = I.tnum;
    var CMP = [[">", "is more than", ">"], ["<", "is less than", "<"], ["=", "is equal to", "="], [">=", "is at least", "\u2265"], ["<=", "is at most", "\u2264"], ["<>", "is not", "\u2260"]];
    var SEPS = [[" ", "with a space", "Space"], ["", "with nothing between", "Nothing"], [", ", "with a comma", "Comma"], [" - ", "with a dash", "Hyphen"]];
    var SIGNS = [["*", "times", "\xD7"], ["+", "plus", "+"], ["-", "minus", "\u2212"], ["/", "divided by", "\xF7"]];
    var ONE = { sum: "SUM", avg: "AVERAGE", count: "COUNT", min: "MIN", max: "MAX" }, CELLS = [{ k: "cells", name: "The cells" }];
    var OPS2 = [["=", "is", "="], ["<>", "is not", "\u2260"], [">", "is more than", ">"], [">=", "is at least", "\u2265"], ["<", "is less than", "<"], ["<=", "is at most", "\u2264"], ["~", "is between", "\u2026"]];
    function when(i, two, of) {
      var on2 = two ? [i] : void 0;
      return [{ k: "col", name: "The heading", join: two ? "and where" : "where", of: of, on: on2 }, { k: "pick", name: "Compared", list: OPS2, on: on2 }, { k: "val", name: "With", row: 1, of: i, on: on2 }, { k: "val", name: "And", join: "and", row: 1, of: i, on: [i + 1, "~"] }];
    }
    function where(k, name, say2, one, find) {
      return { k: k, g: "By headings", name: name, say: say2, more: one ? 5 : 4, find: find, parts: (one ? [{ k: "col", name: one }] : []).concat(when(one ? 1 : 0, false, one ? 0 : void 0), when(one ? 5 : 4, true, 0)) };
    }
    var PCT = { k: "pct", d: 1 };
    var CARDS = [
      { k: "find", g: "By headings", name: "Look up", say: "Brings", find: "xlookup vlookup index match search price list chercher rechercher trouver buscar traer lista", parts: [{ k: "col", name: "What to bring" }, { k: "col", name: "Where to look", join: "from the rows where", of: 0 }, { k: "mine", name: "What to look for", join: "is the same as", row: 1 }, { k: "else", name: "Where nothing is found", join: "or shows", list: ["Not found", ""] }] },
      where("sumif", "Add up where\u2026", "Adds up", "What to add up", "sumif sumifs total condition somme si suma si"),
      where("countif", "Count where\u2026", "Counts the rows", "", "countif countifs how many condition nombre combien cuantos contar si"),
      where("avgif", "Average where\u2026", "Averages", "What to average", "averageif averageifs mean condition moyenne promedio"),
      where("maxif", "Largest where\u2026", "Shows the largest", "What to look through", "maxifs maximum highest biggest condition plus grand mayor maximo si"),
      where("minif", "Smallest where\u2026", "Shows the smallest", "What to look through", "minifs minimum lowest condition plus petit menor minimo si"),
      { k: "share", g: "By headings", name: "Share of the total", say: "Shows", nf: PCT, find: "percent percentage % part pourcentage porcentaje", parts: [{ k: "mine", name: "The figure", row: 1 }, { k: "col", name: "The total of", join: "as a share of the total of", from: 0 }] },
      { k: "grow", g: "By headings", name: "Growth against the row above", say: "Shows the growth of", end: "against the row above", nf: PCT, find: "percent change increase month before previous croissance evolution crecimiento variacion", parts: [{ k: "mine", name: "The figure", row: 1 }] },
      { k: "run", g: "By headings", name: "Running total", say: "Adds up", end: "from the first row down to this one", find: "cumulative sum so far cumul acumulado", parts: [{ k: "run", name: "What to add up" }] },
      { k: "rank", g: "By headings", name: "Rank", say: "Ranks", find: "rank order position place largest best rang classement puesto posicion", parts: [{ k: "mine", name: "The figure", row: 1 }, { k: "col", name: "Among", join: "among", from: 0 }, { k: "pick", name: "In which order", list: [[0, "with the largest first", "Largest"], [1, "with the smallest first", "Smallest"]] }] },
      { k: "work", g: "By headings", name: "Working days between", say: "Counts the working days from", end: "(both counted)", find: "networkdays business weekdays dates jours ouvres laborables habiles", parts: [{ k: "mine", name: "The first date", row: 1 }, { k: "mine", name: "The last date", join: "until", row: 1 }] },
      { k: "math", g: "By headings", room: 1, name: "Multiply, add, subtract or divide", say: "Works out", parts: [{ k: "mine", name: "The first figure", row: 1 }, { k: "pick", name: "What to do", list: SIGNS }, { k: "val", name: "The second figure", row: 1 }] },
      { k: "sum", g: "Figures", name: "Add up", say: "Adds up", parts: CELLS },
      { k: "avg", g: "Figures", name: "Average", say: "Averages", parts: CELLS },
      { k: "count", g: "Figures", name: "Count", say: "Counts the figures in", parts: CELLS },
      { k: "min", g: "Figures", name: "Smallest", say: "Shows the smallest of", parts: CELLS },
      { k: "max", g: "Figures", name: "Largest", say: "Shows the largest of", parts: CELLS },
      { k: "round", g: "Figures", name: "Round a figure", say: "Rounds", parts: [{ k: "cell", name: "The figure" }, { k: "pick", name: "Decimals", list: [[0, "to a whole number", "0"], [1, "to 1 decimal", "1"], [2, "to 2 decimals", "2"]] }] },
      { k: "if", g: "Choices", name: "If \u2026 then", say: "If", parts: [{ k: "cell", name: "This cell", row: 1 }, { k: "pick", name: "Compared", list: CMP }, { k: "val", name: "With", row: 1, of: 0 }, { k: "val", name: "Then show", join: "then show", row: 1 }, { k: "val", name: "Else show", join: "else show", row: 1 }] },
      { k: "join", g: "Words", name: "Join words", say: "Joins", parts: [{ k: "cell", name: "The first words" }, { k: "pick", name: "Between them", list: SEPS }, { k: "cell", name: "The second words", join: "and" }] },
      { k: "part", g: "Words", name: "A part of words", say: "Shows", parts: [{ k: "pick", name: "Which part", list: [["LEFT", "the first", "Start"], ["RIGHT", "the last", "End"]] }, { k: "num", name: "How many letters" }, { k: "cell", name: "The words", join: "letters of" }] },
      { k: "today", g: "Dates", name: "Today", say: "Shows today\u2019s date", parts: [] },
      { k: "days", g: "Dates", name: "Days between", say: "Counts the days from", parts: [{ k: "cell", name: "The first date" }, { k: "cell", name: "The second date", join: "until" }] },
      { k: "month", g: "Dates", name: "Month of", say: "Shows the month of", parts: [{ k: "cell", name: "The date" }] },
      { k: "look", g: "Cells", name: "Look at another cell", say: "Shows what is in", parts: [{ k: "cell", name: "The cell" }] }
    ];
    function cardOf(k) {
      for (var i = 0; i < CARDS.length; i++) if (CARDS[i].k === k) return CARDS[i];
      return null;
    }
    function quote(t) {
      return '"' + String(t).replace(/"/g, '""') + '"';
    }
    function termOf(x) {
      if (!x) return null;
      if (x.k === "ref") return refSay(x);
      if (x.k === "far") return farSay(x);
      if (x.k === "rng") return refSay(x.a) + ":" + refSay(x.b);
      if (x.k === "n") return numSay(x.v);
      if (x.k === "neg" && x.a.k === "n") return "-" + numSay(x.a.v);
      if (x.k === "s") return quote(x.v);
      return null;
    }
    function pkTerm(typed2) {
      var t = String(typed2 == null ? "" : typed2).trim(), x;
      if (!t) return "";
      if (/^\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6}(:\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6})?$/.test(t) || isAll(t)) return t.toUpperCase();
      if (/^'.+\]$/.test(t)) {
        x = farHome("=" + t).slice(1);
        if (isFar(x)) return x;
      }
      x = tnum(t);
      return x && !x.pct ? numSay(x.v) : quote(t.slice(0, limits().cell));
    }
    function isAll(term) {
      return typeof term === "string" && /^(\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[1-9][0-9]{0,6}:\$?[1-9][0-9]{0,6})$/.test(term);
    }
    function isFar(term) {
      return typeof term === "string" && /^'#[a-z0-9]{4,12}'\[[a-z0-9_]{1,40}\]$/.test(term);
    }
    function isCol(x) {
      return !!x && (x.k === "rng" || x.k === "far");
    }
    function pkShown(term) {
      term = String(term == null ? "" : term);
      return /^".*"$/.test(term) ? term.slice(1, -1).replace(/""/g, '"') : isFar(term) ? farSpoken("=" + term).slice(1) : term;
    }
    function inList(list, v) {
      return list.some(function(o) {
        return o[0] === v;
      });
    }
    function lit(t) {
      var x = tnum(t);
      return x && !x.pct ? numSay(x.v) : quote(t);
    }
    function critOf(x) {
      if (x.k === "op" && x.o === "&" && x.a.k === "s" && x.b.k === "ref" && inList(OPS2, x.a.v)) return [x.a.v, refSay(x.b)];
      if (x.k !== "s") return isCol(x) || termOf(x) === null ? null : ["=", termOf(x)];
      var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(x.v), op = m[1] || "=", t = m[2];
      if (op === "=" || op === "<>") {
        if (/[*?]/.test(t.replace(/~[*?]/g, ""))) return null;
        t = t.replace(/~([*?])/g, "$1");
      }
      return [op, lit(t)];
    }
    function critSay(op, v) {
      var words = /^"/.test(v), ref = !words && /^\$?[A-Z]/.test(v), t = pkShown(v), safe = words && (op === "=" || op === "<>") ? t.replace(/[*?]/g, "~$&") : t;
      if (ref) return op === "=" ? v : quote(op) + "&" + v;
      if (op !== "=") return quote(op + safe);
      return !words ? v : quote((/^[<>=]/.test(t) ? "=" : "") + safe);
    }
    function condsOf(a, i) {
      var out = [], c, d, vals = [];
      if ((a.length - i) % 2 || a.length <= i) return null;
      for (; i < a.length; i += 2) {
        c = isCol(a[i]) ? critOf(a[i + 1]) : null;
        if (!c) return null;
        d = out[out.length - 1];
        if (d && d[0] === termOf(a[i]) && d[1] === ">=" && c[0] === "<=") {
          d[1] = "~";
          d[3] = c[1];
        } else out.push([termOf(a[i]), c[0], c[1], null]);
      }
      if (out.length > 2) return null;
      out.forEach(function(x) {
        vals = vals.concat(x);
      });
      while (vals.length < 8) vals.push(null);
      return vals;
    }
    function condsSay(v, i) {
      var l = [];
      [i, i + 4].forEach(function(k) {
        if (v[k] == null) return;
        if (v[k + 1] === "~") l.push(v[k], critSay(">=", v[k + 2]), v[k], critSay("<=", v[k + 3]));
        else l.push(v[k], critSay(v[k + 1], v[k + 2]));
      });
      return l;
    }
    var IFS = { SUMIF: "sumif", AVERAGEIF: "avgif", COUNTIF: "countif", SUMIFS: "sumif", AVERAGEIFS: "avgif", COUNTIFS: "countif", MAXIFS: "maxif", MINIFS: "minif" };
    function byHeads(x, a, T) {
      var is = function(i2, k2) {
        return !!a[i2] && (a[i2].k === k2 || k2 === "rng" && a[i2].k === "far");
      }, k = x.k === "fn" ? IFS[x.n] : null, v, y, i, part = function(r, c) {
        return refSay({ all: r.a.all, r: r.a.r, c: c, ar: r.a.ar, ac: r.a.ac }) + ":" + refSay({ all: r.b.all, r: r.b.r, c: c, ar: r.b.ar, ac: r.b.ac });
      };
      if (x.k === "op" && x.o === "/" && x.a.k === "ref" && x.b.k === "fn" && x.b.n === "SUM" && x.b.args.length === 1 && isCol(x.b.args[0])) return { k: "share", vals: [termOf(x.a), termOf(x.b.args[0])] };
      if (x.k !== "fn") return null;
      if (x.n === "XLOOKUP" && (a.length === 3 || a.length === 4 && T[3] && !is(3, "rng")) && T[0] && !is(0, "rng") && is(1, "rng") && is(2, "rng")) return { k: "find", vals: [T[2], T[1], T[0], a.length > 3 ? T[3] : null] };
      y = x.n === "IFERROR" && a.length === 2 && T[1] && !is(1, "rng") ? x.args[0] : x;
      if (y.k === "fn" && y.n === "VLOOKUP" && y.args.length === 4 && termOf(y.args[0]) && y.args[0].k !== "rng" && y.args[1].k === "rng" && y.args[2].k === "n" && ((y.args[3].k === "b" || y.args[3].k === "n") && !y.args[3].v)) {
        v = y.args[1];
        if (v.a.all === "row") return null;
        i = Math.min(v.a.c, v.b.c) + y.args[2].v - 1;
        if (y.args[2].v >= 1 && i <= Math.max(v.a.c, v.b.c)) return { k: "find", vals: [part(v, i), part(v, Math.min(v.a.c, v.b.c)), termOf(y.args[0]), y === x ? null : T[1]] };
      }
      if (y.k === "fn" && y.n === "INDEX" && y.args.length === 2 && isCol(y.args[0]) && y.args[1].k === "fn" && y.args[1].n === "MATCH" && (v = y.args[1].args).length === 3 && isCol(v[1]) && v[2].k === "n" && !v[2].v && termOf(v[0]) && !isCol(v[0])) return { k: "find", vals: [termOf(y.args[0]), termOf(v[1]), termOf(v[0]), y === x ? null : T[1]] };
      if (k && /S$/.test(x.n)) {
        v = condsOf(a, k === "countif" ? 0 : 1);
        return !v || k !== "countif" && !is(0, "rng") ? null : { k: k, vals: k === "countif" ? v : [T[0]].concat(v) };
      }
      if (k) {
        v = is(0, "rng") && a.length === (k === "countif" ? 2 : 3) && (k === "countif" || is(2, "rng")) ? condsOf(a.slice(0, 2), 0) : null;
        return v ? { k: k, vals: k === "countif" ? v : [T[2]].concat(v) } : null;
      }
      if (x.n === "IFERROR" && a.length === 2 && is(1, "s") && !a[1].v && is(0, "op") && a[0].o === "-" && a[0].b.k === "n" && a[0].b.v === 1) {
        y = a[0].a;
        if (y.k === "op" && y.o === "/" && y.a.k === "ref" && y.b.k === "ref" && above(termOf(y.a)) === termOf(y.b)) return { k: "grow", vals: [termOf(y.a)] };
      }
      if (x.n === "SUM" && a.length === 1 && a[0].k === "rng" && !a[0].a.all && a[0].a.ar && !a[0].b.ar && a[0].a.c === a[0].b.c) return { k: "run", vals: [T[0]] };
      if (x.n === "NETWORKDAYS" && a.length === 2 && is(0, "ref") && T[1] && !is(1, "rng")) return { k: "work", vals: [T[0], T[1]] };
      if (x.n === "RANK" && (a.length === 2 || a.length === 3 && is(2, "n") && inList(cardOf("rank").parts[2].list, a[2].v)) && is(0, "ref") && is(1, "rng")) return { k: "rank", vals: [T[0], T[1], a.length > 2 ? a[2].v : 0] };
      return null;
    }
    function above(cell) {
      return fmShift("=" + cell, -1, 0).slice(1);
    }
    function pkAsked(q, v) {
      return !q.on || (q.on.length > 1 ? v[q.on[0]] === q.on[1] : v[q.on[0]] != null);
    }
    function pkRef(term) {
      var T = fmLex("=" + term), n2 = T ? T.length : 0;
      return n2 === 1 && T[0].k === "ref" ? [T[0], T[0], false] : n2 === 3 && T[0].k === "ref" && T[2].k === "ref" ? [T[0], T[2], true] : null;
    }
    function pkHeading(term, tabs, r) {
      var p = pkRef(term), out = null;
      if (isFar(term)) {
        (tabs || []).forEach(function(q, i) {
          var k = q.far && term.indexOf("'#" + q.far + "'[") === 0 ? q.keys.indexOf(q.key(term.slice(q.far.length + 4, -1))) : -1;
          if (k >= 0) out = { tab: i, c: q.c0 + k };
        });
        return out;
      }
      if (!p || p[0].c !== p[1].c) return null;
      var a = p[0], b = p[1], c = a.c;
      (tabs || []).forEach(function(q, i) {
        if (out || q.far || c < q.c0 || c > q.c1) return;
        if (!p[2]) {
          if (a.r === r && !a.ar && r >= q.a && r <= q.b) out = { tab: i, c: c, mine: true };
          return;
        }
        if (a.all) {
          out = { tab: i, c: c, all: true };
          return;
        }
        if (a.r < q.a || b.r > q.b) return;
        out = { tab: i, c: c };
        if (a.ar && !b.ar && a.r === q.a && b.r === r) out.run = true;
        else if (a.r !== q.a || b.r !== q.b) out.part = [a.r + 1, b.r + 1];
      });
      return out;
    }
    function pkLetter(k, all, c, r, a) {
      if (k === "col" || k === "cells") return void 0;
      return all !== "col" ? null : k === "run" ? pkColumn({ a: a, b: 0 }, c, "run", r) : colAZ(c) + (r + 1);
    }
    function pkColumn(q, c, k, r) {
      var C = colAZ(c);
      if (q.far) return farSay({ s: q.far, c: q.keys[c - q.c0] });
      return k === "col" ? "$" + C + "$" + (q.a + 1) + ":$" + C + "$" + (q.b + 1) : k === "run" ? C + "$" + (q.a + 1) + ":" + C + (r + 1) : C + (r + 1);
    }
    function pkFixed(term) {
      var p = pkRef(term);
      if (!p) return term;
      var say2 = function(t) {
        return refSay({ all: t.all, r: t.r, c: t.c, ar: true, ac: true });
      };
      return p[2] ? say2(p[0]) + ":" + say2(p[1]) : say2(p[0]);
    }
    function pkRead(text) {
      if (typeof text !== "string" || !/^=./.test(text)) return null;
      var x = fmTree(farHome(text)), a = x.args || [], T = a.map(termOf), is = function(i2, k) {
        return !!a[i2] && (a[i2].k === k || k === "rng" && a[i2].k === "far");
      }, P = function(k, vals) {
        return { k: k, vals: vals };
      }, i;
      if (x.k === "ref") return P("look", [termOf(x)]);
      if (i = byHeads(x, a, T)) return i;
      if (x.k === "op" && inList(SIGNS, x.o) && x.a.k === "ref" && termOf(x.b) && x.b.k !== "s" && !isCol(x.b)) return P("math", [termOf(x.a), x.o, termOf(x.b)]);
      if (x.k !== "fn") return null;
      for (i in ONE) if (ONE[i] === x.n && a.length === 1 && (is(0, "rng") || is(0, "ref"))) return P(i, [T[0]]);
      if (x.n === "ROUND" && a.length === 2 && is(0, "ref") && is(1, "n") && inList(cardOf("round").parts[1].list, a[1].v)) return P("round", [T[0], a[1].v]);
      if (x.n === "IF" && a.length === 3 && is(0, "op") && inList(CMP, a[0].o) && a[0].a.k === "ref" && termOf(a[0].b) && !isCol(a[0].b) && T[1] && T[2] && !is(1, "rng") && !is(2, "rng")) return P("if", [termOf(a[0].a), a[0].o, termOf(a[0].b), T[1], T[2]]);
      if (x.n === "CONCAT" && a.length === 3 && is(0, "ref") && is(1, "s") && inList(SEPS, a[1].v) && is(2, "ref")) return P("join", [T[0], a[1].v, T[2]]);
      if (x.n === "CONCAT" && a.length === 2 && is(0, "ref") && is(1, "ref")) return P("join", [T[0], "", T[1]]);
      if ((x.n === "LEFT" || x.n === "RIGHT") && a.length === 2 && is(0, "ref") && is(1, "n") && a[1].v >= 1 && a[1].v === Math.floor(a[1].v)) return P("part", [x.n, a[1].v, T[0]]);
      if (x.n === "TODAY" && !a.length) return P("today", []);
      if (x.n === "DAYS" && a.length === 2 && is(0, "ref") && is(1, "ref")) return P("days", [T[1], T[0]]);
      if (x.n === "MONTH" && a.length === 1 && is(0, "ref")) return P("month", [T[0]]);
      return null;
    }
    function pkFull(p) {
      var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [];
      return !!c && c.parts.every(function(q, i) {
        return !pkAsked(q, v) || q.k === "else" && v[i] === null || (/^(col|run|mine)$/.test(q.k) && !(q.k === "mine" && q.join) ? q.k === "col" && isFar(v[i]) || typeof v[i] === "string" && !!pkRef(v[i]) && pkRef(v[i])[2] === (q.k !== "mine") : q.k === "pick" ? inList(q.list, v[i]) : q.k === "num" ? typeof v[i] === "number" && v[i] >= 1 && v[i] <= 999 && v[i] === Math.floor(v[i]) : typeof v[i] === "string" && v[i] !== "" && (q.k !== "cell" || !/[:"]/.test(v[i])) && (q.k !== "mine" || !/^[^"]*:/.test(v[i])));
      });
    }
    function pkWrite(p) {
      if (!pkFull(p)) return "";
      var v = p.vals, k = p.k;
      var cs = /^(sum|avg|count|max|min)if$/.test(k) ? condsSay(v, k === "countif" ? 0 : 1) : null, fn = { sumif: "SUMIF", avgif: "AVERAGEIF", maxif: "MAXIF", minif: "MINIF" }[k] || "COUNTIF";
      var t = k === "find" ? "XLOOKUP(" + [v[2], v[1], v[0]].concat(v[3] == null ? [] : v[3]).join(",") + ")" : cs ? (cs.length === 2 && !/^m/.test(k) ? fn + "(" + cs.concat(k === "countif" ? [] : v[0]) : fn + "S(" + (k === "countif" ? [] : [v[0]]).concat(cs)) + ")" : k === "share" ? v[0] + "/SUM(" + v[1] + ")" : k === "grow" ? "IFERROR(" + v[0] + "/" + above(v[0]) + '-1,"")' : k === "run" ? "SUM(" + v[0] + ")" : k === "work" ? "NETWORKDAYS(" + v[0] + "," + v[1] + ")" : k === "rank" ? "RANK(" + v.slice(0, 3) + ")" : ONE[k] ? ONE[k] + "(" + v[0] + ")" : k === "round" ? "ROUND(" + v[0] + "," + v[1] + ")" : k === "if" ? "IF(" + v[0] + v[1] + v[2] + "," + v[3] + "," + v[4] + ")" : k === "join" ? v[1] ? "CONCAT(" + v[0] + "," + quote(v[1]) + "," + v[2] + ")" : "CONCAT(" + v[0] + "," + v[2] + ")" : k === "part" ? v[0] + "(" + v[2] + "," + v[1] + ")" : k === "math" ? v[0] + v[1] + v[2] : k === "today" ? "TODAY()" : k === "days" ? "DAYS(" + v[1] + "," + v[0] + ")" : k === "month" ? "MONTH(" + v[0] + ")" : v[0];
      return ("=" + t).slice(0, limits().fm);
    }
    var FIRST = { SUM: 0, AVERAGE: 0, MIN: 0, MAX: 0, MEDIAN: 0, LARGE: 0, SMALL: 0, SUBTOTAL: 1, ROUND: 0, ROUNDUP: 0, ROUNDDOWN: 0, INT: 0, ABS: 0, IFERROR: 0, IFNA: 0, SUMIFS: 0, AVERAGEIFS: 0, MAXIFS: 0, MINIFS: 0, SUMIF: 2, AVERAGEIF: 2, XLOOKUP: 2, INDEX: 0, IF: 1, AGGREGATE: 2, MINA: 0, MAXA: 0, AVERAGEA: 0, TRIMMEAN: 0, OFFSET: 0, "CEILING.MATH": 0, "FLOOR.MATH": 0 };
    function pkForm(text, nfAt) {
      var of = function(x) {
        if (!x) return null;
        var a, b, i;
        if (x.k === "ref" || x.k === "rng") {
          a = x.k === "ref" ? x : x.a;
          b = nfAt(a.all === "col" ? 1 : a.r, a.c);
          return b && /^(cur|acc)$/.test(b.k) ? b : null;
        }
        if (x.k === "neg") return of(x.a);
        if (x.k === "op") {
          a = of(x.a);
          b = of(x.b);
          return x.o === "/" ? b ? null : a : /^[*+-]$/.test(x.o) ? a || b : null;
        }
        if (x.k !== "fn" || !Object.prototype.hasOwnProperty.call(FIRST, x.n)) return null;
        i = FIRST[x.n];
        return of(x.args[i] || (/^(SUMIF|AVERAGEIF)$/.test(x.n) ? x.args[0] : null));
      };
      return typeof text === "string" && /^=./.test(text) ? of(fmTree(farHome(text))) : null;
    }
    function pkWords(q, v, x, y, name) {
      if (v === '""') return [["an empty cell"]];
      if (!y && isFar(v)) {
        var p0 = pastOf(v);
        return p0 ? [[p0.head + " \xB7 " + p0.name, true]] : [["a column that is gone"]];
      }
      if (y && (y.mine || q.k !== "cell")) return (y.mine ? [["this row\u2019s"]] : y.all ? [["all of"]] : []).concat([[name, true]]);
      return !x.v ? null : [[q.k === "cells" ? v.replace(/\$/g, "") : /^[$A-Z]+\d*[$:]/.test(v) ? x.v.replace(/\$/g, "") : x.v, true]];
    }
    function pkShort(p) {
      var c = cardOf(p.k), q = function(y) {
        return y && y.i != null && c.parts[y.i].k === "cells";
      };
      return pkTold(p).filter(function(x, j, l) {
        return !(q(l[j - 1]) && x.t || q(x) && q(l[j - 2]));
      });
    }
    function pkSentence(text, tabs, r, name) {
      var p = pkRead(text), c = p && cardOf(p.k), out = [];
      if (!p || !pkFull(p)) return null;
      pkShort(p).forEach(function(x) {
        if (x.i == null || x.t) {
          out.push([x.t]);
          return;
        }
        var v = p.vals[x.i], y = typeof v === "string" ? pkHeading(v, tabs, r) : null;
        out = out.concat(pkWords(c.parts[x.i], v, x, y, y && name(tabs[y.tab], y.c)) || []);
      });
      return out;
    }
    function pkTold(p) {
      var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [], out = [];
      if (!c) return out;
      out.push({ t: c.say });
      c.parts.forEach(function(q, i) {
        var x = v[i];
        if (!pkAsked(q, v) || q.k === "else" && x === null) return;
        if (q.join) out.push({ t: q.join });
        if (x == null || x === "") {
          out.push({ v: "\u2026", i: i });
          return;
        }
        if (q.k === "pick") {
          var o = q.list.filter(function(y) {
            return y[0] === x;
          })[0];
          out.push({ t: o ? o[1] : "\u2026", i: i });
          return;
        }
        var m = q.k === "cells" && !isAll(x) ? /^([^:]+):([^:]+)$/.exec(x) : null;
        if (m) {
          out.push({ v: m[1], i: i });
          out.push({ t: "to" });
          out.push({ v: m[2], i: i });
        } else out.push({ v: q.k === "num" ? String(x) : pkShown(x), i: i });
      });
      if (c.end) out.push({ t: c.end });
      return out;
    }
    var LETTER = 57344;
    function pkRise(text, r, r0, last, a, o) {
      var gone = function(t2) {
        return t2.split("#REF!").length;
      }, x, i, y, c, t, R, N, b, up, had, got, T, q, w, lit2 = function(v) {
        return String(v).replace(/^\s*(TRUE|FALSE)\s*$/i.test(v) ? /[a-z]/gi : /\d/g, function(d) {
          return String.fromCharCode(LETTER + d.charCodeAt(0));
        });
      };
      var plain = function(v) {
        return typeof v === "string" ? v.replace(/[\ue000-\ue07f]/g, function(d) {
          return String.fromCharCode(d.charCodeAt(0) - LETTER);
        }) : v;
      }, wrong = function(v) {
        return !!(v && v.e);
      };
      var other = function(c2) {
        var own2 = o.words(x, c2), y2, w2;
        for (y2 = a; y2 <= last && y2 < a + 200; y2++) {
          w2 = o.words(y2, c2);
          if (w2 !== own2 && String(w2).trim()) return w2;
        }
        return null;
      };
      var ways = function(l) {
        return [function() {
          return "";
        }, function(z) {
          return o.words(x, z[1]) === "1" ? "3" : "1";
        }, function(z) {
          return other(z[1]);
        }].some(function(to) {
          var n2 = 0, k = l.map(function(z) {
            var w2 = to(z);
            if (w2 === null || w2 === o.words(x, z[1])) return z;
            n2++;
            return [z[0], z[1], w2];
          });
          return n2 > 0 && !wrong(o.ask(t, x, k).v);
        });
      };
      var said = function(l) {
        var g = o.ask(t, x, l.map(function(z) {
          return [z[0], z[1], lit2(z[2])];
        })).v;
        return wrong(g) ? wrong(got) && g.e === got.e : plain(g) === got;
      };
      for (x = r0; x >= 0 && x <= last; x = o.next ? o.next(x + 1) : x + 1) {
        t = F.shift(text, x - r, 0);
        if (gone(t) > gone(text)) return { r: x, at: null };
        R = pkRefs(t);
        N = pkRefs(F.shift(text, x - r + 1, 0));
        up = [];
        had = {};
        for (i = 0; i < R.length; i++) {
          b = R[i].box;
          if (!N[i] || b.r0 >= a || b.r0 === N[i].box.r0) continue;
          for (y = b.r0; y <= Math.min(b.r1, a - 1); y++) for (c = b.c0; c <= Math.min(b.c1, b.c0 + 99); c++) if (!had[y + "," + c]) {
            had[y + "," + c] = 1;
            up.push([y, c, String(o.words(y, c))]);
          }
        }
        if (up.length) {
          got = o.ask(t, x, up).v;
          q = null;
          if (wrong(got)) {
            if (ways(up)) q = up.filter(function(z) {
              return ways([z]);
            })[0] || up[0];
          } else {
            w = up.filter(function(z) {
              return z[2].trim() && o.figure(z[2]);
            });
            if (w.length && !said(w)) q = w.filter(function(z) {
              return !said([z]);
            })[0] || w[0];
          }
          if (q) return { r: x, at: [q[0], q[1]] };
        }
        if (x === r0 && x < r) {
          T = fmLex(t) || [];
          for (i = 0; i < T.length; i++) if (T[i].k === "far" && T[i].p && !T[i].p.a.all && !T[i].p.a.ar && T[i].p.a.r === 0 && wrong(o.ask(t, x).v)) {
            y = t.slice(T[i].a, T[i].b);
            if (["1", '""', F.shift("=" + y, 1, 0).slice(1)].some(function(z) {
              return !wrong(o.ask(t.slice(0, T[i].a) + z + t.slice(T[i].b), x).v);
            })) return { r: x, at: null, far: F.spoken("=" + y, o.own).slice(1) };
          }
        }
        if (!up.length) return null;
      }
      return null;
    }
    function pkRefs(text, n1, m1) {
      var T = typeof text === "string" && /^=/.test(text) ? fmLex(text) : null, out = [], seen = {}, n2 = 0, i = 0;
      if (!T) return out;
      while (i < T.length) {
        var t = T[i];
        if (t.k !== "ref" || i > 0 && T[i - 1].k === "op" && T[i - 1].v === "!") {
          i++;
          continue;
        }
        var rng = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref", e = rng ? T[i + 2] : t;
        var box = { r0: Math.min(t.r, e.r), r1: Math.max(t.r, e.r), c0: Math.min(t.c, e.c), c1: Math.max(t.c, e.c) };
        if (t.all && n1 > 0) {
          box.r1 = Math.min(box.r1, n1 - 1);
          box.c1 = Math.min(box.c1, m1 - 1);
        }
        var key = [box.r0, box.r1, box.c0, box.c1].join();
        if (seen[key] == null) seen[key] = n2++ % 4;
        out.push({ a: t.a, b: e.b, box: box, n: seen[key] });
        i += rng ? 3 : 1;
      }
      return out;
    }
    var SPOKEN = ask.said, WHY = SPOKEN.FN_WHY, ABOUT = SPOKEN.FN_ABOUT, EG = SPOKEN.FN_EXAMPLE, WHY_AWAY = SPOKEN.FAR_WHY;
    var BEFORE = { "=": 1, "+": 1, "-": 1, "*": 1, "/": 1, "^": 1, "&": 1, "(": 1, ",": 1, ";": 1, ":": 1, "<": 1, ">": 1, "<=": 1, ">=": 1, "<>": 1 };
    var NAMED = /^(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(:\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7})$/;
    function pkName(b) {
      var a, z;
      if (b.all) {
        a = b.all === "col" ? colAZ(b.c0) : String(b.r0 + 1);
        z = b.all === "col" ? colAZ(b.c1) : String(b.r1 + 1);
        return a + ":" + z;
      }
      a = refSay({ r: b.r0, c: b.c0 });
      z = refSay({ r: b.r1, c: b.c1 });
      return a === z ? a : a + ":" + z;
    }
    function pkInsert(text, caret, name, last) {
      text = typeof text === "string" ? text : "";
      caret = Math.floor(+caret);
      name = String(name || "");
      if (!/^=/.test(text) || !(caret >= 1 && caret <= text.length) || !NAMED.test(name) || name !== name.toUpperCase()) return null;
      var a = caret, b = caret, T;
      if (last && last.b === caret && last.a >= 1 && last.a < last.b && NAMED.test(text.slice(last.a, last.b))) a = last.a;
      else {
        if (/^[A-Za-z0-9_.$"]/.test(text.slice(caret))) return null;
        T = fmLex(text.slice(0, caret));
        if (!T) return null;
        var t = T[T.length - 1];
        if (t && !(t.k === "op" && BEFORE[t.v])) return null;
      }
      var out = text.slice(0, a) + name + text.slice(b);
      if (out.length > limits().fm) return null;
      return { text: out, caret: a + name.length, span: { a: a, b: a + name.length } };
    }
    function pkHold(text, caret) {
      var T = /^=/.test(text) ? fmLex(text) : null, i, t, e, say2;
      if (!T) return null;
      for (i = 0; i < T.length; i++) {
        t = T[i];
        if (t.k !== "ref") continue;
        e = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : t;
        if (caret < t.a || caret > e.b) {
          if (e !== t) i += 2;
          continue;
        }
        var to = !t.ar && !t.ac ? [true, true] : t.ar && t.ac ? [true, false] : t.ar ? [false, true] : [false, false], one = function(x) {
          return F.ref({ all: x.all, r: x.r, c: x.c, ar: to[0], ac: to[1] });
        };
        if (t.all) to = [t.all === "row" ? !t.ar : true, t.all === "col" ? !t.ac : true];
        say2 = one(t) + (e === t ? "" : ":" + one(e));
        return { text: text.slice(0, t.a) + say2 + text.slice(e.b), caret: t.a + say2.length };
      }
      return null;
    }
    function farNames(text, caret) {
      if (!host() || !/^=/.test(text)) return null;
      var t = text.slice(0, caret), m = /'((?:[^']|'')+)'\[((?:[^\]]|\]\])*)$/.exec(t), n2 = m ? null : /(^|[^'\]])'(?!\[)((?:[^'"]|'')*)$/.exec(t), L = host().list(), a, q;
      if (!m && !n2 || t.replace(/'[^']*'/g, "").split('"').length % 2 === 0) return null;
      if (m) {
        a = m.index;
        q = L.filter(function(x) {
          return farLow(x.name) === farLow(m[1].replace(/''/g, "'"));
        })[0];
        return q ? { a: a, b: caret, list: q.cols.filter(function(c) {
          return farLow(c.label).indexOf(farLow(m[2].replace(/\]\]/g, "]"))) >= 0;
        }).map(function(c) {
          return { t: c.label, put: farName(q.name, c.label) };
        }) } : null;
      }
      return { a: n2.index + n2[1].length, b: caret, list: L.filter(function(x) {
        return x.cols.length && farLow(x.name).indexOf(farLow(n2[2])) >= 0;
      }).map(function(x) {
        return { t: x.name, put: farName(x.name, "").slice(0, -1), more: 1 };
      }) };
    }
    var OTHERS = null;
    function others(own1, heads) {
      var S = ask.sources(), L0 = host() ? host().list() : null, k = JSON.stringify([own1 || "", heads || 0]);
      if (OTHERS && OTHERS.l === L0 && OTHERS.k === k) return OTHERS.v;
      var L = host() ? host().list().filter(function(q) {
        return q.id !== own1 && q.cols.length;
      }) : [], near = {};
      if (S && heads) S.linkable({ id: own1 || "", cols: heads.map(function(t, i) {
        return { key: String(i), label: t, kind: "dim" };
      }) }, L.map(function(q) {
        return { id: q.id, title: q.name, cols: q.cols };
      })).offers.forEach(function(o) {
        near[o.id] = 1;
      });
      OTHERS = { l: L0, k: k };
      return OTHERS.v = L.map(function(q) {
        return { far: q.id, name: q.name, r: -1, a: 0, b: 0, c0: 0, c1: q.cols.length - 1, heads: q.cols.map(function(c) {
          return c.label;
        }), keys: q.cols.map(function(c) {
          return c.key;
        }), figs: q.cols.map(function(c) {
          return c.kind === "sum";
        }), key: function(k2) {
          return host().key ? host().key(q.id, k2) : k2;
        }, near: !!near[q.id], loop: !!own1 && !!host().loops && host().loops(own1, q.id) };
      });
    }
    function farAtTerm(term) {
      var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null, q = m && host() ? host().column(m[1], m[2]) : null;
      return m ? q ? q.why || q : "gone" : null;
    }
    function farListed(id, key) {
      var q = host() && host().column(id, key), n2 = /* @__PURE__ */ new Map(), out = [];
      if (!q || q.why) return out;
      q.vals.forEach(function(v) {
        var t = v === null ? "" : typeof v === "number" ? numSay(v) : v;
        n2.set(t, (n2.get(t) || 0) + 1);
      });
      n2.forEach(function(k, t) {
        out.push([t, k]);
      });
      return out.sort(function(a, b) {
        return b[1] - a[1];
      });
    }
    var own = function(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : "";
    }, F = ask.engine;
    function pastOf(term) {
      var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null;
      return m && farPast({ s: m[1], c: m[2] });
    }
    function tabHere(name) {
      try {
        return !!(host() && I.farFind && I.farFind(name));
      } catch (e) {
        return false;
      }
    }
    var QS = SPOKEN.fnReasons(function(r, c) {
      return F.addr(r, c);
    });
    return {
      quote: quote,
      cards: CARDS,
      parts: on(pkRead),
      write: on(pkWrite),
      told: on(pkTold),
      short: on(pkShort),
      words: pkWords,
      sentence: on(pkSentence),
      form: on(pkForm),
      farFig: function(id, key) {
        var q = host() && host().list().filter(function(x) {
          return x.id === id;
        })[0], k = q && host().key ? host().key(id, key) : key;
        return !!q && q.cols.some(function(c) {
          return c.key === k && (c.kind === "sum" || c.kind === "avg");
        });
      },
      term: on(pkTerm),
      shown: pkShown,
      refs: on(pkRefs),
      rise: on(pkRise),
      insert: on(pkInsert),
      nameOf: pkName,
      isAll: isAll,
      hold: on(pkHold),
      asked: pkAsked,
      heading: on(pkHeading),
      column: on(pkColumn),
      letter: on(pkLetter),
      fixed: on(pkFixed),
      full: on(pkFull),
      isFar: isFar,
      others: others,
      namesAt: on(farNames),
      farAt: farAtTerm,
      farPast: pastOf,
      farListed: on(farListed),
      whyAway: function(w) {
        w = String(w);
        if (w === "rules" && F.lost()) w = "norules";
        return own(WHY_AWAY, w) || (/\. /.test(w) ? w : "");
      },
      lit: on(lit),
      box: on(function(term, n1, m1) {
        var p = pkRef(term);
        if (p && p[0].all) return pkRefs("=" + term, n1, m1)[0].box;
        return p && { r0: Math.min(p[0].r, p[1].r), r1: Math.max(p[0].r, p[1].r), c0: Math.min(p[0].c, p[1].c), c1: Math.max(p[0].c, p[1].c) };
      }),
      whyKept: function(text, why, still, here, reads) {
        var l = reads || [], k = F.kept ? F.kept(text) : {}, part = /^part:/.test(why || "") ? why.slice(5) : k.part;
        return "From the file: " + (k.fn ? "the app does not know " + k.fn + " yet." : k.name ? "the app does not know the name " + k.name + " yet." : why === "circle" ? "the sheets read each other in a circle." : why === "array1" ? "it is an array formula." : why === "array" ? "it is one formula over several cells." : typeof k.sheet === "string" && !tabHere(k.sheet) ? "it reads the sheet " + k.sheet + ", which is no tab here." : typeof k.sheet === "string" ? "the app does not work this formula out." : k.sheet ? "it reads another sheet." : k.file ? "it reads another file." : part ? "the app does not take " + part + " as it is written there." : why === "cell" ? "it reads a cell outside this table." : why === "order" ? "the columns it reads stand in another order here." : why === "column" || k.column ? "it reads a whole column." : why === "array" ? "it is one formula over several cells." : why === "day" ? "it reads a day, and days show as months here." : why === "big" ? "its answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit." : why === "tongue" ? "it names a month or a day in a language the app does not know." : why === "other" ? "its months and days are in another language than this sheet's." : "the app does not work this formula out.") + (!here && (k.sheet || /^(cell|order|column|array)$/.test(why || "")) ? " Its letters are the file's." : "") + (l.length ? " It reads the " + (l.length === 1 ? "column " : "columns ") + l.slice(0, 5).map(function(n2) {
          return "\u201C" + n2 + "\u201D";
        }).join(", ") + (l.length > 5 ? " and " + (l.length - 5) + " more" : "") + "." : "") + " This is the file's last figure." + (still ? " It does not follow what you change here." : "");
      },
      why: function(e) {
        var q = e && e.q && QS[e.q[0]] && QS[e.q[0]](e.q);
        if (q) return q;
        return e && e.form ? "TEXT does not know \u201C" + String(e.form).slice(0, 20) + "\u201D in its pattern." : own(WHY, String(e && e.e || e));
      },
      about: function(n2) {
        return own(ABOUT, String(n2).toUpperCase());
      },
      example: function(n2) {
        return own(EG, String(n2).toUpperCase());
      }
    };
  }

  // packages/ground-words/src/fpicks-functions-do-examples.ts
  var FN_WHY = {
    "#REF!": "It points to a cell that is not there.",
    "#DIV/0!": "It divides by nought.",
    "#NAME?": "It uses a name the sheet does not know.",
    "#VALUE!": "It needs a figure and found words.",
    "#N/A": "Nothing was found.",
    "#NUM!": "Its figure is too large, or cannot be worked out.",
    "#CYCLE!": "It points back at itself.",
    "#ERROR!": "It cannot be read: check its brackets and commas.",
    "#SPILL!": "Something is in the way of its answer.",
    "#CALC!": "Its answer holds nothing."
  };
  var FN_ABOUT = {
    SUM: "Adds figures up",
    AVERAGE: "The average of figures",
    MIN: "The smallest figure",
    MAX: "The largest figure",
    COUNT: "How many figures",
    COUNTA: "How many cells are not empty",
    IF: "One answer if a test holds, another if not",
    AND: "Yes when every test holds",
    OR: "Yes when one test holds",
    ROUND: "A figure rounded",
    ABS: "A figure without its sign",
    SUMIF: "Adds up the figures that pass a test",
    COUNTIF: "Counts the cells that pass a test",
    AVERAGEIF: "The average of the figures that pass a test",
    IFERROR: "Another answer where a formula fails",
    VLOOKUP: "Finds a value in a table\u2019s first column and gives its row\u2019s",
    XLOOKUP: "Finds a value in one line and gives the one beside it",
    INDEX: "The cell at a row and a column of a range",
    MATCH: "Where a value stands in a line",
    TEXT: "A figure or a date written a given way",
    CONCAT: "Words joined",
    LEFT: "The first letters",
    RIGHT: "The last letters",
    MID: "Letters from the middle",
    LEN: "How many letters",
    TODAY: "Today\u2019s date",
    DATE: "A date from a year, a month and a day",
    ROUNDUP: "A figure rounded up",
    ROUNDDOWN: "A figure rounded down",
    INT: "The whole number below a figure",
    MOD: "What is left after dividing",
    POWER: "A figure raised to a power",
    SQRT: "The square root",
    MEDIAN: "The middle figure",
    PRODUCT: "Figures multiplied",
    COUNTBLANK: "How many cells are empty",
    NOT: "Yes where a test does not hold",
    IFS: "The answer of the first test that holds",
    ISBLANK: "Whether a cell is empty",
    ISNUMBER: "Whether a cell holds a figure",
    ISTEXT: "Whether a cell holds words",
    TRIM: "Words without spare spaces",
    UPPER: "Words in capitals",
    LOWER: "Words in small letters",
    PROPER: "Words with a capital first letter each",
    SUBSTITUTE: "Words with some replaced",
    FIND: "Where words stand inside others",
    VALUE: "Words read as a figure",
    TEXTJOIN: "Words joined with something between",
    YEAR: "The year of a date",
    MONTH: "The month of a date",
    DAY: "The day of a date",
    WEEKDAY: "The day of the week as a number",
    DAYS: "The days between two dates",
    DATEDIF: "The days, months or years between two dates",
    EDATE: "A date so many months on",
    EOMONTH: "The last day of a month",
    SUMIFS: "Adds up the figures of the rows that pass every test",
    COUNTIFS: "Counts the rows that pass every test",
    AVERAGEIFS: "The average of the figures of the rows that pass every test",
    RANK: "The place of a figure among others",
    MAXIFS: "The largest figure of the rows that pass every test",
    MINIFS: "The smallest figure of the rows that pass every test",
    SUMPRODUCT: "Multiplies columns row by row and adds it all up",
    SUBTOTAL: "A sum (9), an average (1) or a count (2) of the rows that show",
    LARGE: "The second, third or further largest figure",
    SMALL: "The second, third or further smallest figure",
    PERCENTILE: "The figure under which a share of them lies, worked out between two where it falls between",
    QUARTILE: "The figure under which one, two or three quarters lie",
    MODE: "The figure met most often",
    STDEV: "How far figures spread round their average, of a sample",
    STDEVP: "How far figures spread round their average, of all there are",
    "STDEV.S": "The same as STDEV: of a sample",
    "STDEV.P": "The same as STDEVP: of all there are",
    VAR: "The spread of figures squared, of a sample",
    VARP: "The spread of figures squared, of all there are",
    "VAR.S": "The same as VAR: of a sample",
    "VAR.P": "The same as VARP: of all there are",
    GEOMEAN: "The average of growth rates: figures multiplied, then their root",
    IFNA: "Another answer where nothing was found",
    SWITCH: "The answer that goes with a value, from a list of pairs",
    CHOOSE: "The first, second or further answer, by a number",
    XOR: "Yes when an odd number of tests hold",
    ISERROR: "Whether a cell holds an error",
    ISNA: "Whether a formula found nothing",
    ISEVEN: "Whether a whole number is even",
    ISODD: "Whether a whole number is odd",
    NA: "Says that there is no value",
    HLOOKUP: "Finds a value in a table\u2019s first row and gives one under it",
    LOOKUP: "Finds the nearest value no larger, in a line in order",
    ROW: "The number of a row",
    COLUMN: "The number of a column",
    ROWS: "How many rows a range has",
    COLUMNS: "How many columns a range has",
    CEILING: "Up to the next multiple; below zero it goes toward zero, unless the multiple is below zero too",
    FLOOR: "Down to the multiple below; below zero it goes away from zero, unless the multiple is below zero too",
    MROUND: "To the nearest multiple, a half going up",
    TRUNC: "A figure cut off after its point, never rounded",
    SIGN: "1 above zero, -1 below, 0 for zero",
    EVEN: "The next even number, away from zero",
    ODD: "The next odd number, away from zero",
    EXP: "The number e raised to a power",
    LN: "The natural logarithm",
    LOG: "The logarithm to a base, 10 when none is given",
    LOG10: "The logarithm to base 10",
    PI: "The number pi",
    SEARCH: "Where words stand inside others, capitals or not; * and ? stand for any letters",
    REPLACE: "Letters at a place exchanged for others",
    EXACT: "Whether words are the very same, capitals too",
    REPT: "Words repeated so many times",
    CHAR: "The letter of a code from 1 to 255",
    CODE: "The code of the first letter",
    CLEAN: "Words without signs that cannot be seen",
    TEXTBEFORE: "The words before a sign",
    TEXTAFTER: "The words after a sign",
    NUMBERVALUE: "Words read as a figure, with the decimal sign you say",
    NOW: "Today\u2019s date and the time now",
    TIME: "A time from hours, minutes and seconds: a part of a day, 0.5 at noon, until the cell is written as a time",
    HOUR: "The hour of a time",
    MINUTE: "The minutes of a time",
    SECOND: "The seconds of a time",
    WEEKNUM: "The week of the year; weeks begin on Sunday, with 2 on Monday",
    ISOWEEKNUM: "The week of the year as Europe counts it: from Monday, week 1 holds the first Thursday",
    WORKDAY: "The date so many working days on, holidays left out",
    NETWORKDAYS: "How many working days from one date to another, both counted",
    PMT: "What a loan costs each period; money you pay is below zero",
    PV: "What payments to come are worth today",
    FV: "What savings grow to",
    NPER: "How many payments until a loan is paid",
    RATE: "The interest rate of a loan, for one period",
    NPV: "What a row of amounts is worth today, the first one a period from now",
    IRR: "The return for each period of an investment, from what is paid and what comes back",
    XMATCH: "Where a value stands in a line, from its first cell or from its last",
    OFFSET: "The cells so many rows down and columns across from a cell; below zero goes up or to the left",
    INDIRECT: "The cell whose address is written in words, here or on another tab of this data source",
    ADDRESS: "The address of a cell in words, from its row and column numbers",
    AREAS: "How many separate blocks of cells are named",
    FORMULATEXT: "The formula of a cell, in words",
    HYPERLINK: "Words that open a web page or an email when pressed",
    AVERAGEA: "The average where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
    MAXA: "The largest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
    MINA: "The smallest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
    STDEVA: "How far figures spread round their average, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too",
    VARA: "The spread of figures squared, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too",
    "MODE.SNGL": "The same as MODE, under its later name",
    "RANK.EQ": "The same as RANK, under its later name",
    "RANK.AVG": "The place of a figure among others; equal ones share the middle of their places",
    "PERCENTILE.INC": "The same as PERCENTILE, under its later name",
    "PERCENTILE.EXC": "The figure under which a share of them lies, the smallest and the largest never reached",
    "QUARTILE.INC": "The same as QUARTILE, under its later name",
    "QUARTILE.EXC": "The figure under which one, two or three quarters lie, the ends never reached",
    PERCENTRANK: "Which share of the figures lies under one, from 0 to 1",
    "PERCENTRANK.INC": "The same as PERCENTRANK, under its later name",
    "PERCENTRANK.EXC": "Which share of the figures lies under one, never quite 0 nor 1",
    CORREL: "How closely two columns move together: 1 fully, 0 not at all, -1 the other way",
    PEARSON: "The same as CORREL, under its older name",
    RSQ: "How much of one column the other explains, from 0 to 1",
    SLOPE: "How much one column rises when the other rises by 1",
    INTERCEPT: "What one column would be where the other is 0, on the line nearest to both",
    STEYX: "How far the figures lie from the line nearest to them",
    FORECAST: "What to expect at a new figure, by the straight line through what is known",
    "FORECAST.LINEAR": "The same as FORECAST, under its later name",
    "COVARIANCE.P": "How two columns vary together, of all there are",
    "COVARIANCE.S": "How two columns vary together, of a sample",
    COVAR: "The same as COVARIANCE.P, under its older name",
    TRIMMEAN: "The average without the largest and the smallest figures",
    HARMEAN: "The average of speeds and prices per unit: the count over the sum of 1 over each",
    AVEDEV: "How far figures lie from their average, on average",
    DEVSQ: "The distances from the average squared and added up",
    SKEW: "Whether figures reach further above their average (over 0) or below it (under 0)",
    KURT: "Whether figures have more far ones than the bell curve (over 0) or fewer (under 0)",
    STANDARDIZE: "How many spreads a figure lies from the average",
    "NORM.DIST": "The chance of a figure or less, on the bell curve",
    NORMDIST: "The same as NORM.DIST, under its older name",
    "NORM.INV": "The figure that so large a share stays under, on the bell curve",
    NORMINV: "The same as NORM.INV, under its older name",
    "NORM.S.DIST": "The bell curve round 0 with a spread of 1: the chance of a figure or less",
    NORMSDIST: "The same as NORM.S.DIST with TRUE, under its older name",
    "NORM.S.INV": "The bell curve round 0 with a spread of 1: the figure that so large a share stays under",
    NORMSINV: "The same as NORM.S.INV, under its older name",
    "CONFIDENCE.NORM": "How far the true average may lie from a sample\u2019s, on either side",
    CONFIDENCE: "The same as CONFIDENCE.NORM, under its older name",
    "BINOM.DIST": "The chance of so many hits in a number of tries",
    BINOMDIST: "The same as BINOM.DIST, under its older name",
    "POISSON.DIST": "The chance of so many events in a time that usually sees a given number",
    POISSON: "The same as POISSON.DIST, under its older name",
    DATEVALUE: "Words read as a date",
    TIMEVALUE: "Words read as a time: a part of a day, 0.5 at noon",
    DAYS360: "The days between two dates in a year of twelve months of thirty days",
    YEARFRAC: "The years between two dates, with the part of one left over",
    "NETWORKDAYS.INTL": "How many working days from one date to another, with the free days of the week you say",
    "WORKDAY.INTL": "The date so many working days on, with the free days of the week you say",
    IPMT: "The interest in one payment of a loan",
    PPMT: "The part of one payment that pays a loan back",
    CUMIPMT: "The interest of several payments together",
    CUMPRINC: "What several payments pay back of a loan together",
    SLN: "What a thing loses in worth each year, the same every year",
    SYD: "What a thing loses in worth in a year, more in the first years",
    DB: "What a thing loses in worth in a year, a fixed share of what is left",
    DDB: "What a thing loses in worth in a year, at twice the even pace",
    VDB: "What a thing loses in worth between two moments, at twice the even pace until that is less",
    EFFECT: "What a yearly rate really comes to when interest is added several times a year",
    NOMINAL: "The yearly rate named, from what it really comes to",
    XNPV: "What amounts on given dates are worth on the first of them",
    XIRR: "The yearly return of amounts paid and received on given dates",
    MIRR: "The return for each period, with one rate for what is borrowed and one for what is put back to work",
    RRI: "The growth for each period that leads from one amount to another",
    PDURATION: "How many periods until an amount has grown to another",
    FVSCHEDULE: "What an amount grows to at a rate that changes",
    DOLLARDE: "A price in parts, such as 1.02 for 1 and 2/16, as a plain figure",
    DOLLARFR: "A plain figure as a price in parts, such as 1.02 for 1 and 2/16",
    RAND: "A figure by chance from 0 to 1; a new one each time a cell of the sheet changes",
    RANDBETWEEN: "A whole number by chance between two; a new one each time a cell of the sheet changes",
    SUMSQ: "Figures squared and added up",
    SUMXMY2: "The differences of two columns, squared and added up",
    SUMX2MY2: "The squares of one column less those of another, added up",
    SUMX2PY2: "The squares of two columns, added up",
    SERIESSUM: "A row of powers of one figure, each with its own factor, added up",
    QUOTIENT: "How many whole times one figure goes into another",
    GCD: "The largest whole number that divides them all",
    LCM: "The smallest whole number they all divide",
    FACT: "1 times 2 times 3 and so on up to a number",
    COMBIN: "In how many ways a few can be chosen from many",
    COMBINA: "In how many ways a few can be chosen when one may come again",
    PERMUT: "In how many orders a few can be chosen from many",
    AGGREGATE: "A sum, an average or a rank that passes errors and hidden rows by",
    "CEILING.MATH": "Up to the next multiple; below zero toward zero",
    "FLOOR.MATH": "Down to the multiple below; below zero away from zero",
    ROMAN: "A number in Roman numerals",
    ARABIC: "Roman numerals as a number",
    BASE: "A number written with other digits, such as 2 or 16 of them",
    DECIMAL: "A number written with other digits read as a plain one",
    CONVERT: "A figure in another unit: miles to kilometres, pounds to kilograms",
    SIN: "The sine of an angle",
    COS: "The cosine of an angle",
    TAN: "The tangent of an angle",
    ASIN: "The angle whose sine this is",
    ACOS: "The angle whose cosine this is",
    ATAN: "The angle whose tangent this is",
    ATAN2: "The angle from the start to a point so far across and so far up",
    SINH: "The hyperbolic sine",
    COSH: "The hyperbolic cosine",
    TANH: "The hyperbolic tangent",
    RADIANS: "Degrees as radians, which SIN, COS and TAN take",
    DEGREES: "Radians as degrees",
    SQRTPI: "The square root of a figure times pi",
    CONCATENATE: "Words joined, one after the other",
    FIXED: "A figure rounded and written as words",
    DOLLAR: "A figure written as dollars, in words",
    T: "The words of a cell; nothing where it holds a figure",
    N: "The figure of a cell; 0 where it holds words, 1 for yes",
    UNICHAR: "The letter or sign of any number, such as 9733 for a star",
    UNICODE: "The number of the first letter or sign, of any script",
    VALUETOTEXT: "What a cell shows, as words, an error too",
    ARRAYTOTEXT: "What several cells show, in one line of words",
    REGEXTEST: "Whether words hold a pattern, such as three digits",
    REGEXEXTRACT: "The part of words that fits a pattern",
    REGEXREPLACE: "Words with what fits a pattern exchanged for others",
    ENCODEURL: "Words made fit for a web address",
    TRUE: "Says yes",
    FALSE: "Says no",
    ISERR: "Whether a cell holds an error other than not found",
    ISLOGICAL: "Whether a cell holds yes or no",
    ISNONTEXT: "Whether a cell holds anything but words",
    ISFORMULA: "Whether a cell holds a formula",
    ISREF: "Whether this names a cell",
    TYPE: "What a cell holds, as a number: 1 a figure, 2 words, 4 yes or no, 16 an error",
    "ERROR.TYPE": "Which error it is, as a number: 2 divided by zero, 7 not found",
    SHEET: "The number of a tab among the tabs of this data source",
    SHEETS: "How many tabs this data source has",
    CELL: "Something about a cell: its address, its row, its column, what it holds",
    DSUM: "Adds up a column for the rows that fit a small table of conditions",
    DCOUNT: "Counts the figures of the rows that fit a small table of conditions",
    DCOUNTA: "Counts the filled cells of the rows that fit a small table of conditions",
    DAVERAGE: "The average of a column for the rows that fit a small table of conditions",
    DMAX: "The largest figure of the rows that fit a small table of conditions",
    DMIN: "The smallest figure of the rows that fit a small table of conditions",
    DGET: "The one value of the row that fits a small table of conditions",
    FILTER: "The rows of a list that pass a test",
    SORT: "A list put in order",
    SORTBY: "A list put in order by other columns",
    UNIQUE: "Each value of a list once",
    SEQUENCE: "Numbers in a row: 1, 2, 3 and on",
    TRANSPOSE: "A list turned: its rows as columns",
    TAKE: "The first or the last rows of a list",
    DROP: "A list without its first or last rows",
    CHOOSECOLS: "Some columns of a list, in the order you say",
    CHOOSEROWS: "Some rows of a list, in the order you say",
    VSTACK: "Lists put one under the other",
    HSTACK: "Lists put side by side",
    TOCOL: "All cells of a range in one column",
    TOROW: "All cells of a range in one row",
    WRAPROWS: "A long line folded into rows of so many",
    WRAPCOLS: "A long line folded into columns of so many",
    EXPAND: "A list made larger, its new cells filled",
    TEXTSPLIT: "Words cut at a sign, each piece in its own cell",
    RANDARRAY: "Figures by chance, as many cells as you say",
    FREQUENCY: "How many figures fall in each range",
    "MODE.MULT": "Every figure that is met most often",
    MMULT: "Two tables of figures multiplied as matrices",
    TREND: "What to expect, by the straight line through what is known",
    GROWTH: "What to expect, by the curve of steady growth",
    LINEST: "The slope and the start of the straight line through figures",
    LET: "A formula with names of its own for its parts",
    LAMBDA: "A function of your own, made in the formula",
    MAP: "One answer for each cell, by a function of your own",
    REDUCE: "All cells brought down to one answer, step by step",
    SCAN: "A running answer: one after each cell",
    BYROW: "One answer for each row of a list",
    BYCOL: "One answer for each column of a list",
    MAKEARRAY: "A table worked out from the numbers of its rows and columns",
    ISOMITTED: "Whether a part of your own function was left out",
    GROUPBY: "A list grouped and added up, with its totals",
    PIVOTBY: "A list grouped down and across, with its totals",
    PERCENTOF: "Which share some figures are of all"
  };
  var FN_EXAMPLE = {
    SUM: "=SUM(B2:B9)",
    AVERAGE: "=AVERAGE(B2:B9)",
    MIN: "=MIN(B2:B9)",
    MAX: "=MAX(B2:B9)",
    COUNT: "=COUNT(B2:B9)",
    COUNTA: "=COUNTA(A2:A9)",
    IF: '=IF(B2>10,"High","Low")',
    AND: "=AND(B2>1,C2>1)",
    OR: "=OR(B2>1,C2>1)",
    ROUND: "=ROUND(B2,1)",
    ABS: "=ABS(B2)",
    SUMIF: '=SUMIF(A2:A9,"North",B2:B9)',
    COUNTIF: '=COUNTIF(A2:A9,"North")',
    AVERAGEIF: '=AVERAGEIF(A2:A9,"North",B2:B9)',
    IFERROR: '=IFERROR(B2/C2,"")',
    VLOOKUP: "=VLOOKUP(A2,F2:H9,3,FALSE)",
    XLOOKUP: "=XLOOKUP(A2,F2:F9,G2:G9)",
    INDEX: "=INDEX(A2:C9,2,3)",
    MATCH: "=MATCH(A2,F2:F9,0)",
    TEXT: '=TEXT(B2,"#,##0.0")',
    CONCAT: '=CONCAT(A2," ",B2)',
    LEFT: "=LEFT(A2,3)",
    RIGHT: "=RIGHT(A2,3)",
    MID: "=MID(A2,2,3)",
    LEN: "=LEN(A2)",
    TODAY: "=TODAY()",
    DATE: "=DATE(2026,12,31)",
    ROUNDUP: "=ROUNDUP(B2,0)",
    ROUNDDOWN: "=ROUNDDOWN(B2,0)",
    INT: "=INT(B2)",
    MOD: "=MOD(B2,2)",
    POWER: "=POWER(B2,2)",
    SQRT: "=SQRT(B2)",
    MEDIAN: "=MEDIAN(B2:B9)",
    PRODUCT: "=PRODUCT(B2:D2)",
    COUNTBLANK: "=COUNTBLANK(B2:B9)",
    NOT: "=NOT(B2>10)",
    IFS: '=IFS(B2>20,"High",B2>10,"Medium",TRUE,"Low")',
    ISBLANK: "=ISBLANK(B2)",
    ISNUMBER: "=ISNUMBER(B2)",
    ISTEXT: "=ISTEXT(B2)",
    TRIM: "=TRIM(A2)",
    UPPER: "=UPPER(A2)",
    LOWER: "=LOWER(A2)",
    PROPER: "=PROPER(A2)",
    SUBSTITUTE: '=SUBSTITUTE(A2,"-"," ")',
    FIND: '=FIND("-",A2)',
    VALUE: "=VALUE(A2)",
    TEXTJOIN: '=TEXTJOIN(", ",TRUE,A2:A9)',
    YEAR: "=YEAR(D2)",
    MONTH: "=MONTH(D2)",
    DAY: "=DAY(D2)",
    WEEKDAY: "=WEEKDAY(D2,2)",
    DAYS: "=DAYS(E2,D2)",
    DATEDIF: '=DATEDIF(D2,E2,"M")',
    EDATE: "=EDATE(D2,3)",
    EOMONTH: "=EOMONTH(D2,0)",
    SUMIFS: '=SUMIFS(C2:C9,A2:A9,"North",B2:B9,">10")',
    COUNTIFS: '=COUNTIFS(A2:A9,"North",B2:B9,">10")',
    AVERAGEIFS: '=AVERAGEIFS(C2:C9,A2:A9,"North",B2:B9,">10")',
    RANK: "=RANK(B2,$B$2:$B$9)",
    MAXIFS: '=MAXIFS(B2:B9,A2:A9,"North")',
    MINIFS: '=MINIFS(B2:B9,A2:A9,"North")',
    SUMPRODUCT: "=SUMPRODUCT(B2:B9,C2:C9)",
    SUBTOTAL: "=SUBTOTAL(9,B2:B9)",
    LARGE: "=LARGE(B2:B9,2)",
    SMALL: "=SMALL(B2:B9,2)",
    PERCENTILE: "=PERCENTILE(B2:B9,90%)",
    QUARTILE: "=QUARTILE(B2:B9,1)",
    MODE: "=MODE(B2:B9)",
    STDEV: "=STDEV(B2:B9)",
    STDEVP: "=STDEVP(B2:B9)",
    "STDEV.S": "=STDEV.S(B2:B9)",
    "STDEV.P": "=STDEV.P(B2:B9)",
    VAR: "=VAR(B2:B9)",
    VARP: "=VARP(B2:B9)",
    "VAR.S": "=VAR.S(B2:B9)",
    "VAR.P": "=VAR.P(B2:B9)",
    GEOMEAN: "=GEOMEAN(B2:B9)-1",
    IFNA: '=IFNA(XLOOKUP(A2,F2:F9,G2:G9),"Not found")',
    SWITCH: '=SWITCH(A2,"N","North","S","South","Other")',
    CHOOSE: '=CHOOSE(B2,"Low","Medium","High")',
    XOR: "=XOR(B2>1,C2>1)",
    ISERROR: "=ISERROR(B2)",
    ISNA: "=ISNA(B2)",
    ISEVEN: "=ISEVEN(B2)",
    ISODD: "=ISODD(B2)",
    NA: "=NA()",
    HLOOKUP: '=HLOOKUP("March",A1:M9,3,FALSE)',
    LOOKUP: "=LOOKUP(B2,F2:F9,G2:G9)",
    ROW: "=ROW()",
    COLUMN: "=COLUMN()",
    ROWS: "=ROWS(A2:A9)",
    COLUMNS: "=COLUMNS(A1:D1)",
    CEILING: "=CEILING(B2,5)",
    FLOOR: "=FLOOR(B2,5)",
    MROUND: "=MROUND(B2,5)",
    TRUNC: "=TRUNC(B2,1)",
    SIGN: "=SIGN(B2)",
    EVEN: "=EVEN(B2)",
    ODD: "=ODD(B2)",
    EXP: "=EXP(B2)",
    LN: "=LN(B2)",
    LOG: "=LOG(B2,2)",
    LOG10: "=LOG10(B2)",
    PI: "=PI()*B2^2",
    SEARCH: '=SEARCH("north",A2)',
    REPLACE: '=REPLACE(A2,1,2,"AB")',
    EXACT: "=EXACT(A2,B2)",
    REPT: '=REPT("*",B2)',
    CHAR: "=CHAR(65)",
    CODE: "=CODE(A2)",
    CLEAN: "=CLEAN(A2)",
    TEXTBEFORE: '=TEXTBEFORE(A2,"-")',
    TEXTAFTER: '=TEXTAFTER(A2,"-")',
    NUMBERVALUE: '=NUMBERVALUE(A2,",",".")',
    NOW: "=NOW()",
    TIME: "=TIME(14,30,0)",
    HOUR: "=HOUR(D2)",
    MINUTE: "=MINUTE(D2)",
    SECOND: "=SECOND(D2)",
    WEEKNUM: "=WEEKNUM(D2,2)",
    ISOWEEKNUM: "=ISOWEEKNUM(D2)",
    WORKDAY: "=WORKDAY(D2,10,H2:H9)",
    NETWORKDAYS: "=NETWORKDAYS(D2,E2,H2:H9)",
    PMT: "=PMT(5%/12,36,10000)",
    PV: "=PV(5%,10,-1000)",
    FV: "=FV(5%/12,120,-200)",
    NPER: "=NPER(5%/12,-300,10000)",
    RATE: "=RATE(36,-300,10000)*12",
    NPV: "=NPV(8%,B3:B9)+B2",
    IRR: "=IRR(B2:B9)",
    XMATCH: "=XMATCH(A2,F2:F9)",
    OFFSET: "=SUM(OFFSET(B1,1,0,3,1))",
    INDIRECT: '=INDIRECT("B"&A2)',
    ADDRESS: "=ADDRESS(2,3)",
    AREAS: "=AREAS((A2:A9,C2:C9))",
    FORMULATEXT: "=FORMULATEXT(B2)",
    HYPERLINK: '=HYPERLINK("https://example.org","Read more")',
    AVERAGEA: "=AVERAGEA(B2:B9)",
    MAXA: "=MAXA(B2:B9)",
    MINA: "=MINA(B2:B9)",
    STDEVA: "=STDEVA(B2:B9)",
    VARA: "=VARA(B2:B9)",
    "MODE.SNGL": "=MODE.SNGL(B2:B9)",
    "RANK.EQ": "=RANK.EQ(B2,$B$2:$B$9)",
    "RANK.AVG": "=RANK.AVG(B2,$B$2:$B$9)",
    "PERCENTILE.INC": "=PERCENTILE.INC(B2:B9,90%)",
    "PERCENTILE.EXC": "=PERCENTILE.EXC(B2:B9,75%)",
    "QUARTILE.INC": "=QUARTILE.INC(B2:B9,1)",
    "QUARTILE.EXC": "=QUARTILE.EXC(B2:B9,1)",
    PERCENTRANK: "=PERCENTRANK(B2:B9,B2)",
    "PERCENTRANK.INC": "=PERCENTRANK.INC(B2:B9,B2)",
    "PERCENTRANK.EXC": "=PERCENTRANK.EXC(B2:B9,B2)",
    CORREL: "=CORREL(B2:B9,C2:C9)",
    PEARSON: "=PEARSON(B2:B9,C2:C9)",
    RSQ: "=RSQ(B2:B9,C2:C9)",
    SLOPE: "=SLOPE(B2:B9,C2:C9)",
    INTERCEPT: "=INTERCEPT(B2:B9,C2:C9)",
    STEYX: "=STEYX(B2:B9,C2:C9)",
    FORECAST: "=FORECAST(B9,C2:C8,B2:B8)",
    "FORECAST.LINEAR": "=FORECAST.LINEAR(B9,C2:C8,B2:B8)",
    "COVARIANCE.P": "=COVARIANCE.P(B2:B9,C2:C9)",
    "COVARIANCE.S": "=COVARIANCE.S(B2:B9,C2:C9)",
    COVAR: "=COVAR(B2:B9,C2:C9)",
    TRIMMEAN: "=TRIMMEAN(B2:B9,20%)",
    HARMEAN: "=HARMEAN(B2:B9)",
    AVEDEV: "=AVEDEV(B2:B9)",
    DEVSQ: "=DEVSQ(B2:B9)",
    SKEW: "=SKEW(B2:B9)",
    KURT: "=KURT(B2:B9)",
    STANDARDIZE: "=STANDARDIZE(B2,AVERAGE($B$2:$B$9),STDEV($B$2:$B$9))",
    "NORM.DIST": "=NORM.DIST(B2,40,1.5,TRUE)",
    NORMDIST: "=NORMDIST(B2,40,1.5,TRUE)",
    "NORM.INV": "=NORM.INV(90%,40,1.5)",
    NORMINV: "=NORMINV(90%,40,1.5)",
    "NORM.S.DIST": "=NORM.S.DIST(1.96,TRUE)",
    NORMSDIST: "=NORMSDIST(1.96)",
    "NORM.S.INV": "=NORM.S.INV(97.5%)",
    NORMSINV: "=NORMSINV(97.5%)",
    "CONFIDENCE.NORM": "=CONFIDENCE.NORM(5%,2.5,50)",
    CONFIDENCE: "=CONFIDENCE(5%,2.5,50)",
    "BINOM.DIST": "=BINOM.DIST(6,10,50%,FALSE)",
    BINOMDIST: "=BINOMDIST(6,10,50%,FALSE)",
    "POISSON.DIST": "=POISSON.DIST(2,5,FALSE)",
    POISSON: "=POISSON(2,5,FALSE)",
    DATEVALUE: '=DATEVALUE("22 May 2026")',
    TIMEVALUE: '=TIMEVALUE("14:30")',
    DAYS360: "=DAYS360(D2,E2)",
    YEARFRAC: "=YEARFRAC(D2,E2,1)",
    "NETWORKDAYS.INTL": "=NETWORKDAYS.INTL(D2,E2,7,H2:H9)",
    "WORKDAY.INTL": "=WORKDAY.INTL(D2,10,7,H2:H9)",
    IPMT: "=IPMT(5%/12,1,36,10000)",
    PPMT: "=PPMT(5%/12,1,36,10000)",
    CUMIPMT: "=CUMIPMT(5%/12,36,10000,1,12,0)",
    CUMPRINC: "=CUMPRINC(5%/12,36,10000,1,12,0)",
    SLN: "=SLN(30000,7500,10)",
    SYD: "=SYD(30000,7500,10,1)",
    DB: "=DB(30000,7500,10,1)",
    DDB: "=DDB(30000,7500,10,1)",
    VDB: "=VDB(30000,7500,10,0,2)",
    EFFECT: "=EFFECT(5.25%,4)",
    NOMINAL: "=NOMINAL(5.35%,4)",
    XNPV: "=XNPV(9%,B2:B9,D2:D9)",
    XIRR: "=XIRR(B2:B9,D2:D9)",
    MIRR: "=MIRR(B2:B9,10%,12%)",
    RRI: "=RRI(8,10000,11000)",
    PDURATION: "=PDURATION(2.5%,2000,2200)",
    FVSCHEDULE: "=FVSCHEDULE(1000,C2:C9)",
    DOLLARDE: "=DOLLARDE(1.02,16)",
    DOLLARFR: "=DOLLARFR(1.125,16)",
    RAND: "=RAND()",
    RANDBETWEEN: "=RANDBETWEEN(1,100)",
    SUMSQ: "=SUMSQ(B2:B9)",
    SUMXMY2: "=SUMXMY2(B2:B9,C2:C9)",
    SUMX2MY2: "=SUMX2MY2(B2:B9,C2:C9)",
    SUMX2PY2: "=SUMX2PY2(B2:B9,C2:C9)",
    SERIESSUM: "=SERIESSUM(B2,0,2,C2:C9)",
    QUOTIENT: "=QUOTIENT(B2,C2)",
    GCD: "=GCD(B2,C2)",
    LCM: "=LCM(B2,C2)",
    FACT: "=FACT(5)",
    COMBIN: "=COMBIN(8,2)",
    COMBINA: "=COMBINA(8,2)",
    PERMUT: "=PERMUT(8,2)",
    AGGREGATE: "=AGGREGATE(9,6,B2:B9)",
    "CEILING.MATH": "=CEILING.MATH(B2,5)",
    "FLOOR.MATH": "=FLOOR.MATH(B2,5)",
    ROMAN: "=ROMAN(2026)",
    ARABIC: '=ARABIC("MMXXVI")',
    BASE: "=BASE(B2,2)",
    DECIMAL: '=DECIMAL("FF",16)',
    CONVERT: '=CONVERT(B2,"mi","km")',
    SIN: "=SIN(RADIANS(30))",
    COS: "=COS(RADIANS(60))",
    TAN: "=TAN(RADIANS(45))",
    ASIN: "=DEGREES(ASIN(0.5))",
    ACOS: "=DEGREES(ACOS(0.5))",
    ATAN: "=DEGREES(ATAN(1))",
    ATAN2: "=DEGREES(ATAN2(1,1))",
    SINH: "=SINH(1)",
    COSH: "=COSH(1)",
    TANH: "=TANH(1)",
    RADIANS: "=RADIANS(180)",
    DEGREES: "=DEGREES(PI())",
    SQRTPI: "=SQRTPI(B2)",
    CONCATENATE: '=CONCATENATE(A2," ",B2)',
    FIXED: "=FIXED(B2,1)",
    DOLLAR: "=DOLLAR(B2)",
    T: "=T(A2)",
    N: "=N(B2)",
    UNICHAR: "=UNICHAR(9733)",
    UNICODE: "=UNICODE(A2)",
    VALUETOTEXT: "=VALUETOTEXT(B2)",
    ARRAYTOTEXT: "=ARRAYTOTEXT(A2:A9)",
    REGEXTEST: '=REGEXTEST(A2,"[0-9]{3}")',
    REGEXEXTRACT: '=REGEXEXTRACT(A2,"[0-9]+")',
    REGEXREPLACE: '=REGEXREPLACE(A2,"[0-9]+","#")',
    ENCODEURL: "=ENCODEURL(A2)",
    TRUE: "=TRUE()",
    FALSE: "=FALSE()",
    ISERR: "=ISERR(B2)",
    ISLOGICAL: "=ISLOGICAL(B2)",
    ISNONTEXT: "=ISNONTEXT(B2)",
    ISFORMULA: "=ISFORMULA(B2)",
    ISREF: "=ISREF(INDIRECT(A2))",
    TYPE: "=TYPE(B2)",
    "ERROR.TYPE": "=ERROR.TYPE(B2)",
    SHEET: "=SHEET()",
    SHEETS: "=SHEETS()",
    CELL: '=CELL("address",B2)',
    DSUM: '=DSUM(A1:C9,"Amount",F1:F2)',
    DCOUNT: '=DCOUNT(A1:C9,"Amount",F1:F2)',
    DCOUNTA: '=DCOUNTA(A1:C9,"Name",F1:F2)',
    DAVERAGE: '=DAVERAGE(A1:C9,"Amount",F1:F2)',
    DMAX: '=DMAX(A1:C9,"Amount",F1:F2)',
    DMIN: '=DMIN(A1:C9,"Amount",F1:F2)',
    DGET: '=DGET(A1:C9,"Amount",F1:F2)',
    FILTER: '=FILTER(A2:B9,A2:A9="North")',
    SORT: "=SORT(A2:B9,2,-1)",
    SORTBY: "=SORTBY(A2:A9,B2:B9,-1)",
    UNIQUE: "=UNIQUE(A2:A9)",
    SEQUENCE: "=SEQUENCE(5)",
    TRANSPOSE: "=TRANSPOSE(A2:B9)",
    TAKE: "=TAKE(A2:B9,3)",
    DROP: "=DROP(A2:B9,1)",
    CHOOSECOLS: "=CHOOSECOLS(A2:C9,3,1)",
    CHOOSEROWS: "=CHOOSEROWS(A2:C9,1,3)",
    VSTACK: "=VSTACK(A2:B4,A6:B9)",
    HSTACK: "=HSTACK(A2:A9,C2:C9)",
    TOCOL: "=TOCOL(A2:B9,1)",
    TOROW: "=TOROW(A2:B4)",
    WRAPROWS: '=WRAPROWS(A2:A9,3,"")',
    WRAPCOLS: '=WRAPCOLS(A2:A9,3,"")',
    EXPAND: '=EXPAND(A2:B3,4,2,"")',
    TEXTSPLIT: '=TEXTSPLIT("a-b-c","-")',
    RANDARRAY: "=RANDARRAY(3,2)",
    FREQUENCY: "=FREQUENCY(B2:B9,D2:D4)",
    "MODE.MULT": "=MODE.MULT(B2:B9,B2:B9)",
    MMULT: "=MMULT(B2:C3,B2:C3)",
    TREND: "=TREND(B2:B9)",
    GROWTH: "=GROWTH(B2:B4)",
    LINEST: "=LINEST(B2:B9)",
    LET: "=LET(total,SUM(B2:B9),total*1.2)",
    LAMBDA: "=LAMBDA(x,x*2)(5)",
    MAP: "=MAP(B2:B9,LAMBDA(x,x*2))",
    REDUCE: "=REDUCE(0,B2:B9,LAMBDA(sum,x,sum+x))",
    SCAN: "=SCAN(0,B2:B9,LAMBDA(sum,x,sum+x))",
    BYROW: "=BYROW(B2:C9,SUM)",
    BYCOL: "=BYCOL(B2:C9,SUM)",
    MAKEARRAY: "=MAKEARRAY(3,3,LAMBDA(row,col,row*col))",
    ISOMITTED: "=LAMBDA(x,[y],IF(ISOMITTED(y),x,x+y))(5)",
    GROUPBY: "=GROUPBY(A2:A9,B2:B9,SUM)",
    PIVOTBY: "=PIVOTBY(A2:A9,D2:D9,B2:B9,SUM)",
    PERCENTOF: "=PERCENTOF(B2:B4,B2:B9)"
  };
  var FAR_WHY = {
    gone: "The data source it reads is gone. It keeps its last figures until you change it.",
    nocol: "The column it reads is gone. It keeps its last figures until you change it.",
    lost: "The rows it reads could not be read in this browser. It keeps its last figures.",
    reading: "Reading the figures\u2026",
    rules: "It is being worked out\u2026",
    norules: "Some formulas could not be read, so nothing is worked out with them. Open the app again.",
    tabgone: "The sheet it reads was taken out. Put the sheet back, or change the formula.",
    moved: "The sheet it reads has other rows and columns than when this formula was written. Write the formula again, or bring the version that fits back under Earlier versions.",
    order: "On the page of the sheet it reads these columns do not stand side by side in this order, or one is a column of your own. Write the letters its page shows now, column by column, or name the column by its heading."
  };
  var rowsSaid = function(n2) {
    return n2 === 1 ? "1 row" : n2 + " rows";
  };
  var colsSaid = function(n2) {
    return n2 === 1 ? "1 column" : n2 + " columns";
  };
  function fnReasons(at2) {
    return {
      few: function(q) {
        return q[1] + (q[2] === 1 ? " needs at least 1 part." : " needs at least " + q[2] + " parts.");
      },
      many: function(q) {
        return q[1] + (q[2] === 0 ? " takes no parts." : q[2] === 1 ? " takes 1 part, not more." : " takes " + q[2] + " parts at the most.");
      },
      row: function(q) {
        return q[1] < 1 ? "" : "It asks for row " + q[1] + " of cells that have " + (q[2] === 1 ? "1 row." : q[2] + " rows.");
      },
      col: function(q) {
        return q[1] < 1 ? "" : "It asks for column " + q[1] + " of cells that have " + (q[2] === 1 ? "1 column." : q[2] + " columns.");
      },
      cells: function() {
        return "It names several cells where one belongs.";
      },
      wild: function() {
        return "Nothing was found: here * and ? stand for themselves. With 2 as its fifth part they stand for any letters.";
      },
      wild3: function() {
        return "Nothing was found: here * and ? stand for themselves. With 2 as its third part they stand for any letters.";
      },
      pat: function() {
        return "The pattern looks ahead, behind or back at what it found. That could run without an end, so it is not worked out.";
      },
      patread: function() {
        return "The pattern cannot be read.";
      },
      patlong: function() {
        return "The pattern is too long.";
      },
      // an answer of several cells (step FN2): what is in its way, or why there is none; the names a formula gives itself, and functions of one's own
      cell: function(q) {
        var a = at2(q[1], q[2]), t = String(q[3] == null ? "" : q[3]);
        return t && !/\S/.test(t) ? "There is something in the way: " + a + " holds only a space." : "There is something in the way: " + a + " holds \u201C" + t.replace(/\s+/g, " ").slice(0, 40).replace(/\. /g, ".\xA0") + (t.length > 40 ? "\u2026" : "") + "\u201D.";
      },
      // (what to do about it is `mend`'s; a stop inside the words is no end of the sentence)
      merge: function(q) {
        return "There is something in the way: " + at2(q[1], q[2]) + " is a merged cell.";
      },
      lies: function(q) {
        return "There is something in the way: " + at2(q[1], q[2]) + " belongs to the answer of " + at2(q[3], q[4]) + ".";
      },
      foot: function(q) {
        return "The Total row is in the way: the answer needs " + rowsSaid(q[1]) + " more.";
      },
      room: function(q) {
        return "It needs " + (q[1] && q[2] ? rowsSaid(q[1]) + " and " + colsSaid(q[2]) : q[1] ? rowsSaid(q[1]) : colsSaid(q[2])) + " more than the table has.";
      },
      none: function() {
        return "Its answer holds nothing.";
      },
      norow: function() {
        return 'No row passes the test. Give a third part for what to show then, such as "None".';
      },
      hash: function(q) {
        return at2(q[1], q[2]) + " holds no formula that fills cells.";
      },
      mine: function() {
        return "The cells after @ have none in this formula\u2019s own row or column.";
      },
      sides: function(q) {
        return "The test has " + rowsSaid(q[2]) + ", the list " + rowsSaid(q[1]) + ": both have to be as long.";
      },
      before: function() {
        return "This formula stands as it was written. Open its cell and press Enter, and it works out all its cells.";
      },
      name: function(q) {
        return "\u201C" + q[1] + "\u201D is no name here: a name is a word, never the address of a cell.";
      },
      last: function() {
        return "What is to be worked out is missing: it is the last part, after the names.";
      },
      lambda: function() {
        return "This is a function, not a value. Give it its parts in brackets: LAMBDA(x,x*2)(5).";
      },
      called: function(q) {
        return "This function takes " + (q[1] === 1 ? "1 part" : q[1] + " parts") + ", and " + q[2] + (q[2] === 1 ? " was given." : " were given.");
      },
      nofn: function() {
        return "Its last part has to be a function: LAMBDA(x,x*2), or a name such as SUM.";
      },
      nested: function() {
        return "Its function answers several cells where one belongs.";
      },
      turns: function() {
        return "The function calls itself more than 250 times: give it an end.";
      },
      depth: function(q) {
        return "Totals in between need more than one column to group by: here there is " + (q[1] === 1 ? "1." : q[1] + ".");
      },
      order: function(q) {
        return "It can be put in order by columns 1 to " + q[1] + ", below zero the other way round.";
      },
      longs: function() {
        return "The lists have to be as long as each other.";
      },
      beside: function() {
        return "Put the functions side by side: HSTACK(SUM,COUNT).";
      }
    };
  }

  // apps/bridge/src/carried/fpicks-functions-do-examples.ts
  var names = { cutFpicksFunctionsDoExamples: { FN_WHY: FN_WHY, FN_ABOUT: FN_ABOUT, FN_EXAMPLE: FN_EXAMPLE, FAR_WHY: FAR_WHY, fnReasons: fnReasons, formulaPicks: formulaPicks } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fpicks-functions-do-examples.ts", "carried": ["cutFpicksFunctionsDoExamples"], "dropped": [], "where": [] });
})();
