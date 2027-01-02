// Made by tools/bridge.mjs from apps/bridge/src/carried/cells-table-rules.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-formulas/src/formula.ts
  function formulaEngine(ask) {
    var AT = ask.at, farOf = ask.farOf, farSay = ask.farSay, areaOf = ask.areaOf, FAR_AT = ask.FAR_AT, NAME1 = ask.NAME1, sheetSay = ask.sheetSay, farHome = ask.farHome, farSpoken = ask.farSpoken;
    var from = null, LIMITS, MON, DAY0, RUNS_ON, tnum, tfig, tdate, tdOf, dayNo, roundUp, apartBy3;
    function ready() {
      if (LIMITS) return;
      var H = from();
      LIMITS = H.LIMITS;
      MON = H.MON;
      DAY0 = H.DAY0;
      RUNS_ON = H.RUNS_ON;
      tnum = H.tnum;
      tfig = H.tfig;
      tdate = H.tdate;
      tdOf = H.tdOf;
      dayNo = H.dayNo;
      roundUp = H.roundUp;
      apartBy3 = H.apartBy3;
      AT.read = H;
    }
    var FERR = ["#REF!", "#DIV/0!", "#NAME?", "#VALUE!", "#N/A", "#NUM!", "#CYCLE!", "#ERROR!", "#SPILL!", "#CALC!"];
    function fE(e, q, why) {
      var o = { e: e };
      if (q) o.q = q;
      if (why) o.why = why;
      return o;
    }
    function isE(v) {
      return v !== null && typeof v === "object" && typeof v.e === "string";
    }
    function isR(v) {
      return v !== null && typeof v === "object" && (v.core !== void 0 || Array.isArray(v.g));
    }
    var MOST_CELLS = 2e6, OVER = "It names more than 2,000,000 cells, too many to go through one by one. Name fewer rows or columns.", BIG = "The answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit. Divide it by a thousand or a million inside the formula.";
    var BROKE = "The app could not work this formula out: the fault is the app's own. The rest of the sheet stands. Try the formula written another way.", HEARD = {};
    function fBroke(e) {
      var k = String(e && e.message);
      if (!HEARD[k]) {
        HEARD[k] = 1;
        Promise.resolve().then(function() {
          throw e;
        });
      }
      return fE("#ERROR!", null, BROKE);
    }
    function fWider(q, high, wide) {
      var core = q.g, all = null, o = { core: core, high: high, wide: wide, fig: q.fig, own: q.own, tx: q.tx };
      Object.defineProperty(o, "g", { get: function() {
        if (all) return all;
        if (high * wide > MOST_CELLS) throw { over: 1 };
        var none = [], i;
        while (none.length < wide) none.push(null);
        all = new Array(high);
        LOOKED += core.length;
        for (i = 0; i < high; i++) all[i] = !core[i] ? none : core[i].length === wide ? core[i] : core[i].concat(none.slice(core[i].length));
        return all;
      } });
      return o;
    }
    function colNo(s) {
      var n2 = 0;
      s = s.toUpperCase();
      for (var i = 0; i < s.length; i++) n2 = n2 * 26 + s.charCodeAt(i) - 64;
      return n2 - 1;
    }
    function colAZ(c) {
      var s = "";
      c++;
      while (c > 0) {
        s = String.fromCharCode(65 + (c - 1) % 26) + s;
        c = Math.floor((c - 1) / 26);
      }
      return s;
    }
    var END2 = 1e9;
    function refSay(r) {
      if (r.all) return r.all === "col" ? (r.ac ? "$" : "") + colAZ(r.c) : (r.ar ? "$" : "") + (r.r + 1);
      return (r.ac ? "$" : "") + colAZ(r.c) + (r.ar ? "$" : "") + (r.r + 1);
    }
    var GIVES = /\b(?:LET|LAMBDA)\s*\(/i, WORD1 = /^[\p{L}_][\p{L}\p{N}_.]*/u;
    function fmLex(s) {
      var out = [], i = 1, n2 = s.length, m, rest, ap, named = GIVES.test(s);
      while (i < n2) {
        var ch = s.charAt(i);
        if (/\s/.test(ch)) {
          i++;
          continue;
        }
        if (out.length >= 400) return null;
        rest = s.slice(i, i + 260);
        if (ch === '"') {
          var j = i + 1, t = "";
          for (; ; ) {
            if (j >= n2) return null;
            if (s.charAt(j) === '"') {
              if (s.charAt(j + 1) === '"') {
                t += '"';
                j += 2;
                continue;
              }
              break;
            }
            t += s.charAt(j);
            j++;
          }
          out.push({ k: "s", v: t, a: i, b: j + 1 });
          i = j + 1;
          continue;
        }
        if (ch === "'" && (m = /^'((?:[^']|'')+)'\[((?:[^\]]|\]\])+)\]/.exec(s.slice(i, i + 600)))) {
          out.push(Object.assign({ k: "far", a: i, b: i + m[0].length }, farOf(m[1], m[2])));
          i += m[0].length;
          continue;
        }
        if (ch === "'" && (m = FAR_AT.exec(s.slice(i, i + 80))) && (ap = areaOf(m[3]))) {
          out.push({ k: "far", a: i, b: i + m[0].length, s: m[1], c: "!", p: ap, w: m[2] || "" });
          i += m[0].length;
          continue;
        }
        if (ch === "'") {
          var j2 = s.indexOf("'", i + 1);
          if (j2 < 0) return null;
          out.push({ k: "sheet", a: i, b: j2 + 1 });
          i = j2 + 1;
          continue;
        }
        if ((m = /^(\$?)([A-Za-z]{1,3})(\s*:\s*)(\$?)([A-Za-z]{1,3})(?![A-Za-z0-9_.(!$:])/.exec(rest)) || (m = /^(\$?)([0-9]{1,7})(\s*:\s*)(\$?)([0-9]{1,7})(?![A-Za-z0-9_.(!$:])/.exec(rest)) && +m[2] > 0 && +m[5] > 0) {
          var cols = /[A-Za-z]/.test(m[2]), mid = i + m[1].length + m[2].length, whole = function(d, w, far, a, b) {
            return cols ? { k: "ref", all: "col", ac: !!d, c: colNo(w), ar: true, r: far, a: a, b: b } : { k: "ref", all: "row", ar: !!d, r: +w - 1, ac: true, c: far, a: a, b: b };
          };
          out.push(whole(m[1], m[2], 0, i, mid), { k: "op", v: ":", a: mid, b: mid + m[3].length }, whole(m[4], m[5], END2, mid + m[3].length, i + m[0].length));
          i += m[0].length;
          continue;
        }
        if (m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(rest)) {
          out.push({ k: "n", v: parseFloat(m[0]), a: i, b: i + m[0].length });
          i += m[0].length;
          continue;
        }
        if (m = /^#(?:REF!|DIV\/0!|NAME\?|VALUE!|N\/A|NUM!|CYCLE!|ERROR!|SPILL!|CALC!)/i.exec(rest)) {
          out.push({ k: "err", v: m[0].toUpperCase(), a: i, b: i + m[0].length });
          i += m[0].length;
          continue;
        }
        if ((m = /^(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7})(?![A-Za-z0-9_.(])/.exec(rest)) && +m[4] > 0) {
          out.push({ k: "ref", ac: !!m[1], c: colNo(m[2]), ar: !!m[3], r: +m[4] - 1, a: i, b: i + m[0].length });
          i += m[0].length;
          if (s.charAt(i) === "#") {
            out.push({ k: "op", v: "#", a: i, b: i + 1 });
            i++;
          }
          continue;
        }
        if (named && (ch === "[" || ch === "]")) {
          out.push({ k: "op", v: ch, a: i, b: i + 1 });
          i++;
          continue;
        }
        if (m = named ? WORD1.exec(rest) : /^[A-Za-z_][A-Za-z0-9_.]*/.exec(rest)) {
          out.push({ k: "id", v: m[0].toUpperCase(), a: i, b: i + m[0].length });
          i += m[0].length;
          continue;
        }
        if (m = /^(?:<=|>=|<>|[-+*\/^&%=<>:!(),;{}@])/.exec(rest)) {
          out.push({ k: "op", v: m[0], a: i, b: i + m[0].length });
          i += m[0].length;
          continue;
        }
        return null;
      }
      return out;
    }
    var TOP = { INDEX: 1, MATCH: 1, COUNTA: 1, COUNTBLANK: 1, COUNTIF: 1, COUNTIFS: 1, XLOOKUP: 1, VLOOKUP: 1, LOOKUP: 1, ROWS: 2, ROW: 2, XMATCH: 1, AVERAGEA: 1, MAXA: 1, MINA: 1, STDEVA: 1, VARA: 1, DSUM: 1, DCOUNT: 1, DCOUNTA: 1, DAVERAGE: 1, DMAX: 1, DMIN: 1, DGET: 1, N: 1 };
    var FM_SEEN = {}, FM_N = 0;
    var KEEPDAY = {};
    "LARGE SMALL MAX MIN MAXA MINA MEDIAN AVERAGE AVERAGEA MODE MODE.SNGL PERCENTILE PERCENTILE.INC PERCENTILE.EXC QUARTILE QUARTILE.INC QUARTILE.EXC TRIMMEAN".split(" ").forEach(function(n2) {
      KEEPDAY[n2] = 1;
    });
    var ENDS = { OFFSET: 1, INDIRECT: 1, INDEX: 1, XLOOKUP: 1 }, FAMILY = { MAP: 1, REDUCE: 1, SCAN: 1, BYROW: 1, BYCOL: 1, MAKEARRAY: 1, GROUPBY: 1, PIVOTBY: 1, LET: 1, LAMBDA: 1, HSTACK: 1, VSTACK: 1 };
    function fmTree(text) {
      var key = "~" + text;
      if (FM_SEEN[key]) return FM_SEEN[key];
      var T = fmLex(text), p = 0, deep = 0, areas = 0, scope = [], fam = 0, bad = { k: "err", v: "#ERROR!" };
      function peek(v) {
        var t = T[p];
        return !!t && t.k === "op" && t.v === v;
      }
      function bin(next, ops) {
        return function() {
          var a = next();
          while (T[p] && T[p].k === "op" && ops.indexOf(T[p].v) >= 0) {
            var o = T[p++].v;
            a = { k: "op", o: o, a: a, b: next() };
          }
          return a;
        };
      }
      function prim() {
        var t = T[p];
        if (!t) throw 0;
        if (++deep > 60) throw 0;
        try {
          if (t.k === "n" || t.k === "s" || t.k === "err") {
            p++;
            return { k: t.k, v: t.v };
          }
          if (t.k === "op" && t.v === "(") {
            p++;
            var e = expr(), l = [e];
            if (areas) while (peek(",") || peek(";")) {
              p++;
              l.push(expr());
            }
            if (!peek(")")) throw 0;
            p++;
            return l.length > 1 ? { k: "areas", l: l } : called(e);
          }
          if (t.k === "op" && t.v === "{") {
            p++;
            return listed();
          }
          if (t.k === "op" && t.v === "@") {
            p++;
            return { k: "one", a: prim() };
          }
          if (t.k === "far") {
            p++;
            return t.s ? t.p ? { k: "far", s: t.s, c: "!", p: t.p, w: t.w } : { k: "far", s: t.s, c: t.c } : { k: "err", v: "#NAME?" };
          }
          if (t.k === "sheet" || t.k === "id" && T[p + 1] && T[p + 1].k === "op" && T[p + 1].v === "!") {
            p++;
            if (!peek("!")) throw 0;
            p++;
            if (!T[p] || T[p].k !== "ref") throw 0;
            p++;
            if (peek(":")) {
              p++;
              if (!T[p] || T[p].k !== "ref") throw 0;
              p++;
            }
            return { k: "x" };
          }
          if (t.k === "ref") {
            p++;
            if (peek(":")) {
              var b = T[p + 1];
              if (b && b.k === "id" && ENDS[b.v] && !t.all) {
                p++;
                return { k: "span", a: { k: "ref", r: t.r, c: t.c, ar: t.ar, ac: t.ac }, b: prim() };
              }
              if (!b || b.k !== "ref" || b.all !== t.all) throw 0;
              p += 2;
              return { k: "rng", a: t, b: b };
            }
            if (peek("#")) {
              p++;
              return { k: "ref", r: t.r, c: t.c, ar: t.ar, ac: t.ac, hash: 1 };
            }
            return { k: "ref", r: t.r, c: t.c, ar: t.ar, ac: t.ac };
          }
          if (t.k === "id") {
            p++;
            if (peek("(")) {
              p++;
              if (scope.indexOf(t.v) >= 0) return called({ k: "call", f: { k: "nm", n: t.v }, args: listing() });
              if (t.v === "LET" || t.v === "LAMBDA") return called(naming(t.v));
              var args = [], wide = areas, own1 = fam;
              areas = t.v === "AREAS" ? 1 : 0;
              fam = FAMILY[t.v] ? 1 : 0;
              if (peek(")")) {
                p++;
                areas = wide;
                fam = own1;
                return { k: "fn", n: t.v, args: args };
              }
              for (; ; ) {
                if (peek(",") || peek(";") || peek(")")) args.push({ k: "nil" });
                else args.push(expr());
                if (peek(")")) {
                  p++;
                  break;
                }
                if (!peek(",") && !peek(";")) throw 0;
                p++;
                if (peek(")")) {
                  args.push({ k: "nil" });
                  p++;
                  break;
                }
                if (args.length > 99) throw 0;
              }
              areas = wide;
              fam = own1;
              var top = TOP[t.v] || (t.v === "SUBTOTAL" && args[0] && /^(3|103)$/.test(args[0].v) || t.v === "AGGREGATE" && args[0] && args[0].v === 3 ? 1 : 0);
              if (top) args.forEach(function(x) {
                if (x.k === "rng" && x.a.all === "col") x.top = top;
              });
              if (ENDS[t.v] && peek(":")) {
                p++;
                return { k: "span", a: { k: "fn", n: t.v, args: args }, b: prim() };
              }
              return { k: "fn", n: t.v, args: args };
            }
            if (scope.indexOf(t.v) >= 0) return { k: "nm", n: t.v };
            if (fam && Object.prototype.hasOwnProperty.call(FNS, t.v)) return { k: "eta", n: t.v };
            if (t.v === "TRUE" || t.v === "FALSE") return { k: "b", v: t.v === "TRUE" };
            return { k: "err", v: "#NAME?" };
          }
          throw 0;
        } finally {
          deep--;
        }
      }
      function listing() {
        var l = [], own1 = fam;
        fam = 0;
        if (peek(")")) {
          p++;
          fam = own1;
          return l;
        }
        for (; ; ) {
          l.push(peek(",") || peek(";") || peek(")") ? { k: "nil" } : expr());
          if (peek(")")) {
            p++;
            break;
          }
          if (!peek(",") && !peek(";") || l.length > 99) throw 0;
          p++;
          if (peek(")")) {
            l.push({ k: "nil" });
            p++;
            break;
          }
        }
        fam = own1;
        return l;
      }
      function called(x) {
        while (peek("(") && (x.k === "call" || x.k === "fn" && x.n === "LAMBDA")) {
          p++;
          x = { k: "call", f: x, args: listing() };
        }
        return x;
      }
      function naming(n2) {
        var args = [], at0 = scope.length, own1 = fam, t, bad1 = null, sep = function(i) {
          var x = T[i];
          return !!x && x.k === "op" && (x.v === "," || x.v === ";");
        }, given = function(x) {
          if (x.k === "id" && x.v !== "TRUE" && x.v !== "FALSE") return { k: "nm", n: x.v };
          bad1 = bad1 || { k: "err", v: "#NAME?", q: ["name", text.slice(x.a, x.b)] };
          return { k: "nm", n: "" };
        };
        fam = 1;
        if (peek(")")) {
          p++;
          fam = own1;
          return { k: "fn", n: n2, args: args };
        }
        for (; ; ) {
          t = T[p];
          if (!t) throw 0;
          if (n2 === "LAMBDA" && t.k === "op" && t.v === "[") {
            t = T[p + 1];
            if (!t || !T[p + 2] || T[p + 2].v !== "]" || !sep(p + 3)) throw 0;
            args.push(Object.assign(given(t), { opt: 1 }));
            scope.push(t.v);
            p += 4;
            continue;
          }
          if ((t.k === "id" || t.k === "ref" || t.k === "s" || t.k === "n") && sep(p + 1)) {
            args.push(given(t));
            p += 2;
            if (n2 === "LAMBDA") {
              scope.push(t.v);
              continue;
            }
            args.push(peek(",") || peek(";") || peek(")") ? { k: "nil" } : expr());
            if (t.k === "id") scope.push(t.v);
            if (sep(p)) {
              p++;
              continue;
            }
            if (!peek(")")) throw 0;
            p++;
            bad1 = bad1 || { k: "err", v: "#ERROR!", q: ["last"] };
            break;
          }
          args.push(peek(")") ? { k: "nil" } : expr());
          if (!peek(")")) throw 0;
          p++;
          break;
        }
        scope.length = at0;
        fam = own1;
        if (args.length > 255) throw 0;
        return bad1 || { k: "fn", n: n2, args: args };
      }
      function listed() {
        var g = [[]], v, sign, t;
        for (; ; ) {
          sign = 1;
          while (peek("-") || peek("+")) {
            if (T[p].v === "-") sign = -sign;
            p++;
          }
          t = T[p++];
          if (!t) throw 0;
          if (t.k === "n") v = sign * t.v;
          else if (sign < 0) throw 0;
          else if (t.k === "s") v = t.v;
          else if (t.k === "err") v = fE(t.v);
          else if (t.k === "id" && (t.v === "TRUE" || t.v === "FALSE")) v = t.v === "TRUE";
          else throw 0;
          g[g.length - 1].push(v);
          if (peek("}")) {
            p++;
            break;
          }
          if (peek(";")) g.push([]);
          else if (!peek(",")) throw 0;
          p++;
        }
        if (g.some(function(r) {
          return r.length !== g[0].length;
        })) throw 0;
        return { k: "arr", g: g };
      }
      function post() {
        var a = prim();
        while (peek("%")) {
          p++;
          a = { k: "pct", a: a };
        }
        return a;
      }
      function un() {
        if (peek("-") || peek("+")) {
          var o = T[p++].v;
          if (++deep > 60) throw 0;
          try {
            var a = un();
            return o === "-" ? { k: "neg", a: a } : a;
          } finally {
            deep--;
          }
        }
        return post();
      }
      var pow = bin(un, ["^"]), mul = bin(pow, ["*", "/"]), add = bin(mul, ["+", "-"]), cat = bin(add, ["&"]), expr = bin(cat, ["=", "<>", "<", ">", "<=", ">="]);
      var tree = bad;
      if (T && T.length) {
        try {
          tree = expr();
          if (p < T.length) tree = bad;
        } catch (x) {
          tree = bad;
        }
      }
      if (++FM_N > 4e3) {
        FM_SEEN = {};
        FM_N = 0;
      }
      FM_SEEN[key] = tree;
      return tree;
    }
    function numSay(v) {
      var x = parseFloat(v.toPrecision(15));
      if (!x) return "0";
      var a = Math.abs(x);
      return a >= 1e-6 ? String(x) : x.toFixed(12).replace(/\.?0+$/, "") || "0";
    }
    function Tick(w) {
      this.w = w;
      this.on = w.length === 4;
    }
    Tick.prototype.toString = function() {
      return this.w;
    };
    var TICKS = {};
    function fTick(w) {
      return TICKS[w] || (TICKS[w] = new Tick(w));
    }
    function isT(v) {
      return v instanceof Tick;
    }
    function isTF(w) {
      return /^(?:TRUE|FALSE)$/i.test(w);
    }
    function isB(v) {
      return typeof v === "boolean" || isT(v);
    }
    function fDated(t) {
      var m = /^\s*(\d{1,6}):([0-5]\d)(?::([0-5]\d))?\s*$/.exec(t);
      return m && +m[1] > 23 ? { v: (m[1] * 3600 + m[2] * 60 + (+m[3] || 0)) / 86400, time: true } : tdate(t);
    }
    function fNum(v) {
      if (isE(v)) return v;
      if (v === null) return 0;
      if (typeof v === "number") return v;
      if (typeof v === "boolean") return v ? 1 : 0;
      if (isT(v)) return v.on ? 1 : 0;
      var s = String(v).trim(), x = s ? tnum(s) : null;
      if (x) return x.v;
      var d = s ? fDated(s) : null;
      return d ? d.v : fE("#VALUE!");
    }
    function fStr(v) {
      return isE(v) ? v : v === null ? "" : typeof v === "number" ? numSay(v) : typeof v === "boolean" ? v ? "TRUE" : "FALSE" : String(v);
    }
    function fBool(v) {
      if (isE(v)) return v;
      if (typeof v === "boolean") return v;
      if (isT(v)) return v.on;
      if (v === null) return false;
      if (typeof v === "number") return v !== 0;
      var s = String(v).trim().toUpperCase();
      return s === "TRUE" ? true : s === "FALSE" ? false : fE("#VALUE!");
    }
    function f15(v) {
      return v === Math.floor(v) ? v : +v.toPrecision(15);
    }
    function fPlus(a, b) {
      var x = a + b;
      return x && Math.abs(x) < 1e-14 * Math.abs(a) && f15(a) === f15(-b) ? 0 : x;
    }
    function fSum(x) {
      var a = 0, top = 0, i;
      for (i = 0; i < x.length; i++) {
        a += x[i];
        top = Math.max(top, Math.abs(a));
      }
      return a && Math.abs(a) < 1e-14 * top && fNil(x) ? 0 : a;
    }
    function fNil(x) {
      x = x.map(function(v2) {
        return +v2.toPrecision(15);
      });
      var d = 0, i, m, p, t = 0, v;
      for (i = 0; i < x.length; i++) {
        m = /^-?\d+(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(String(x[i]));
        if (!m) return false;
        d = Math.max(d, (m[1] || "").length - (+m[2] || 0));
      }
      if (d > 15) return false;
      for (p = Math.pow(10, d), i = 0; i < x.length; i++) {
        v = Math.round(x[i] * p);
        t += v;
        if (Math.abs(v) > 9007199254740991 || Math.abs(t) > 9007199254740991) return false;
      }
      return t === 0;
    }
    function fHigh1(v) {
      return v.core ? v.high : v.g.length;
    }
    function fWide1(v) {
      return v.core ? v.wide : v.g[0].length;
    }
    function fLone(v) {
      return isR(v) && fHigh1(v) === 1 && fWide1(v) === 1 ? v.core && !v.core.length ? null : v.g[0][0] : v;
    }
    function fTop(v) {
      return isR(v) ? v.g[0][0] : v;
    }
    function fHas(v, is) {
      return (v.core || v.g).some(function(r) {
        return r.some(is);
      });
    }
    function fPartOf(v, r0, r1, c0, c1) {
      var g = v.g.slice(r0, r1 + 1), o;
      if (c0 > 0 || c1 < fWide1(v) - 1) {
        LOOKED += g.length;
        g = g.map(function(r) {
          return r.slice(c0, c1 + 1);
        });
      }
      o = { g: g };
      if (v.own) o.own = 1;
      if (v.pl) o.pl = [v.pl[0] + r0, v.pl[1] + c0];
      if (v.wd) o.wd = function(i, j) {
        return v.wd(i + r0, j + c0);
      };
      if (v.tx) o.tx = function(i, j) {
        return v.tx(i + r0, j + c0);
      };
      return o;
    }
    function fOne(v) {
      return isR(v) ? v.g.length === 1 && v.g[0].length === 1 ? v.g[0][0] : fE("#VALUE!", ["cells"]) : v;
    }
    function fCmp(a, b) {
      if (isT(a)) a = typeof b === "string" && isTF(b) ? a.w : a.on;
      if (isT(b)) b = typeof a === "string" && isTF(a) ? b.w : b.on;
      if (a === null) a = typeof b === "string" ? "" : typeof b === "boolean" ? false : 0;
      if (b === null) b = typeof a === "string" ? "" : typeof a === "boolean" ? false : 0;
      var ra = typeof a === "number" ? 0 : typeof a === "string" ? 1 : 2, rb = typeof b === "number" ? 0 : typeof b === "string" ? 1 : 2;
      if (ra !== rb) return ra - rb;
      if (ra === 1) {
        a = a.toLowerCase();
        b = b.toLowerCase();
      } else if (!ra && a !== b) {
        a = f15(a);
        b = f15(b);
      }
      return a < b ? -1 : a > b ? 1 : 0;
    }
    function fUnit(t) {
      var U = ask.units();
      return U ? U.at(t) : "";
    }
    function fEach(v, fn) {
      if (isR(v)) (v.core || v.g).forEach(function(row) {
        row.forEach(function(x) {
          fn(x, true);
        });
      });
      else fn(v, false);
    }
    var LOOKS = /^(?:\d{1,2}-\d{1,2}-(?:\d{4}|\d{2})|\d{1,2}([.\/])\d{1,2}\1\d{2}|\d{4}-\d{1,2})$/;
    var PARTS = /^\d{1,2}([-.\/])\d{1,2}\1\d{2}$/;
    function fDayNo(t) {
      var x = /\d/.test(t) && DAYISH.test(t) && !tnum(t) ? tdate(t) : null;
      return x && (x.day || !x.time) ? x.v : null;
    }
    function fDays(v) {
      if (!isR(v)) return null;
      if (v.dy !== void 0) return v.dy;
      var any = false, hour = false, g = v.core || v.g, to = function(one) {
        return g.map(function(row) {
          return row.map(function(x) {
            var d = typeof x === "string" ? one(x) : null;
            return d === null ? x : d;
          });
        });
      };
      if (v.fig !== void 0 ? v.fig : g.some(function(row) {
        return row.some(function(x) {
          return typeof x === "number";
        });
      })) return v.dy = null;
      LOOKED += g.length;
      var out = to(function(x) {
        var d = fDayNo(x);
        if (d === null) hour = hour || fHourNo(x) !== null;
        else any = true;
        return d;
      });
      if (!any && hour) out = to(fHourNo);
      if (!any && !hour) return v.dy = null;
      out = v.core ? fWider({ g: out }, v.high, v.wide) : { g: out };
      out.day = any ? 1 : 0;
      return v.dy = out;
    }
    var SPANS = /^\s*(?:(?:FY|CY)\s*'?\d{2,4}|\d{1,2}[\/.]\d{4}|(?:H|S|W|CW|KW)\s?\d{1,2}[\s-]*\d{4}|\d{4}[\s-]*(?:H|S|W|CW|KW)\s?\d{1,2})\s*$/i;
    function fCode(x) {
      return /\d/.test(x) && fWhen(x) === null && !SPANS.test(x);
    }
    function fCoded(v) {
      if (!isR(v)) return false;
      if (v.cd !== void 0) return v.cd;
      if (v.fig) return v.cd = true;
      LOOKED += v.g.length;
      return v.cd = (v.core || v.g).some(function(row) {
        return row.some(function(x) {
          return typeof x === "number" ? v.fig === void 0 && !v.day : typeof x === "string" && fCode(x);
        });
      });
    }
    function fHourNo(t) {
      var x = t.indexOf(":") > 0 && !tnum(t) ? fDated(t) : null;
      return x && x.time && !x.day ? x.v : null;
    }
    function fHours(v) {
      var D = fDays(v);
      return D && !D.day ? D : null;
    }
    function fMid(x, A) {
      return A.some(function(v) {
        var D = fDays(v);
        return !!D && !!D.day;
      }) ? Math.floor(x) : x;
    }
    function fFig(v, x) {
      if (typeof x === "number") return x;
      if (typeof x !== "string" || !v || !v.own) return void 0;
      var U = ask.units(), u, y;
      if (!U || !(u = U.at(x))) return void 0;
      if (v.unit === void 0) {
        var by = {}, w = 0, n2 = 0;
        (v.core || v.g).forEach(function(r) {
          r.forEach(function(c) {
            if (c === null || c === void 0) return;
            w++;
            if (typeof c === "number") {
              n2++;
              return;
            }
            var k = typeof c === "string" ? U.at(c) : "";
            if (k && k !== "?") by[k] = (by[k] || 0) + 1;
          });
        });
        v.unit = U.one(by, w, n2);
      }
      y = u === v.unit ? tnum(U.bare(x)) : null;
      return y ? y.v : void 0;
    }
    function fCellDay(v, x) {
      var d = v.cell && typeof x === "string" ? fDated(x.trim()) : null;
      return d ? d.v : void 0;
    }
    function fNums(A, days) {
      var out = [], err = null;
      A.forEach(function(v) {
        var D = days ? fDays(v) : fHours(v);
        fEach(D || v, function(x, inR) {
          var y;
          if (err) return;
          if (isE(x)) {
            err = x;
            return;
          }
          if (inR) {
            if (!D) {
              y = fFig(v, x);
              x = y === void 0 ? fCellDay(v, x) : y;
            }
            if (typeof x === "number") out.push(x);
            return;
          }
          if (x === null) return;
          y = fNum(x);
          if (isE(y)) err = y;
          else out.push(y);
        });
      });
      return err || out;
    }
    function fVec(v) {
      if (!isR(v)) return [v];
      if (v.g.length === 1) return v.g[0].slice();
      if (v.g[0].length === 1) return v.g.map(function(r) {
        return r[0];
      });
      return null;
    }
    function fWild(pat) {
      return new RegExp("^" + pat.replace(/[.+^${}()|[\]\\\/-]/g, "\\$&").replace(/~\*/g, "").replace(/~\?/g, "").replace(/\*/g, "[\\s\\S]*").replace(/\?/g, "[\\s\\S]").replace(/\u0001/g, "\\*").replace(/\u0002/g, "\\?") + "$", "i");
    }
    function fInside(pat, s, from2) {
      var at2 = from2, first = -1, P = pat.replace(/~\*/g, "").replace(/~\?/g, "").split("*"), i, re, m;
      for (i = 0; i < P.length; i++) {
        re = new RegExp(P[i].replace(/[.+^${}()|[\]\\\/-]/g, "\\$&").replace(/\?/g, "[\\s\\S]").replace(/\u0001/g, "\\*").replace(/\u0002/g, "\\?"), "ig");
        re.lastIndex = at2;
        m = re.exec(s);
        if (!m) return -1;
        if (first < 0) first = m.index;
        at2 = m.index + m[0].length;
      }
      return first;
    }
    function fNumCrit(c) {
      if (typeof c === "number") return true;
      if (typeof c !== "string") return false;
      var t = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c)[2].trim();
      return !!t && !!tnum(t);
    }
    function fCrit(c, coded) {
      if (c === null) c = "";
      if (typeof c === "boolean") return function(v) {
        return isB(v) && fBool(v) === c;
      };
      if (isT(c)) c = c.w;
      if (typeof c !== "string") return function(v) {
        return v !== null && !isE(v) && typeof v === typeof c && fCmp(v, c) === 0;
      };
      var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c), op = m[1] || "=", rest = m[2], x = rest.trim() ? tnum(rest.trim()) : null, d = !x && rest.trim() ? fDated(rest.trim()) : null, n2 = x ? f15(x.v) : d ? f15(d.v) : null, part = d && coded && PARTS.test(rest.trim()) ? rest.trim() : "";
      if (n2 !== null) return function(v) {
        if (part && typeof v === "string" && (op === "=" || op === "<>") && PARTS.test(v.trim())) return v.trim() === part === (op === "=");
        if (d && typeof v === "string") {
          var y = fDated(v);
          if (y) v = y.v;
        }
        var ok = typeof v === "number";
        if (ok) v = f15(v);
        return op === "=" ? ok && v === n2 : op === "<>" ? !ok || v !== n2 : ok && (op === "<" ? v < n2 : op === ">" ? v > n2 : op === "<=" ? v <= n2 : v >= n2);
      };
      var re = fWild(rest);
      return function(v) {
        if (isE(v)) return false;
        var s = v === null ? "" : fStr(v);
        var no = v === null && /[*?]/.test(rest);
        if (op === "=") return typeof v !== "number" && !no && re.test(s);
        if (op === "<>") return typeof v === "number" || no || !re.test(s);
        if (typeof v !== "string" && !(isT(v) && isTF(rest))) return false;
        var k = fCmp(v, rest);
        return op === "<" ? k < 0 : op === ">" ? k > 0 : op === "<=" ? k <= 0 : k >= 0;
      };
    }
    function asks(c) {
      return typeof c === "string" && PARTS.test(c.replace(/^\s*(?:<>|=)/, "").trim());
    }
    function fIfs(A, how) {
      if (isE(A[0])) return A[0];
      if (A.length > 2 && isE(A[2])) return A[2];
      var one = function(r) {
        return isR(r) && r.g[0].length === 1;
      };
      if (one(A[0]) && A[0].g.length >= WIDE && (A.length < 3 || one(A[2]) && A[2].g.length === A[0].g.length)) return fWhere(how === "count" ? null : A.length > 2 ? A[2] : A[0], [A[0], A[1]], how);
      var rg = isR(A[0]) ? A[0] : { g: [[A[0]]] }, by = A.length > 2 && A[2] !== null ? isR(A[2]) ? A[2] : { g: [[A[2]]] } : rg, c = fOne(A[1]);
      if (isE(c)) return c;
      if (fNumCrit(c)) rg = fDays(rg) || rg;
      by = (how === "avg" ? fDays(by) : fHours(by)) || by;
      var test = fCrit(c, asks(c) && fCoded(rg)), sum = [], n2 = 0, err = null;
      rg.g.forEach(function(row, i) {
        row.forEach(function(v, j) {
          if (!test(v)) return;
          if (how === "count") {
            n2++;
            return;
          }
          var y = by.g[i] ? by.g[i][j] : void 0;
          if (isE(y)) {
            err = err || y;
            return;
          }
          y = fFig(by, y);
          if (y !== void 0) {
            sum.push(y);
            n2++;
          }
        });
      });
      return err || (how === "count" ? n2 : how === "sum" ? fSum(sum) : n2 ? by.day ? Math.floor(fSum(sum) / n2) : fSum(sum) / n2 : fE("#DIV/0!"));
    }
    function fKin(a, b) {
      return isT(a) ? isB(b) || typeof b === "string" : isT(b) ? fKin(b, a) : typeof a === typeof b;
    }
    function fFind(key, vec, mode, plain) {
      var i, best = -1, words2 = mode === 0 || typeof key !== "string" || isTF(key), wild = mode === 0 && !plain && typeof key === "string" && /[*?]/.test(key) ? fWild(key) : null;
      for (i = 0; i < vec.length; i++) {
        var v = vec[i];
        if (v === null || isE(v) || !fKin(v, key) || !words2 && isT(v)) continue;
        var k = fCmp(v, key);
        if (k === 0 || wild && wild.test(v)) return i;
        if (mode < 0 && k < 0 && (best < 0 || fCmp(v, vec[best]) > 0)) best = i;
        if (mode > 0 && k > 0 && (best < 0 || fCmp(v, vec[best]) < 0)) best = i;
      }
      return best;
    }
    var LOOKED = 0, WIDE = 64;
    var UNTIL = 0, WAIT = { wait: 1 };
    function fWalk(o, n2, fn) {
      for (var i = o.at || 0; i < n2; i++) {
        fn(i);
        if (UNTIL && (i & 1023) === 1023 && ask.time() > UNTIL) {
          o.at = i + 1;
          throw WAIT;
        }
      }
      o.at = n2;
    }
    function paced(ms, fn) {
      var was = UNTIL;
      UNTIL = ask.time() + ms;
      try {
        fn();
        return true;
      } catch (e) {
        if (e !== WAIT) throw e;
        return false;
      } finally {
        UNTIL = was;
      }
    }
    function fKey(v) {
      return typeof v === "string" ? "s" + v.toLowerCase() : typeof v === "number" ? f15(v) : v;
    }
    function fPlace(rg, key) {
      if (key === null) return -1;
      if (!rg.ix) {
        rg.ix = /* @__PURE__ */ new Map();
        rg.iw = {};
        LOOKED += rg.g.length;
      }
      if (rg.iw.at !== rg.g.length) fWalk(rg.iw, rg.g.length, function(i2) {
        var v = rg.g[i2][0];
        if (v === null || isE(v)) return;
        (isT(v) ? [v.on, fKey(v.w)] : [fKey(v)]).forEach(function(k) {
          if (!rg.ix.has(k)) rg.ix.set(k, i2);
        });
      });
      var i = rg.ix.get(fKey(isT(key) ? key.w : key)), j = isT(key) ? rg.ix.get(key.on) : void 0;
      if (j !== void 0 && !(i < j)) i = j;
      return i === void 0 ? -1 : i;
    }
    function fBack(v) {
      var n1, m1;
      if (!isR(v) || v.bk) return isR(v) ? v.bk : v;
      n1 = v.g.length;
      m1 = v.g[0].length;
      return v.bk = { g: n1 === 1 ? [v.g[0].slice().reverse()] : v.g.slice().reverse(), tx: v.tx && function(i, j) {
        return n1 === 1 ? v.tx(0, m1 - 1 - j) : v.tx(n1 - 1 - i, j);
      } };
    }
    function fAsDay(rg, key) {
      if (typeof key === "string" && LOOKS.test(key) && isR(rg) && fSeek1(rg, key, 0, true) >= 0) return [rg, key];
      var w = typeof key === "number" ? key : fWhen(key), D = w === null || !isR(rg) ? null : rg.day ? rg : fDays(rg);
      return D ? [D, w] : [rg, key];
    }
    function fSameDay(rg, key) {
      var g = typeof key === "number" ? "n" + (f15(key) || 0) : fGrain(key), v, w, a, b;
      if (!g) return -1;
      if (!isR(rg)) rg = { g: [[rg]] };
      v = rg.gv || (rg.gv = fVec(rg));
      w = rg.gw || (rg.gw = { m: /* @__PURE__ */ new Map(), l: /* @__PURE__ */ new Map() });
      if (w.at !== v.length) {
        if (!w.at) LOOKED += v.length;
        fWalk(w, v.length, function(i) {
          var x = v[i], k = typeof x === "number" ? "n" + (f15(x) || 0) : typeof x === "string" ? fGrain(x) : "", m;
          if (!k || typeof x === "string" && rg.tx && (rg.g.length === 1 ? rg.tx(0, i) : rg.tx(i, 0))) return;
          m = typeof x === "string" && LOOKS.test(x) ? w.l : w.m;
          if (!m.has(k)) m.set(k, i);
        });
      }
      a = w.m.get(g);
      b = typeof key === "string" && LOOKS.test(key) ? void 0 : w.l.get(g);
      return a === void 0 ? b === void 0 ? -1 : b : b === void 0 ? a : Math.min(a, b);
    }
    function fSeek(rg, key, mode, plain) {
      var q = mode || typeof key === "number" ? fAsDay(rg, key) : [rg, key], at2 = fSeek1(q[0], q[1], mode, plain);
      return at2 < 0 && !mode ? fSameDay(rg, key) : at2;
    }
    function fSeek1(rg, key, mode, plain) {
      if (mode === 0 && isR(rg) && rg.g.length >= WIDE && rg.g[0].length === 1 && !(!plain && typeof key === "string" && /[*?]/.test(key))) return fPlace(rg, key);
      var vec = fVec(rg);
      LOOKED += vec.length;
      return fFind(key, vec, mode, plain);
    }
    function fExact(c) {
      if (typeof c === "number") return f15(c);
      if (typeof c === "boolean") return "s" + c;
      if (isT(c)) c = c.w;
      if (typeof c !== "string") return void 0;
      var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(c), t = m[2].trim(), x;
      if ((m[1] || "=") !== "=") return void 0;
      x = t ? tnum(t) : null;
      if (x) return f15(x.v);
      if (t && fDated(t)) return void 0;
      t = m[2].replace(/~[*?]/g, "");
      return /[*?]/.test(t) ? void 0 : "s" + m[2].replace(/~([*?])/g, "$1").toLowerCase();
    }
    function fMet(v, tick) {
      return tick && !isB(v) && typeof v !== "number" && !isE(v) ? "" : typeof v === "number" ? f15(v) : isE(v) ? null : "s" + fStr(v).toLowerCase();
    }
    function fWhere(by, P, how) {
      var R = [], C = [], T = [], i, n2, w, err = null;
      if (by && isE(by)) return by;
      for (i = 0; i < P.length; i += 2) {
        if (isE(P[i])) return P[i];
        w = fOne(P[i + 1]);
        if (isE(w)) return w;
        R.push(isR(P[i]) ? fNumCrit(w) && fDays(P[i]) || P[i] : { g: [[P[i]]] });
        C.push(w);
      }
      if (by && !isR(by)) by = { g: [[by]] };
      if (by) by = (how !== "sum" ? fDays(by) : fHours(by)) || by;
      n2 = R[0].g.length;
      w = R[0].g[0].length;
      if (R.concat(by || []).some(function(r2) {
        return r2.g.length !== n2 || r2.g[0].length !== w;
      })) return fE("#VALUE!");
      function end(q2) {
        return !q2 ? how === "avg" ? fE("#DIV/0!") : 0 : how === "count" ? q2.c : q2.e || (how === "sum" ? q2.s : how === "max" ? q2.hi || 0 : how === "min" ? q2.lo || 0 : q2.n ? by.day ? Math.floor(q2.s / q2.n) : q2.s / q2.n : fE("#DIV/0!"));
      }
      function take(q2, r2, j2) {
        q2.c++;
        if (!by) return;
        var y = by.g[r2][j2];
        if (isE(y)) q2.e = q2.e || y;
        else if ((y = fFig(by, y)) !== void 0) {
          q2.s += y;
          if (!q2.n || y > q2.hi) q2.hi = y;
          if (!q2.n || y < q2.lo) q2.lo = y;
          q2.n++;
        }
      }
      var K = C.map(fExact), rest = [], j, r, key, q;
      if (n2 >= WIDE && w === 1 && K.some(function(k) {
        return k !== void 0;
      })) {
        var sig = K.map(function(k, z) {
          if (k !== void 0) return typeof C[z] === "boolean" ? "?" : "=";
          rest.push(z);
          return typeof C[z] + C[z];
        }).join(""), had = (R[0].wh || (R[0].wh = [])).filter(function(e) {
          return e.sig === sig && e.by === by && e.R.length === R.length && e.R.every(function(x, z) {
            return x === R[z];
          });
        })[0];
        if (had && had.at !== n2) {
          if (!had.m) {
            had.m = /* @__PURE__ */ new Map();
            LOOKED += n2 * R.length;
          }
          T = rest.map(function(z) {
            return fCrit(C[z], asks(C[z]) && fCoded(R[z]));
          });
          fWalk(had, n2, function(r2) {
            if (!rest.every(function(z, k) {
              return T[k](R[z].g[r2][0]);
            })) return;
            key = K.length === 1 ? fMet(R[0].g[r2][0], typeof C[0] === "boolean") : joined(K.map(function(k, z) {
              return k === void 0 ? k : fMet(R[z].g[r2][0], typeof C[z] === "boolean");
            }));
            q = had.m.get(key);
            if (!q) had.m.set(key, q = { s: 0, n: 0, c: 0, e: null });
            take(q, r2, 0);
          });
        }
        if (had) return end(had.m.get(K.length === 1 ? K[0] : joined(K)));
        if (R[0].wh.length > 5) R[0].wh.shift();
        R[0].wh.push({ sig: sig, by: by, R: R, m: null });
      }
      function joined(l) {
        return l.map(function(k) {
          return k === void 0 ? "" : typeof k + k;
        }).join("");
      }
      T = C.map(function(c, z) {
        return fCrit(c, asks(c) && fCoded(R[z]));
      });
      LOOKED += n2 * w * R.length;
      var all = { s: 0, n: 0, c: 0, e: null };
      for (r = 0; r < n2; r++) for (j = 0; j < w; j++) if (T.every(function(t, z) {
        return t(R[z].g[r][j]);
      })) take(all, r, j);
      return end(all);
    }
    function fIfsOf(how) {
      return function(A) {
        var by = how === "count" ? null : A[0], P = by === null && how === "count" ? A : A.slice(1);
        return P.length % 2 ? fE("#ERROR!") : fWhere(by, P, how);
      };
    }
    function fOrder(v) {
      var rg = fDays(v) || (isR(v) ? v : { g: [[v]] });
      if (rg.rk) return rg;
      if (!rg.rw) {
        rg.rw = { l: [] };
        LOOKED += rg.g.length;
      }
      fWalk(rg.rw, rg.g.length, function(i) {
        rg.g[i].forEach(function(x) {
          var y = fFig(rg, x);
          if (y !== void 0) rg.rw.l.push(y);
          else if (isE(x)) rg.re = rg.re || x;
        });
      });
      rg.rk = rg.rw.l.sort(function(a, b) {
        return a - b;
      });
      return rg;
    }
    function fRank(x, rg, up) {
      var L = fOrder(rg).rk, cut = function(over) {
        var lo = 0, hi = L.length, mid;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (over ? L[mid] <= x : L[mid] < x) lo = mid + 1;
          else hi = mid;
        }
        return lo;
      }, a = cut(false), b = cut(true);
      return a === b ? fE("#N/A") : up ? a + 1 : L.length - b + 1;
    }
    function fRound(x, d) {
      var k = Math.pow(10, Math.max(-15, Math.min(15, Math.trunc(d)))), a = Math.round(Math.abs(x) * k + 1e-9) / k;
      return x < 0 ? -a : a;
    }
    var FORMS = {}, FORM_N = 0;
    var TONGUES = {
      fr: ["janvier f\xE9vrier mars avril mai juin juillet ao\xFBt septembre octobre novembre d\xE9cembre", ["janv. f\xE9vr. mars avr. mai juin juil. ao\xFBt sept. oct. nov. d\xE9c."], "lundi mardi mercredi jeudi vendredi samedi dimanche", ["lun. mar. mer. jeu. ven. sam. dim."]],
      es: ["enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre", ["ene feb mar abr may jun jul ago sep oct nov dic", "ene feb mar abr may jun jul ago sept oct nov dic", "ene. feb. mar. abr. may. jun. jul. ago. sep. oct. nov. dic.", "ene. feb. mar. abr. may. jun. jul. ago. sept. oct. nov. dic."], "lunes martes mi\xE9rcoles jueves viernes s\xE1bado domingo", ["lun mar mi\xE9 jue vie s\xE1b dom", "lun. mar. mi\xE9. jue. vie. s\xE1b. dom."]],
      de: ["Januar Februar M\xE4rz April Mai Juni Juli August September Oktober November Dezember", ["Jan Feb Mrz Apr Mai Jun Jul Aug Sep Okt Nov Dez", "Jan Feb M\xE4r Apr Mai Jun Jul Aug Sep Okt Nov Dez", "Jan. Feb. M\xE4rz Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez."], "Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag", ["Mo Di Mi Do Fr Sa So", "Mo. Di. Mi. Do. Fr. Sa. So."]]
    }, TONGUE = {}, NONE = function(n2) {
      return Array.from({ length: n2 }, function(x, i) {
        return new Array(4).join(String.fromCharCode(57344 + n2 + i));
      });
    };
    TONGUE.zz = { M: NONE(12), m: NONE(13), D: NONE(7), d: NONE(8) };
    var MAYBE = /TEXT\s*\(/i;
    function fForm(code2) {
      var key = "~" + code2, had = FORMS[key], S, i, c, m, run, bad = "", names2 = false;
      if (had) return had;
      if (++FORM_N > 500) {
        FORMS = {};
        FORM_N = 1;
      }
      function sec() {
        return { t: [], date: false, fig: false, gen: false, word: false, ap: false, loose: "" };
      }
      var out = [S = sec()], put = function(k, v) {
        S.t.push({ k: k, v: v });
      };
      for (i = 0; i < code2.length && !bad; ) {
        c = code2.charAt(i);
        run = code2.slice(i);
        if (c === ";") {
          out.push(S = sec());
          i++;
        } else if (c === '"') {
          m = code2.indexOf('"', i + 1);
          if (m < 0) bad = run;
          else {
            put("l", code2.slice(i + 1, m));
            i = m + 1;
          }
        } else if (c === "\\") {
          put("l", code2.charAt(i + 1));
          i += 2;
        } else if (c === "_") {
          put("l", " ");
          i += 2;
        } else if (c === "*") i += 2;
        else if (c === "[") {
          m = /^\[([^\]]*)\]/.exec(run);
          if (!m) {
            bad = run;
            break;
          }
          i += m[0].length;
          if (/^(h+|m+|s+)$/i.test(m[1])) {
            put("e", m[1].charAt(0).toLowerCase());
            S.date = true;
          } else if (/^\$/.test(m[1])) {
            c = /^\$([^-]*)(?:-([0-9a-f]+))?$/i.exec(m[1]);
            if (!c || c[2] && (parseInt(c[2], 16) & 1023) !== 9 && !c[1]) bad = m[0];
            else put("l", c[1]);
          } else if (!/^(black|blue|cyan|green|magenta|red|white|yellow|color ?\d+)$/i.test(m[1])) bad = m[0];
        } else if (m = /^general/i.exec(run)) {
          put("g");
          S.gen = true;
          i += 7;
        } else if (m = /^(am\/pm|a\/p)/i.exec(run)) {
          put("ap", m[0]);
          S.ap = S.date = true;
          i += m[0].length;
        } else if (/^e[+-]0/i.test(run) && S.fig) bad = run;
        else if (m = /^[A-Za-z\u00c0-\u024f]+/.exec(run)) {
          put("w", m[0]);
          if (/^[dmyhs]+$/i.test(m[0])) S.date = true;
          else S.loose = S.loose || m[0];
          i += m[0].length;
        } else if (/[0#?]/.test(c)) {
          put("n", c);
          S.fig = true;
          i++;
        } else if (c === "." || c === "," || c === "%") {
          put(c);
          i++;
        } else if (c === "@") {
          put("@");
          S.word = true;
          i++;
        } else {
          put("l", c);
          i++;
        }
      }
      out.forEach(function(S2) {
        if (bad) return;
        var whole = S2.t.map(function(x) {
          return x.k === "n" ? x.v : x.k === "." || x.k === "," ? x.k : x.k === "l" && x.v === " " ? " " : x.k === "w" ? "" : "|";
        }).join("");
        if (S2.fig) {
          S2.t.forEach(function(x) {
            if (bad) return;
            if (x.k === "e" || x.k === "ap" || x.k === "w" && /^([dmyhs])\1+$/i.test(x.v)) bad = x.v;
            if (x.k === "w") x.k = "l";
          });
          m = /[0#?]\/[0#?]/.exec(code2) || /# #+0/.exec(whole) || /\.[0#?]*,[0#?]/.exec(whole) || /\.0*#+0/.exec(whole) || whole.indexOf(".") < 0 && /,0{1,2}(?![0#?,])/.exec(whole);
          if (m && !bad) bad = m[0];
          S2.date = false;
          return;
        }
        if (S2.loose && !S2.word) {
          bad = S2.loose;
          return;
        }
        if (!S2.date) return;
        var L = [];
        S2.t.forEach(function(x) {
          if (x.k !== "w") {
            L.push(x);
            return;
          }
          (x.v.match(/d+|m+|y+|h+|s+/gi) || []).forEach(function(r) {
            L.push({ k: r.charAt(0).toLowerCase(), v: r.length });
          });
        });
        var at2 = L.filter(function(x) {
          return /^[dmyhse]$/.test(x.k);
        }), of = function(x) {
          return x && (x.k === "e" ? x.v : x.k);
        };
        at2.forEach(function(x, j) {
          if (x.k === "m" && x.v < 3 && (of(at2[j - 1]) === "h" || of(at2[j + 1]) === "s")) x.k = "i";
        });
        S2.t = L;
        if (L.some(function(x) {
          return (x.k === "d" || x.k === "m") && x.v > 2;
        })) names2 = L.some(function(x) {
          return (x.k === "d" || x.k === "m") && x.v === 3;
        }) ? 2 : names2 || 1;
      });
      return FORMS[key] = bad ? { bad: bad } : { secs: out, names: names2 };
    }
    function fMomentSay(x, S, L) {
      if (x < 0 || x >= 2958466) return fE("#VALUE!");
      var days = Math.floor(x + 1e-9), all = Math.round((x - days) * 86400), two = function(n2) {
        return (n2 < 10 ? "0" : "") + n2;
      };
      if (all > 86399) all = 86399;
      if (!S.t.some(function(q) {
        return q.k === "s" || q.k === "e" && q.v === "s";
      })) all = Math.min(86399, Math.floor((x - days) * 1440 + 1e-6) * 60);
      var dt = new Date(DAY0 + days * 864e5), Mo = dt.getUTCMonth(), D = dt.getUTCDate(), wd = (dt.getUTCDay() + 6) % 7, H = Math.floor(all / 3600), Mi = Math.floor(all / 60) % 60, tot = days * 86400 + all, num = function(n2, q) {
        return q.v > 1 ? two(n2) : String(n2);
      };
      return S.t.map(function(q) {
        if (q.k === "l") return q.v;
        if (q.k === "ap") return H < 12 ? q.v.split("/")[0] : q.v.split("/")[1];
        if (q.k === "e") return String(Math.floor(tot / (q.v === "h" ? 3600 : q.v === "m" ? 60 : 1)));
        if (q.k === "h") return num(S.ap ? H % 12 || 12 : H, q);
        if (q.k === "i") return num(S.t.some(function(y) {
          return y.k === "e" && y.v === "m";
        }) ? 0 : Mi, q);
        if (q.k === "s") return num(all % 60, q);
        if (q.k === "d") return q.v > 2 ? q.v > 3 ? (L ? L.D : RUNS_ON[3])[wd] : (L ? L.d : RUNS_ON[2])[wd] : num(D, q);
        if (q.k === "m") return q.v === 3 ? (L ? L.m : MON)[Mo] : q.v === 5 ? (L ? L.M : MON)[Mo].charAt(0) : q.v > 3 ? (L ? L.M : RUNS_ON[1])[Mo] : num(Mo + 1, q);
        return q.k === "y" ? q.v > 2 ? String(dt.getUTCFullYear()) : two(dt.getUTCFullYear() % 100) : q.k === "g" || q.k === "@" ? "" : q.k;
      }).join("");
    }
    function fFigSay(a, S) {
      var T = S.t, dot = -1, last = -1, i, per = 0, by = 1, group = false, dec = [], many = 0;
      T.forEach(function(x, j) {
        if (x.k === "%") per++;
        else if (x.k === "." && dot < 0) dot = j;
        else if (x.k === "n") {
          last = j;
          if (dot < 0) many++;
          else dec.push(x.v);
        }
      });
      T.forEach(function(x, j) {
        if (x.k !== ",") return;
        var on2 = T.slice(j + 1, dot < 0 || j > dot ? T.length : dot).some(function(y) {
          return y.k === "n";
        }), had = T.slice(0, j).some(function(y) {
          return y.k === "n";
        });
        if (!had) return;
        if (on2) group = true;
        else by *= 1e3;
      });
      var body = roundUp(+(a * Math.pow(100, per) / by).toPrecision(15), Math.min(15, dec.length)).split("."), I = body[0] === "0" ? "" : body[0], D = (body[1] || "").split(""), first = true, left = Math.max(many, I.length), n2 = 0;
      for (i = D.length - 1; i >= 0 && D[i] === "0" && dec[i] !== "0"; i--) D[i] = dec[i] === "?" ? " " : "";
      var digits2 = function(upto, sign) {
        var o = "";
        for (; left > upto; left--) {
          var d = left <= I.length ? I.charAt(I.length - left) : sign === "0" ? "0" : sign === "?" ? " " : "";
          o += d + (d && d !== " " && group && left > 1 && (left - 1) % 3 === 0 ? "," : "");
        }
        return o;
      };
      var s = T.map(function(x, j) {
        if (x.k === "l") return x.v;
        if (x.k === "%") return "%";
        if (x.k === "g") return numSay(a);
        if (x.k === "@") return numSay(a);
        if (x.k === ".") return j !== dot ? "." : (many ? "" : digits2(0, "#")) + (last < 0 ? "" : ".");
        if (x.k === ",") return S.fig && j > 0 && T.slice(0, j).some(function(y) {
          return y.k === "n";
        }) ? "" : ",";
        if (dot >= 0 && j > dot) return D[n2++] || "";
        var q = many--;
        return digits2(q - 1, x.v);
      }).join("");
      return { t: s, none: !/[1-9]/.test(body.join("")) };
    }
    function fText(v, f, L) {
      f = String(f);
      var F = fForm(f), S, x, y;
      if (F.bad) {
        x = fE("#VALUE!");
        x.form = F.bad;
        return x;
      }
      S = F.secs;
      if (!f) return "";
      if (isB(v)) return fStr(v);
      x = typeof v === "number" ? v : v === null ? 0 : fNum(v);
      if (isE(v)) return v;
      if (isE(x) || S[0].word && S.length === 1) {
        S = S.length > 3 ? S[3] : S.filter(function(q) {
          return q.word;
        })[0];
        return S ? S.t.map(function(q) {
          return q.k === "l" || q.k === "w" ? q.v : q.k === "@" ? fStr(v) : "";
        }).join("") : fStr(v);
      }
      if (S[0].date) return fMomentSay(x, S[0], L);
      S = S.filter(function(q, i) {
        return i < 3 && !(q.word && i);
      });
      var neg = x < 0, own = S.length > 1 && neg;
      y = fFigSay(Math.abs(x), own ? S[1] : !x && S.length > 2 ? S[2] : S[0]);
      return (neg && !own && !y.none ? "-" : "") + y.t;
    }
    function fNow() {
      var d = ask.now();
      return dayNo(d[0], d[1], d[2]) + (d[3] * 3600 + d[4] * 60 + d[5]) / 86400;
    }
    function fToday() {
      return Math.floor(fNow());
    }
    function fEdge(x, way) {
      return x.length ? x.reduce(function(a, b) {
        return (b - a) * way > 0 ? b : a;
      }) : 0;
    }
    function fInt(v) {
      var x = fNum(v);
      return isE(x) ? x : Math.trunc(x + (x < 0 ? -1e-9 : 1e-9));
    }
    var FNS = {
      SUM: [1, 99, function(A) {
        var x = fNums(A);
        return isE(x) ? x : fSum(x);
      }],
      AVERAGE: [1, 99, function(A) {
        var x = fNums(A, true);
        return isE(x) ? x : x.length ? fMid(fSum(x) / x.length, A) : fE("#DIV/0!");
      }],
      MIN: [1, 99, function(A) {
        var x = fNums(A, true);
        return isE(x) ? x : fEdge(x, -1);
      }],
      MAX: [1, 99, function(A) {
        var x = fNums(A, true);
        return isE(x) ? x : fEdge(x, 1);
      }],
      COUNT: [1, 99, function(A) {
        var n2 = 0;
        A.forEach(function(v) {
          var D = fDays(v);
          fEach(D || v, function(x, inR) {
            if ((inR && !D ? fFig(v, x) !== void 0 || fCellDay(v, x) !== void 0 : typeof x === "number") || !inR && x !== null && !isE(x) && !isE(fNum(x))) n2++;
          });
        });
        return n2;
      }, "raw"],
      COUNTA: [1, 99, function(A) {
        var n2 = 0;
        A.forEach(function(v) {
          fEach(v, function(x) {
            if (x !== null && x !== "") n2++;
          });
        });
        return n2;
      }, "raw"],
      IF: [2, 3, function(A, ev, T) {
        var c = fLone(ev(A[0]));
        if (isR(c)) return T.pick([c, ev(A[1]), A.length > 2 ? ev(A[2]) : false], function(L) {
          var t = fBool(L[0]);
          return isE(t) ? t : t ? 1 : 2;
        }, A);
        c = fBool(c);
        return isE(c) ? c : c ? ev(A[1]) : A.length > 2 ? ev(A[2]) : false;
      }, "lazy"],
      AND: [1, 99, function(A) {
        return fAll(A, true);
      }],
      OR: [1, 99, function(A) {
        return fAll(A, false);
      }],
      ROUND: [1, 2, function(A) {
        var x = fNum(A[0]), d = A.length > 1 ? fNum(A[1]) : 0;
        return isE(x) ? x : isE(d) ? d : fRound(x, d);
      }],
      ABS: [1, 1, function(A) {
        var x = fNum(A[0]);
        return isE(x) ? x : Math.abs(x);
      }],
      SUMIF: [2, 3, function(A) {
        return fIfs(A, "sum");
      }, "raw"],
      COUNTIF: [2, 2, function(A) {
        return fIfs(A, "count");
      }, "raw"],
      AVERAGEIF: [2, 3, function(A) {
        return fIfs(A, "avg");
      }, "raw"],
      IFERROR: [2, 2, function(A, ev, T) {
        var x = ASWAS ? fOne(ev(A[0])) : fLone(ev(A[0]));
        return isR(x) ? T.pick([x, fHas(x, isE) ? ev(A[1]) : null], function(L) {
          return isE(L[0]) ? 1 : 0;
        }, A) : isE(x) ? ev(A[1]) : x;
      }, "lazy"],
      VLOOKUP: [3, 4, function(A) {
        var key = fOne(A[0]), rg = A[1], col = fInt(fOne(A[2])), near = A.length > 3 && A[3] !== null ? fBool(fOne(A[3])) : true;
        if (isE(key)) return key;
        if (isE(rg)) return rg;
        if (!isR(rg)) return fE("#VALUE!");
        if (isE(col)) return col;
        if (isE(near)) return near;
        if (col < 1 || col > rg.g[0].length) return fE("#REF!", ["col", col, rg.g[0].length]);
        var once = !near && rg.g.length >= WIDE && !(typeof key === "string" && /[*?]/.test(key)), at2 = once ? fPlace(rg, key) : -1;
        if (at2 < 0 && !(once && typeof key === "string" && !fGrain(key))) at2 = fSeek(rg.c1 || (rg.c1 = { g: rg.g.map(function(r) {
          return [r[0]];
        }), tx: rg.tx }), key, near ? -1 : 0);
        return at2 < 0 ? fE("#N/A") : rg.g[at2][col - 1];
      }, "raw"],
      XLOOKUP: [3, 6, function(A, ev, T) {
        var key = fLone(ev(A[0]));
        if (isR(key)) {
          var rest = [{ k: "is", v: T.cells(A[1], ev(A[1])) }, { k: "is", v: ev(A[2]) }].concat(A.slice(3));
          return fEach1([key], function(L) {
            return fTop(FNS.XLOOKUP[2]([{ k: "is", v: L[0] }].concat(rest), ev, T));
          });
        }
        var look = T.cells(A[1], ev(A[1])), ret = ev(A[2]), mode = A.length > 4 && A[4].k !== "nil" ? fInt(fOne(ev(A[4]))) : 0, way = A.length > 5 && A[5].k !== "nil" ? fInt(fOne(ev(A[5]))) : 1;
        if (isE(key)) return key;
        if (isE(look)) return look;
        if (isE(ret)) return ret;
        if (isE(mode)) return mode;
        if (isE(way)) return way;
        if ([-1, 0, 1, 2].indexOf(mode) < 0 || [-2, -1, 1, 2].indexOf(way) < 0) return fE("#VALUE!");
        if (isR(look) && look.g.length > 1 && look.g[0].length > 1 || !isR(ret) && isR(look) && look.g.length * look.g[0].length !== 1) return fE("#VALUE!");
        var at2 = fSeek(way < 0 ? fBack(look) : look, key, mode === 2 ? 0 : mode, mode === 0);
        if (at2 >= 0 && way < 0 && isR(look)) at2 = Math.max(look.g.length, look.g[0].length) - 1 - at2;
        if (at2 < 0) return A.length > 3 && A[3].k !== "nil" ? ev(A[3]) : fE("#N/A", mode !== 2 && typeof key === "string" && /[*?]/.test(key) ? ["wild"] : void 0);
        if (!isR(ret)) return ret;
        var down = !isR(look) || look.g[0].length === 1;
        if (down ? at2 >= fHigh1(ret) : at2 >= fWide1(ret)) return fE("#VALUE!");
        if (ASWAS) return down ? ret.g[at2][0] : ret.g[0][at2];
        return fLone(down ? fPartOf(ret, at2, at2, 0, fWide1(ret) - 1) : fPartOf(ret, 0, look.g.length === 1 && look.g[0].length > 1 ? fHigh1(ret) - 1 : 0, at2, at2));
      }, "lazy", "_xlfn.XLOOKUP"],
      INDEX: [2, 3, function(A) {
        var rg = isR(A[0]) ? A[0] : { g: [[A[0]]] }, r = fInt(fOne(A[1])), c = A.length > 2 && A[2] !== null ? fInt(fOne(A[2])) : null;
        if (isE(r)) return r;
        if (isE(c)) return c;
        if (!isE(A[0]) && (r === 0 && !fNum(fOne(A[1])) && (c === null || c >= 0) || c === 0 && r > 0 && !fNum(fOne(A[2])))) {
          if (ASWAS) return fE("#VALUE!", ["before"]);
          if (r > fHigh1(rg)) return fE("#REF!", ["row", r, fHigh1(rg)]);
          if (c > fWide1(rg)) return fE("#REF!", ["col", c, fWide1(rg)]);
          return fLone(fPartOf(rg, r ? r - 1 : 0, r ? r - 1 : fHigh1(rg) - 1, c ? c - 1 : 0, c ? c - 1 : fWide1(rg) - 1));
        }
        if (c === null) {
          if (rg.g.length === 1 && rg.g[0].length > 1) {
            c = r;
            r = 1;
          } else c = 1;
        }
        if (r < 1 || c < 1) return fE("#VALUE!");
        if (isE(A[0]) && (r > 1 || c > 1)) return fE("#REF!");
        if (r > rg.g.length) return fE("#REF!", ["row", r, rg.g.length]);
        if (c > rg.g[0].length) return fE("#REF!", ["col", c, rg.g[0].length]);
        return rg.g[r - 1][c - 1];
      }, "raw"],
      MATCH: [2, 3, function(A) {
        var key = fOne(A[0]), flat2 = !isR(A[1]) || A[1].g.length === 1 || A[1].g[0].length === 1, how = A.length > 2 && A[2] !== null ? fInt(fOne(A[2])) : 1;
        if (isE(key)) return key;
        if (isE(A[1])) return A[1];
        if (!flat2) return fE("#N/A");
        if (isE(how)) return how;
        var at2 = fSeek(A[1], key, how > 0 ? -1 : how < 0 ? 1 : 0);
        return at2 < 0 ? fE("#N/A") : at2 + 1;
      }, "raw"],
      TEXT: [2, 2, function(A, ev) {
        return fText(A[0], fStr(A[1]), ev && ev.tg);
      }],
      // `tg`: the names of the workbook's language
      CONCAT: [1, 99, function(A) {
        var s = "", err = null;
        A.forEach(function(v) {
          fEach(v, function(x) {
            if (isE(x)) err = err || x;
            else s += fStr(x);
          });
        });
        return err || s;
      }, null, "_xlfn.CONCAT"],
      LEFT: [1, 2, function(A) {
        var n2 = A.length > 1 ? fInt(A[1]) : 1;
        return isE(n2) ? n2 : n2 < 0 ? fE("#VALUE!") : fStr(A[0]).slice(0, n2);
      }],
      RIGHT: [1, 2, function(A) {
        var n2 = A.length > 1 ? fInt(A[1]) : 1, s = fStr(A[0]);
        return isE(n2) ? n2 : n2 < 0 ? fE("#VALUE!") : n2 ? s.slice(-n2) : "";
      }],
      MID: [3, 3, function(A) {
        var a = fInt(A[1]), n2 = fInt(A[2]);
        return isE(a) ? a : isE(n2) ? n2 : a < 1 || n2 < 0 ? fE("#VALUE!") : fStr(A[0]).substr(a - 1, n2);
      }],
      LEN: [1, 1, function(A) {
        return fStr(A[0]).length;
      }],
      TODAY: [0, 0, function() {
        return fToday();
      }],
      DATE: [3, 3, function(A) {
        var y = fInt(A[0]), m = fInt(A[1]), d = fInt(A[2]);
        if (isE(y)) return y;
        if (isE(m)) return m;
        if (isE(d)) return d;
        if (y >= 0 && y < 1900) y += 1900;
        if (!(y >= 0 && y <= 9999) || Math.abs(m) > 12e4 || Math.abs(d) > 4e6) return fE("#NUM!");
        var v = Math.round((Date.UTC(y, m - 1, d) - DAY0) / 864e5);
        return v >= 0 && v <= 2958465 ? v : fE("#NUM!");
      }]
    };
    var N15C = Object.keys(FNS);
    function fYmd(v) {
      var d = new Date(DAY0 + Math.floor(v + 1e-9) * 864e5);
      return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
    }
    function fDay(y, m, d) {
      var v = Math.round((Date.UTC(y, m, d) - DAY0) / 864e5);
      return v >= 0 && v <= 2958465 ? v : fE("#NUM!");
    }
    function fDate1(A, fn) {
      var x = fNum(A[0]);
      return isE(x) ? x : x < 0 || x >= 2958466 ? fE("#NUM!") : fn(fYmd(x), x);
    }
    function fMonths(A, end) {
      var x = fNum(A[0]), k = fInt(A[1]);
      if (isE(x)) return x;
      if (isE(k)) return k;
      if (x < 0) return fE("#NUM!");
      var p = fYmd(x), last = new Date(Date.UTC(p[0], p[1] + k + 1, 0)).getUTCDate();
      return fDay(p[0], p[1] + k, end ? last : Math.min(p[2], last));
    }
    function fUpDown(A, up) {
      var x = fNum(A[0]), d = A.length > 1 ? fNum(A[1]) : 0;
      if (isE(x)) return x;
      if (isE(d)) return d;
      var k = Math.pow(10, Math.max(-15, Math.min(15, Math.trunc(d)))), a = Math.abs(x) * k, r = (up ? Math.ceil(a - 1e-9) : Math.floor(a + 1e-9)) / k;
      return x < 0 ? -r : r;
    }
    function fIs(test) {
      return [1, 1, function(A) {
        return test(fOne(A[0]));
      }, "is"];
    }
    var MORE = {
      ROUNDUP: [1, 2, function(A) {
        return fUpDown(A, true);
      }, "one"],
      ROUNDDOWN: [1, 2, function(A) {
        return fUpDown(A, false);
      }, "one"],
      INT: [1, 1, function(A) {
        var x = fNum(A[0]);
        return isE(x) ? x : Math.floor(x + 1e-9);
      }, "one"],
      MOD: [2, 2, function(A) {
        var a = fNum(A[0]), b = fNum(A[1]);
        return isE(a) ? a : isE(b) ? b : b === 0 ? fE("#DIV/0!") : a - b * Math.floor(a / b);
      }, "one"],
      POWER: [2, 2, function(A) {
        var a = fNum(A[0]), b = fNum(A[1]);
        if (isE(a)) return a;
        if (isE(b)) return b;
        var p = Math.pow(a, b);
        return isFinite(p) ? p : fE("#NUM!");
      }, "one"],
      SQRT: [1, 1, function(A) {
        var x = fNum(A[0]);
        return isE(x) ? x : x < 0 ? fE("#NUM!") : Math.sqrt(x);
      }, "one"],
      MEDIAN: [1, 99, function(A) {
        var x = fNums(A, true);
        if (isE(x)) return x;
        if (!x.length) return fE("#NUM!");
        x.sort(function(a, b) {
          return a - b;
        });
        var h = x.length >> 1;
        return x.length % 2 ? x[h] : fMid((x[h - 1] + x[h]) / 2, A);
      }],
      PRODUCT: [1, 99, function(A) {
        var x = fNums(A);
        return isE(x) ? x : x.reduce(function(a, b) {
          return a * b;
        }, 1);
      }],
      COUNTBLANK: [1, 99, function(A) {
        var n2 = 0;
        A.forEach(function(v) {
          if (v && v.core) n2 += v.high * v.wide - v.core.reduce(function(k, r) {
            return k + r.length;
          }, 0);
          fEach(v, function(x) {
            if (x === null || x === "") n2++;
          });
        });
        return n2;
      }, "raw"],
      NOT: [1, 1, function(A) {
        var b = fBool(A[0]);
        return isE(b) ? b : !b;
      }, "one"],
      IFS: [2, 98, function(A, ev, T) {
        for (var i = 0; i + 1 < A.length; i += 2) {
          var c = fLone(ev(A[i]));
          if (isR(c)) return T.pick(A.slice(i, A.length - (A.length - i) % 2).map(function(x, k) {
            return k ? ev(x) : c;
          }), function(L) {
            for (var k = 0; k < L.length; k += 2) {
              var t = fBool(L[k]);
              if (isE(t)) return t;
              if (t) return k + 1;
            }
            return fE("#N/A");
          }, A.slice(i));
          c = fBool(c);
          if (isE(c)) return c;
          if (c) return ev(A[i + 1]);
        }
        return fE("#N/A");
      }, "lazy", "_xlfn.IFS"],
      ISBLANK: fIs(function(v) {
        return v === null;
      }),
      ISNUMBER: fIs(function(v) {
        return typeof v === "number";
      }),
      ISTEXT: fIs(function(v) {
        return typeof v === "string";
      }),
      TRIM: [1, 1, function(A) {
        return fStr(A[0]).replace(/ +/g, " ").trim();
      }, "one"],
      UPPER: [1, 1, function(A) {
        return fStr(A[0]).toUpperCase();
      }, "one"],
      LOWER: [1, 1, function(A) {
        return fStr(A[0]).toLowerCase();
      }, "one"],
      PROPER: [1, 1, function(A) {
        return fStr(A[0]).toLowerCase().replace(/(^|[^a-z\u00df-\u00ff])([a-z\u00df-\u00ff])/g, function(m, a, b) {
          return a + b.toUpperCase();
        });
      }, "one"],
      SUBSTITUTE: [3, 4, function(A) {
        var s = fStr(A[0]), a = fStr(A[1]), n2 = A.length > 3 ? fInt(A[3]) : 0, i, at2 = -1;
        if (isE(n2)) return n2;
        if (A.length > 3) {
          if (n2 < 1) return fE("#VALUE!");
          if (!a) return s;
          for (i = 0; i < n2; i++) {
            at2 = s.indexOf(a, i ? at2 + a.length : 0);
            if (at2 < 0) return s;
          }
          return (s.slice(0, at2) + fStr(A[2]) + s.slice(at2 + a.length)).slice(0, LIMITS.long);
        }
        return a ? s.split(a).join(fStr(A[2])).slice(0, LIMITS.long) : s;
      }, "one"],
      FIND: [2, 3, function(A) {
        var k = A.length > 2 ? fInt(A[2]) : 1;
        if (isE(k)) return k;
        if (k < 1) return fE("#VALUE!");
        var at2 = fStr(A[1]).indexOf(fStr(A[0]), k - 1);
        return at2 < 0 ? fE("#VALUE!") : at2 + 1;
      }, "one"],
      VALUE: [1, 1, function(A) {
        return fNum(A[0]);
      }, "one"],
      TEXTJOIN: [3, 99, function(A) {
        var sep = fStr(fOne(A[0])), skip = fBool(fOne(A[1])), out = [], err = null;
        if (isE(sep)) return sep;
        if (isE(skip)) return skip;
        A.slice(2).forEach(function(v) {
          fEach(v && v.core && !skip ? { g: v.g } : v, function(x) {
            if (isE(x)) {
              err = err || x;
              return;
            }
            var t = fStr(x);
            if (t || !skip) out.push(t);
          });
        });
        return err || out.join(sep).slice(0, LIMITS.long);
      }, null, "_xlfn.TEXTJOIN"],
      YEAR: [1, 1, function(A) {
        return fDate1(A, function(p) {
          return p[0];
        });
      }, "one"],
      MONTH: [1, 1, function(A) {
        return fDate1(A, function(p) {
          return p[1] + 1;
        });
      }, "one"],
      DAY: [1, 1, function(A) {
        return fDate1(A, function(p) {
          return p[2];
        });
      }, "one"],
      WEEKDAY: [1, 2, function(A) {
        var how = A.length > 1 ? fInt(A[1]) : 1;
        if (isE(how)) return how;
        if ([1, 2, 3, 11, 12, 13, 14, 15, 16, 17].indexOf(how) < 0) return fE("#NUM!");
        return fDate1(A, function(p, x) {
          var w = new Date(DAY0 + Math.floor(x + 1e-9) * 864e5).getUTCDay();
          return how === 1 ? w + 1 : how === 3 ? (w + 6) % 7 : (w + 7 - (how > 10 ? (how - 10) % 7 : 1)) % 7 + 1;
        });
      }, "one"],
      DAYS: [2, 2, function(A) {
        var b = fInt(A[0]), a = fInt(A[1]);
        return isE(b) ? b : isE(a) ? a : b - a;
      }, "one", "_xlfn.DAYS"],
      DATEDIF: [3, 3, function(A) {
        var a = fInt(A[0]), b = fInt(A[1]), u = fStr(A[2]).toUpperCase();
        if (isE(a)) return a;
        if (isE(b)) return b;
        if (a < 0 || b < a) return fE("#NUM!");
        if (u === "D") return b - a;
        if (["M", "Y", "YM", "YD"].indexOf(u) < 0) return fE("#NUM!");
        var p = fYmd(a), q = fYmd(b), m = (q[0] - p[0]) * 12 + q[1] - p[1] - (q[2] < p[2] ? 1 : 0);
        if (u === "YD") return b - fDay(q[0] - (q[1] < p[1] || q[1] === p[1] && q[2] < p[2] ? 1 : 0), p[1], p[2]);
        return u === "M" ? m : u === "YM" ? m % 12 : Math.floor(m / 12);
      }, "one"],
      EDATE: [2, 2, function(A) {
        return fMonths(A, false);
      }, "one"],
      EOMONTH: [2, 2, function(A) {
        return fMonths(A, true);
      }, "one"],
      SUMIFS: [3, 99, fIfsOf("sum"), "raw"],
      COUNTIFS: [2, 98, fIfsOf("count"), "raw"],
      AVERAGEIFS: [3, 99, fIfsOf("avg"), "raw"],
      RANK: [2, 3, function(A) {
        var x = fOne(A[0]), up = A.length > 2 && A[2] !== null ? fNum(fOne(A[2])) : 0;
        if (isE(x)) return x;
        x = x === null ? fE("#N/A") : fNum(x);
        return isE(x) ? x : isE(A[1]) ? A[1] : isE(up) ? up : fRank(x, isR(A[1]) ? A[1] : { g: [[A[1]]] }, up !== 0);
      }, "raw"]
    };
    Object.keys(MORE).forEach(function(k) {
      FNS[k] = MORE[k];
    });
    function fTidy(v) {
      return isFinite(v) ? +v.toPrecision(15) : fE("#NUM!");
    }
    function fFigs(A, fn) {
      var x = A.map(fNum), i;
      for (i = 0; i < x.length; i++) if (isE(x[i])) return x[i];
      return fn(x[0] || 0, x[1] || 0, x[2] || 0, x[3] || 0, x[4] || 0, x);
    }
    function f1(fn) {
      return [1, 1, function(A) {
        return fFigs(A, fn);
      }, "one"];
    }
    function f2(least, most, fn) {
      return [least, most, function(A) {
        return fFigs(A, fn);
      }, "one"];
    }
    function fKth(way) {
      return [2, 2, function(A) {
        var L = fOrder(A[0]), k = fInt(fOne(A[1])), n2 = L.rk.length;
        return L.re || (isE(k) ? k : k < 1 || k > n2 ? fE("#NUM!") : L.rk[way > 0 ? n2 - k : k - 1]);
      }, "raw"];
    }
    function fPart(v, k) {
      var L = fOrder(v), n2 = L.rk.length, p, lo;
      if (L.re) return L.re;
      if (isE(k)) return k;
      if (!n2 || k < 0 || k > 1) return fE("#NUM!");
      p = k * (n2 - 1);
      lo = Math.floor(p + 1e-12);
      return lo + 1 < n2 ? L.rk[lo] + Math.max(0, p - lo) * (L.rk[lo + 1] - L.rk[lo]) : L.rk[n2 - 1];
    }
    function fSpread(whole, root) {
      return [1, 99, function(A) {
        var x = fNums(A), n2 = x.length, mid, v;
        if (isE(x)) return x;
        if (n2 < (whole ? 1 : 2)) return fE("#DIV/0!");
        mid = x.reduce(function(a, b) {
          return a + b;
        }, 0) / n2;
        v = x.reduce(function(a, b) {
          return a + (b - mid) * (b - mid);
        }, 0) / (whole ? n2 : n2 - 1);
        return root ? Math.sqrt(v) : v;
      }];
    }
    function fStep(x, s, up) {
      if (!x) return 0;
      if (!s) return up ? 0 : fE("#DIV/0!");
      if (x > 0 && s < 0) return fE("#NUM!");
      var k = x / s, n2 = Math.round(k);
      if (Math.abs(k - n2) > 1e-10 * Math.max(1, Math.abs(k))) n2 = up ? Math.ceil(k) : Math.floor(k);
      return fTidy(n2 * s);
    }
    function fEven(odd) {
      return f1(function(x) {
        var a = Math.abs(x), n2 = 2 * Math.ceil((a - odd) / 2) + odd;
        return x < 0 ? -n2 : n2;
      });
    }
    function fParity(odd) {
      return [1, 1, function(A) {
        var x = isB(A[0]) ? fE("#VALUE!") : fNum(A[0]);
        return isE(x) ? x : Math.abs(Math.trunc(x)) % 2 === odd;
      }, "one"];
    }
    var HIGH = "";
    function fHigh() {
      if (!HIGH) {
        var b = new Uint8Array(128), i;
        for (i = 0; i < 128; i++) b[i] = 128 + i;
        HIGH = new TextDecoder("windows-1252").decode(b);
      }
      return HIGH;
    }
    function fCut(A, after) {
      var s = fStr(A[0]), d = fStr(A[1]), k = A.length > 2 && A[2] !== null ? fInt(A[2]) : 1, low = A.length > 3 ? fNum(A[3]) : 0, end = A.length > 4 ? fNum(A[4]) : 0, S, D, P = [], i = 0, p;
      if (isE(k)) return k;
      if (isE(low)) return low;
      if (isE(end)) return end;
      if (!k || Math.abs(k) > s.length) return fE("#VALUE!");
      if (!d) return after === k > 0 ? s : "";
      S = low ? s.toLowerCase() : s;
      D = low ? d.toLowerCase() : d;
      while ((i = S.indexOf(D, i)) >= 0) {
        P.push([i, i + d.length]);
        i += d.length;
      }
      if (end) {
        if (k > 0) P.push([s.length, s.length]);
        else P.unshift([0, 0]);
      }
      p = P[k > 0 ? k - 1 : P.length + k];
      return p ? after ? s.slice(p[1]) : s.slice(0, p[0]) : A.length > 5 && A[5] !== null ? A[5] : fE("#N/A");
    }
    function fPlain(A) {
      var s = fStr(A[0]).replace(/\s/g, ""), d = A.length > 1 && fStr(A[1]).charAt(0) || ".", g = A.length > 2 && fStr(A[2]).charAt(0) || ",", m = /^(.*?)(%*)$/.exec(s), P = m[1].split(d);
      if (!s) return 0;
      s = P[0].split(g).join("") + (P.length > 1 ? "." + P[1] : "");
      return P.length > 2 || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? fE("#VALUE!") : fTidy(+s / Math.pow(100, m[2].length));
    }
    function fMoment(at2) {
      return f1(function(x) {
        return x < 0 ? fE("#NUM!") : at2(Math.round((x - Math.floor(x)) * 86400) % 86400);
      });
    }
    function fYear1(y) {
      return Math.round((Date.UTC(y, 0, 1) - DAY0) / 864e5);
    }
    function fWeek(x, how) {
      var first = how === 1 || how === 17 ? 1 : how === 2 ? 2 : how >= 11 && how <= 16 ? how - 9 : 0, y;
      x = Math.floor(x);
      if (x < 0 || !first && how !== 21) return fE("#NUM!");
      if (how === 21) {
        x += 3 - (x + 5) % 7;
        y = fYear1(fYmd(x)[0]);
        return Math.floor((x - y) / 7) + 1;
      }
      y = fYear1(fYmd(x)[0]);
      return Math.floor((x - y + (y + 7 - first) % 7) / 7) + 1;
    }
    function fWorks(x) {
      x -= 2;
      return Math.floor(x / 7) * 5 + Math.min(5, (x % 7 + 7) % 7 + 1);
    }
    function fDaysOff(v) {
      if (v === void 0 || v === null) return [];
      var rg = isR(v) ? v : { g: [[v]] }, l;
      if (rg.off) return rg.off;
      if (!rg.ow) {
        rg.ow = { l: [], e: null };
        LOOKED += rg.g.length;
      }
      fWalk(rg.ow, rg.g.length, function(i) {
        rg.g[i].forEach(function(x) {
          if (x === null || x === "") return;
          x = fNum(x);
          if (isE(x)) {
            rg.ow.e = rg.ow.e || x;
            return;
          }
          x = Math.floor(x);
          if (x % 7 > 1) rg.ow.l.push(x);
        });
      });
      l = rg.ow.l;
      return rg.off = rg.ow.e || l.sort(function(a, b) {
        return a - b;
      }).filter(function(x, i) {
        return !i || x !== l[i - 1];
      });
    }
    function fUnder(L, x) {
      var lo = 0, hi = L.length, mid;
      while (lo < hi) {
        mid = lo + hi >> 1;
        if (L[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    }
    function fDays2(A, fn) {
      var a = fInt(fOne(A[0])), b = fInt(fOne(A[1])), H = fDaysOff(A[2]);
      return isE(a) ? a : isE(b) ? b : isE(H) ? H : fn(a, b, H);
    }
    function fOn(x, n2) {
      var w = (x + 5) % 7;
      if (!n2) return x;
      if (n2 > 0) {
        if (w > 4) {
          x -= w - 4;
          w = 4;
        }
        return x + n2 + 2 * Math.floor((w + n2) / 5);
      }
      if (w > 4) {
        x += 7 - w;
        w = 0;
      }
      return x + n2 - 2 * Math.floor((4 - w - n2) / 5);
    }
    function fGrow(r, n2) {
      return r ? Math.expm1(n2 * Math.log1p(r)) / r : n2;
    }
    function fLeft(r, n2, pmt, pv, fv, t) {
      return pv * Math.pow(1 + r, n2) + pmt * (1 + r * (t ? 1 : 0)) * fGrow(r, n2) + fv;
    }
    function fSolve(f, r) {
      if (r <= -1) return fE("#NUM!");
      for (var i = 0; i < 100; i++) {
        var y = f(r), h = 1e-6 * Math.max(1, Math.abs(r)), to = r - y * 2 * h / (f(r + h) - f(r - h));
        if (y === 0) return r;
        if (!isFinite(to)) return fE("#NUM!");
        if (to <= -1) {
          r = (r - 1) / 2;
          continue;
        }
        if (Math.abs(to - r) < 1e-12 * Math.max(1, Math.abs(to))) return to;
        r = to;
      }
      return fE("#NUM!");
    }
    function fLine(rg) {
      return rg.g.length === 1 || rg.g[0].length === 1;
    }
    function fNear(rg, key) {
      var q = fAsDay(rg, key);
      rg = q[0];
      key = q[1];
      var k = typeof key, L, lo = 0, hi, mid;
      if (!rg.nr) {
        if (!rg.nw) {
          rg.nw = { v: fVec(rg), t: {} };
          LOOKED += rg.g.length;
        }
        fWalk(rg.nw, rg.nw.v.length, function(i) {
          var v = rg.nw.v[i];
          if (v !== null && !isE(v)) {
            var t = rg.nw.t;
            if (isT(v)) {
              (t.tick || (t.tick = [])).push([v.w, i]);
              v = v.on;
            }
            (t[typeof v] || (t[typeof v] = [])).push([v, i]);
          }
        });
        rg.nr = rg.nw.t;
        if (rg.nr.tick) rg.nr.tick = rg.nr.tick.concat(rg.nr.string || []);
        Object.keys(rg.nr).forEach(function(t) {
          rg.nr[t].sort(function(a, b) {
            return fCmp(a[0], b[0]) || a[1] - b[1];
          });
        });
      }
      if (isT(key)) {
        key = rg.nr["boolean"] ? key.on : key.w;
        k = typeof key;
      }
      L = k === "string" && isTF(key) && rg.nr.tick || rg.nr[k] || [];
      hi = L.length;
      if (hi && fCmp(L[hi - 1][0], key) <= 0) return L.z === void 0 ? L.z = L.reduce(function(z, x) {
        return Math.max(z, x[1]);
      }, -1) : L.z;
      while (lo < hi) {
        mid = lo + hi >> 1;
        if (fCmp(L[mid][0], key) <= 0) lo = mid + 1;
        else hi = mid;
      }
      return lo ? L[lo - 1][1] : -1;
    }
    function fSpan(k) {
      return [1, 1, function(A, ev, T) {
        var B = T.box(A[0]), v;
        if (B) return B[k + 1] - B[k] + 1;
        v = T.many(A[0]);
        return isE(v) ? v : !isR(v) ? 1 : k ? v.g[0].length : v.g.length;
      }, "lazy"];
    }
    function fHere(k) {
      return [0, 1, function(A, ev, T) {
        if (!A.length) return T.at()[k ? 1 : 0] + 1;
        var v = T.lines(A[0], k);
        return ASWAS ? fTop(v) : v;
      }, "lazy"];
    }
    var XL = "_xlfn.", MOST = {
      MAXIFS: [3, 99, fIfsOf("max"), "raw", XL + "MAXIFS"],
      MINIFS: [3, 99, fIfsOf("min"), "raw", XL + "MINIFS"],
      SUMPRODUCT: [1, 99, function(A, ev, T) {
        return T.prod(A);
      }, "lazy"],
      SUBTOTAL: [2, 99, function(A, ev, T) {
        return T.sub(A);
      }, "lazy"],
      LARGE: fKth(1),
      SMALL: fKth(-1),
      PERCENTILE: [2, 2, function(A) {
        return fPart(A[0], fNum(fOne(A[1])));
      }, "raw"],
      QUARTILE: [2, 2, function(A) {
        var q = fInt(fOne(A[1]));
        return fPart(A[0], isE(q) ? q : q / 4);
      }, "raw"],
      MODE: [1, 99, function(A) {
        var x = fNums(A, true), M = /* @__PURE__ */ new Map(), best = null, n2 = 1;
        if (isE(x)) return x;
        x.forEach(function(v) {
          M.set(v, (M.get(v) || 0) + 1);
        });
        M.forEach(function(c, v) {
          if (c > n2) {
            n2 = c;
            best = v;
          }
        });
        return best === null ? fE("#N/A") : best;
      }],
      "STDEV": fSpread(false, true),
      "STDEV.S": fSpread(false, true).concat(null, XL + "STDEV.S"),
      "STDEVP": fSpread(true, true),
      "STDEV.P": fSpread(true, true).concat(null, XL + "STDEV.P"),
      "VAR": fSpread(false),
      "VAR.S": fSpread(false).concat(null, XL + "VAR.S"),
      "VARP": fSpread(true),
      "VAR.P": fSpread(true).concat(null, XL + "VAR.P"),
      GEOMEAN: [1, 99, function(A) {
        var x = fNums(A);
        return isE(x) ? x : !x.length || x.some(function(v) {
          return v <= 0;
        }) ? fE("#NUM!") : fTidy(Math.exp(x.reduce(function(a, b) {
          return a + Math.log(b);
        }, 0) / x.length));
      }],
      IFNA: [2, 2, function(A, ev, T) {
        var no = function(v) {
          return isE(v) && v.e === "#N/A";
        }, x = fLone(ev(A[0]));
        return isR(x) ? T.pick([x, fHas(x, no) ? ev(A[1]) : null], function(L) {
          return no(L[0]) ? 1 : 0;
        }, A) : no(x) ? ev(A[1]) : x;
      }, "lazy", XL + "IFNA"],
      SWITCH: [3, 99, function(A, ev, T) {
        var x = fLone(ev(A[0])), i, v, all = function() {
          return T.pick([x].concat(A.slice(1).map(ev)), function(L) {
            if (isE(L[0])) return L[0];
            for (var k = 1; k + 1 < L.length; k += 2) {
              if (isE(L[k])) return L[k];
              if (fSameAt(A, k, L[0], L[k], T)) return k + 1;
            }
            return k < L.length ? k : fE("#N/A");
          }, A);
        };
        if (isE(x)) return x;
        if (isR(x)) return all();
        for (i = 1; i + 1 < A.length; i += 2) {
          v = fLone(ev(A[i]));
          if (isR(v)) return ASWAS ? fE("#VALUE!", ["before"]) : all();
          if (isE(v)) return v;
          if (fSameAt(A, i, x, v, T)) return ev(A[i + 1]);
        }
        return i < A.length ? ev(A[i]) : fE("#N/A");
      }, "lazy", XL + "SWITCH"],
      CHOOSE: [2, 99, function(A, ev, T) {
        var k = fLone(ev(A[0]));
        if (isR(k)) return T.pick([k].concat(A.slice(1).map(ev)), function(L) {
          var i = fInt(L[0]);
          return isE(i) ? i : i < 1 || i >= L.length ? fE("#VALUE!") : i;
        }, A);
        k = fInt(k);
        return isE(k) ? k : k < 1 || k >= A.length ? fE("#VALUE!") : ev(A[k]);
      }, "lazy"],
      XOR: [1, 99, function(A) {
        var x = fTests(A);
        return isE(x) ? x : x.filter(Boolean).length % 2 === 1;
      }, null, XL + "XOR"],
      ISERROR: fIs(isE),
      ISNA: fIs(function(v) {
        return isE(v) && v.e === "#N/A";
      }),
      ISEVEN: fParity(0),
      ISODD: fParity(1),
      NA: [0, 0, function() {
        return fE("#N/A");
      }],
      HLOOKUP: [3, 4, function(A) {
        var key = fOne(A[0]), rg = A[1], row = fInt(fOne(A[2])), near = A.length > 3 && A[3] !== null ? fBool(fOne(A[3])) : true, at2;
        if (isE(key)) return key;
        if (isE(rg)) return rg;
        if (!isR(rg)) return fE("#VALUE!");
        if (isE(row)) return row;
        if (isE(near)) return near;
        if (row < 1) return fE("#VALUE!");
        if (row > rg.g.length) return fE("#REF!", ["row", row, rg.g.length]);
        at2 = fSeek(rg.l1 || (rg.l1 = { g: [rg.g[0]], tx: rg.tx }), key, near ? -1 : 0);
        return at2 < 0 ? fE("#N/A") : rg.g[row - 1][at2];
      }, "raw"],
      LOOKUP: [2, 3, function(A, ev, T) {
        var key = fLone(ev(A[0]));
        if (isR(key)) {
          var rest = A.slice(1).map(function(x) {
            return { k: "is", v: T.many(x) };
          });
          return fEach1([key], function(L) {
            return FNS.LOOKUP[2]([{ k: "is", v: L[0] }].concat(rest), ev, T);
          });
        }
        var rg = T.cells(A[1], T.many(A[1])), to = A.length > 2 ? T.many(A[2]) : null, g, wide, at2;
        if (isE(key)) return key;
        if (isE(rg)) return rg;
        if (isE(to)) return to;
        if (!isR(rg)) rg = { g: [[rg]] };
        g = rg.g;
        if (!fLine(rg)) {
          if (to) return fE("#N/A");
          wide = g[0].length > g.length;
          at2 = fNear(wide ? { g: [g[0]] } : rg.c1 || (rg.c1 = { g: g.map(function(r) {
            return [r[0]];
          }) }), key === null ? 0 : key);
          return at2 < 0 ? fE("#N/A") : wide ? g[g.length - 1][at2] : g[at2][g[0].length - 1];
        }
        at2 = fNear(rg, key === null ? 0 : key);
        if (at2 < 0) return fE("#N/A");
        to = to === null ? rg : isR(to) ? to : { g: [[to]] };
        if (!fLine(to)) return fE("#N/A");
        at2 = to.g.length === 1 ? to.g[0][at2] : (to.g[at2] || [])[0];
        return at2 === void 0 ? fE("#N/A") : at2;
      }, "lazy"],
      ROW: fHere(0),
      COLUMN: fHere(2),
      ROWS: fSpan(0),
      COLUMNS: fSpan(2),
      CEILING: f2(2, 2, function(x, s) {
        return fStep(x, s, true);
      }),
      FLOOR: f2(2, 2, function(x, s) {
        return fStep(x, s, false);
      }),
      MROUND: f2(2, 2, function(x, s) {
        return !x || !s ? 0 : x * s < 0 ? fE("#NUM!") : fTidy(Math.floor(x / s + 0.5 + 1e-10) * s);
      }),
      TRUNC: [1, 2, function(A) {
        return fUpDown(A, false);
      }, "one"],
      SIGN: f1(function(x) {
        return x > 0 ? 1 : x < 0 ? -1 : 0;
      }),
      EVEN: fEven(0),
      ODD: fEven(1),
      EXP: f1(Math.exp),
      LN: f1(function(x) {
        return x > 0 ? Math.log(x) : fE("#NUM!");
      }),
      LOG10: f1(function(x) {
        return x > 0 ? fTidy(Math.log10(x)) : fE("#NUM!");
      }),
      LOG: f2(1, 2, function(x, b, c, d, e, all) {
        if (all.length < 2) b = 10;
        return x <= 0 || b <= 0 ? fE("#NUM!") : b === 1 ? fE("#DIV/0!") : fTidy(Math.log(x) / Math.log(b));
      }),
      PI: [0, 0, function() {
        return Math.PI;
      }],
      SEARCH: [2, 3, function(A) {
        var k = A.length > 2 ? fInt(A[2]) : 1, s = fStr(A[1]), at2;
        if (isE(k)) return k;
        if (k < 1 || k > Math.max(1, s.length)) return fE("#VALUE!");
        at2 = fInside(fStr(A[0]), s, k - 1);
        return at2 < 0 ? fE("#VALUE!") : at2 + 1;
      }, "one"],
      REPLACE: [4, 4, function(A) {
        var s = fStr(A[0]), a = fInt(A[1]), n2 = fInt(A[2]);
        return isE(a) ? a : isE(n2) ? n2 : a < 1 || n2 < 0 ? fE("#VALUE!") : s.slice(0, a - 1) + fStr(A[3]) + s.slice(a - 1 + n2);
      }, "one"],
      EXACT: [2, 2, function(A) {
        return fStr(A[0]) === fStr(A[1]);
      }, "one"],
      REPT: [2, 2, function(A) {
        var s = fStr(A[0]), n2 = fInt(A[1]);
        return isE(n2) ? n2 : n2 < 0 || s.length * n2 > 32767 ? fE("#VALUE!") : s ? s.repeat(n2) : "";
      }, "one"],
      CHAR: [1, 1, function(A) {
        var n2 = fInt(A[0]);
        return isE(n2) ? n2 : n2 < 1 || n2 > 255 ? fE("#VALUE!") : n2 < 128 ? String.fromCharCode(n2) : fHigh().charAt(n2 - 128);
      }, "one"],
      CODE: [1, 1, function(A) {
        var c = fStr(A[0]).charAt(0), at2 = c ? fHigh().indexOf(c) : 0;
        return !c ? fE("#VALUE!") : c < "\x80" ? c.charCodeAt(0) : at2 < 0 ? 63 : 128 + at2;
      }, "one"],
      CLEAN: [1, 1, function(A) {
        return fStr(A[0]).replace(/[\u0000-\u001f]/g, "");
      }, "one"],
      TEXTBEFORE: [2, 6, function(A) {
        return fCut(A, false);
      }, "one", XL + "TEXTBEFORE"],
      TEXTAFTER: [2, 6, function(A) {
        return fCut(A, true);
      }, "one", XL + "TEXTAFTER"],
      NUMBERVALUE: [1, 3, fPlain, "one", XL + "NUMBERVALUE"],
      NOW: [0, 0, function() {
        return fNow();
      }],
      TIME: [3, 3, function(A) {
        var h = fInt(A[0]), m = fInt(A[1]), s = fInt(A[2]), t;
        if (isE(h)) return h;
        if (isE(m)) return m;
        if (isE(s)) return s;
        t = h * 3600 + m * 60 + s;
        return Math.max(h, m, s) > 32767 || t < 0 ? fE("#NUM!") : t % 86400 / 86400;
      }, "one"],
      HOUR: fMoment(function(s) {
        return Math.floor(s / 3600);
      }),
      MINUTE: fMoment(function(s) {
        return Math.floor(s / 60) % 60;
      }),
      SECOND: fMoment(function(s) {
        return s % 60;
      }),
      WEEKNUM: f2(1, 2, function(x, how, c, d, e, all) {
        return fWeek(x, all.length < 2 ? 1 : Math.trunc(how));
      }),
      ISOWEEKNUM: f1(function(x) {
        return fWeek(x, 21);
      }).concat(XL + "ISOWEEKNUM"),
      WORKDAY: [2, 3, function(A) {
        return fDays2(A, function(x, n2, H) {
          var to, i;
          if (x < 0) return fE("#NUM!");
          to = fOn(x, n2);
          if (n2 > 0) for (i = fUnder(H, x + 1); i < H.length && H[i] <= to; i++) to = fOn(to, 1);
          if (n2 < 0) for (i = fUnder(H, x) - 1; i >= 0 && H[i] >= to; i--) to = fOn(to, -1);
          return to < 0 || to > 2958465 ? fE("#NUM!") : to;
        });
      }, "raw"],
      NETWORKDAYS: [2, 3, function(A) {
        return fDays2(A, function(a, b, H) {
          if (a < 0 || b < 0) return fE("#NUM!");
          var lo = Math.min(a, b), hi = Math.max(a, b), n2 = fWorks(hi) - fWorks(lo - 1) - fUnder(H, hi + 1) + fUnder(H, lo);
          return a > b ? -n2 : n2;
        });
      }, "raw"],
      PMT: f2(3, 5, function(r, n2, pv, fv, t) {
        return !n2 || r <= -1 ? fE("#NUM!") : -(pv * Math.pow(1 + r, n2) + fv) / ((1 + r * (t ? 1 : 0)) * fGrow(r, n2));
      }),
      PV: f2(3, 5, function(r, n2, pmt, fv, t) {
        return r <= -1 ? fE("#NUM!") : -fLeft(r, n2, pmt, 0, fv, t) / Math.pow(1 + r, n2);
      }),
      FV: f2(3, 5, function(r, n2, pmt, pv, t) {
        return r <= -1 ? fE("#NUM!") : -fLeft(r, n2, pmt, pv, 0, t);
      }),
      NPER: f2(3, 5, function(r, pmt, pv, fv, t) {
        if (!r) return pmt ? -(pv + fv) / pmt : fE("#NUM!");
        var z = pmt * (1 + r * (t ? 1 : 0)), n2 = Math.log((z - fv * r) / (z + pv * r)) / Math.log(1 + r);
        return isFinite(n2) ? n2 : fE("#NUM!");
      }),
      RATE: f2(3, 6, function(n2, pmt, pv, fv, t, all) {
        return n2 <= 0 ? fE("#NUM!") : fSolve(function(r) {
          return fLeft(r, n2, pmt, pv, fv, t);
        }, all.length > 5 ? all[5] : 0.1);
      }),
      NPV: [2, 99, function(A) {
        var r = fNum(fOne(A[0])), x = fNums(A.slice(1));
        return isE(r) ? r : isE(x) ? x : r === -1 ? fE("#DIV/0!") : x.reduce(function(s, v, i) {
          return s + v / Math.pow(1 + r, i + 1);
        }, 0);
      }],
      IRR: [1, 2, function(A) {
        var x = fNums([A[0]]), g = A.length > 1 && A[1] !== null ? fNum(fOne(A[1])) : 0.1;
        return isE(x) ? x : isE(g) ? g : fEdge(x, 1) <= 0 || fEdge(x, -1) >= 0 ? fE("#NUM!") : fSolve(function(r) {
          return x.reduce(function(s, v, i) {
            return s + v / Math.pow(1 + r, i);
          }, 0);
        }, g);
      }]
    };
    Object.keys(MOST).forEach(function(k) {
      FNS[k] = MOST[k];
    });
    var FILLS = "LET LAMBDA MAP REDUCE SCAN BYROW BYCOL MAKEARRAY ISOMITTED GROUPBY PIVOTBY PERCENTOF FILTER SORT SORTBY UNIQUE SEQUENCE TRANSPOSE TAKE DROP CHOOSECOLS CHOOSEROWS VSTACK HSTACK TOCOL TOROW WRAPROWS WRAPCOLS EXPAND TEXTSPLIT RANDARRAY FREQUENCY MODE.MULT MMULT TREND GROWTH LINEST";
    var LATER = ("XMATCH OFFSET INDIRECT ADDRESS AREAS FORMULATEXT HYPERLINK AVERAGEA MAXA MINA STDEVA VARA MODE.SNGL RANK.EQ RANK.AVG PERCENTILE.INC PERCENTILE.EXC QUARTILE.INC QUARTILE.EXC PERCENTRANK PERCENTRANK.INC PERCENTRANK.EXC CORREL PEARSON RSQ SLOPE INTERCEPT STEYX FORECAST FORECAST.LINEAR COVARIANCE.P COVARIANCE.S COVAR TRIMMEAN HARMEAN AVEDEV DEVSQ SKEW KURT STANDARDIZE NORM.DIST NORM.INV NORM.S.DIST NORM.S.INV CONFIDENCE.NORM BINOM.DIST POISSON.DIST NORMDIST NORMINV NORMSDIST NORMSINV CONFIDENCE BINOMDIST POISSON DATEVALUE TIMEVALUE DAYS360 YEARFRAC NETWORKDAYS.INTL WORKDAY.INTL IPMT PPMT CUMIPMT CUMPRINC SLN SYD DB DDB VDB EFFECT NOMINAL XNPV XIRR MIRR RRI PDURATION FVSCHEDULE DOLLARDE DOLLARFR RAND RANDBETWEEN SUMSQ SUMXMY2 SUMX2MY2 SUMX2PY2 SERIESSUM QUOTIENT GCD LCM FACT COMBIN COMBINA PERMUT AGGREGATE CEILING.MATH FLOOR.MATH ROMAN ARABIC BASE DECIMAL CONVERT SIN COS TAN ASIN ACOS ATAN ATAN2 SINH COSH TANH RADIANS DEGREES SQRTPI CONCATENATE FIXED DOLLAR T N UNICHAR UNICODE VALUETOTEXT ARRAYTOTEXT REGEXTEST REGEXEXTRACT REGEXREPLACE ENCODEURL TRUE FALSE ISERR ISLOGICAL ISNONTEXT ISFORMULA ISREF TYPE ERROR.TYPE SHEET SHEETS CELL DSUM DCOUNT DCOUNTA DAVERAGE DMAX DMIN DGET " + FILLS).split(" "), BORN = 0, WAITED = false, REFS = { OFFSET: 1, INDIRECT: 1 };
    LATER.forEach(function(k) {
      FNS[k] = [0, 99, function() {
        WAITED = true;
        if (LOST) lostSaid();
        throw { away: "rules" };
      }, "lazy", null, null, "later"];
    });
    var RULESID = "shell-formulas", AGAIN = null, CAME = [], LOST = false, TELL = null, NORULES = "Some formulas could not be read, so nothing is worked out with them. Open the app again.";
    function fmReady(must) {
      var L = ask.late();
      if (BORN || !L || !L.again) return Promise.resolve();
      return L.of(RULESID).then(function() {
        return BORN ? null : AGAIN || (AGAIN = L.again(RULESID));
      }).then(function() {
        if (!BORN) {
          AGAIN = null;
          LOST = true;
          if (WAITED) lostSaid();
          if (must || WAITED) throw new Error(NORULES);
        }
      });
    }
    function lostSaid() {
      var fn = TELL;
      TELL = null;
      if (fn) Promise.resolve().then(function() {
        fn(NORULES);
      });
    }
    function fmMore(fn) {
      var L = fn(HAND());
      Object.keys(L).forEach(function(k) {
        FNS[k] = L[k];
      });
      BORN++;
      var l = CAME;
      CAME = [];
      if (l.length) Promise.resolve().then(function() {
        l.forEach(function(fn1) {
          fn1();
        });
      });
      return WAITED;
    }
    function fTests(A) {
      var out = [], err = null;
      A.forEach(function(v) {
        fEach(v, function(x, inR) {
          if (err) return;
          if (isE(x)) {
            err = x;
            return;
          }
          if (inR && typeof x !== "number" && !isB(x)) return;
          if (x === null) return;
          var b = fBool(x);
          if (isE(b)) err = b;
          else out.push(b);
        });
      });
      return err || (out.length ? out : fE("#VALUE!"));
    }
    function fAll(A, every) {
      var x = fTests(A);
      return isE(x) ? x : x.indexOf(!every) < 0 ? every : !every;
    }
    var EVERY = {}, TAKES = { IRR: [1], LARGE: [1], SMALL: [1], PERCENTILE: [1], QUARTILE: [1], SUMIF: [1, 0, 1], AVERAGEIF: [1, 0, 1], COUNTIF: [1], RANK: [0, 1], MATCH: [0, 1], VLOOKUP: [0, 1], HLOOKUP: [0, 1], XLOOKUP: [0, 1], LOOKUP: [0, 1] };
    "SUM AVERAGE MIN MAX COUNT MEDIAN PRODUCT MODE STDEV STDEV.S STDEVP STDEV.P VAR VAR.S VARP VAR.P GEOMEAN AND OR XOR CONCAT".split(" ").forEach(function(n2) {
      EVERY[n2] = 1;
    });
    function fTakes(n2, i) {
      var t = FNS[n2][5];
      if (t) return t === 1 || (typeof t === "function" ? t(i) : !!t[i]);
      return EVERY[n2] === 1 || (n2 === "NPV" ? i > 0 : n2 === "TEXTJOIN" ? i > 1 : n2 === "COUNTIFS" ? i % 2 === 0 : /^(SUM|AVERAGE|MAX|MIN)IFS$/.test(n2) ? !i || i % 2 === 1 : !!(TAKES[n2] || [])[i]);
    }
    function fmHas(q) {
      var R = q && Array.isArray(q.rows) ? q.rows : [];
      for (var i = 0; i < R.length; i++) for (var j = 0; j < R[i].length; j++) if (R[i][j] && typeof R[i][j].fm === "string" && !R[i][j].ff) return true;
      return false;
    }
    function fmColumns(q) {
      var out = {}, wide = q && q.rows && q.rows[0] ? q.rows[0].length - 1 : 0, walk = function(x) {
        if (!x || typeof x !== "object") return;
        if (x.k === "ref") out[x.c] = 1;
        if (x.k === "rng") for (var c = Math.min(x.a.c, x.b.c), z = Math.max(x.a.c, x.b.c); c <= (x.a.all ? Math.min(z, wide) : z); c++) out[c] = 1;
        if (x.k !== "rng") [x.a, x.b].concat(x.args || []).forEach(walk);
      };
      if (fmHas(q)) q.rows.forEach(function(r) {
        r.forEach(function(c) {
          if (typeof c.fm === "string" && !c.ff) walk(fmTree(c.fm));
        });
      });
      return out;
    }
    function fSign(o, c) {
      return o === "=" ? c === 0 : o === "<>" ? c !== 0 : o === "<" ? c < 0 : o === ">" ? c > 0 : o === "<=" ? c <= 0 : c >= 0;
    }
    function fOp(o, a, b) {
      if (isE(a)) return a;
      if (isE(b)) return b;
      if (o === "&") return fStr(a) + fStr(b);
      if (CMPS[o] === 1) {
        if (typeof a === "string" && typeof b === "string" && o !== "=" && o !== "<>") {
          var da = fDated(a), db = da && fDated(b);
          if (db) {
            a = da.v;
            b = db.v;
          }
        }
        return fSign(o, fCmp(a, b));
      }
      a = fNum(a);
      if (isE(a)) return a;
      b = fNum(b);
      if (isE(b)) return b;
      if (o === "+") return fPlus(a, b);
      if (o === "-") return fPlus(a, -b);
      if (o === "*") return a * b;
      if (o === "/") return b === 0 ? fE("#DIV/0!") : a / b;
      var p = Math.pow(a, b);
      return isFinite(p) ? p : fE("#NUM!");
    }
    var ASWAS = false;
    var CMPS = { "=": 1, "<>": 1, "<": 1, ">": 1, "<=": 1, ">=": 1 };
    var READ = /* @__PURE__ */ new Map();
    function fTyped(v) {
      if (typeof v !== "string" || v.length > 40 || !/\d/.test(v)) return null;
      var x = READ.get(v);
      if (x === void 0) {
        x = tnum(v) ? null : fDated(v);
        if (READ.size > 5e3) READ.clear();
        READ.set(v, x);
      }
      return x;
    }
    function isQ(t) {
      return /q/i.test(t);
    }
    function fWhen(v) {
      var x = fTyped(v);
      return x ? x.v : null;
    }
    function fGrain(v) {
      var x = fTyped(v);
      return !x || /q/i.test(v) ? "" : (x.day || x.time ? "n" : "m") + (f15(x.v) || 0);
    }
    function fSameAt(A, i, a, b, T) {
      return fOpAt({ o: "=", a: A[0], b: A[i] }, a, b, T.name(A[0], a), T.name(A[i], b)) === true;
    }
    function fOpAt(x, a, b, na, nb) {
      var o = x.o, s = typeof a === "string", t = typeof b === "string", d, as = function(y, v, n2) {
        return n2 || (y.k === "s" || y.k === "arr") && (LOOKS.test(v) || !fGrain(v) || fDayNo(v) === null) ? null : fWhen(v);
      };
      if (CMPS[o] !== 1 || !s && !t) return fOp(o, a, b);
      if (isE(a)) return a;
      if (isE(b)) return b;
      if (s && t && (na || nb)) return fOp(o, a, b);
      if (s && t) {
        if ((o === "=" || o === "<>") && a !== b && !(LOOKS.test(a) && LOOKS.test(b)) && (d = fGrain(a)) && fGrain(b) === d) return o === "=";
      } else if (typeof a === "number") {
        d = as(x.b, b, nb);
        if (d !== null) b = d;
      } else if (typeof b === "number") {
        d = as(x.a, a, na);
        if (d !== null) a = d;
      }
      return fOp(o, a, b);
    }
    function fEach1(L, fn) {
      if (ASWAS) for (var i = 0; i < L.length; i++) {
        if (isE(L[i])) return L[i];
        if (isR(L[i])) return fE("#VALUE!", ["before"]);
      }
      return fEachOf(L, fn);
    }
    function fEachOf(L, fn) {
      var n2 = 1, m = 1, g = [], i, j, row, at2 = function(v) {
        if (!isR(v)) return v;
        var r = v.g[v.g.length === 1 ? 0 : i], x = r && r[r.length === 1 ? 0 : j];
        return x === void 0 ? fE("#N/A") : x;
      };
      if (!L.some(isR)) return fn(L, 0, 0);
      L.forEach(function(v) {
        if (isR(v)) {
          n2 = Math.max(n2, fHigh1(v));
          m = Math.max(m, fWide1(v));
        }
      });
      if (n2 * m > MOST_CELLS) throw { over: 1 };
      LOOKED += n2 * m;
      for (i = 0; i < n2; i++) {
        row = [];
        for (j = 0; j < m; j++) row.push(fn(L.map(at2), i, j));
        g.push(row);
      }
      return { g: g };
    }
    var ONES = { ROUND: 1, ABS: 1, TEXT: 1, LEFT: 1, RIGHT: 1, MID: 1, LEN: 1, DATE: 1 };
    function fSingle(n2, F) {
      return F[3] === "one" || F[3] === "is" || ONES[n2] === 1;
    }
    var LIFTS = { INDEX: [0, 1, 1], WORKDAY: [1, 1], NETWORKDAYS: [1, 1], VALUETOTEXT: [1] };
    function fLifts(n2, i, F) {
      return fSingle(n2, F) || (LIFTS[n2] ? !!LIFTS[n2][i] : F[3] !== "lazy" && n2 !== "TEXTJOIN" && FILLED[n2] !== 1 && (F[5] ? F[5] !== 1 : !!TAKES[n2] || /IFS$/.test(n2)) && !fTakes(n2, i));
    }
    var FILLED = {}, ONE1 = [1, 1], ALL1 = [END2, END2];
    FILLS.split(" ").forEach(function(n2) {
      FILLED[n2] = 1;
    });
    function fMost(L) {
      return L.reduce(function(a, b) {
        return [Math.max(a[0], b[0]), Math.max(a[1], b[1])];
      }, ONE1);
    }
    function fLit(x, none) {
      return !x || x.k === "nil" ? none : x.k === "n" ? Math.max(1, Math.abs(Math.trunc(x.v))) : END2;
    }
    function fTimes(a) {
      return a[0] * a[1] >= END2 ? END2 : a[0] * a[1];
    }
    function fSize(x, B, env) {
      var k = x.k, A = x.args, of = function(y) {
        return fSize(y, B, env);
      }, F, a, b;
      if (k === "rng") return B(x);
      if (k === "far") return !x.p ? [END2, 1] : x.p.b ? B({ k: "rng", a: x.p.a, b: x.p.b }) : ONE1;
      if (k === "nm") {
        for (a = env; a; a = a.up) if (a.n === x.n) return a.s;
        return ONE1;
      }
      if (k === "eta") return ONE1;
      if (k === "span") return ALL1;
      if (k === "call") return fCallSize(x.f, x.args.map(of), B, env, 0);
      if (k === "fn" && x.n === "LET") {
        a = env;
        for (b = 0; b + 1 < A.length; b += 2) a = { n: A[b].n, s: fSize(A[b + 1], B, a), f: A[b + 1], e: a, up: a };
        return A.length % 2 ? fSize(A[A.length - 1], B, a) : ONE1;
      }
      if (k === "fn" && (x.n === "LAMBDA" || x.n === "ISOMITTED" || x.n === "PERCENTOF")) return ONE1;
      if (k === "ref") return x.hash ? ALL1 : ONE1;
      if (k === "arr") return [x.g.length, x.g[0].length];
      if (k === "op") return fMost([of(x.a), of(x.b)]);
      if (k === "neg" || k === "pct") return of(x.a);
      if (k !== "fn") return ONE1;
      F = Object.prototype.hasOwnProperty.call(FNS, x.n) ? FNS[x.n] : null;
      if (!F || !A.length || A.length < F[0] || A.length > F[1]) return ONE1;
      if (x.n === "MAP" || x.n === "BYROW" || x.n === "BYCOL" || x.n === "SCAN" || x.n === "REDUCE") {
        a = x.n === "MAP" ? fMost(A.slice(0, -1).map(of)) : of(A[x.n === "SCAN" || x.n === "REDUCE" ? 1 : 0] || A[0]);
        if (x.n === "BYROW") return [a[0], 1];
        if (x.n === "BYCOL") return [1, a[1]];
        if (x.n !== "REDUCE") return a;
        b = A[0].k === "nil" ? ONE1 : of(A[0]);
        return fTimes(b) > 1 || !A[2] || fTimes(fCallSize(A[2], [ONE1, ONE1], B, env, 0)) > 1 ? ALL1 : ONE1;
      }
      if (F[7] && B !== fRough) return F[7](A, of, fLit);
      if (FILLED[x.n]) return ALL1;
      if (x.n === "IF" || x.n === "IFS" || x.n === "IFERROR" || x.n === "IFNA" || x.n === "SWITCH" || x.n === "CHOOSE") return fMost(A.map(of));
      if (x.n === "ROW") return [of(A[0])[0], 1];
      if (x.n === "COLUMN") return [1, of(A[0])[1]];
      if (x.n === "LOOKUP") return of(A[0]);
      if (x.n === "XLOOKUP") {
        if (A.length < 3) return ONE1;
        a = of(A[1]);
        b = of(A[2]);
        return fMost([of(A[0]), a[1] > 1 ? [b[0], 1] : [1, b[1]], A[3] ? of(A[3]) : ONE1]);
      }
      if (x.n === "INDEX") {
        a = of(A[0]);
        b = fMost(A.slice(1).map(of));
        return fMost([b, [A[1] && (A[1].k === "nil" || A[1].v === 0) ? a[0] : 1, A[2] && A[2].v === 0 ? a[1] : 1]]);
      }
      if (x.n === "OFFSET") {
        a = of(A[0]);
        return [fLit(A[3], a[0]), fLit(A[4], a[1])];
      }
      if (x.n === "INDIRECT") return A[0].k === "s" && A[0].v.indexOf(":") < 0 ? ONE1 : ALL1;
      if (x.n === "REGEXEXTRACT") return A[2] && A[2].k !== "nil" && A[2].v !== 0 ? ALL1 : fMost(A.slice(0, 2).map(of));
      return fMost(A.filter(function(y, i) {
        return fLifts(x.n, i, F);
      }).map(of));
    }
    function fCallSize(f, S, B, env, deep) {
      var e = env, i, body;
      if (deep > 20) return ALL1;
      if (f.k === "nm") {
        while (e && e.n !== f.n) e = e.up;
        return e && e.f ? fCallSize(e.f, S, B, e.e, deep + 1) : ALL1;
      }
      if (f.k === "eta") return ONE1;
      if (f.k !== "fn" || f.n !== "LAMBDA" || !f.args.length) return ALL1;
      body = f.args[f.args.length - 1];
      for (i = 0; i < f.args.length - 1; i++) e = { n: f.args[i].n, s: S[i] || ONE1, up: e };
      return fSize(body, B, e);
    }
    function fRough(x) {
      return x.a.all ? ALL1 : x.a.r === x.b.r && x.a.c === x.b.c && x.a.ar === x.b.ar && x.a.ac === x.b.ac ? ONE1 : [2, 2];
    }
    var FILLSAID = /* @__PURE__ */ new Map(), MAYFILL = null, WIDE1 = ["", false];
    function fmWide(text) {
      if (text !== WIDE1[0]) WIDE1 = [text, wide0(text)];
      return WIDE1[1];
    }
    function asWas(q) {
      return !q.fa && fmBefore(q.fm);
    }
    function newly(q) {
      var T = fmTree(q.fm);
      if (T.nu === void 0) T.nu = newWay(T);
      return T.nu || !!q.fa && fmBefore(q.fm);
    }
    function byCells(q, box, err) {
      if (typeof q.fm !== "string" || q.ff || asWas(q)) return false;
      if (box || err === "#SPILL!") return true;
      var T = fmTree(q.fm);
      return newWay(T) || T.k !== "fn" && many1(T) || lifted(T, false, true, LISTED);
    }
    var LISTED = function() {
      return true;
    };
    LISTED.rows = true;
    function mayFill(q) {
      return typeof q.fm === "string" && !q.ff && fmWide(q.fm) && !asWas(q);
    }
    var BEFORES = /* @__PURE__ */ new Map(), WAS1 = ["", false];
    function fmBefore(text) {
      if (text === WAS1[0]) return WAS1[1];
      var key, had, T;
      WAS1 = [text, false];
      if (typeof text !== "string" || !/[:'(]/.test(text)) return false;
      key = fmShape(text);
      had = BEFORES.get(key);
      if (had === void 0) {
        T = fmTree(text);
        had = !newWay(T) && ((T.k !== "fn" || T.n !== "ROW" && T.n !== "COLUMN") && many1(T) || lifted(T, false, true));
        if (BEFORES.size > 4e3) BEFORES.clear();
        BEFORES.set(key, had);
      }
      return WAS1[1] = had;
    }
    function many1(x) {
      return fTimes(fSize(x, fRough)) > 1;
    }
    function newWay(x) {
      return x.k === "arr" || x.k === "one" || x.k === "span" || x.k === "call" || !!x.hash || (x.k === "fn" ? !!FILLED[x.n] || x.args.some(newWay) : x.k === "op" ? newWay(x.a) || newWay(x.b) : x.k === "neg" || x.k === "pct" ? newWay(x.a) : false);
    }
    var CHOOSES = { IF: function(i) {
      return !i;
    }, IFERROR: function(i) {
      return !i;
    }, IFNA: function(i) {
      return !i;
    }, CHOOSE: function(i) {
      return !i;
    }, IFS: function(i) {
      return i % 2 === 0;
    }, SWITCH: function(i, n2) {
      return !i || i % 2 === 1 && i < n2 - 1;
    } };
    function lifted(x, each, top, hit) {
      var at2 = function(y) {
        return many1(y) && (!hit || hit(y));
      };
      if (x.k === "op") return !each && (at2(x.a) || at2(x.b)) || lifted(x.a, each, false, hit) || lifted(x.b, each, false, hit);
      if (x.k === "neg" || x.k === "pct") return !each && at2(x.a) || lifted(x.a, each, false, hit);
      if (x.k !== "fn") return false;
      var n2 = x.n, A = x.args, F = Object.prototype.hasOwnProperty.call(FNS, n2) ? FNS[n2] : null, on2;
      if (n2 === "ROW" || n2 === "COLUMN") return !each && !top && (!hit || !!hit.rows) && A.length > 0 && many1(A[0]);
      if (n2 === "LOOKUP" && A.length && at2(A[0])) return true;
      if (CELLWISE[n2]) return A.some(function(y) {
        return lifted(y, true, false, hit);
      });
      on2 = each && !!F && fSingle(n2, F);
      if (on2) return A.some(function(y) {
        return lifted(y, true, false, hit);
      });
      if (n2 === "INDEX" && !hit && A.slice(1).some(function(y) {
        return y.k !== "n" || y.v < 1;
      })) return true;
      if ((n2 === "XLOOKUP" || n2 === "INDEX" || n2 === "REGEXEXTRACT") && !hit && many1(x)) return true;
      if (CHOOSES[n2] ? A.some(function(y, i) {
        return CHOOSES[n2](i, A.length) && at2(y);
      }) : !!F && A.some(function(y, i) {
        return fLifts(n2, i, F) && at2(y);
      })) return true;
      return A.some(function(y) {
        return lifted(y, false, false, hit);
      });
    }
    function fmSingle(g) {
      if (!fmBefore(g)) return g;
      var T = fmTree(g), L = [], h = g, one = function(y) {
        if (y.k === "rng") L.push(Math.min(y.a.a, y.b.a));
        else if (y.k === "fn" && CHOOSES[y.n]) y.args.forEach(function(z, i) {
          if (!CHOOSES[y.n](i, y.args.length) || y.n.slice(0, 3) === "IFE" || y.n === "IFNA") one(z);
        });
        return false;
      };
      one(T);
      lifted(T, false, true, one);
      L.sort(function(a, b) {
        return b - a;
      }).forEach(function(i, k, l) {
        if (i !== l[k - 1]) h = h.slice(0, i) + "@" + h.slice(i);
      });
      T = fmTree(h);
      return L.length && !many1(T) && !lifted(T, false, true) ? h : g;
    }
    function fmShape(text) {
      var N = [];
      return text.replace(/[1-9]\d*/g, function(d) {
        var i = d === "1" ? -1 : N.indexOf(d);
        if (d === "1") return "1";
        if (i < 0) i = N.push(d) - 1;
        return "~" + i + "~";
      });
    }
    function wide0(text) {
      if (!MAYFILL) MAYFILL = new RegExp("[:#{]|(?:^|[^A-Za-z0-9_.])(?:" + (FILLS + " OFFSET INDIRECT REGEXEXTRACT").replace(/\./g, "\\.").split(" ").join("|") + ")\\(", "i");
      if (typeof text !== "string" || !MAYFILL.test(text)) return false;
      var key = fmShape(text), had = FILLSAID.get(key), T, S;
      if (had !== void 0) return had;
      T = fmTree(text);
      S = T.k === "fn" && (T.n === "ROW" || T.n === "COLUMN") ? ONE1 : fSize(T, fRough);
      if (FILLSAID.size > 4e3) FILLSAID.clear();
      FILLSAID.set(key, S[0] * S[1] > 1);
      return S[0] * S[1] > 1;
    }
    function inDays(y) {
      if (typeof y !== "string" || y.charAt(0) !== "~") return y;
      var m = /^~\d{4}([-\/.])/.exec(y);
      return m ? "2026" + m[1] + "01" + m[1] + "01" : "1 " + (/[^~\d\s.]{4,}/.test(y) ? "March" : "Mar") + " 2026";
    }
    function fDayWords(v, like) {
      if (v < 0) return numSay(v);
      var t = String(typeof like === "string" ? like : "").trim(), m, f = "d mmm yyyy", two = function(a, x) {
        return a.length > 1 && !/^[1-9]\d$/.test(a) ? x + x : x;
      };
      if (t.charAt(0) === "~") {
        t = t.slice(1);
        m = /^\d{4}([-\/.])\d{1,2}$/.exec(t);
        if (fText(v, "d") === "1") return fText(v, m ? "yyyy" + m[1] + "mm" : /[^\d\s.]{4,}/.test(t) ? "mmmm yyyy" : "mmm yyyy");
        t = inDays("~" + t);
      }
      if (t === ":n") f = "dd/mm/yyyy";
      else if (t === ":l" || /^\d{1,2} [^\d\s.]{4,} \d{4}$/.test(t)) f = "d mmmm yyyy";
      else if (m = /^\d{4}([-\/.])(\d{1,2})\1(\d{1,2})$/.exec(t)) f = "yyyy" + m[1] + (m[2].length + m[3].length > 3 ? "mm" + m[1] + "dd" : "m" + m[1] + "d");
      else if ((m = /^(\d{1,2})([-\/.])(\d{1,2})\2(\d{4}|\d{2})$/.exec(t)) && !(+m[1] <= 12 && +m[3] > 12)) f = (m[1].length + m[3].length > 3 ? "dd" + m[2] + "mm" : "d" + m[2] + "m") + m[2] + (m[4].length > 2 ? "yyyy" : "yy");
      return fText(v, v - Math.floor(v) > 1e-9 ? f + " hh:mm" : f);
    }
    function fWords(v, cell) {
      if (isE(v)) return v.e;
      if (typeof v === "number") return cell && cell.nf && cell.nf.k === "pct" ? numSay(v * 100) + "%" : numSay(v);
      return fStr(v).slice(0, LIMITS.long);
    }
    var MOST_CALLS = 250;
    var KINDOF = { ISNUMBER: 1, ISTEXT: 1, ISNONTEXT: 1, TYPE: 1, T: 1 }, HANDS = { INDEX: 1, XLOOKUP: 1, VLOOKUP: 1, HLOOKUP: 1, LOOKUP: 1, CHOOSE: 1, IF: 1, IFERROR: 1, IFNA: 1 };
    var TRIED = 200, DEEP = 200, EVS = 1500, HOLD = 4e3, CLOCK = { TODAY: 1, NOW: 1 }, CELLWISE = { SUMPRODUCT: 1, LOOKUP: 1 }, EYED = { SUBTOTAL: 1, AGGREGATE: 1 }, TOTALS = /(?:subtotal|aggregate)\s*\(/i;
    function words(t, nf) {
      var h = nf && nf.h;
      if (nf && nf.k === "text") return String(t || "") || null;
      if (typeof t === "string" && t.length < 16 && /^-?\d+(?:\.\d+)?$/.test(t)) return +t;
      t = String(t || "").trim();
      if (!t) return null;
      if (nf && nf.k === "date") {
        var d = tdOf(t);
        if (d) return d.v;
      }
      var x = nf ? tfig({ t: t, nf: nf }) : tnum(t);
      if (x) return h && nf.k === "pct" && x.pct ? +(x.v * 100).toPrecision(15) : x.v;
      if ((t.length === 4 || t.length === 5) && isTF(t)) return fTick(t);
      return FERR.indexOf(t) >= 0 ? fE(t) : t;
    }
    function fmLive(src) {
      var n2 = 0, m = 0, get = null, days = false, val = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), by1 = /* @__PURE__ */ new Map(), byR = [], rg = /* @__PURE__ */ new Map(), agg = /* @__PURE__ */ new Map(), run = /* @__PURE__ */ new Map(), stamp2 = 0, cur = -1, curId = 0, deep = 0, evs = 0, dr = 0, dc = 0, era = 0, turns = [], own = null, FR = /* @__PURE__ */ new Map(), seen = null, S0 = null, ends = null, pr = 0, pc = 0, eyes = [], dice = [], rolls = 0, stay = false, link = "", reach = false, born = BORN, due = false, turned = 0, CD = null, CD0 = null, LD = /* @__PURE__ */ new Map(), owed = [], OW = /* @__PURE__ */ new Set(), SL = [], far1 = 0, PB = 0, marks = 0, env = null, calls = 0, LW = /* @__PURE__ */ new WeakMap(), rings = 0, RINGED = /* @__PURE__ */ new Map();
      function open(s) {
        var at0 = s.at;
        n2 = s.n;
        m = s.m;
        get = function(r, c) {
          return r >= 0 && r < n2 && c >= 0 && c < m ? at0(r, c) : "";
        };
        days = !!s.days;
        own = s.own || null;
        ev.tg = tongue(s.tg);
        S0 = s;
        ends = bodyOf();
        ends[1] = n2 - ends[1];
        if (CD) CD0 = CD;
        CD = null;
      }
      function wipe() {
        marks++;
        LD = /* @__PURE__ */ new Map();
        CD = CD0 = null;
        owed = [];
        OW.clear();
        FR = /* @__PURE__ */ new Map();
        val = /* @__PURE__ */ new Map();
        st = /* @__PURE__ */ new Map();
        by1 = /* @__PURE__ */ new Map();
        byR = [];
        rg = /* @__PURE__ */ new Map();
        agg = /* @__PURE__ */ new Map();
        run = /* @__PURE__ */ new Map();
        eyes = [];
        dice = [];
        era++;
      }
      function lost(c) {
        turns[c] = (turns[c] || 0) + 1;
        return 1;
      }
      function note1(i) {
        if (cur < 0) return;
        var L = by1.get(i);
        if (L) L.push(cur, curId);
        else by1.set(i, [cur, curId]);
      }
      function noteR(c, r0, r1) {
        if (cur < 0) return;
        (byR[c] || (byR[c] = [])).push(r0, r1, cur, curId);
      }
      function farHere(x) {
        if (!x.p || x.B !== void 0) return x;
        var a = x.p.a, b = x.p.b || a, r0 = a.all ? 0 : rowOf(a), r1 = a.all ? END2 : rowOf(b), c0 = colOf(a), c1 = colOf(b);
        if (r0 < 0 || r1 < 0 || c0 < 0 || c1 < 0) return { k: "far", s: x.s, c: "!", p: x.p, w: x.w, B: null, dyn: x.dyn };
        var B = [Math.min(r0, r1), Math.max(r0, r1), Math.min(c0, c1), Math.max(c0, c1)];
        return { k: "far", s: x.s, c: "!" + B.join(","), p: x.p, w: x.w, B: B, dyn: x.dyn };
      }
      function tabs() {
        return farNote({ s: own || "", c: "#tabs", tabs: 1 });
      }
      function tabsNow() {
        var l = own && AT.host ? AT.host.list() : [], me = l.filter(function(x) {
          return x.id === own;
        })[0];
        return JSON.stringify(me && me.book ? l.filter(function(x) {
          return x.book === me.book;
        }).sort(function(x, y) {
          return x.no - y.no;
        }).map(function(x, i) {
          return [String(x.tab || ""), i + 1, x.id === own, x.id];
        }) : []);
      }
      function farAt(x) {
        return x.tabs ? tabsNow() : AT.host && (x.B ? AT.host.area && AT.host.area(x.s, x.B, own, x.w || "") : AT.host.column(x.s, x.c, own)) || { why: AT.host || !x.p ? "gone" : "file" };
      }
      function farNote(x) {
        x = farHere(x);
        if (x.p && !x.B) return { why: "gone" };
        var key = x.s + "|" + x.c + (x.w ? "|" + x.w : ""), e = FR.get(key), q = farAt(x);
        if (!e) FR.set(key, e = { x: x, q: q.why || q, l: [] });
        if (x.dyn) e.dyn = reach = true;
        if (cur >= 0) e.l.push(cur, curId);
        return q;
      }
      function farRange(x) {
        x = farHere(x);
        if (x.p && !x.B) return fE("#REF!");
        var q = farNote(x);
        if (q.why === "loop") return fE("#CYCLE!");
        if (q.why === "gone" && x.p) return fE("#REF!", "", "tabgone");
        if (q.why === "moved" || q.why === "order") return fE("#REF!", "", q.told || q.why);
        if (q.why) throw { away: q.why };
        if (x.B) {
          if (!q.rg) {
            q.rg = { g: q.g.length ? q.g : [[null]] };
            LOOKED += q.g.length;
          }
          if (x.dyn && x.B[1] < END2 && q.rg.g.length < x.B[1] - x.B[0] + 1) return q.rw || (q.rw = fWider(q.rg, x.B[1] - x.B[0] + 1, x.B[3] - x.B[2] + 1));
          return q.rg;
        }
        if (!q.rg) {
          if (!q.gw) {
            q.gw = { g: [] };
            LOOKED += q.vals.length;
          }
          fWalk(q.gw, q.vals.length, function(i) {
            var v = q.vals[i];
            q.gw.g.push([typeof v === "string" ? words(v, null) : v]);
          });
          q.rg = { g: q.gw.g };
          if (!q.rg.g.length) q.rg.g.push([null]);
        }
        return q.rg;
      }
      function farNow() {
        if (born !== BORN) {
          born = BORN;
          due = false;
          if (val.size) wipe();
        }
        if (!FR.size || !AT.host) return;
        var t = AT.host.turn(), hit = [], todo = 0;
        if (t === seen) return;
        seen = t;
        FR.forEach(function(e, key) {
          var q = farAt(e.x);
          if ((q.why || q) !== e.q) {
            hit.push(e);
            todo += e.l.length / 2;
            FR.delete(key);
          }
        });
        if (!hit.length) return;
        if (todo > 500) {
          wipe();
          return;
        }
        agg.forEach(function(e, key) {
          if (e.far) agg.delete(key);
        });
        touch([].concat.apply([], hit.map(function(e) {
          var b = [], i;
          for (i = 0; i < e.l.length; i += 2) {
            var x = val.get(e.l[i]), r = Math.floor(e.l[i] / m), c = e.l[i] - r * m;
            if (x && x.id === e.l[i + 1]) b.push({ r0: r, r1: r, c0: c, c1: c });
          }
          return b;
        })));
      }
      function may() {
        if (CD) return CD;
        var l = S0.fills ? S0.fills() : [], D;
        if (CD0 && CD0.l === l && CD0.size === n2 + "," + m) return CD = CD0;
        D = { l: l, size: n2 + "," + m, n: 0, by: /* @__PURE__ */ new Map(), of: /* @__PURE__ */ new Map() };
        CD = D;
        CD0 = null;
        l.forEach(function(p) {
          var q = get(p[0], p[1]), B, k, e, wr = dr, wc = dc;
          if (typeof q === "string" || typeof q.fm !== "string" || q.ff || asWas(q)) return;
          dr = q.sh ? q.sh[0] : 0;
          dc = q.sh ? q.sh[1] : 0;
          try {
            B = fSize(fmTree(q.fm), function(x) {
              var b = x.a.all ? null : box2(x);
              return b ? [b[1] - b[0] + 1, b[3] - b[2] + 1] : x.a.all === "col" ? [END2, Math.abs(x.a.c - x.b.c) + 1] : x.a.all ? [Math.abs(x.a.r - x.b.r) + 1, END2] : ONE1;
            });
          } finally {
            dr = wr;
            dc = wc;
          }
          if (B[0] * B[1] < 2) return;
          k = { r: p[0], c: p[1], i: p[0] * m + p[1], h: B[0], w: B[1], sup: null, ring: 0 };
          D.n++;
          D.of.set(k.i, k);
          e = D.by.get(k.c);
          if (!e) D.by.set(k.c, e = { l: [], h: 1, w: 1, at: 0 });
          e.l.push(k);
          e.h = Math.max(e.h, k.h);
          e.w = Math.max(e.w, k.w);
        });
        D.by.forEach(function(e) {
          e.l.sort(function(a, b) {
            return a.r - b.r;
          });
        });
        return D;
      }
      function reachOf(k) {
        return [k.r, Math.min(n2 - 1, k.r + k.h - 1), k.c, Math.min(m - 1, k.c + k.w - 1)];
      }
      function settle(r0, r1, c0, c1, first) {
        may().by.forEach(function(e, c) {
          if (c > c1 || c + e.w <= c0) return;
          while (e.at < e.l.length && val.has(e.l[e.at].i)) e.at++;
          if (e.at >= e.l.length) return;
          var lo = e.at, hi = e.l.length, mid, k;
          while (lo < hi) {
            mid = lo + hi >> 1;
            if (e.l[mid].r + e.h <= r0) lo = mid + 1;
            else hi = mid;
          }
          for (; lo < e.l.length && (k = e.l[lo]).r <= r1; lo++) {
            if (val.has(k.i) || k.r + k.h <= r0 || c + k.w <= c0 || first && !(k.r < first.r || k.r === first.r && c < first.c)) continue;
            if (!first && k.r >= r0 && c >= c0 && c <= c1 && !(k.r === r0 && c === c0 && r1 === r0 && c1 === c0)) {
              if (!st.has(k.i)) one(k.r, k.c);
              continue;
            }
            if (OW.has(k.i)) {
              if (!first) owed.push([k, [r0, r1, c0, c1]]);
              continue;
            }
            if (st.has(k.i)) {
              if (!first && PB && st.get(k.i) <= PB) throw { loop: 1 };
              if (!first && (k.r !== r0 || c !== c0 || r1 > r0 || c1 > c0)) {
                (k.sup || (k.sup = [])).push([r0, r1, c0, c1]);
                SL.push(k);
              }
              continue;
            }
            var was = PB, a0 = SL.length, a1 = owed.length;
            PB = stamp2;
            try {
              one(k.r, k.c);
            } catch (x) {
              if (!x || !(x.loop || x.deep)) throw x;
              while (SL.length > a0) {
                mid = SL.pop();
                if (mid.sup) mid.sup.pop();
              }
              owed.splice(a1).forEach(function(q) {
                if (!owed.some(function(y) {
                  return y[0] === q[0];
                })) OW.delete(q[0].i);
              });
              if (x.deep) {
                x.base = x.base === void 0 ? PB : x.base;
                throw x;
              }
              owed.push([k, first ? null : [r0, r1, c0, c1]]);
              OW.add(k.i);
            } finally {
              PB = was;
            }
          }
        });
      }
      function fromRow(L, r) {
        var lo = 0, hi = L.length, mid;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (L[mid][1] < r) lo = mid + 1;
          else hi = mid;
        }
        return lo;
      }
      function liesOver(r, c, known) {
        if (!known) {
          if (!may().n) return null;
          settle(r, r, c, c);
        }
        var L = LD.get(c), i;
        if (!L) return null;
        i = fromRow(L, r);
        return L[i] && L[i][0] <= r ? L[i][2] : null;
      }
      function pieceOf(k, r, c) {
        var x = val.get(k.i), v = x.ar.g[r - k.r][c - k.c], q;
        if (v === void 0) v = fE("#N/A");
        if (v === null) return 0;
        if (typeof v === "number") {
          if (!isFinite(v) || Math.abs(v) > 1e15) return fE("#NUM!", null, isFinite(v) ? BIG : "");
          q = get(r, c);
          return typeof q !== "string" && q.nf && q.nf.k === "text" ? numSay(v) : v || 0;
        }
        return typeof v === "string" ? v.slice(0, LIMITS.long) : isR(v) ? fE("#VALUE!", ["cells"]) : v;
      }
      function dayOfPiece(k, r, c) {
        var x = val.get(k.i), f = daysOf(x.ar);
        return f ? f(r - k.r, c - k.c) : x.w;
      }
      function wordsOf(k, r, c, v) {
        var w = typeof v === "number" && dayOfPiece(k, r, c), q = get(r, c);
        return w && !(typeof q !== "string" && q.nf) ? fDayWords(v, w === "dt" ? true : w) : fWords(v, typeof q === "string" ? null : q);
      }
      function daysOf(v) {
        return v.wd || (v.pl ? function(i, j) {
          return dayWay(v.pl[0] + i, v.pl[1] + j);
        } : null);
      }
      function wayAt(v, i, j) {
        var r = fHigh1(v) === 1 ? 0 : i, c = fWide1(v) === 1 ? 0 : j, x = (v.g[r] || [])[c], d;
        if (x === null) return void 0;
        if (typeof x === "string") return fDayCell({ t: x });
        d = typeof x === "number" ? daysOf(v) : null;
        return d ? d(r, c) : false;
      }
      function opDays(x, a, b, out) {
        if (!isR(out)) return out;
        if (x.o !== "+" && x.o !== "-") {
          out.wd = function() {
            return false;
          };
          return out;
        }
        var one1 = function(v, y) {
          return isR(v) ? 0 : v === null ? void 0 : typeof v === "string" ? fDayCell({ t: v }) : typeof v === "number" ? like(y) : false;
        }, wa = one1(a, x.a), wb = one1(b, x.b);
        out.wd = function(i, j) {
          var p = isR(a) ? wayAt(a, i, j) : wa, q = isR(b) ? wayAt(b, i, j) : wb;
          return !!p !== !!q && (p || x.o === "+") ? inDays(p || q) : !p && !q && (p === void 0 || q === void 0) ? void 0 : false;
        };
        return out;
      }
      function dayIn(v) {
        var d = daysOf(v), w = false, k = 0, i, j, x, z, f = null;
        for (i = 0; i < v.g.length && k < 400; i++) for (j = 0; j < v.g[i].length && k < 400; j++) {
          x = v.g[i][j];
          if (typeof x === "number") {
            k++;
            z = d && d(i, j);
            if (z === void 0 && d) continue;
            if (!z) {
              if (!x && v.pl && may().n && bareAt(v.pl[0] + i, v.pl[1] + j)) continue;
              return false;
            }
            w = w || z;
            continue;
          }
          if (typeof x !== "string" || !x) continue;
          k++;
          z = fDayCell({ t: x });
          if (z && f === null) f = !!(fDays(v) || {}).day;
          if (z && f) w = w || z;
        }
        return w;
      }
      function laidDay(r, c) {
        var w = dayWay(r, c), q, k, x, v;
        if (w) return w;
        q = get(r, c);
        k = typeof q !== "string" && typeof q.fm === "string" ? (val.get(r * m + c) || {}).k : liesOver(r, c);
        x = k && val.get(k.i);
        v = x && x.ar ? (x.ar.g[r - k.r] || [])[c - k.c] : null;
        return typeof v === "string" ? fDayCell({ t: v }) : false;
      }
      function dayWay(r, c) {
        if (far1 > 40) return false;
        far1++;
        try {
          return dayWay0(r, c);
        } finally {
          far1--;
        }
      }
      function dayWay0(r, c) {
        var q = r < n2 && c < m ? get(r, c) : null, z;
        if (q === null) return false;
        if (typeof q === "string" || typeof q.fm !== "string") {
          if (typeof q !== "string" && q.t) return q.nf ? fDayCell(q) : false;
          z = !q || typeof q !== "string" ? liesOver(r, c) : null;
          return z ? dayOfPiece(z, r, c) : false;
        }
        if (q.nf) return fDayCell(q);
        z = val.get(r * m + c);
        return !q.ff && !!z && z.w ? z.w : false;
      }
      function sized(e, h, w) {
        e.size = [h, w];
        return e;
      }
      function lay(k, v) {
        var h = fHigh1(v), w = fWide1(v), r = k.r, c = k.c, y, z, i, j, q, L;
        for (j = c; j < Math.min(m, c + w); j++) noteR(j, r, r + h - 1);
        settle(r, Math.min(n2, r + h) - 1, c, Math.min(m, c + w) - 1, k);
        q = wayOf(k, h, w);
        if (q) return sized(fE("#SPILL!", q), h, w);
        if (k.ring || rings && RINGED.get(k.i) === st.get(k.i) || (k.sup || []).some(function(b) {
          return b[0] < r + h && b[1] >= r && b[2] < c + w && b[3] >= c;
        })) return fE("#CYCLE!");
        y = [r, r + h - 1, k];
        for (j = c; j < c + w; j++) {
          L = LD.get(j);
          if (!L) LD.set(j, L = []);
          L.splice(fromRow(L, r), 0, y);
        }
        return null;
      }
      function wayOf(k, h, w) {
        var r = k.r, c = k.c, r1 = Math.min(n2, r + h), c1 = Math.min(m, c + w), i, j, q, best = null, L, foot = n2 - ends[1];
        if (ends[1] && r < foot && r + h > foot) {
          best = ["foot", r + h - foot, Math.max(0, c + w - m)];
          r1 = foot;
        }
        var near = function(a, x) {
          if (!best || best[0] === "foot" || a[1] < best[1] || a[1] === best[1] && a[2] < best[2]) best = a.concat(x || []);
        };
        if (S0.taken) {
          q = S0.taken(r, r1 - 1, c, c1 - 1);
          if (q) near(["cell", q[0], q[1]], [q[2]]);
        } else for (i = r; i < r1 && !(best && best[0] === "cell"); i++) for (j = c; j < c1; j++) {
          if (i === r && j === c) continue;
          q = get(i, j);
          if (typeof q === "string" ? q !== "" : q.t !== "" && q.t != null || typeof q.fm === "string") {
            near(["cell", i, j], [typeof q === "string" ? q : String(q.t || q.fm)]);
            break;
          }
        }
        (S0.merged ? S0.merged() : []).forEach(function(g) {
          if (g[0] < r1 && g[0] + g[2] > r && g[1] < c1 && g[1] + g[3] > c) near(["merge", Math.max(g[0], r), Math.max(g[1], c)]);
        });
        for (j = c; j < c1; j++) {
          L = LD.get(j);
          i = L ? fromRow(L, r) : 0;
          if (L && L[i] && L[i][0] < r1) near(["lies", Math.max(L[i][0], r), j], [L[i][2].r, L[i][2].c]);
        }
        return best || (r + h > n2 || c + w > m ? ["room", Math.max(0, r + h - n2), Math.max(0, c + w - m)] : null);
      }
      function forget(i, x) {
        if (!x.k) return null;
        marks++;
        var k = x.k, D = CD || CD0, e = D && D.by.get(k.c), y = D && D.of.get(i), j, L, z;
        if (e) e.at = 0;
        if (y) {
          y.ring = 0;
          y.sup = null;
        }
        if (x.box) for (j = k.c; j < k.c + x.box[1]; j++) {
          L = LD.get(j);
          z = L ? fromRow(L, k.r) : 0;
          if (L && L[z] && L[z][2] === k) L.splice(z, 1);
        }
        return reachOf(k);
      }
      function after() {
        SL = [];
        for (var A, V, ringed = {}; owed.length; ) {
          A = owed;
          owed = [];
          OW.clear();
          A.forEach(function(q) {
            if (!val.has(q[0].i)) need(q[0].r, q[0].c);
          });
          V = A.filter(function(q) {
            var x = val.get(q[0].i), b = q[1];
            return x && x.box && b && !ringed[q[0].i] && b[0] < q[0].r + x.box[0] && b[1] >= q[0].r && b[2] < q[0].c + x.box[1] && b[3] >= q[0].c;
          }).sort(function(a, b) {
            return a[0].i - b[0].i;
          });
          if (!V.length) continue;
          A = V[0][0];
          ringed[A.i] = 1;
          touch([{ r0: A.r, r1: A.r, c0: A.c, c1: A.c }]);
          Object.keys(ringed).forEach(function(i) {
            var k = may().of.get(+i);
            if (k) k.ring = 1;
          });
          owed = V.concat(owed);
        }
      }
      function pick(V, which, X) {
        var S = V.map(function(v, k) {
          return typeof v === "number" && X && X[k] ? like(X[k]) : false;
        }), P = [], n1 = 1, m1 = 1, at1 = function(v, i, j) {
          return !isR(v) ? null : [fHigh1(v) === 1 ? 0 : i, fWide1(v) === 1 ? 0 : j];
        }, D = V.map(function(v) {
          return isR(v) ? daysOf(v) : null;
        }), out;
        V.forEach(function(v) {
          if (isR(v)) {
            n1 = Math.max(n1, fHigh1(v));
            m1 = Math.max(m1, fWide1(v));
          }
        });
        out = fEach1(V, function(L) {
          var k = which(L);
          P.push(isE(k) ? -1 : k);
          return isE(k) ? k : L[k];
        });
        if (isR(out)) out.wd = function(i, j) {
          var k = P[i * m1 + j], a;
          if (k < 0) return false;
          if (!D[k]) return S[k];
          a = at1(V[k], i, j);
          return a[0] < fHigh1(V[k]) && a[1] < fWide1(V[k]) && D[k](a[0], a[1]);
        };
        return out;
      }
      function one(r, c, known) {
        var cell = get(r, c), lies;
        if ((typeof cell === "string" ? !cell : !cell.t && typeof cell.fm !== "string") && (lies = liesOver(r, c, known))) return pieceOf(lies, r, c);
        if (typeof cell === "string") return own && r < ends[0] ? cell || null : words(cell, null);
        if (typeof cell.fm !== "string" || cell.ff) return own && r < ends[0] ? cell.t || null : words(cell.t, cell.nf);
        var i = r * m + c, x = val.get(i);
        if (x) return x.v;
        if (st.has(i)) {
          if (PB && st.get(i) <= PB) throw { loop: 1 };
          if (may().n) ringOf(st.get(i));
          return fE("#CYCLE!");
        }
        var tree = fmTree(cell.fm), ar = null, k = may().n ? CD.of.get(i) || null : null, was = cur, wasId = curId, wr = dr, wc = dc, wp = pr, wq = pc, wl = rolls, ws = stay, wk = link, wf = reach, wb = ASWAS, wn = env, wx = calls, id = ++stamp2, v, w = false, aw = "", more = null;
        ASWAS = asWas(cell);
        env = null;
        calls = 0;
        st.set(i, id);
        if (k) k.sup = null;
        cur = i;
        curId = id;
        pr = r;
        pc = c;
        rolls = 0;
        stay = !!cell.t;
        link = "";
        reach = false;
        deep++;
        if (cell.sh) {
          dr = cell.sh[0];
          dc = cell.sh[1];
        } else dr = dc = 0;
        try {
          try {
            if (deep > DEEP || evs > EVS) throw { deep: [r, c] };
            v = ev(tree);
            lies = loneWay(v);
            v = tree.k === "fn" && (tree.n === "ROW" || tree.n === "COLUMN") ? fTop(v) : fLone(v);
            if (v && v.lam) v = fE("#CALC!", ["lambda"]);
            if (isR(v)) {
              if (k) ar = v;
              v = k ? null : fE("#VALUE!", [ASWAS ? "before" : "cells"]);
            }
            if (days && typeof v === "number" && v || ar) w = !ar && lies || like(tree);
          } catch (e) {
            if (e && e.over) v = fE("#NUM!", null, OVER);
            else if (e && e.turns) v = fE("#NUM!", ["turns"]);
            else if (e instanceof Error) v = fBroke(e);
            else {
              if (!e || !(e.away || e.stay)) {
                st.delete(i);
                throw e;
              }
              aw = e.away || "";
              if (aw === "rules") due = true;
              v = words(cell.t, cell.nf);
              if (v === null) v = "";
              if (k && cell.ol) ar = { g: cell.ol.map(function(l) {
                return l.map(function(t) {
                  return words(t, null);
                });
              }) };
            }
          }
          if (due && !aw) {
            aw = "rules";
            ar = k && cell.ol ? { g: cell.ol.map(function(l) {
              return l.map(function(t) {
                return words(t, null);
              });
            }) } : null;
            v = words(cell.t, cell.nf);
            if (v === null) v = "";
          }
          if (ar) {
            lies = fLone(ar);
            if (isR(lies)) lies = null;
            else ar = null;
            lies = ar ? rings && ringIn(ar) ? fE("#CYCLE!") : lay(k, ar) : null;
            if (lies) {
              v = lies;
              ar = null;
            }
          }
          if (rings && !ar && RINGED.get(i) === id) {
            v = fE("#CYCLE!");
            w = false;
          }
        } catch (e) {
          st.delete(i);
          throw e;
        } finally {
          if (link || reach) more = { web: link || void 0, far: reach || void 0 };
          cur = was;
          curId = wasId;
          dr = wr;
          dc = wc;
          pr = wp;
          pc = wq;
          rolls = wl;
          stay = ws;
          link = wk;
          reach = wf;
          ASWAS = wb;
          env = wn;
          calls = wx;
          deep--;
        }
        if (ar) {
          val.set(i, { v: null, t: null, id: id, w: w, k: k, ar: ar, box: [fHigh1(ar), fWide1(ar)] });
          v = pieceOf(k, r, c);
          st.delete(i);
          Object.assign(val.get(i), { v: v }, aw ? { aw: aw } : null, more);
          return v;
        }
        if (v === null) v = 0;
        else if (typeof v === "number") {
          if (!isFinite(v) || Math.abs(v) > 1e15) v = fE("#NUM!", null, isFinite(v) ? BIG : "");
          else if (!v) v = 0;
        } else if (typeof v === "string") v = v.slice(0, LIMITS.long);
        if (cell.nf && cell.nf.k === "text") {
          if (typeof v === "number") v = numSay(v);
          else if (isT(v)) v = v.w;
        }
        st.delete(i);
        val.set(i, aw ? { v: v, t: String(cell.t || ""), id: id, aw: aw } : { v: v, t: null, id: id, w: w });
        if (k) val.get(i).k = k;
        if (more) Object.assign(val.get(i), more);
        return v;
      }
      function ringOf(from2) {
        rings++;
        st.forEach(function(id, j) {
          if (id >= from2) RINGED.set(j, id);
        });
      }
      function ringIn(ar) {
        return ar.g.some(function(l) {
          return l.some(function(y) {
            return isE(y) && y.e === "#CYCLE!";
          });
        });
      }
      function like(x) {
        return fDayLike(
          x,
          function(y) {
            var r = rowOf(y), c = colOf(y), o = r >= 0 && r < n2 && c >= 0 && c < m ? get(r, c) : null, z;
            if (o === null) return false;
            if (o === "" || typeof o !== "string" && !o.t && typeof o.fm !== "string") return laidDay(r, c);
            if (typeof o === "string") return fDayCell({ t: o });
            if (o.nf || typeof o.fm !== "string" || o.ff) return fDayCell(o);
            z = val.get(r * m + c);
            return !z ? false : z.w ? z.w === "dt" ? true : z.w : z.k ? laidDay(r, c) : false;
          },
          function(y) {
            var v = fOne(ev(y.args[0]));
            return y.n === "IF" ? fBool(v) === true ? 0 : 1 : isE(v) ? 1 : 0;
          },
          function(y, x1) {
            var o = get(rowOf(y), colOf(y));
            return typeof o !== "string" && !!(o.nf || typeof o.fm === "string") || (o === "" || !o.t) && !!dayWay(rowOf(y), colOf(y)) || !!(fDays(ev(x1)) || {}).day;
          },
          function(y) {
            return REFS[y.n] ? real(y) : FNS[y.n][6] ? FNS[y.n][6](y.args, ev, T) : null;
          },
          function(y) {
            var q;
            if (y.k !== "nm") return LW.get(y) || false;
            q = nameOf1(y.n);
            return !q ? false : q.k === "is" ? q.w || (typeof q.v === "string" ? fDayCell({ t: q.v }) : isR(q.v) && !!(fDays(q.v) || {}).day) : q;
          }
        );
      }
      function need(r, c) {
        var stack = [[r, c]], p, v;
        for (; ; ) {
          p = stack[stack.length - 1];
          st.delete(p[0] * m + p[1]);
          PB = p[2] || 0;
          try {
            v = one(p[0], p[1]);
            stack.pop();
            if (!stack.length) return v;
          } catch (e) {
            if (e && e.loop && stack.length > 1) {
              do {
                p = stack.pop();
                st.delete(p[0] * m + p[1]);
              } while (stack.length > 1 && stack[stack.length - 1][2] === p[2]);
              v = p[0] * m + p[1];
              OW.add(v);
              owed.push([may().of.get(v) || { r: p[0], c: p[1], i: v }, null]);
              continue;
            }
            if (!e || !e.deep) {
              PB = 0;
              stack.forEach(function(q) {
                st.delete(q[0] * m + q[1]);
              });
              throw e;
            }
            st.set(p[0] * m + p[1], ++stamp2);
            stack.push(e.deep.concat(e.base === void 0 ? p[2] || 0 : stamp2));
          } finally {
            PB = 0;
          }
        }
      }
      function at2(r, c) {
        if (!(r >= 0 && c >= 0 && c < m)) return fE("#REF!");
        note1(r * m + c);
        if (r >= n2) return fE("#REF!");
        var v = one(r, c);
        return v === "" && S0.quiet && S0.quiet(c) ? null : v;
      }
      function rowOf(t) {
        return t.ar ? t.r : t.r + dr;
      }
      function colOf(t) {
        return t.ac ? t.c : t.c + dc;
      }
      function bodyOf() {
        var b = S0.body ? S0.body() : [0, n2];
        return [b[0], b[1]];
      }
      function boxOf(x) {
        if (x.a.all) {
          var D = bodyOf(), col = x.a.all === "col", a = col ? colOf(x.a) : rowOf(x.a), b = col ? colOf(x.b) : rowOf(x.b);
          if (a < 0 || b < 0) return null;
          return col ? [x.top ? 0 : D[0], (x.top === 2 ? n2 : D[1]) - 1, Math.min(a, b), Math.max(a, b), END2] : [Math.min(a, b), Math.max(a, b), 0, m - 1];
        }
        return box2(x);
      }
      function noteB(B) {
        for (var j = B[2]; j <= Math.min(B[3], m - 1); j++) noteR(j, B[0], B[4] || B[1]);
      }
      function box2(x) {
        var ar = rowOf(x.a), br = rowOf(x.b), ac = colOf(x.a), bc = colOf(x.b);
        return ar < 0 || br < 0 || ac < 0 || bc < 0 ? null : [Math.min(ar, br), Math.max(ar, br), Math.min(ac, bc), Math.max(ac, bc)];
      }
      function dayAt(r, c) {
        var q = get(r, c);
        if (!q || typeof q !== "string" && !q.t && typeof q.fm !== "string") return !!dayWay(r, c);
        if (typeof q === "string") return false;
        if (q.nf) return q.nf.k === "date";
        if (typeof q.fm !== "string" || q.ff) return false;
        return days ? !!(val.get(r * m + c) || {}).w : !!like(fmTree(q.fm));
      }
      function bareAt(r, c) {
        var q = get(r, c), k = (typeof q === "string" ? q : q.t || typeof q.fm === "string") ? (val.get(r * m + c) || {}).k : liesOver(r, c, true), x = k && val.get(k.i);
        return !!x && !!x.ar && (x.ar.g[r - k.r] || [])[c - k.c] === null;
      }
      function inR(r, c, known) {
        var v = one(r, c, known);
        return (v === "" || isE(v) && v.e !== "#CYCLE!") && S0.quiet && S0.quiet(c) ? null : v;
      }
      function range(x) {
        var B = boxOf(x);
        if (!B) return fE("#REF!");
        var r0 = B[0], r1 = B[1], c0 = B[2], c1 = B[3], i, j;
        if (x.loose && (r1 >= n2 || c1 >= m)) return past(B);
        if (c1 >= m) return fE("#REF!");
        noteB(B);
        if (r1 >= n2) return fE("#REF!");
        if (r1 < r0) {
          for (i = [], j = c0; j <= c1; j++) i.push(null);
          return { g: [i] };
        }
        var wide = (r1 - r0 + 1) * (c1 - c0 + 1) >= WIDE, key = wide ? r0 + "," + r1 + "," + c0 + "," + c1 : "", had = wide ? rg.get(key) : null;
        if (had) return had.v;
        var g = [], was = cur, fig = false, v;
        cur = -1;
        if (may().n) settle(r0, r1, c0, c1);
        i = 0;
        try {
          for (i = r0; i <= r1; i++) {
            var row = [];
            for (j = c0; j <= c1; j++) {
              v = inR(i, j, true);
              if (!fig && typeof v === "number" && !dayAt(i, j) && !(v === 0 && may().n && bareAt(i, j))) fig = true;
              row.push(v);
            }
            g.push(row);
          }
        } finally {
          cur = was;
        }
        var out = own ? { g: g, fig: fig, own: 1, pl: [r0, c0] } : { g: g, fig: fig, pl: [r0, c0] };
        out.tx = function(i2, j2) {
          return wordy(r0 + i2, c0 + j2);
        };
        if (wide && rg.size < HOLD) rg.set(key, { v: out, b: [[r0, r1, c0, c1]] });
        return out;
      }
      function past(B) {
        var r0 = B[0], c0 = B[2], z = Math.min(B[1], n2 - 1), y = Math.min(B[3], m - 1), on2 = z >= r0 && y >= c0, key = "+" + r0 + "," + B[1] + "," + c0 + "," + B[3], had = rg.get(key), q;
        noteB(B);
        if (had) return had.v;
        q = on2 ? range({ a: held(r0, c0), b: held(z, y) }) : { g: [] };
        if (isE(q)) return q;
        q = fWider(q, B[1] - r0 + 1, B[3] - c0 + 1);
        if (rg.size < HOLD) rg.set(key, { v: q, b: [[r0, B[1], c0, B[3]]] });
        return q;
      }
      function held(r, c) {
        return { k: "ref", r: r, c: c, ar: true, ac: true };
      }
      function nameOf1(n1) {
        for (var e = env; e; e = e.up) if (e.n === n1) return e.x;
        return null;
      }
      function bound(x) {
        if (x.k === "nm") return nameOf1(x.n) || { k: "err", v: "#NAME?" };
        if (x.k === "nil") return { k: "is", v: null };
        if (x.k === "ref" || x.k === "rng" || x.k === "far" || x.k === "span" || x.k === "fn" && REFS[x.n]) {
          x = real(x);
          if (x.k !== "fn") return x;
        }
        var v = ev(x), w = false;
        if (v && v.lam) return { k: "is", v: v };
        if (typeof v === "number" || isR(v)) w = like(x);
        return { k: "is", v: v, w: w };
      }
      function let1(x) {
        var A = x.args, was1 = env, i, v;
        if (A.length % 2 === 0) return fE("#ERROR!", ["last"]);
        try {
          for (i = 0; i + 1 < A.length; i += 2) env = { n: A[i].n, x: bound(A[i + 1]), up: env };
          v = ev(A[i]);
          if (typeof v === "number" || isR(v)) LW.set(x, like(A[i]));
          return v;
        } finally {
          env = was1;
        }
      }
      function lam1(x) {
        var v = fE("#CALC!", ["lambda"]), A = x.args;
        v.lam = x.k === "eta" ? { nat: x.n } : { ps: A.slice(0, -1), body: A[A.length - 1], env: env };
        return v;
      }
      function call1(f, A, want) {
        var L = f && f.lam, was1 = env, e, i, v;
        if (!L) return isE(f) ? f : fE("#VALUE!", ["nofn"]);
        if (L.nat) {
          v = ev({ k: "fn", n: L.nat, args: A });
          if (want && typeof v === "number") wayTo(want, !!KEEPDAY[L.nat] && A.every(function(y) {
            return y.k === "is" && (isR(y.v) ? dayIn(y.v) : like(y));
          }));
          return v;
        }
        if (A.length > L.ps.length || L.ps.slice(A.length).some(function(q) {
          return !q.opt;
        })) return fE("#VALUE!", ["called", L.ps.length, A.length]);
        if (calls > MOST_CALLS) throw { turns: 1 };
        e = L.env;
        for (i = 0; i < L.ps.length; i++) e = { n: L.ps[i].n, x: A[i] || { k: "nil", om: 1 }, up: e };
        calls++;
        env = e;
        try {
          v = ev(L.body);
          if (want && (typeof v === "number" || isR(v))) wayTo(want, like(L.body));
          return v;
        } finally {
          env = was1;
          calls--;
        }
      }
      function wayTo(want, w) {
        if (want.k) LW.set(want, w);
        else want.w = w;
      }
      function callOf(x) {
        var f = x.f.k === "nm" ? (nameOf1(x.f.n) || {}).v : ev(x.f);
        return call1(f, x.args.map(function(y) {
          return y.k === "nil" ? y : bound(y);
        }), x);
      }
      function endOf(x) {
        var y = x, v, B, r, c;
        if (x.k === "fn" && REFS[x.n]) y = real(x);
        if (y.k === "err") return y;
        B = boxAt(y);
        if (B) return B;
        if (y.k === "span") return endOf(real(y));
        if (y.k !== "fn") return null;
        y = realArgs(y);
        if (y.n === "INDEX") {
          B = boxAt(y.args[0]);
          if (!B) return null;
          r = fInt(fOne(ev(y.args[1] || { k: "nil" })));
          c = y.args[2] ? fInt(fOne(ev(y.args[2]))) : null;
          if (isE(r) || isE(c)) return isE(r) ? r : c;
          if (c === null) {
            if (B[0] === B[1] && B[3] > B[2]) {
              c = r;
              r = 1;
            } else c = 1;
          }
          if (r < 0 || c < 0 || r > B[1] - B[0] + 1 || c > B[3] - B[2] + 1) return fE("#REF!");
          return [r ? B[0] + r - 1 : B[0], r ? B[0] + r - 1 : B[1], c ? B[2] + c - 1 : B[2], c ? B[2] + c - 1 : B[3]];
        }
        B = boxAt(y.args[2] || { k: "nil" });
        if (!B) return null;
        r = B[0] < B[1];
        v = { g: [] };
        for (c = r ? B[0] : B[2]; c <= (r ? B[1] : B[3]); c++) {
          if (r) v.g.push([c + 1]);
          else (v.g[0] = v.g[0] || []).push(c + 1);
        }
        v = fTop(ev({ k: "fn", n: "XLOOKUP", args: y.args.slice(0, 2).concat([{ k: "is", v: v }], y.args.slice(3)) }));
        return typeof v !== "number" ? isE(v) ? v : fE("#REF!") : r ? [v - 1, v - 1, B[2], B[3]] : [B[0], B[1], v - 1, v - 1];
      }
      function spanned(x) {
        var a = endOf(x.a), b = endOf(x.b), no = isE(a) || a && a.k === "err" ? a : isE(b) || b && b.k === "err" ? b : null;
        if (no) return no.k === "err" ? no : { k: "err", v: no.e, q: no.q };
        if (!a || !b) return { k: "err", v: "#REF!" };
        return { k: "rng", a: held(Math.min(a[0], b[0]), Math.min(a[2], b[2])), b: held(Math.max(a[1], b[1]), Math.max(a[3], b[3])) };
      }
      function real(x) {
        if (x && x.k === "nm") return nameOf1(x.n) || { k: "err", v: "#NAME?" };
        if (x && x.k === "span") return spanned(x);
        if (x && x.hash) return whole1(x);
        if (!x || x.k !== "fn" || !REFS[x.n]) return x;
        var F = FNS[x.n], y;
        if (F[6] === "later") return F[2]();
        if (x.args.length < F[0] || x.args.length > F[1]) return x;
        y = F[6](x.args, ev, T);
        return isE(y) ? { k: "err", v: y.e, why: y.why } : y;
      }
      function whole1(x) {
        var r = rowOf(x), c = colOf(x), v = at2(r, c), y = val.get(r * m + c);
        if (isE(v) && !(y && y.box)) return { k: "err", v: v.e, why: v.why, q: v.q };
        if (!y || !y.k) return { k: "err", v: "#REF!", q: ["hash", r, c] };
        return y.box ? { k: "rng", a: held(r, c), b: held(r + y.box[0] - 1, c + y.box[1] - 1) } : { k: "rng", a: held(r, c), b: held(r, c) };
      }
      var PART = { IF: 1, IFS: 1, IFERROR: 1, IFNA: 1, SWITCH: 1, CHOOSE: 1 };
      function realArgs(x) {
        if (x.rf === void 0) x.rf = x.args.some(function(y) {
          return y.k === "nm" || !PART[x.n] && (y.hash === 1 || y.k === "span" || y.k === "fn" && REFS[y.n] === 1);
        });
        return x.rf ? { k: "fn", n: x.n, args: x.args.map(real) } : x;
      }
      function die() {
        var d = S0.dice ? S0.dice() : 1, k, a, b;
        if (cur >= 0 && dice[dice.length - 1] !== curId) dice.push(cur, curId);
        if (d === null) {
          if (stay) throw { stay: 1 };
          d = 1;
        }
        k = ++rolls;
        a = fStir(fStir(fStir(d >>> 0, pr + 1), pc + 1), k);
        b = fStir(a, k + 77);
        return ((a >>> 5) * 67108864 + (b >>> 6)) / 9007199254740992;
      }
      function raw1(r, c) {
        if (r < n2 && c < m) note1(r * m + c);
        var q = get(r, c);
        return typeof q !== "string" && typeof q.fm === "string" ? { fm: q.sh ? fmShift(q.fm, q.sh[0], q.sh[1]) : q.fm } : { fm: "" };
      }
      function running(x) {
        var a = x.args[0];
        if (x.n !== "SUM" || x.args.length !== 1 || a.k !== "rng" || a.a.all || !a.a.ar || a.b.ar) return null;
        var B = boxOf(a);
        if (!B || B[2] !== B[3] || B[1] >= n2 || B[3] >= m || rowOf(a.b) < rowOf(a.a)) return null;
        var c = B[2], key = c + "," + B[0], q = run.get(key), was = cur, v;
        noteR(c, B[0], B[1]);
        if (!q) run.set(key, q = { c: c, r0: B[0], v: [], bad: -1, e: null });
        if (q.unit) return null;
        cur = -1;
        try {
          while (q.v.length <= B[1] - B[0] && q.bad < 0) {
            v = inR(B[0] + q.v.length, c);
            if (isE(v)) {
              q.bad = q.v.length;
              q.e = v;
            } else if (own && typeof v === "string" && fUnit(v)) {
              q.unit = 1;
              break;
            } else q.v.push((q.v.length ? q.v[q.v.length - 1] : 0) + (typeof v === "number" ? v : 0));
          }
        } finally {
          cur = was;
        }
        if (q.unit) return null;
        return q.bad >= 0 && q.bad <= B[1] - B[0] ? q.e : q.v[B[1] - B[0]];
      }
      function parts(x) {
        var L = [], ok = true, walk = function(y) {
          if (y.k === "op") {
            L.push("(" + y.o);
            walk(y.a);
            walk(y.b);
            L.push(")");
          } else if (y.k === "neg" || y.k === "pct") {
            L.push(y.k);
            walk(y.a);
          } else if (y.k !== "rng" && y.k !== "n" && y.k !== "s" && y.k !== "b" && y.k !== "nil" && y.k !== "far" && y.k !== "arr") ok = false;
          else L.push(y);
        };
        x.args.forEach(function(y) {
          walk(y);
          L.push(",");
        });
        return ok ? L : null;
      }
      function rangesOf(x, k) {
        return (CELLWISE[x.n] ? parts(x) : x.args).filter(function(y) {
          return y.k === k;
        });
      }
      function many(x) {
        var F;
        if (x.hash) return ev(x);
        if (x.k === "op") {
          F = [many(x.a), many(x.b)];
          return fEachOf(F, function(L, i, j) {
            return opAt(x, F, L, i, j);
          });
        }
        if (x.k === "neg" || x.k === "pct") return fEachOf([many(x.a)], function(L) {
          var a = fNum(L[0]);
          return isE(a) ? a : x.k === "neg" ? -a : a / 100;
        });
        if (x.k === "fn") x = REFS[x.n] ? real(x) : realArgs(x);
        F = x.k === "fn" && Object.prototype.hasOwnProperty.call(FNS, x.n) ? FNS[x.n] : null;
        if (F && (x.n === "ROW" || x.n === "COLUMN") && x.args.length === 1) return lines(x.args[0], x.n === "ROW" ? 0 : 2);
        if (!F || !fSingle(x.n, F) || x.args.length < F[0] || x.args.length > F[1]) return ev(x);
        return fEachOf(x.args.map(function(y, i) {
          var v = many(y);
          return i || !KINDOF[x.n] ? v : told(y, v);
        }), function(L) {
          if (F[3] !== "is") {
            for (var i = 0; i < L.length; i++) if (isE(L[i])) return L[i];
          }
          return F[2](L, ev);
        });
      }
      function nameAt(y, s, v, i, j) {
        if (typeof s !== "string" || !/\d/.test(s)) return false;
        if (isR(v)) return !!v.tx && v.tx(fHigh1(v) === 1 ? 0 : i, fWide1(v) === 1 ? 0 : j);
        if (y.k === "nm") y = nameOf1(y.n) || y;
        return y.k === "ref" && wordy(rowOf(y), colOf(y));
      }
      function wordy(r, c) {
        var q = get(r, c);
        return typeof q !== "string" && (q.nf || {}).k === "text" || !!own && r < ends[0];
      }
      function opAt(x, V, L, i, j) {
        return CMPS[x.o] === 1 && (typeof L[0] === "string" || typeof L[1] === "string") ? fOpAt(x, L[0], L[1], nameAt(x.a, L[0], V[0], i, j), nameAt(x.b, L[1], V[1], i, j)) : fOp(x.o, L[0], L[1]);
      }
      function boxAt(x) {
        return x.k === "rng" ? boxOf(x) : x.k === "ref" ? boxOf({ a: x, b: x }) : null;
      }
      function aside(x, fn) {
        if (x.k !== "fn" || x.n !== "HSTACK" || !x.args.length || !x.args.every(boxAt)) return null;
        var L = x.args.map(fn), e = L.filter(isE)[0];
        if (e) return e;
        return { own: L[0].own, g: (L[0].core || L[0].g).map(function(row, r) {
          return L.reduce(function(s, v) {
            return s.concat((v.core || v.g)[r]);
          }, []);
        }) };
      }
      function lines(x, k) {
        var B = boxAt(x), g = [], i;
        if (!B) return x.k === "err" ? fE(x.v) : x.k === "ref" || x.k === "rng" ? fE("#REF!") : fE("#VALUE!");
        if (k) {
          g.push([]);
          for (i = B[2]; i <= B[3]; i++) g[0].push(i + 1);
        } else for (i = B[0]; i <= B[1]; i++) g.push([i + 1]);
        return { g: g };
      }
      var SUBS = ["AVERAGE", "COUNT", "COUNTA", "MAX", "MIN", "PRODUCT", "STDEV", "STDEVP", "SUM", "VAR", "VARP"];
      function eye() {
        if (cur >= 0) eyes.push(cur, curId);
      }
      function isSub(r, c, too) {
        var q = get(r, c);
        return typeof q !== "string" && typeof q.fm === "string" && !q.ff && (too ? TOTALS : /subtotal\s*\(/i).test(q.fm);
      }
      function seen1(x, hide, totals, errors) {
        var B = boxAt(x), v, key, q;
        eye();
        if (!B && (v = aside(x, function(y) {
          return seen1(y, hide, totals, errors);
        }))) return hide || totals || errors ? v : ev(x);
        if (!B && x.k !== "far") return null;
        if (!B) {
          v = ev(x);
          return isE(v) || !errors ? isR(v) || isE(v) ? v : { g: [[v]] } : { g: (isR(v) ? v.core || v.g : [[v]]).map(function(r) {
            return r.map(function(y) {
              return isE(y) ? null : y;
            });
          }) };
        }
        v = ev(x);
        if (isE(v) && x.k === "rng") return v;
        if (!isR(v)) v = { g: [[v]] };
        if (!hide && !totals && !errors) return v;
        key = "g" + (hide ? 1 : 0) + (totals ? 1 : 0) + (errors ? 1 : 0);
        if (v[key] && v[key].now === turned) return v[key];
        LOOKED += (v.core || v.g).length;
        q = { own: v.own, now: turned, g: (v.core || v.g).map(function(row, r) {
          return hide && S0.left && B[0] + r < n2 && S0.left(B[0] + r) ? [] : row.map(function(y, c) {
            return errors && isE(y) || totals && isSub(B[0] + r, B[2] + c, true) ? null : y;
          });
        }) };
        return v[key] = q;
      }
      function pairAt() {
        return S0.pair && cur >= 0 ? S0.pair(Math.floor(cur / m), cur % m) : null;
      }
      function paired(two, r0, r1) {
        var L = two.map(function(c) {
          var v = range({ k: "rng", a: held(r0, c), b: held(r1, c) }), D = isE(v) ? null : fHours(v) || v;
          return !D ? [] : (D.core || D.g).map(function(row) {
            return D === v ? fFig(v, row[0]) : row[0];
          });
        });
        return L[0].map(function(x, i) {
          return typeof x === "number" && typeof L[1][i] === "number" && L[1][i] !== 0;
        });
      }
      function sub(A) {
        var k = fInt(fOne(ev(A[0]))), hand = k > 100, F, L = [], i, B, v;
        if (isE(k)) return k;
        F = SUBS[(hand ? k - 100 : k) - 1];
        if (!F) return fE("#VALUE!");
        eye();
        var foot = S0.passes && cur >= 0 ? S0.passes(Math.floor(cur / m), cur % m) : null;
        var two = pairAt(), part = function(x) {
          var B2 = boxAt(x), v2, on2;
          if (!B2) {
            v2 = aside(x, part) || ev(x);
            return isE(v2) || x.k === "far" || x.k === "fn" && x.n === "HSTACK" && x.args.every(boxAt) ? v2 : fE("#VALUE!");
          }
          v2 = x.k === "rng" ? range(x) : x.loose ? ev(x) : at2(B2[0], B2[2]);
          if (isE(v2) && x.k === "rng") return v2;
          if (!isR(v2)) v2 = { g: [[v2]] };
          if ((v2.core || v2.g).length >= WIDE) LOOKED += (v2.core || v2.g).length;
          on2 = two ? paired(two, B2[0], B2[1]) : null;
          return { own: v2.own, g: (v2.core || v2.g).map(function(row, r) {
            if (on2 && !on2[r]) return [];
            var out = S0.left && B2[0] + r < n2 ? S0.left(B2[0] + r) : 0;
            return out === 1 || hand && out || foot && foot(B2[0] + r) ? [] : row.map(function(x2, c) {
              return isSub(B2[0] + r, B2[2] + c) ? null : x2;
            });
          }) };
        };
        for (i = 1; i < A.length; i++) {
          v = part(A[i]);
          if (isE(v)) return v;
          L.push(v);
        }
        return FNS[F][2](L);
      }
      function prod(A) {
        var out = asked(A), L, n3, m2, i, j, z, p, v, sum = 0;
        if (out !== null) return out;
        L = A.map(many);
        for (z = 0; z < L.length; z++) {
          if (isE(L[z])) return L[z];
          L[z] = !isR(L[z]) ? { g: [[L[z]]] } : fHours(L[z]) || L[z];
        }
        n3 = L[0].g.length;
        m2 = L[0].g[0].length;
        if (L.some(function(q) {
          return q.g.length !== n3 || q.g[0].length !== m2;
        })) return fE("#VALUE!");
        LOOKED += n3 * m2;
        for (i = 0; i < n3; i++) for (j = 0; j < m2; j++) {
          for (p = 1, z = 0; z < L.length; z++) {
            v = L[z].g[i][j];
            if (isE(v)) return v;
            p *= typeof v === "number" ? v : 0;
          }
          sum += p;
        }
        return sum;
      }
      function asked(A) {
        var Q = [], K = [], ok = true, by1n = 1, wide = function(x) {
          return x.k === "rng" || x.k === "far";
        }, n3, had, sig, i, z, R, v, p, key;
        var take = function(x, strict) {
          if (x.k === "op" && x.o === "*") {
            take(x.a, true);
            take(x.b, true);
            return;
          }
          if (x.k === "neg" && x.a.k === "neg") {
            take(x.a.a, true);
            return;
          }
          if (x.k === "op" && x.o === "=" && strict && wide(x.a) !== wide(x.b)) {
            v = wide(x.a) ? x.b : x.a;
            if (/^(ref|n|s|b)$/.test(v.k)) {
              Q.push({ x: wide(x.a) ? x.a : x.b, by: v });
              return;
            }
          }
          if (wide(x)) Q.push({ x: x, strict: strict });
          else if (x.k === "n" && strict) by1n *= x.v;
          else ok = false;
        };
        A.forEach(function(x) {
          take(x, false);
        });
        if (!ok || !Q.some(function(q) {
          return q.by;
        })) return null;
        R = Q.map(function(q) {
          var v2 = wide(q.x) && q.x.k === "rng" ? range(q.x) : farRange(q.x);
          return !q.by && fHours(v2) || v2;
        });
        n3 = isR(R[0]) ? R[0].g.length : 0;
        if (n3 < WIDE || R.some(function(r) {
          return !isR(r) || r.g.length !== n3 || r.g[0].length !== 1;
        })) return null;
        for (i = 0; i < Q.length; i++) if (Q[i].by) {
          v = ev(Q[i].by);
          if (isE(v)) return v;
          K.push(v);
        }
        sig = Q.map(function(q) {
          return q.by ? "=" : q.strict ? "*" : ",";
        }).join("");
        had = (R[0].pd || (R[0].pd = [])).filter(function(e) {
          return e.sig === sig && e.R.every(function(r, z2) {
            return r === R[z2];
          });
        })[0];
        if (!had) {
          had = { sig: sig, R: R, m: /* @__PURE__ */ new Map(), e: null };
          if (R[0].pd.length > 5) R[0].pd.shift();
          R[0].pd.push(had);
          LOOKED += n3 * R.length;
        }
        if (had.at !== n3) {
          fWalk(had, n3, function(i2) {
            if (had.e) return;
            for (key = "", p = 1, z = 0; z < R.length; z++) {
              v = R[z].g[i2][0];
              if (isE(v)) {
                had.e = v;
                break;
              }
              if (Q[z].by) key += met(v) + "";
              else if (typeof v === "number") p *= v;
              else if (Q[z].strict) {
                v = fNum(v);
                if (isE(v)) {
                  had.e = v;
                  break;
                }
                p *= v;
              } else p = 0;
            }
            if (!had.e) had.m.set(key, (had.m.get(key) || 0) + p);
          });
        }
        if (had.e) return had.e;
        var keys = [""];
        K.forEach(function(v2, z2) {
          z2 = Q.filter(function(q) {
            return q.by;
          })[z2];
          z2 = alsoDay(R[Q.indexOf(z2)], v2, z2);
          var like2 = v2 === null ? ["", "n0", "s", "bfalse", "tfalse"] : v2 === 0 || v2 === "" || v2 === false ? [met(v2), ""] : [met(v2)];
          if (isT(v2)) like2.push("b" + v2.on, "s" + v2.w.toLowerCase());
          if (isT(v2) && !v2.on) like2.push("");
          if (typeof v2 === "boolean") like2.push("t" + v2);
          if (typeof v2 === "string" && isTF(v2)) like2.push("t" + v2.toLowerCase());
          like2 = like2.concat(z2);
          keys = [].concat.apply([], keys.map(function(k) {
            return like2.map(function(l) {
              return k + l + "";
            });
          }));
        });
        return by1n * keys.reduce(function(s, k) {
          return s + (had.m.get(k) || 0);
        }, 0);
      }
      function alsoDay(rg2, v, q) {
        var w = typeof v === "number" ? v : fWhen(v), L, o = { o: "=", a: q.x, b: q.by }, n1 = nameAt(q.by, v);
        if (w === null || n1) return [];
        if (!rg2.dl) {
          rg2.dl = { m: /* @__PURE__ */ new Map() };
          LOOKED += rg2.g.length;
        }
        if (rg2.dl.at !== rg2.g.length) fWalk(rg2.dl, rg2.g.length, function(i) {
          var x = rg2.g[i][0], k = typeof x !== "string" ? null : fWhen(x), l;
          if (k === null || rg2.tx && rg2.tx(i, 0)) return;
          k = f15(k);
          x = x.toLowerCase();
          l = rg2.dl.m.get(k);
          if (!l) rg2.dl.m.set(k, [x]);
          else if (l.indexOf(x) < 0) l.push(x);
        });
        L = (rg2.dl.m.get(f15(w)) || []).filter(function(x) {
          return x !== String(v).toLowerCase() && fOpAt(o, x, v, false, n1) === true;
        }).map(met);
        return typeof v === "string" && fOpAt(o, w, v, false, n1) === true ? L.concat(met(w)) : L;
      }
      function met(v) {
        return isT(v) ? "t" + v.on : v === null ? "" : typeof v === "number" ? "n" + (f15(v) || 0) : typeof v === "boolean" ? "b" + v : "s" + v.toLowerCase();
      }
      function cells(y, v) {
        if (isR(v) || !(y.k === "ref" || y.k === "far" && y.p && !y.p.b)) return v;
        var plain = y.k === "ref" && typeof v === "string" && wordy(rowOf(y), colOf(y));
        return { g: [[v]], cell: plain ? 0 : 1, tx: plain ? function() {
          return true;
        } : void 0, own: own && y.k === "ref" ? 1 : void 0 };
      }
      var T = { call: function(f, L, want, W) {
        return call1(f, L.map(function(v, i) {
          return { k: "is", v: v, w: W ? W[i] : false };
        }), want);
      }, pick: pick, days: daysOf, dayIn: dayIn, like: like, said: wayTo, many: many, cells: cells, name: nameAt, lines: lines, box: boxAt, at: function() {
        return [pr, pc];
      }, sub: sub, prod: prod, real: real, farBox: function(x) {
        return farHere(x).B;
      }, held: held, die: die, raw: raw1, far: farRange, own: function() {
        return own;
      }, web: function(u) {
        link = u;
      }, seen: seen1, tabs: tabs, size: function() {
        return [n2, m];
      } };
      function kept(x) {
        if (CLOCK[x.n] || !x.args.length) return "";
        var key = x.n, wide = false, L = CELLWISE[x.n] ? parts(x) : x.args, i, a;
        if (!L) return "";
        for (i = 0; i < L.length; i++) {
          a = L[i];
          if (typeof a === "string") {
            key += "|" + a;
            continue;
          }
          while (a.k === "neg" || a.k === "pct") {
            key += "|" + a.k;
            a = a.a;
            if (a.k !== "n") a = { k: "" };
          }
          if (a.k === "rng") {
            var B = boxOf(a);
            if (!B) return "";
            var r0 = B[0], r1 = B[1], c0 = B[2], c1 = B[3];
            if (r1 >= n2 || c1 >= m) return "";
            if ((r1 - r0 + 1) * (c1 - c0 + 1) >= WIDE) wide = true;
            key += "|" + r0 + "," + r1 + "," + c0 + "," + c1;
          } else if (a.k === "far") {
            wide = true;
            key += "|" + (a.p ? a.s + (a.w ? "~" + a.w : "") + farHere(a).c : farSay(a));
          } else if (a.k === "n" || a.k === "b") key += "|" + a.k + a.v;
          else if (a.k === "s") key += "|s" + a.v.length + ":" + a.v;
          else if (a.k === "nil") key += "|";
          else if (a.k === "arr") key += "|a" + JSON.stringify(a.g);
          else if (a.k === "fn" && a.n === "HSTACK" && (B = kept(a))) {
            wide = true;
            key += "|(" + B + ")";
          } else return "";
        }
        return wide ? key : "";
      }
      function kindOf1(t) {
        var d = fWhen(t);
        return d === null || isQ(t) ? null : d;
      }
      function told(y, v) {
        var from2 = y && y.k === "nm" ? nameOf1(y.n) || y : y, d;
        if (typeof v === "string") {
          if (!from2 || !(from2.k === "ref" || from2.k === "far" || from2.k === "one" || from2.k === "fn" && HANDS[from2.n] === 1) || (d = kindOf1(v)) === null) return v;
          return nameAt(y, v, v, 0, 0) ? v : d;
        }
        if (!isR(v) || from2 && from2.k !== "rng" && from2.k !== "far" && !v.pl) return v;
        if (v.td) return v.td;
        var any = false, g = (v.core || v.g).map(function(row, i) {
          return row.map(function(x, j) {
            var z = typeof x === "string" ? kindOf1(x) : null;
            if (z === null || v.tx && v.tx(i, j)) return x;
            any = true;
            return z;
          });
        });
        return v.td = !any ? v : v.core ? fWider({ g: g }, v.high, v.wide) : { g: g };
      }
      function ev(x) {
        evs++;
        try {
          return ev1(x);
        } finally {
          evs--;
        }
      }
      function ev1(x) {
        var k = x.k, a, b;
        if (k === "n" || k === "s" || k === "b" || k === "is") return x.v;
        if (k === "nil") return null;
        if (k === "err") return fE(x.v, x.q || null, x.why);
        if (k === "x") return fE("#REF!");
        if (k === "arr") return { g: x.g };
        if (k === "one") return mine1(x.a);
        if (k === "nm" || k === "span") return ev(real(x));
        if (k === "eta") return lam1(x);
        if (k === "call") return callOf(x);
        if (x.hash) return ev(whole1(x));
        if (k === "ref") {
          if (x.loose && (x.r >= n2 || x.c >= m)) {
            if (x.c < m) note1(x.r * m + x.c);
            return null;
          }
          return at2(rowOf(x), colOf(x));
        }
        if (k === "rng") return range(x);
        if (k === "far") {
          a = farRange(x);
          return x.p && !x.p.b && isR(a) ? a.g[0][0] : a;
        }
        if (k === "neg" || k === "pct") {
          a = fLone(ev(x.a));
          if (isR(a)) return fEach1([a], function(L) {
            var v = fNum(L[0]);
            return isE(v) ? v : k === "neg" ? -v : v / 100;
          });
          a = fNum(a);
          return isE(a) ? a : k === "neg" ? -a : a / 100;
        }
        if (k === "op") {
          a = fLone(ev(x.a));
          if (isE(a) && (x.wide === void 0 ? x.wide = fTimes(fSize(x.b, fRough)) > 1 : x.wide) === false) return a;
          b = fLone(ev(x.b));
          return isR(a) || isR(b) ? opDays(x, a, b, fEach1([a, b], function(L, i, j) {
            return opAt(x, [a, b], L, i, j);
          })) : opAt(x, [a, b], [a, b], 0, 0);
        }
        if (k === "fn") {
          var F = Object.prototype.hasOwnProperty.call(FNS, x.n) ? FNS[x.n] : null;
          if (!F) return fE("#NAME?");
          if (x.n === "LAMBDA" && x.args.length) return lam1(x);
          if (x.args.length < F[0]) return fE("#ERROR!", ["few", x.n, F[0]]);
          if (x.args.length > F[1]) return fE("#ERROR!", ["many", x.n, F[1]]);
          if (REFS[x.n]) return ev(real(x));
          if (x.n === "LET") return let1(x);
          var x00 = x;
          x = realArgs(x);
          var sum = running(x);
          if (sum !== null) return sum;
          var key = kept(x), had, out, ways = null, two = x.n === "SUBTOTAL" ? pairAt() : null;
          if (key && ASWAS) key = "b" + key;
          if (key && two) key = "/" + two + "/" + key;
          had = key ? agg.get(key) : null;
          if (had) {
            rangesOf(x, "rng").forEach(function(y) {
              noteB(boxOf(y));
            });
            if (had.far) rangesOf(x, "far").forEach(farNote);
            if (EYED[x.n]) eye();
            if (had.ways) had.ways.forEach(function(q) {
              LW.set(q[0], q[1]);
            });
            return had.v;
          }
          try {
            if (F[3] === "lazy") out = F[2](x.args, ev, T, x00);
            else {
              var A = x.args.map(ev), up = null;
              if (KINDOF[x.n]) A[0] = told(x.args[0], A[0]);
              var run1 = function(A2) {
                var z, bad = null;
                if (F[3] !== "raw" && F[3] !== "is") {
                  for (z = 0; z < A2.length && !bad; z++) {
                    if (isE(A2[z])) {
                      bad = A2[z];
                      break;
                    }
                    if (!isR(A2[z]) || fSingle(x.n, F)) {
                      A2[z] = fOne(A2[z]);
                      if (isE(A2[z])) bad = A2[z];
                    }
                  }
                }
                return bad || F[2](A2, ev, T, x00);
              };
              x.args.forEach(function(y, i) {
                if (fTakes(x.n, i)) A[i] = cells(y, A[i]);
                else if (!ASWAS && isR(A[i]) && fLifts(x.n, i, F)) {
                  A[i] = fLone(A[i]);
                  if (isR(A[i])) (up = up || []).push(i);
                }
              });
              if (FILLED[x.n]) x.args.forEach(function(y, i) {
                var q = A[i], w;
                if (isR(q) && !q.wd && !q.pl && (y.k === "op" || y.k === "fn" || y.k === "nm" || y.k === "call") && (w = like(y))) q.wd = function() {
                  return w;
                };
              });
              if (KEEPDAY[x.n]) x00.args.forEach(function(y, i) {
                if (!y.hash && (y.k !== "fn" || FAMILY[y.n])) return;
                var w = isR(A[i]) && dayIn(A[i]);
                if (w) (ways = ways || []).push([y, w]);
                else LW.delete(y);
              });
              if (ways) ways.forEach(function(q) {
                LW.set(q[0], q[1]);
              });
              out = up ? fEachOf(up.map(function(i) {
                return A[i];
              }), function(L) {
                var B = A.slice();
                up.forEach(function(i, z) {
                  B[i] = L[z];
                });
                return fTop(run1(B));
              }) : run1(A);
            }
          } catch (e) {
            if (!e || !e.over) throw e;
            out = fE("#NUM!", null, OVER);
          }
          if (key && agg.size < HOLD) agg.set(key, { v: out, b: rangesOf(x, "rng").map(boxOf).concat(two ? two.map(function(c) {
            return [0, n2 - 1, c, c];
          }) : []), far: rangesOf(x, "far").length > 0, eye: EYED[x.n] === 1, ways: ways });
          return out;
        }
        return fE("#ERROR!");
      }
      function mine1(x) {
        x = real(x);
        var B = x.k === "rng" ? boxOf(x) : null, F1 = x.k === "far" && x.p && x.p.b ? farHere(x).B : null, v, r, c, b = B || F1;
        if (x.k === "rng" && !B) return fE("#REF!");
        if (!b) {
          v = ev(x);
          return fTop(v);
        }
        r = b[0] === b[1] ? b[0] : pr;
        c = b[2] === b[3] ? b[2] : pc;
        if (r < b[0] || r > b[1] || c < b[2] || c > b[3]) return fE("#VALUE!", ["mine"]);
        if (B) return at2(r, c);
        v = farRange(x);
        return isR(v) ? (v.g[r - b[0]] || [])[c - b[2]] || null : v;
      }
      function ask2(r, c) {
        farNow();
        if (!(r >= 0 && r < n2 && c >= 0 && c < m)) return null;
        var cell = get(r, c);
        if (typeof cell === "string" || typeof cell.fm !== "string" || cell.ff) return null;
        var i = r * m + c, x = val.get(i);
        for (var t1 = 0; !x && t1 < 9; t1++) {
          cur = -1;
          deep = 0;
          evs = 0;
          dr = dc = 0;
          need(r, c);
          if (owed.length) after();
          x = val.get(i);
        }
        if (!x) return { v: fE("#CYCLE!"), t: "#CYCLE!" };
        if (x.t === null && x.box) x.t = wordsOf(x.k, r, c, x.v);
        if (x.t === null) x.t = x.w && typeof x.v === "number" ? fDayWords(x.v, x.w) : fWords(x.v, cell);
        return isT(x.v) ? Object.assign({}, x, { v: x.v.w }) : x;
      }
      function over1(r, c) {
        farNow();
        if (!(r >= 0 && r < n2 && c >= 0 && c < m) || !may().n) return null;
        var q = get(r, c), k, v, x, t1;
        if (typeof q === "string" ? q : q.t || typeof q.fm === "string") return null;
        for (t1 = 0; t1 < 9; t1++) {
          cur = -1;
          deep = 0;
          evs = 0;
          dr = dc = 0;
          k = whole(function() {
            return liesOver(r, c);
          });
          if (!owed.length) break;
          after();
        }
        if (!k) return null;
        v = pieceOf(k, r, c);
        x = val.get(k.i);
        t1 = { v: isT(v) ? v.w : v, t: wordsOf(k, r, c, v), at: [k.r, k.c] };
        if (x.aw) t1.aw = x.aw;
        return t1;
      }
      function lying(near, cols) {
        farNow();
        if (!may().n) return [];
        var out = [];
        may().by.forEach(function(e, c) {
          if (cols && (c > cols[1] || c + e.w <= cols[0])) return;
          var lo = 0, hi = near ? e.l.length : 0, mid, k, x;
          while (lo < hi) {
            mid = lo + hi >> 1;
            if (e.l[mid].r + e.h <= near[0]) lo = mid + 1;
            else hi = mid;
          }
          for (; lo < e.l.length && (!near || e.l[lo].r <= near[1]); lo++) {
            k = e.l[lo];
            if (near && k.r + k.h <= near[0]) continue;
            x = val.get(k.i) || (ask2(k.r, k.c), val.get(k.i));
            if (x && x.box) out.push([k.r, k.c, x.box[0], x.box[1]]);
          }
        });
        return out;
      }
      function touch(boxes) {
        var todo = (boxes || []).map(function(b2) {
          return [b2.r0, b2.r1, b2.c0, b2.c1];
        }), gone = 0, work = 0, D = dice;
        if (D.length && todo.length) {
          dice = [];
          for (var y = 0; y < D.length; y += 2) {
            var z = val.get(D[y]), zr = Math.floor(D[y] / m);
            if (z && z.id === D[y + 1]) todo.push([zr, zr, D[y] - zr * m, D[y] - zr * m]);
          }
        }
        function drop(i, id) {
          var x2 = val.get(i), f;
          if (!x2 || x2.id !== id) return;
          val.delete(i);
          f = forget(i, x2);
          if (f) todo.push(f);
          var r2 = Math.floor(i / m), c2 = i - r2 * m;
          gone += lost(c2);
          todo.push([r2, r2, c2, c2]);
        }
        function over(L2, b2) {
          for (var k2 = 0; k2 < L2.length; k2++) if (L2[k2][0] <= b2[1] && L2[k2][1] >= b2[0] && L2[k2][2] <= b2[3] && L2[k2][3] >= b2[2]) return true;
          return false;
        }
        function out(i, c2) {
          var x2 = val.get(i), f;
          if (!x2) return;
          val.delete(i);
          gone += lost(c2);
          f = forget(i, x2);
          if (f) todo.push(f);
        }
        todo.slice().forEach(function(b2) {
          may().by.forEach(function(e, c3) {
            if (c3 < b2[2] || c3 > b2[3]) return;
            var lo = 0, hi = e.l.length, mid;
            while (lo < hi) {
              mid = lo + hi >> 1;
              if (e.l[mid].r < b2[0]) lo = mid + 1;
              else hi = mid;
            }
            for (; lo < e.l.length && e.l[lo].r <= b2[1]; lo++) {
              work++;
              todo.push(reachOf(e.l[lo]));
            }
          });
          if ((b2[1] - b2[0] + 1) * (b2[3] - b2[2] + 1) <= val.size) {
            for (var r2 = b2[0]; r2 <= b2[1]; r2++) for (var c2 = b2[2]; c2 <= b2[3]; c2++) out(r2 * m + c2, c2);
          } else {
            var mine = [];
            val.forEach(function(x2, i) {
              var r1 = Math.floor(i / m), c1 = i - r1 * m;
              if (r1 >= b2[0] && r1 <= b2[1] && c1 >= b2[2] && c1 <= b2[3]) mine.push(i);
            });
            mine.forEach(function(i) {
              out(i, i % m);
            });
          }
        });
        while (todo.length) {
          var b = todo.pop(), c, k, L, w;
          if (work > 4e6) {
            gone += val.size;
            wipe();
            return gone;
          }
          if (by1.size) {
            if ((b[1] - b[0] + 1) * (b[3] - b[2] + 1) <= by1.size) {
              for (var r = b[0]; r <= b[1]; r++) for (c = b[2]; c <= b[3]; c++) {
                L = by1.get(r * m + c);
                work++;
                if (L) {
                  by1.delete(r * m + c);
                  for (k = 0; k < L.length; k += 2) drop(L[k], L[k + 1]);
                }
              }
            } else {
              var hit = [];
              by1.forEach(function(L1, i) {
                var r1 = Math.floor(i / m), c1 = i - r1 * m;
                if (r1 >= b[0] && r1 <= b[1] && c1 >= b[2] && c1 <= b[3]) hit.push(i);
              });
              work += by1.size;
              hit.forEach(function(i) {
                var L1 = by1.get(i);
                by1.delete(i);
                for (var q = 0; q < L1.length; q += 2) drop(L1[q], L1[q + 1]);
              });
            }
          }
          for (c = b[2]; c <= b[3]; c++) {
            L = byR[c];
            if (!L || !L.length) continue;
            w = 0;
            work += L.length / 4;
            for (k = 0; k < L.length; k += 4) {
              var x = val.get(L[k + 2]);
              if (!x || x.id !== L[k + 3]) continue;
              if (L[k] <= b[1] && L[k + 1] >= b[0]) {
                drop(L[k + 2], L[k + 3]);
                continue;
              }
              L[w] = L[k];
              L[w + 1] = L[k + 1];
              L[w + 2] = L[k + 2];
              L[w + 3] = L[k + 3];
              w += 4;
            }
            L.length = w;
          }
          if (rg.size) rg.forEach(function(e, key) {
            if (over(e.b, b)) rg.delete(key);
          });
          if (agg.size) agg.forEach(function(e, key) {
            if (over(e.b, b)) agg.delete(key);
          });
          run.forEach(function(q) {
            if (q.c < b[2] || q.c > b[3] || b[1] < q.r0) return;
            var k2 = Math.max(0, b[0] - q.r0);
            if (q.v.length > k2) q.v.length = k2;
            if (q.bad >= k2) q.bad = -1;
          });
          work += rg.size + agg.size + run.size;
        }
        return gone;
      }
      function looked() {
        var L = eyes, b = [], i, x, r;
        eyes = [];
        agg.forEach(function(e, key) {
          if (e.eye) agg.delete(key);
        });
        for (i = 0; i < L.length; i += 2) {
          x = val.get(L[i]);
          r = Math.floor(L[i] / m);
          if (x && x.id === L[i + 1]) b.push({ r0: r, r1: r, c0: L[i] - r * m, c1: L[i] - r * m });
        }
        if (b.length > 500) wipe();
        else if (b.length) touch(b);
      }
      function whole(fn) {
        for (; ; ) {
          try {
            return fn();
          } catch (e) {
            if (!e || !e.deep) throw e;
            deep = 0;
            evs = 0;
            need(e.deep[0], e.deep[1]);
          }
        }
      }
      var LONE1 = false;
      function loneWay(v) {
        return isR(v) && v.wd && !v.core && fHigh1(v) === 1 && fWide1(v) === 1 && typeof v.g[0][0] === "number" ? v.wd(0, 0) || false : false;
      }
      function tried(x) {
        var v = ev(x);
        LONE1 = loneWay(v);
        return x.k === "fn" && (x.n === "ROW" || x.n === "COLUMN") ? fTop(v) : fLone(v);
      }
      function afresh(text, r, c, nf) {
        var S1 = Object.assign({}, S0, { at: function(a, b) {
          return a === r && b === c ? { t: "", fm: text, nf: nf || void 0, fa: 1 } : S0.at(a, b);
        }, fills: function() {
          return (S0.fills ? S0.fills() : []).filter(function(p) {
            return p[0] !== r || p[1] !== c;
          }).concat(fmWide(text) ? [[r, c]] : []);
        }, taken: null }), K = fmLive(S1), x = K.at(r, c), out, q, j;
        if (!x) return { aw: "", v: "", t: "" };
        out = { aw: x.aw || "", v: x.v, t: x.t };
        if (isE(x.v) && x.v.q && x.v.e === "#SPILL!") out.no = x.v;
        if (x.box) {
          out.box = x.box;
          out.rows = [];
          for (q = 0; q < Math.min(x.box[0], TRIED); q++) {
            out.rows.push([]);
            for (j = 0; j < Math.min(x.box[1], 50); j++) out.rows[q].push(q || j ? K.over(r + q, c + j).t : x.t);
          }
        }
        return out;
      }
      function trial(text, r, c, nf) {
        farNow();
        if (may().n && CD.of.get(r * m + c)) return afresh(text, r, c, nf);
        var i = r * m + c, was = val.get(i), v, cell = { t: "", fm: text, nf: nf || void 0, fa: 1 }, real2 = get, own2 = false, aw = "", w = false, ar = null, no, x0;
        cur = -1;
        deep = 0;
        evs = 0;
        dr = dc = 0;
        pr = r;
        pc = c;
        rolls = 0;
        stay = false;
        val.delete(i);
        st.set(i, ++stamp2);
        get = function(a, b) {
          if (a !== r || b !== c) return real2(a, b);
          own2 = true;
          return cell;
        };
        try {
          v = whole(function() {
            var x = tried(fmTree(text));
            if (isR(x)) {
              ar = x;
              x = null;
            }
            if (days && typeof x === "number" || ar) w = !ar && LONE1 || like(fmTree(text));
            return x;
          });
        } catch (e) {
          if (e && e.over) v = fE("#NUM!", null, OVER);
          else if (e && e.turns) v = fE("#NUM!", ["turns"]);
          else if (e instanceof Error) v = fBroke(e);
          else {
            if (!e || !e.away) throw e;
            v = "\u2026";
            aw = e.away;
          }
        } finally {
          get = real2;
          st.delete(i);
          if (was) val.set(i, was);
          if (own2) touch([{ r0: r, r1: r, c0: c, c1: c }]);
        }
        if (due && !aw) {
          v = "\u2026";
          aw = "rules";
          ar = null;
        }
        if (ar) {
          x0 = { r: r, c: c, i: i, h: Infinity, w: Infinity };
          val.set(i, { k: x0, ar: ar, w: w });
          st.delete(i);
          settle(r, Math.min(n2, r + fHigh1(ar)) - 1, c, Math.min(m, c + fWide1(ar)) - 1, x0);
          no = wayOf(x0, fHigh1(ar), fWide1(ar));
          no = no ? sized(fE("#SPILL!", no), fHigh1(ar), fWide1(ar)) : null;
          own2 = { aw: "", v: pieceOf(x0, r, c), box: [fHigh1(ar), fWide1(ar)], rows: ar.g.slice(0, TRIED).map(function(l, a) {
            return l.slice(0, 50).map(function(y, b) {
              return wordsOf(x0, r + a, c + b, pieceOf(x0, r + a, c + b));
            });
          }) };
          own2.t = own2.rows[0][0];
          if (no) own2.no = no;
          if (was) val.set(i, was);
          else val.delete(i);
          if (isT(own2.v)) own2.v = own2.v.w;
          owed = [];
          OW.clear();
          return own2;
        }
        if (v === null) v = 0;
        else if (typeof v === "number" && (!isFinite(v) || Math.abs(v) > 1e15)) v = fE("#NUM!", null, isFinite(v) ? BIG : "");
        return { aw: aw, v: isT(v) ? v.w : v, t: w && typeof v === "number" ? fDayWords(v, w) : fWords(v, cell) };
      }
      function found(key, look) {
        var r = key.r0, yes = 0, V = null, end = function(r2) {
          return { r: r2, c: look.c, ar: true, ac: true };
        };
        return { more: function(most) {
          farNow();
          cur = -1;
          deep = 0;
          evs = 0;
          dr = dc = 0;
          if (!V) V = whole(function() {
            return look.far ? farRange(look.far) : range({ a: end(look.r0), b: end(look.r1) });
          });
          if (isE(V)) {
            r = key.r1 + 1;
            return true;
          }
          for (; r <= key.r1 && most > 0; r++, most--) if (fPlace(V, need(r, key.c)) >= 0) yes++;
          return r > key.r1;
        }, sum: function() {
          return { yes: yes, no: r - key.r0 - yes };
        } };
      }
      open(src);
      function read2(r0, r1, c0, c1) {
        farNow();
        cur = -1;
        deep = 0;
        evs = 0;
        dr = dc = 0;
        var g = [], i, j, row, t1;
        for (t1 = 0; t1 < 9; t1++) {
          g = [];
          for (i = r0; i <= r1; i++) {
            row = [];
            for (j = c0; j <= c1; j++) row.push(i < n2 && j < m ? need(i, j) : null);
            g.push(row);
          }
          if (!owed.length) break;
          after();
        }
        return g;
      }
      function named() {
        var out = [];
        FR.forEach(function(e) {
          if (!e.dyn) return;
          for (var i = 0; i < e.l.length; i += 2) {
            var x = val.get(e.l[i]), c = e.l[i] % m;
            if (x && x.id === e.l[i + 1] && !out.some(function(y) {
              return y.c === c && y.to === e.x.s;
            })) out.push({ c: c, to: e.x.s });
          }
        });
        return out;
      }
      return {
        at: ask2,
        over: over1,
        lying: lying,
        mark: function() {
          farNow();
          return marks;
        },
        read: read2,
        named: named,
        found: found,
        trial: trial,
        touch: touch,
        size: function() {
          return val.size;
        },
        turn: function(c) {
          farNow();
          return era + ":" + (turns[c] || 0);
        },
        src: function(s) {
          turned++;
          var same = s.m === m, was = S0, e = ends;
          open(s);
          if (!same) wipe();
          else if (e[0] !== ends[0] || e[1] !== ends[1]) {
            touch([{ r0: 0, r1: 0, c0: 0, c1: m - 1 }, { r0: n2 - 1, r1: END2, c0: 0, c1: m - 1 }]);
            looked();
          } else if (eyes.length && !(s.alike && s.alike(was))) looked();
          return same;
        }
      };
    }
    function fStir(a, b) {
      var h = Math.imul(a ^ Math.imul(b + 1013904242, 625341585), 1540483477);
      h ^= h >>> 13;
      h = Math.imul(h, 461845907);
      return (h ^ h >>> 16) >>> 0;
    }
    function fmDice(R) {
      var h = R.length;
      R.forEach(function(row) {
        row.forEach(function(c) {
          var t = c && typeof c.fm === "string" && !c.ff ? c.fm : String(c && c.t || "");
          h = fStir(h, t.length);
          for (var i = 0; i < t.length; i++) h = Math.imul(h, 31) + t.charCodeAt(i) | 0;
        });
      });
      return h >>> 0;
    }
    function bodyIn(q) {
      var C = ask.rules(), R = q.rows || [];
      return C && C.tbody ? C.tbody({ rows: R, head: q.head || q.fr, total: q.total }) : [0, R.length];
    }
    function tcalc(q) {
      var R = Array.isArray(q.rows) ? q.rows : [], B = bodyIn(q), seed = null, H, hid, shown, wide = [], M = [];
      R.forEach(function(row, r) {
        row.forEach(function(c, j) {
          if (!c) return;
          if (mayFill(c)) wide.push([r, j]);
          if (c.rs > 1 || c.cs > 1) M.push([r, j, c.rs || 1, c.cs || 1]);
        });
      });
      var go = function(left) {
        var K = fmLive({ fills: function() {
          return wide;
        }, merged: function() {
          return M;
        }, body: function() {
          return B;
        }, n: R.length, m: R.length ? R[0].length : 0, days: q.days, own: q.own, tg: q.tg, left: left, dice: function() {
          return seed === null ? seed = fmDice(R) : seed;
        }, at: function(r, c) {
          return R[r][c];
        } });
        return R.map(function(row, r) {
          return row.map(function(cell, c) {
            var x = K.at(r, c) || (wide.length ? K.over(r, c) : null), y;
            if (!x) return null;
            y = { v: x.v, t: x.t };
            if (x.aw) y.aw = x.aw;
            else if (x.web) y.web = x.web;
            if (x.box) y.box = x.box;
            if (x.at) y.of = x.at;
            if (q.days && x.w && !x.box && !x.at && typeof x.v === "number") y.day = x.w;
            return y;
          });
        });
      };
      if (!(q.hr && q.hr.length || q.fr && q.fl && q.fl.length) || !R.some(function(row) {
        return row.some(function(c) {
          return typeof c.fm === "string" && !c.ff && TOTALS.test(c.fm);
        });
      })) return go();
      H = from();
      hid = H.thid(q).r;
      shown = H.tshow(Object.assign(tdone(q, go(function(r) {
        return hid[r] ? 2 : 0;
      })), { hr: void 0 })).rows;
      return go(function(r) {
        return !shown[r] ? 1 : hid[r] ? 2 : 0;
      });
    }
    function tres(q) {
      return fmHas(q) ? tdone(q, tcalc(q)) : q;
    }
    function tdone(q, G) {
      var out = {};
      Object.keys(q).forEach(function(k) {
        out[k] = q[k];
      });
      out.rows = q.rows.map(function(row, r) {
        return row.map(function(cell, c) {
          var x = G[r][c];
          if (!x) return cell;
          var y = {};
          Object.keys(cell).forEach(function(k) {
            if (k !== "fm" && k !== "runs") y[k] = cell[k];
          });
          y.t = x.t;
          y.calc = 1;
          if (x.of) y.of = x.of;
          if (x.box) y.box = x.box;
          delete y.ol;
          if (x.aw) y.aw = x.aw;
          if (x.web) y.web = x.web;
          if (isE(x.v)) {
            y.err = x.v.e;
            if (x.v.q) y.q = x.v.q;
            if (x.v.why) y.why = x.v.why;
          }
          if (q.total && r === q.rows.length - 1 && r > 1) {
            var h = ask.rules().footOf(cell.fm, c, q.head ? 1 : 0, r - 1);
            if (h) y.fh = h;
          }
          return y;
        });
      });
      return out;
    }
    function spilt(q, t) {
      var a = q && q[0] !== "room" && q[0] !== "foot" && q[0] !== "none" ? colAZ(q[2]) + (q[1] + 1) : "";
      return !q ? "" : a ? a + " " + t("is in the way") : q[0] === "none" ? "" : q[1] ? q[1] + " " + t(q[1] === 1 ? "row is missing" : "rows are missing") : q[2] + " " + t(q[2] === 1 ? "column is missing" : "columns are missing");
    }
    function tput(q) {
      if (!fmHas(q)) return false;
      var G = tcalc(q), any = false;
      q.rows.forEach(function(row, r) {
        row.forEach(function(cell, c) {
          var x = G[r][c], ol;
          if (!x || x.aw || x.of) return;
          if (x.box) {
            ol = G.slice(r, r + x.box[0]).map(function(l) {
              return l.slice(c, c + x.box[1]).map(function(y) {
                return y ? y.t : "";
              });
            });
            if (JSON.stringify(ol) !== JSON.stringify(cell.ol)) {
              cell.ol = ol;
              any = true;
            }
          } else if (cell.ol) {
            delete cell.ol;
            any = true;
          }
          if (cell.runs) {
            delete cell.runs;
            any = true;
          }
          if (cell.t !== x.t) {
            cell.t = x.t;
            any = true;
          }
        });
      });
      return any;
    }
    function fmSay(text, one, two, far) {
      var T = fmLex(text);
      if (!T) return text;
      var out = "", last = 0, i = 0;
      while (i < T.length) {
        var t = T[i];
        if (far && t.k === "far" && t.p) {
          var fs = far(t);
          if (typeof fs === "string") {
            out += text.slice(last, t.a) + fs;
            last = t.b;
          }
          i++;
          continue;
        }
        if (t.k !== "ref" || !far && i > 0 && T[i - 1].k === "op" && T[i - 1].v === "!") {
          i++;
          continue;
        }
        var rng = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref", end = rng ? T[i + 2] : t, say2 = rng ? two(t, end, T, i) : one(t);
        if (typeof say2 === "string") {
          out += text.slice(last, t.a) + say2;
          last = end.b;
          var k = i + (rng ? 3 : 1);
          if (say2 === "#REF!" && T[k] && T[k].k === "op" && T[k].v === "#") {
            last = T[k].b;
            i++;
          }
        }
        i += rng ? 3 : 1;
      }
      return (out + text.slice(last)).slice(0, LIMITS.fm);
    }
    function fmShift(text, dr, dc) {
      var mv = function(t) {
        var r = t.ar ? t.r : t.r + dr, c = t.ac ? t.c : t.c + dc;
        return r < 0 || c < 0 ? null : { r: r, c: c, ar: t.ar, ac: t.ac, all: t.all };
      };
      return fmSay(
        text,
        function(t) {
          var x = mv(t);
          return x ? refSay(x) : "#REF!";
        },
        function(a, b) {
          var x = mv(a), y = mv(b);
          return x && y ? refSay(x) + ":" + refSay(y) : "#REF!";
        },
        function(t) {
          var x = mv(t.p.a), y = t.p.b ? mv(t.p.b) : null;
          return x && (y || !t.p.b) ? farSay({ s: t.s, w: t.w, p: { a: x, b: y } }) : "#REF!";
        }
      );
    }
    function fmTurned(text, sr, sc, tr, tc, box) {
      var among = function(t) {
        return !box || !t.all && t.r >= box.r0 && t.r <= box.r1 && t.c >= box.c0 && t.c <= box.c1;
      };
      var mv = function(t) {
        if (t.ar && t.ac) return t;
        var r = tr + t.c - sc, c = tc + t.r - sr;
        if (t.all === "col") return r < 0 ? null : { r: r, c: t.r, ar: false, ac: true, all: "row" };
        if (t.all) return c < 0 ? null : { r: t.c, c: c, ar: true, ac: false, all: "col" };
        return r < 0 || c < 0 ? null : { r: r, c: c, ar: t.ac, ac: t.ar };
      };
      return fmSay(text, function(t) {
        if (!among(t)) return null;
        var x = mv(t);
        return x ? refSay(x) : "#REF!";
      }, function(a, b) {
        if (!among(a) || !among(b)) return null;
        var x = mv(a), y = mv(b);
        return x && y ? refSay(x) + ":" + refSay(y) : "#REF!";
      });
    }
    function wholeTo(a, b, n0, m0, to) {
      var col = a.all === "col", x = col ? a.c : a.r, y = col ? b.c : b.r, S, end = function(t, i) {
        return refSay({ all: t.all, r: i, c: i, ar: t.ar, ac: t.ac });
      };
      if (Math.max(x, y) >= (col ? m0 : n0)) return null;
      S = to(Math.min(x, y), Math.max(x, y), col);
      return S ? end(a, S[0]) + ":" + end(b, S[1]) : "#REF!";
    }
    function fmSnap(q) {
      return (q.rows || []).map(function(r) {
        return r.slice();
      });
    }
    function fmGrown(text, r, by) {
      var say2 = fmSay(text, function() {
        return null;
      }, function(a, b) {
        var e = b.r >= a.r ? b : a;
        if (a.all || e.r !== r) return null;
        var z = refSay({ r: r + by, c: e.c, ar: e.ar, ac: e.ac });
        return e === b ? refSay(a) + ":" + z : z + ":" + refSay(b);
      });
      return say2 === text ? null : say2;
    }
    function fmFollow(q, was, sort) {
      var R = q.rows || [], n2 = R.length, m = n2 ? R[0].length : 0, n0 = was.length, m0 = n0 ? was[0].length : 0, now = typeof Map === "function" ? /* @__PURE__ */ new Map() : null, i, j, any = false;
      if (!now || !n0) return false;
      for (i = 0; i < n2; i++) for (j = 0; j < m; j++) now.set(R[i][j], [i, j]);
      var most = function(list) {
        var cnt = {}, best = -1, bn = 0;
        list.forEach(function(v) {
          cnt[v] = (cnt[v] || 0) + 1;
          if (cnt[v] > bn) {
            bn = cnt[v];
            best = v;
          }
        });
        return best;
      };
      var rm = [], cm = [], home = typeof Map === "function" ? /* @__PURE__ */ new Map() : null;
      for (i = 0; i < n0; i++) {
        var hits = [];
        for (j = 0; j < m0; j++) {
          var p = now.get(was[i][j]);
          if (p) hits.push(p[0]);
          home.set(was[i][j], [i, j]);
        }
        rm.push(hits.length ? most(hits) : n2 === n0 ? i : -1);
      }
      for (j = 0; j < m0; j++) {
        var hit2 = [];
        for (i = 0; i < n0; i++) {
          var p2 = now.get(was[i][j]);
          if (p2) hit2.push(p2[1]);
        }
        cm.push(hit2.length ? most(hit2) : m === m0 ? j : -1);
      }
      if (n2 === n0 && m === m0 && rm.every(function(v, k) {
        return v === k;
      }) && cm.every(function(v, k) {
        return v === k;
      })) return false;
      var span = function(a, b, map) {
        var lo = a, hi = b, k, mn = Infinity, mx = -1, cnt = 0;
        while (lo <= b && map[lo] < 0) lo++;
        while (hi >= a && map[hi] < 0) hi--;
        if (lo > hi) return null;
        for (k = lo; k <= hi; k++) if (map[k] >= 0) {
          cnt++;
          mn = Math.min(mn, map[k]);
          mx = Math.max(mx, map[k]);
        }
        return mx - mn + 1 === cnt ? [mn, mx] : [Math.min(map[lo], map[hi]), Math.max(map[lo], map[hi])];
      };
      for (i = 0; i < n2; i++) for (j = 0; j < m; j++) {
        var cell = R[i][j];
        if (typeof cell.fm !== "string") continue;
        var h = home.get(cell), ownR = h ? h[0] : -1;
        var text = sort ? ownR >= 0 ? fmSorted(cell.fm, ownR, i, n0, m0) : cell.fm : fmSay(cell.fm, function(t) {
          if (t.r >= n0 || t.c >= m0) return null;
          var r = rm[t.r], c = cm[t.c];
          return r < 0 || c < 0 ? "#REF!" : refSay({ r: r, c: c, ar: t.ar, ac: t.ac });
        }, function(a, b) {
          if (a.all) return wholeTo(a, b, n0, m0, function(x, y, col) {
            return span(x, y, col ? cm : rm);
          });
          if (a.r >= n0 || a.c >= m0 || b.r >= n0 || b.c >= m0) return null;
          var rs = span(Math.min(a.r, b.r), Math.max(a.r, b.r), rm), cs = span(Math.min(a.c, b.c), Math.max(a.c, b.c), cm);
          if (!rs || !cs) return "#REF!";
          return refSay({ r: rs[0], c: cs[0], ar: a.ar, ac: a.ac }) + ":" + refSay({ r: rs[1], c: cs[1], ar: b.ar, ac: b.ac });
        });
        if (text !== cell.fm) {
          cell.fm = text;
          any = true;
        }
      }
      return any;
    }
    function fmSorted(text, r, to, n0, m0) {
      var mine = function(t) {
        return t.r === r && !t.ar && t.c < m0 && r < n0;
      }, say2 = function(t) {
        return refSay({ r: to, c: t.c, ar: t.ar, ac: t.ac });
      };
      return r === to ? text : fmSay(text, function(t) {
        return mine(t) ? say2(t) : null;
      }, function(a, b) {
        return mine(a) && mine(b) ? say2(a) + ":" + say2(b) : null;
      });
    }
    function pieceAt(P, i) {
      var lo = 0, hi = P.length - 1, mid;
      while (lo < hi) {
        mid = lo + hi >> 1;
        if (P[mid][1] < i) lo = mid + 1;
        else hi = mid;
      }
      return P[lo];
    }
    function wentTo(P, i) {
      var p = P ? pieceAt(P, i) : null;
      return !p || i < p[0] || i > p[1] ? i : p[2] === null ? -1 : i + p[2];
    }
    function stays(P, a, b) {
      var p = pieceAt(P, a), q = pieceAt(P, b), lo = p[2] === null ? p[1] + 1 : a, hi = q[2] === null ? q[0] - 1 : b;
      return lo > hi ? null : [wentTo(P, lo), wentTo(P, hi)];
    }
    function fmSlid(text, q, n0, m0) {
      return fmMoved(text, q.col ? null : q.P, q.col ? q.P : null, n0, m0, function(t) {
        var x = q.col ? t.r : t.c;
        return x >= q.x0 && x <= q.x1;
      });
    }
    var LISTS = /^(SUM|AVERAGE|MIN|MAX|COUNT|COUNTA|MEDIAN|PRODUCT|STDEV(\.[SP]|P)?|VAR(\.[SP]|P)?|GEOMEAN|HARMEAN|SUMSQ|DEVSQ|AVEDEV|AND|OR|XOR|SUBTOTAL|AGGREGATE)$/, PLACED = /^(OFFSET|AREAS|ISREF|CELL|SHEET|SHEETS|ROW|COLUMN)$/;
    function fmLooked(text, cols, n0, m0, more) {
      return fmJoined(fmSay(text, function(t) {
        return t.r >= n0 ? null : refSay({ r: t.r, c: wentTo(cols, t.c), ar: t.ar, ac: t.ac });
      }, function(a, b, T, i) {
        if (a.all === "row" || !a.all && (a.r >= n0 || b.r >= n0)) return null;
        var lo = Math.min(a.c, b.c), hi = Math.max(a.c, b.c), L = [], c, k, d = 0, z = Math.max(m0, cols && cols.length ? cols[cols.length - 1][1] + 1 : 0), fn = "", one = false, op = function(x, l) {
          return !!x && x.k === "op" && l.indexOf(x.v) >= 0;
        };
        var add = function(k2) {
          cnt++;
          if (L.length && L[L.length - 1][1] === k2 - 1) L[L.length - 1][1] = k2;
          else L.push([k2, k2]);
        }, cnt = 0;
        for (c = lo; c <= hi; c++) {
          if (c >= z && hi > c && L.length) {
            cnt += hi - c + 1;
            if (L[L.length - 1][1] === c - 1) L[L.length - 1][1] = hi;
            else L.push([c, hi]);
            break;
          }
          add(wentTo(cols, c));
          if (more) more(c, lo, hi).forEach(add);
        }
        var say2 = function(q) {
          return refSay({ all: a.all, r: a.r, c: q[0], ar: a.ar, ac: a.ac }) + ":" + refSay({ all: b.all, r: b.r, c: q[1], ar: b.ar, ac: b.ac });
        };
        if (L.length === 1) return say2(L[0]);
        for (k = i - 1; k >= 0; k--) {
          if (op(T[k], [")"])) d++;
          else if (op(T[k], ["("]) && --d < 0) {
            fn = T[k - 1] && T[k - 1].k === "id" ? T[k - 1].v : "";
            break;
          }
        }
        one = op(T[i - 1], ["(", ","]) && op(T[i + 3], [")", ","]);
        k = [Math.min.apply(null, L.map(function(q) {
          return q[0];
        })), Math.max.apply(null, L.map(function(q) {
          return q[1];
        }))];
        return PLACED.test(fn) || one && LISTS.test(fn) && k[1] - k[0] === cnt - 1 ? say2(k) : "HSTACK(" + L.map(say2).join(",") + ")";
      }));
    }
    function fmJoined(text) {
      if (text.indexOf("HSTACK(") < 0) return text;
      var one = "(?:(?:'(?:[^']|'')+'|" + NAME1 + ")!)?\\$?[A-Z]{1,3}(?:\\$?\\d+)?:\\$?[A-Z]{1,3}(?:\\$?\\d+)?", P = /^(.*!)?(\$?)([A-Z]+)(\$?\d*):(\$?)([A-Z]+)(\$?\d*)$/;
      return text.replace(new RegExp('"(?:[^"]|"")*"|HSTACK\\((' + one + "(?:," + one + ")+)\\)", "g"), function(m, l) {
        if (!l) return m;
        var out = [];
        l.match(new RegExp(one, "g")).forEach(function(x) {
          var q = P.exec(x), w = out[out.length - 1];
          if (w && [1, 2, 4, 5, 7].every(function(i) {
            return w[i] === q[i];
          }) && colNo(q[3]) === colNo(w[6]) + 1) {
            w[6] = q[6];
            return;
          }
          out.push(q);
        });
        out = out.map(function(w) {
          return (w[1] || "") + w[2] + w[3] + w[4] + ":" + w[5] + w[6] + w[7];
        });
        return out.length > 1 ? "HSTACK(" + out.join(",") + ")" : out[0];
      });
    }
    var COUNTING = /^(OFFSET|INDIRECT|COLUMN|ADDRESS|CELL|FORMULATEXT)$/;
    function fmCounting(text) {
      var T = fmLex(text) || [], i, k, d, fn, end = function(t) {
        return !!t && (t.k === "id" || t.k === "op" && t.v === ")");
      };
      for (i = 0; i < T.length; i++) {
        if (T[i].k === "id" && COUNTING.test(String(T[i].v).toUpperCase())) return true;
        if (T[i].k === "op" && T[i].v === ":" && (end(T[i - 1]) || end(T[i + 1]))) return true;
        if (T[i].k !== "ref" || T[i].all !== "row") continue;
        for (k = i - 1, d = 0, fn = ""; k >= 0; k--) {
          if (T[k].k !== "op") continue;
          if (T[k].v === ")") d++;
          else if (T[k].v === "(" && --d < 0) {
            fn = T[k - 1] && T[k - 1].k === "id" ? String(T[k - 1].v).toUpperCase() : "";
            break;
          }
        }
        if (!LISTS.test(fn)) return true;
      }
      return false;
    }
    function fmMoved(text, rows, cols, n0, m0, only) {
      var to = wentTo;
      var span = function(a, b, P) {
        if (!P) return [a, b];
        if (P.still) return stays(P, a, b);
        var lo = a, hi = b, k, mn = Infinity, mx = -1, cnt = 0;
        for (k = 0; k < P.length; k++) if (P[k][2] === null && lo >= P[k][0] && lo <= P[k][1]) lo = P[k][1] + 1;
        for (k = P.length - 1; k >= 0; k--) if (P[k][2] === null && hi >= P[k][0] && hi <= P[k][1]) hi = P[k][0] - 1;
        if (lo > hi) return null;
        for (k = 0; k < P.length; k++) {
          var x = Math.max(lo, P[k][0]), y = Math.min(hi, P[k][1]);
          if (P[k][2] === null || x > y) continue;
          cnt += y - x + 1;
          mn = Math.min(mn, x + P[k][2]);
          mx = Math.max(mx, y + P[k][2]);
        }
        return mx - mn + 1 === cnt ? [mn, mx] : [Math.min(to(P, lo), to(P, hi)), Math.max(to(P, lo), to(P, hi))];
      };
      return fmSay(text, function(t) {
        if (t.r >= n0 || t.c >= m0 || only && !only(t)) return null;
        var r = to(rows, t.r), c = to(cols, t.c);
        return r < 0 || c < 0 ? "#REF!" : refSay({ r: r, c: c, ar: t.ar, ac: t.ac });
      }, function(a, b) {
        if (a.all) return only ? null : wholeTo(a, b, n0, m0, function(x, y, col) {
          return span(x, y, col ? cols : rows);
        });
        if (a.r >= n0 || a.c >= m0 || b.r >= n0 || b.c >= m0 || only && !(only(a) && only(b))) return null;
        var rs = span(Math.min(a.r, b.r), Math.max(a.r, b.r), rows), cs = span(Math.min(a.c, b.c), Math.max(a.c, b.c), cols);
        if (!rs || !cs) return "#REF!";
        return refSay({ r: rs[0], c: cs[0], ar: a.ar, ac: a.ac }) + ":" + refSay({ r: rs[1], c: cs[1], ar: b.ar, ac: b.ac });
      });
    }
    function fmCarried(text, b, dr, dc, n0, m0) {
      var over = { r0: b.r0 + dr, r1: b.r1 + dr, c0: b.c0 + dc, c1: b.c1 + dc }, is = function(t, x) {
        return t.r >= x.r0 && t.r <= x.r1 && t.c >= x.c0 && t.c <= x.c1;
      }, say2 = function(t) {
        return refSay({ r: t.r + dr, c: t.c + dc, ar: t.ar, ac: t.ac });
      };
      var all = function(t, z) {
        var col = t.all === "col", d = col ? dc : dr, full = function(x) {
          return col ? x.r0 <= 0 && x.r1 >= n0 - 1 : x.c0 <= 0 && x.c1 >= m0 - 1;
        }, inn = function(x) {
          return full(x) && [t, z].every(function(e) {
            var i = col ? e.c : e.r;
            return i >= (col ? x.c0 : x.r0) && i <= (col ? x.c1 : x.r1);
          });
        }, go = function(e) {
          return refSay({ all: e.all, r: e.r + d, c: e.c + d, ar: e.ar, ac: e.ac });
        };
        return !(n0 > 0) ? null : inn(b) ? go(t) + ":" + go(z) : inn(over) ? "#REF!" : null;
      };
      return fmSay(text, function(t) {
        return is(t, b) ? say2(t) : is(t, over) ? "#REF!" : null;
      }, function(t, z) {
        return t.all ? all(t, z) : is(t, b) && is(z, b) ? say2(t) + ":" + say2(z) : is(t, over) && is(z, over) && !is(t, b) && !is(z, b) ? "#REF!" : null;
      });
    }
    function fmKnown(text) {
      if (typeof text !== "string" || !/^=./.test(text)) return false;
      var ok = true, walk = function(x) {
        if (!x || !ok) return;
        if (x.k === "x" || x.k === "err" && (x.v === "#ERROR!" || x.v === "#NAME?") || x.k === "fn" && !Object.prototype.hasOwnProperty.call(FNS, x.n)) {
          ok = false;
          return;
        }
        walk(x.a && x.a.k ? x.a : null);
        walk(x.b && x.b.k ? x.b : null);
        walk(x.f && x.f.k ? x.f : null);
        (x.args || []).forEach(walk);
      };
      walk(fmTree(text));
      return ok;
    }
    function tongue(id) {
      var q, k;
      if (!id || id === "en" || id === "?") return null;
      if (TONGUE[id]) return TONGUE[id];
      q = TONGUES[id.slice(0, 2)];
      if (!q) return null;
      k = id.slice(3);
      return TONGUE[id] = { M: q[0].split(" "), m: q[1][+k.charAt(0) || 0].split(" "), D: q[2].split(" "), d: q[3][+k.charAt(1) || 0].split(" ") };
    }
    function fmHeaded(text, r, name) {
      if (typeof text !== "string" || !/^=./.test(text)) return "";
      var any = false;
      var out = fmSay(text, function(t) {
        var n2 = t.r === r ? String(name(t.c) || "") : "";
        if (!n2) return null;
        any = true;
        return "[" + n2.replace(/\]/g, "]]") + "]";
      }, function() {
        return null;
      });
      return any ? out.slice(1) : "";
    }
    function fmRanks(text, r) {
      var T = fmLex(text) || [];
      return T.some(function(t, i) {
        if (t.k !== "ref" || t.all) return false;
        var b = T[i + 1] && T[i + 1].v === ":" && T[i + 2];
        return !t.ar && t.r !== r || !!(b && b.k === "ref" && t.ar !== b.ar);
      });
    }
    function fmSteps(text, r) {
      var T = fmLex(text) || [], own = false, far = false, run = false;
      T.forEach(function(t, i) {
        if (t.k !== "ref" || t.all) return;
        var z = T[i + 1] && T[i + 1].v === ":" && T[i + 2], a = T[i - 1] && T[i - 1].v === ":" && T[i - 2];
        if (z && z.k === "ref") {
          if (t.ar !== z.ar && (t.ar ? z : t).r === r) run = true;
          return;
        }
        if (a && a.k === "ref") return;
        if (!t.ar) {
          if (t.r === r) own = true;
          else far = true;
        }
      });
      return run || own && far;
    }
    function fmDated(q, r, c) {
      var R = q.rows || [];
      var y = datedAt(function(i, j) {
        return R[i] && R[i][j];
      }, R.length, r, c), o = R[r] && R[r][c];
      if (!y && o && typeof o.fm === "string" && !o.ff && newly(o)) y = (tcalc(Object.assign({}, q, { days: 1 }))[r][c] || {}).day;
      return y === "dt" ? y : !!y;
    }
    function datedAt(get, n2, r, c) {
      var cellAt = function(i, j) {
        var o = i >= 0 && i < n2 ? get(i, j) : null;
        return typeof o === "string" ? { t: o } : o && typeof o === "object" ? o : null;
      }, cell = cellAt(r, c);
      if (!cell || typeof cell.fm !== "string" || cell.ff) return false;
      var tree = function(o, deep) {
        return fDayLike(fmTree(o.fm), function(x) {
          var y = deep < 20 ? cellAt(x.r, x.c) : null;
          return !y ? false : y.nf || typeof y.fm !== "string" || y.ff ? fDayCell(y) : tree(y, deep + 1);
        }, null, function(p, x1) {
          var y = cellAt(p.r, p.c), i, z;
          if (y.nf || typeof y.fm === "string") return true;
          for (i = x1.a.all ? 1 : Math.min(x1.a.r, x1.b.r); i <= Math.min(n2 - 1, Math.max(x1.a.r, x1.b.r)); i++) {
            z = cellAt(i, p.c);
            if (z && z.t && tnum(z.t)) return false;
          }
          return true;
        });
      };
      return tree(cell, 0);
    }
    var DAYISH = /[A-Za-z\u00c0-\u00ff]|\d[-\/.]\d+[-\/.]\d|\d{4}[-\/.]\d|\d[-\/.]\d{4}/;
    function fDayCell(o) {
      if (o.nf) return o.nf.k === "date" && ":" + (o.nf.p || "d");
      var t = o.t, x = t && /\d/.test(t) && DAYISH.test(t) && !tnum(t) ? tdate(t) : null;
      return !!x && (x.day || !x.time) && (x.day ? "" : "~") + String(t);
    }
    function fDayLike(x, of, took, pure, real, named) {
      var n2 = 0, is = function(x2) {
        if (!x2 || n2++ > 200) return false;
        var L, y;
        if (x2.hash || x2.k === "fn" && !FAMILY[x2.n]) {
          y = named ? named(x2) : false;
          if (y) return y;
          if (x2.hash) return false;
        }
        if (x2.k === "nm" || x2.k === "call" || x2.k === "fn" && FAMILY[x2.n]) {
          y = named ? named(x2) : null;
          return y && y.k ? is(y) : y || false;
        }
        if (x2.k === "fn") {
          if (x2.n === "TODAY" || x2.n === "DATE" || x2.n === "NOW") return true;
          if (/^(EDATE|EOMONTH|WORKDAY(\.INTL)?|DATEVALUE)$/.test(x2.n)) return is(x2.args[0]) || true;
          if (x2.n === "IF" || x2.n === "IFERROR") {
            L = x2.args.slice(x2.n === "IF" ? 1 : 0).map(is);
            y = L.filter(Boolean)[0];
            return !y ? false : took ? L[took(x2)] || false : y;
          }
          if (/^(LARGE|SMALL|MAXIFS|MINIFS|AVERAGEIFS|PERCENTILE(\.INC|\.EXC)?|QUARTILE(\.INC|\.EXC)?|TRIMMEAN)$/.test(x2.n)) return is(x2.args[0]);
          if (x2.n === "AVERAGEIF") return is(x2.args[2] || x2.args[0]);
          if (REFS[x2.n] || FNS[x2.n] && typeof FNS[x2.n][6] === "function") {
            y = real ? real(x2) : null;
            return !!y && y.k !== "fn" && is(y);
          }
          return /^(MINA?|MAXA?|MEDIAN|AVERAGEA?|MODE(\.SNGL)?)$/.test(x2.n) && x2.args.length > 0 && x2.args.every(is) && is(x2.args[0]);
        }
        if (x2.k === "one") return is(x2.a);
        if (x2.k === "ref") return of(x2);
        if (x2.k === "rng") {
          L = x2.a.all === "col" ? 1 : Math.min(x2.a.r, x2.b.r);
          for (var i = L, z = Math.min(L + 999, Math.max(x2.a.r, x2.b.r)); i <= z; i++) {
            y = of(L = { k: "ref", r: i, c: x2.a.c, ar: x2.a.ar || !!x2.a.all, ac: x2.a.ac });
            if (y) return !pure || pure(L, x2) ? y : false;
          }
          return false;
        }
        if (x2.k !== "op" || x2.o !== "+" && x2.o !== "-") return false;
        y = sum(x2);
        return y[0] === 1 && inDays(y[1]);
      };
      function sum(x2) {
        if (!x2 || x2.k !== "op" || x2.o !== "+" && x2.o !== "-") {
          var z = is(x2);
          return z ? [1, z] : [0, false];
        }
        var A = sum(x2.a), B = sum(x2.b);
        return [A[0] + (x2.o === "+" ? B[0] : -B[0]), A[1] || B[1]];
      }
      return x && x.k === "fn" && x.n === "NOW" ? "dt" : is(x);
    }
    function HAND() {
      return {
        fE: fE,
        isE: isE,
        isR: isR,
        isB: isB,
        isT: isT,
        fNum: fNum,
        fStr: fStr,
        fBool: fBool,
        fOne: fOne,
        fInt: fInt,
        fNums: fNums,
        fSum: fSum,
        fEach: fEach,
        fVec: fVec,
        fDays: fDays,
        fFig: fFig,
        fCellDay: fCellDay,
        fWhen: fWhen,
        fGrain: fGrain,
        fOrder: fOrder,
        fPart: fPart,
        fRank: fRank,
        fWalk: fWalk,
        fUnder: fUnder,
        fDaysOff: fDaysOff,
        fSolve: fSolve,
        fTidy: fTidy,
        fCmp: fCmp,
        fCrit: fCrit,
        fSeek: fSeek,
        fBack: fBack,
        fFigs: fFigs,
        fYmd: fYmd,
        fDay: fDay,
        fRound: fRound,
        fNow: fNow,
        fMid: fMid,
        fText: fText,
        fGrow: fGrow,
        fLeft: fLeft,
        fTests: fTests,
        fSpread: fSpread,
        fStep: fStep,
        fLone: fLone,
        fHigh: fHigh1,
        fWide: fWide1,
        fPartOf: fPartOf,
        fEachOf: fEachOf,
        keepDay: KEEPDAY,
        fF15: f15,
        fKey: fKey,
        most: MOST_CELLS,
        FNS: FNS,
        FERR: FERR,
        numSay: numSay,
        colAZ: colAZ,
        colNo: colNo,
        refSay: refSay,
        sheetSay: sheetSay,
        tree: fmTree,
        lex: fmLex,
        home: farHome,
        spoken: farSpoken,
        host: function() {
          return AT.host;
        },
        limits: function() {
          return LIMITS;
        },
        tnum: function(t) {
          return tnum(t);
        },
        tdate: function(t) {
          return tdate(t);
        },
        tdOf: function(t, p) {
          return tdOf(t, p);
        },
        looked: function(k) {
          LOOKED += k;
        }
      };
    }
    var formula = {
      hour: function(t) {
        return fHourNo(String(t)) !== null;
      },
      code: function(t) {
        return fCode(String(t));
      },
      part: function(t) {
        return PARTS.test(String(t).trim());
      },
      // whether typed words are an hour, a code
      dayOf: function(t) {
        t = String(t);
        var n2 = fDayNo(t);
        return n2 === null ? null : { v: n2, m: tdate(t).day ? 0 : 1, q: isQ(t) ? 1 : 0 };
      },
      // typed words that are a day (m: a month, q: a quarter) and its number, as every function reads them (point D110)
      day: function(t) {
        return typeof t === "string" && /\d/.test(t) && !tnum(t) && !!tdate(t);
      },
      // whether words are a day or a month
      known: fmKnown,
      ranks: fmRanks,
      steps: fmSteps,
      shift: fmShift,
      snap: fmSnap,
      follow: fmFollow,
      dated: fmDated,
      names: N15C,
      errors: FERR,
      addr: function(r, c) {
        return colAZ(c) + (r + 1);
      },
      at: function(s) {
        var m = /^\s*\$?([A-Za-z]{1,3})\$?([0-9]{1,7})\s*$/.exec(String(s || ""));
        return m && +m[2] > 0 ? [+m[2] - 1, colNo(m[1])] : null;
      }
    };
    function on(f) {
      return function() {
        ready();
        return f.apply(null, arguments);
      };
    }
    return {
      reads: function(fn) {
        from = fn;
        LIMITS = null;
      },
      headed: on(fmHeaded),
      tcalc: on(tcalc),
      tres: on(tres),
      tput: on(tput),
      has: on(fmHas),
      columns: on(fmColumns),
      live: on(fmLive),
      moved: on(fmMoved),
      viewed: on(fmLooked),
      counting: on(fmCounting),
      grown: on(fmGrown),
      went: wentTo,
      stays: stays,
      sorted: on(fmSorted),
      turned: on(fmTurned),
      slid: on(fmSlid),
      carried: on(fmCarried),
      spilt: spilt,
      wide: on(fmWide),
      before: on(fmBefore),
      fills: mayFill,
      asWas: asWas,
      newly: newly,
      byCells: on(byCells),
      single: on(fmSingle),
      byWhy: function(v) {
        return v.why === BIG || v.why === OVER;
      },
      known: on(formula.known),
      ranks: on(formula.ranks),
      steps: on(formula.steps),
      shift: on(formula.shift),
      snap: on(formula.snap),
      follow: on(formula.follow),
      dated: on(formula.dated),
      day: on(formula.day),
      dayOf: on(formula.dayOf),
      hour: on(formula.hour),
      code: on(formula.code),
      part: on(formula.part),
      looks: function(t) {
        return LOOKS.test(String(t).trim());
      },
      names: formula.names,
      errors: formula.errors,
      addr: on(formula.addr),
      at: on(formula.at),
      lex: on(fmLex),
      say: on(fmSay),
      ref: on(refSay),
      colNo: on(colNo),
      colAZ: on(colAZ),
      numSay: on(numSay),
      all: Object.keys(FNS),
      after: LATER,
      looked: function() {
        return LOOKED;
      },
      more: on(fmMore),
      waited: function() {
        return WAITED;
      },
      born: function() {
        return BORN > 0;
      },
      ready: fmReady,
      came: function(fn) {
        if (!BORN) CAME.push(fn);
      },
      lost: function(fn) {
        if (fn) {
          TELL = fn;
          if (LOST && WAITED) lostSaid();
        }
        return LOST && !BORN;
      },
      later: function(text) {
        return new RegExp("(?:^|[^A-Za-z0-9_.])(?:" + LATER.join("|").replace(/\./g, "\\.") + ")\\(", "i").test(text);
      },
      paced: paced,
      // what the lines that stay in the old file ask, and the picks: the engine's own rules, handed on as they are
      inner: { on: on, limits: function() {
        ready();
        return LIMITS;
      }, tnum: function(t) {
        return tnum(t);
      }, END: END2, FNS: FNS, LATER: LATER, LISTS: LISTS, MAYBE: MAYBE, REFS: REFS, TONGUES: TONGUES, colAZ: colAZ, colNo: colNo, fForm: fForm, fStr: fStr, fmJoined: fmJoined, fmKnown: fmKnown, fmLex: fmLex, fmLive: fmLive, fmSay: fmSay, fmShift: fmShift, fmSingle: fmSingle, fmTree: fmTree, isE: isE, numSay: numSay, refSay: refSay, tongue: tongue, words: words }
    };
  }

  // packages/ground-links/src/formula-term-names-another.ts
  function sourceTerms(ask) {
    var AT = ask.at, fmLex, refSay, colNo, END2, LISTS, fmJoined;
    function reads(engine) {
      fmLex = engine.fmLex;
      refSay = engine.refSay;
      colNo = engine.colNo;
      END2 = engine.END;
      LISTS = engine.LISTS;
      fmJoined = engine.fmJoined;
    }
    var FAR_ID = /^#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?$/, FAR_KEY = /^[a-z0-9_]{1,40}$/;
    function farOf(a, b) {
      var m = FAR_ID.exec(a);
      return m && !m[2] && FAR_KEY.test(b) ? { s: m[1], c: b } : { n: a.replace(/''/g, "'"), h: b.replace(/\]\]/g, "]") };
    }
    function farSay(t) {
      return t.p ? "'#" + t.s + (t.w ? "~" + t.w : "") + "'!" + areaSay(t.p) : "'#" + t.s + "'[" + t.c + "]";
    }
    var FAR_AT = /^'#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?'!(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(?::\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3})(?![A-Za-z0-9_.(!$:])/;
    var NAME1 = "[A-Za-z_\\u00C0-\\uFFFF][A-Za-z0-9_.\\u00C0-\\uFFFF]*", AREA_RE = "(?:\\$?[A-Za-z]{1,3}\\$?[0-9]{1,7}(?::\\$?[A-Za-z]{1,3}\\$?[0-9]{1,7})?|\\$?[A-Za-z]{1,3}:\\$?[A-Za-z]{1,3})";
    var SHEET_AT = new RegExp("(?:'((?:[^']|'')+)'|(" + NAME1 + ")(?::(" + NAME1 + "))?)!(" + AREA_RE + ")(?![A-Za-z0-9_.(!$:])", "g");
    function areaOf(t) {
      var e = function(d, w, d2, n2) {
        return { ac: !!d, c: colNo(w), ar: !!d2, r: +n2 - 1 };
      }, m = /^(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7})(?::(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7}))?$/.exec(t);
      if (m) return !+m[4] || m[6] && !+m[8] ? null : { a: e(m[1], m[2], m[3], m[4]), b: m[6] ? e(m[5], m[6], m[7], m[8]) : null };
      m = /^(\$?)([A-Za-z]{1,3}):(\$?)([A-Za-z]{1,3})$/.exec(t);
      return m ? { a: { all: "col", ac: !!m[1], c: colNo(m[2]), ar: true, r: 0 }, b: { all: "col", ac: !!m[3], c: colNo(m[4]), ar: true, r: END2 } } : null;
    }
    function areaSay(p) {
      return refSay(p.a) + (p.b ? ":" + refSay(p.b) : "");
    }
    function fmMask(f) {
      return f.replace(/"(?:[^"]|"")*"/g, function(m) {
        return '"' + new Array(m.length - 1).join(" ") + '"';
      });
    }
    function sheetSay(n2) {
      n2 = String(n2);
      return new RegExp("^" + NAME1 + "$").test(n2) && !/^(?:[A-Za-z]{1,3}[0-9]{1,7}|TRUE|FALSE)$/i.test(n2) ? n2 : "'" + n2.replace(/'/g, "''") + "'";
    }
    function sheetEach(f, fn) {
      var mask = fmMask(f), out = "", last = 0, m, w;
      SHEET_AT.lastIndex = 0;
      while (m = SHEET_AT.exec(mask)) {
        if (/[A-Za-z0-9_.$'\]!:\u00C0-\uFFFF]/.test(mask.charAt(m.index - 1))) continue;
        var q = m[1] != null ? f.substr(m.index + 1, m[1].length).replace(/''/g, "'") : null, two = q != null && !/^\[/.test(q) ? /^([^:]+):([^:]+)$/.exec(q) : null;
        w = fn(q != null ? two ? two[1] : q : m[2], q != null ? two ? two[2] : "" : m[3] || "", m[4], m.index, m.index + m[0].length);
        if (typeof w === "string") {
          out += f.slice(last, m.index) + w;
          last = m.index + m[0].length;
        }
      }
      return out + f.slice(last);
    }
    function farFind(name, own) {
      var L = AT.host.list(), lo = farLow(name), me = own ? L.filter(function(x) {
        return x.id === own;
      })[0] : null, is = function(k) {
        return function(x) {
          return !!x[k] && farLow(x[k]) === lo;
        };
      }, hit;
      hit = me && me.book ? L.filter(function(x) {
        return x.book === me.book && is("tab")(x);
      })[0] : null;
      if (hit) return hit.id;
      hit = L.filter(is("name"))[0];
      if (hit) return hit.id;
      hit = L.filter(is("tab"));
      return hit.length === 1 ? hit[0].id : "";
    }
    function farRun(a, b, own) {
      var L = AT.host.list(), by = function(id) {
        return L.filter(function(x) {
          return x.id === id;
        })[0];
      }, A = by(farFind(a, own)), B = A && by(farFind(b, A.id)), T, i, j;
      if (!A || !B || !A.book || A.book !== B.book) return [];
      T = L.filter(function(x) {
        return x.book === A.book;
      }).sort(function(x, y) {
        return x.no - y.no;
      });
      i = T.indexOf(A);
      j = T.indexOf(B);
      return T.slice(Math.min(i, j), Math.max(i, j) + 1).map(function(x) {
        return x.id;
      });
    }
    function runArea(area, b) {
      return b && area.indexOf(":") < 0 ? area + ":" + area : area;
    }
    function farShape(id) {
      return AT.host && AT.host.shape && AT.host.shape(id) || "";
    }
    var OFF = "off";
    function farLetters(id) {
      return AT.host && AT.host.letters && AT.host.letters(id) || null;
    }
    function farRuns(l, a, b) {
      var at2 = function(c2) {
        return c2 < l.length ? l[c2] : c2;
      }, x = at2(a), c;
      if (x < 0) return -1;
      for (c = a + 1; c <= b && c <= l.length; c++) if (at2(c) !== x + c - a) return -1;
      return x;
    }
    function farCols(p, l) {
      var a = p.b ? Math.min(p.a.c, p.b.c) : p.a.c, b = p.b ? Math.max(p.a.c, p.b.c) : a, x = farRuns(l, a, b), to = function(e) {
        return Object.assign({}, e, { c: e.c - a + x });
      };
      return x < 0 ? null : { a: to(p.a), b: p.b ? to(p.b) : null };
    }
    function farSides(p, l, alone) {
      if (!p.b) return null;
      var a = Math.min(p.a.c, p.b.c), b = Math.max(p.a.c, p.b.c), R = [], c, x, lo, hi;
      for (c = a; c <= b; c++) {
        if (c >= l.length && R.length) {
          if (R[R.length - 1][1] === c - 1) R[R.length - 1][1] = b;
          else R.push([c, b]);
          break;
        }
        x = c < l.length ? l[c] : c;
        if (x < 0) return null;
        if (R.length && R[R.length - 1][1] === x - 1) R[R.length - 1][1] = x;
        else R.push([x, x]);
      }
      lo = Math.min.apply(null, R.map(function(q) {
        return q[0];
      }));
      hi = Math.max.apply(null, R.map(function(q) {
        return q[1];
      }));
      if (alone && hi - lo === b - a) R = [[lo, hi]];
      return R.map(function(q) {
        return { a: Object.assign({}, p.a, { c: q[0] }), b: Object.assign({}, p.b, { c: q[1] }) };
      });
    }
    function farBeside(P, say2) {
      return P.length > 1 ? "HSTACK(" + P.map(say2).join(",") + ")" : say2(P[0]);
    }
    function farAlone(text, a, b) {
      var m = /([A-Za-z.]+)\($/.exec(text.slice(0, a));
      return !!m && LISTS.test(m[1].toUpperCase()) && text.charAt(b) === ")";
    }
    function farPage(t, alone) {
      var l = t.w === OFF ? null : farLetters(t.s), p = l ? farCols(t.p, l.shown) : t.p;
      return p ? [p] : l && farSides(t.p, l.shown, alone) || [t.p];
    }
    function farAtHome(text, own) {
      var any = false, to = sheetEach(text, function(a, b, area, from, to2) {
        if (FAR_ID.test(a)) return null;
        var ids = b ? farRun(a, b, own) : [farFind(a, own)], L, me, e;
        if (!b && !ids[0]) {
          L = AT.host.list();
          me = own ? L.filter(function(x) {
            return x.id === own;
          })[0] : null;
          e = farWas(function(x) {
            return x.key === "!" && (farLow(x.name) === farLow(a) || !!x.tab && !!me && me.book === x.book && farLow(x.tab) === farLow(a));
          });
          if (e) ids = [e.id];
        }
        return ids.length && ids[0] ? ids.map(function(id) {
          var w = farShape(id), l = farLetters(id), p = l && areaOf(area), q;
          any = any || !!l;
          q = p && !l.late ? farCols(p, l.kept) : null;
          q = q ? [q] : p && !l.late ? farSides(p, l.kept, farAlone(text, from, to2)) : null;
          if (p && !q) w = OFF;
          return farBeside(q || [null], function(x) {
            return "'#" + id + (w ? "~" + w : "") + "'!" + runArea(x ? areaSay(x) : area, b);
          });
        }).join(",") : null;
      });
      return any ? fmJoined(to) : to;
    }
    function farAreas(text, id, fn, was, now) {
      if (typeof text !== "string" || !new RegExp("'#" + id + "(?:~[a-z0-9]{1,12})?'!").test(text)) return text;
      return farEach(text, function(t) {
        if (!t.p || t.s !== id || !farFits(t.w, was, !!t.p.a.all)) return null;
        var w = fn(areaSay(t.p));
        if (w === false) return null;
        var l = typeof w === "string" && /^HSTACK\((.+)\)$/.exec(w);
        if (l && l[1].split(",").every(areaOf)) return "HSTACK(" + l[1].split(",").map(function(x) {
          return farSay({ s: id, w: now || "", p: areaOf(x) });
        }).join(",") + ")";
        return typeof w === "string" && areaOf(w) ? farSay({ s: id, w: now || "", p: areaOf(w) }) : "#REF!";
      });
    }
    function farFits(w, now, all) {
      w = w || "";
      now = now || "";
      return w === now || all && (w || "00000").slice(0, 5) === (now || "00000").slice(0, 5);
    }
    function farAtSay(t, own, alone) {
      var L = AT.host.list(), q = L.filter(function(x) {
        return x.id === t.s;
      })[0], me = own && q && q.book ? L.filter(function(x) {
        return x.id === own;
      })[0] : null, e;
      if (q) return farBeside(farPage(t, alone), function(p) {
        return sheetSay(me && me.book === q.book && q.tab ? q.tab : q.name) + "!" + areaSay(p);
      });
      e = farWas(function(x) {
        return x.id === t.s;
      });
      me = e && e.book && own ? L.filter(function(x) {
        return x.id === own;
      })[0] : null;
      return e ? sheetSay(me && me.book === e.book && e.tab ? e.tab : e.name) + "!" + areaSay(t.p) : null;
    }
    function farWas(is) {
      var l = (AT.host.past ? AT.host.past() : []).filter(is);
      return l.filter(function(x) {
        return x.key === "!";
      })[0] || l[0] || null;
    }
    function farName(n2, h) {
      return "'" + String(n2).replace(/'/g, "''") + "'[" + String(h).replace(/\]/g, "]]") + "]";
    }
    function farLow(t) {
      return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim();
    }
    function farEach(text, fn) {
      var T = fmLex(text), out = "", last = 0;
      if (!T) return text;
      T.forEach(function(t) {
        var w = t.k === "far" ? fn(t) : null;
        if (typeof w === "string") {
          out += text.slice(last, t.a) + w;
          last = t.b;
        }
      });
      return out + text.slice(last);
    }
    function farHome(text, own) {
      if (!AT.host || typeof text !== "string" || !/^=/.test(text)) return text;
      if (text.indexOf("!") >= 0) text = farAtHome(text, own);
      if (!/(^|[^'])'(?!#[a-z0-9]{4,12}(?:~[a-z0-9]{1,12})?'[\[!])/.test(text)) return text;
      return farEach(text, function(t) {
        return t.s ? null : farPut(t.n, t.h);
      });
    }
    function farPut(n2, h) {
      var q = AT.host.list().filter(function(x) {
        return farLow(x.name) === farLow(n2);
      })[0], c = q && q.cols.filter(function(x) {
        return farLow(x.label) === farLow(h);
      })[0];
      if (c) return farSay({ s: q.id, c: c.key });
      c = (AT.host.past ? AT.host.past() : []).filter(function(x) {
        return x.key !== "!" && farLow(x.name) === farLow(n2) && farLow(x.head) === farLow(h);
      })[0];
      return c ? farSay({ s: c.id, c: c.key }) : null;
    }
    function farPast(t) {
      var e = (AT.host && AT.host.past ? AT.host.past() : []).filter(function(x) {
        return x.id === t.s && x.key === t.c;
      })[0];
      return e && farPut(e.name, e.head) === farSay(t) ? e : null;
    }
    function farSpoken(text, own) {
      if (!AT.host || typeof text !== "string" || text.indexOf("'#") < 0) return text;
      var L = AT.host.list();
      var any = false, to = farEach(text, function(t) {
        if (t.p) any = any || !!farLetters(t.s);
        if (t.p) return farAtSay(t, own, farAlone(text, t.a, t.b)) || "#REF!";
        var q = t.s && L.filter(function(x) {
          return x.id === t.s;
        })[0], c = q && q.cols.filter(function(x) {
          return x.key === (AT.host.key ? AT.host.key(t.s, t.c) : t.c);
        })[0];
        if (c) return farName(q.name, c.label);
        c = t.s && farPast(t);
        return c ? farName(c.name, c.head) : null;
      });
      return any ? fmJoined(to) : to;
    }
    function fars(text) {
      var out = [];
      if (typeof text !== "string" || text.indexOf("'#") < 0) return out;
      (fmLex(text) || []).forEach(function(t) {
        if (t.k === "far" && t.s && !out.some(function(x) {
          return x[0] === t.s && x[1] === t.c;
        })) out.push([t.s, t.c]);
      });
      return out;
    }
    return { reads: reads, AREA_RE: AREA_RE, FAR_AT: FAR_AT, NAME1: NAME1, areaOf: areaOf, farAreas: farAreas, farFind: farFind, farFits: farFits, farHome: farHome, farLow: farLow, farName: farName, farOf: farOf, farPast: farPast, farRuns: farRuns, farSay: farSay, farSpoken: farSpoken, fars: fars, fmMask: fmMask, runArea: runArea, sheetEach: sheetEach, sheetSay: sheetSay };
  }

  // packages/ground-links/src/sources-who-reads-joins.ts
  var FIGURE = String.fromCharCode(1);
  var END = String.fromCharCode(2);

  // packages/ground-reading/src/formula-file-taken.ts
  function fileFormula(ask) {
    var AT = ask.at, FNS = ask.engine.FNS, LATER = ask.engine.LATER, REFS = ask.engine.REFS, colAZ = ask.engine.colAZ, refSay = ask.engine.refSay, fForm = ask.engine.fForm, fmLex = ask.engine.fmLex, fmTree = ask.engine.fmTree, fmKnown = ask.engine.fmKnown, fmSingle = ask.engine.fmSingle, fmSay = ask.engine.fmSay;
    var fmMask = ask.links.fmMask, sheetSay = ask.links.sheetSay, sheetEach = ask.links.sheetEach, runArea = ask.links.runArea, NAME1 = ask.links.NAME1, AREA_RE = ask.links.AREA_RE;
    var SPEC = { "#all": 1, "#data": 1, "#headers": 1, "#totals": 1, "#this row": 1 };
    function fmSpec(f, i) {
      var n2 = f.length, j = i + 1, d = 1, inner = "", items = [], row = false, cur = null, ch;
      for (; j < n2 && d; j++) {
        ch = f.charAt(j);
        if (ch === "'" && j + 1 < n2) {
          inner += ch + f.charAt(++j);
          continue;
        }
        if (ch === "[") d++;
        else if (ch === "]" && !--d) break;
        inner += ch;
      }
      if (d) return null;
      var plain = function(t) {
        return t.replace(/'([\s\S])/g, "$1").trim();
      };
      if (!/(^|[^'])\[/.test(inner)) {
        inner = inner.trim();
        if (inner.charAt(0) === "@") {
          row = true;
          inner = inner.slice(1);
        }
        if (plain(inner)) items.push(plain(inner));
        return { items: items, row: row, end: j + 1 };
      }
      for (var k = 0; k < inner.length; k++) {
        ch = inner.charAt(k);
        if (cur !== null) {
          if (ch === "'" && k + 1 < inner.length) {
            cur += ch + inner.charAt(++k);
            continue;
          }
          if (ch === "]") {
            if (plain(cur)) items.push(plain(cur));
            cur = null;
          } else cur += ch;
          continue;
        }
        if (ch === "[") cur = "";
        else if (ch === "@") row = true;
        else if (ch === ":") items.push(":");
      }
      return { items: items, row: row, end: j + 1 };
    }
    function fmTables(f, o) {
      var mask = fmMask(f), out = "", last = 0, i = 0, why = "", n2 = mask.length;
      while (i < n2 && !why) {
        if (mask.charAt(i) === "'") {
          var q = mask.indexOf("'", i + 1);
          if (q < 0) break;
          i = q + 1;
          continue;
        }
        if (mask.charAt(i) !== "[") {
          i++;
          continue;
        }
        var a = i;
        while (a > 0 && /[A-Za-z0-9_.\\\u00C0-\uFFFF]/.test(mask.charAt(a - 1))) a--;
        var name = f.slice(a, i);
        if (/[!\]]/.test(mask.charAt(a - 1)) || name && !/^[A-Za-z_\\\u00C0-\uFFFF]/.test(name)) {
          i++;
          continue;
        }
        var sp = fmSpec(f, i);
        if (!sp) break;
        var j = sp.end - 1, items = sp.items, row = sp.row, at2 = o.at, t = o.table ? o.table(name.toUpperCase(), at2) : null;
        if (!name && /^[A-Za-z0-9_'\u00C0-\uFFFF]/.test(f.charAt(sp.end))) {
          i = sp.end;
          continue;
        }
        if (!t) {
          why = name ? "name:" + name.toUpperCase() : "read";
          break;
        }
        var part = {}, cols = [], rng = false, bad = false;
        items.forEach(function(x) {
          var lo = x.toLowerCase();
          if (x === ":") rng = true;
          else if (SPEC[lo]) {
            if (lo === "#this row") row = true;
            else part[lo] = 1;
          } else {
            var k = t.cols.map(function(c) {
              return String(c).toLowerCase();
            }).indexOf(lo);
            if (k < 0) bad = true;
            else cols.push(k);
          }
        });
        if (bad || cols.length > 2 || cols.length === 2 && !rng) {
          why = "name:" + (name || "TABLE").toUpperCase();
          break;
        }
        var c0 = t.c0 + (cols.length ? Math.min.apply(null, cols) : 0), c1 = t.c0 + (cols.length ? Math.max.apply(null, cols) : t.cols.length - 1), d0 = t.r0 + t.head, d1 = t.r1 - t.foot, r0, r1;
        if (row) {
          if (!at2 || at2[0] < d0 || at2[0] > d1) {
            why = "cell";
            break;
          }
          r0 = r1 = at2[0];
        } else if (part["#all"]) {
          r0 = t.r0;
          r1 = t.r1;
        } else if (part["#headers"] || part["#totals"]) {
          r0 = part["#headers"] ? t.r0 : part["#data"] ? d0 : d1 + 1;
          r1 = part["#totals"] ? t.r1 : part["#data"] ? d1 : d0 - 1;
        } else {
          r0 = d0;
          r1 = d1;
        }
        if (r1 < r0 || c1 < c0) {
          why = "cell";
          break;
        }
        if (t.filtered && /(^|[^A-Za-z0-9_.])(SUBTOTAL|AGGREGATE)\s*\(/i.test(mask)) {
          why = "part:SUBTOTAL";
          break;
        }
        var own = o.sheet && t.sheet != null ? o.sheet(t.sheet) : { own: true }, pre = own && own.own ? "" : sheetSay(t.sheet) + "!", cell = function(c, r) {
          return "$" + colAZ(c) + (row ? "" : "$") + (r + 1);
        };
        out += f.slice(last, a) + pre + cell(c0, r0) + (r1 > r0 || c1 > c0 ? ":" + cell(c1, r1) : "");
        last = i = j + 1;
      }
      return why ? { why: why } : { f: out + f.slice(last) };
    }
    function fmBeyond(f, o) {
      var why = "", i, mask, T0 = o.table && f.indexOf("[") >= 0 ? fmTables(f, o) : null;
      if (T0 && T0.why) return { why: T0.why, f: f };
      if (T0) f = T0.f;
      for (i = 0; i < 4 && o.name; i++) {
        var any = false;
        mask = fmMask(f).replace(/'(?:[^']|'')*'/g, function(x) {
          return new Array(x.length + 1).join("'");
        });
        f = f.replace(/[A-Za-z_\\][A-Za-z0-9_.\\]*/g, function(w, at2) {
          if (mask.substr(at2, w.length) !== w || /[A-Za-z0-9_.$!'\]\[]/.test(mask.charAt(at2 - 1)) || /^\s*[(!\[]/.test(mask.slice(at2 + w.length)) || /^(?:[A-Za-z]{1,3}[0-9]{1,7}|TRUE|FALSE)$/i.test(w)) return w;
          var d = o.name(w.toUpperCase());
          if (typeof d !== "string" || !d.trim()) return w;
          d = d.trim().replace(/^=/, "");
          any = true;
          return new RegExp("^(?:(?:'(?:[^']|'')+'|" + NAME1 + "(?::" + NAME1 + ")?)!)?" + AREA_RE + "$|^[0-9.]+$").test(d) ? d : "(" + d + ")";
        });
        if (!any) break;
        if (o.table && f.indexOf("[") >= 0) {
          T0 = fmTables(f, o);
          if (T0.why) return { why: T0.why, f: f };
          f = T0.f;
        }
      }
      var f0 = f;
      if (fmMask(f).indexOf("!") < 0) return { f: f, f0: f0 };
      f = sheetEach(f, function(a, b, area) {
        if (why || /^\[/.test(a)) return null;
        var L = b ? o.run ? o.run(a, b) : null : [a], out = [];
        if (!L || !L.length) {
          why = "sheet:" + a;
          return null;
        }
        L.forEach(function(name) {
          var s = o.sheet ? o.sheet(name) : null;
          if (why) return;
          if (!s) why = "sheet:" + name;
          else if (s.circle) why = "circle";
          else out.push(s.own ? runArea(area, b) : "'#" + s.id + (s.mark ? "~" + s.mark : "") + "'!" + runArea(area, b));
        });
        return why ? null : out.join(",");
      });
      return why ? { why: why, f: f0 } : { f: f, f0: f0 };
    }
    var FILE_MARK = /_xl(?:fn|ws|udf)\./gi, WHOLE = /(^|[^A-Za-z0-9_.$!])\$?(?:[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|[0-9]{1,7}:\$?[0-9]{1,7})(?![A-Za-z0-9_.(!])/;
    function fmBare(text) {
      var f = String(text), Q = [], i, j, d, m, re = /_xlfn\.(SINGLE|ANCHORARRAY)\(/i;
      f = f.replace(/"(?:[^"]|"")*"|'(?:[^']|'')*'/g, function(x) {
        return "" + (Q.push(x) - 1) + "";
      });
      while (m = re.exec(f)) {
        for (i = m.index + m[0].length, d = 1, j = i; j < f.length && d; j++) d += f.charAt(j) === "(" ? 1 : f.charAt(j) === ")" ? -1 : 0;
        if (d) break;
        f = f.slice(0, m.index) + (/^s/i.test(m[1]) ? "@" + f.slice(i, j - 1) : f.slice(i, j - 1) + "#") + f.slice(j);
      }
      f = f.replace(/([(,]\s*)_xlop\.([\p{L}_][\p{L}\p{N}_.]*)(?=\s*,)/giu, function(x, a, b, at2, all) {
        return new RegExp("_xlop\\." + b.replace(/\./g, "\\.") + "(?![\\p{L}\\p{N}_.])", "iu").test(all.slice(0, at2)) ? x : a + "[" + b + "]";
      }).replace(/_xl(?:pm|op|eta)\./gi, "").replace(FILE_MARK, "");
      return f.replace(/\u0001(\d+)\u0001/g, function(x, k) {
        return Q[+k];
      });
    }
    function fmCome(text, o) {
      var f = fmBare("=" + String(text == null ? "" : text).replace(/^\s*=/, "")), said = f, lost = false, i;
      var plain = f, keep = function(why2) {
        return { fm: (said.indexOf("'#") >= 0 ? plain : said).slice(0, AT.read.LIMITS.fm), ff: 1, why: why2 };
      };
      if (f.length > AT.read.LIMITS.fm) return keep("read");
      if (f.indexOf("'#") >= 0) return keep("sheet");
      var far0 = fmBeyond(f, o);
      if (far0.why) {
        said = plain = far0.f;
        return keep(far0.why);
      }
      f = far0.f;
      plain = far0.f0;
      if (f.length > AT.read.LIMITS.fm) return keep("read");
      var bare = f.replace(/"(?:[^"]|"")*"/g, '""'), T = fmLex(f);
      if (!T || !T.length) return keep(/[\[!]/.test(bare) ? "sheet" : WHOLE.test(bare) ? "column" : "read");
      if (T.some(function(t) {
        return t.k === "sheet" || t.k === "op" && t.v === "!";
      })) return keep("sheet");
      if (WHOLE.test(bare)) return keep("column");
      var day = false, at2 = function(t) {
        var r = o.row(t.r), c = o.col(t.c);
        if (!(r >= 0) || !(c >= 0)) {
          lost = true;
          return null;
        }
        if (o.days && o.days(c)) day = true;
        return { r: r, c: c, ar: t.ar, ac: t.ac };
      };
      var g = fmSay(f, function(t) {
        var x = at2(t);
        return x ? refSay(x) : null;
      }, function(a, b) {
        var x = at2(a), y = at2(b);
        if (!x || !y) return null;
        if (b.r < a.r || b.c < a.c || y.r - x.r !== b.r - a.r || y.c - x.c !== b.c - a.c) {
          lost = lost || "order";
          return null;
        }
        for (i = a.c + 1; i < b.c; i++) if (o.col(i) !== x.c + (i - a.c)) {
          lost = lost || (o.col(i) < 0 ? true : "order");
          return null;
        }
        return refSay(x) + ":" + refSay(y);
      });
      if (lost) return keep(lost === "order" ? "order" : "cell");
      if (day) {
        said = g;
        return keep("day");
      }
      o.names = false;
      said = g;
      if (fmKnown(g)) {
        var odd = fmOdd(fmTree(g), o);
        if (odd) return keep("part:" + odd);
        if (o.at) g = fmHere(f, g, o.at);
        if (!o.arr) g = fmSingle(g);
        return g.length > AT.read.LIMITS.fm ? keep("read") : { fm: g, ff: 0, why: "" };
      }
      var why = "read";
      T.some(function(t, k) {
        if (t.k !== "id" || t.v === "TRUE" || t.v === "FALSE") return false;
        var fn = T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(";
        if (fn && Object.prototype.hasOwnProperty.call(FNS, t.v)) return false;
        why = (fn ? "fn:" : "name:") + t.v;
        return true;
      });
      return keep(why);
    }
    function fmHere(f, g, P) {
      var T = fmLex(f), U = fmLex(g), L = [], out = "", last = 0;
      if (!T || !U || T.length !== U.length) return g;
      var is = function(t, v) {
        return !!t && t.k === "op" && v.indexOf(t.v) >= 0;
      }, tight = ["*", "/", "^", "%"];
      U.forEach(function(t, i) {
        var col = t.v === "COLUMN", a = i + 2, z, k;
        if (t.k !== "id" || t.v !== "ROW" && !col || !is(U[i + 1], ["("])) return;
        z = is(U[a], [")"]) ? a : U[a] && U[a].k === "ref" ? is(U[a + 1], [":"]) ? a + 3 : a + 1 : 0;
        if (!z || !is(U[z], [")"])) return;
        k = z === a ? P[col ? 1 : 0] - P[col ? 3 : 2] : col ? T[a].c - U[a].c : T[a].r - U[a].r;
        if (k) L.push({ i: i, z: z, k: k, col: col });
      });
      L.forEach(function(x, n2) {
        var y = L[n2 + 1], free = !is(U[x.i - 1], ["-"].concat(tight));
        if (x.out) return;
        if (y && free && y.i === x.z + 2 && is(U[x.z + 1], ["-"]) && y.k === x.k && y.col === x.col && !is(U[y.z + 1], tight)) {
          y.out = true;
          return;
        }
        var a = U[x.i].a, b = U[x.z].b, by = x.k, own = U[x.z + 2];
        if (free && is(U[x.z + 1], ["+", "-"]) && own && own.k === "n" && !is(U[x.z + 3], tight)) {
          by += U[x.z + 1].v === "-" ? -own.v : own.v;
          own = own.b;
        } else own = 0;
        var say2 = g.slice(a, b) + (by ? (by > 0 ? "+" : "") + +by.toPrecision(15) : "");
        out += g.slice(last, a) + (own || free && !U[x.z + 1] && U[x.i].a === 1 ? say2 : "(" + say2 + ")");
        last = own || b;
      });
      return out + g.slice(last);
    }
    function fmSome(x, fn) {
      return !!x && !!x.k && (fn(x) || fmSome(x.a, fn) || fmSome(x.b, fn) || fmSome(x.f, fn) || (x.args || []).some(function(y) {
        return fmSome(y, fn);
      }));
    }
    var ODD = { DATEDIF: [2, ["D", "M", "Y", "YM", "YD"]], WEEKDAY: [1, ["1", "2", "3", "11", "12", "13", "14", "15", "16", "17"]] };
    function fmStays(y, o) {
      var c = y.args[0], T, m, q;
      if (o.stands === false) return false;
      if (y.n === "OFFSET" || !c) return true;
      T = c.k === "s" || c.k === "n" ? String(c.v) : c.k === "ref" && o.text ? String(o.text(c.r, c.c)) : null;
      if (T === null || c.k === "ref" && !T) return !o.named && (!!o.all || !fmSome(c, function(x) {
        return x.k === "s" && x.v.indexOf("!") >= 0;
      }));
      m = /^\s*(?:(?:'((?:[^']|'')+)'|([^'!]+))!)?([^!]+?)\s*$/.exec(T);
      if (!m || !/^(?:\$?[A-Z]{1,3}\$?[0-9]{1,7}(?::\$?[A-Z]{1,3}\$?[0-9]{1,7})?|\$?[A-Z]{1,3}:\$?[A-Z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7}|R(?:\d+|\[-?\d+\])?(?:C(?:\d+|\[-?\d+\])?)?(?::R?(?:\d+|\[-?\d+\])?(?:C(?:\d+|\[-?\d+\])?)?)?)$/i.test(m[3])) return false;
      if (!m[1] && !m[2]) return true;
      q = o.sheet ? o.sheet(m[1] ? m[1].replace(/''/g, "'") : m[2].trim()) : null;
      if (!q || q.circle) return false;
      if (q.id && o.asks) o.asks.push(q.id);
      return true;
    }
    function fmPlaced(text) {
      return fmKnown(text) && !fmSome(fmTree(text), function(y) {
        return y.k === "fn" && LATER.indexOf(y.n) >= 0 && (REFS[y.n] === 1 || /^(CELL|SHEETS?)$/.test(y.n) || y.args.length < FNS[y.n][0] || y.args.length > FNS[y.n][1]);
      });
    }
    function fmOdd(x, o) {
      o = o || {};
      var bad = "", text = o.text;
      fmSome(x, function(y) {
        if (y.k !== "fn") return false;
        var F = FNS[y.n], c, T, u = ODD[y.n];
        if (y.args.length < F[0] || y.args.length > F[1]) return !!(bad = y.n);
        if (u && (c = y.args[u[0]]) && (c.k === "s" || c.k === "n") && u[1].indexOf(String(c.v).toUpperCase()) < 0) return !!(bad = y.n);
        if (REFS[y.n] && !fmStays(y, o)) return !!(bad = y.n);
        if (y.n === "CELL" && (o.stands === false || y.args.length < 2 || y.args[0].k !== "s" || !/^(address|col|row|contents|type)$/i.test(y.args[0].v.trim()))) return !!(bad = y.n);
        if (/^SHEETS?$/.test(y.n) && !o.all) return !!(bad = y.n);
        if (y.n !== "TEXT") return false;
        c = y.args[1];
        T = c.k === "s" || c.k === "n" ? String(c.v) : c.k === "ref" && text ? String(text(c.r, c.c)) : null;
        if (T === null) return !!(bad = y.n);
        T = fForm(T);
        if (T.bad) return !!(bad = y.n);
        if (T.names) o.names = Math.max(o.names || 0, T.names);
        return false;
      });
      return bad;
    }
    function fmKept(text) {
      var T = typeof text === "string" ? fmLex(text) : null, out = {}, sh = -1;
      if (!T) return typeof text === "string" && /\[[^\]]*\][^!]*!/.test(text.replace(/"(?:[^"]|"")*"/g, '""')) ? { file: true } : out;
      var un = T.filter(function(t, k) {
        return t.k === "id" && T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(" && !Object.prototype.hasOwnProperty.call(FNS, t.v);
      })[0];
      if (un) return { fn: un.v };
      if (T.some(function(t, k) {
        if (t.k === "sheet" || t.k === "op" && t.v === "!") {
          sh = t.k === "sheet" ? k : k - 1;
          return true;
        }
        return false;
      })) {
        var st = T[sh], nm = st && st.k === "sheet" ? text.slice(st.a + 1, st.b - 1).replace(/''/g, "'") : st && (st.k === "id" || st.k === "ref") ? text.slice(st.a, st.b) : "";
        return /^\[/.test(nm) ? { file: true } : { sheet: nm || true };
      }
      if (WHOLE.test(text.replace(/"(?:[^"]|"")*"/g, '""'))) return { column: true };
      var colon = function(x) {
        return !!x && x.k === "op" && x.v === ":";
      };
      T.some(function(t, k) {
        if (t.k !== "id" || t.v === "TRUE" || t.v === "FALSE") return false;
        var fn = T[k + 1] && T[k + 1].k === "op" && T[k + 1].v === "(";
        if (fn && Object.prototype.hasOwnProperty.call(FNS, t.v)) return false;
        if (!fn && /^[A-Z]{1,3}$/.test(t.v) && (colon(T[k + 1]) || colon(T[k - 1]))) {
          out = { column: true };
          return false;
        }
        out = fn ? { fn: t.v } : { name: t.v };
        return true;
      });
      if (out.fn || out.name || out.column || !fmKnown(text)) return out;
      var odd = fmOdd(fmTree(text));
      return odd ? { part: odd } : out;
    }
    return { come: fmCome, kept: fmKept, here: fmHere, bare: fmBare, placed: fmPlaced, odd: fmOdd, some: fmSome };
  }

  // packages/ground-reading/src/formula-language-workbook-writes.ts
  function workbookLanguage(ask) {
    var AT = ask.at, fmCome = ask.come, fmSome = ask.some, MAYBE = ask.engine.MAYBE, TONGUES = ask.engine.TONGUES, tongue = ask.engine.tongue, words = ask.engine.words, fmTree = ask.engine.fmTree, fmShift = ask.engine.fmShift, fmLive = ask.engine.fmLive, isE = ask.engine.isE, fStr = ask.engine.fStr;
    var NAMED, EXACT;
    var RUNG = /[A-Za-z\u00c0-\u024f]+\.?/g, TRIES = 366, FEWER = 40;
    var SHARED = {};
    "april august september november december jan feb mar apr jun jul aug sep sept nov dec januar februar juni juli oktober mai okt marzo abril agosto abr ago dic dom s\xE1b domingo s\xE1bado mars novembre oct".split(" ").forEach(function(n2) {
      SHARED[n2] = 1;
    });
    function tongueIds() {
      var out = [];
      Object.keys(TONGUES).forEach(function(l) {
        TONGUES[l][1].forEach(function(x, a) {
          TONGUES[l][3].forEach(function(y, b) {
            out.push(a || b ? l + "-" + a + b : l);
          });
        });
      });
      return out;
    }
    function allNames() {
      if (NAMED) return;
      NAMED = {};
      EXACT = {};
      ["en"].concat(tongueIds()).forEach(function(id) {
        var q = tongue(id) || { M: AT.read.RUNS_ON[1], m: AT.read.MON.concat(["Sept"]), D: AT.read.RUNS_ON[3], d: AT.read.RUNS_ON[2] };
        [q.M, q.m, q.D, q.d].forEach(function(l) {
          l.forEach(function(n2) {
            (EXACT[n2] = EXACT[n2] || {})[id] = 1;
            n2 = low1(n2);
            (NAMED[n2] = NAMED[n2] || {})[id] = 1;
          });
        });
      });
    }
    function low1(w) {
      return String(w).toLowerCase().replace(/\.$/, "");
    }
    function wrote(en, w) {
      var last = 0, re = "", any = false, m;
      en = String(en);
      en.replace(RUNG, function(x, i) {
        var q = NAMED[low1(x)];
        if (!q || !q.en) return x;
        any = true;
        re += plainRe(en.slice(last, i)) + "([^\\s\\d]+)";
        last = i + x.length;
        return x;
      });
      m = any ? new RegExp("^" + re + plainRe(en.slice(last)) + "$").exec(w) : null;
      return m && m.slice(1).every(function(x) {
        return /^[^\x00-\x26\x28-\x2c\x2f-\x40\x5b-\x60\x7b-\x7f]+$/.test(x) && /[^\x00-\x40\x5b-\x60\x7b-\x7f]/.test(x);
      }) ? m.slice(1) : null;
    }
    function plainRe(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\d+/g, "\\d+");
    }
    function fmTongues(sheets) {
      var was = AT.host;
      try {
        return tonguesOf(sheets);
      } catch (e) {
        Promise.reject(e);
        return sheets.map(function() {
          return { id: "en", still: [] };
        });
      } finally {
        AT.host = was;
      }
    }
    function tonguesOf(sheets) {
      allNames();
      var BY = {}, BOX = {};
      AT.host = { turn: function() {
        return 0;
      }, column: function() {
        return { why: "nocol" };
      }, area: boxed };
      var ALL = ["en"].concat(tongueIds()), BASE = ALL.filter(function(id) {
        return id.length === 2;
      }), S = sheets.map(function(g) {
        var s = { g: g, L: [], K: {}, R: {}, line: /* @__PURE__ */ new Map(), r: -1, c: -1, fm: "", id: "" };
        g.at.forEach(function(r, i) {
          s.line.set(r, g.rows[i]);
        });
        if (g.id) BY[g.id] = s;
        return s;
      }), first = "";
      S.forEach(function(s) {
        asked(s);
        if (!shown(s)) named(s);
      });
      S.forEach(function(s) {
        if (s.id && !first) first = s.id;
      });
      return S.map(function(s) {
        if (!s.id) s.id = first && first !== "?" && (!s.may || s.may[first]) && !against(s, first) ? first : "en";
        var still = {};
        if (s.id !== "en" && s.id !== "?") s.L.forEach(function(q) {
          var l = q.fig || fits(s, q, s.id) ? null : names1(s, q);
          if (l && l.some(function(w) {
            return !knownBy(s, q, w)[s.id];
          })) still[q.c] = 1;
        });
        return { id: s.id, still: Object.keys(still).map(Number) };
      });
      function asked(s) {
        var had = {}, first1 = {};
        (s.g.list || []).forEach(function(q) {
          var t = q[2], si = q[3], o, x, w, seen, k, fig;
          if (si != null) {
            if (typeof t === "string") first1[si] = { t: t, r: q[0], c: q[1], on: MAYBE.test(t) };
            else {
              o = first1[si];
              if (!o || !o.on) return;
            }
          } else if (typeof t !== "string") return;
          if (q[4] && q[4] !== 2 || t && !MAYBE.test(t)) return;
          w = word(s, q[0], q[1]);
          if (!w) return;
          k = q[1];
          seen = had[k] || (had[k] = { by: /* @__PURE__ */ new Set(), n: 0, hit: 0 });
          if (seen.n >= FEWER && (seen.by.has(w) || seen.by.size >= TRIES)) return;
          fig = !!AT.read.tnum(w);
          if (seen.n >= FEWER && fig && (none(w) || ++seen.hit > FEWER)) return;
          seen.by.add(w);
          seen.n++;
          t = typeof t === "string" ? t : fmShift("=" + first1[si].t.replace(/^=/, ""), q[0] - first1[si].r, q[1] - first1[si].c);
          o = Object.assign({ row: same, col: same, text: function(r, c) {
            return word(s, r, c);
          }, at: [q[0], q[1], q[0], q[1]] }, s.g.round);
          x = fmCome(t, o);
          if (x.ff || !o.names || q[4] === 2 && x.fm.indexOf("'#") >= 0) return;
          var T = fmTree(x.fm), of = function(re) {
            return fmSome(T, function(y) {
              return y.k === "fn" && re.test(y.n);
            });
          };
          s.L.push({ r: q[0], c: q[1], fm: x.fm, T: T, w: w, by: {}, fig: fig, brief: o.names > 1, clock: of(/^(TODAY|NOW)$/), cased: of(/^(UPPER|LOWER|PROPER)$/) });
        });
      }
      function boxed(id, B) {
        var s = BY[id], key = id + "|" + B.join(), g = [], r, c, l;
        if (!s) return { why: "gone" };
        if (BOX[key]) return BOX[key];
        for (r = B[0]; r <= Math.min(B[1], s.g.n - 1); r++) {
          l = [];
          for (c = B[2]; c <= B[3]; c++) l.push(words(word(s, r, c), null));
          g.push(l);
        }
        return BOX[key] = { g: g };
      }
      function same(i) {
        return i;
      }
      function word(s, r, c) {
        var w = (s.line.get(r) || [])[c];
        return w == null ? "" : String(w);
      }
      function told(s, q, id) {
        if (q.by[id] !== void 0) return q.by[id];
        var K = s.K[id] || (s.K[id] = fmLive({ n: s.g.n, m: s.g.m, days: 1, tg: id, at: function(r, c) {
          var w = word(s, r, c);
          return r === s.r && c === s.c ? { t: w, fm: s.fm } : w;
        } })), x;
        s.r = q.r;
        s.c = q.c;
        s.fm = q.fm;
        try {
          x = K.at(q.r, q.c);
          x = x ? isE(x.v) ? x.v.e : typeof x.v === "number" ? x.v : fStr(x.v) : "";
        } catch (e) {
          x = "";
        }
        s.r = s.c = -1;
        return q.by[id] = x;
      }
      function fits(s, q, id) {
        var x = told(s, q, id), n2;
        if (typeof x !== "number") return x === q.w;
        n2 = AT.read.tnum(q.w);
        return !!n2 && Math.abs(n2.v - x) <= 1e-9 * Math.max(1, Math.abs(x));
      }
      function none(x) {
        return x === 0 || x === "" || x === "0" || x === "#N/A" || x === "FALSE";
      }
      function names1(s, q) {
        return q.fig || !/[\ue000-\uf8ff]/.test(told(s, q, "zz")) ? null : wrote(told(s, q, "en"), q.w);
      }
      function found(s, q) {
        return !q.clock && !none(q.w) && none(told(s, q, "zz"));
      }
      function lost(s, q, id) {
        return told(s, q, id) === told(s, q, "zz");
      }
      function against(s, id) {
        return id !== "en" && !s.L.some(function(q) {
          return found(s, q);
        }) && s.L.some(function(q) {
          return !q.clock && none(q.w) && none(told(s, q, "zz")) && !lost(s, q, id);
        });
      }
      function knownBy(s, q, w) {
        var out = Object.assign({}, q.cased ? NAMED[low1(w)] : EXACT[w]);
        (q.brief ? ALL : BASE).forEach(function(id) {
          if (fits(s, q, id)) out[id] = 1;
        });
        return out;
      }
      function most(s, by) {
        var top = "", l;
        ALL.forEach(function(id) {
          if (by[id] > (by[top] || 0)) top = id;
        });
        if (!top) return "";
        l = ALL.filter(function(id) {
          return by[id] === by[top];
        });
        if (l.some(function(id) {
          return id.slice(0, 2) !== top.slice(0, 2);
        })) {
          s.may = {};
          l.forEach(function(id) {
            s.may[id] = 1;
          });
          return "";
        }
        return top;
      }
      function shown(s) {
        var by = {}, had = {}, strange = 0, n2 = 0;
        s.L.forEach(function(q) {
          (names1(s, q) || []).forEach(function(w) {
            if (had[w]) return;
            had[w] = 1;
            n2++;
            var l = Object.keys(knownBy(s, q, w));
            if (!l.length) strange++;
            l.forEach(function(id) {
              by[id] = (by[id] || 0) + 1;
            });
          });
        });
        if (n2) s.id = strange > Math.max.apply(null, [0].concat(Object.keys(by).map(function(id) {
          return by[id];
        }))) ? "?" : most(s, by);
        return !!s.id;
      }
      function asks(s, q) {
        if (q.asks) return q.asks;
        var out = q.asks = [], has = function(x) {
          return fmSome(x, function(y) {
            return y.k === "fn" && y.n === "TEXT";
          });
        }, put = function(w) {
          if (/^[^\s\d]{2,}$/.test(w)) out.push(low1(w));
        };
        var take = function(x) {
          var c, k, r, l, o = s, b;
          if (x.k === "s") put(x.v);
          else if (x.k === "ref") put(word(s, x.r, x.c));
          else if (x.k === "far" && x.p && (o = BY[x.s])) {
            b = x.p.b;
            if (!b) {
              put(word(o, x.p.a.r, x.p.a.c));
              return;
            }
            x = { k: "rng", a: x.p.a, b: b };
          }
          if (x.k !== "rng") return;
          c = Math.min(x.a.c, x.b.c);
          r = x.a.all ? 0 : Math.min(x.a.r, x.b.r);
          b = x.a.all ? o.g.n - 1 : Math.max(x.a.r, x.b.r);
          k = (o.g.id || "") + "," + c + "," + r + "," + b;
          if (!(l = s.R[k])) {
            var by = {};
            for (var z = Math.min(b, r + 2e3); r <= z; r++) by[word(o, r, c)] = 1;
            l = s.R[k] = Object.keys(by).slice(0, 400);
          }
          l.forEach(put);
        };
        fmSome(q.T, function(x) {
          if (x.k === "op" && (x.o === "=" || x.o === "<>")) {
            if (has(x.a)) take(x.b);
            else if (has(x.b)) take(x.a);
          } else if (x.k === "fn" && x.n === "SWITCH" && has(x.args[0])) x.args.forEach(function(y, i) {
            if (i % 2 && i < x.args.length - 1) take(y);
          });
          else if (x.k === "fn" && x.args.some(function(y) {
            return y.k !== "rng" && has(y);
          })) x.args.forEach(function(y) {
            if (y.k === "rng" || y.k === "far" && y.p && y.p.b) take(y);
          });
          return false;
        });
        return out;
      }
      function named(s) {
        var by = {}, words2 = {}, sure = {}, l, top, ids, F, brief = s.L.some(function(q) {
          return q.brief;
        });
        s.L.forEach(function(q) {
          asks(s, q).forEach(function(w) {
            words2[w] = 1;
          });
        });
        Object.keys(words2).forEach(function(w) {
          var k = Object.keys(NAMED[w] || {}), a = k[0];
          k.forEach(function(x) {
            by[x] = (by[x] || 0) + 1;
          });
          if (a && !SHARED[w] && k.every(function(x) {
            return x.slice(0, 2) === a.slice(0, 2);
          })) sure[a.slice(0, 2)] = 1;
        });
        ids = ALL.filter(function(x) {
          return by[x] && (brief || x.length === 2);
        }).sort(function(a, b) {
          return by[b] - by[a] || ALL.indexOf(a) - ALL.indexOf(b);
        });
        var gives = function(x) {
          return F.some(function(q) {
            return !lost(s, q, x);
          });
        }, lacks = function(x) {
          return F.some(function(q) {
            return lost(s, q, x) && asks(s, q).some(function(w) {
              return !(NAMED[w] || {})[x];
            });
          });
        };
        l = Object.keys(sure);
        if (l.length > 1) {
          F = s.L.filter(function(q) {
            return found(s, q);
          });
          l = l.filter(gives);
          if (l.length !== 1) {
            s.may = {};
            return;
          }
        }
        if (l.length) {
          ids = ids.filter(function(x) {
            return x.slice(0, 2) === l[0];
          });
          if (against(s, ids[0])) {
            s.may = {};
            return;
          }
          if (ids.length > 1) {
            F = s.L.filter(function(q) {
              return found(s, q);
            });
            s.id = ids.filter(gives)[0];
          }
          s.id = s.id || ids[0];
          return;
        }
        F = s.L.filter(function(q) {
          return found(s, q);
        });
        if (!ids.length) ids = ["en"];
        if (F.length) {
          for (var i = 0; i < ids.length; i++) if (gives(ids[i]) && !lacks(ids[i])) {
            s.id = ids[i];
            return;
          }
          if (ids.every(lacks)) {
            s.id = BASE.filter(function(x) {
              return F.every(function(q) {
                return fits(s, q, x);
              });
            })[0] || "?";
            return;
          }
        }
        top = most(s, by);
        if (top && against(s, top)) s.may = {};
        else s.id = top;
      }
    }
    return { tongues: fmTongues };
  }

  // packages/ground-reading/src/sheetbook-workbook-read.ts
  var BOOK = /* @__PURE__ */ Object.freeze({ text: 24e6, cells: 6e4, rows: 5e3, cols: 200, sheets: 60, html: 3e6 });
  function xun(s) {
    return String(s == null ? "" : s).replace(/&([#]x[0-9a-fA-F]{1,6}|#[0-9]{1,7}|lt|gt|amp|quot|apos|nbsp);/g, function(m, k) {
      if (k === "lt") return "<";
      if (k === "gt") return ">";
      if (k === "amp") return "&";
      if (k === "quot") return '"';
      if (k === "apos") return "'";
      if (k === "nbsp") return " ";
      var n2 = k.charAt(1) === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
      return n2 > 0 && n2 < 1114112 && !(n2 >= 55296 && n2 < 57344) ? String.fromCodePoint(n2) : "";
    });
  }
  function workbookRead(ask) {
    var BLACK = ask.BLACK, LIMITS = ask.LIMITS, HEX = ask.HEX, SIDES = ask.SIDES, nfBook = ask.nfBook, FORMULA = ask.formula, fmLex = ask.fmLex, fmSay = ask.fmSay, fmShift = ask.fmShift, refSay = ask.refSay, colNo = ask.colNo, colAZ = ask.colAZ, numSay = ask.numSay, tnum = ask.tnum, tfig = ask.tfig, tfmt = ask.tfmt, tdOf = ask.tdOf, tdfmt = ask.tdfmt, table = ask.table, tput = ask.tput, line2 = ask.line, words = ask.words, r2 = ask.r2;
    function xat(tag, k) {
      var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')").exec(tag);
      return m ? xun(m[1] != null ? m[1] : m[2]) : "";
    }
    function xeach(xml, name, fn, cap) {
      var re = new RegExp("<(?:[A-Za-z0-9]+:)?" + name + "(?=[\\s/>])([^>]*?)(?:/>|>([\\s\\S]*?)</(?:[A-Za-z0-9]+:)?" + name + ">)", "g"), m, n2 = 0;
      while (m = re.exec(xml)) {
        if (fn(m[1] || "", m[2] || "", n2) === false) break;
        if (++n2 >= (cap || 1e6)) break;
      }
    }
    function xin(xml, name) {
      var got = "";
      xeach(xml, name, function(a, inner) {
        got = inner;
        return false;
      });
      return got;
    }
    function xtext(inner) {
      var out = "";
      xeach(String(inner).replace(/<(?:[A-Za-z0-9]+:)?rPh\b[\s\S]*?<\/(?:[A-Za-z0-9]+:)?rPh>/g, ""), "t", function(a, t) {
        out += t;
      });
      return xun(out).replace(/_x([0-9A-Fa-f]{4})_/g, function(m, h) {
        var n2 = parseInt(h, 16);
        return n2 === 10 || n2 === 13 ? "\n" : n2 < 32 ? "" : String.fromCharCode(n2);
      });
    }
    function boxOf(s) {
      var m = /^\s*\$?([A-Za-z]{1,3})\$?([0-9]{1,7})(?:\s*:\s*\$?([A-Za-z]{1,3})\$?([0-9]{1,7}))?\s*$/.exec(String(s == null ? "" : s));
      if (!m || +m[2] < 1 || m[4] && +m[4] < 1) return null;
      var r0 = +m[2] - 1, c0 = colNo(m[1]), r1 = m[4] ? +m[4] - 1 : r0, c1 = m[3] ? colNo(m[3]) : c0;
      return [Math.min(r0, r1), Math.min(c0, c1), Math.max(r0, r1), Math.max(c0, c1)];
    }
    function boxSay(b) {
      return b ? colAZ(b[1]) + (b[0] + 1) + (b[2] !== b[0] || b[3] !== b[1] ? ":" + colAZ(b[3]) + (b[2] + 1) : "") : "";
    }
    var BOOK_THEME = ["FFFFFF", "000000", "EEECE1", "1F497D", "4F81BD", "C0504D", "9BBB59", "8064A2", "4BACC6", "F79646", "0000FF", "800080"];
    function bookCol(tag, B) {
      if (!tag) return "";
      var rgb = xat(tag, "rgb"), th = xat(tag, "theme"), hx = "";
      if (/^[0-9A-Fa-f]{8}$/.test(rgb)) hx = rgb.slice(2);
      else if (/^[0-9A-Fa-f]{6}$/.test(rgb)) hx = rgb;
      else if (/^[0-9]{1,2}$/.test(th) && +th < 12) hx = B && B.theme && B.theme[+th] || BOOK_THEME[+th];
      if (!hx) return "";
      var t = parseFloat(xat(tag, "tint")), c = [0, 2, 4].map(function(i) {
        var v = parseInt(hx.substr(i, 2), 16);
        if (isFinite(t) && t) v = t < 0 ? v * (1 + Math.max(-1, t)) : v + (255 - v) * Math.min(1, t);
        return Math.max(0, Math.min(255, Math.round(v)));
      });
      return "#" + c.map(function(v) {
        return (v < 16 ? "0" : "") + v.toString(16);
      }).join("").toUpperCase();
    }
    function figWords(v, nf) {
      if (typeof v !== "number" || !isFinite(v)) return "";
      if (nf && nf.k === "date") return v >= 0 && v < 2958466 ? tdfmt(v, v < 1 ? /:00$/.test(tdfmt(v, "s")) ? "t" : "s" : Math.abs(v - Math.round(v)) > 1e-9 ? "dt" : "d") : numSay(v);
      if (nf && nf.k === "pct") return numSay(v * 100) + "%";
      if (nf && nf.k === "dur" && Math.abs(v * 86400 - Math.round(v * 86400)) < 1e-3) return tfmt(v, { k: "dur", p: "s" }).replace(/(:\d\d):00$/, "$1");
      return numSay(v);
    }
    var BOOK_LINE = { hair: [0.25], thin: [1], medium: [1.5], thick: [2.25], "double": [2.25], dashed: [1, "dash"], mediumDashed: [1.5, "dash"], dashDot: [1, "dash"], mediumDashDot: [1.5, "dash"], dashDotDot: [1, "dash"], mediumDashDotDot: [1.5, "dash"], slantDashDot: [1.5, "dash"], dotted: [1, "dot"] };
    function book(read2, names2) {
      names2 = Array.isArray(names2) ? names2 : [];
      var get = function(n2) {
        var t;
        try {
          t = read2(n2);
        } catch (e) {
          t = "";
        }
        return typeof t === "string" ? t : "";
      }, has = function(n2) {
        return names2.indexOf(n2) >= 0;
      };
      var B = { ok: false, why: "", sheets: [], macros: 0, links: 0, nf: {}, fonts: [], fills: [], borders: [], xf: [], dxf: [], shared: [], theme: null, read: get, has: has };
      var wb = get("xl/workbook.xml"), rels = get("xl/_rels/workbook.xml.rels"), rel = {};
      xeach(rels, "Relationship", function(a) {
        rel[xat(a, "Id")] = xat(a, "Target").replace(/^\/?(xl\/)?/, "xl/");
      });
      xeach(xin(wb, "sheets"), "sheet", function(a) {
        var p = rel[xat(a, "r:id")];
        if (!p || !/^xl\/worksheets\/[^\/]+\.xml$/.test(p) || !has(p)) return;
        B.sheets.push({ name: line2(words(xat(a, "name"), 200), 60) || "Sheet " + (B.sheets.length + 1), hidden: /^(hidden|veryHidden)$/.test(xat(a, "state")), path: p });
      }, BOOK.sheets);
      if (!B.sheets.length) names2.filter(function(n2) {
        return /^xl\/worksheets\/sheet[0-9]+\.xml$/.test(n2);
      }).sort(function(a, b) {
        return parseInt(a.slice(19), 10) - parseInt(b.slice(19), 10);
      }).slice(0, BOOK.sheets).forEach(function(p, i) {
        B.sheets.push({ name: "Sheet " + (i + 1), hidden: false, path: p });
      });
      if (!B.sheets.length) {
        B.why = "none";
        return B;
      }
      B.macros = names2.some(function(n2) {
        return /vbaProject\.bin$/i.test(n2);
      }) ? 1 : 0;
      B.links = names2.filter(function(n2) {
        return /^xl\/externalLinks\/[^\/]+\.xml$/.test(n2);
      }).length;
      var th = get("xl/theme/theme1.xml"), scheme = th.length < BOOK.text ? xin(th, "clrScheme") : "";
      if (scheme) {
        var by = {};
        ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"].forEach(function(k) {
          var inner = xin(scheme, k), m = /lastClr="([0-9A-Fa-f]{6})"/.exec(inner) || /srgbClr[^>]*val="([0-9A-Fa-f]{6})"/.exec(inner);
          if (m) by[k] = m[1];
        });
        B.theme = ["lt1", "dk1", "lt2", "dk2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"].map(function(k, i) {
          return by[k] || BOOK_THEME[i];
        });
      }
      var st = get("xl/styles.xml");
      if (st.length > BOOK.text) st = "";
      xeach(xin(st, "numFmts"), "numFmt", function(a) {
        var id = +xat(a, "numFmtId");
        if (id >= 0 && id < 1e5) B.nf[id] = xat(a, "formatCode");
      }, 4e3);
      var fontOf = function(inner) {
        var o = {}, on = function(k) {
          var m = new RegExp("<(?:[A-Za-z0-9]+:)?" + k + "(?=[\\s/>])([^>]*)>").exec(inner);
          return !!m && !/val="(?:0|false|none)"/.test(m[1]);
        };
        if (on("b")) o.b = 1;
        if (on("i")) o.i = 1;
        if (on("u")) o.u = 1;
        if (on("strike")) o.s = 1;
        var sz = /<(?:[A-Za-z0-9]+:)?sz\b[^>]*val="([0-9.]+)"/.exec(inner), nm = /<(?:[A-Za-z0-9]+:)?(?:name|rFont)\b[^>]*val="([^"]*)"/.exec(inner), cl = /<(?:[A-Za-z0-9]+:)?color\b([^>]*)>/.exec(inner);
        if (sz && +sz[1] > 0) o.pt = +sz[1];
        if (nm) o.font = xun(nm[1]);
        if (cl) o.c = bookCol(cl[1], B);
        return o;
      };
      var fillOf = function(inner, dx) {
        var pf = /<(?:[A-Za-z0-9]+:)?patternFill\b([^>]*)>/.exec(inner), fg = /<(?:[A-Za-z0-9]+:)?fgColor\b([^>]*)>/.exec(inner), bg = /<(?:[A-Za-z0-9]+:)?bgColor\b([^>]*)>/.exec(inner), kind = pf ? xat(pf[1], "patternType") : "";
        if (dx) return bg && bookCol(bg[1], B) || fg && bookCol(fg[1], B) || "";
        return kind === "solid" && fg ? bookCol(fg[1], B) : "";
      };
      xeach(xin(st, "fonts"), "font", function(a, inner) {
        B.fonts.push(fontOf(inner));
      }, 4e3);
      xeach(xin(st, "fills"), "fill", function(a, inner) {
        B.fills.push(fillOf(inner));
      }, 4e3);
      xeach(xin(st, "borders"), "border", function(a, inner) {
        var o = {};
        [["l", "left"], ["r", "right"], ["t", "top"], ["b", "bottom"], ["l", "start"], ["r", "end"]].forEach(function(s) {
          xeach(inner, s[1], function(sa, si) {
            var L = BOOK_LINE[xat(sa, "style")];
            if (!L) return false;
            var cl = /<(?:[A-Za-z0-9]+:)?color\b([^>]*)>/.exec(si), e = { c: cl && bookCol(cl[1], B) || "dark" };
            if (e.c === BLACK) e.c = "dark";
            if (L[0] !== 1) e.w = L[0];
            if (L[1]) e.d = L[1];
            o[s[0]] = e;
            return false;
          });
        });
        B.borders.push(o);
      }, 4e3);
      xeach(xin(st, "cellXfs"), "xf", function(a, inner) {
        var al = /<(?:[A-Za-z0-9]+:)?alignment\b([^>]*)>/.exec(inner), x = { n: +xat(a, "numFmtId") || 0, f: +xat(a, "fontId") || 0, l: +xat(a, "fillId") || 0, b: +xat(a, "borderId") || 0 };
        if (al) {
          var h = xat(al[1], "horizontal"), v = xat(al[1], "vertical");
          if (h === "left" || h === "right" || h === "center") x.al = h;
          else if (h === "centerContinuous") x.al = "center";
          if (v === "top") x.an = "t";
          else if (v === "center") x.an = "m";
        }
        B.xf.push(x);
      }, 8e3);
      xeach(xin(st, "dxfs"), "dxf", function(a, inner) {
        var f = fontOf(xin(inner, "font"));
        B.dxf.push(fillOf(xin(inner, "fill"), true) || f.c || "");
      }, 4e3);
      var ss = get("xl/sharedStrings.xml");
      if (ss.length > BOOK.text) {
        B.why = "large";
        return B;
      }
      xeach(ss, "si", function(a, inner) {
        B.shared.push(xtext(inner));
      }, 4e5);
      B.ok = true;
      return B;
    }
    function bookSheet(B, i) {
      var sh = B && B.sheets ? B.sheets[i] : null;
      if (!sh) return null;
      if (sh.S) return sh.S;
      var xml = B.read(sh.path), S = sh.S = { name: sh.name, cells: {}, n: 0, box: null, merges: [], cols: {}, rows: {}, fz: null, af: null, dv: [], cf: [], charts: 0, pivots: 0, more: false, big: false };
      if (xml.length > BOOK.text) {
        S.big = true;
        return S;
      }
      var dm = /<(?:[A-Za-z0-9]+:)?sheetData\b[^>]*>/.exec(xml), d0 = dm ? dm.index + dm[0].length : xml.length, d1 = dm ? xml.lastIndexOf("sheetData>") : xml.length;
      d1 = d1 > d0 ? xml.lastIndexOf("<", d1) : d0;
      var head = xml.slice(0, dm ? dm.index : 0), data = xml.slice(d0, d1), tail = xml.slice(d1), sharedF = {}, lastR = -1, box = [Infinity, Infinity, -1, -1];
      xeach(data, "row", function(a, inner) {
        var r = +xat(a, "r") - 1;
        if (!(r >= 0)) r = lastR + 1;
        lastR = r;
        if (r >= BOOK.rows) {
          S.more = true;
          return false;
        }
        var ht = +xat(a, "ht"), hid = xat(a, "hidden") === "1";
        if (hid || ht > 0 && xat(a, "customHeight") === "1") S.rows[r] = { h: ht > 0 && xat(a, "customHeight") === "1" ? ht : 0, hid: hid };
        var c = -1, go = true;
        xeach(inner, "c", function(ca, body) {
          var ref = /^([A-Z]{1,3})[0-9]+$/.exec(xat(ca, "r"));
          c = ref ? colNo(ref[1]) : c + 1;
          if (c >= BOOK.cols) {
            S.more = true;
            return;
          }
          var t = xat(ca, "t") || "n", s = +xat(ca, "s") || 0, vm = /<(?:[A-Za-z0-9]+:)?v\b[^>]*>([\s\S]*?)<\/(?:[A-Za-z0-9]+:)?v>/.exec(body), raw = vm ? xun(vm[1]) : null, cell = {};
          var fm = /<(?:[A-Za-z0-9]+:)?f(?=[\s\/>])([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:[A-Za-z0-9]+:)?f>)/.exec(body);
          if (fm) {
            var ft = xat(fm[1], "t"), si = xat(fm[1], "si"), text = xun(fm[2] || "").replace(/\s+/g, " ").trim();
            if (ft === "shared" && si !== "") {
              if (text) {
                sharedF[si] = { f: text, r: r, c: c };
                cell.f = text;
              } else if (sharedF[si]) cell.f = fmShift("=" + sharedF[si].f, r - sharedF[si].r, c - sharedF[si].c).slice(1);
            } else if (text) {
              cell.f = text;
              if (ft === "array" || ft === "dataTable") {
                var ab = /^([A-Z]{1,3})(\d+)(?::([A-Z]{1,3})(\d+))?$/.exec(xat(fm[1], "ref"));
                cell.arr = ft === "array" && ab ? ab[3] ? [+ab[4] - +ab[2] + 1, colNo(ab[3]) - colNo(ab[1]) + 1] : [1, 1] : 1;
              }
            }
          }
          if (t === "s") {
            cell.k = "s";
            cell.v = raw !== null && /^[0-9]+$/.test(raw) && +raw < B.shared.length ? B.shared[+raw] : "";
          } else if (t === "inlineStr") {
            cell.k = "s";
            cell.v = xtext(body);
          } else if (t === "str") {
            cell.k = "s";
            cell.v = raw || "";
          } else if (t === "b") {
            cell.k = "b";
            cell.v = raw === "1";
          } else if (t === "e") {
            cell.k = "e";
            cell.v = raw || "#VALUE!";
          } else if (raw !== null && /^-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(raw.trim())) {
            cell.k = "n";
            cell.v = Number(raw);
          } else if (t === "d" && raw) {
            cell.k = "s";
            cell.v = raw;
          }
          var holds = cell.f || cell.k && cell.v !== "";
          if (!holds && !s) return;
          if (S.n >= BOOK.cells) {
            S.more = true;
            go = false;
            return false;
          }
          if (s) cell.s = s;
          S.cells[r + ":" + c] = cell;
          S.n++;
          if (holds) {
            box[0] = Math.min(box[0], r);
            box[1] = Math.min(box[1], c);
            box[2] = Math.max(box[2], r);
            box[3] = Math.max(box[3], c);
          }
        }, BOOK.cols + 1);
        return go;
      }, BOOK.rows + 1);
      if (box[2] >= 0) S.box = box;
      xeach(head, "col", function(a) {
        var lo = +xat(a, "min") - 1, hi = Math.min(+xat(a, "max") - 1, BOOK.cols), w = +xat(a, "width"), hid = xat(a, "hidden") === "1";
        if (!(lo >= 0)) return;
        for (var c = lo; c <= hi; c++) S.cols[c] = { w: w > 0 ? w : 0, hid: hid };
      }, 400);
      var pane = /<(?:[A-Za-z0-9]+:)?pane\b([^>]*)>/.exec(head);
      if (pane && /^frozen/.test(xat(pane[1], "state"))) S.fz = { r: Math.round(+xat(pane[1], "ySplit") || 0), c: Math.round(+xat(pane[1], "xSplit") || 0) };
      xeach(tail, "mergeCell", function(a) {
        var b = boxOf(xat(a, "ref"));
        if (b && (b[2] > b[0] || b[3] > b[1])) S.merges.push(b);
      }, 4e3);
      var afOf = function(a, inner) {
        var b = boxOf(xat(a, "ref"));
        if (!b) return null;
        var af = { box: b, cols: [] };
        xeach(inner, "filterColumn", function(fa, fi) {
          var x = { c: b[1] + (+xat(fa, "colId") || 0), k: "x" }, fs = /<(?:[A-Za-z0-9]+:)?filters\b([^>]*)>/.exec(fi), top = /<(?:[A-Za-z0-9]+:)?top10\b([^>]*)>/.exec(fi), cu = /<(?:[A-Za-z0-9]+:)?customFilters\b([^>]*)>/.exec(fi);
          if (fs && !/dateGroupItem/.test(fi)) {
            x.k = "v";
            x.v = [];
            x.blank = xat(fs[1], "blank") === "1";
            xeach(fi, "filter", function(va) {
              x.v.push(xat(va, "val"));
            }, 2e3);
          } else if (top && xat(top[1], "top") !== "0" && xat(top[1], "percent") !== "1") {
            x.k = "top";
            x.n = Math.round(+xat(top[1], "val") || 10);
          } else if (cu) {
            x.k = "ops";
            x.and = xat(cu[1], "and") === "1";
            x.ops = [];
            xeach(fi, "customFilter", function(oa) {
              x.ops.push([xat(oa, "operator") || "equal", xat(oa, "val")]);
            }, 4);
          }
          af.cols.push(x);
        }, 400);
        return af;
      };
      xeach(tail, "autoFilter", function(a, inner) {
        S.af = afOf(a, inner);
        return false;
      });
      xeach(tail, "dataValidation", function(a, inner) {
        if (xat(a, "type") !== "list") return;
        var f1 = xun(xin(inner, "formula1")).trim(), boxes = xat(a, "sqref").split(/\s+/).map(boxOf).filter(Boolean);
        if (!f1 || !boxes.length) return;
        S.dv.push({ boxes: boxes, list: /^"[\s\S]*"$/.test(f1) ? f1.slice(1, -1).split(",") : null, from: boxOf(f1.replace(/^=/, "")) });
      }, 400);
      xeach(tail, "conditionalFormatting", function(a, inner) {
        var boxes = xat(a, "sqref").split(/\s+/).map(boxOf).filter(Boolean);
        if (!boxes.length) return;
        xeach(inner, "cfRule", function(ra, ri) {
          var fs = [], cols = [];
          xeach(ri, "formula", function(x, t) {
            fs.push(xun(t).trim());
          }, 3);
          xeach(ri, "color", function(ca) {
            cols.push(bookCol(ca, B));
          }, 6);
          var is = /<(?:[A-Za-z0-9]+:)?iconSet\b([^>]*)>/.exec(ri), dx = xat(ra, "dxfId");
          S.cf.push({ boxes: boxes, type: xat(ra, "type"), op: xat(ra, "operator"), f: fs, cols: cols.filter(Boolean), col: dx !== "" && B.dxf[+dx] ? B.dxf[+dx] : "", rank: +xat(ra, "rank") || 10, bottom: xat(ra, "bottom") === "1", pct: xat(ra, "percent") === "1", text: xat(ra, "text"), icons: is ? xat(is[1], "iconSet") || "3TrafficLights1" : "" });
        }, 40);
      }, 200);
      var rp = sh.path.replace(/([^\/]+)$/, "_rels/$1.rels"), srel = B.has(rp) ? B.read(rp) : "";
      xeach(srel, "Relationship", function(a) {
        var ty = xat(a, "Type"), tg = xat(a, "Target"), full = /^\//.test(tg) ? tg.slice(1) : ("xl/worksheets/" + tg).replace(/[^\/]+\/\.\.\//g, "");
        if (/\/pivotTable$/.test(ty)) S.pivots++;
        else if (/\/drawing$/.test(ty)) {
          var dr = full.replace(/([^\/]+)$/, "_rels/$1.rels");
          if (B.has(dr)) xeach(B.read(dr), "Relationship", function(da) {
            if (/\/chart(?:Ex)?$/.test(xat(da, "Type"))) S.charts++;
          }, 400);
        } else if (/\/table$/.test(ty) && !S.af && B.has(full)) {
          var tx = B.read(full);
          if (tx.length < 2e6) xeach(tx, "autoFilter", function(ta, ti) {
            S.af = afOf(ta, ti);
            return false;
          });
        }
      }, 400);
      return S;
    }
    function bookUsed(B, i) {
      var S = bookSheet(B, i);
      if (!S || !S.box) return null;
      var per = {}, k;
      for (k in S.cells) {
        var c = S.cells[k];
        if (!(c.f || c.k && c.v !== "")) continue;
        var p = k.split(":"), r = +p[0], cc = +p[1];
        var o = per[r] || (per[r] = { n: 0, lo: cc, hi: cc });
        o.n++;
        o.lo = Math.min(o.lo, cc);
        o.hi = Math.max(o.hi, cc);
      }
      var runs = [], cur = null;
      for (var r2x = S.box[0]; r2x <= S.box[2]; r2x++) {
        var q = per[r2x];
        if (!q) {
          cur = null;
          continue;
        }
        if (!cur) runs.push(cur = { r0: r2x, r1: r2x, n: 0, lo: q.lo, hi: q.hi });
        cur.r1 = r2x;
        cur.n += q.n;
        cur.lo = Math.min(cur.lo, q.lo);
        cur.hi = Math.max(cur.hi, q.hi);
      }
      if (!runs.length) return null;
      var best = runs[0];
      runs.forEach(function(x) {
        if (x.n > best.n) best = x;
      });
      if (S.af) runs.forEach(function(x) {
        if (S.af.box[0] >= x.r0 && S.af.box[0] <= x.r1) best = x;
      });
      return [best.r0, best.lo, best.r1, best.hi];
    }
    function bookCell(B, S, r, c, base) {
      var x = S.cells[r + ":" + c] || {}, st = B.xf[x.s || 0] || {}, nf = x.k === "n" || x.k === "s" || x.f ? nfBook(B, st.n || 0) : null, q = { t: "" };
      if (x.k === "s" && nf && nf.k !== "text") nf = null;
      if (nf && nf.lost && x.k === "n") q.lost = 1;
      if (x.k === "n") q.t = figWords(x.v, nf);
      else if (x.k === "b") q.t = x.v ? "TRUE" : "FALSE";
      else if (x.k === "s" || x.k === "e") q.t = String(x.v == null ? "" : x.v);
      if (x.k === "b") q.tick = 1;
      if (nf && nf.k && (x.k === "n" || nf.k === "text" || x.f && x.k !== "s")) q.nf = nf;
      var f = {}, fo = B.fonts[st.f || 0] || {}, d0 = base || {};
      if (fo.b) f.b = 1;
      if (fo.i) f.i = 1;
      if (fo.u) f.u = 1;
      if (fo.s) f.s = 1;
      if (fo.c && fo.c !== BLACK) f.c = fo.c;
      if (fo.pt && d0.pt && fo.pt !== d0.pt) f.pt = Math.max(3, Math.min(96, fo.pt));
      if (fo.font && d0.font && fo.font !== d0.font) f.font = fo.font;
      var fill = B.fills[st.l || 0];
      if (fill) f.fill = fill;
      if (st.al) f.al = st.al;
      if (st.an) f.an = st.an;
      if (Object.keys(f).length) q.f = f;
      var bd = B.borders[st.b || 0];
      if (bd && Object.keys(bd).length) q.bd = bd;
      if (x.f) {
        q.fmx = x.f;
        if (x.arr) q.arr = x.arr;
      }
      return q;
    }
    function gridTable(grid) {
      var R = grid.rows, n2 = R.length, m = n2 ? R[0].length : 0, lined = false, looked = false, i, j;
      for (i = 0; i < n2; i++) for (j = 0; j < m; j++) {
        if (R[i][j].bd) lined = true;
        if (R[i][j].bd || R[i][j].f) looked = true;
      }
      if (lined) for (i = 0; i < n2; i++) for (j = 0; j < m; j++) {
        var bd = R[i][j].bd || {}, all = {};
        SIDES.forEach(function(s) {
          all[s] = bd[s] || 0;
        });
        R[i][j].bd = all;
      }
      var first = R[0] || [], wordy = n2 > 1 && first.some(function(c) {
        return /\S/.test(c.t || "");
      }) && first.every(function(c) {
        return !c.fm && !(/\S/.test(c.t || "") && (c.nf && c.nf.k !== "text" || tfig(c)));
      });
      var o = { rows: R, pc: 1 };
      if (grid.head || wordy) {
        o.head = 1;
        if (looked) first.forEach(function(c) {
          if (!(c.f && c.f.b)) {
            c.f = c.f || {};
            c.f.b = 0;
          }
        });
      }
      ["cw", "rh", "fr", "fl", "fzr", "fzc", "hr", "hc", "dv", "cv"].forEach(function(k) {
        if (grid[k] != null) o[k] = grid[k];
      });
      var t = table(o), w = 0, h = 0;
      (t.cw || []).forEach(function(v, k) {
        if (!(t.hc && t.hc.indexOf(k) >= 0)) w += v;
      });
      t.rows.forEach(function(row, k) {
        h += t.rh && t.rh[k] > 0 ? t.rh[k] : 0.3;
      });
      tput(t);
      t.k = "table";
      t.w = r2(Math.max(0.6, Math.min(40, w || m * 0.9)));
      t.h = r2(Math.max(0.3, Math.min(40, h)));
      return t;
    }
    function bookTable(B, i, range) {
      var S = bookSheet(B, i);
      if (!S) return null;
      var b = Array.isArray(range) && range.length === 4 ? range.map(function(v) {
        return Math.max(0, Math.round(+v || 0));
      }) : bookUsed(B, i);
      if (!b) return null;
      var r0 = Math.min(b[0], b[2]), c0 = Math.min(b[1], b[3]), r1 = Math.max(b[0], b[2]), c1 = Math.max(b[1], b[3]);
      var said = { rows: 0, cols: 0, live: 0, file: 0, other: 0, out: 0, merged: 0, filters: 0, lostF: 0, frozen: 0, hidR: 0, hidC: 0, lists: 0, rules: 0, lostR: 0, codes: 0, charts: S.charts, pivots: S.pivots, macros: B.macros, links: B.links, cutR: 0, cutC: 0, look: 0 };
      if (r1 - r0 + 1 > LIMITS.rows) {
        said.cutR = r1 - r0 + 1 - LIMITS.rows;
        r1 = r0 + LIMITS.rows - 1;
      }
      if (c1 - c0 + 1 > LIMITS.cols) {
        said.cutC = c1 - c0 + 1 - LIMITS.cols;
        c1 = c0 + LIMITS.cols - 1;
      }
      var n2 = r1 - r0 + 1, m = c1 - c0 + 1, base = B.fonts[0] || {}, rows = [], r, c;
      said.rows = n2;
      said.cols = m;
      said.range = boxSay([r0, c0, r1, c1]);
      for (r = r0; r <= r1; r++) {
        var row = [];
        for (c = c0; c <= c1; c++) row.push(bookCell(B, S, r, c, base));
        rows.push(row);
      }
      var grown = [];
      rows.forEach(function(row2, r9) {
        row2.forEach(function(q, c9) {
          if (q.f || q.bd) said.look = 1;
          if (!q.fmx) return;
          var src = FORMULA.bare("=" + q.fmx), T = fmLex(src), outside = false, far = !T || T.some(function(t2) {
            return t2.k === "sheet" || t2.k === "op" && t2.v === "!";
          }) || /\[/.test(src);
          var mv = function(t2) {
            var rr = t2.r - r0, cc = t2.c - c0;
            if (rr < 0 || cc < 0 || rr >= n2 || cc >= m) {
              outside = true;
              return null;
            }
            return { r: rr, c: cc, ar: t2.ar, ac: t2.ac };
          };
          var moved = far ? src : fmSay(src, function(t2) {
            var x = mv(t2);
            return x ? refSay(x) : null;
          }, function(a, z) {
            var x = mv(a), y = mv(z);
            return x && y ? refSay(x) + ":" + refSay(y) : null;
          });
          var liveF = !far && !outside && q.arr !== 1 && src.length <= LIMITS.fm && FORMULA.placed(moved);
          if (liveF && !q.arr) moved = FORMULA.single(moved);
          if (liveF && q.arr && r9 + q.arr[0] <= n2 && c9 + q.arr[1] <= m) {
            if (FORMULA.before(moved)) q.fa = 1;
            if (q.arr[0] * q.arr[1] > 1) grown.push([r9, c9, q.arr[0], q.arr[1]]);
          } else if (q.arr) liveF = false;
          if (liveF) {
            q.fm = moved;
            said.live++;
          } else {
            q.fm = src.slice(0, LIMITS.fm);
            q.ff = 1;
            if (far) said.other++;
            else if (outside) said.out++;
            else said.file++;
          }
          delete q.fmx;
          delete q.arr;
        });
      });
      if (grown.length) {
        var were = grown.map(function(g) {
          var l = [];
          for (var i2 = 0; i2 < g[2]; i2++) for (var j = 0; j < g[3]; j++) if (i2 || j) {
            var y = rows[g[0] + i2][g[1] + j];
            l.push([y, y.t]);
            y.t = "";
          }
          return l;
        }), res = FORMULA.tcalc({ rows: rows, days: 1 });
        grown.forEach(function(g, i2) {
          var x = res[g[0]][g[1]];
          if (x && x.box && x.box[0] === g[2] && x.box[1] === g[3]) return;
          var y = rows[g[0]][g[1]];
          y.ff = 1;
          delete y.fa;
          said.live--;
          said.file++;
          were[i2].forEach(function(w) {
            w[0].t = w[1];
          });
        });
      }
      rows.forEach(function(row2) {
        row2.forEach(function(q) {
          if (q.lost) said.codes++;
          delete q.lost;
        });
      });
      S.merges.forEach(function(g) {
        if (g[0] < r0 || g[0] > r1 || g[1] < c0 || g[1] > c1) return;
        var q = rows[g[0] - r0][g[1] - c0];
        q.cs = g[3] - g[1] + 1;
        q.rs = g[2] - g[0] + 1;
        said.merged++;
      });
      var grid = { rows: rows, cw: [], rh: [] };
      for (c = c0; c <= c1; c++) {
        var cw = S.cols[c] && S.cols[c].w > 0 ? S.cols[c].w : 8.43;
        grid.cw.push(r2(Math.max(0.2, Math.min(6, Math.floor(cw * 7 + 5) / 96))));
      }
      for (r = r0; r <= r1; r++) grid.rh.push(S.rows[r] && S.rows[r].h > 0 ? r2(Math.max(0.1, Math.min(6, S.rows[r].h / 72))) : 0);
      var af = S.af && S.af.box[0] === r0 && S.af.box[1] <= c1 && S.af.box[3] >= c0 && n2 > 1 ? S.af : null, carried = false;
      if (af) {
        grid.head = 1;
        grid.fr = 1;
        grid.fl = [];
        carried = true;
        var past = Math.max(1, af.box[2] - r0 + 1);
        af.cols.forEach(function(x) {
          var j = x.c - c0;
          if (j < 0 || j >= m) {
            said.lostF++;
            return;
          }
          var fl = null;
          if (x.k === "v") {
            var want = {};
            x.v.forEach(function(v) {
              want["~" + String(v).trim().toLowerCase()] = 1;
            });
            var seen = {}, vals = [];
            for (var k = 1; k < n2; k++) {
              var q = rows[k][j], t2 = String(q.t || "").trim(), shown = q.nf && tfig(q) ? tfmt(tfig(q), q.nf) : t2;
              if ((k >= past || (t2 === "" ? x.blank : want["~" + t2.toLowerCase()] || want["~" + String(shown).trim().toLowerCase()])) && !seen["~" + t2]) {
                seen["~" + t2] = 1;
                vals.push(t2);
              }
            }
            fl = { c: j, k: "v", v: vals };
          } else if (past < n2) fl = null;
          else if (x.k === "top") fl = { c: j, k: "top", n: x.n };
          else if (x.k === "ops") {
            var num1 = function(o) {
              var f = tnum(String(o[1]));
              return f ? f.v : null;
            }, a = x.ops[0] ? num1(x.ops[0]) : null, z = x.ops[1] ? num1(x.ops[1]) : null, o1 = x.ops[0] && x.ops[0][0], o2 = x.ops[1] && x.ops[1][0];
            if (x.ops.length === 1 && a !== null && /^greaterThan/.test(o1)) fl = { c: j, k: "gt", a: a };
            else if (x.ops.length === 1 && a !== null && /^lessThan/.test(o1)) fl = { c: j, k: "lt", a: a };
            else if (x.ops.length === 2 && x.and && a !== null && z !== null && /^greaterThan/.test(o1) && /^lessThan/.test(o2)) fl = { c: j, k: "bt", a: a, b: z };
          }
          if (fl) {
            grid.fl.push(fl);
            said.filters++;
          } else said.lostF++;
        });
        if (said.lostF) {
          grid.fl = [];
          said.lostF += said.filters;
          said.filters = 0;
          carried = false;
        }
      }
      var hr = [], hc = [];
      for (r = r0 + 1; r <= r1; r++) if (S.rows[r] && S.rows[r].hid && !(carried && af && r <= af.box[2])) hr.push(r - r0);
      for (c = c0; c <= c1; c++) if (S.cols[c] && S.cols[c].hid) hc.push(c - c0);
      if (hr.length) grid.hr = hr;
      if (hc.length && hc.length < m) grid.hc = hc;
      if (S.fz && S.fz.r === r0 + 1 && n2 > 1) {
        grid.head = 1;
        grid.fzr = 1;
      }
      if (S.fz && S.fz.c === c0 + 1 && m > 1) grid.fzc = 1;
      var whole1 = function(boxes) {
        var got = -1;
        boxes.forEach(function(x) {
          if (x[1] === x[3] && x[1] >= c0 && x[1] <= c1 && x[0] <= r1 && x[2] >= Math.min(r1, r0 + 1)) got = x[1] - c0;
        });
        return got;
      };
      var dv = [], hadD = {};
      S.dv.forEach(function(x) {
        var j = whole1(x.boxes);
        if (j < 0 || hadD[j]) return;
        var list = x.list;
        if (!list && x.from) {
          list = [];
          for (var rr = x.from[0]; rr <= Math.min(x.from[2], x.from[0] + 60); rr++) for (var cc = x.from[1]; cc <= Math.min(x.from[3], x.from[1] + 60); cc++) {
            var y = S.cells[rr + ":" + cc];
            if (y && y.k && y.v !== "") list.push(y.k === "n" ? numSay(y.v) : String(y.v));
          }
        }
        if (list && list.length) {
          hadD[j] = 1;
          dv.push({ c: j, k: "list", v: list.map(function(v) {
            return String(v).trim();
          }) });
        }
      });
      for (c = 0; c < m; c++) {
        if (hadD[c] || n2 < 2) continue;
        var ticks = 0, other = 0;
        for (r = 1; r < n2; r++) {
          if (rows[r][c].tick) ticks++;
          else if (/\S/.test(rows[r][c].t || "")) other++;
        }
        if (ticks && !other) dv.push({ c: c, k: "tick" });
      }
      rows.forEach(function(row2) {
        row2.forEach(function(q) {
          delete q.tick;
        });
      });
      if (dv.length) {
        grid.dv = dv;
        said.lists = dv.length;
      }
      var cv = [], hadC = {};
      S.cf.forEach(function(x) {
        var j = whole1(x.boxes), rule = null, a = x.f[0] != null ? tnum(x.f[0]) : null, z = x.f[1] != null ? tnum(x.f[1]) : null, col = HEX.test(x.col) ? x.col : "";
        if (j >= 0 && !hadC[j]) {
          if (x.type === "colorScale") {
            rule = { c: j, k: "scale" };
            col = x.cols[x.cols.length - 1] || "";
          } else if (x.type === "dataBar") {
            rule = { c: j, k: "bars" };
            col = x.cols[0] || "";
          } else if (x.type === "iconSet") rule = { c: j, k: "icons", s: /arrow/i.test(x.icons) ? "arrows" : "dots" };
          else if (x.type === "duplicateValues") rule = { c: j, k: "dup" };
          else if (x.type === "top10" && !x.pct) {
            rule = { c: j, k: "top", n: x.rank };
            if (x.bottom) rule.low = 1;
          } else if (x.type === "containsText" && x.text) rule = { c: j, k: "hi", op: "has", w: x.text };
          else if (x.type === "cellIs" && a && /^greaterThan/.test(x.op)) rule = { c: j, k: "hi", op: "gt", a: a.v };
          else if (x.type === "cellIs" && a && /^lessThan/.test(x.op)) rule = { c: j, k: "hi", op: "lt", a: a.v };
          else if (x.type === "cellIs" && a && z && x.op === "between") rule = { c: j, k: "hi", op: "bt", a: a.v, b: z.v };
        }
        if (rule) {
          if (col && rule.k !== "icons") rule.col = col;
          hadC[j] = 1;
          cv.push(rule);
          said.rules++;
        } else if (x.boxes.some(function(bx) {
          return bx[0] <= r1 && bx[2] >= r0 && bx[1] <= c1 && bx[3] >= c0;
        })) said.lostR++;
      });
      if (cv.length) grid.cv = cv;
      var t = gridTable(grid);
      said.frozen = (t.fzr ? 1 : 0) + (t.fzc ? 1 : 0);
      said.hidR = (t.hr || []).length;
      said.hidC = (t.hc || []).length;
      said.filters = t.fr ? said.filters : 0;
      said.fr = t.fr ? 1 : 0;
      t.nm = line2(S.name, 60);
      return { table: t, said: said };
    }
    function bookPeek(B, i, box) {
      var S = bookSheet(B, i), out = [];
      if (!S || !box) return out;
      for (var r = box[0]; r <= box[2]; r++) {
        var row = [];
        for (var c = box[1]; c <= box[3]; c++) {
          var q = bookCell(B, S, r, c, null), x = { t: q.fmx ? "=" + q.fmx : q.nf && q.nf.k === "date" && tdOf(q.t, q.nf.p) ? tdfmt(tdOf(q.t, q.nf.p).v, q.nf.p) : q.nf && tfig(q) ? tfmt(tfig(q), q.nf) : q.t };
          x.t = line2(words(x.t, 200), 60);
          if (q.fmx) x.fm = 1;
          if (q.f && q.f.fill) x.fill = q.f.fill;
          if (q.f && q.f.c) x.c = q.f.c;
          if (q.f && q.f.b) x.b = 1;
          row.push(x);
        }
        out.push(row);
      }
      return out;
    }
    return { BOOK: BOOK, xun: xun, book: book, bookSheet: bookSheet, bookUsed: bookUsed, bookPeek: bookPeek, bookTable: bookTable, gridTable: gridTable, boxOf: boxOf, boxSay: boxSay, figWords: figWords };
  }

  // packages/ground-reading/src/tabletools-pasted-cells.ts
  function pastedCells(ask) {
    var CSS_NAMES = ask.COLOURS, BLACK = CSS_NAMES.black, LIMITS = ask.LIMITS, FONT = ask.FONT, xun2 = ask.xun, nfCode = ask.nfCode, figWords = ask.figWords, gridTable = ask.gridTable, tnum = ask.tnum, tdate = ask.tdate, numSay = ask.numSay, r2 = ask.r2;
    function cssCol(v) {
      v = String(v || "").trim().toLowerCase();
      var m;
      if (m = /^#([0-9a-f]{3})$/.exec(v)) return ("#" + m[1].replace(/./g, "$&$&")).toUpperCase();
      if (m = /^#([0-9a-f]{6})/.exec(v)) return "#" + m[1].toUpperCase();
      if (m = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([0-9.]+)\s*)?\)/.exec(v)) {
        if (m[4] !== void 0 && +m[4] === 0) return "";
        return "#" + [m[1], m[2], m[3]].map(function(x) {
          x = Math.min(255, +x);
          return (x < 16 ? "0" : "") + x.toString(16);
        }).join("").toUpperCase();
      }
      return CSS_NAMES[v] || "";
    }
    function cssIn(v) {
      var m = /(-?\d*\.?\d+)\s*(pt|px|in|cm|mm)?/i.exec(String(v || ""));
      if (!m) return 0;
      var n2 = +m[1], u = (m[2] || "px").toLowerCase();
      return u === "pt" ? n2 / 72 : u === "in" ? n2 : u === "cm" ? n2 / 2.54 : u === "mm" ? n2 / 25.4 : n2 / 96;
    }
    function cssDecl(text, into) {
      var out = into || {}, s = String(text || ""), i = 0, n2 = s.length, part = "", q = "", parts = [];
      for (; i < n2; i++) {
        var ch = s.charAt(i);
        if (ch === "\\" && i + 1 < n2) {
          part += ch + s.charAt(++i);
          continue;
        }
        if (q) {
          if (ch === q) q = "";
          part += ch;
          continue;
        }
        if (ch === '"' || ch === "'") {
          q = ch;
          part += ch;
          continue;
        }
        if (ch === ";") {
          parts.push(part);
          part = "";
          continue;
        }
        part += ch;
      }
      parts.push(part);
      parts.forEach(function(p) {
        var k = p.indexOf(":");
        if (k < 1) return;
        var key = p.slice(0, k).trim().toLowerCase();
        if (/^[a-z-]{1,40}$/.test(key)) out[key] = p.slice(k + 1).trim().replace(/\s*!important$/i, "");
      });
      return out;
    }
    function hat(tag, k) {
      var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>\"']+))", "i").exec(tag);
      return m ? xun2(m[1] != null ? m[1] : m[2] != null ? m[2] : m[3]) : "";
    }
    function cssEdge(v) {
      v = String(v || "").trim().toLowerCase();
      if (!v || /^(none|0|hidden|initial|inherit|medium none)/.test(v) || /\bnone\b/.test(v)) return v ? 0 : void 0;
      var st = /\b(solid|dashed|dotted|double|hairline)\b/.exec(v);
      if (!st) return void 0;
      var wm = /(\d*\.?\d+)\s*(pt|px)/.exec(v), w = wm ? wm[2] === "px" ? +wm[1] * 0.75 : +wm[1] : /\bthick\b/.test(v) ? 2.25 : /\bmedium\b/.test(v) ? 1.5 : 1;
      var cm = /(#[0-9a-f]{3,6}|rgba?\([^)]*\))\s*$/.exec(v) || /\b([a-z]+)\s*$/.exec(v), col = cm ? cssCol(cm[1]) : "";
      var e = { c: col && col !== BLACK ? col : "dark" };
      w = Math.max(0.25, Math.min(6, Math.round(w * 4) / 4));
      if (w >= 0.75 && w <= 1) w = 1;
      if (w !== 1) e.w = w;
      if (st[1] === "dashed") e.d = "dash";
      else if (st[1] === "dotted") e.d = "dot";
      return e;
    }
    function pasteTable(html) {
      html = typeof html === "string" ? html.slice(0, ask.most()) : "";
      var lo = html.toLowerCase(), a = lo.indexOf("<table"), z = lo.lastIndexOf("</table");
      if (a < 0) return null;
      if (z < a) z = html.length;
      var rules = {}, base = {};
      html.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, function(m0, css) {
        css.replace(/<!--|-->/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ").replace(/([^{}]+)\{([^{}]*)\}/g, function(m1, sel, body2) {
          sel.split(",").forEach(function(s) {
            s = s.trim().toLowerCase();
            var cm2 = /^(?:td|th)?\.([\w-]{1,60})$/.exec(s);
            if (cm2) rules[cm2[1]] = cssDecl(body2, rules[cm2[1]]);
            else if (s === "td" || s === "th" || s === "table") cssDecl(body2, base);
          });
          return "";
        });
        return "";
      });
      var body = html.slice(a, z), said = { rows: 0, cols: 0, live: 0, file: 0, other: 0, out: 0, merged: 0, filters: 0, lostF: 0, frozen: 0, hidR: 0, hidC: 0, lists: 0, rules: 0, lostR: 0, codes: 0, charts: 0, pivots: 0, macros: 0, links: 0, cutR: 0, cutC: 0, look: 0, pasted: 1 };
      var colsW = [];
      body.replace(/<col\b([^>]*)>/gi, function(m0, at3) {
        var st2 = cssDecl(hat(at3, "style")), w = st2.width ? cssIn(st2.width) : hat(at3, "width") ? cssIn(hat(at3, "width")) : 0, sp = Math.max(1, Math.min(60, parseInt(hat(at3, "span"), 10) || 1));
        while (sp-- > 0 && colsW.length < 200) colsW.push(w);
        return "";
      });
      var grid = [], rh = [], under = {}, ri = -1, wide = 0, any = false, trRe = /<tr\b([^>]*)>([\s\S]*?)(?=<tr\b|<\/table|$)/gi, tm;
      while ((tm = trRe.exec(body)) && ri < 2e3) {
        ri++;
        var trS = cssDecl(hat(tm[1], "style")), hh = trS.height ? cssIn(trS.height) : hat(tm[1], "height") ? cssIn(hat(tm[1], "height")) : 0, row = [], ci = 0, tdRe = /<t([dh])\b([^>]*)>([\s\S]*?)(?=<t[dh]\b|<\/tr|$)/gi, cm;
        while ((cm = tdRe.exec(tm[2])) && ci < 400) {
          while (under[ri + ":" + ci]) {
            row[ci] = { t: "" };
            ci++;
          }
          var at2 = cm[2], inner = cm[3].replace(/<\/t[dh]\s*>[\s\S]*$/i, "").replace(/<(script|style)\b[\s\S]*?(?:<\/\1\s*>|$)/gi, ""), st = cssDecl("", Object.assign({}, base));
          hat(at2, "class").split(/\s+/).forEach(function(cl) {
            var r = rules[cl.toLowerCase()];
            if (r) Object.keys(r).forEach(function(k) {
              st[k] = r[k];
            });
          });
          cssDecl(hat(at2, "style"), st);
          var text = xun2(inner.replace(/<br\b[^>]*>/gi, "\n").replace(/<\/(?:p|div)\s*>/gi, "\n").replace(/<[^>]*>/g, "")).replace(/[ \t\r\f\u00a0]+/g, " ").replace(/ ?\n ?/g, "\n").trim();
          var q = { t: text }, f = {}, fw = String(st["font-weight"] || "").toLowerCase();
          if (cm[1].toLowerCase() === "h" || fw === "bold" || fw === "bolder" || +fw >= 600 || /^\s*(?:<(?:span|font|a|i|u|em)\b[^>]*>\s*)*<(b|strong)\b/i.test(inner)) f.b = 1;
          if (/italic/i.test(st["font-style"] || "") || /<(i|em)\b/i.test(inner)) f.i = 1;
          var deco = String(st["text-decoration"] || "") + " " + String(st["text-decoration-line"] || "");
          if (/underline/i.test(deco) || /<u\b/i.test(inner)) f.u = 1;
          if (/line-through/i.test(deco) || /<(s|strike)\b/i.test(inner)) f.s = 1;
          var fc = /<font\b[^>]*\bcolor\s*=\s*["']?([^"'\s>]+)/i.exec(inner), col = cssCol(st.color) || (fc ? cssCol(fc[1]) : "");
          if (col && col !== BLACK) f.c = col;
          var bg = cssCol(st["background-color"]) || cssCol(String(st.background || "").split(/\s+/)[0]) || cssCol(hat(at2, "bgcolor"));
          if (bg) f.fill = bg;
          var al = String(st["text-align"] || hat(at2, "align") || "").toLowerCase();
          if (al === "left" || al === "right" || al === "center") f.al = al;
          var va = String(st["vertical-align"] || hat(at2, "valign") || "").toLowerCase();
          if (va === "top") f.an = "t";
          else if (va === "middle") f.an = "m";
          var fs = st["font-size"] ? cssIn(st["font-size"]) * 72 : 0, fs0 = base["font-size"] ? cssIn(base["font-size"]) * 72 : 0;
          if (fs >= 3 && fs0 && Math.abs(fs - fs0) > 0.4) f.pt = Math.min(96, Math.round(fs * 2) / 2);
          var ff = String(st["font-family"] || "").split(",")[0].replace(/["']/g, "").trim(), ff0 = String(base["font-family"] || "").split(",")[0].replace(/["']/g, "").trim();
          if (ff && ff0 && ff !== ff0 && FONT.test(ff)) f.font = ff;
          if (Object.keys(f).length) {
            q.f = f;
          }
          var bd = {}, all = st.border != null ? cssEdge(st.border) : void 0;
          [["t", "top"], ["r", "right"], ["b", "bottom"], ["l", "left"]].forEach(function(s) {
            var e = st["border-" + s[1]] != null ? cssEdge(st["border-" + s[1]]) : all;
            if (e) bd[s[0]] = e;
          });
          if (Object.keys(bd).length) q.bd = bd;
          var code2 = String(st["mso-number-format"] || "").replace(/^["']|["']$/g, "").replace(/\\([0-9a-f]{4})/gi, function(all2, x) {
            return String.fromCharCode(parseInt(x, 16));
          }).replace(/\\(.)/g, "$1"), nf = code2 ? nfCode(code2) : null, xm = /(?:^|\s)x:num\s*=\s*["']?(-?[0-9.]+(?:[eE][-+]?[0-9]+)?)/i.exec(at2);
          if (xm && isFinite(+xm[1])) {
            q.t = figWords(+xm[1], nf);
            if (nf && nf.k) q.nf = nf;
          } else if (nf && nf.k && nf.k !== "date" && nf.k !== "text" && tnum(text) && !tnum(text).pre && !tnum(text).suf) {
            var tn = tnum(text);
            if (tn.pct === (nf.k === "pct")) {
              q.nf = nf;
              q.t = tn.pct ? numSay(ask.hundred(tn.v)) + "%" : numSay(tn.v);
            }
          } else if (nf && (nf.k === "date" && tdate(text) || nf.k === "text")) q.nf = nf;
          var cs = Math.max(1, Math.min(400, parseInt(hat(at2, "colspan"), 10) || 1)), rs = Math.max(1, Math.min(2e3, parseInt(hat(at2, "rowspan"), 10) || 1));
          if (cs > 1) q.cs = cs;
          if (rs > 1) q.rs = rs;
          if (cs > 1 || rs > 1) said.merged++;
          for (var dr = 0; dr < rs; dr++) for (var dc = 0; dc < cs; dc++) if (dr || dc) under[ri + dr + ":" + (ci + dc)] = 1;
          if (q.f || q.bd) said.look = 1;
          if (/\S/.test(q.t)) any = true;
          row[ci] = q;
          ci += cs;
        }
        while (under[ri + ":" + ci]) {
          row[ci] = { t: "" };
          ci++;
        }
        grid.push(row);
        rh.push(hh);
        wide = Math.max(wide, row.length);
      }
      while (grid.length && !grid[grid.length - 1].some(function(q2) {
        return q2 && (/\S/.test(q2.t) || q2.f || q2.bd);
      })) {
        grid.pop();
        rh.pop();
      }
      if (!grid.length || !wide || !any) return null;
      if (grid.length > LIMITS.rows) {
        said.cutR = grid.length - LIMITS.rows;
        grid = grid.slice(0, LIMITS.rows);
        rh = rh.slice(0, LIMITS.rows);
      }
      if (wide > LIMITS.cols) {
        said.cutC = wide - LIMITS.cols;
        wide = LIMITS.cols;
      }
      grid = grid.map(function(row2) {
        var out = [];
        for (var j = 0; j < wide; j++) out.push(row2[j] || { t: "" });
        return out;
      });
      said.rows = grid.length;
      said.cols = wide;
      var cw = [];
      for (var j2 = 0; j2 < wide; j2++) cw.push(r2(Math.max(0.2, Math.min(6, colsW[j2] > 0 ? colsW[j2] : 0.67))));
      var t = gridTable({ rows: grid, cw: cw, rh: rh.map(function(v) {
        return v > 0.26 ? r2(Math.min(6, v)) : 0;
      }) });
      return { table: t, said: said };
    }
    return { pasteTable: pasteTable, cssDecl: cssDecl, hat: hat };
  }

  // packages/ground-reading/src/wordsin-copied-words.ts
  function copiedWords(ask) {
    var LIMITS = ask.LIMITS, r2 = ask.r2, webOf = ask.webOf, cssDecl = ask.cssDecl, hat = ask.hat;
    var WI_VOID = /^(br|img|hr|meta|link|input|col|wbr|area|base|embed|source|track|param)$/, WI_SKIP = /^(script|style|title|head|template|svg|math|object|iframe|noscript|select|textarea|button|audio|video)$/;
    var WI_BLOCK = /^(p|div|li|h[1-6]|blockquote|pre|section|article|header|footer|main|aside|nav|form|fieldset|address|figure|figcaption|ul|ol|dl|dt|dd|table|caption|thead|tbody|tfoot|tr|details|summary|center)$/, WI_LOOK = ["b", "i", "u", "s", "sup", "sub", "web"];
    var WI_NUM = { "1": "1.", a: "a.", A: "A.", i: "i.", I: "I.", decimal: "1.", "lower-alpha": "a.", "lower-latin": "a.", "upper-alpha": "A.", "upper-latin": "A.", "lower-roman": "i.", "upper-roman": "I." };
    function wiFit(ps, o) {
      var most = o && o.chars || LIMITS.chars, lines = o && o.paras || LIMITS.paras, out = [], cut = 0, n2 = 0, full = function(p) {
        return /\S/.test(p.t);
      };
      ps.forEach(function(p) {
        if (!full(p) && (!out.length || !full(out[out.length - 1]))) return;
        if (n2 >= most || out.length >= lines) {
          cut += p.t.length;
          return;
        }
        if (n2 + p.t.length > most) {
          var room = most - n2, r = 0;
          cut += p.t.length - room;
          p.t = p.t.slice(0, room);
          if (p.runs) p.runs = p.runs.filter(function(x) {
            x.t = x.t.slice(0, Math.max(0, room - r));
            r += x.t.length;
            return x.t;
          });
        }
        n2 += p.t.length;
        out.push(p);
      });
      while (out.length && !full(out[out.length - 1])) out.pop();
      return { paras: out, cut: cut, dressed: out.some(function(p) {
        return !!p.runs || !!p.r;
      }), tables: false };
    }
    function wordsIn(html, o) {
      var s = typeof html === "string" ? html.slice(0, BOOK.html) : "", ps = [], cur = null, st = [], tables = false, m, gap = false;
      var from = s.indexOf("<!--StartFragment"), to = s.lastIndexOf("<!--EndFragment");
      if (from < 0) from = -1;
      if (to < from || to < 0) to = s.length;
      var top = { tag: "", b: 0, i: 0, u: 0, s: 0, sup: 0, sub: 0, web: "", pre: 0, off: 0, li: null, lists: [] };
      function now() {
        return st.length ? st[st.length - 1] : top;
      }
      function ends() {
        if (cur && (cur.t || cur.held)) {
          if (cur.w) {
            cur.t = cur.t.replace(/ +$/, "");
            ps.push(cur);
          } else if (cur.held) ps.push({ t: "", cs: [] });
        }
        cur = null;
        gap = false;
      }
      function para() {
        if (cur) return cur;
        cur = { t: "", cs: [], w: 0, held: 0 };
        var li = now().li;
        if (!li) return cur;
        cur.r = li.r;
        if (li.lv) cur.lv = li.lv;
        if (li.r === "n") {
          cur.mk = { n: li.n };
          if (li.at > 1) cur.mk.at = li.at;
          cur.pf = { l: r2(0.3 + 0.25 * li.lv), i: -0.3 };
        }
        return cur;
      }
      function put(t, x) {
        var p = para();
        if (gap && p.t && !/\s$/.test(p.t)) t = " " + t;
        gap = false;
        for (var j = 0; j < t.length; j++) p.cs.push(x);
        p.t += t;
        if (/\S/.test(t)) p.w = 1;
      }
      function text(t) {
        var x = now();
        if (x.off) return;
        t = xun(t.replace(/&nbsp;/g, "\xA0")).replace(/[\u200b\ufeff\u00ad]/g, "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
        if (x.pre) {
          t.replace(/\r\n?/g, "\n").split("\n").forEach(function(l, k2) {
            if (k2) breaks();
            l = l.replace(/\t/g, "\u2003").replace(/\u00a0/g, " ");
            if (l) put(l, x);
          });
          return;
        }
        t = t.replace(/[ \t\r\n]+/g, " ").replace(/\u00a0/g, "");
        if (t === " " && !cur) return;
        if (t.charAt(0) === " " && (!cur || !cur.t || / $/.test(cur.t))) t = t.slice(1);
        if (!cur && !/[^\u0001]/.test(t) && t) {
          para().held = 1;
          return;
        }
        if (t) put(t.replace(/\u0001/g, " "), x);
      }
      function breaks() {
        if (now().off) return;
        if (now().li) {
          if (cur && cur.t) gap = true;
          return;
        }
        if (!cur) {
          para().held = 1;
          ends();
          return;
        }
        ends();
      }
      function shut(i) {
        while (st.length > i) {
          var x = st.pop();
          if (WI_BLOCK.test(x.tag)) {
            if (x.item) {
              ends();
              continue;
            }
            if (now().li && x.tag !== "ul" && x.tag !== "ol") {
              if (cur && cur.t) gap = true;
            } else ends();
          }
        }
      }
      function open(tag2, at3, bare) {
        var i, x, css = cssDecl(hat(at3, "style")), P0, lists;
        if (tag2 === "li") {
          for (i = st.length - 1; i >= 0 && !/^(ul|ol)$/.test(st[i].tag); i--) if (st[i].tag === "li") {
            shut(i);
            break;
          }
        }
        if (tag2 === "p" || /^h[1-6]$/.test(tag2)) {
          for (i = st.length - 1; i >= 0 && !/^(li|td|th|div|table)$/.test(st[i].tag); i--) if (st[i].tag === "p") {
            shut(i);
            break;
          }
        }
        if (tag2 === "br") {
          breaks();
          return;
        }
        if (tag2 === "td" || tag2 === "th") {
          tables = true;
          if (cur && cur.t && !now().off) put("\u2003", now());
        }
        P0 = now();
        x = { tag: tag2, b: P0.b, i: P0.i, u: P0.u, s: P0.s, sup: P0.sup, sub: P0.sub, web: P0.web, pre: P0.pre, off: P0.off, li: P0.li, lists: P0.lists };
        if (WI_VOID.test(tag2) || bare) return;
        if (/^(b|strong|th|h[1-6])$/.test(tag2)) x.b = 1;
        if (/^(i|em|cite|dfn)$/.test(tag2)) x.i = 1;
        if (/^(u|ins)$/.test(tag2)) x.u = 1;
        if (/^(s|strike|del)$/.test(tag2)) x.s = 1;
        if (tag2 === "sup") x.sup = 1;
        if (tag2 === "sub") x.sub = 1;
        if (tag2 === "pre") x.pre = 1;
        var fw = String(css["font-weight"] || "").toLowerCase(), de = String(css["text-decoration"] || "") + " " + String(css["text-decoration-line"] || ""), va = String(css["vertical-align"] || "").toLowerCase(), ws = String(css["white-space"] || "").toLowerCase();
        if (fw === "bold" || fw === "bolder" || +fw >= 600) x.b = 1;
        else if (fw === "normal" || fw === "lighter" || +fw > 0 && +fw < 600) x.b = 0;
        if (/italic|oblique/i.test(css["font-style"] || "")) x.i = 1;
        else if (/normal/i.test(css["font-style"] || "")) x.i = 0;
        if (/underline/i.test(de)) x.u = 1;
        else if (/none/i.test(de) && tag2 === "u") x.u = 0;
        if (/line-through/i.test(de)) x.s = 1;
        if (va === "super") x.sup = 1;
        else if (va === "sub") x.sub = 1;
        else if (va === "baseline") {
          x.sup = 0;
          x.sub = 0;
        }
        if (x.sup) x.sub = 0;
        if (/^pre/.test(ws)) x.pre = ws === "pre-line" ? 0 : 1;
        else if (/^(normal|nowrap)$/.test(ws)) x.pre = 0;
        if (WI_SKIP.test(tag2) || /^none$/i.test(css.display || "") || /^all$/i.test(css["mso-hide"] || "") || /ignore/i.test(css["mso-list"] || "")) x.off = 1;
        if (tag2 === "a") {
          x.web = webOf(hat(at3, "href")) || "";
          if (/^tel:/i.test(x.web)) x.web = "";
          if (x.web) x.u = 1;
        }
        if (tag2 === "ul" || tag2 === "ol") {
          lists = P0.lists.concat([{ r: tag2 === "ol" ? "n" : "b", n: WI_NUM[String(css["list-style-type"] || "").toLowerCase()] || WI_NUM[hat(at3, "type")] || "1.", at: parseInt(hat(at3, "start"), 10) || 1, k: 0 }]);
          x.lists = lists;
        }
        if (WI_BLOCK.test(tag2)) {
          if (tag2 === "li" || tag2 === "ul" || tag2 === "ol" || !P0.li) ends();
          else if (cur && cur.t) gap = true;
        }
        if (tag2 === "li") {
          var L = P0.lists[P0.lists.length - 1] || { r: "b", k: 0 }, lt = String(css["list-style-type"] || "").toLowerCase(), v = parseInt(hat(at3, "value"), 10);
          x.item = 1;
          if (L.r === "n" && WI_NUM[lt]) L.n = WI_NUM[lt];
          x.li = { r: L.r, lv: Math.min(4, Math.max(0, P0.lists.length - 1)), n: L.n || "1.", at: L.k && !(v > 0) ? 1 : v > 0 ? v : L.at };
          L.k++;
        }
        var ml = /level(\d)/i.exec(css["mso-list"] || "");
        if (ml && WI_BLOCK.test(tag2) && tag2 !== "li") {
          x.item = 1;
          x.li = { r: "b", lv: Math.min(4, Math.max(0, +ml[1] - 1)), n: "1.", at: 1, wp: 1 };
        }
        st.push(x);
      }
      var wpAt = {};
      function wpMark(t) {
        var x = null, i;
        for (i = st.length - 1; i >= 0 && !x; i--) if (st[i].li && st[i].li.wp && st[i].item) x = st[i].li;
        if (!x || x.read) return;
        t = xun(t).replace(/[\s\u00a0]/g, "");
        if (!t) return;
        x.read = 1;
        var g = /^\(?(\d{1,4}|[ivxlc]{1,6}|[IVXLC]{1,6}|[a-z]|[A-Z])[.)]$/.exec(t);
        if (!g || t === "o") return;
        var was = wpAt[x.lv], c = g[1], how = /\d/.test(c) ? "1" : was && was.how && /[a-z]/i.test(was.how) && was.next === c ? was.how : /^[ivx]+$/.test(c) && c !== "v" && c !== "x" ? "i" : /^[IVX]+$/.test(c) && c !== "V" && c !== "X" ? "I" : /[a-z]/.test(c) ? "a" : "A";
        x.r = "n";
        x.n = t.replace(c, how);
        x.at = how === "1" && !(was && was.n === x.n && was.k + 1 === +c) ? +c : 1;
        wpAt[x.lv] = { how: how, n: x.n, k: how === "1" ? +c : 0, next: how === "a" || how === "A" ? String.fromCharCode(c.charCodeAt(0) + 1) : "" };
        Object.keys(wpAt).forEach(function(k2) {
          if (+k2 > x.lv) delete wpAt[k2];
        });
      }
      var lo = s.toLowerCase(), N = s.length, at2 = 0, z, open1 = true, tok, tag, k, all = 0, most = 3 * (o && o.chars || LIMITS.chars);
      while (at2 < N && all <= most) {
        if (s.charAt(at2) !== "<" || !open1 || !/[a-zA-Z\/!?]/.test(s.charAt(at2 + 1))) {
          z = open1 ? s.indexOf("<", at2 + 1) : -1;
          if (z < 0) z = N;
          tok = s.slice(at2, z);
          if (at2 >= from && at2 < to) {
            if (now().off) wpMark(tok);
            else {
              text(tok);
              all += tok.trim().length;
            }
          }
          at2 = z;
          continue;
        }
        if (s.substr(at2, 4) === "<!--") {
          z = s.indexOf("-->", at2 + 4);
          at2 = z < 0 ? N : z + 3;
          continue;
        }
        for (z = at2 + 1, k = ""; z < N; z++) {
          var ch = s.charAt(z);
          if (k) {
            if (ch === k) k = "";
          } else if ((ch === '"' || ch === "'") && s.charAt(z - 1) === "=") k = ch;
          else if (ch === ">") break;
        }
        if (z >= N) {
          open1 = false;
          at2 = N;
          continue;
        }
        tok = s.slice(at2, z + 1);
        at2 = z + 1;
        m = /^<\/?([a-zA-Z][\w:-]*)([\s\S]*)>$/.exec(tok);
        if (!m) continue;
        tag = m[1].toLowerCase();
        if (tok.charAt(1) === "/") {
          for (k = st.length - 1; k >= 0; k--) if (st[k].tag === tag) {
            shut(k);
            break;
          }
          continue;
        }
        if (/^(script|style|title|template|noscript|textarea|iframe)$/.test(tag)) {
          if (!/\/>$/.test(tok)) {
            z = lo.indexOf("</" + tag, at2);
            at2 = z < 0 ? N : z;
          }
          continue;
        }
        open(tag, m[2], /\/>$/.test(tok) && /:/.test(tag));
        if (st.length > 400) break;
      }
      shut(0);
      ends();
      var out = ps.map(function(p) {
        var q = { t: p.t }, rs = [], key = null;
        if (p.r) q.r = p.r;
        if (p.lv) q.lv = p.lv;
        if (p.mk) q.mk = p.mk;
        if (p.pf) q.pf = p.pf;
        for (var j = 0; j < p.t.length; j++) {
          var x = p.cs[j], kk = WI_LOOK.map(function(n2) {
            return x[n2] || "";
          }).join("|");
          if (rs.length && kk === key) {
            rs[rs.length - 1].t += p.t.charAt(j);
            continue;
          }
          var r = {};
          WI_LOOK.forEach(function(n2) {
            if (x[n2]) r[n2] = x[n2];
          });
          r.t = p.t.charAt(j);
          rs.push(r);
          key = kk;
        }
        if (rs.some(function(r3) {
          return Object.keys(r3).length > 1;
        })) q.runs = rs;
        return q;
      }), got = wiFit(out, o);
      got.tables = tables;
      if (at2 < N && all > most) got.cut = Math.max(1, got.cut);
      return got;
    }
    wordsIn.plain = function(t, o) {
      return wiFit(String(t == null ? "" : t).slice(0, 2e6).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b\ufeff]/g, "").split("\n").map(function(l) {
        return { t: l.replace(/\t/g, "\u2003").replace(/\u00a0/g, " ").replace(/\s+$/, "") };
      }), o);
    };
    wordsIn.cells = function(html) {
      var L = wordsIn.parts(html);
      return L.some(function(x) {
        return x.table;
      }) && !L.some(function(x) {
        return x.words;
      });
    };
    wordsIn.parts = function(html) {
      var s = typeof html === "string" ? html.slice(0, BOOK.html) : "", lo = s.toLowerCase(), N = s.length, out = [], css = "", at2 = 0, from = 0, deep = 0, a = 0, z, k, gone = {};
      var f0 = Math.max(0, s.indexOf("<!--StartFragment")), f1 = s.lastIndexOf("<!--EndFragment");
      if (f1 < f0) f1 = N;
      function words(x, y) {
        var t = s.slice(Math.max(x, f0), Math.max(0, Math.min(y, f1)));
        if (/[^\s]/.test(t) && wordsIn(t).paras.length) out.push({ words: t });
      }
      function end(what, i) {
        if (gone[what]) return N;
        var e = lo.indexOf(what, i);
        if (e < 0) {
          gone[what] = 1;
          return N;
        }
        return e;
      }
      while ((at2 = s.indexOf("<", at2)) >= 0) {
        if (lo.substr(at2, 4) === "<!--") {
          at2 = end("-->", at2 + 4);
          continue;
        }
        k = /^<(script|style)\b/.exec(lo.substr(at2, 8));
        if (k) {
          z = end("</" + k[1], at2);
          if (k[1] === "style" && css.length < 2e5) css += s.slice(at2, z) + "</style>";
          at2 = z + 1;
          continue;
        }
        if (/^<table[\s>\/]/.test(lo.substr(at2, 7))) {
          if (!deep++) {
            words(from, at2);
            a = at2;
          }
        } else if (deep && lo.substr(at2, 7) === "</table" && !--deep) {
          z = lo.indexOf(">", at2);
          from = z < 0 ? N : z + 1;
          out.push({ table: s.slice(a, from) });
        }
        at2++;
      }
      if (deep) out.push({ table: s.slice(a) });
      else words(from, N);
      out.forEach(function(x) {
        if (x.table) x.table = css + x.table;
      });
      return out;
    };
    return wordsIn;
  }

  // packages/ground-values/src/cells-cleaners.ts
  function cellsCleaners(ask) {
    var NFS = ["num", "cur", "pct", "short", "date", "acc", "text", "sci", "frac", "dur", "own"], CVS = ["scale", "bars", "hi", "icons", "top", "dup", "spark", "goal"];
    var NF_P = ["d", "n", "m", "q", "t", "dt", "w", "l", "s"], NF_NG = ["r", "b", "rb"], NF_FR = ["99", "2", "4", "8", "10"];
    function nfOf(v) {
      if (!ask.isObj(v) || NFS.indexOf(v.k) < 0) return null;
      var o = { k: v.k }, d = ask.whole(v.d, 0, 6);
      if (v.k === "text") return o;
      if (v.k === "date") {
        o.p = NF_P.indexOf(v.p) >= 0 ? v.p : "d";
        return o;
      }
      if (v.k === "frac") o.p = NF_FR.indexOf(v.p) >= 0 ? v.p : "99";
      else if (v.k === "dur") {
        if (v.p === "s") o.p = "s";
      } else if (d !== void 0) o.d = d;
      if (v.k !== "acc" && NF_NG.indexOf(v.ng) >= 0) o.ng = v.ng;
      if (v.th === 0 && /^(num|cur|acc|own)$/.test(v.k)) o.th = 0;
      if (v.k === "own") ["pre", "suf"].forEach(function(k) {
        var t = ask.words(v[k], 20).replace(/\n/g, " ");
        if (t) o[k] = t;
      });
      if (/^(cur|short|acc)$/.test(v.k) && typeof v.cur === "string" && /^[A-Z]{3}$/.test(v.cur)) o.cur = v.cur;
      if (v.h === 1) o.h = 1;
      return o;
    }
    var CV_OP = ["gt", "lt", "bt", "has"];
    function cvOf(r, cols, L) {
      L = ask.isObj(L) ? L : ask.LIMITS;
      if (!ask.isObj(r) || CVS.indexOf(r.k) < 0 || typeof r.c !== "number" || r.c !== Math.floor(r.c) || r.c < 0 || r.c >= cols) return null;
      var x = { c: r.c, k: r.k }, col = ask.colour(r.col), fin = function(v) {
        return typeof v === "number" && isFinite(v) ? Math.max(-1e15, Math.min(1e15, v)) : void 0;
      };
      if (col) x.col = col;
      if (r.k === "hi") {
        if (CV_OP.indexOf(r.op) < 0) return null;
        x.op = r.op;
        if (r.op === "has") {
          var w = typeof r.w === "string" ? ask.words(r.w, 60).trim() : "";
          if (!w) return null;
          x.w = w;
          return x;
        }
        var a = fin(r.a);
        if (a === void 0) return null;
        x.a = a;
        if (r.op === "bt") {
          var b = fin(r.b);
          if (b === void 0) return null;
          if (b < a) {
            x.a = b;
            b = a;
          }
          x.b = b;
        }
        return x;
      }
      if (r.k === "icons") {
        x.s = r.s === "dots" ? "dots" : "arrows";
        delete x.col;
        return x;
      }
      if (r.k === "spark") {
        x.s = r.s === "bar" ? "bar" : "line";
        var f0 = ask.whole(r.f, 0, cols - 1);
        if (f0 !== void 0 && f0 !== r.c) x.f = f0;
        return x;
      }
      if (r.k === "goal") {
        var fg = ask.whole(r.f, 0, cols - 1), ag = fin(r.a), gb = ask.page.goal() ? ask.page.goal().clean({ form: "figure", gb: r.g }).gb : r.g;
        delete x.col;
        if (fg !== void 0 && fg !== r.c) x.f = fg;
        else if (ag !== void 0) x.a = ag;
        if (r.low === 1 || r.low === true) x.low = 1;
        if (gb) x.g = gb;
        return x;
      }
      if (r.k === "top") {
        var n2 = ask.whole(r.n, 1, L.rows);
        x.n = n2 === void 0 ? 3 : n2;
        if (r.low === 1 || r.low === true) x.low = 1;
        return x;
      }
      return x;
    }
    function edgeOf(e) {
      if (e === 0) return 0;
      if (!ask.isObj(e)) return void 0;
      var c = ask.colour(e.c);
      if (!c) return void 0;
      var o = { c: c }, w = ask.num(e.w, 0.25, 6);
      if (w !== void 0 && w !== 1) o.w = w;
      if (e.d === "dash" || e.d === "dot") o.d = e.d;
      return o;
    }
    function cellOf(c, L) {
      if (!ask.isObj(c)) return { t: "" };
      L = ask.isObj(L) ? L : ask.LIMITS;
      var full = ask.words(c.t, 1e5), t = full.slice(0, L.cell || ask.LIMITS.cell), q = { t: t }, rn = ask.runs(c.runs, full, t.length);
      if (rn) q.runs = rn;
      if (ask.CELLS.indexOf(c.r) >= 0) q.r = c.r;
      var cs = ask.whole(c.cs, 1, L.cols), rs = ask.whole(c.rs, 1, L.rows);
      if (cs > 1) q.cs = cs;
      if (rs > 1) q.rs = rs;
      var f = ask.fmt(c.f), cf = {};
      if (f) ask.CELL_F.forEach(function(k) {
        if (f[k] !== void 0 && !(k === "al" && f[k] === "justify") && !(k === "dir" && f[k] === "h") && !(k === "wrap" && f[k] !== "on") && !(k === "ind" && !f[k])) cf[k] = f[k];
      });
      if (cf.fill2 && (!cf.fill || cf.fill === "none")) delete cf.fill2;
      if (Object.keys(cf).length) q.f = cf;
      var nf = nfOf(c.nf);
      if (nf) q.nf = nf;
      var fm = typeof c.fm === "string" ? ask.words(c.fm, ask.LIMITS.fm).replace(/\n/g, " ").trim() : "";
      if (/^=./.test(fm)) {
        q.fm = fm;
        delete q.runs;
        if (c.ff === 1 || c.ff === true) q.ff = 1;
        else if (c.fa) q.fa = 1;
        if (!q.ff && Array.isArray(c.ol)) {
          var ol = c.ol.slice(0, L.rows).map(function(r) {
            return (Array.isArray(r) ? r : []).slice(0, L.cols).map(function(t2) {
              return ask.words(t2, L.cell || ask.LIMITS.cell);
            });
          });
          if (ol.length && ol[0].length && ol.length * ol[0].length > 1 && ol.every(function(r) {
            return r.length === ol[0].length;
          })) q.ol = ol;
        }
      }
      if (ask.isObj(c.bd)) {
        var bd = {};
        ask.SIDES.forEach(function(s) {
          var e = edgeOf(c.bd[s]);
          if (e !== void 0) bd[s] = e;
        });
        if (Object.keys(bd).length) q.bd = bd;
      }
      return q;
    }
    function table(o) {
      o = o.pc === 1 ? o : ask.tmend(o);
      var out = tidy(o);
      out.pc = 1;
      return out;
    }
    function tidy(o, L) {
      L = ask.isObj(L) ? L : ask.LIMITS;
      var out = {}, rows = (Array.isArray(o.rows) ? o.rows : []).slice(0, L.rows).map(function(r) {
        return (Array.isArray(r) ? r : []).slice(0, L.cols).map(function(c) {
          return cellOf(c, L);
        });
      });
      var cols = Math.max.apply(null, [1].concat(rows.map(function(r) {
        return r.length;
      })));
      if (!rows.length) rows = [[]];
      rows.forEach(function(r) {
        while (r.length < cols) r.push({ t: "" });
      });
      var under = rows.map(function(r) {
        return r.map(function() {
          return false;
        });
      });
      rows.forEach(function(r, ri) {
        r.forEach(function(c, ci) {
          if (under[ri][ci]) {
            r[ci] = { t: "" };
            return;
          }
          var cs = Math.min(c.cs || 1, cols - ci), rs = Math.min(c.rs || 1, rows.length - ri), free = true, i, j;
          for (i = ri; i < ri + rs && free; i++) for (j = ci; j < ci + cs; j++) if (under[i][j]) {
            free = false;
            break;
          }
          if (!free) {
            cs = 1;
            rs = 1;
          }
          if (cs > 1) c.cs = cs;
          else delete c.cs;
          if (rs > 1) c.rs = rs;
          else delete c.rs;
          for (i = ri; i < ri + rs; i++) for (j = ci; j < ci + cs; j++) if (i !== ri || j !== ci) under[i][j] = true;
        });
      });
      out.rows = rows;
      return tkeys(o, out, rows.length, cols, L);
    }
    function tkeys(o, out, n2, cols, L) {
      L = ask.isObj(L) ? L : ask.LIMITS;
      var B;
      ask.TPARTS.forEach(function(k2) {
        if (o[k2] === 0 || o[k2] === 1 || o[k2] === true || o[k2] === false) out[k2] = o[k2] ? 1 : 0;
      });
      if (typeof o.st === "string" && o.st !== ask.TSTYLES[0][0] && Object.prototype.hasOwnProperty.call(ask.TSTYLE, o.st)) out.st = o.st;
      if (Array.isArray(o.cw)) {
        var cw = [];
        for (var i = 0; i < cols; i++) {
          var v = ask.num(o.cw[i], 0, 60);
          cw.push(v === void 0 ? 0 : v);
        }
        if (cw.some(function(v2) {
          return v2 > 0;
        })) out.cw = cw;
      }
      if (Array.isArray(o.rh)) {
        var rh = [];
        for (var k = 0; k < n2; k++) {
          var h = ask.num(o.rh[k], 0, 60);
          rh.push(h === void 0 ? 0 : h);
        }
        if (rh.some(function(v2) {
          return v2 > 0;
        })) out.rh = rh;
      }
      if (o.fit === "shrink" || o.fit === "none") out.fit = o.fit;
      if (Array.isArray(o.cpad) && o.cpad.length === 4) {
        var cp = o.cpad.map(function(v2) {
          return ask.num(v2, 0, 1);
        });
        if (cp.every(function(v2) {
          return v2 !== void 0;
        })) out.cpad = cp;
      }
      if (Array.isArray(o.cv)) {
        var cv = [], had = {};
        o.cv.slice(0, 2 * L.cols).forEach(function(r) {
          var x = cvOf(r, cols, L);
          if (!x || had[x.c]) return;
          had[x.c] = 1;
          cv.push(x);
        });
        cv.sort(function(a, b) {
          return a.c - b.c;
        });
        if (cv.length) out.cv = cv;
      }
      if ((o.fr === 1 || o.fr === true) && out.head || o.fr === 2) {
        out.fr = o.fr === 2 ? 2 : 1;
        if (Array.isArray(o.fl)) {
          var fl = [], hadF = {};
          o.fl.slice(0, 2 * L.cols).forEach(function(r) {
            var x = flOf(r, cols, L);
            if (x && !hadF[x.c]) {
              hadF[x.c] = 1;
              fl.push(x);
            }
          });
          fl.sort(function(a, b) {
            return a.c - b.c;
          });
          if (fl.length) out.fl = fl;
        }
      }
      if ((o.fzr === 1 || o.fzr === true) && out.head) out.fzr = 1;
      if (o.fd === 1 || o.fd === true) out.fd = 1;
      if (o.fzc === 1 || o.fzc === true) out.fzc = 1;
      var idx = function(a, hi) {
        var seen = {}, x = [];
        (Array.isArray(a) ? a : []).slice(0, 2 * L.rows).forEach(function(v2) {
          var w = ask.whole(v2, 0, hi);
          if (w === v2 && !seen[w]) {
            seen[w] = 1;
            x.push(w);
          }
        });
        return x.sort(function(a1, b1) {
          return a1 - b1;
        });
      };
      B = ask.tbody({ rows: { length: n2 }, head: out.head || out.fr, total: out.total });
      var hr = idx(o.hr, n2 - 1).filter(function(i2) {
        return i2 >= B[0] && i2 < B[1];
      });
      if (hr.length) out.hr = hr;
      var hc = idx(o.hc, cols - 1);
      if (hc.length && hc.length < cols) out.hc = hc;
      if (ask.isObj(o.gb) && ask.whole(o.gb.c, 0, cols - 1) === o.gb.c) {
        var gb = { c: o.gb.c }, sh = [], seenS = {};
        (Array.isArray(o.gb.shut) ? o.gb.shut : []).slice(0, L.rows).forEach(function(t) {
          if (typeof t !== "string") return;
          t = ask.words(t, L.cell || ask.LIMITS.cell).trim();
          if (!seenS["~" + t]) {
            seenS["~" + t] = 1;
            sh.push(t);
          }
        });
        if (sh.length) gb.shut = sh;
        out.gb = gb;
      }
      if (Array.isArray(o.ad)) out.ad = idx(o.ad, cols - 1);
      if (Array.isArray(o.av)) out.av = idx(o.av, cols - 1);
      if (Array.isArray(o.dv)) {
        var dv = [], hadD = {};
        o.dv.slice(0, 2 * L.cols).forEach(function(r) {
          var x = dvOf(r, cols, L);
          if (x && !hadD[x.c]) {
            hadD[x.c] = 1;
            dv.push(x);
          }
        });
        dv.sort(function(a, b) {
          return a.c - b.c;
        });
        if (dv.length) out.dv = dv;
      }
      if (Array.isArray(o.kd)) {
        var kd = [], hadK = {};
        o.kd.slice(0, 2 * L.cols).forEach(function(r) {
          if (!ask.isObj(r) || r.k !== "sum" && r.k !== "avg" || ask.whole(r.c, 0, cols - 1) !== r.c || hadK[r.c]) return;
          hadK[r.c] = 1;
          kd.push({ c: r.c, k: r.k });
        });
        kd.sort(function(a, b) {
          return a.c - b.c;
        });
        if (kd.length) out.kd = kd;
      }
      if (ask.isObj(o.ln) && typeof o.ln.s === "string" && /^[a-z0-9]{4,12}$/.test(o.ln.s)) {
        out.ln = { s: o.ln.s };
        if (typeof o.ln.h === "string" && /^[a-z0-9]{1,16}$/.test(o.ln.h)) out.ln.h = o.ln.h;
        var lc = (Array.isArray(o.ln.c) ? o.ln.c : []).filter(function(x) {
          return Array.isArray(x) && typeof x[0] === "string" && /^(month|[dm]\d{1,4})$/.test(x[0]) && typeof x[1] === "string";
        }).slice(0, L.cols).map(function(x) {
          return [x[0], x[1].replace(/\s+/g, " ").trim().slice(0, 120)];
        });
        if (lc.length) out.ln.c = lc;
      }
      return out;
    }
    function dvOf(r, cols, L) {
      L = ask.isObj(L) ? L : ask.LIMITS;
      if (!ask.isObj(r) || r.k !== "list" && r.k !== "tick" || ask.whole(r.c, 0, cols - 1) !== r.c) return null;
      var x = { c: r.c, k: r.k };
      if (r.k === "list") {
        var seen = {};
        x.v = [];
        (Array.isArray(r.v) ? r.v : []).slice(0, 60).forEach(function(t) {
          if (typeof t !== "string") return;
          t = ask.words(t, L.cell || ask.LIMITS.cell).replace(/\n/g, " ").trim();
          if (!t || seen["~" + t.toLowerCase()] || x.v.length >= 30) return;
          seen["~" + t.toLowerCase()] = 1;
          x.v.push(t);
        });
        if (!x.v.length) return null;
      }
      return x;
    }
    var HOUR = /[ T]\d{1,2}:\d{2}(:\d{2})?$/, FLS = ["v", "gt", "lt", "bt", "top", "mo", "r", "dye"], MO = /^\d{4}-(0[1-9]|1[0-2])$/;
    function dayAlone(t) {
      return t.replace(HOUR, "");
    }
    function monthKey(t) {
      var x = ask.tdate(t), d;
      if (!x || x.time && !x.day) return "";
      d = new Date(ask.DAY0 + Math.floor(x.v + 1e-9) * 864e5);
      return d.getUTCFullYear() + "-" + (d.getUTCMonth() < 9 ? "0" : "") + (d.getUTCMonth() + 1);
    }
    function flOf(r, cols, L) {
      L = ask.isObj(L) ? L : ask.LIMITS;
      if (!ask.isObj(r) || FLS.indexOf(r.k) < 0 || typeof r.c !== "number" || r.c !== Math.floor(r.c) || r.c < 0 || r.c >= cols) return null;
      var x = { c: r.c, k: r.k };
      if (r.k === "v") {
        if (!Array.isArray(r.v)) return null;
        var seen = {};
        x.v = [];
        r.v.slice(0, L.rows).forEach(function(t) {
          if (typeof t !== "string") return;
          t = ask.words(t, L.cell || ask.LIMITS.cell).trim();
          if (seen["~" + t]) return;
          seen["~" + t] = 1;
          x.v.push(t);
        });
        return x;
      }
      if (r.k === "r") {
        var F9 = ask.page.filters();
        x.r = F9 ? F9.clean(r.r) : null;
        if (Array.isArray(x.r)) return { c: r.c, k: "v", v: x.r.map(F9.bare) };
        return x.r ? x : null;
      }
      if (r.k === "dye") {
        x.v = (Array.isArray(r.v) ? r.v : []).filter(function(t, i, l) {
          return typeof t === "string" && /^[gliw]:[#\w]{1,24}$/.test(t) && l.indexOf(t) === i;
        }).slice(0, 60);
        return x.v.length ? x : null;
      }
      if (r.k === "top") {
        var nn = ask.whole(r.n, 1, L.rows);
        if (nn === void 0) return null;
        x.n = nn;
        return x;
      }
      var end = function(v) {
        return r.k === "mo" ? MO.test(v) ? v : void 0 : typeof v === "number" && isFinite(v) ? Math.max(-1e15, Math.min(1e15, v)) : void 0;
      }, a = end(r.a), b = r.k === "bt" || r.k === "mo" ? end(r.b) : void 0;
      if (a === void 0 && b === void 0) return null;
      if (a !== void 0 && b !== void 0 && b < a) {
        var t0 = a;
        a = b;
        b = t0;
      }
      if (a !== void 0) x.a = a;
      if (b !== void 0) x.b = b;
      return x;
    }
    return { NFS: NFS, CVS: CVS, NF_P: NF_P, NF_NG: NF_NG, NF_FR: NF_FR, CV_OP: CV_OP, HOUR: HOUR, FLS: FLS, MO: MO, nfOf: nfOf, cvOf: cvOf, edgeOf: edgeOf, cellOf: cellOf, table: table, tidy: tidy, tkeys: tkeys, dvOf: dvOf, dayAlone: dayAlone, monthKey: monthKey, flOf: flOf };
  }

  // packages/ground-figures/src/cells-figures-dates.ts
  function flat(t) {
    return t.indexOf("\n") < 0 ? t : t.replace(/\s*\n\s*/g, " ");
  }
  function figuresDates(ask) {
    var SIGNS = null, SIGNED = null;
    function moneySigns() {
      var S = ask.page.SIGNS() || {};
      if (S === SIGNS) return SIGNED;
      SIGNS = S;
      return SIGNED = Object.keys(S).map(function(k) {
        return String(S[k]).trim();
      }).filter(Boolean).sort(function(a, b) {
        return b.length - a.length;
      });
    }
    var COINS = /^(?:EUR|USD|GBP|JPY|CNY|INR|KRW|BRL|CAD|AUD|MXN|NZD|HKD|ILS|VND|PHP|TWD|CHF|SEK|NOK|DKK|PLN|CZK|HUF|ZAR|SGD|TRY|AED|SAR|IDR|THB|MYR|EGP|NGN)$/;
    function tnum(text) {
      var s = String(text == null ? "" : text).trim(), neg = false, pre = "", suf = "", pct = false, mul = 1, m, i, L;
      if (!s || s.length > 40) return null;
      if (s.charAt(0) === "+" && s.replace(/\D/g, "").length >= 10 && !/[.,]/.test(s)) return null;
      if (s.length > 15 && /^[-+]?\d{16,}$/.test(s)) return null;
      if (s.length < 16 && (m = /^-?\d+(?:\.(\d+))?$/.exec(s))) return { v: +s, d: m[1] ? Math.min(6, m[1].length) : 0, pre: "", suf: "", pct: false, grp: false };
      if (/^(?:\d{1,2}\.\d{1,2}\.(?:\d{4}|\d{2})|\d{4}\.\d{1,2}\.\d{1,2})(?!\d)/.test(s)) return null;
      if (/^\(.*\)$/.test(s)) {
        neg = true;
        s = s.slice(1, -1).trim();
      }
      if (m = /^[-−+]\s*/.exec(s)) {
        if (m[0].charAt(0) !== "+") neg = !neg;
        s = s.slice(m[0].length);
      }
      for (L = moneySigns(), i = 0; i < L.length; i++) {
        if (s.indexOf(L[i]) === 0) {
          pre = L[i];
          s = s.slice(L[i].length).trim();
          break;
        }
        if (s.length > L[i].length && s.slice(-L[i].length) === L[i]) {
          suf = (/\s$/.test(s.slice(0, -L[i].length)) ? " " : "") + L[i];
          s = s.slice(0, -L[i].length).trim();
          break;
        }
      }
      if (!pre && !suf) {
        if ((m = /^([A-Z]{3})\s?(?=[\d.,])/.exec(s)) && COINS.test(m[1])) {
          pre = m[1] + " ";
          s = s.slice(m[0].length);
        } else if ((m = /^(.*\d[.,]?)\s?([A-Z]{3})$/.exec(s)) && COINS.test(m[2])) {
          suf = " " + m[2];
          s = m[1];
        }
      }
      if ((pre || suf) && !neg) {
        if (/^\(.*\)$/.test(s)) {
          neg = true;
          s = s.slice(1, -1).trim();
        } else if (/^[-–]$/.test(s)) s = "0";
      }
      if (m = /^[-−]\s*/.exec(s)) {
        neg = !neg;
        s = s.slice(m[0].length);
      }
      if (m = /\s?%$/.exec(s)) {
        pct = true;
        s = s.slice(0, -m[0].length);
      } else if ((m = /\s?(k|K|m|M|bn)$/.exec(s)) && (pre || suf || m[0] === m[1] && m[1] !== "m")) {
        mul = m[1] === "bn" ? 1e9 : /m/i.test(m[1]) ? 1e6 : 1e3;
        s = s.slice(0, -m[0].length);
      }
      var apart = /[\s']/.test(s);
      if (apart && /\d[.,]?\s+(?!(?:\d{2}\s)*\d{3}(?!\d))\d/.test(s)) return null;
      s = s.replace(/[\s']/g, "");
      if (!/^(\d[\d.,]*|[.,]\d+)$/.test(s)) return null;
      var dots = s.split(".").length - 1, commas = s.split(",").length - 1, dec = "";
      if (dots && commas) dec = s.lastIndexOf(".") > s.lastIndexOf(",") ? "." : ",";
      else if (commas === 1 && !/^\d{1,3},\d{3}$/.test(s)) dec = ",";
      else if (dots === 1) dec = ".";
      var at2 = dec ? s.lastIndexOf(dec) : -1, head = at2 < 0 ? s : s.slice(0, at2), tail = at2 < 0 ? "" : s.slice(at2 + 1);
      if (/[.,]/.test(tail)) return null;
      var v = parseFloat((head.replace(/[.,]/g, "") || "0") + (tail ? "." + tail : "")) * mul;
      if (!isFinite(v)) return null;
      if (pct) v /= 100;
      return { v: neg ? -v : v, d: mul > 1 ? 0 : Math.min(6, tail.length), pre: pre, suf: suf, pct: pct, grp: apart || /[.,]/.test(head) };
    }
    function fieldEn() {
      var L = ask.page.shell() && ask.page.shell().lang;
      return !L || !L.now || L.now() === "en";
    }
    function figTyped(text) {
      var s = String(text == null ? "" : text).trim(), x;
      if (/^[-+]?\d+(\.\d+)?e[-+]?\d+$/i.test(s)) return isFinite(+s) ? +s : NaN;
      if (!fieldEn() && !/\d\s?(k|m|bn)$/i.test(s)) s = s.replace(/^([^\d.,]*0*[1-9]\d{0,2})\.(\d{3}[^\d.,]*)$/, "$1$2");
      s = s.replace(/^([^\d.,]*0+),(\d{3}[^\d.,]*)$/, "$1.$2");
      x = tnum(/\d\s?(k|m|bn)$/i.test(s) ? "USD " + s : s);
      return !x ? NaN : x.pct ? Math.round(x.v * 1e8) / 1e6 : x.v;
    }
    function figField(v, dec) {
      if (typeof v !== "number" || !isFinite(v)) return "";
      var k = Math.pow(10, dec || 0), t = (Math.round(v * k) / k || 0).toLocaleString("en-US", { maximumFractionDigits: dec || 0 });
      return !fieldEn() && /^-?[1-9]\d{0,2}\.\d{3}$/.test(t) ? t + "0" : t;
    }
    function tfig(c) {
      var k = c.nf && c.nf.k, x = k === "text" ? null : tnum(c.t), t, m, v;
      if (x || !/^(dur|frac|sci)$/.test(k)) return x;
      t = String(c.t || "").trim();
      if (k === "dur" && (m = /^-?(\d{1,6}):([0-5]\d)(?::([0-5]\d))?$/.exec(t))) v = (m[1] * 3600 + m[2] * 60 + (+m[3] || 0)) / 86400;
      if (k === "frac" && (m = /^-?(?:(\d{1,9})\s+)?(\d{1,9})\/([1-9]\d{0,8})$/.exec(t))) v = (+m[1] || 0) + m[2] / m[3];
      if (k === "sci" && /^-?\d{1,20}(\.\d{1,20})?e[-+]?\d{1,3}$/i.test(t)) v = Math.abs(+t);
      return v === void 0 || !isFinite(v) ? null : { v: t.charAt(0) === "-" ? -v : v, d: 0, pre: "", suf: "", pct: false, grp: false };
    }
    function figWords(v, nf, own) {
      if (v == null) return "";
      if (own && (own.k === "pct" || own.k === "dur")) nf = own;
      var t = String(v), d, k = nf && nf.k, S = ask.page.SIGNS() || {}, two;
      if (k === "pct") return own === void 0 || own && own.k === "pct" ? t + "%" : t;
      if (k === "dur") {
        d = Math.round(Math.abs(v) * 86400);
        two = function(x) {
          return (x < 10 ? ":0" : ":") + x;
        };
        return (v < 0 && d ? "-" : "") + Math.floor(d / 3600) + two(Math.floor(d / 60) % 60) + (nf.p === "s" || d % 60 ? two(d % 60) : "");
      }
      if (k !== "cur" || !nf.cur || /e/i.test(t)) return t;
      d = (t.split(".")[1] || "").length;
      if (d < (nf.d || 0)) t = v.toFixed(nf.d);
      return (v < 0 ? "-" : "") + (S[nf.cur] ? String(S[nf.cur]).trim() : nf.cur + " ") + t.replace(/^-/, "");
    }
    function tkey(c) {
      var k = c.nf && c.nf.k, x;
      return k === "text" ? said1(c) ? "\u2060" + c.t : "" : /^(dur|frac|sci)$/.test(k) && (x = tfig(c)) ? FORMULA().numSay(x.v) : flat(c.t || "");
    }
    function hundred(v) {
      return +(v * 100).toPrecision(15);
    }
    function isPer(x, nf) {
      return nf ? nf.k === "pct" : !!x && !!x.pct;
    }
    function tdec(x, per) {
      return Math.max(0, (x.d || 0) + (x.pct ? 2 : 0) - (per ? 2 : 0));
    }
    function tper(t, nf) {
      var x = nf && nf.k === "pct" ? tnum(t) : null;
      if (!x || x.pct || x.pre || x.suf || !nf.h && Math.abs(x.v) < 1) return t;
      return signed(t, x);
    }
    function tperIn(c, nf) {
      var t = tper(c.t, nf);
      if (t !== c.t) respell(c, t);
    }
    function signed(t, x) {
      t = String(t);
      var i = t.length;
      while (i > 0 && !/[\d.,]/.test(t.charAt(i - 1))) i--;
      var to = t.slice(0, i) + "%" + t.slice(i), y = tnum(to);
      return y && y.pct && y.v === x.v / 100 && y.d === x.d ? to : FORMULA().numSay(x.v) + "%";
    }
    function respell(c, to) {
      var was = String(c.t || ""), a = 0, z = 0;
      c.t = to;
      if (!Array.isArray(c.runs) || !c.runs.length) return;
      while (a < was.length && a < to.length && was.charAt(a) === to.charAt(a)) a++;
      while (z < was.length - a && z < to.length - a && was.charAt(was.length - 1 - z) === to.charAt(to.length - 1 - z)) z++;
      var at2 = 0, put = to.slice(a, to.length - z), out = [];
      c.runs.forEach(function(r, k) {
        var t = String(r.t || ""), b = at2 + t.length, s = t.slice(0, Math.max(0, a - at2));
        if (put !== null && (b >= a && a > at2 || b > a || k === c.runs.length - 1)) {
          s += put;
          put = null;
        }
        s += t.slice(Math.max(0, was.length - z - at2));
        at2 = b;
        if (s) out.push(Object.assign({}, r, { t: s }));
      });
      c.runs = out;
      if (!out.length) delete c.runs;
    }
    function isPerCol(q, c) {
      q = ask.tres(q);
      for (var B = tbody(q), i = B[0]; i < B[1]; i++) {
        var k = q.rows[i][c], x = k && tnum(k.t);
        if (x) return isPer(x, k.nf);
      }
      return false;
    }
    function FORMULA() {
      return ask.page.formula();
    }
    function roundUp(a, d) {
      var k = Math.pow(10, d);
      return (Math.round(a * k + 1e-9) / k).toFixed(d);
    }
    function apartBy3(s) {
      var i = s.indexOf("."), w = i < 0 ? s : s.slice(0, i);
      return w.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (i < 0 ? "" : s.slice(i));
    }
    function curSign(nf, o) {
      if (nf && nf.cur) {
        var S = ask.page.SIGNS() || {};
        return typeof ask.page.sign() === "function" ? String(ask.page.sign()({ currency: nf.cur })) : S[nf.cur] || nf.cur + " ";
      }
      return o && o.sign != null ? String(o.sign) : typeof ask.page.sign() === "function" ? String(ask.page.sign()()) : "";
    }
    function tfmt(n2, nf, o) {
      if (typeof n2 === "number") n2 = { v: n2, d: 0, pre: "", suf: "", pct: false, grp: false };
      var k = nf && nf.k !== "text" && ask.NFS.indexOf(nf.k) >= 0 ? nf.k : "", own = nf && typeof nf.d === "number", per = k ? k === "pct" : n2.pct, d = own ? Math.max(0, Math.min(6, Math.round(nf.d))) : Math.min(6, tdec(n2, per));
      if (k === "date") return tdfmt(n2.v, nf.p);
      if (k === "acc") return tacc(n2, nf, o).slice(0, 2).join(" ").trim();
      var body, a = Math.abs(per ? hundred(n2.v) : n2.v);
      if (k === "short") {
        var U = [["", 1], ["K", 1e3], ["M", 1e6], ["bn", 1e9]], u = 0;
        while (u < 3 && a >= U[u + 1][1]) u++;
        var dd = own ? d : u ? 1 : d;
        body = roundUp(a / U[u][1], dd);
        if (u < 3 && +body >= 1e3 && u) {
          u++;
          body = roundUp(a / U[u][1], dd);
        }
        if (!own && u) body = body.replace(/\.0+$/, "");
        body = (u ? body : apartBy3(body)) + U[u][0];
      } else if (k === "sci") {
        body = a.toExponential(own ? d : 2).split("e");
        body = body[0] + "E" + body[1].charAt(0) + (body[1].length < 3 ? "0" : "") + body[1].slice(1);
      } else if (k === "frac") body = tfrac(a, +nf.p || 99);
      else if (k === "dur") {
        var se = nf.p === "s", sc = Math.floor(a * (se ? 86400 : 1440) + (se ? 0.5 : 1e-4)), two = function(x) {
          return (x < 10 ? ":0" : ":") + x;
        };
        body = Math.floor(sc / (se ? 3600 : 60)) + (se ? two(Math.floor(sc / 60) % 60) : "") + two(sc % 60);
      } else {
        body = roundUp(a, d);
        if ((k || n2.grp) && !(nf && nf.th === 0)) body = apartBy3(body);
      }
      var zero = !/[1-9]/.test(body), ng = nf && nf.ng, br = n2.v < 0 && !zero && (ng === "b" || ng === "rb"), neg = n2.v < 0 && !zero && !br ? "-" : "";
      var out;
      if (k === "cur" || k === "short" && nf.cur) out = curSign(nf, o) + body;
      else if (k === "pct") out = body + "%";
      else if (k === "own") out = (nf.pre || "") + body + (nf.suf || "");
      else if (k && k !== "pct") out = body;
      else out = (n2.pre || "") + body + (n2.pct ? "%" : "") + (n2.suf || "");
      return br ? "(" + out + ")" : neg + out;
    }
    function nfShown(nf, x) {
      if (!nf || !x || nf.d != null || !/^(num|cur|pct|short|own)$/.test(nf.k)) return nf;
      var t = tfmt({ v: x.v, d: x.d, pct: x.pct }, { k: nf.k === "pct" || nf.k === "short" ? nf.k : "num" });
      return Object.assign({}, nf, { d: ((/\.(\d+)/.exec(t) || [])[1] || "").length });
    }
    function tacc(n2, nf, o) {
      if (typeof n2 === "number") n2 = { v: n2, d: 0 };
      var b = tfmt({ v: Math.abs(n2.v), d: 0 }, { k: "num", d: nf.d != null ? nf.d : 2, th: nf.th }), z = !/[1-9]/.test(b), br = n2.v < 0 && !z;
      return [curSign(nf, o).trim(), z ? "\u2013" : br ? "(" + b + ")" : b, br ? "" : ")"];
    }
    function tfrac(a, D) {
      var w = Math.floor(a), f = a - w, n2 = 0, d = D, i, e, best = 1;
      if (D < 99) n2 = Math.floor(f * D + 0.5);
      else for (i = 1; i < 100 && best > 1e-9; i++) {
        e = Math.floor(f * i + 0.5);
        if (Math.abs(f - e / i) < best - 1e-12) {
          best = Math.abs(f - e / i);
          n2 = e;
          d = i;
        }
      }
      if (n2 === d) {
        w++;
        n2 = 0;
      }
      return n2 ? (w ? w + " " : "") + n2 + "/" + d : String(w);
    }
    var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DAY0 = Date.UTC(1899, 11, 30);
    function monthOf(w) {
      w = String(w).toLowerCase().replace(/\.$/, "");
      if (w.length < 3) return -1;
      var Ls = [ask.RUNS_ON[0], ask.RUNS_ON[1], ask.RUNS_ON[4], ask.RUNS_ON[6]];
      for (var i = 0; i < Ls.length; i++) for (var x = 0; x < 12; x++) {
        var m = Ls[i][x].toLowerCase();
        if (m === w || w.length >= 3 && m.indexOf(w) === 0) return x;
      }
      return -1;
    }
    function dayNo(y, m, d) {
      if (!(y >= 1e3 && y <= 9999 && m >= 0 && m <= 11 && d >= 1 && d <= 31)) return null;
      var t = Date.UTC(y, m, d), dt = new Date(t);
      if (dt.getUTCMonth() !== m || dt.getUTCDate() !== d) return null;
      return Math.round((t - DAY0) / 864e5);
    }
    function tdate(text) {
      var s = String(text == null ? "" : text).trim(), m, tm = 0, time = false, y, mo, d, v;
      if (!s || s.length > 40) return null;
      if (m = /(?:^|[\sT,]+)(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([ap]\.?m\.?)?$/i.exec(s)) {
        var h = +m[1], mi = +m[2], ap = m[4] ? m[4].charAt(0).toLowerCase() : "";
        if (ap) {
          if (h < 1 || h > 12) return null;
          h = h % 12 + (ap === "p" ? 12 : 0);
        }
        if (h > 23 || mi > 59 || m[3] && +m[3] > 59) return null;
        tm = (h * 3600 + mi * 60 + (+m[3] || 0)) / 86400;
        time = true;
        s = s.slice(0, m.index).trim();
        if (!s) return { v: tm, day: false, time: true };
      }
      var yr = function(t) {
        t = +t;
        return t < 100 ? 2e3 + t : t;
      };
      if (m = /^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/.exec(s)) {
        y = +m[1];
        mo = +m[2] - 1;
        d = +m[3];
      } else if (m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4}|\d{2})$/.exec(s)) {
        var p1 = +m[1], p2 = +m[2];
        y = yr(m[3]);
        if (p1 <= 12 && p2 > 12) {
          mo = p1 - 1;
          d = p2;
        } else {
          d = p1;
          mo = p2 - 1;
        }
      } else if (m = /^(\d{1,2})(?:st|nd|rd|th|er)?[\s\-\/.]+(?:de\s+)?([A-Za-zÀ-ÿ]+\.?)[\s\-\/.,]+(?:de\s+)?(\d{4})$/i.exec(s)) {
        d = +m[1];
        mo = monthOf(m[2]);
        y = +m[3];
      } else if (m = /^([A-Za-zÀ-ÿ]+\.?)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/i.exec(s)) {
        mo = monthOf(m[1]);
        d = +m[2];
        y = +m[3];
      } else if (m = /^([A-Za-zÀ-ÿ]+\.?)[\s\-\/.,]+(?:de\s+)?(\d{4})$/i.exec(s)) {
        mo = monthOf(m[1]);
        d = 1;
        y = +m[2];
        v = "m";
      } else if (m = /^(\d{4})-(\d{1,2})$/.exec(s)) {
        y = +m[1];
        mo = +m[2] - 1;
        d = 1;
        v = "m";
      } else if (m = /^(?:Q([1-4])\s*(\d{4})|(\d{4})\s*Q([1-4]))$/i.exec(s)) {
        var qq = +(m[1] || m[4]);
        y = +(m[2] || m[3]);
        mo = (qq - 1) * 3;
        d = 1;
        v = "q";
      } else return null;
      if (mo < 0) return null;
      var n2 = dayNo(y, mo, d);
      if (n2 === null) return null;
      return { v: n2 + tm, day: !v, time: time };
    }
    function tdfmt(v, p) {
      if (typeof v !== "number" || !isFinite(v)) return "";
      var days = Math.floor(v + 1e-9), dt = new Date(DAY0 + days * 864e5), Y = dt.getUTCFullYear(), Mo = dt.getUTCMonth(), D0 = dt.getUTCDate();
      var mins = Math.round((v - days) * 1440), two = function(x) {
        return (x < 10 ? "0" : "") + x;
      };
      if (mins >= 1440) mins = 1439;
      var t = two(Math.floor(mins / 60)) + ":" + two(mins % 60), day = D0 + " " + MON[Mo] + " " + Y;
      if (p === "s") {
        mins = Math.min(86399, Math.round((v - days) * 86400));
        return two(Math.floor(mins / 3600)) + ":" + two(Math.floor(mins / 60) % 60) + ":" + two(mins % 60);
      }
      if (p === "w") return ask.RUNS_ON[2][(dt.getUTCDay() + 6) % 7] + " " + day;
      if (p === "l") return D0 + " " + ask.RUNS_ON[1][Mo] + " " + Y;
      if (p === "n") return two(D0) + "/" + two(Mo + 1) + "/" + Y;
      if (p === "m") return MON[Mo] + " " + Y;
      if (p === "q") return "Q" + (Math.floor(Mo / 3) + 1) + " " + Y;
      if (p === "t") return t;
      if (p === "dt") return day + " " + t;
      return day;
    }
    function tdays(src, n2, back) {
      var us = false, k = src.length, W = src.map(function(t2) {
        var m;
        t2 = String(t2).trim();
        if (m = /^(\d{4})([-\/.])(\d{1,2})\2(\d{1,2})$/.exec(t2)) return { s: "ymd", y: m[1], m: m[3], d: m[4], g: [m[2], m[2]] };
        if (m = /^(\d{1,2})([\/.-])(\d{1,2})\2(\d{4}|\d\d)$/.exec(t2)) {
          if (+m[3] > 12) us = true;
          return { s: "dmy", d: m[1], m: m[3], y: m[4], g: [m[2], m[2]] };
        }
        if (m = /^(\d{1,2})([\s-]+)([A-Za-z\u00c0-\u00ff]+)([\s-]+)(\d{4})$/.exec(t2)) return { s: "dwy", d: m[1], w: m[3], y: m[5], g: [m[2], m[4]] };
        return (m = /^([A-Za-z\u00c0-\u00ff]+)(\s+)(\d{1,2})(,?\s+)(\d{4})$/.exec(t2)) ? { s: "wdy", w: m[1], d: m[3], y: m[5], g: [m[2], m[4]] } : null;
      }), a = W[0], names2 = null, out = [], D, M, i, st, by = 0;
      if (!k || W.some(function(w2) {
        return !w2 || w2.s !== a.s;
      })) return null;
      if (a.w) {
        names2 = ask.RUNS_ON.filter(function(l) {
          return l.length === 12 && W.every(function(w2) {
            return l.some(function(x) {
              return x.toLowerCase() === w2.w.toLowerCase();
            });
          });
        })[0];
        if (!names2) return null;
      }
      if (a.s === "dmy" && us) W.forEach(function(w2) {
        var x = w2.d;
        w2.d = w2.m;
        w2.m = x;
      });
      D = W.map(function(w2) {
        var y2 = +w2.y;
        return dayNo(y2 < 100 ? 2e3 + y2 : y2, w2.w ? names2.map(function(x) {
          return x.toLowerCase();
        }).indexOf(w2.w.toLowerCase()) : w2.m - 1, +w2.d);
      });
      if (D.some(function(v) {
        return v === null;
      })) return null;
      M = D.map(function(v) {
        var t2 = new Date(DAY0 + v * 864e5);
        return [t2.getUTCFullYear() * 12 + t2.getUTCMonth(), t2.getUTCDate()];
      });
      st = k > 1 ? D[1] - D[0] : 1;
      var last0 = function(mo2) {
        return new Date(Date.UTC(Math.floor(mo2 / 12), mo2 % 12 + 1, 0)).getUTCDate();
      }, even = k > 1 && M[1][0] !== M[0][0] && M.every(function(x, j) {
        return x[0] - M[0][0] === j * (M[1][0] - M[0][0]);
      }), ends = false;
      if (even && (M.every(function(x) {
        return x[1] === M[0][1];
      }) || (ends = M.every(function(x) {
        return x[1] === last0(x[0]);
      })))) by = M[1][0] - M[0][0];
      else if (D.some(function(v, j) {
        return v - D[0] !== j * st;
      }) || !st) {
        for (i = 0; i < n2; i++) out.push(src[((back ? -1 - i : k + i) % k + k) % k]);
        return out;
      }
      var two = function(v, q) {
        return (v < 10 && (q ? /^0/.test(a.d) : W.every(function(w2) {
          return w2.d.length > 1 && w2.m.length > 1;
        })) ? "0" : "") + v;
      }, up = a.w && a.w === a.w.toUpperCase(), low = a.w && a.w === a.w.toLowerCase();
      for (i = 0; i < n2; i++) {
        var at2 = back ? -1 - i : k + i, mo = M[0][0] + at2 * by, last1 = last0(mo), t = new Date(by ? Date.UTC(Math.floor(mo / 12), mo % 12, ends ? last1 : Math.min(M[0][1], last1)) : DAY0 + (D[0] + at2 * st) * 864e5), y = t.getUTCFullYear(), w = names2 && names2[t.getUTCMonth()];
        if (!(y >= 1e3 && y <= 9999)) {
          out.push("");
          continue;
        }
        y = a.y.length === 2 ? ("0" + y % 100).slice(-2) : String(y);
        w = up ? w.toUpperCase() : low ? w.toLowerCase() : w;
        var d = two(t.getUTCDate(), names2), m1 = names2 ? "" : two(t.getUTCMonth() + 1);
        out.push(a.s === "ymd" ? y + a.g[0] + m1 + a.g[1] + d : a.s === "dmy" ? (us ? m1 + a.g[0] + d : d + a.g[0] + m1) + a.g[1] + y : a.s === "dwy" ? d + a.g[0] + w + a.g[1] + y : w + a.g[0] + d + a.g[1] + y);
      }
      return out;
    }
    function tdOf(text, p) {
      var x = tdate(text);
      if (x) return x;
      var f = tnum(text);
      return f && !f.pre && !f.suf && !f.pct && f.v >= (p === "t" || p === "s" ? 0 : 1) && f.v < 2958466 ? { v: f.v, day: true, time: f.v % 1 !== 0 } : null;
    }
    function tbody(q) {
      var n2 = (q.rows || []).length;
      return [q.head ? 1 : 0, q.total && n2 > 1 ? n2 - 1 : n2];
    }
    function tunticked(t) {
      return /^\s*(false|no|n|0|-|\u2610|non|faux|falso)?\s*$/i.test(String(t == null ? "" : t));
    }
    function ttick(t) {
      return /^\s*(true|yes|y|x|1|\u2713|\u2714|\u2611|oui|s[ií]|vrai|verdadero)\s*$/i.test(String(t == null ? "" : t));
    }
    function said1(c) {
      return /\S/.test(c.t || "");
    }
    function tsum0() {
      return { v: 0, any: false, all: true, like: null, d: 0, grp: false };
    }
    function tadd(S, c, x) {
      if (!S.all || !said1(c)) return;
      if (x === void 0) x = tfig(c);
      if (!x) {
        S.all = false;
        return;
      }
      S.v += x.v;
      S.any = true;
      if (!S.like) S.like = { x: x, nf: c.nf || null };
      S.d = Math.max(S.d, c.nf && c.nf.d != null ? c.nf.d : tdec(x, isPer(S.like.x, S.like.nf)));
      if (x.grp) S.grp = true;
    }
    function tfact0() {
      return { S: tsum0(), lo: Infinity, hi: -Infinity, big: 0, n: 0, tot: 0, dt: false };
    }
    function tfact(F, c) {
      if (c.t === "" || !said1(c)) return;
      var x = tfig(c);
      tadd(F.S, c, x);
      if (c.nf && c.nf.k === "date") F.dt = true;
      if (!x || c.r === "h") return;
      if (x.v < F.lo) F.lo = x.v;
      if (x.v > F.hi) F.hi = x.v;
      F.big = Math.max(F.big, Math.abs(x.v));
      F.n++;
      F.tot += x.v;
    }
    function tsumOf(S) {
      return S.all && S.any && !(S.like.nf && S.like.nf.k === "date") ? { v: S.v, d: S.d, grp: S.grp, like: S.like } : null;
    }
    function tword(cell, o, sum, tick) {
      var s = { t: cell.t || "" };
      if (said1(cell) && cell.nf && cell.nf.k === "date") {
        var dx = tdOf(cell.t, cell.nf.p);
        if (dx) {
          s.t = tdfmt(dx.v, cell.nf.p);
          s.date = dx.v;
        }
      } else if (said1(cell)) {
        var x1 = cell.nf ? tfig(cell) : null;
        if (x1) {
          if (cell.nf.h && x1.pct && cell.nf.k !== "pct") x1.v = hundred(x1.v), x1.pct = false;
          s.t = tfmt(x1, cell.nf, o);
          s.fig = x1.v;
          if (cell.nf.k === "acc") s.lr = tacc(x1, cell.nf, o);
          if (x1.v < 0 && /r/.test(cell.nf.ng || "") && /[1-9]/.test(s.t)) s.red = true;
        }
      } else if (sum) {
        var nf = cell.nf || sum.like.nf, lx = sum.like.x, of = isPer(lx, sum.like.nf) || lx.pct, v = !nf || !nf.h || of === (nf.k === "pct") ? sum.v : of ? hundred(sum.v) : sum.v / 100;
        s.t = tfmt({ v: v, d: sum.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: sum.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : /^(short|sci|acc)$/.test(nf.k) ? void 0 : v !== sum.v ? sum.d : tdec({ d: sum.d, pct: isPer(lx, sum.like.nf) }, nf.k === "pct") }) : null, o);
        s.fig = v;
        s.total = true;
        if (sum.sa) s.avg = true;
        if (sum.dv) s.div = true;
        if (nf && nf.k === "acc") s.lr = tacc(v, nf, o);
        if (v < 0 && nf && /r/.test(nf.ng || "") && /[1-9]/.test(s.t)) s.red = true;
      }
      if (cell.calc) s.fm = true;
      if (cell.err) s.err = cell.err;
      if (cell.why) s.why = cell.why;
      if (cell.web) s.web = cell.web;
      if (cell.ff && cell.fm) s.ff = true;
      if (tick && !cell.sub && (ttick(cell.t) || tunticked(cell.t))) {
        s.tick = ttick(cell.t) ? 1 : 0;
        s.t = s.tick ? "\u2611" : "\u2610";
        delete s.fig;
        delete s.red;
      }
      if (cell.sub) s.sub = cell.gkey != null ? "key" : 1;
      return s;
    }
    function thow(avg, head, t) {
      var W = ask.page.howmade(), x = avg || !W ? null : tnum(t);
      return !W || !avg && !x ? "" : W.of(avg, head, x && { per: x.pct, money: !!(x.pre || x.suf) });
    }
    function footOf(text, c, a, z) {
      var F = ask.page.formula(), m = /^=(SUM|AVERAGE|SUBTOTAL)\((?:(\d+),)?([A-Z]+\d+:[A-Z]+\d+)\)$/.exec(String(text == null ? "" : text).replace(/[\s$]/g, "").toUpperCase());
      if (!m || m[3] !== F.addr(a, c) + ":" + F.addr(z, c)) return "";
      return m[1] === "SUBTOTAL" ? +m[2] % 100 === 9 ? "sum" : +m[2] % 100 === 1 ? "avg" : "" : m[2] ? "" : m[1] === "SUM" ? "sum" : "avg";
    }
    function footAs(text, k) {
      return /^\s*=\s*SUBTOTAL/i.test(text) ? text.replace(/(\()\s*\d+/, "$1" + (k === "avg" ? 1 : 9)) : text.replace(/SUM|AVERAGE/i, k === "avg" ? "AVERAGE" : "SUM");
    }
    return {
      MON: MON,
      DAY0: DAY0,
      figWords: figWords,
      hundred: hundred,
      isPer: isPer,
      tdec: tdec,
      tper: tper,
      tperIn: tperIn,
      signed: signed,
      respell: respell,
      isPerCol: isPerCol,
      moneySigns: moneySigns,
      tnum: tnum,
      figTyped: figTyped,
      figField: figField,
      tfig: tfig,
      tkey: tkey,
      roundUp: roundUp,
      apartBy3: apartBy3,
      curSign: curSign,
      tfmt: tfmt,
      nfShown: nfShown,
      monthOf: monthOf,
      dayNo: dayNo,
      tdate: tdate,
      tdays: tdays,
      tunticked: tunticked,
      tdfmt: tdfmt,
      tdOf: tdOf,
      tbody: tbody,
      ttick: ttick,
      said1: said1,
      tsum0: tsum0,
      tadd: tadd,
      tfact0: tfact0,
      tfact: tfact,
      tsumOf: tsumOf,
      tword: tword,
      footOf: footOf,
      footAs: footAs,
      thow: thow,
      FORMULA: FORMULA
    };
  }

  // packages/ground-sheet/src/cells-table-rules.ts
  function cellsTableRules(ask) {
    var from = null, got = false, given = Object.assign({}, ask);
    function ready() {
      if (got) return;
      var H = from();
      given.LIMITS = H.LIMITS;
      given.CELLS = H.CELLS;
      given.RUNS_ON = H.RUNS_ON;
      given.isObj = H.isObj;
      given.num = H.num;
      given.whole = H.whole;
      given.words = H.words;
      given.colour = H.colour;
      given.fmt = H.fmt;
      given.runs = H.runs;
      given.orderOf = H.orderOf;
      given.tres = H.tres;
      got = !!given.RUNS_ON;
    }
    var figures = figuresDates(given), cleaners = cellsCleaners(given);
    var MON = figures.MON, DAY0 = figures.DAY0, hundred = figures.hundred, isPer = figures.isPer, tdec = figures.tdec, tperIn = figures.tperIn, signed = figures.signed, respell = figures.respell, tnum = figures.tnum, tfig = figures.tfig, tkey = figures.tkey, tfmt = figures.tfmt, tdate = figures.tdate, tbody = figures.tbody, said1 = figures.said1, tsum0 = figures.tsum0, tadd = figures.tadd, tsumOf = figures.tsumOf, tword = figures.tword, thow = figures.thow, FORMULA = figures.FORMULA;
    var CVS = cleaners.CVS, FLS = cleaners.FLS, HOUR = cleaners.HOUR, MO = cleaners.MO, tidy = cleaners.tidy, dayAlone = cleaners.dayAlone, monthKey = cleaners.monthKey;
    var TMIN = 0.15;
    var TPAD = [0.05, 0.08, 0.05, 0.08];
    var TPARTS = ["head", "band", "total", "fcol", "lcol", "bcol"];
    var CELL_F = ["font", "pt", "fw", "b", "i", "u", "s", "c", "hl", "case", "al", "an", "lh", "fill", "fill2", "dir", "list", "wrap", "ind"], SIDES = ["t", "r", "b", "l"];
    function slant(t) {
      return Math.round((String(t || "").length * 0.52 + 1.25) * 7.0711) / 10;
    }
    function thid(q) {
      var R = Array.isArray(q.rows) ? q.rows : [], n2 = R.length, m = n2 ? R[0].length : 0, out = { r: {}, c: {}, nr: 0, nc: 0 }, i, j;
      if (!n2 || !Array.isArray(q.hr) && !Array.isArray(q.hc)) return out;
      var span = {}, tall = false;
      for (i = 0; i < n2; i++) for (j = 0; j < m; j++) {
        var c = R[i][j] || {};
        if ((c.rs || 1) > 1) tall = true;
        for (var k = 1; k < (c.cs || 1); k++) {
          span[j + k] = 1;
          span[j + k - 1] = 1;
        }
      }
      var B = tbody(q);
      if (!tall) (q.hr || []).forEach(function(r) {
        if (r >= B[0] && r < B[1] && !out.r[r]) {
          out.r[r] = 1;
          out.nr++;
        }
      });
      (q.hc || []).forEach(function(c2) {
        if (c2 >= 0 && c2 < m && !span[c2] && !out.c[c2] && out.nc < m - 1) {
          out.c[c2] = 1;
          out.nc++;
        }
      });
      return out;
    }
    function tcover(q) {
      var rows = Array.isArray(q.rows) ? q.rows : [], m = rows.map(function(r) {
        return r.map(function() {
          return null;
        });
      });
      rows.forEach(function(r, ri) {
        r.forEach(function(c, ci) {
          if (m[ri][ci]) return;
          for (var i = ri; i < Math.min(rows.length, ri + (c.rs || 1)); i++) for (var j = ci; j < Math.min(r.length, ci + (c.cs || 1)); j++) if (!m[i][j]) m[i][j] = [ri, ci];
        });
      });
      return m;
    }
    function tmend(o, L) {
      var R0 = given.isObj(o) && Array.isArray(o.rows) ? o.rows : [], per = function(c2) {
        return given.isObj(c2) && (given.isObj(c2.nf) && c2.nf.k === "pct" || String(c2.t || "").indexOf("%") >= 0 || String(c2.fm || "").indexOf("%") >= 0);
      };
      if (!R0.some(function(r) {
        return Array.isArray(r) && r.some(per);
      })) return o;
      var q = tidy(o, L), R = q.rows, B = tbody(q), m = R[0].length, n2 = R.length, cov = tcover(q), reads = FORMULA().columns(q), i, j;
      var own = function(i2, j2) {
        return cov[i2][j2][0] === i2 && cov[i2][j2][1] === j2;
      }, foot = function(i2) {
        return !!q.total && n2 > 1 && i2 === n2 - 1;
      };
      var was = given.tres(q).rows.map(function(r) {
        return r.map(function(c2) {
          var t = String(c2.t || ""), x2 = tnum(t);
          return { t: t, x: x2, v: !x2 ? null : x2.pct ? hundred(x2.v) : x2.v };
        });
      });
      for (j = 0; j < m; j++) {
        var ticks = (q.dv || []).some(function(r) {
          return r.c === j && r.k === "tick";
        }), bare = [], had = {};
        var worded = (q.fl || []).some(function(f) {
          return f.c === j && f.k === "v";
        }) || (q.cv || []).some(function(r) {
          return r.c === j && r.k === "dup";
        }) || !!q.gb && q.gb.c === j;
        for (i = 0; i < n2; i++) had[was[i][j].t.trim()] = 1;
        for (i = 0; i < n2; i++) {
          var c = R[i][j], x = was[i][j].x, k = c.nf && c.nf.k;
          if (!own(i, j) || !k || k === "date" || typeof c.fm === "string" && !c.ff) continue;
          if (k !== "pct") {
            if (x && x.pct) c.nf.h = 1;
            continue;
          }
          if (x && x.pct || ticks && i >= B[0] && i < B[1]) continue;
          if (!x) {
            if (!foot(i)) bare.push(c);
            continue;
          }
          var to = signed(c.t, x);
          if (worded && had[to.trim()]) to = to.replace("%", " %");
          respell(c, to);
          if (c.nf.d == null && tnum(to).d !== x.d) c.nf.d = x.d;
          bare.push(c);
          bare.any = 1;
        }
        if (bare.any && (reads[j] || q.ln)) bare.forEach(function(c2) {
          c2.nf.h = 1;
        });
      }
      var T = given.tres(q).rows, cells = function(c2) {
        var out = [];
        for (var i2 = B[0]; i2 < B[1]; i2++) {
          var a = cov[i2][c2], y2 = T[a[0]][a[1]], x2 = tnum(y2.t);
          out.push({ own: own(i2, c2), h: y2.r === "h", was: was[a[0]][a[1]], v: x2 ? x2.v : null, t: String(y2.t || "").trim(), per: !!y2.nf && y2.nf.k === "pct" || !!x2 && x2.pct });
        }
        return out;
      };
      var lets = function(r, v, k2) {
        var o2 = r.op || r.k;
        return v !== null && (o2 === "gt" ? v > r.a / k2 : o2 === "lt" ? v < r.a / k2 : v >= r.a / k2 && v <= r.b / k2);
      };
      var limit = function(r, l) {
        var same = function(k3) {
          return l.every(function(y2) {
            return lets(r, y2.was.v, 1) === lets(r, y2.v, k3);
          });
        }, k2 = !l.some(function(y2) {
          return y2.per;
        }) || !same(100) && same(1) ? 1 : 100, ok = same(k2);
        if (ok || r.op) {
          r.a /= k2;
          if (r.b != null) r.b /= k2;
        }
        return ok;
      };
      var said = function(list, l) {
        var out = [];
        list.forEach(function(v) {
          var held = l.filter(function(y2) {
            return y2.was.t.trim() === v;
          }), x2 = held.length ? null : tnum(v);
          (held.length ? held.map(function(y2) {
            return y2.t;
          }) : [x2 && !x2.pct && l.length && l.every(function(y2) {
            return y2.per;
          }) ? signed(v, x2) : v]).forEach(function(t) {
            if (out.indexOf(t) < 0) out.push(t);
          });
        });
        return out;
      };
      (q.cv || []).forEach(function(r) {
        if (r.k === "hi" && r.op !== "has") limit(r, cells(r.c).filter(function(y2) {
          return y2.own && !y2.h;
        }));
      });
      if (q.fl) q.fl = q.fl.map(function(f) {
        var l = cells(f.c);
        if (f.k === "v") {
          f.v = said(f.v, l);
          return f;
        }
        var figs = function(at2) {
          return l.map(at2).filter(function(v) {
            return v !== null;
          });
        }, old2 = function(y2) {
          return y2.was.v;
        }, now = function(y2) {
          return y2.v;
        }, t0 = f.k === "top" ? flTop(f, figs(old2)) : 0, t1 = f.k === "top" ? flTop(f, figs(now)) : 0;
        var let0 = function(y2) {
          return f.k === "top" ? y2.was.v !== null && y2.was.v >= t0 : lets(f, y2.was.v, 1);
        };
        return (f.k === "top" ? l.every(function(y2) {
          return let0(y2) === (y2.v !== null && y2.v >= t1);
        }) : limit(f, l)) ? f : { c: f.c, k: "v", v: said(l.filter(let0).map(function(y2) {
          return y2.was.t.trim();
        }), l) };
      });
      (q.dv || []).forEach(function(r) {
        if (r.k === "list") r.v = said(r.v, cells(r.c));
      });
      if (q.gb && q.gb.shut) q.gb.shut = said(q.gb.shut, cells(q.gb.c));
      if (q.total && n2 > 1) for (var S = tshow(q).rows, z = 0; z < m; z++) {
        var tc = R[n2 - 1][z], S0 = tsum0(), S1 = tsum0(), d0 = 0;
        if (!own(n2 - 1, z) || said1(T[n2 - 1][z])) continue;
        for (i = B[0]; i < B[1]; i++) if (own(i, z) && S[i]) {
          var y = T[i][z], w = was[i][z];
          tadd(S1, y);
          if (w.x) d0 = Math.max(d0, y.nf && y.nf.d != null ? y.nf.d : w.x.d), tadd(S0, { t: w.t, nf: y.nf && Object.assign({}, y.nf, { h: void 0 }) }, Object.assign({}, w.x, { v: w.v }));
        }
        if (!(S1 = tsumOf(S1))) continue;
        var nf = tc.nf || S0.like.nf, p = nf && nf.k !== "date" ? nf.k === "pct" : S0.like.x.pct, old = tfmt({ v: p ? S0.v / 100 : S0.v, d: d0, pre: S0.like.x.pre, suf: S0.like.x.suf, pct: p, grp: S0.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : nf.k === "short" ? void 0 : d0 }) : null);
        if (tc.nf && tword(tc, null, S1).t !== old) tc.nf.h = 1;
        if (tword(tc, null, S1).t !== old) {
          delete tc.nf;
          tc.t = old;
        }
      }
      return q;
    }
    function tsay(q, o) {
      q = given.tres(q);
      var R = Array.isArray(q.rows) ? q.rows : [], n2 = R.length, m = n2 ? R[0].length : 0, cov = tcover(q), B = tbody(q), sums = [], out = [], TK = {}, i, j;
      (Array.isArray(q.dv) ? q.dv : []).forEach(function(r) {
        if (r && r.k === "tick") TK[r.c] = 1;
      });
      var own = function(r, c2) {
        return cov[r][c2][0] === r && cov[r][c2][1] === c2;
      };
      if (q.total && n2 > 1) for (j = 0; j < m; j++) {
        var S = tsum0(), cnt = 0, x0, T1;
        for (i = B[0]; i < B[1] && S.all; i++) {
          var c = R[i][j];
          if (own(i, j) && !(c.sub && (!c.subShut || c.gkey != null))) {
            x0 = c.sa ? Object.assign(tfig(c), { v: c.sa[0], d: c.sa[2] }) : void 0;
            tadd(S, c, x0);
            cnt += c.sa ? c.sa[1] : said1(c) ? 1 : 0;
          }
        }
        T1 = tsumOf(S);
        if (T1 && cnt && given.averagedIn(q, j)) ttavg(T1, cnt);
        sums.push(T1);
      }
      for (i = 0; i < n2; i++) {
        out.push([]);
        for (j = 0; j < m; j++) out[i].push(tword(R[i][j], o, own(i, j) && i === n2 - 1 ? sums[j] : null, TK[j] && i >= B[0] && i < B[1] && own(i, j)));
      }
      out.forEach(function(l, i2) {
        var foot = q.total && n2 > 1 && i2 === n2 - 1;
        if (foot || l.some(function(s) {
          return s.sub === 1;
        })) l.forEach(function(s, j2) {
          var c2 = R[i2][j2], k = s.sub === 1 ? c2.sa ? "avg" : /\S/.test(s.t) ? "sum" : "" : !foot || !own(i2, j2) ? "" : s.total ? s.avg ? "avg" : "sum" : c2.fh || "";
          k = k && (Array.isArray(q.ad) ? k === "avg" ? k : q.ad.indexOf(j2) >= 0 ? "sum" : "" : thow(k === "avg", q.head && R[0][j2] ? R[0][j2].t : "", s.t));
          if (k) s.how = k;
        });
      });
      return out;
    }
    function sparkCols(q, r) {
      var R = q.rows, B = tbody(q);
      return sparkAt(r.c, R[0].length, r.f, function(j) {
        var any = false;
        for (var i = B[0]; i < B[1]; i++) {
          var t = String(R[i][j].t || "").trim();
          if (!t) continue;
          if (!tfig(R[i][j])) return false;
          any = true;
        }
        return any;
      });
    }
    function sparkAt(c, m, f, fig) {
      if (typeof f === "number" && f >= 0 && f < m && f !== c) return f < c ? [f, c - 1] : [c + 1, f];
      var a = c;
      while (a > 0 && fig(a - 1)) a--;
      if (a < c) return [a, c - 1];
      var b = c;
      while (b < m - 1 && fig(b + 1)) b++;
      return b > c ? [c + 1, b] : [c, c];
    }
    function cvFig(c) {
      return c.r !== "h" ? tfig(c) : null;
    }
    function cvKey(c) {
      return c.r !== "h" ? flat(String(c.t || "")).trim().toLowerCase() : "";
    }
    function cvThr(r, fs) {
      fs.sort(function(x, y) {
        return r.low ? x - y : y - x;
      });
      return fs.length ? fs[Math.min(Math.max(1, r.n || 3), fs.length) - 1] : null;
    }
    var GOALS = { g: "ok", a: "near", r: "behind" };
    function cvLit(r, F, c, pts) {
      if (r.k === "hi") {
        if (c.r === "h") return void 0;
        var t3 = String(c.t || ""), k3 = tkey(c), f3 = t3.trim() ? tnum(k3) || tdate(k3) : null;
        return r.op === "has" ? flat(t3).toLowerCase().indexOf(String(r.w || "").toLowerCase()) >= 0 && !!r.w : !!f3 && (r.op === "gt" ? f3.v > r.a : r.op === "lt" ? f3.v < r.a : f3.v >= r.a && f3.v <= r.b);
      }
      if (r.k === "dup") {
        var k5 = cvKey(c);
        return k5 && F.many(k5) > 1 ? true : void 0;
      }
      if (r.k === "spark") {
        if (pts.length < (r.s === "bar" ? 1 : 2)) return void 0;
        var plo = Math.min.apply(null, pts), phi = Math.max.apply(null, pts);
        if (r.s === "bar") {
          plo = Math.min(0, plo);
          phi = Math.max(0, phi);
        }
        return { s: r.s === "bar" ? "bar" : "line", v: pts.map(function(z) {
          return phi > plo ? (z - plo) / (phi - plo) : 0.5;
        }), z: phi > plo ? (0 - plo) / (phi - plo) : 0 };
      }
      var x = r.k === "top" || r.k === "icons" || r.k === "goal" ? cvFig(c) : null;
      if (!x) return void 0;
      if (r.k === "goal") {
        var g0 = pts ? pts.length ? pts[0] : null : r.a, w0 = g0 == null ? null : given.page.goal().rate(x.v, g0, !!r.low, r.g);
        return w0 ? { s: GOALS[w0.tone], lv: { g: "up", a: "flat", r: "down" }[w0.tone], say: w0.word } : void 0;
      }
      if (r.k === "top") return F.thr !== null ? r.low ? x.v <= F.thr : x.v >= F.thr : void 0;
      var w3 = F.hi > F.lo ? (x.v - F.lo) / (F.hi - F.lo) : 0.5, lv = w3 >= 2 / 3 - 1e-9 ? "up" : w3 <= 1 / 3 + 1e-9 ? "down" : "flat";
      return { s: r.s === "dots" ? "dot" : lv, lv: lv };
    }
    function tcv(q) {
      q = given.tres(q);
      var R = q.rows, m = R[0].length, cov = tcover(q), B = tbody(q), out = {};
      var own = function(i, j) {
        return cov[i][j][0] === i && cov[i][j][1] === j;
      };
      (Array.isArray(q.cv) ? q.cv : []).forEach(function(r) {
        if (!given.isObj(r) || CVS.indexOf(r.k) < 0 || !(r.c >= 0 && r.c < m) || out[r.c]) return;
        var F = out[r.c] = { r: r, k: r.k, vals: [], lo: Infinity, hi: -Infinity, big: 0, on: [] }, fs = [], cnt = {}, i, j;
        for (i = B[0]; i < B[1]; i++) {
          var x = own(i, r.c) ? cvFig(R[i][r.c]) : null;
          F.vals[i] = x;
          if (x) {
            F.lo = Math.min(F.lo, x.v);
            F.hi = Math.max(F.hi, x.v);
            F.big = Math.max(F.big, Math.abs(x.v));
            fs.push(x.v);
          }
        }
        if (r.k === "scale" || r.k === "bars") return;
        if (r.k === "top") F.thr = cvThr(r, fs);
        if (r.k === "dup") {
          for (i = B[0]; i < B[1]; i++) {
            var k4 = own(i, r.c) ? cvKey(R[i][r.c]) : "";
            if (k4) cnt["~" + k4] = (cnt["~" + k4] || 0) + 1;
          }
          F.many = function(k) {
            return cnt["~" + k] || 0;
          };
        }
        var rng = r.k === "spark" ? sparkCols(q, r) : r.k === "goal" && r.f != null && r.f < m ? [r.f, r.f] : null;
        for (i = B[0]; i < B[1]; i++) {
          var pts = null;
          if (rng) {
            pts = [];
            for (j = rng[0]; j <= rng[1]; j++) {
              if (j === r.c || !own(i, j)) continue;
              var x5 = tfig(R[i][j]);
              if (x5) pts.push(x5.v);
            }
          }
          if (r.gl) pts = r.gl[i] == null ? [] : [r.gl[i]];
          if (rng && r.k === "spark" || own(i, r.c)) F.on[i] = cvLit(r, F, R[i][r.c], pts);
        }
      });
      return out;
    }
    function flAsks(nf) {
      return {
        name: function(t) {
          return String(t).trim();
        },
        val: function(t) {
          var x = tnum(String(nf ? tkey({ t: String(t), nf: nf }) : t).trim());
          return x ? x.v : null;
        },
        day: function(t) {
          var x = tdate(t), k;
          if (!x || x.time && !x.day) return null;
          if (x.day) return x.v;
          k = monthKey(t);
          return /q/i.test(t) ? k.slice(0, 5) + "Q" + Math.ceil(+k.slice(5) / 3) : k;
        }
      };
    }
    function flRule(f, at2, rows) {
      var P9 = given.page, A = flAsks(null), hi = null;
      rows.forEach(function(r) {
        var d = P9.filters().daysOf(A.day(at2(r)));
        if (d && (hi === null || d[0] > hi)) hi = d[0];
      });
      A.top = hi === null ? "" : new Date(DAY0 + Math.floor(hi + 1e-9) * 864e5).toISOString().slice(0, 10);
      A.now = P9.kpiHost() && P9.kpiHost().today ? P9.kpiHost().today() : "";
      A.at = at2;
      var ok = P9.filters().sieve(f.r, A), l = f.r.most || f.r.over ? rows : rows.filter(function(r) {
        return ok(at2(r));
      }), k = f.r.most || f.r.over || f.r.top ? P9.filters().rank(f.r, l, A) : null, on2 = {};
      l.forEach(function(r) {
        if (!k || k.ok(r)) on2[r] = 1;
      });
      return on2;
    }
    function flTop(f, figs) {
      figs.sort(function(a, b) {
        return b - a;
      });
      return figs.length ? figs[Math.min(Math.max(1, f.n | 0), figs.length) - 1] : Infinity;
    }
    function flTest(f, top) {
      if (f.k === "v") {
        var v = {}, any = Array.isArray(f.v), mo = false;
        (any ? f.v : []).forEach(function(t) {
          v["~" + t] = 1;
          mo = mo || MO.test(t);
        });
        return function(t) {
          return any && (v["~" + t] === 1 || mo && v["~" + monthKey(t)] === 1 || HOUR.test(t) && v["~" + dayAlone(t)] === 1);
        };
      }
      if (f.k === "mo") return function(t) {
        var m = monthKey(t);
        return !!m && (f.a === void 0 || m >= f.a) && (f.b === void 0 || m <= f.b);
      };
      return function(t) {
        var x = tnum(t);
        return !!x && (f.k === "gt" ? x.v > f.a : f.k === "lt" ? x.v < f.a : f.k === "bt" ? (f.a === void 0 || x.v >= f.a) && (f.b === void 0 || x.v <= f.b) : x.v >= top);
      };
    }
    function tshow(q, fl) {
      q = given.tres(q);
      var R = Array.isArray(q.rows) ? q.rows : [], n2 = R.length, m = n2 ? R[0].length : 0, B = tbody(q), F = fl !== void 0 ? fl : q.fl, i, j;
      var show = R.map(function() {
        return true;
      }), out = { rows: show, n: Math.max(0, B[1] - B[0]), of: Math.max(0, B[1] - B[0]), on: 0, cols: {} };
      var HID = thid(q);
      if (HID.nr) {
        out.hid = HID.nr;
        for (i in HID.r) show[+i] = false;
        out.n -= HID.nr;
      }
      if (!q.fr || !q.head || !Array.isArray(F) || !F.length) return out;
      for (i = 0; i < n2; i++) for (j = 0; j < m; j++) if ((R[i][j].rs || 1) > 1) {
        out.merged = true;
        return out;
      }
      var cov = tcover(q), key = function(r, c) {
        var a = cov[r][c], q1 = R[a[0]][a[1]];
        return String(cond ? tkey(q1) : q1.t || "").trim();
      }, cond = false;
      F.forEach(function(f) {
        cond = f && f.k !== "v" && f.k !== "mo";
        if (!given.isObj(f) || FLS.indexOf(f.k) < 0 || !(f.c >= 0 && f.c < m) || out.cols[f.c] !== void 0) return;
        out.cols[f.c] = f.k;
        out.on++;
        if (f.k === "dye") {
          var s9 = given.page.cells().sheet(q), on8 = {};
          given.page.cells().dyed(s9, f.c, f.v).forEach(function(r) {
            on8[r] = 1;
          });
          for (i = B[0]; i < B[1]; i++) if (!on8[i]) show[i] = false;
          return;
        }
        if (f.k === "r") {
          if (!given.page.filters() || !f.r) return;
          var rs = [];
          for (i = B[0]; i < B[1]; i++) if (show[i]) rs.push(i);
          var on9 = flRule(f, function(r) {
            return key(r, f.c);
          }, rs);
          rs.forEach(function(r) {
            show[r] = !!on9[r];
          });
          return;
        }
        var figs = [];
        if (f.k === "top") for (i = B[0]; i < B[1]; i++) {
          var x0 = tnum(key(i, f.c));
          if (x0) figs.push(x0.v);
        }
        var ok = flTest(f, f.k === "top" ? flTop(f, figs) : Infinity);
        for (i = B[0]; i < B[1]; i++) if (show[i] && !ok(key(i, f.c))) show[i] = false;
      });
      out.n = 0;
      for (i = B[0]; i < B[1]; i++) if (show[i]) out.n++;
      return out;
    }
    function tview(q, fl, o) {
      q = given.tres(q);
      o = o || {};
      var S = tshow(q, fl), of = [], v = {}, i, sub = [], G = tgroups(q, S, o.shut);
      var subAt = {};
      G.forEach(function(g) {
        subAt[g.a] = g;
      });
      for (i = 0; i < S.rows.length; i++) {
        if (subAt[i]) {
          of.push(-1);
          sub.push(subAt[i]);
        }
        if (S.rows[i] && !(G.shutRow && G.shutRow[i])) {
          of.push(i);
          sub.push(null);
        }
      }
      Object.keys(q).forEach(function(k) {
        v[k] = q[k];
      });
      var H = thid(q).c, oc = [], m = q.rows[0] ? q.rows[0].length : 0;
      for (i = 0; i < m; i++) if (!H[i]) oc.push(i);
      var cellAt = function(r, k) {
        var g = sub[k];
        return g ? g.cells[oc[r]] : q.rows[of[k]][oc[r]];
      };
      v.rows = of.map(function(r, k) {
        return oc.map(function(c, x) {
          return cellAt(x, k);
        });
      });
      if (Array.isArray(q.rh)) v.rh = of.map(function(r) {
        return r >= 0 ? q.rh[r] || 0 : 0;
      });
      if (oc.length < m) {
        if (Array.isArray(q.cw)) v.cw = oc.map(function(c) {
          return q.cw[c] || 0;
        });
        var at2 = function(c) {
          return oc.indexOf(c);
        };
        ["cv", "dv", "kd"].forEach(function(k) {
          if (Array.isArray(q[k])) {
            v[k] = q[k].filter(function(r) {
              return at2(r.c) >= 0;
            }).map(function(r) {
              var x = Object.assign({}, r, { c: at2(r.c) });
              if (r.f != null) {
                if (at2(r.f) >= 0) x.f = at2(r.f);
                else {
                  delete x.f;
                  if (r.k === "goal") x.gl = of.map(function(i2) {
                    var y = i2 >= 0 ? tfig(q.rows[i2][r.f]) : null;
                    return y ? y.v : null;
                  });
                }
              }
              return x;
            });
            if (!v[k].length) delete v[k];
          }
        });
      }
      var AV = given.averagesOf(q);
      v.av = oc.map(function(c, x) {
        return AV.indexOf(c) >= 0 ? x : -1;
      }).filter(function(x) {
        return x >= 0;
      });
      if (Array.isArray(q.ad)) v.ad = oc.map(function(c, x) {
        return q.ad.indexOf(c) >= 0 ? x : -1;
      }).filter(function(x) {
        return x >= 0;
      });
      delete v.hr;
      delete v.hc;
      delete v.gb;
      v.of = of;
      v.oc = oc;
      v.sub = sub;
      v.shown = S;
      return v;
    }
    function tgadd(s0, c) {
      var f = tfig(c);
      s0 = s0 || { v: 0, d: 0, like: { nf: c.nf }, x: f };
      s0.v += f.v;
      s0.d = Math.max(s0.d, tdec(f, s0.x.pct));
      s0.n = (s0.n || 0) + 1;
      if (f.grp) s0.grp = true;
      return s0;
    }
    function tavg(o, n2, pct) {
      o.sa = [o.v, n2, o.d];
      o.v /= n2;
      for (var i = 0; i < 2; i++) {
        var k = Math.pow(10, o.d + (pct ? 2 : 0));
        if (Math.abs(o.v * k - Math.round(o.v * k)) <= 1e-9) break;
        o.d++;
      }
      return o;
    }
    function ttavg(t, n2) {
      return tavg(t, n2, isPer(t.like.x, t.like.nf) || t.like.x.pct);
    }
    function tgavg(s0) {
      return tavg(s0, s0.n, s0.x.pct);
    }
    function tgcell(g, key, S2) {
      var y = { t: "", sub: 1, f: { fw: 600 } };
      if (g.shut) y.subShut = 1;
      if (key) {
        y.t = g.key || "\u2014";
        y.gkey = g.key;
        y.gn = g.n;
      } else if (S2) {
        var lx = S2.x;
        y.t = tfmt({ v: Math.round(S2.v * 1e9) / 1e9, d: S2.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: S2.grp }, null);
        y.r = "v";
        if (S2.like.nf) y.nf = S2.like.nf;
        if (S2.sa) y.sa = S2.sa;
        if (S2.dv) y.dv = 1;
      }
      return y;
    }
    function tgroups(q, S, shut) {
      var out = [];
      out.shutRow = {};
      if (!given.isObj(q.gb)) return out;
      q = given.tres(q);
      S = S || tshow(q);
      var R = q.rows || [], m = R[0] ? R[0].length : 0, c = q.gb.c, B = tbody(q), i, j, SH = Array.isArray(shut) ? shut : q.gb.shut || [];
      if (!(c >= 0 && c < m) || S.merged) return out;
      for (i = 0; i < R.length; i++) for (j = 0; j < m; j++) if ((R[i][j].rs || 1) > 1) return out;
      var key = function(r) {
        return String(R[r][c].t || "").trim();
      }, said = function(x2) {
        return /\S/.test(x2.t || "");
      };
      for (i = B[0]; i < B[1]; ) {
        var k0 = key(i), e = i;
        while (e < B[1] && key(e) === k0) e++;
        out.push({ a: i, b: e, key: k0 });
        i = e;
      }
      var adds = [];
      for (j = 0; j < m; j++) {
        var any = false, all = true;
        for (i = B[0]; i < B[1]; i++) {
          var x = R[i][j];
          if (!said(x)) continue;
          if (!tfig(x) || x.nf && x.nf.k === "date") {
            all = false;
            break;
          }
          any = true;
        }
        adds.push(j !== c && any && all);
      }
      out.forEach(function(g) {
        g.shut = SH.indexOf(g.key) >= 0;
        g.n = 0;
        var sums = adds.map(function() {
          return null;
        });
        for (i = g.a; i < g.b; i++) {
          if (g.shut) out.shutRow[i] = 1;
          if (!S.rows[i]) continue;
          g.n++;
          for (j = 0; j < m; j++) if (adds[j] && said(R[i][j])) sums[j] = tgadd(sums[j], R[i][j]);
        }
        g.cells = R[g.a].map(function(cell, j2) {
          return tgcell(g, j2 === c, sums[j2] && given.averagedIn(q, j2) ? tgavg(sums[j2]) : sums[j2]);
        });
      });
      return out;
    }
    function tvals(q, c, fl) {
      q = given.tres(q);
      var F = fl !== void 0 ? fl : q.fl, rest = (Array.isArray(F) ? F : []).filter(function(f) {
        return given.isObj(f) && f.c !== c;
      });
      var S = tshow(q, rest), B = tbody(q), R = q.rows || [], cov = tcover(q), SAY = tsay(q), seen = {}, out = [];
      if (!(c >= 0 && R[0] && c < R[0].length)) return out;
      for (var i = B[0]; i < B[1]; i++) {
        if (!S.rows[i]) continue;
        var a = cov[i][c], t = String(R[a[0]][a[1]].t || "").trim();
        if (seen["~" + t]) {
          seen["~" + t].n++;
          continue;
        }
        seen["~" + t] = { t: t, say: String(SAY[a[0]][a[1]].t || "").trim(), n: 1, k: tkey(R[a[0]][a[1]]) };
        out.push(seen["~" + t]);
      }
      return given.orderOf({ keys: out.map(function(x) {
        return x.k;
      }) }).map(function(k) {
        return out[k];
      });
    }
    function tlow(t) {
      return String(t == null ? "" : t).toLowerCase();
    }
    function tmatch(w, o) {
      w = flat(String(w == null ? "" : w));
      if (!w) return null;
      o = given.isObj(o) ? o : {};
      var low = o.caps ? w : tlow(w), rx = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "(?: |\\s*\\n\\s*)"), o.caps ? "g" : "gi"), letter = o.whole ? /[\p{L}\p{N}_]/u : null;
      var alone = function(t, at2, len) {
        return !letter || !letter.test(t.charAt(at2 - 1)) && !letter.test(t.charAt(at2 + len));
      };
      if (o.cell) return { cell: true, hit: function(t) {
        t = flat(String(t == null ? "" : t));
        return (o.caps ? t : tlow(t)) === low;
      }, put: function(t, by) {
        return this.hit(t) ? by : String(t || "");
      } };
      return {
        hit: function(t) {
          t = flat(String(t == null ? "" : t));
          if (!o.caps) t = tlow(t);
          for (var at2 = t.indexOf(low); at2 >= 0; at2 = t.indexOf(low, at2 + 1)) if (alone(t, at2, low.length)) return true;
          return false;
        },
        put: function(t, by) {
          return String(t || "").replace(rx, function(m0, at2, all) {
            return alone(all, at2, m0.length) ? by : m0;
          });
        }
      };
    }
    function tfind(q, w, o) {
      var R = q.rows || [], M = tmatch(w, o), out = [], cov;
      if (!M) return out;
      cov = tcover(q);
      R.forEach(function(row, i) {
        row.forEach(function(c, j) {
          if (cov[i][j][0] !== i || cov[i][j][1] !== j) return;
          if (M.hit(typeof c.fm === "string" ? c.fm : c.t)) out.push([i, j]);
        });
      });
      return out;
    }
    function trepl(q, w, by, at2, o) {
      var M = tmatch(w, o), n2 = 0;
      if (!M) return 0;
      (at2 ? [at2] : tfind(q, w, o)).forEach(function(a) {
        var c = q.rows[a[0]] && q.rows[a[0]][a[1]];
        if (c && treplOne(c, M, by)) {
          n2++;
          if (typeof c.fm !== "string") tperIn(c, c.nf);
        }
      });
      return n2;
    }
    function treplOne(c, M, by, most) {
      by = given.words(String(by == null ? "" : by), most || given.LIMITS.cell).replace(/\n/g, " ");
      if (typeof c.fm === "string") {
        var f = M.put(c.fm, by).slice(0, given.LIMITS.fm);
        if (f === c.fm) return false;
        if (/^=./.test(f)) {
          c.fm = f;
          delete c.ff;
        } else {
          delete c.fm;
          delete c.ff;
          c.t = f.slice(0, most || given.LIMITS.cell);
        }
        return true;
      }
      if (M.cell && Array.isArray(c.runs) && c.runs.length) {
        if (!M.hit(c.t)) return false;
        c.runs = by ? [Object.assign({}, c.runs[0], { t: by })] : [];
        if (!by) delete c.runs;
        var had = c.t;
        c.t = by;
        return by !== had;
      }
      if (Array.isArray(c.runs) && c.runs.length) {
        var was = c.t;
        c.runs.forEach(function(r) {
          r.t = M.put(r.t, by);
        });
        c.runs = c.runs.filter(function(r) {
          return r.t;
        });
        c.t = c.runs.map(function(r) {
          return r.t;
        }).join("").slice(0, most || given.LIMITS.cell);
        if (!c.runs.length) delete c.runs;
        return c.t !== was;
      }
      var t = M.put(c.t, by).slice(0, most || given.LIMITS.cell);
      if (t === c.t) return false;
      c.t = t;
      return true;
    }
    function tkeep(q, was) {
      var R = q.rows || [], n2 = R.length, m = n2 ? R[0].length : 0, n0 = was.length, m0 = n0 ? was[0].length : 0, i, j;
      if (!n0 || typeof Map !== "function" || !(q.hr || q.hc || q.gb || q.dv || q.kd)) return false;
      var now = /* @__PURE__ */ new Map();
      for (i = 0; i < n2; i++) for (j = 0; j < m; j++) now.set(R[i][j], [i, j]);
      var most = function(list2) {
        var cnt = {}, best = -1, bn = 0;
        list2.forEach(function(v) {
          cnt[v] = (cnt[v] || 0) + 1;
          if (cnt[v] > bn) {
            bn = cnt[v];
            best = v;
          }
        });
        return best;
      };
      var rm = [], cm = [];
      for (i = 0; i < n0; i++) {
        var h = [];
        for (j = 0; j < m0; j++) {
          var p = now.get(was[i][j]);
          if (p) h.push(p[0]);
        }
        rm.push(h.length ? most(h) : n2 === n0 ? i : -1);
      }
      for (j = 0; j < m0; j++) {
        var h2 = [];
        for (i = 0; i < n0; i++) {
          var p2 = now.get(was[i][j]);
          if (p2) h2.push(p2[1]);
        }
        cm.push(h2.length ? most(h2) : m === m0 ? j : -1);
      }
      var before = JSON.stringify([q.hr, q.hc, q.gb, q.dv, q.kd]), list = function(a, map) {
        var out = [];
        a.forEach(function(v) {
          var x = map[v];
          if (x >= 0 && out.indexOf(x) < 0) out.push(x);
        });
        return out.sort(function(a1, b1) {
          return a1 - b1;
        });
      };
      if (Array.isArray(q.hr)) {
        q.hr = list(q.hr, rm);
        if (!q.hr.length) delete q.hr;
      }
      if (Array.isArray(q.hc)) {
        q.hc = list(q.hc, cm);
        if (!q.hc.length) delete q.hc;
      }
      if (given.isObj(q.gb)) {
        var g = cm[q.gb.c];
        if (g >= 0) q.gb.c = g;
        else delete q.gb;
      }
      ["dv", "kd"].forEach(function(k) {
        if (!Array.isArray(q[k])) return;
        q[k] = q[k].map(function(r) {
          var c = cm[r.c];
          return c >= 0 ? Object.assign({}, r, { c: c }) : null;
        }).filter(Boolean);
        if (!q[k].length) delete q[k];
      });
      return JSON.stringify([q.hr, q.hc, q.gb, q.dv, q.kd]) !== before;
    }
    given.NFS = cleaners.NFS;
    given.DAY0 = DAY0;
    given.tdate = tdate;
    given.tbody = tbody;
    given.tmend = tmend;
    given.TPARTS = TPARTS;
    given.CELL_F = CELL_F;
    given.SIDES = SIDES;
    function on(f) {
      return function() {
        ready();
        return f.apply(null, arguments);
      };
    }
    return {
      reads: function(fn) {
        from = fn;
        got = false;
      },
      TMIN: TMIN,
      TPAD: TPAD,
      HAIR: ask.HAIR,
      FIRM: ask.FIRM,
      RULE: ask.RULE,
      TSTYLES: ask.TSTYLES,
      TSTYLE: ask.TSTYLE,
      TPARTS: TPARTS,
      CELL_F: CELL_F,
      SIDES: SIDES,
      NFS: cleaners.NFS,
      CVS: cleaners.CVS,
      signOf: ask.signOf,
      NF_P: cleaners.NF_P,
      NF_NG: cleaners.NF_NG,
      NF_FR: cleaners.NF_FR,
      CV_OP: cleaners.CV_OP,
      FLS: cleaners.FLS,
      MON: figures.MON,
      DAY0: figures.DAY0,
      figWords: figures.figWords,
      nfOf: on(cleaners.nfOf),
      cvOf: on(cleaners.cvOf),
      edgeOf: on(cleaners.edgeOf),
      cellOf: on(cleaners.cellOf),
      table: on(cleaners.table),
      tmend: on(tmend),
      hundred: figures.hundred,
      isPer: figures.isPer,
      tper: on(figures.tper),
      tperIn: on(figures.tperIn),
      isPerCol: on(figures.isPerCol),
      tkeys: on(cleaners.tkeys),
      dvOf: on(cleaners.dvOf),
      flOf: on(cleaners.flOf),
      flAsks: on(flAsks),
      thid: on(thid),
      tcover: on(tcover),
      moneySigns: on(figures.moneySigns),
      tnum: on(figures.tnum),
      figTyped: on(figures.figTyped),
      figField: figures.figField,
      tfig: on(figures.tfig),
      tkey: on(figures.tkey),
      slant: slant,
      roundUp: on(figures.roundUp),
      apartBy3: on(figures.apartBy3),
      curSign: on(figures.curSign),
      tfmt: on(figures.tfmt),
      nfShown: on(figures.nfShown),
      monthOf: on(figures.monthOf),
      dayNo: on(figures.dayNo),
      tdate: on(figures.tdate),
      tdays: on(figures.tdays),
      tunticked: on(figures.tunticked),
      tdfmt: on(figures.tdfmt),
      tdOf: on(figures.tdOf),
      tbody: on(figures.tbody),
      ttick: on(figures.ttick),
      tsay: on(tsay),
      tfact0: figures.tfact0,
      tfact: on(figures.tfact),
      tsumOf: figures.tsumOf,
      tword: on(figures.tword),
      sparkCols: on(sparkCols),
      sparkAt: sparkAt,
      cvFig: on(cvFig),
      cvKey: cvKey,
      cvThr: cvThr,
      cvLit: on(cvLit),
      tcv: on(tcv),
      flTop: flTop,
      flTest: on(flTest),
      monthKey: on(cleaners.monthKey),
      dayAlone: cleaners.dayAlone,
      tgadd: on(tgadd),
      tgavg: on(tgavg),
      ttavg: on(ttavg),
      averagesOf: on(function(q) {
        return given.averagesOf(given.tres(q));
      }),
      addedOf: on(function(q) {
        return given.addedOf(given.tres(q));
      }),
      footOf: figures.footOf,
      footAs: figures.footAs,
      thow: on(figures.thow),
      tgcell: on(tgcell),
      tmatch: on(tmatch),
      treplOne: on(treplOne),
      tshow: on(tshow),
      tview: on(tview),
      tgroups: on(tgroups),
      tvals: on(tvals),
      tfind: on(tfind),
      trepl: on(trepl),
      tkeep: on(tkeep)
    };
  }

  // packages/ground-sheet/src/cells.ts
  function cellsSheet(ask) {
    var app = {};
    var seen = 0, BAND = 256, hit = null, ANY = Infinity, ANYS = { rows: ANY, cols: ANY, cell: 32767 }, SRC = /* @__PURE__ */ new WeakMap();
    var SAY = ask.SAY, TIDIES = ask.TIDIES;
    var C = ask.canvas, F = ask.formula, TR = ask.rules;
    function see(k) {
      seen += k;
    }
    function whole(v, lo, hi) {
      v = Math.floor(+v);
      return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo;
    }
    function flat2(t) {
      return t.indexOf("\n") < 0 ? t : t.replace(/\s*\n\s*/g, " ");
    }
    function words(t) {
      t = String(t == null ? "" : t);
      return (t.indexOf("\r") < 0 ? t : t.replace(/\r\n?/g, "\n")).slice(0, C().LIMITS.long);
    }
    function isFm(v) {
      return typeof v !== "string" && typeof v.fm === "string";
    }
    var KINDS = ["fm", "f", "nf", "bd", "runs", "r", "wide"], NK = KINDS.length;
    function kinds(v) {
      return typeof v === "string" ? 0 : (typeof v.fm === "string" ? 1 : 0) | (v.f !== void 0 ? 2 : 0) | (v.nf !== void 0 ? 4 : 0) | (v.bd !== void 0 ? 8 : 0) | (v.runs ? 16 : 0) | (v.r ? 32 : 0) | (typeof v.fm === "string" && F().fills(v) ? 64 : 0);
    }
    function tally(ct, hs, slot, b, by) {
      for (var i = 0; i < NK; i++) if (b & 1 << i) {
        ct[i][slot] += by;
        hs[i] += by;
      }
    }
    function counts(m) {
      return KINDS.map(function() {
        return noughts(m);
      });
    }
    function kept(q) {
      return kinds(q) ? q : q.t;
    }
    function wears(v) {
      return typeof v !== "string" && kinds(v) & 46 ? v : void 0;
    }
    function dress(q, w) {
      if (w.f !== void 0) q.f = w.f;
      if (w.nf !== void 0) q.nf = w.nf;
      if (w.bd !== void 0) q.bd = w.bd;
      if (w.r) q.r = w.r;
      return q;
    }
    var DRESS = ["f", "nf", "bd"], BARE = {}, MOST = 256;
    function wornBy(s, slot) {
      return s.wr && s.wr[slot] || BARE;
    }
    function eff(v, W) {
      var o = {};
      DRESS.forEach(function(k) {
        var x = typeof v !== "string" && v[k] !== void 0 ? v[k] : W[k];
        if (x) o[k] = x;
      });
      return o;
    }
    function same(a, b) {
      return a === b || !!a && !!b && JSON.stringify(a) === JSON.stringify(b);
    }
    function clad(v, w, W) {
      var y = typeof v === "string" ? { t: v } : Object.assign({}, v);
      DRESS.forEach(function(k) {
        if (same(w[k], W[k])) delete y[k];
        else y[k] = w[k] === void 0 ? 0 : w[k];
      });
      return kept(y);
    }
    function typed2(t, w, s, of) {
      t = t == null ? "" : String(t);
      var fm = t.trim(), q;
      if (!/^=./.test(fm)) return plain(t, w);
      fm = F().home(fm, s ? s.own : void 0);
      if (s && s.ko) fm = toKept(s, fm);
      q = { t: "", fm: fm.slice(0, C().LIMITS.fm).replace(/\n/g, " ") };
      if (w) dress(q, w);
      if (s && s.tr.length) q.g = s.tr.length;
      if (of ? of.fa : F().before(q.fm)) q.fa = 1;
      return q;
    }
    function entry(s, r, c, t) {
      var nf = r < s.n && c < s.m ? eff(val(s, r, c), wornBy(s, s.co[c])).nf : null;
      return nf ? TR().tper(t, nf) : t;
    }
    function plain(t, w) {
      return w ? dress({ t: words(t) }, w) : words(t);
    }
    function shifted(text2, dr, dc, w, s, of) {
      if (s && s.ko && dc && /^\s*=./.test(text2)) {
        text2 = F().shift(String(text2).trim(), 0, dc);
        dc = 0;
      }
      var q = typed2(text2, w, s, of);
      if (isFm(q) && (dr || dc)) q.sh = [dr, dc];
      return q;
    }
    function cellOf(c) {
      if (typeof c === "string") return words(c);
      if (!c || typeof c !== "object") return "";
      if (!(c.fm || c.f || c.nf || c.bd || c.runs || c.r)) return words(c.t);
      return kept(TR().cellOf(Object.assign({}, c, { t: c.t == null ? "" : String(c.t), cs: 1, rs: 1 }), ANYS));
    }
    function inches(v) {
      v = +v;
      return isFinite(v) && v > 0 ? Math.min(60, v) : 0;
    }
    function sizes(a, n2) {
      var out = [];
      for (var i = 0; i < n2; i++) out.push(Array.isArray(a) ? inches(a[i]) : 0);
      return out;
    }
    function heights(a, n2) {
      var out = {};
      if (a && typeof a === "object") Object.keys(a).forEach(function(k) {
        var v = inches(a[k]);
        if (v && +k >= 0 && +k < n2 && Math.floor(+k) === +k) out[+k] = v;
      });
      return out;
    }
    function blanks(n2) {
      var a = new Array(n2);
      for (var i = 0; i < n2; i++) a[i] = "";
      return a;
    }
    function places(n2) {
      var out = [];
      for (var i = 0; i < n2; i++) out.push(i);
      return out;
    }
    function noughts(n2) {
      var out = [];
      for (var i = 0; i < n2; i++) out.push(0);
      return out;
    }
    function isSheet(o) {
      return !!o && typeof o === "object" && Array.isArray(o.bands) && Array.isArray(o.at) && Array.isArray(o.co);
    }
    function make(o) {
      var at2 = [], k = 0;
      for (var i = 0; i < o.bands.length; i++) {
        at2.push(k);
        k += o.bands[i].n;
      }
      o.at = at2;
      o.n = k;
      return o;
    }
    function next(s, change) {
      var o = make(Object.assign({}, s, change)), d = DICE.get(s);
      if (d !== void 0) DICE.set(o, d);
      return o;
    }
    function sheet(o, most) {
      if (isSheet(o)) return o;
      var s = readIn(o), T, M;
      if (!(o && o.pc === 1 || !(s.tv || holds(s, "nf")))) {
        T = table(s);
        delete T.pc;
        M = TR().tmend(T, ANYS);
        if (M !== T) s = readIn(M);
      }
      if (o && o.read) s.rd = 1;
      if (o && o.low) s.low = Math.max(1, Math.floor(+o.low) || 1);
      if (o && o.lead) s.lead = 1;
      if (o && o.tg) s.tg = String(o.tg);
      if (o && o.said) s.said = o.said;
      if (o && o.all) s.all = 1;
      if (Array.isArray(most)) s.most = most;
      if (o && o.own) s.own = String(o.own);
      return pressed0(s);
    }
    function pressed0(s) {
      return s.tv && s.tv.fl ? marked(s) : s;
    }
    function readIn(o) {
      o = o && typeof o === "object" ? o : {};
      var R = Array.isArray(o.rows) ? o.rows : [], n2 = Math.max(1, R.length), m = 1, bands = [], i, j, k, from = null;
      if (Array.isArray(o.at) && o.at.length === R.length && R.length) {
        n2 = Math.max(whole(o.n, 1, ANY), whole(o.at[R.length - 1], 0, ANY) + 1);
        from = new Int32Array(n2).fill(-1);
        for (i = 0; i < R.length; i++) {
          k = whole(o.at[i], 0, n2 - 1);
          if (from[k] < 0) from[k] = i;
        }
      }
      for (i = 0; i < R.length; i++) if (Array.isArray(R[i])) m = Math.max(m, R[i].length);
      if (o.m !== void 0) m = Math.max(m, whole(o.m, 1, ANY));
      var ct = counts(m), spans = [], plain1 = o.plain === 1 && n2 > 0 ? app.plainly(R, from, n2, m, bands) : false;
      for (i = 0; i < n2 && !plain1; i += BAND) {
        var len = Math.min(BAND, n2 - i), c = [], h = null;
        for (j = 0; j < m; j++) {
          var arr = null;
          for (k = 0; k < len; k++) {
            var row = from ? from[i + k] < 0 ? null : R[from[i + k]] : R[i + k], q = Array.isArray(row) && j < row.length ? row[j] : "", v = cellOf(q);
            if (q && (q.cs > 1 || q.rs > 1)) spans.push([i + k, j, q.rs, q.cs]);
            if (v === "") continue;
            if (!arr) arr = blanks(len);
            arr[k] = v;
            if (typeof v !== "string") {
              h = h || [];
              tally(ct, h[j] || (h[j] = noughts(NK)), j, kinds(v), 1);
            }
          }
          if (arr) c[j] = arr;
        }
        bands.push(h ? { n: len, c: c, h: h } : { n: len, c: c });
        see(len * m);
      }
      var poke = function(r, j2, fn) {
        r = Math.floor(+r);
        j2 = Math.floor(+j2);
        if (!(r >= 0 && r < n2 && j2 >= 0 && j2 < m)) return;
        var b = bands[Math.floor(r / BAND)], a = b.c[j2] || (b.c[j2] = blanks(b.n)), at2 = r - Math.floor(r / BAND) * BAND, was = a[at2], to2 = kept(fn(typeof was === "string" ? { t: was } : Object.assign({}, was))), hs;
        see(1);
        a[at2] = to2;
        if (kinds(was) === kinds(to2)) return;
        if (!b.h) b.h = [];
        hs = b.h[j2] || (b.h[j2] = noughts(NK));
        tally(ct, hs, j2, kinds(was), -1);
        tally(ct, hs, j2, kinds(to2), 1);
      };
      (Array.isArray(o.fm) ? o.fm : []).forEach(function(q2) {
        if (!Array.isArray(q2) || typeof q2[2] !== "string" || !/^=./.test(q2[2].trim())) return;
        poke(q2[0], q2[1], function(x) {
          var y = typed2(q2[2], x, null, x);
          y.t = x.t;
          if (q2[3] === 1) y.ff = 1;
          return y;
        });
      });
      (Array.isArray(o.fa) ? o.fa : []).forEach(function(q2) {
        if (Array.isArray(q2)) poke(q2[0], q2[1], function(x) {
          if (typeof x.fm === "string" && !x.ff) x.fa = 1;
          return x;
        });
      });
      (Array.isArray(o.ov) ? o.ov : []).forEach(function(q2) {
        if (!Array.isArray(q2)) return;
        var r0 = whole(q2[0], 0, n2 - 1), c0 = whole(q2[1], 0, m - 1), h2 = Math.min(whole(q2[2], 1, ANY), n2 - r0), w = Math.min(whole(q2[3], 1, ANY), m - c0), ol = [], r, c2, b, a, v2, k2;
        b = bands[Math.floor(r0 / BAND)];
        a = b.c[c0];
        v2 = a && a[r0 % BAND];
        if (!v2 || typeof v2.fm !== "string" || v2.ff) return;
        for (r = 0; r < h2; r++) {
          k2 = Math.floor((r0 + r) / BAND);
          ol.push([]);
          for (c2 = 0; c2 < w; c2++) {
            b = bands[k2];
            a = b.c[c0 + c2];
            var x = a ? a[r0 + r - k2 * BAND] : "";
            ol[r].push(typeof x === "string" ? x : x.t);
            if ((r || c2) && x !== "") a[r0 + r - k2 * BAND] = typeof x === "string" ? "" : typeof x.fm === "string" ? x : kept(Object.assign({}, x, { t: "" }));
          }
        }
        see(h2 * w);
        v2.ol = ol;
      });
      var wr = null;
      (Array.isArray(o.wr) ? o.wr : []).forEach(function(q2) {
        var c2 = Array.isArray(q2) ? Math.floor(+q2[0]) : -1, w = c2 >= 0 && c2 < m ? eff(TR().cellOf(Object.assign({}, q2[1], { t: "" }), ANYS), BARE) : BARE;
        if (Object.keys(w).length) (wr = wr || {})[c2] = w;
      });
      ["f", "nf", "bd", "runs", "r"].forEach(function(k2) {
        (Array.isArray(o[k2]) ? o[k2] : []).forEach(function(q2) {
          if (Array.isArray(q2) && q2[2] === 0 && wr && wr[q2[1]] && wr[q2[1]][k2]) {
            poke(q2[0], q2[1], function(x) {
              x[k2] = 0;
              return x;
            });
            return;
          }
          if (!Array.isArray(q2) || !q2[2]) return;
          poke(q2[0], q2[1], function(x) {
            var y = { t: x.t };
            y[k2] = q2[2];
            y = TR().cellOf(y)[k2];
            if (y !== void 0 && !(k2 === "runs" && isFm(x))) x[k2] = y;
            return x;
          });
        });
      });
      var mg = laid(spans.concat(Array.isArray(o.mg) ? o.mg.filter(Array.isArray) : []), n2, m);
      mg.forEach(function(q2) {
        for (var c2 = q2[1]; c2 < q2[1] + q2[3]; c2++) for (var k2 = Math.floor(q2[0] / BAND); k2 < bands.length && k2 * BAND < q2[0] + q2[2]; k2++) {
          var b = bands[k2], a = b.c[c2], x = Math.max(0, q2[0] - k2 * BAND), y = Math.min(b.n, q2[0] + q2[2] - k2 * BAND);
          if (!a) continue;
          see(y - x);
          for (; x < y; x++) if (a[x] !== "" && (c2 !== q2[1] || k2 * BAND + x !== q2[0])) {
            if (kinds(a[x])) tally(ct, b.h[c2], c2, kinds(a[x]), -1);
            a[x] = "";
          }
        }
      });
      if (plain1 && !mg.length) SRC.set(bands, plain1);
      var tb = o.tb && typeof o.tb === "object" ? Object.assign({}, o.tb, { hr: o.hr }) : o, tv = null, hr = null;
      if (TKEYS.some(function(k2) {
        return tb[k2] !== void 0;
      })) {
        tv = TR().tkeys(Object.assign({}, tb, { cw: null, rh: null }), {}, n2, m, ANYS);
        if (tv.hr) {
          hr = { l: tv.hr, g: 0 };
          delete tv.hr;
        }
        if (!Object.keys(tv).length) tv = null;
      }
      var to = make({ m: m, bands: bands, co: places(m), free: m, cw: sizes(o.cw, m), rh: heights(o.rh, n2), ct: ct, mg: mg.length ? { l: mg, g: 0 } : null, hr: hr, tv: tv, wr: wr, tr: [] });
      if (o.tb && o.tb.og && typeof app.tieRead === "function") to = app.tieRead(to, o.tb.og);
      return to;
    }
    function laid(list, n2, m) {
      if (!list.length) return [];
      var down = new Float64Array(m).fill(-1), out = [];
      list = list.map(function(q) {
        var x = TR().cellOf({ t: "", rs: q[2], cs: q[3] }, ANYS);
        return [q[0], q[1], x.rs || 1, x.cs || 1];
      }).filter(function(q) {
        return q[0] >= 0 && q[0] < n2 && q[1] >= 0 && q[1] < m && q[0] % 1 === 0 && q[1] % 1 === 0;
      }).sort(inOrder);
      list.forEach(function(q) {
        var rs = Math.min(q[2], n2 - q[0]), cs = Math.min(q[3], m - q[1]), c;
        if (rs < 2 && cs < 2) return;
        see(cs);
        for (c = q[1]; c < q[1] + cs; c++) if (down[c] >= q[0]) return;
        for (c = q[1]; c < q[1] + cs; c++) down[c] = q[0] + rs - 1;
        out.push([q[0], q[1], rs, cs]);
      });
      return out;
    }
    function inOrder(a, b) {
      return a[0] - b[0] || a[1] - b[1];
    }
    function more(s, r0, r1, word) {
      var out = { fm: [], f: [] }, a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), r = a, c, i;
      var add = function(k2, x2) {
        (out[k2] || (out[k2] = [])).push(x2);
      };
      while (r <= b) {
        var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1);
        if (band.h) for (c = 0; c < s.m; c++) {
          var slot = s.co[c], arr = band.h[slot] && band.h[slot].some(Boolean) ? band.c[slot] : null;
          if (!arr) continue;
          see(len);
          for (i = 0; i < len; i++) {
            var v = arr[o + i];
            if (typeof v === "string") continue;
            if (typeof v.fm === "string") {
              out.fm.push(v.ff ? [r + i, c, fmSeen(s, v), 1] : [r + i, c, fmSeen(s, v)]);
              if (v.fa) add("fa", [r + i, c]);
            }
            for (var j = 1; j < NK; j++) {
              var x = v[KINDS[j]];
              if (x !== void 0 && (x !== 0 || DRESS.indexOf(KINDS[j]) >= 0)) add(KINDS[j], [r + i, c, word && KINDS[j] === "runs" ? spelled(x, word(v.t)) : x]);
            }
          }
        }
        r += len;
      }
      lying(s, [a, b]).forEach(function(q) {
        if (q[0] >= a && q[0] <= b) add("ov", q);
      });
      merges(s).forEach(function(q) {
        if (q[0] >= a && q[0] <= b && q[2] * q[3] > 1) add("mg", q.slice(0, 4));
      });
      var tb = values(s);
      if (tb.hr) tb.hr.forEach(function(x2) {
        if (x2 >= a && x2 <= b) add("hr", x2);
      });
      if (a === 0 && Object.keys(tb).some(function(k2) {
        return k2 !== "hr";
      })) {
        out.tb = Object.assign({}, tb);
        delete out.tb.hr;
        if (word) out.tb = named(out.tb, word);
      }
      if (a === 0 && s.og) {
        out.tb = out.tb || {};
        out.tb.og = app.tieKeep(s);
      }
      if (a === 0) {
        for (c = 0; c < s.m; c++) if (wornBy(s, s.co[c]) !== BARE) add("wr", [c, wornBy(s, s.co[c])]);
      }
      if (a === 0 && s.tg) out.tg = s.tg;
      if (a === 0 && (s.tv || holds(s, "nf"))) out.pc = 1;
      return out;
    }
    function spelled(runs2, to) {
      var src = "", own = [], out = [], p = 0, ws = /\s/;
      runs2.forEach(function(r, i) {
        var t = String(r.t || "");
        src += t;
        for (var k = 0; k < t.length; k++) own.push(i);
      });
      for (var j = 0; j < to.length; j++) {
        var gap = to.charAt(j) === " ", at2;
        if (!gap) while (p < src.length && ws.test(src.charAt(p))) p++;
        at2 = own[Math.min(p, own.length - 1)];
        p++;
        if (gap) while (p < src.length && ws.test(src.charAt(p))) p++;
        if (out.length && out[out.length - 1].i === at2) out[out.length - 1].r.t += to.charAt(j);
        else out.push({ i: at2, r: Object.assign({}, runs2[at2], { t: to.charAt(j) }) });
      }
      return out.map(function(x) {
        return x.r;
      });
    }
    function named(tb, word) {
      var say2 = function(l) {
        return l.map(word);
      };
      ["fl", "dv"].forEach(function(k) {
        if (tb[k]) tb[k] = tb[k].map(function(r) {
          return r.v ? Object.assign({}, r, { v: say2(r.v) }) : r;
        });
      });
      if (tb.gb && tb.gb.shut) tb.gb = Object.assign({}, tb.gb, { shut: say2(tb.gb.shut) });
      return tb;
    }
    function blankBands(n2) {
      var out = [];
      for (var i = 0; i < n2; i += BAND) out.push({ n: Math.min(BAND, n2 - i), c: [] });
      return out;
    }
    function blank(n2, m) {
      n2 = whole(n2, 1, ANY);
      m = whole(m, 1, ANY);
      see(Math.ceil(n2 / BAND) + m);
      return make({ m: m, bands: blankBands(n2), co: places(m), free: m, cw: noughts(m), rh: {}, ct: counts(m), mg: null, hr: null, tv: null, wr: null, tr: [] });
    }
    var lastS = null, lastK = 0;
    function bandOf(s, r) {
      var at2 = s.at, k = lastS === s ? lastK : 0;
      if (!(at2[k] <= r && r < at2[k] + s.bands[k].n)) {
        var lo = 0, hi = at2.length - 1;
        while (lo < hi) {
          var mid = lo + hi + 1 >> 1;
          if (at2[mid] <= r) lo = mid;
          else hi = mid - 1;
        }
        k = lo;
      }
      lastS = s;
      lastK = k;
      return k;
    }
    function val(s, r, c) {
      var k = bandOf(s, r), a = s.bands[k].c[s.co[c]];
      return a ? a[r - s.at[k]] : "";
    }
    var NOW = /* @__PURE__ */ new WeakMap();
    var SEATS = /* @__PURE__ */ new WeakMap();
    function runsTo(to) {
      var P = [], q = null;
      to.forEach(function(x, i) {
        var d = x < 0 ? null : x - i;
        if (q && q[2] === d) q[1] = i;
        else P.push(q = [i, i, d]);
      });
      return P;
    }
    function whereTo(a, b) {
      var at2 = /* @__PURE__ */ new Map();
      b.forEach(function(x, i) {
        at2.set(x, i);
      });
      return a.map(function(x) {
        return at2.has(x) ? at2.get(x) : -1;
      });
    }
    function seat(s) {
      var had = SEATS.get(s.co);
      if (had && had.ko === s.ko) return had;
      had = { ko: s.ko, shown: whereTo(s.ko, s.co), kept: whereTo(s.co, s.ko), of: /* @__PURE__ */ new WeakMap() };
      had.out = runsTo(had.shown);
      had.back = runsTo(had.kept);
      see(s.m);
      SEATS.set(s.co, had);
      return had;
    }
    function koOf(ko, co) {
      return ko && ko.some(function(x, i) {
        return x !== co[i];
      }) ? ko : null;
    }
    function sayOnce(s, text2, P, k) {
      var O = seat(s), q = O[k];
      if (!q || q.t !== text2 || q.n !== s.n) q = O[k] = { t: text2, n: s.n, to: F().viewed(text2, P, s.n, s.m) };
      return q.to;
    }
    function toKept(s, text2) {
      return s.ko ? sayOnce(s, text2, seat(s).back, "mine") : text2;
    }
    function fmSeen(s, v) {
      return s.ko ? sayOnce(s, fmOf(s, v), seat(s).out, "seen") : fmOf(s, v);
    }
    function stepped(text2, q) {
      var go = function(t) {
        return q.band ? F().slid(t, q.band, q.n, q.m) : F().carried(t, q.box, q.dr, q.dc, q.n, q.m);
      }, a, b;
      if (q.band || q.box) {
        if (!q.vs) return go(text2);
        a = F().viewed(text2, q.vs, q.n, q.m);
        b = go(a);
        return a === b ? text2 : F().viewed(b, q.vb, q.n, q.m);
      }
      if (q.put) return F().viewed(text2, q.kcols, q.n, q.m, function(c, lo, hi) {
        var i = q.put;
        return i.shown[c] === i.at - 1 && i.shown.slice(lo, hi + 1).indexOf(i.at) >= 0 ? places(i.n).map(function(j) {
          return i.k + j;
        }) : [];
      });
      if (!q.look && q.kcols && text2.indexOf("HSTACK(") >= 0) return F().moved(text2, q.rows, q.kcols, q.n, q.m).replace(/HSTACK\(((?:[^()"]+,)*#REF!(?:,[^()"]+)*)\)/g, function(m, l) {
        l = l.split(",").filter(function(x) {
          return x !== "#REF!";
        });
        return l.length > 1 ? "HSTACK(" + l.join(",") + ")" : l[0] || "#REF!";
      });
      return q.look ? q.kcols ? F().viewed(text2, q.kcols, q.n, q.m) : text2 : F().moved(text2, q.rows, q.kcols || q.cols, q.n, q.m);
    }
    var LASTS = /* @__PURE__ */ new WeakMap();
    function lastTr(s) {
      var k = LASTS.get(s.tr);
      if (k === void 0) {
        for (k = s.tr.length; k && s.tr[k - 1].look && !s.tr[k - 1].kcols; ) k--;
        LASTS.set(s.tr, k);
      }
      return k;
    }
    function fmOf(s, v) {
      var len = s.tr.length, g = v.g || 0, so = v.so || [], k = 0;
      if (!v.sh && g >= lastTr(s) && !v.so) return v.fm;
      var had = NOW.get(v), from = g, text2, i;
      if (had && had.len <= len && (had.len <= g || s.tr[had.len - 1] === had.last)) {
        if (had.len === len && len >= g) return had.fm;
        text2 = had.fm;
        from = Math.max(g, had.len);
        if (had.len >= g) k = so.length;
      }
      if (text2 === void 0) text2 = v.sh ? F().shift(v.fm, v.sh[0], v.sh[1]) : v.fm;
      for (i = from; ; i++) {
        while (k < so.length && so[k][0] <= i) {
          text2 = F().sorted(text2, so[k][1], so[k][2], so[k][3], so[k][4]);
          k++;
        }
        if (i >= len) break;
        text2 = stepped(text2, s.tr[i]);
      }
      NOW.set(v, { len: len, last: len ? s.tr[len - 1] : null, fm: text2 });
      see(1);
      return text2;
    }
    function moved(s) {
      return s.tr.length > 0;
    }
    function apartOn(s, i, t) {
      t = /^=HSTACK\((.+)\)$/.exec(t)[1].split(",").map(function(x) {
        x = "=" + x;
        for (var j = i; j < s.tr.length; j++) x = stepped(x, s.tr[j]).replace(/HSTACK\(|\)/g, "");
        return x.slice(1);
      });
      return t.some(function(x) {
        return x.indexOf("#REF!") >= 0;
      }) ? "#REF!" : "HSTACK(" + t.join(",") + ")";
    }
    function reread(s, text2, id, was, now, out) {
      if (!s.tr.length) return text2;
      return F().farAreas(text2, id, function(area2) {
        var t = "=" + area2, i, q, R = out && out.length ? /^\$?[A-Z]*\$?(\d+)(?::\$?[A-Z]*\$?(\d+))?$/i.exec(area2) : null;
        if (R && out.some(function(r) {
          return r + 1 >= +R[1] && r + 1 <= +(R[2] || R[1]);
        })) return false;
        for (i = 0; i < s.tr.length; i++) {
          q = s.tr[i];
          t = stepped(t, q);
          if (/\(/.test(t) && !/^=HSTACK\([^()]+\)$/.test(t)) t = "=#REF!";
          if (/^=H/.test(t)) return apartOn(s, i + 1, t);
        }
        see(s.tr.length);
        return t.slice(1);
      }, was, now);
    }
    function rows(s) {
      return s.n;
    }
    function cols(s) {
      return s.m;
    }
    var POWER = /^[-+]?\d*\.?(\d+)[eE]([-+]?\d{1,3})$/;
    function powered(t) {
      var m, v, d;
      if (typeof t !== "string" || t.length > 26 || !/\d[eE]/.test(t) || !(m = POWER.exec(t = t.trim()))) return t;
      v = Number(t);
      d = Math.max(0, (t.indexOf(".") < 0 ? 0 : m[1].length) - +m[2]);
      if (!isFinite(v) || Math.abs(v) >= 1e21 || d > 12) return t;
      t = v.toFixed(d);
      return /^-?\d{16}/.test(t) ? t.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : t;
    }
    var FIGS = {}, FIGC = /* @__PURE__ */ new WeakMap();
    function figuresOf(whose, fn) {
      if (fn) FIGS["~" + whose] = fn;
      else delete FIGS["~" + whose];
    }
    function waysSaid(whose) {
      return !!FIGS["~" + whose];
    }
    function wayCol(s, c) {
      s = TWIN.get(s) || s;
      if (s.way && s.way[s.co[c]]) return true;
      var fn = s.own ? FIGS["~" + s.own] : null, B, y;
      if (!fn) return false;
      B = FIGC.get(s);
      if (!B) FIGC.set(s, B = { y: {}, mid: {}, asks: [] });
      if (B.y[c] !== void 0) return B.y[c];
      if (B.mid[c] !== void 0) return B.mid[c];
      B.mid[c] = true;
      B.asks.push(null);
      try {
        B.mid[c] = y = !!fn(s, c);
      } finally {
        B.asks.pop();
        if (!B.asks.length) B.mid = {};
      }
      if (!B.asks.length) B.y[c] = y;
      return y;
    }
    function wayOf(s, r, c) {
      return r > 0 && wayCol(s, c);
    }
    function cell(s, r, c) {
      var w = s.mg ? under(s, r, c) : null;
      if (w && (w[0] !== r || w[1] !== c)) return { t: "" };
      var v = val(s, r, c), q = { t: typeof v === "string" ? v : v.t }, o = typeof v !== "string", d = o || s.wr ? eff(v, wornBy(s, s.co[c])) : BARE;
      if (o && v.runs) q.runs = v.runs;
      if (o && v.r) q.r = v.r;
      if (w && w[3] > 1) q.cs = w[3];
      if (w && w[2] > 1) q.rs = w[2];
      if (d.f) q.f = d.f;
      if (d.nf) q.nf = d.nf;
      if (o && typeof v.fm === "string") {
        q.fm = fmSeen(s, v);
        if (v.ff) q.ff = 1;
        if (v.fa) q.fa = 1;
        if (v.ol) q.ol = v.ol;
      }
      if (d.bd) q.bd = d.bd;
      if ((s.way || s.own) && r > 0 && q.fm === void 0 && !q.runs && typeof q.t === "string" && /\d[eE]/.test(q.t) && !(q.nf && q.nf.k === "text") && wayOf(s, r, c)) q.t = powered(q.t);
      return q;
    }
    function raw(s, r, c) {
      var v = val(s, r, c);
      return typeof v === "string" ? v : typeof v.fm === "string" ? F().spoken(fmSeen(s, v), s.own) : v.t;
    }
    function look(s, r, c) {
      var w = s.mg ? under(s, r, c) : null;
      return w && (w[0] !== r || w[1] !== c) ? null : eff(val(s, r, c), wornBy(s, s.co[c])).f || null;
    }
    function width(s, c) {
      return s.cw[c] || 0;
    }
    function height(s, r) {
      return s.rh[r] || r && s.ra || 0;
    }
    function heightsOf(s) {
      return Object.keys(s.rh).map(function(k) {
        return [+k, s.rh[k]];
      }).sort(function(a, b) {
        return a[0] - b[0];
      });
    }
    function holds(s, k, at2) {
      var c = at2 && at2.c != null ? at2.c : null, b = at2 && at2.r != null ? bandOf(s, at2.r) : -1, i = KINDS.indexOf(k), j;
      if (k === "mg") return merges(s).some(function(q) {
        return (c == null || c >= q[1] && c < q[1] + q[3]) && (b < 0 || q[0] < s.at[b] + s.bands[b].n && q[0] + q[2] > s.at[b]);
      });
      if (i < 0) return false;
      var h = b < 0 ? null : s.bands[b].h || [], one = function(slot) {
        return !!wornBy(s, slot)[k] || (h ? !!h[slot] && h[slot][i] > 0 : s.ct[i][slot] > 0);
      };
      if (c != null) return one(s.co[c]);
      for (j = 0; j < s.m; j++) if (one(s.co[j])) return true;
      return false;
    }
    function has(s, c) {
      return holds(s, "fm", { c: c });
    }
    function colId(s, c) {
      return s.co[c];
    }
    function rich(s) {
      var j;
      if (s.tv || s.hr || s.wr || s.og || merges(s).length || KINDS.some(function(k2) {
        return holds(s, k2);
      })) return true;
      for (j = 0; j < s.m; j++) if (s.cw[j] > 0) return true;
      for (var k in s.rh) if (Object.prototype.hasOwnProperty.call(s.rh, k)) return true;
      return false;
    }
    var WENT = /* @__PURE__ */ new WeakMap();
    function through(s, held, go) {
      var len = s.tr.length, had = WENT.get(held), from = held.g, l = held.l, i;
      if (had && had.len <= len && (had.len <= held.g || s.tr[had.len - 1] === had.last)) {
        if (had.len === len) return had;
        l = had.l;
        from = had.len;
      }
      for (i = from; i < len; i++) {
        l = go(l, s.tr[i]);
        see(l.length);
      }
      had = { len: len, last: len ? s.tr[len - 1] : null, l: l };
      WENT.set(held, had);
      return had;
    }
    function reach(P, a, b) {
      if (!P) return [a, b];
      if (P.still) return F().stays(P, a, b);
      var lo = Infinity, hi = -1;
      P.forEach(function(p) {
        var x = Math.max(a, p[0]), y = Math.min(b, p[1]);
        if (p[2] === null || x > y) return;
        lo = Math.min(lo, x + p[2]);
        hi = Math.max(hi, y + p[2]);
      });
      return hi < 0 ? null : [lo, hi];
    }
    function mergesGo(l, t) {
      var out = [];
      l.forEach(function(q) {
        if (t.cols && (q[4] || t.look && q[3] > 1)) {
          var K = (q[4] || places(q[3]).map(function(j) {
            return q[1] + j;
          })).map(function(c) {
            return went(t.cols, c);
          }).filter(function(c) {
            return c >= 0;
          }), y = reach(t.rows, q[0], q[0] + q[2] - 1);
          if (!y || !K.length) return;
          out.push(K.every(function(c, j) {
            return c === K[0] + j;
          }) ? [y[0], K[0], y[1] - y[0] + 1, K.length] : [y[0], K[0], y[1] - y[0] + 1, 1, K]);
          return;
        }
        var a = reach(t.rows, q[0], q[0] + q[2] - 1), b = reach(t.cols, q[1], q[1] + q[3] - 1);
        if (a && b && (a[1] > a[0] || b[1] > b[0])) out.push([a[0], b[0], a[1] - a[0] + 1, b[1] - b[0] + 1].concat(q[4] ? [q[4]] : []));
      });
      return out.sort(inOrder);
    }
    function hiddenGo(l, t) {
      return t.rows ? l.map(function(r) {
        return went(t.rows, r);
      }).filter(function(r) {
        return r >= 0;
      }).sort(function(a, b) {
        return a - b;
      }) : l;
    }
    function merges(s) {
      return s.mg ? through(s, s.mg, mergesGo).l : [];
    }
    function under(s, r, c) {
      var x = through(s, s.mg, mergesGo), L, lo, hi, mid;
      if (!x.by) {
        x.by = /* @__PURE__ */ new Map();
        x.l.forEach(function(q) {
          see(q[3]);
          for (var j = q[1]; j < q[1] + q[3]; j++) {
            L = x.by.get(j);
            if (L) L.push(q);
            else x.by.set(j, [q]);
          }
        });
      }
      L = x.by.get(c);
      if (!L) return null;
      lo = 0;
      hi = L.length - 1;
      while (lo < hi) {
        mid = lo + hi + 1 >> 1;
        if (L[mid][0] <= r) lo = mid;
        else hi = mid - 1;
      }
      return L[lo][0] <= r && r < L[lo][0] + L[lo][2] ? L[lo] : null;
    }
    var TKEYS = ["head", "band", "total", "fcol", "lcol", "bcol", "st", "fit", "cpad", "cv", "fr", "fl", "fzr", "fzc", "fd", "hr", "hc", "gb", "dv", "kd", "ln"];
    function placed(s) {
      var o = Object.assign({}, s.tv), at2 = {}, j;
      for (j = 0; j < s.m; j++) at2[s.co[j]] = j;
      var by = function(q) {
        if (at2[q.c] === void 0) return null;
        var x = Object.assign({}, q, { c: at2[q.c] });
        if (x.f !== void 0) {
          if (at2[x.f] === void 0) delete x.f;
          else x.f = at2[x.f];
        }
        return x;
      };
      ["cv", "fl", "dv", "kd"].forEach(function(k) {
        if (o[k]) o[k] = o[k].map(by);
      });
      if (o.gb) o.gb = by(o.gb);
      if (o.hc) o.hc = o.hc.map(function(c) {
        return at2[c];
      }).filter(function(c) {
        return c !== void 0;
      });
      if (s.hr) o.hr = through(s, s.hr, hiddenGo).l;
      return o;
    }
    var VALS = /* @__PURE__ */ new WeakMap();
    function values(s) {
      var key = s.tv || s.hr, had = key ? VALS.get(key) : null;
      if (!key) return {};
      if (!had || had.co !== s.co || had.tr !== s.tr || had.n !== s.n || had.hr !== s.hr) {
        had = { co: s.co, tr: s.tr, n: s.n, hr: s.hr, v: TR().tkeys(placed(s), {}, s.n, s.m, ANYS) };
        VALS.set(key, had);
      }
      return had.v;
    }
    var CALC = /* @__PURE__ */ new WeakMap();
    var FILLED = /* @__PURE__ */ new WeakMap(), WIDES = /* @__PURE__ */ new WeakMap(), ASSHOWN = /* @__PURE__ */ new WeakMap(), TWIN = /* @__PURE__ */ new WeakMap(), FILLS = null;
    function fillsOf(s) {
      var out = FILLED.get(s), P = [], W = s.ct[6], k, c, i, slot, h, a, l;
      if (out) return out;
      out = [];
      if (!W.some(Boolean)) {
        FILLED.set(s, out);
        return out;
      }
      for (c = 0; c < s.m; c++) {
        slot = s.co[c];
        if (!W[slot] || s.mk && s.mk[slot] || s.lk && s.mo && s.mo[slot]) continue;
        for (k = 0; k < s.bands.length; k++) {
          h = s.bands[k].h && s.bands[k].h[slot];
          see(1);
          if (!h || !h[6]) continue;
          a = s.bands[k].c[slot];
          l = WIDES.get(a);
          if (!l) {
            l = [];
            see(a.length);
            for (i = 0; i < a.length; i++) if (typeof a[i] !== "string" && F().fills(a[i])) l.push(i);
            WIDES.set(a, l);
          }
          if (l.length) P.push(a, s.at[k], c);
          for (i = 0; i < l.length; i++) out.push([s.at[k] + l[i], c]);
        }
      }
      if (FILLS && FILLS.P.length === P.length && FILLS.P.every(function(x, j) {
        return x === P[j];
      })) out = FILLS.l;
      else FILLS = { P: P, l: out };
      FILLED.set(s, out);
      return out;
    }
    function lies(s, r, c) {
      return fillsOf(s).length ? calc(s).over(r, c) : null;
    }
    function spill(s, r, c) {
      var q = lying(s, [r, r], [c, c]).filter(function(y) {
        return r >= y[0] && r < y[0] + y[2] && c >= y[1] && c < y[1] + y[3];
      })[0];
      return q ? { r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 } : null;
    }
    function lying(s, near, cols2) {
      return fillsOf(s).length ? calc(s).lying(near, cols2) : [];
    }
    function shown(s) {
      if (TWIN.has(s) || typeof app.reading !== "function" || !fillsOf(s).length) return s;
      var K = calc(s), mark = K.mark(), had = ASSHOWN.get(s), at2 = {}, P, to;
      if (had && had.said === mark) return had.to;
      s.co.forEach(function(slot, c) {
        at2[slot] = c;
      });
      P = app.reading(places(s.free), function(c, slot) {
        var was = c.was[slot], j = at2[slot], z = c.from + c.many, L = j === void 0 ? [] : K.lying([c.from, z - 1], [j, j]).filter(function(q) {
          return q[1] <= j && q[1] + q[3] > j && q[0] < z && q[0] + q[2] > c.from;
        }), out;
        if (!L.length) return was;
        out = was ? was.slice() : blanks(c.many);
        see(c.many);
        L.forEach(function(q) {
          for (var r = Math.max(q[0], c.from), y, v; r < Math.min(q[0] + q[2], z); r++) {
            if (r === q[0] && j === q[1]) continue;
            y = K.over(r, j);
            v = out[r - c.from];
            if (y) out[r - c.from] = typeof v === "string" ? y.t : Object.assign({}, v, { t: y.t });
          }
        });
        return out;
      });
      to = next(s, { bands: app.bandsOf0(s, P, s.free) });
      TWIN.set(to, s);
      ASSHOWN.set(s, { mark: mark, to: to });
      return to;
    }
    function takenIn(s, r0, r1, c0, c1, at2) {
      var best = null, j, c, k, a, r, z, v;
      for (j = c0; j <= c1; j++) for (c = at2 ? at2[j] : j, k = bandOf(s, r0); k < s.bands.length && s.at[k] <= (best ? best[0] : r1); k++) {
        a = s.bands[k].c[s.co[c]];
        if (!a) continue;
        z = Math.min(r1, s.at[k] + s.bands[k].n - 1);
        for (r = Math.max(r0, s.at[k]); r <= z; r++) {
          v = a[r - s.at[k]];
          if (v === "" || r === r0 && j === c0 || typeof v !== "string" && v.t === "" && typeof v.fm !== "string") continue;
          if (!best || r < best[0]) best = [r, j, typeof v === "string" ? v : v.fm && !v.ff ? raw(s, r, c) : v.t];
          break;
        }
        see(z - r0 + 1);
      }
      return best;
    }
    function source(s) {
      var O = s.ko ? seat(s) : null, shown1 = O && O.shown;
      var inKept = function(l, one) {
        if (!O) return l;
        var x = O.of.get(l);
        if (!x) O.of.set(l, x = [].concat.apply([], l.map(one)));
        return x;
      };
      return { fills: function() {
        return inKept(fillsOf(s), function(p) {
          return [[p[0], O.kept[p[1]]]];
        });
      }, merged: function() {
        return inKept(merges(s), function(q) {
          return places(q[3]).map(function(j) {
            return [q[0], O.kept[q[1] + j], q[2], 1];
          });
        });
      }, taken: function(r0, r1, c0, c1) {
        return takenIn(s, r0, r1, c0, c1, shown1);
      }, n: s.n, m: s.m, days: 1, own: s.own, tg: s.tg, of: s, dice: function() {
        var d = DICE.get(s);
        return d === void 0 ? null : d;
      }, quiet: s.mk || s.lk && s.mo ? function(c) {
        var x = (s.ko || s.co)[c];
        return !!(s.mk && s.mk[x] || s.lk && s.mo && s.mo[x]);
      } : null, body: function() {
        return body(s, s.own && !s.lead ? 1 : 0);
      }, left: function(r) {
        return leftOut(s, r);
      }, passes: s.own && typeof addsUp === "function" ? function(r, c0) {
        return r > 0 && r === footRow(s) && footOver(s, r, shown1 ? shown1[c0] : c0, s.n, c0) ? (ADDS.get(s) || addsUp(s)).has : null;
      } : null, pair: s.own && s.n > 2 ? function(r, c0) {
        if (r !== s.n - 1) return null;
        var q = divAt(s, r, shown1 ? shown1[c0] : c0);
        return !q ? null : O ? [O.kept[q.a], O.kept[q.b]] : [q.a, q.b];
      } : null, alike: function(was) {
        return showAlike(s, was.of);
      }, at: function(r, c0) {
        var c = shown1 ? shown1[c0] : c0, v = val(s, r, c), W = s.wr ? wornBy(s, s.co[c]).nf : null, o = typeof v !== "string", y = null, over1;
        if (v === "" && r && s.lk && s.mo && (over1 = app.whyless(s, r, c))) return over1;
        if (o && r === s.n - 1 && s.own && typeof v.fm === "string" && (over1 = footOver(s, r, c, s.n, c0))) y = Object.assign({}, v, { fm: over1, sh: void 0, g: void 0, so: void 0 });
        else if (o && typeof v.fm === "string" && (v.so || (v.g || 0) < lastTr(s))) y = Object.assign({}, v, { fm: fmOf(s, v), sh: void 0 });
        if (o && r && s.mk && s.mk[s.co[c]] && typeof (y || v).fm === "string" && (over1 = app.guarded((y || v).fm)) !== (y || v).fm) y = Object.assign({}, y || v, { fm: over1 });
        if (W && /^(date|pct|text|dur|frac|sci)$/.test(W.k) && !(o && v.nf !== void 0)) {
          y = y || Object.assign({}, o ? v : { t: v });
          y.nf = W;
        }
        if ((s.way || s.own) && !y && r > 0 && /\d[eE]/.test(o ? String(v.t) : v) && wayOf(s, r, c)) {
          if (!o) return powered(v);
          if (typeof v.fm !== "string" && !v.runs && !(v.nf && v.nf.k === "text") && (over1 = powered(v.t)) !== v.t) y = Object.assign({}, v, { t: over1 });
        }
        return y || v;
      } };
    }
    var OVERS = { SUM: 9, AVERAGE: 1, COUNT: 2, COUNTA: 3, MAX: 4, MIN: 5 };
    function footOver(s, r, c, n2, k0) {
      var two = divAt(s, r, c), K;
      if (two) {
        K = k0 === void 0 || !s.ko ? null : seat(s).kept;
        return values(s).total ? divSay({ a: K ? K[two.a] : two.a, b: K ? K[two.b] : two.b, n: two.n, m: two.m }, n2 - 2) : "";
      }
      if (!values(s).total) return "";
      var v = val(s, r, c), a = F().colAZ(c), q = isFm(v) && /^=\s*([A-Z]+)\s*\(\s*(?:(\d+)\s*,\s*)?([A-Z]{1,3})([12]):([A-Z]{1,3})(\d+)\s*\)\s*$/.exec(fmSeen(s, v).replace(/\$/g, "").toUpperCase());
      if (!q || q[3] !== a || q[5] !== a || +q[6] !== r) return "";
      a = k0 === void 0 ? a : F().colAZ(k0);
      var k = q[1] === "SUBTOTAL" ? q[2] : q[2] ? 0 : OVERS[q[1]];
      return k ? "=SUBTOTAL(" + k + "," + a + "2:" + a + (n2 - 1) + ")" : "";
    }
    var HANDS = /* @__PURE__ */ new WeakMap(), AWAY = function() {
      return null;
    };
    function leftOut(s, r) {
      var V = values(s), k, H;
      if (V.fr && V.fl) {
        k = bandOf(s, r);
        if (s.bands[k].x && s.bands[k].x[r - s.at[k]]) return 1;
      }
      k = AWAY(s);
      if (k) {
        for (var lo = 0, hi = k.length, m; lo < hi; ) {
          m = lo + hi >> 1;
          if (k[m][1] < r) lo = m + 1;
          else hi = m;
        }
        if (k[lo] && k[lo][0] <= r) return 2;
      }
      if (!V.hr) return 0;
      H = HANDS.get(V);
      if (!H) {
        H = new Set(tall0(s) ? [] : V.hr);
        HANDS.set(V, H);
      }
      return H.has(r) ? 2 : 0;
    }
    function showAlike(a, b) {
      see(a.bands.length);
      return a.bands.length === b.bands.length && same(values(a).hr, values(b).hr) && same(AWAY(a), AWAY(b)) && a.bands.every(function(x, k) {
        return x.x === b.bands[k].x;
      }) && (!a.own || typeof addsUp !== "function" || footRow(a) < 1 || !addsLoose(a) && !addsLoose(b) && addsAlike(a, b));
    }
    function calc(s) {
      s = TWIN.get(s) || s;
      if (s.own && typeof addsUp === "function" && footRow(s) > 0 && !ADDING.has(s) && !((FIGC.get(s) || {}).asks || []).length && addsLoose(s)) addsUp(s);
      return s.ko ? asked(s, worker(s)) : worker(s);
    }
    var ASKED = /* @__PURE__ */ new WeakMap();
    function asked(s, K) {
      var had = ASKED.get(s), O = seat(s), at2 = O.shown, to = O.kept;
      if (had && had.K === K) return had.by;
      var err = function(v) {
        var q = v && v.e && v.q;
        if (!q || !/^(cell|merge|lies|hash)$/.test(q[0])) return v;
        q = q.slice();
        q[2] = at2[q[2]] === void 0 ? q[2] : at2[q[2]];
        if (q[0] === "lies") q[4] = at2[q[4]];
        return Object.assign({}, v, { q: q });
      };
      var out = function(x) {
        var v = x && err(x.v), no = x && err(x.no);
        return !x || v === x.v && no === x.no ? x : Object.assign({}, x, { v: v }, no ? { no: no } : null);
      };
      var by = {
        at: function(r, c) {
          return out(K.at(r, to[c]));
        },
        over: function(r, c) {
          var x = K.over(r, to[c]);
          return x && Object.assign({}, x, { at: [x.at[0], at2[x.at[1]]] });
        },
        lying: function(near, cols2) {
          var L = [];
          K.lying(near).forEach(function(q) {
            var c = at2[q[1]], j;
            for (j = 1; j < q[3] && at2[q[1] + j] === c + j; ) j++;
            if (j >= q[3]) L.push([q[0], c, q[2], q[3]]);
            else for (j = 0; j < q[3]; j++) L.push([q[0], at2[q[1] + j], q[2], 1]);
          });
          return cols2 ? L.filter(function(q) {
            return q[1] <= cols2[1] && q[1] + q[3] > cols2[0];
          }) : L;
        },
        mark: K.mark,
        size: K.size,
        turn: function(c) {
          return K.turn(to[c]);
        },
        named: function() {
          return K.named().map(function(x) {
            return { c: at2[x.c], to: x.to };
          });
        },
        read: function(r0, r1, c0, c1) {
          var g = [], c;
          for (c = c0; c <= c1; c++) K.read(r0, r1, c < s.m ? to[c] : c, c < s.m ? to[c] : c).forEach(function(l, i) {
            (g[i] = g[i] || []).push(l[0]);
          });
          return g;
        },
        trial: function(text2, r, c, nf) {
          return out(K.trial(toKept(s, text2), r, to[c], nf));
        },
        found: function(key, look2) {
          return K.found(Object.assign({}, key, { c: to[key.c] }), look2.far ? look2 : Object.assign({}, look2, { c: to[look2.c] }));
        }
      };
      ASKED.set(s, { K: K, by: by });
      return by;
    }
    function worker(s) {
      var K = CALC.get(s), B = FIGC.get(s), i = B ? B.asks.length - 1 : -1;
      if (i >= 0) return B.asks[i] || (B.asks[i] = F().live(source(s)));
      if (!K) {
        K = F().live(source(s));
        CALC.set(s, K);
      }
      return K;
    }
    var DICE = /* @__PURE__ */ new WeakMap(), THROWS = Math.floor(ask.chance() * 4294967296);
    function thrown(s, to, same2) {
      if (to === s) return;
      var d = same2 ? DICE.get(s) : THROWS = THROWS + 1 >>> 0;
      if (d === void 0) DICE.delete(to);
      else DICE.set(to, d);
    }
    function carry2(s, to) {
      thrown(s, to, hit === false || !!s.lk && to.bands === s.bands);
      var K = CALC.get(s);
      if (!K || hit === null || to.m !== s.m) return;
      CALC.delete(s);
      K.src(source(to));
      CALC.set(to, K);
      if (hit) {
        hit = to.n > s.n ? hit.concat([{ r0: s.n, r1: to.n - 1, c0: 0, c1: to.m - 1 }]) : hit;
        K.touch(to.ko ? inKept1(to, hit) : hit);
      }
      turnedOver(s, to, K, hit);
    }
    function turnedOver(s, to, K, hit2) {
      var A = FIGC.get(TWIN.get(s) || s), l = [], B;
      if (!A) return;
      Object.keys(A.y).forEach(function(c) {
        c = +c;
        if (hit2 && (hit2.some(function(b) {
          return b.c0 <= c && b.c1 >= c;
        }) || holds(to, "fm", { c: c }))) {
          if (wayCol(to, c) !== A.y[c]) l.push({ r0: 0, r1: to.n - 1, c0: c, c1: c });
          return;
        }
        B = FIGC.get(to);
        if (!B) FIGC.set(to, B = { y: {}, mid: {}, asks: [] });
        if (B.y[c] === void 0) B.y[c] = A.y[c];
      });
      if (l.length) K.touch(to.ko ? inKept1(to, l) : l);
    }
    function inKept1(s, boxes) {
      var to = seat(s).kept;
      return [].concat.apply([], boxes.map(function(b) {
        var l = to.slice(b.c0, b.c1 + 1).sort(function(x, y) {
          return x - y;
        }), out = [];
        l.forEach(function(c) {
          var q = out[out.length - 1];
          if (q && q.c1 === c - 1) q.c1 = c;
          else out.push({ r0: b.r0, r1: b.r1, c0: c, c1: c });
        });
        return out;
      }));
    }
    function result(s, r, c) {
      var v = val(s, r, c);
      return isFm(v) ? calc(s).at(r, c) : (typeof v === "string" ? v : v.t) || TWIN.has(s) ? null : lies(s, r, c);
    }
    function area(s, r0, r1, c0, c1) {
      r1 = r1 >= 1e8 ? Math.max(r0, body(s, s.own ? 1 : 0)[1] - 1) : Math.min(r1, Math.max(r0, s.n - 1));
      see((r1 - r0 + 1) * (c1 - c0 + 1));
      return calc(s).read(r0, r1, c0, c1);
    }
    function otherwise(s, r, c) {
      var P = (ask.page.shell() || {}).pages, v = s && s.own && r < s.n && c < s.m && P && P.fileSaid ? val(s, r, c) : "", t;
      if (isFm(v) && !v.ff && s.ko && F().counting(v.fm)) return SAY.places;
      if (!isFm(v) || v.ff || v.so || lastTr(s) || s.mv & 1) return "";
      t = P.fileSaid(s.own, r, s.co[c]);
      return t ? SAY.fileSays.replace("{a}", t) : "";
    }
    function shows(s, r, c) {
      var v = val(s, r, c), y;
      if (typeof v === "string" ? !v : !v.t && typeof v.fm !== "string") {
        y = TWIN.has(s) ? null : lies(s, r, c);
        return y ? y.t : "";
      }
      if (typeof v === "string") return v;
      if (typeof v.fm !== "string") return v.t;
      var x = calc(s).at(r, c);
      return x ? x.t : v.t;
    }
    function reaches(s) {
      var out = [], c, k, a, i, had, seen2;
      for (c = 0; c < s.m; c++) {
        if (!holds(s, "fm", { c: c })) continue;
        had = {};
        seen2 = {};
        for (k = 0; k < s.bands.length; k++) {
          a = s.bands[k].c[s.co[c]];
          if (!a) continue;
          see(a.length);
          for (i = 0; i < a.length; i++) if (typeof a[i] !== "string" && typeof a[i].fm === "string" && a[i].fm.indexOf("'#") >= 0 && !seen2["~" + a[i].fm]) {
            seen2["~" + a[i].fm] = 1;
            F().fars(a[i].fm).forEach(function(x) {
              var id = x.join("|");
              if (!had[id]) {
                had[id] = 1;
                out.push({ c: c, to: x[0], key: x[1] });
              }
            });
          }
        }
      }
      k = CALC.has(s) ? calc(s) : null;
      if (k) k.named().forEach(function(x) {
        if (!out.some(function(y) {
          return y.c === x.c && y.to === x.to && y.key === "!";
        })) out.push({ c: x.c, to: x.to, key: "!" });
      });
      return out;
    }
    function table(s) {
      var out = [], rh = [], r, c;
      for (r = 0; r < s.n; r++) {
        var row = [];
        for (c = 0; c < s.m; c++) row.push(cell(s, r, c));
        out.push(row);
        rh.push(s.rh[r] || 0);
      }
      see(s.n * s.m);
      out = TR().tkeys(Object.assign(placed(s), { cw: s.cw, rh: rh }), { rows: out }, s.n, s.m, ANYS);
      out.pc = 1;
      if (s.tg) out.tg = s.tg;
      return out;
    }
    function select(s, sel, how) {
      var n2 = s.n, m = s.m, from = how && how.shift && sel ? sel.a : null;
      how = how || {};
      if (how.all) return { by: "all", a: [0, 0], b: [n2 - 1, m - 1] };
      if (how.col != null) {
        var c = whole(how.col, 0, m - 1);
        return { by: "cols", a: [0, from ? from[1] : c], b: [n2 - 1, c] };
      }
      if (how.row != null) {
        var r = whole(how.row, 0, n2 - 1);
        return { by: "rows", a: [from ? from[0] : r, 0], b: [r, m - 1] };
      }
      var at2 = Array.isArray(how.cell) ? [whole(how.cell[0], 0, n2 - 1), whole(how.cell[1], 0, m - 1)] : [0, 0];
      return { by: "cells", a: from ? from.slice() : at2, b: at2 };
    }
    function box(s, sel) {
      if (Array.isArray(sel)) return sel.map(function(x) {
        return box(s, x);
      });
      var n2 = s.n, m = s.m, a = sel.a, b = sel.b;
      var r0 = Math.min(a[0], b[0]), r1 = Math.max(a[0], b[0]), c0 = Math.min(a[1], b[1]), c1 = Math.max(a[1], b[1]);
      if (sel.by === "all" || sel.by === "cols") {
        r0 = 0;
        r1 = n2 - 1;
      }
      if (sel.by === "all" || sel.by === "rows") {
        c0 = 0;
        c1 = m - 1;
      }
      return { r0: whole(r0, 0, n2 - 1), r1: whole(r1, 0, n2 - 1), c0: whole(c0, 0, m - 1), c1: whole(c1, 0, m - 1) };
    }
    function pIns(len, at2, n2) {
      return [[0, at2 - 1, 0], [at2, len - 1, n2]];
    }
    function pDel(len, a, b) {
      return [[0, a - 1, 0], [a, b, null], [b + 1, len - 1, -(b - a + 1)]];
    }
    function pMov(len, a, b, at2) {
      var L = b - a + 1;
      return at2 < a ? [[0, at2 - 1, 0], [at2, a - 1, L], [a, b, at2 - a], [b + 1, len - 1, 0]] : [[0, a - 1, 0], [a, b, at2 - L - a], [b + 1, at2 - 1, -L], [at2, len - 1, 0]];
    }
    function went(P, i) {
      return F().went(P, i);
    }
    function shifts(s) {
      return s.mv || 0;
    }
    function rowNow(s, r) {
      s.tr.forEach(function(t) {
        if (r >= 0 && t.rows) r = went(t.rows, r);
      });
      return r;
    }
    function gave(s, P, n2, bit) {
      return P.some(function(q) {
        return q[2] !== 0 && q[1] >= q[0];
      }) || P.reduce(function(k, q) {
        return k + q[1] - q[0] + 1;
      }, 0) < n2 ? (s.mv || 0) | bit : s.mv;
    }
    function among(s, q) {
      return s.ko ? Object.assign(q, { vs: seat(s).out, vb: seat(s).back }) : q;
    }
    function putAt(s, at2, n2, ko, co) {
      var to = whereTo(s.ko, ko);
      whereTo(co.slice(s.m), ko).forEach(function(x) {
        to.push(x);
      });
      return { kcols: runsTo(to), put: { shown: seat(s).shown, at: at2, n: n2, k: ko.indexOf(s.free) } };
    }
    function trOf(s, rowsP, colsP, look2, kcols) {
      return has(s) || s.mg || s.hr || s.og || s.rd ? s.tr.concat([Object.assign({ rows: rowsP, cols: colsP, n: s.n, m: s.m }, look2 ? { look: 1 } : null, kcols ? kcols.kcols ? kcols : { kcols: kcols } : null)]) : s.tr;
    }
    function cutAt(bands, r) {
      var k = 0, at2 = 0;
      while (k < bands.length && at2 + bands[k].n <= r) {
        at2 += bands[k].n;
        k++;
      }
      if (k === bands.length || at2 === r) return k;
      var b = bands[k], o = r - at2, L = { n: o, c: [] }, R = { n: b.n - o, c: [] };
      b.c.forEach(function(a, slot) {
        if (a) {
          L.c[slot] = a.slice(0, o);
          R.c[slot] = a.slice(o);
          see(b.n);
        }
      });
      if (b.h) {
        L.h = [];
        R.h = [];
        b.h.forEach(function(hs, slot) {
          var x = noughts(NK), i, j;
          for (i = 0; i < o; i++) {
            var v = kinds(b.c[slot][i]);
            for (j = 0; v && j < NK; j++) if (v & 1 << j) x[j]++;
          }
          L.h[slot] = x;
          R.h[slot] = hs.map(function(k2, j1) {
            return k2 - x[j1];
          });
        });
      }
      if (b.x) {
        L.x = b.x.slice(0, o);
        R.x = b.x.slice(o);
      }
      bands.splice(k, 1, L, R);
      return k + 1;
    }
    function knit(bands, k) {
      if (k <= 0 || k >= bands.length) return;
      var a = bands[k - 1], b = bands[k];
      if (a.n + b.n > BAND) return;
      var c = [], len = Math.max(a.c.length, b.c.length);
      for (var slot = 0; slot < len; slot++) if (a.c[slot] || b.c[slot]) {
        c[slot] = (a.c[slot] || blanks(a.n)).concat(b.c[slot] || blanks(b.n));
        see(a.n + b.n);
      }
      var one = { n: a.n + b.n, c: c };
      if (a.h || b.h) {
        one.h = (a.h || []).slice();
        (b.h || []).forEach(function(hs, slot2) {
          var x = one.h[slot2];
          one.h[slot2] = x ? x.map(function(k1, j) {
            return k1 + hs[j];
          }) : hs;
        });
      }
      if (a.x || b.x) {
        one.x = new Uint8Array(one.n);
        if (a.x) one.x.set(a.x);
        if (b.x) one.x.set(b.x, a.n);
      }
      bands.splice(k - 1, 2, one);
    }
    function rowsDone(s, bands, P, ct) {
      var rh = {};
      Object.keys(s.rh).forEach(function(k) {
        var to = went(P, +k);
        if (to >= 0) rh[to] = s.rh[k];
      });
      see(bands.length);
      return next(s, { bands: bands, rh: rh, ct: ct || s.ct, tr: trOf(s, P, null), mv: gave(s, P, s.n, 1) });
    }
    function colsDone(s, co, cw, P, more2, look2, ko) {
      var kept12 = s.ko && ko && !look2 ? runsTo(whereTo(s.ko, ko)) : null;
      if (kept12 && more2) kept12 = Object.assign({ kcols: kept12 }, putAt(s, P[0][1] + 1, more2, ko, co));
      see(co.length);
      return next(s, { ko: koOf(ko, co), m: co.length, co: co, free: s.free + (more2 || 0), cw: cw, ct: wider(s.ct, more2 || 0), tr: trOf(s, null, P, look2, kept12), mv: gave(s, P, s.m, 2) });
    }
    function wider(ct, k) {
      return k ? ct.map(function(a) {
        return a.concat(noughts(k));
      }) : ct;
    }
    function lineOf(what, s) {
      return what === "col" ? s.m : s.n;
    }
    function koWith(s, slot, n2) {
      if (!s.ko) return null;
      var ko = s.ko.slice(), at2 = slot == null ? 0 : ko.indexOf(slot) + 1;
      Array.prototype.splice.apply(ko, [at2, 0].concat(places(n2).map(function(i) {
        return s.free + i;
      })));
      return ko;
    }
    function settled(s, ko) {
      if (!s.ko) return s;
      ko = ko || s.co;
      return next(s, { ko: koOf(ko, s.co), tr: has(s) || s.rd ? s.tr.concat([{ look: 1, rows: null, cols: null, kcols: runsTo(whereTo(s.ko, ko)), n: s.n, m: s.m }]) : s.tr });
    }
    function insert(s, a) {
      var len = lineOf(a.what, s), at2 = whole(a.at, 0, len), n2 = whole(a.n == null ? 1 : a.n, 1, ANY), i;
      if (a.what === "col") {
        var co = s.co.slice(), cw = s.cw.slice();
        for (i = 0; i < n2; i++) {
          co.splice(at2 + i, 0, s.free + i);
          cw.splice(at2, 0, 0);
        }
        var wide2 = colsDone(s, co, cw, pIns(len, at2, n2), n2, false, koWith(s, at2 ? s.co[at2 - 1] : null, n2));
        return s.og && s.og.c ? app.tieGrown(s, wide2, at2, n2) : wide2;
      }
      var bands = s.bands.slice(), k = cutAt(bands, at2), put2 = blankBands(n2);
      Array.prototype.splice.apply(bands, [k, 0].concat(put2));
      knit(bands, k + put2.length);
      knit(bands, k);
      return rowsDone(s, bands, pIns(len, at2, n2));
    }
    function span(s, a) {
      var len = lineOf(a.what, s), x = whole(a.from, 0, len - 1), y = whole(a.to == null ? a.from : a.to, 0, len - 1);
      return [Math.min(x, y), Math.max(x, y), len];
    }
    function remove(s, a) {
      var p = span(s, a), K = a.what === "col" ? null : runs(s);
      if (K && K.many(p[0], p[1]) <= p[1] - p[0]) return app.taken(s, K.list(p[0], p[1]));
      if (p[1] - p[0] + 1 >= p[2]) return s;
      s = handed(s, a.what, p[0], p[1]);
      if (a.what === "col") {
        var co = s.co.slice(), cw = s.cw.slice();
        co.splice(p[0], p[1] - p[0] + 1);
        cw.splice(p[0], p[1] - p[0] + 1);
        return colsDone(s, co, cw, pDel(p[2], p[0], p[1]), 0, false, s.ko && s.ko.filter(function(x) {
          return co.indexOf(x) >= 0;
        }));
      }
      var bands = s.bands.slice(), k1 = cutAt(bands, p[0]), k2 = cutAt(bands, p[1] + 1), out = bands.splice(k1, k2 - k1), ct = null;
      out.forEach(function(b) {
        if (b.h) b.h.forEach(function(hs, slot) {
          ct = ct || s.ct.map(function(x) {
            return x.slice();
          });
          hs.forEach(function(k, i) {
            ct[i][slot] -= k;
          });
        });
      });
      knit(bands, k1);
      return rowsDone(s, bands, pDel(p[2], p[0], p[1]), ct);
    }
    function handed(s, what, a, b) {
      var i = what === "col" ? 1 : 0, g = null;
      merges(s).forEach(function(q) {
        see(1);
        if (q[i] < a || q[i] > b || q[i] + q[i + 2] - 1 <= b) return;
        g = g || Object.assign(open(s), { under: 1 });
        set(g, i ? q[0] : b + 1, i ? b + 1 : q[1], val(s, q[0], q[1]));
      });
      return g ? done(g) : s;
    }
    function torn(s, what, a, b, at2) {
      var i = what === "col" ? 1 : 0;
      return merges(s).some(function(q) {
        var x = q[i], y = x + q[i + 2] - 1;
        see(1);
        if (s.own && a > x && b <= y && at2 > x && at2 <= y + 1) return false;
        return x <= b && y >= a ? x < a || y > b : at2 > x && at2 <= y;
      });
    }
    function move(s, a) {
      var p = span(s, a), at2 = whole(a.at, 0, p[2]);
      if (at2 >= p[0] && at2 <= p[1] + 1 || torn(s, a.what, p[0], p[1], at2) || a.what !== "col" && apartBy(s, p[0], p[1])) return s;
      if (a.what === "col" && !s.lk) s = settled(s);
      var L = p[1] - p[0] + 1, to = at2 > p[1] ? at2 - L : at2, P = pMov(p[2], p[0], p[1], at2);
      var tied = s.og ? function(x) {
        return app.tieMoved(s, x, a.what, p[0], p[1], at2, P);
      } : function(x) {
        return x;
      };
      if (a.what === "col") {
        var co = s.co.slice(), cw = s.cw.slice(), b1 = co.splice(p[0], L), b2 = cw.splice(p[0], L);
        Array.prototype.splice.apply(co, [to, 0].concat(b1));
        Array.prototype.splice.apply(cw, [to, 0].concat(b2));
        return tied(colsDone(s, co, cw, P, 0, !!s.lk, s.lk ? s.ko || s.co : null));
      }
      var bands = s.bands.slice(), kA, kB, kT, block;
      if (at2 < p[0]) {
        kT = cutAt(bands, at2);
        kA = cutAt(bands, p[0]);
        kB = cutAt(bands, p[1] + 1);
        block = bands.splice(kA, kB - kA);
        Array.prototype.splice.apply(bands, [kT, 0].concat(block));
        knit(bands, kB);
        knit(bands, kT + block.length);
        knit(bands, kT);
      } else {
        kA = cutAt(bands, p[0]);
        kB = cutAt(bands, p[1] + 1);
        kT = cutAt(bands, at2);
        block = bands.splice(kA, kB - kA);
        Array.prototype.splice.apply(bands, [kT - block.length, 0].concat(block));
        knit(bands, kT);
        knit(bands, kT - block.length);
        knit(bands, kA);
      }
      return tied(rowsDone(s, bands, P));
    }
    function grown(s, n2, m) {
      var N = Math.max(s.n, n2), M = Math.max(s.m, m);
      if (N === s.n && M === s.m) return s;
      var bands = s.bands, co = s.co, cw = s.cw, free = s.free;
      if (M > s.m) {
        co = co.concat(places(M - s.m).map(function(i) {
          return free + i;
        }));
        cw = cw.concat(noughts(M - s.m));
        free += M - s.m;
      }
      if (N > s.n) {
        bands = bands.concat(blankBands(N - s.n));
        knit(bands, s.bands.length);
      }
      see(bands.length + M);
      var ko = M > s.m ? koWith(s, s.co[s.m - 1], M - s.m) : s.ko || null;
      return next(s, { m: M, bands: bands, co: co, ko: koOf(ko, co), free: free, cw: cw, ct: wider(s.ct, M - s.m), tr: ko && M > s.m && (has(s) || s.rd) ? s.tr.concat([Object.assign({ rows: null, cols: null, kcols: runsTo(whereTo(s.ko, ko)), n: s.n, m: s.m }, putAt(s, s.m, M - s.m, ko, co))]) : s.tr });
    }
    function open(s) {
      return { s: s, bands: null, mine: {}, ct: null };
    }
    function mine(g, k) {
      if (!g.bands) {
        g.bands = g.s.bands.slice();
        see(g.bands.length);
      }
      if (g.mine[k]) return g.bands[k];
      var band = g.bands[k] = Object.assign({}, g.bands[k], { c: g.bands[k].c.slice() });
      if (band.h) band.h = band.h.slice();
      g.mine[k] = {};
      see(band.c.length);
      return band;
    }
    function set(g, r, c, v) {
      var s = g.s;
      if (r >= s.n || c >= s.m) return;
      if (s.mg && !g.under) {
        var w = under(s, r, c);
        if (w && (w[0] !== r || w[1] !== c)) return;
      }
      if (s.ro && s.ro[s.co[c]] && !s.lk && r !== footRow(s)) return;
      var k = bandOf(s, r), slot = s.co[c], band = mine(g, k), bm = g.mine[k], arr, was;
      arr = band.c[slot];
      if (!bm[slot]) {
        arr = band.c[slot] = arr ? arr.slice() : blanks(band.n);
        bm[slot] = 1;
        see(band.n);
        if (band.h && band.h[slot]) band.h[slot] = band.h[slot].slice();
      }
      was = arr[r - s.at[k]];
      arr[r - s.at[k]] = v;
      see(1);
      var b0 = kinds(was), b1 = kinds(v);
      if (b0 === b1) return;
      if (!g.ct) g.ct = s.ct.map(function(a) {
        return a.slice();
      });
      if (!band.h) band.h = [];
      var hs = band.h[slot] || (band.h[slot] = noughts(NK));
      tally(g.ct, hs, slot, b0, -1);
      tally(g.ct, hs, slot, b1, 1);
    }
    function done(g) {
      return g.bands ? next(g.s, { bands: g.bands, ct: g.ct || g.s.ct }) : g.s;
    }
    function pastesUnder(s, a) {
      var M = merges(s);
      if (!M.length) return false;
      if (runs(s)) {
        var g0 = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY }), D0 = g0 ? places1(s, runs(s), whole(a.at && a.at[0], 0, s.n - 1), g0.cells.length) : [], c0 = whole(a.at && a.at[1], 0, s.m - 1);
        return M.some(function(q) {
          var i = D0.indexOf(q[0]);
          for (var j = Math.max(c0, q[1] + 1); i >= 0 && j < Math.min(c0 + g0.cells[0].length, q[1] + q[3]); j++) if (/\S/.test(g0.cells[i][j - c0])) return true;
          return false;
        });
      }
      var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1), got = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY }), B = got ? got.cells : [];
      return M.some(function(q) {
        for (var i = Math.max(r, q[0]); i < Math.min(r + B.length, q[0] + q[2]); i++) for (var j = Math.max(c, q[1]); j < Math.min(c + B[0].length, q[1] + q[3]); j++) if ((i !== q[0] || j !== q[1]) && /\S/.test(B[i - r][j - c])) return true;
        return false;
      });
    }
    function boxOf(s, b) {
      b = b || {};
      var r0 = whole(b.r0, 0, s.n - 1), r1 = whole(b.r1 == null ? b.r0 : b.r1, 0, s.n - 1), c0 = whole(b.c0, 0, s.m - 1), c1 = whole(b.c1 == null ? b.c0 : b.c1, 0, s.m - 1);
      return { r0: Math.min(r0, r1), r1: Math.max(r0, r1), c0: Math.min(c0, c1), c1: Math.max(c0, c1) };
    }
    function put(s, a) {
      var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1), g = open(s);
      var q0 = typed2(entry(s, r, c, a.t), wears(val(s, r, c)), s, a.asis ? {} : null), b = a.was || s;
      if (isFm(q0) && r < b.n && c < b.m && isFm(val(b, r, c)) && toKept(s, F().home(raw(b, r, c))) === q0.fm) {
        if (s.ko && b.tr === s.tr && s.ko === b.ko) q0.fm = fmOf(b, val(b, r, c));
        q0.t = val(b, r, c).t;
        if (val(b, r, c).ol) q0.ol = val(b, r, c).ol;
      }
      set(g, r, c, q0);
      hit = [{ r0: r, r1: r, c0: c, c1: c }];
      return done(g);
    }
    function edit(s, a) {
      var bs = boxesOf(s, a.box), b0 = bs[0], t = String(a.t == null ? "" : a.t), fm = /^=./.test(t.trim()), g = open(s);
      var K = runs(s), r0 = K ? K.next(b0.r0) : b0.r0;
      bs.forEach(function(b) {
        over(K, b.r0, b.r1, function(a1, z1) {
          for (var r = a1; r <= z1; r++) for (var c = b.c0; c <= b.c1; c++) {
            var f = wears(val(s, r, c));
            set(g, r, c, fm ? shifted(t, r - r0, c - b0.c0, f, s, a.asis ? {} : null) : plain(entry(s, r, c, t), f));
          }
        });
      });
      hit = bs;
      return done(g);
    }
    function fillOf(x) {
      if (x === "" || x === "none" || x == null) return "";
      var f = C().fmt({ fill: x });
      return f && f.fill && f.fill !== "none" ? f.fill : null;
    }
    function colour(s, a) {
      var fill2 = fillOf(a.fill);
      if (fill2 === null) return s;
      return dressed(s, boxesOf(s, a.box), function(w) {
        return Object.assign({}, w, { f: Object.assign({}, w.f, fill2 ? { fill: fill2 } : { fill: void 0, fill2: void 0 }) });
      });
    }
    function paste(s, a) {
      var r = whole(a.at && a.at[0], 0, s.n - 1), c = whole(a.at && a.at[1], 0, s.m - 1);
      var got = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY });
      if (!got) return put(s, { at: [r, c], t: a.text == null ? "" : String(a.text).replace(/[\r\n]+$/, "") });
      var B = got.cells.slice(0, got.rows), w = B[0].length, D = places1(s, runs(s), r, B.length), z = D ? D[D.length - 1] : r + B.length - 1, s1 = grown(s, z + 1, c + w), g = open(s1), i, j, y;
      see(B.length * w);
      for (i = 0; i < B.length; i++) for (y = D ? D[i] : r + i, j = 0; j < w; j++) set(g, y, c + j, typed2(entry(s1, y, c + j, B[i][j]), y < s.n && c + j < s.m ? wears(val(s, y, c + j)) : void 0, s1));
      hit = [{ r0: r, r1: z, c0: c, c1: c + w - 1 }];
      return done(g);
    }
    function seriesOf(src, n2, copy, back) {
      var out = [], cur = src;
      while (out.length < n2) {
        var part = C().series({ src: cur, n: Math.min(1e3, n2 - out.length), copy: copy, back: back });
        for (var i = 0; i < part.length; i++) out.push(part[i]);
        cur = back ? part.slice(-src.length).reverse() : part.slice(-src.length);
      }
      return out;
    }
    function carried(src, n2, a, back) {
      var w = src.map(function(x) {
        return x.t;
      }), one = src.length === 1 && TR().tnum(w[0]), day = one && src[0].nf && src[0].nf.k === "date";
      if (a.copy || !one || !!a.flip === !!day) return seriesOf(w, n2, !!(a.copy || a.flip), back);
      var by = one.pct ? 0.01 : 1, other = TR().tfmt(Object.assign({}, one, { v: +(one.v + (back ? by : -by)).toPrecision(15) }), null);
      return seriesOf(back ? [w[0], other] : [other, w[0]], n2, false, back);
    }
    function fillsOver(s, f, tall2, near, far) {
      var a = Math.min(near, far, tall2 ? f.r0 : f.c0), b = Math.max(near, far, tall2 ? f.r1 : f.c1), x = tall2 ? { r0: a, r1: b, c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: a, c1: b };
      return merges(s).some(function(q) {
        see(1);
        return meets(q, x);
      });
    }
    function meets(q, b) {
      return q[0] <= b.r1 && q[0] + q[2] > b.r0 && q[1] <= b.c1 && q[1] + q[3] > b.c0;
    }
    function fill(s, a) {
      var f = boxOf(s, a.from), t = a.to || {}, i, j;
      var down = +t.r1 > f.r1, up = +t.r0 < f.r0, right = +t.c1 > f.c1, left = +t.c0 < f.c0;
      if ((down || up) === (right || left)) return s;
      var tall2 = down || up, far = down ? Math.floor(+t.r1) : right ? Math.floor(+t.c1) : up ? Math.max(0, Math.floor(+t.r0)) : Math.max(0, Math.floor(+t.c0));
      var near = down ? f.r1 + 1 : up ? f.r0 - 1 : right ? f.c1 + 1 : f.c0 - 1, n2 = Math.abs(far - near) + 1, back = up || left;
      if (fillsOver(s, f, tall2, near, far)) return s;
      var K = runs(s), P0 = K && tall2 ? K.list(f.r0, f.r1) : null, P1 = P0 ? K.list(Math.min(near, far), Math.min(s.n - 1, Math.max(near, far))) : null;
      if (P1) {
        for (i = Math.max(s.n, near); down && i <= far; i++) P1.push(i);
        if (up) P1.reverse();
        n2 = P1.length;
        if (!n2 || !P0.length) return s;
      }
      var s1 = grown(s, down ? far + 1 : 0, right ? far + 1 : 0), g = open(s1), lines = tall2 ? [f.c0, f.c1] : [f.r0, f.r1], from = P0 ? [0, P0.length - 1] : tall2 ? [f.r0, f.r1] : [f.c0, f.c1];
      for (var L = lines[0]; L <= lines[1]; L++) {
        if (K && !tall2 && !K.has(L)) continue;
        var src = [];
        for (i = from[0]; i <= from[1]; i++) src.push(cell(s, tall2 ? P0 ? P0[i] : i : L, tall2 ? L : i));
        var k = src.length, fm = src.some(function(x) {
          return typeof x.fm === "string";
        }), said2 = fm ? null : carried(src, n2, a, back);
        see(k);
        for (j = 0; j < n2; j++) {
          var at2 = P1 ? P1[j] : back ? near - j : near + j, ix = back ? ((-1 - j) % k + k) % k : j % k, one = src[ix], dist = at2 - (P0 ? P0[ix] : from[0] + ix);
          var v = fm && typeof one.fm === "string" ? shifted(one.fm, tall2 ? dist : 0, tall2 ? 0 : dist, wears(one), s1, one) : plain(fm ? one.t : said2[j], wears(one));
          set(g, tall2 ? at2 : L, tall2 ? L : at2, s1.wr ? clad(v, one, wornBy(s1, s1.co[tall2 ? L : at2])) : v);
        }
      }
      hit = [tall2 ? { r0: Math.min(near, far), r1: Math.max(near, far), c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: Math.min(near, far), c1: Math.max(near, far) }];
      return done(g);
    }
    function boxesOf(s, b) {
      return s.lk ? boxes0(s, b).map(function(x) {
        return x.r1 ? Object.assign(x, { r0: 0, r1: s.n - 1 }) : x;
      }) : boxes0(s, b);
    }
    function kept1(s) {
      return s.lk ? null : runs(s);
    }
    function boxes0(s, b, full2) {
      var l = (Array.isArray(b) ? b : [b]).map(function(x) {
        return boxOf(s, x);
      }), M = merges(s);
      if (!M.length) return l;
      l.forEach(function(x) {
        var one = s.own && !full2, cs = one && s.n > 1 && x.r0 === 0 && x.r1 === s.n - 1, rs = one && s.m > 1 && x.c0 === 0 && x.c1 === s.m - 1;
        if (cs || rs) return;
        for (var on = true; on; ) {
          on = false;
          M.forEach(function(q) {
            see(1);
            if (!meets(q, x)) return;
            var y = [Math.min(x.r0, q[0]), Math.max(x.r1, q[0] + q[2] - 1), Math.min(x.c0, q[1]), Math.max(x.c1, q[1] + q[3] - 1)];
            if (y[0] !== x.r0 || y[1] !== x.r1 || y[2] !== x.c0 || y[3] !== x.c1) {
              x.r0 = y[0];
              x.r1 = y[1];
              x.c0 = y[2];
              x.c1 = y[3];
              on = true;
            }
          });
        }
      });
      return l;
    }
    function body(s, head) {
      var V = values(s);
      return TR().tbody({ rows: { length: s.n }, head: V.head || V.fr || head, total: V.total });
    }
    var RUNS = /* @__PURE__ */ new WeakMap();
    function runs(s) {
      var V = values(s);
      if (!V.fr || !V.fl) return null;
      var p = app.plan(s);
      if (!p || tall0(s)) return null;
      var K = RUNS.get(p);
      if (K && K.n === s.n) return K;
      var A = [], Z = [], N = [], sum = 0, add = function(r) {
        if (A.length && Z[Z.length - 1] === r - 1) Z[Z.length - 1] = r;
        else {
          if (A.length) sum += Z[Z.length - 1] - A[A.length - 1] + 1;
          A.push(r);
          Z.push(r);
          N.push(sum);
        }
      }, B = body(s);
      if (B[0]) add(0);
      p.rows.forEach(add);
      if (B[1] < s.n) add(s.n - 1);
      see(p.rows.length);
      var find2 = function(r) {
        var lo = 0, hi = A.length, mid;
        while (lo < hi) {
          mid = lo + hi >> 1;
          if (Z[mid] < r) lo = mid + 1;
          else hi = mid;
        }
        return lo;
      };
      var under0 = function(r) {
        var i = find2(r);
        return i === A.length ? A.length ? N[i - 1] + Z[i - 1] - A[i - 1] + 1 : 0 : N[i] + Math.max(0, r - A[i]);
      };
      K = {
        n: s.n,
        rows: p.rows,
        size: A.length,
        has: function(r) {
          var i = find2(r);
          return i < A.length && A[i] <= r;
        },
        many: function(a, z) {
          return Math.max(0, under0(z + 1) - under0(a));
        },
        next: function(r) {
          var i = find2(r);
          return i < A.length ? Math.max(r, A[i]) : -1;
        },
        back: function(r) {
          var i = find2(r);
          return i < A.length && A[i] <= r ? r : i ? Z[i - 1] : -1;
        },
        each: function(a, z, fn) {
          for (var i = find2(a); i < A.length && A[i] <= z; i++) fn(Math.max(a, A[i]), Math.min(z, Z[i]));
        },
        list: function(a, z) {
          var o = [];
          K.each(a, z, function(x, y) {
            for (; x <= y; x++) o.push(x);
          });
          see(o.length);
          return o;
        }
      };
      RUNS.set(p, K);
      return K;
    }
    function over(K, a, z, fn) {
      if (K) K.each(a, z, fn);
      else fn(a, z);
    }
    function beyond(K, b, n2, fn) {
      var at2 = 0;
      over(K, b.r0, b.r1, function(a, z) {
        if (a > at2) fn(at2, a - 1);
        at2 = z + 1;
      });
      if (at2 < n2) fn(at2, n2 - 1);
    }
    function places1(s, K, r, h) {
      if (!K) return null;
      var o = [], i = r;
      while (o.length < h && i >= 0 && i < s.n) {
        i = K.next(i);
        if (i >= 0) o.push(i++);
      }
      for (i = s.n; o.length < h; i++) o.push(i);
      see(h);
      return o;
    }
    function apartBy(s, a, z) {
      var K = runs(s);
      return !!K && K.many(a, z) < z - a + 1;
    }
    function marked(s) {
      var V = values(s), on = V.fr && V.fl && !tall0(s), show2 = on ? new Uint8Array(s.n) : null, B = body(s), off = false, moved2 = false;
      if (on) {
        show2[0] = B[0] ? 1 : 0;
        if (B[1] < s.n) show2[s.n - 1] = 1;
        order(s, { fl: V.fl, hand: 1 }).forEach(function(r) {
          show2[r] = 1;
        });
      }
      var bands = s.bands.map(function(b, k) {
        var x = null, i, at2 = s.at[k];
        if (on) {
          for (i = 0; i < b.n; i++) if (!show2[at2 + i]) {
            x = x || new Uint8Array(b.n);
            x[i] = 1;
            off = true;
          }
        }
        if (!x && !b.x) return b;
        if (x && b.x && x.every(function(v, j) {
          return v === b.x[j];
        })) return b;
        moved2 = true;
        b = Object.assign({}, b);
        if (x) b.x = x;
        else delete b.x;
        return b;
      });
      see(on ? s.n : bands.length);
      if (!moved2) return s;
      if (SRC.get(s.bands)) SRC.set(bands, SRC.get(s.bands));
      return next(s, { bands: bands });
    }
    function partOf(s, V, r, c, role, F2) {
      return V.head && r === 0 || role === "h" ? "head" : V.total && s.n > 1 && r === s.n - 1 ? "total" : V.fcol && c === F2[0] ? "fcol" : V.lcol && F2[1] > F2[0] && c === F2[1] ? "lcol" : "";
    }
    function styleOf(V) {
      var R = TR();
      return R.TSTYLE[V.st] || R.TSTYLES[0][2];
    }
    function dressed(s, bs, fn) {
      var V = values(s), S = styleOf(V), ends = [], had = [];
      var ask2 = function(w, bold2) {
        if (had[0] && had[0].f === w.f && had[0].nf === w.nf && had[0].bd === w.bd && had[2] === bold2) return had[1];
        had = [w, eff(TR().cellOf(Object.assign({ t: "" }, fn(w, bold2)), ANYS), BARE), bold2];
        return had[1];
      };
      var bold = function(r, c, v) {
        return !!(S[partOf(s, V, r, c, typeof v === "string" ? "" : v.r, [0, s.m - 1])] || {}).b;
      };
      if (V.head) ends.push(0);
      if (V.total && s.n > 1) ends.push(s.n - 1);
      bs.forEach(function(b) {
        var g = open(s), wr = null, K = kept1(s), len = K ? K.many(b.r0, b.r1) : b.r1 - b.r0 + 1, all = len === s.n || len > MOST && len * 2 > s.n || !!s.lk && b.r1 > 0 && !(b.r0 === s.n - 1 && s.n > 2), mine1 = function(r2) {
          return r2 >= b.r0 && r2 <= b.r1 && (!K || K.has(r2));
        };
        for (var c = b.c0; c <= b.c1; c++) {
          var slot = s.co[c], W0 = wornBy(s, slot), r, k, i;
          if (s.ro && s.ro[slot] && !s.lk) continue;
          if (!all) {
            over(K, b.r0, b.r1, function(a, z) {
              for (r = a; r <= z; r++) {
                var v = val(s, r, c);
                set(g, r, c, clad(v, ask2(eff(v, W0), bold(r, c, v)), W0));
              }
            });
            continue;
          }
          var W1 = ask2(eff("", W0), bold(-1, c, ""));
          var put1 = function(r2, v) {
            var to = clad(v, mine1(r2) ? ask2(eff(v, W0), bold(r2, c, v)) : eff(v, W0), W1);
            if (to !== v) set(g, r2, c, to);
          };
          for (k = 0; k < s.bands.length; k++) {
            var h = s.bands[k].h && s.bands[k].h[slot];
            see(1);
            if (!h || !(h[1] || h[2] || h[3] || h[5])) continue;
            var arr = s.bands[k].c[slot];
            for (i = 0; i < arr.length; i++) if (kinds(arr[i]) & 46) put1(s.at[k] + i, arr[i]);
          }
          var bare = function(r2) {
            var v = val(s, r2, c);
            see(1);
            if (!(kinds(v) & 46)) put1(r2, v);
          };
          beyond(K, b, s.n, function(a, z) {
            for (; a <= z; a++) bare(a);
          });
          ends.forEach(function(r2) {
            if (mine1(r2)) bare(r2);
          });
          wr = wr || Object.assign({}, s.wr);
          if (Object.keys(W1).length) wr[slot] = W1;
          else delete wr[slot];
        }
        s = done(g);
        if (wr) s = next(s, { wr: Object.keys(wr).length ? wr : null });
      });
      hit = false;
      return s;
    }
    function lookOf(s, a) {
      var want = a.f && typeof a.f === "object" ? a.f : {}, bs = boxesOf(s, a.box), at2 = Array.isArray(a.at) ? a.at : [bs[0].r0, bs[0].c0], lead2 = (look(s, whole(at2[0], 0, s.n - 1), whole(at2[1], 0, s.m - 1)) || {}).fill;
      return dressed(s, bs, function(w, bold) {
        var f = Object.assign({}, w.f);
        Object.keys(want).forEach(function(k) {
          var v = want[k], none = v === "" || v == null;
          if (k === "b") {
            delete f.fw;
            if (none || !!v === bold) delete f.b;
            else f.b = v ? 1 : 0;
          } else if (k === "fw") {
            delete f.b;
            if (none || +v === (bold ? 600 : 400)) delete f.fw;
            else f.fw = +v;
          } else if (none || (k === "i" || k === "u" || k === "s") && !v || k === "an" && v === "m") delete f[k];
          else {
            f[k] = v;
            if (k === "fill2" && (!f.fill || f.fill === "none")) f.fill = lead2 && lead2 !== "none" ? lead2 : "white";
          }
        });
        return Object.assign({}, w, { f: f });
      });
    }
    function format(s, a) {
      var x = a.nf, R = TR(), bs = boxesOf(s, a.box);
      if (whyFormat(a)) return s;
      s = dressed(s, bs, function(w) {
        var o = w.nf, to = null;
        if (x && x.k !== void 0) {
          to = Object.assign({}, o, { k: x.k });
          if (o && o.k !== x.k) {
            delete to.h;
            delete to.p;
          }
        } else if (x && o) to = Object.assign({}, o);
        if (to) Object.keys(x).forEach(function(k) {
          if (k === "k") return;
          if (x[k] === "" || x[k] == null) delete to[k];
          else to[k] = x[k];
        });
        return Object.assign({}, w, { nf: R.nfOf(to) || void 0 });
      });
      hit = bs;
      return s;
    }
    function whyFormat(a) {
      var c = a.nf && a.nf.cur;
      return c && !/^[A-Z]{3}$/.test(c) ? SAY.cur : "";
    }
    var EDGES = ["all", "out", "in", "t", "r", "b", "l", "none", "back"];
    function edgeNow(a) {
      return a.what === "none" ? 0 : a.what === "back" ? null : TR().edgeOf(Object.assign({ c: "dark" }, a.line));
    }
    function border(s, a) {
      var what = a.what, e = edgeNow(a);
      if (EDGES.indexOf(what) < 0 || e === void 0) return s;
      var want = function(outer, side) {
        return what === "all" || what === "none" || what === "back" || what === "out" && outer || what === "in" && !outer || outer && what === side;
      };
      boxesOf(s, a.box).forEach(function(b) {
        var K = kept1(s), before = b.r0 - 1, after = s.lk ? -1 : b.r1 + 1;
        if (K && !K.many(b.r0, b.r1)) return;
        if (K) {
          b = Object.assign({}, b, { r0: K.next(b.r0), r1: K.back(b.r1) });
          before = b.r0 ? K.back(b.r0 - 1) : -1;
          after = b.r1 + 1 < s.n ? K.next(b.r1 + 1) : -1;
        }
        var row = function(i) {
          return i >= b.r0 && i <= b.r1 + 1 && want(i === b.r0 || i === b.r1 + 1, i === b.r0 ? "t" : "b");
        }, col = function(j) {
          return j >= b.c0 && j <= b.c1 + 1 && want(j === b.c0 || j === b.c1 + 1, j === b.c0 ? "l" : "r");
        };
        var sides = function(r0, r1, c0, c1) {
          var o = [];
          if (c0 <= b.c1 && c1 >= b.c0) {
            if (row(r0)) o.push("t");
            if (row(r1 + 1)) o.push("b");
          }
          if (r0 <= b.r1 && r1 >= b.r0) {
            if (col(c0)) o.push("l");
            if (col(c1 + 1)) o.push("r");
          }
          return o;
        };
        var lined = function(w, ks, by) {
          var bd = Object.assign({}, w.bd);
          ks.forEach(function(k) {
            if (e === null || by && s.lk) delete bd[k];
            else bd[k] = e;
          });
          return Object.assign({}, w, { bd: Object.keys(bd).length ? bd : void 0 });
        };
        var cut = function(a2, z, n2) {
          return [[a2 - 1, a2 - 1], [a2, a2], [a2 + 1, z - 1], [z, z], [z + 1, z + 1]].filter(function(p, i) {
            return p[0] <= p[1] && p[0] >= 0 && p[1] < n2 && !(i === 3 && z === a2);
          });
        };
        var round = { r0: b.r0 - 1, r1: b.r1 + 1, c0: b.c0 - 1, c1: b.c1 + 1 }, was = merges(s).filter(function(q) {
          see(1);
          return meets(q, round);
        }).map(function(q) {
          var c = cell(s, q[0], q[1]);
          return [q, lined(c, sides(q[0], q[0] + q[2] - 1, q[1], q[1] + q[3] - 1))];
        });
        cut(b.r0, b.r1, s.n).forEach(function(y) {
          var y0 = y[0] === b.r0 - 1 ? before : y[0] === b.r1 + 1 ? after : y[0], y1 = y0 === y[0] ? y[1] : y0;
          if (y0 >= 0) cut(b.c0, b.c1, s.m).forEach(function(x) {
            var ks = sides(y[0], y[0], x[0], x[0]);
            if (ks.length) s = dressed(s, [{ r0: y0, r1: y1, c0: x[0], c1: x[1] }], function(w) {
              return lined(w, ks, x[0] < b.c0 || x[0] > b.c1);
            });
          });
        });
        var g = open(s);
        was.forEach(function(x) {
          set(g, x[0][0], x[0][1], clad(val(s, x[0][0], x[0][1]), x[1], wornBy(s, s.co[x[0][1]])));
        });
        s = done(g);
      });
      hit = false;
      return s;
    }
    function eachIn(s, bs, fn, only) {
      bs.forEach(function(b) {
        var g = open(s), i = only ? KINDS.indexOf(only) : -1, K = kept1(s);
        g.under = 1;
        for (var k = bandOf(s, b.r0); k < s.bands.length && s.at[k] <= b.r1; k++) for (var c = b.c0, B = s.bands[k]; c <= b.c1; c++) {
          var slot = s.co[c], arr = B.c[slot], h = B.h && B.h[slot], at2 = s.at[k];
          see(1);
          if (!arr || i >= 0 && !(h && h[i]) || s.ro && s.ro[slot] && !s.lk) continue;
          over(K, Math.max(at2, b.r0), Math.min(at2 + B.n - 1, b.r1), function(x, y) {
            x -= at2;
            y -= at2;
            if (i < 0 && !(h && h.some(Boolean)) && x === 0 && y === B.n - 1) {
              mine(g, k).c[slot] = void 0;
              g.mine[k][slot] = 0;
              return;
            }
            for (; x <= y; x++) {
              var to = fn(arr[x]);
              if (to !== arr[x]) set(g, at2 + x, c, to);
            }
          });
        }
        s = done(g);
      });
      return s;
    }
    function emptied(s, bs) {
      return eachIn(s, bs, function(v) {
        var w = wears(v);
        return w ? dress({ t: "" }, w) : "";
      });
    }
    function clear(s, a) {
      var bs = boxesOf(s, a.box), w = a.what || "all";
      if (w !== "words") {
        s = border(s, { box: bs, what: "back" });
        s = dressed(s, bs, function() {
          return BARE;
        });
        s = eachIn(s, bs, function(v) {
          if (typeof v === "string" || !v.runs) return v;
          v = Object.assign({}, v);
          delete v.runs;
          return kept(v);
        }, "runs");
      }
      if (w !== "look") s = emptied(s, bs);
      hit = w === "look" ? false : bs;
      return s;
    }
    function merge(s, a) {
      var bs = boxes0(s, a.box, 1);
      if (whyMerge(s, a)) return s;
      bs.forEach(function(b0, x) {
        var b = x ? boxes0(s, b0, 1)[0] : b0;
        s = joined(s, b);
      });
      hit = bs;
      return s;
    }
    function whyMerge(s, a) {
      return runs(s) && boxes0(s, a.box, 1).some(function(b) {
        return b.r1 > b.r0;
      }) ? SAY.mergeLeft : "";
    }
    function inside(m, b) {
      return m[0] >= b.r0 && m[0] + m[2] - 1 <= b.r1 && m[1] >= b.c0 && m[1] + m[3] - 1 <= b.c1;
    }
    function joined(s, b) {
      var M = merges(s), tl = cell(s, b.r0, b.c0), br = cell(s, b.r1, b.c1).bd || {}, near = tl.bd || {}, bd = {}, first = null, r, c;
      if (b.r0 === b.r1 && b.c0 === b.c1 || (tl.rs || 1) * (tl.cs || 1) === (b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1)) return s;
      for (r = b.r0; r <= b.r1 && !first; r++) for (c = b.c0; c <= b.c1 && !first; c++) {
        see(1);
        if (val(s, r, c) !== "" && /\S/.test(shows(s, r, c))) {
          first = cell(s, r, c);
          if (first.fm) {
            first.fm = toKept(s, first.fm);
            if (s.tr.length) first.g = s.tr.length;
          }
        }
      }
      ["t", "l"].forEach(function(k) {
        if (near[k] !== void 0) bd[k] = near[k];
      });
      ["r", "b"].forEach(function(k) {
        if (br[k] !== void 0) bd[k] = br[k];
      });
      M = M.filter(function(q) {
        return !meets(q, b);
      });
      s = eachIn(s, [b], function() {
        return "";
      });
      var g = Object.assign(open(s), { under: 1 }), v = { t: first ? first.t : "" };
      if (first) ["fm", "ff", "fa", "g", "runs", "r"].forEach(function(k) {
        if (first[k] !== void 0) v[k] = first[k];
      });
      set(g, b.r0, b.c0, clad(v, { f: tl.f, nf: tl.nf, bd: Object.keys(bd).length ? bd : void 0 }, wornBy(s, s.co[b.c0])));
      M.push([b.r0, b.c0, b.r1 - b.r0 + 1, b.c1 - b.c0 + 1]);
      see(M.length);
      return next(done(g), { mg: { l: M.sort(inOrder), g: s.tr.length } });
    }
    function split(s, a) {
      var bs = boxesOf(s, a.box), out = [], rest = merges(s).filter(function(q) {
        see(1);
        if (!bs.some(function(b) {
          return meets(q, b);
        })) return true;
        out.push(q);
        return false;
      });
      if (!out.length) return s;
      var was = out.map(function(q) {
        return [q, cell(s, q[0], q[1])];
      });
      s = next(s, { mg: rest.length ? { l: rest, g: s.tr.length } : null });
      was.forEach(function(x) {
        var q = x[0], w = x[1], g;
        s = dressed(s, [{ r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 }], function() {
          return { f: w.f, nf: w.nf };
        });
        g = open(s);
        set(g, q[0], q[1], clad(val(s, q[0], q[1]), w, wornBy(s, s.co[q[1]])));
        s = done(g);
      });
      hit = fillsOf(s).length ? out.map(function(q) {
        return { r0: q[0], r1: q[0] + q[2] - 1, c0: q[1], c1: q[1] + q[3] - 1 };
      }) : false;
      return s;
    }
    function valued(s, change) {
      var v = Object.assign({}, values(s)), was = values(s), by = function(q) {
        var x = Object.assign({}, q, { c: s.co[q.c] });
        if (x.f !== void 0) x.f = s.co[x.f];
        return x;
      };
      hit = false;
      change(v);
      v = TR().tkeys(v, {}, s.n, s.m, ANYS);
      see(TKEYS.length);
      if (same(v, was)) return s;
      ["cv", "fl", "dv", "kd"].forEach(function(k) {
        if (v[k]) v[k] = v[k].map(by);
      });
      if (v.gb) v.gb = by(v.gb);
      if (v.hc) v.hc = v.hc.map(function(c) {
        return s.co[c];
      });
      var hr = v.hr ? { l: v.hr, g: s.tr.length } : null;
      delete v.hr;
      return next(s, { tv: Object.keys(v).length ? v : null, hr: hr });
    }
    function setting(s, a) {
      if (s.lk && a.v && a.v.total !== void 0) s = byTotal(s, a.v.total, a.sums, a.divs);
      var was = values(s).fl, to = valued(s, function(v) {
        Object.keys(a.v || {}).forEach(function(k) {
          if (TKEYS.indexOf(k) < 0) return;
          if (a.v[k]) v[k] = a.v[k];
          else delete v[k];
          if (a.v[k] && (k === "fr" || k === "fzr")) v.head = 1;
          if (!a.v[k] && k === "fr") delete v.fl;
        });
      });
      return same(values(to).fl, was) ? to : pressed(s, to);
    }
    function byTotal(s, on, sums, divs) {
      var n2 = s.n, src = SRC.get(s.bands), u = looks(s, ""), z = on ? n2 : n2 - 2, g, c, W, e;
      if (!!on === !!values(s).total || n2 < 2) return s;
      (on ? app.totalled(u, function(c2) {
        return sums && sums[c2];
      }, true, divs || []) : [{ k: "delete", what: "row", from: n2 - 1, to: n2 - 1 }, { k: "set", v: { total: 0 } }]).forEach(function(a) {
        u = act(u, a);
      });
      g = open(u);
      for (c = 0; c < s.m && z > 0 && z < u.n; c++) {
        W = wornBy(s, s.co[c]);
        e = eff(val(s, n2 - 1, c), W);
        if (same(e, eff("", W))) continue;
        set(g, z, c, clad(val(u, z, c), e, W));
        if (on) set(g, n2 - 1, c, clad(val(u, n2 - 1, c), eff("", W), W));
      }
      u = done(g);
      if (src) SRC.set(u.bands, function(slot, r) {
        if (r < n2) return src(slot, r);
        var k = bandOf(u, r), a = u.bands[k].c[slot];
        return a ? a[r - u.at[k]] : "";
      });
      hit = null;
      return looks(u, s.lk);
    }
    function pressed(s, to) {
      if (to !== s) carry2(s, to);
      var x = marked(to);
      if (x !== to) carry2(to, x);
      hit = false;
      return x;
    }
    function colsOf(s, a) {
      if (a.cols) return a.cols;
      var o = {};
      boxesOf(s, a.box).forEach(function(b) {
        for (var c = b.c0; c <= b.c1; c++) o[c] = 1;
      });
      return Object.keys(o).map(Number);
    }
    function ruleAt(l, c) {
      return (l || []).filter(function(r) {
        return r.c === c;
      })[0];
    }
    function byValue(s, a) {
      var x = a.rule, cols2 = colsOf(s, a);
      return valued(s, function(v) {
        var l = (v.cv || []).filter(function(r) {
          return cols2.indexOf(r.c) < 0;
        });
        if (x) cols2.forEach(function(c) {
          var was = ruleAt(v.cv, c), k = x.k || was && was.k;
          if (!k) return;
          var r = was && was.k === k ? Object.assign({}, was) : Object.assign({ c: c, k: k }, k === "hi" ? { op: "gt", a: 0 } : k === "goal" && v.head && ask.page.plot() && ask.page.plot().less(shows(s, 0, c)) ? { low: 1 } : {}, was && was.col ? { col: was.col } : {}), op = r.op;
          Object.keys(x).forEach(function(j) {
            if (j === "c") return;
            if (x[j] == null || j === "low" && !x[j] || j === "col" && x[j] === "brand") delete r[j];
            else r[j] = x[j];
          });
          if (was && was.k === "hi" && r.op !== op) {
            var F2 = facts(s, c), r2 = body(s)[0];
            if (r.op === "has") {
              if (!r.w) r.w = String(shows(s, a.at ? a.at[0] : r2, c)).trim().slice(0, 60) || "a";
            } else if (r.op === "bt") {
              if (r.a == null) r.a = F2.n ? F2.lo : 0;
              if (r.b == null) r.b = Math.max(r.a, F2.n ? F2.hi : 10);
            } else if (r.a == null) {
              var fine = F2.S.like && TR().isPer(F2.S.like.x, F2.S.like.nf) ? 1e4 : 100;
              r.a = F2.n ? Math.round(F2.tot / F2.n * fine) / fine : 0;
            }
          }
          l.push(r);
        });
        v.cv = l;
      });
    }
    function listed(s, a) {
      var x = a.rule, cols2 = colsOf(s, a), B = body(s, a.head);
      return valued(s, function(v) {
        var l = (v.dv || []).filter(function(r) {
          return cols2.indexOf(r.c) < 0;
        });
        if (x) cols2.forEach(function(c) {
          var r = { c: c, k: x.k }, seen2 = {};
          if (x.k === "list") r.v = x.v || [];
          if (x.k === "list" && !x.v) {
            for (var i = B[0]; i < B[1] && r.v.length < 30; i++) {
              var t = cell(s, i, c).fm ? shows(s, i, c) : String(shows(s, i, c));
              t = t.replace(/\s+/g, " ").trim();
              see(1);
              if (t && !seen2["~" + t.toLowerCase()]) {
                seen2["~" + t.toLowerCase()] = 1;
                r.v.push(t);
              }
            }
            if (!r.v.length) r.v = ["Yes", "No"];
          }
          l.push(r);
        });
        v.dv = l;
      });
    }
    function kinded(s, a) {
      var cols2 = colsOf(s, a);
      return valued(s, function(v) {
        v.kd = (v.kd || []).filter(function(r) {
          return cols2.indexOf(r.c) < 0;
        }).concat(a.kind ? cols2.map(function(c) {
          return { c: c, k: a.kind };
        }) : []);
      });
    }
    function hide(s, a) {
      return whyHide(s, a) ? s : valued(s, function(v) {
        if (a.what === "col") v.hc = (v.hc || []).concat(colsOf(s, a));
        else v.hr = (v.hr || []).concat(rowsIn(s, a));
      });
    }
    function rowsIn(s, a) {
      var o = [], B = body(s, a.head), K = runs(s);
      boxesOf(s, a.box).forEach(function(b) {
        over(K, Math.max(b.r0, B[0]), Math.min(b.r1, B[1] - 1), function(r, z) {
          for (; r <= z; r++) o.push(r);
        });
      });
      see(o.length);
      return o;
    }
    function show(s, a) {
      var bs = a.box ? boxesOf(s, a.box) : null, out = function(l, x, y) {
        return bs ? (l || []).filter(function(i) {
          return !bs.some(function(b) {
            return i >= b[x] && i <= b[y];
          });
        }) : [];
      };
      return valued(s, function(v) {
        if (a.what !== "col") v.hr = out(v.hr, "r0", "r1");
        if (a.what !== "row") v.hc = out(v.hc, "c0", "c1");
      });
    }
    function tall(s, B) {
      return merges(s).some(function(q) {
        see(1);
        return q[2] > 1 && (!B || q[0] < B[1] && q[0] + q[2] > B[0]);
      });
    }
    function tall0(s, B) {
      return !s.own && tall(s, B);
    }
    function whyHide(s, a) {
      if (a.what !== "col") return !rowsIn(s, a).length ? SAY.ends : tall0(s) ? SAY.hideRow : "";
      var cols2 = colsOf(s, a), H = values(s).hc || [], left = 0;
      for (var c = 0; c < s.m; c++) if (H.indexOf(c) < 0 && cols2.indexOf(c) < 0) left++;
      if (left && s.og && s.og.c && s.co.length && !columns(s).some(function(c2) {
        return cols2.indexOf(c2) < 0;
      })) return SAY.tieLeft;
      return !left ? SAY.keep : !s.own && merges(s).some(function(q) {
        return q[3] > 1 && cols2.some(function(c2) {
          return c2 >= q[1] && c2 < q[1] + q[3];
        });
      }) ? SAY.hideCol : "";
    }
    function group(s, a) {
      if (whySort(s, a)) return s;
      if (a.by != null) {
        if (a.head || s.own) s = setting(s, { v: { head: 1 } });
        var to = sort(s, { by: [{ c: a.by }] }), h0 = hit;
        to = valued(to, function(v) {
          v.gb = { c: whole(a.by, 0, s.m - 1) };
        });
        hit = to.bands === s.bands ? false : h0;
        return to;
      }
      return valued(s, function(v) {
        if ("by" in a) delete v.gb;
        else if (v.gb) {
          var ks = a.shut === "all" ? groups(s).map(function(g) {
            return g.key;
          }) : a.shut;
          if (a.shut === "all" && !ks.length) return;
          v.gb = { c: v.gb.c };
          if (ks) v.gb.shut = ks;
        }
      });
    }
    function filter(s, a) {
      if (whyFilter(s, a)) return s;
      if (a.again) {
        hit = false;
        return marked(s);
      }
      return pressed(s, valued(s, function(v) {
        v.fl = a.c == null ? [] : (v.fl || []).filter(function(r) {
          return r.c !== a.c;
        });
        if (a.f && a.c != null) {
          v.fl.push(Object.assign({}, a.f, { c: a.c }));
          if (a.head && !v.head) v.fr = 2;
          else v.fr = v.head = 1;
        }
        if (v.fr === 2 && !v.fl.length) delete v.fr;
      }));
    }
    function whyFilter(s, a) {
      return a.f && s.low ? SAY.low : a.f && s.n < 2 ? SAY.filter : a.f && a.head && tall0(s, body(s, 1)) ? SAY.filterTall : "";
    }
    function ordered(s, rows2, by) {
      by = (Array.isArray(by) ? by : []).filter(function(x) {
        return x && x.c >= 0 && x.c < s.m;
      });
      for (var i = by.length - 1; i >= 0; i--) {
        var c = by[i].c, own = lead(s, c), hand = Array.isArray(by[i].hand) && by[i].hand.length ? by[i].hand : null, keys = rows2.map(function(r) {
          if (!own) return under1(s, r, c);
          var w = says1(s, r, c);
          return w ? TR().tkey(full(s, w[0], w[1])) : "";
        }), was = rows2;
        see(rows2.length);
        if (by[i].top) {
          var T9 = new Set(dyed(s, c, [by[i].top]));
          keys = rows2.map(function(r) {
            return T9.has(r) ? "0" : "1";
          });
        } else if (hand) keys = ownPlaces(keys, hand);
        rows2 = C().order({ keys: keys, down: !!by[i].down }).map(function(k) {
          return was[k];
        });
      }
      return rows2;
    }
    function ownPlaces(keys, hand) {
      var t = keys.map(function(k) {
        return String(k).trim();
      }), M = ask.page.names().places(hand, t);
      return t.map(function(k) {
        return k === "" ? "" : String(M.get(k));
      });
    }
    var DYED = /* @__PURE__ */ new WeakMap();
    function dyes(s, r, c) {
      var V = values(s), t = V.cv && ruleAt(V.cv, c) ? tone(s, r, c, {}) : { f: look(s, r, c) }, f = t.f || {}, out = [], on = t.cv && t.cv.on;
      if (f.fill && f.fill !== "none") out.push("g:" + f.fill);
      if (f.c) out.push("w:" + f.c);
      if (on === true && !f.fill) out.push("l:" + (t.cv.col || "brand"));
      else if (on && on.lv) out.push("i:" + (on.lv === "up" ? "ok" : on.lv === "down" ? "bad" : "warn"));
      return out;
    }
    function dyeing(s, c) {
      var m = DYED.get(s), k = s.co[c], V, B, r, M, w;
      if (!m) DYED.set(s, m = {});
      if (m[k]) return m[k];
      M = m[k] = /* @__PURE__ */ new Map();
      V = values(s);
      w = wornBy(s, k).f;
      if (!(V.cv && ruleAt(V.cv, c)) && !holds(s, "f", { c: c }) && !(w && (w.fill || w.c))) return M;
      B = body(s, 1);
      for (r = B[0]; r < B[1]; r++) dyes(s, r, c).forEach(function(x) {
        var l = M.get(x);
        if (l) l.push(r);
        else M.set(x, [r]);
      });
      see(B[1] - B[0]);
      return M;
    }
    function dyesIn(s, c) {
      return Array.from(dyeing(s, c)).map(function(x) {
        return [x[0], x[1].length];
      }).sort(function(a, b) {
        return b[1] - a[1];
      });
    }
    function dyed(s, c, keys) {
      var M = dyeing(s, c), l = (keys || []).map(function(k) {
        return M.get(k) || [];
      });
      if (l.length === 1) return l[0];
      return Array.from(new Set([].concat.apply([], l))).sort(function(a, b) {
        return a - b;
      });
    }
    function under1(s, r, c) {
      var w = says1(s, r, c);
      return w ? shows(s, w[0], w[1]) : "";
    }
    function says1(s, r, c) {
      var w = s.mg ? under(s, r, c) : null, f;
      if (!w || w[0] === r && w[1] === c) return [r, c];
      if (!s.own) return w;
      if (w[1] !== c || w[0] <= (s.mh || 0)) return null;
      f = s.mf && s.mf[s.co[c]];
      if (f === void 0) f = !!TR().tnum(shows(s, w[0], c));
      return f ? null : w;
    }
    var APARTS = /* @__PURE__ */ new WeakMap();
    function asunder(s) {
      if (!s.own || !s.mg) return s;
      if (APARTS.has(s)) return APARTS.get(s);
      var B = body(s, 1), out = [], rest = merges(s).filter(function(q) {
        see(1);
        if (q[2] < 2 || q[0] < B[0] || q[0] >= B[1]) return true;
        out.push(q);
        return false;
      }), g;
      if (!out.length) return s;
      g = Object.assign(open(s), { under: 1 });
      out.forEach(function(q) {
        var v = val(s, q[0], q[1]), W = wornBy(s, s.co[q[1]]), w = cell(s, q[0], q[1]), t = isFm(v) ? shows(s, q[0], q[1]) : typeof v === "string" ? v : v.t, r, c;
        for (r = q[0]; r < q[0] + q[2]; r++) for (c = q[1]; c < q[1] + q[3]; c++) set(g, r, c, r === q[0] && c === q[1] ? clad(v, w, W) : clad(says1(s, r, c) ? t : "", { f: w.f, nf: w.nf }, wornBy(s, s.co[c])));
      });
      g = next(done(g), { mg: rest.length ? { l: rest, g: s.tr.length } : null });
      APARTS.set(s, g);
      return g;
    }
    function aparts(s, a) {
      return asunder(s) !== s && (a.k === "once" || !!why(s, Object.assign({}, a, { apart: 0 }))) && !why(s, Object.assign({}, a, { apart: 1 }));
    }
    var TAKESAPART = { sort: 1, group: 1, once: 1 };
    function figured1(s, mf, h) {
      return next(s, { mf: mf, mh: h || 0 });
    }
    function joins(s, rows2, cols2, apart) {
      var out = { merges: [], words: [] }, M = merges(s).filter(function(q) {
        return q[2] * q[3] > 1;
      }), at2, to = /* @__PURE__ */ new Map();
      if (!M.length) return out;
      at2 = /* @__PURE__ */ new Map();
      rows2.forEach(function(r, i) {
        at2.set(r, i);
      });
      cols2.forEach(function(c, i) {
        to.set(c, i);
      });
      see(rows2.length);
      M.forEach(function(q) {
        var r0 = at2.get(q[0]), c0 = to.get(q[1]), all = !apart && r0 !== void 0 && c0 !== void 0, i, w, p;
        for (i = 1; all && i < q[2]; i++) all = at2.get(q[0] + i) === r0 + i;
        for (i = 1; all && i < q[3]; i++) all = to.get(q[1] + i) === c0 + i;
        if (all) {
          out.merges.push([r0, c0, q[2], q[3]]);
          return;
        }
        if (c0 === void 0) return;
        for (i = 1; i < q[2]; i++) if ((p = at2.get(q[0] + i)) !== void 0 && (w = says1(s, q[0] + i, q[1]))) out.words.push([p, c0, w[0], w[1]]);
      });
      return out;
    }
    function whySort(s, a) {
      if (a.k === "group" && a.by == null) return "";
      if (s.low) return SAY.low;
      if (s.og && s.og.r && app.tiesOf(s).r.length) return SAY.tieSort;
      var g = a.k === "group", B = body(s, a.head || g && s.own);
      return tall(s, B) && !(a.look && s.own) ? g ? SAY.groupTall : SAY.sortTall : !g && merges(s).some(function(q) {
        see(1);
        if (q[0] < B[0] || q[0] >= B[1]) return false;
        for (var c = q[1]; c < q[1] + q[3]; c++) if (inOrder1(s, c, a.head)) return true;
        return false;
      }) ? SAY.merged : B[1] - B[0] < 2 ? g ? SAY.groupFew : SAY.sortFew : s.co.some(function(x, c) {
        return few1(s, c, a.head) === 2;
      }) ? SAY.sortLone : whyOver(s, a);
    }
    function overRows(s, c, head) {
      if (!fillsOf(s).length) return null;
      var B = body(s, head || s.own);
      return lying(s, [B[0], B[1] - 1], [c, c]).filter(function(q) {
        return c >= q[1] && c < q[1] + q[3] && q[0] < B[1] && q[0] + q[2] > B[0];
      })[0] || null;
    }
    function whyOver(s, a) {
      if (!fillsOf(s).length) return "";
      var by = a.k === "group" ? [{ c: a.by }] : a.by, B = body(s, a.head || s.own), c, q, r, L = lying(s);
      for (c = 0; Array.isArray(by) && c < by.length; c++) if (q = by[c] && overRows(s, by[c].c, a.head)) return liesSaid(SAY.liesBy, q);
      for (c = 0; c < s.m; c++) {
        q = overRows(s, c, a.head);
        if (!q) continue;
        for (r = B[0]; r < B[1]; r++) {
          var v = val(s, r, c);
          see(1);
          if (v === "" || typeof v !== "string" && v.t === "" && typeof v.fm !== "string" || L.some(function(y) {
            return y[0] === r && y[1] === c;
          })) continue;
          return liesSaid(SAY.liesSort, q);
        }
      }
      return "";
    }
    function liesSaid(t, q) {
      return t.replace("{a}", F().addr(q[0], q[1]));
    }
    function inOrder1(s, c, head) {
      if (overRows(s, c, head)) return true;
      var m = s.ct[0][s.co[c]] && typeof app.made === "function" ? app.made(s, c) : null;
      if (m ? m.own || !F().ranks(m.text, m.r) : few1(s, c, head) !== 1) return false;
      var slot = s.co[c];
      see(s.n);
      return !s.bands.some(function(b) {
        return !!b.c[slot] && b.c[slot].some(function(v) {
          return typeof v !== "string" && !!v.ff;
        });
      });
    }
    var FEW = /* @__PURE__ */ new WeakMap();
    function few1(s, c, head) {
      var slot = s.co[c], n2 = s.ct[0][slot] || 0, kept2 = FEW.get(s), key = c + (head ? "h" : ""), B, L = [], k, r, other = 0;
      if (!n2 || n2 > 4 || s.ro && s.ro[slot]) return 0;
      if (!kept2) FEW.set(s, kept2 = {});
      if (kept2[key] !== void 0) return kept2[key];
      if (typeof app.made !== "function" || app.made(s, c)) return kept2[key] = 0;
      if (overRows(s, c, head)) return kept2[key] = 1;
      B = body(s, head || s.own);
      for (k = 0; k < s.bands.length; k++) if (s.bands[k].h && s.bands[k].h[slot] && s.bands[k].h[slot][0]) for (r = Math.max(B[0], s.at[k]); r < Math.min(B[1], s.at[k] + s.bands[k].n); r++) {
        see(1);
        if (isFm(val(s, r, c))) L.push(r);
      }
      if (!L.length || L.length > 2 || !L.some(function(r2) {
        return !val(s, r2, c).ff && F().steps(fmOf(s, val(s, r2, c)), r2);
      })) return kept2[key] = 0;
      for (k = 0; k < s.bands.length && !other; k++) if (s.bands[k].c[slot]) for (r = Math.max(B[0], s.at[k]); r < Math.min(B[1], s.at[k] + s.bands[k].n) && !other; r++) {
        see(1);
        if (L.indexOf(r) < 0 && app.stands(s, r, c)) other = 1;
      }
      return kept2[key] = other ? 2 : 1;
    }
    function worn1(v, w) {
      var y = typeof v === "string" ? { t: v } : Object.assign({}, v);
      DRESS.concat("r").forEach(function(k) {
        if (typeof w !== "string" && w[k] !== void 0) y[k] = w[k];
        else delete y[k];
      });
      return kept(y);
    }
    function sort(s, a) {
      if (whySort(s, a)) return s;
      var B = body(s, a.head), rows2 = [], r, T = typeof addsTail === "function" ? addsTail(s) : -1;
      if (T > B[0]) B = [B[0], T];
      for (r = B[0]; r < B[1]; r++) rows2.push(r);
      var to = ordered(s, rows2, a.by), at2 = {}, moved2 = false, i;
      to.forEach(function(r2, k) {
        if (r2 !== B[0] + k) moved2 = true;
      });
      if (!moved2) return s;
      at2 = new Int32Array(s.n);
      for (r = 0; r < s.n; r++) at2[r] = r;
      to.forEach(function(r2, k) {
        at2[r2] = B[0] + k;
      });
      var from = new Int32Array(s.n);
      for (r = 0; r < s.n; r++) from[at2[r]] = r;
      var bands = s.bands.map(function(b) {
        return { n: b.n, c: [] };
      }), len = s.tr.length, X0 = s.bands.some(function(b) {
        return b.x;
      }), outs = X0 ? new Uint8Array(s.n) : null;
      if (X0) {
        s.bands.forEach(function(b, k) {
          if (b.x) outs.set(b.x, s.at[k]);
        });
        bands.forEach(function(b, k) {
          var x = new Uint8Array(b.n), any = 0;
          for (i = 0; i < b.n; i++) if (outs[from[s.at[k] + i]]) any = x[i] = 1;
          if (any) b.x = x;
        });
      }
      s.co.forEach(function(slot, c1) {
        var stays1 = inOrder1(s, c1, a.head), bare1 = stays1 && s.ct.every(function(x, i1) {
          return !i1 || !x[slot];
        });
        if (bare1) {
          for (var k1 = 0; k1 < bands.length; k1++) {
            var a1 = s.bands[k1].c[slot], h1 = s.bands[k1].h && s.bands[k1].h[slot];
            if (a1) bands[k1].c[slot] = a1;
            if (h1) (bands[k1].h = bands[k1].h || [])[slot] = h1;
          }
          return;
        }
        var flat3 = new Array(s.n), any = false, k;
        for (k = 0; k < s.bands.length; k++) {
          var arr = s.bands[k].c[slot];
          if (arr) any = true;
          for (i = 0; i < s.bands[k].n; i++) flat3[s.at[k] + i] = arr ? arr[i] : "";
        }
        if (!any) return;
        see(s.n);
        var more1 = s.ct.some(function(x) {
          return x[slot] > 0;
        });
        for (k = 0; k < bands.length; k++) {
          var out = new Array(bands[k].n), hs = null;
          for (i = 0; i < out.length; i++) {
            var r0 = from[s.at[k] + i], r1 = s.at[k] + i, v = stays1 && r0 !== r1 ? worn1(flat3[r1], flat3[r0]) : flat3[r0];
            if (more1 && typeof v !== "string") {
              if (typeof v.fm === "string" && r0 !== r1 && !stays1) v = Object.assign({}, v, { so: (v.so || []).concat([[len, r0, r1, s.n, s.m]]) });
              if (!hs) hs = noughts(NK);
              for (var j = 0, b = kinds(v); j < NK; j++) if (b & 1 << j) hs[j]++;
            }
            out[i] = v;
          }
          bands[k].c[slot] = out;
          if (hs) (bands[k].h = bands[k].h || [])[slot] = hs;
        }
      });
      var rh = {};
      Object.keys(s.rh).forEach(function(k) {
        rh[at2[+k]] = s.rh[k];
      });
      var M = merges(s).map(function(q) {
        return [at2[q[0]], q[1], q[2], q[3]];
      }).sort(inOrder), H = s.hr ? through(s, s.hr, hiddenGo).l.map(function(r2) {
        return at2[r2];
      }).sort(function(a2, b) {
        return a2 - b;
      }) : null;
      hit = null;
      var res = next(s, { bands: bands, rh: rh, mg: M.length ? { l: M, g: len } : null, hr: H && H.length ? { l: H, g: len } : null });
      if (s.own && !s.all && !s.lead && typeof addsKnown === "function") {
        var A = addsUp(s), bare2 = new Set(A.bare);
        addsKnown(res, A.rows.filter(function(r2) {
          return !bare2.has(r2);
        }).map(function(r2) {
          return at2[r2];
        }));
      }
      return res;
    }
    function find(s, w, o) {
      o = o || {};
      var M = TR().tmatch(w, o), out = [], a = whole(o.from, 0, s.n - 1), z = o.to == null ? s.n - 1 : whole(o.to, 0, s.n - 1), one = /* @__PURE__ */ new Map();
      if (!M) return out;
      var hits = function(t) {
        var y = one.get(t);
        if (y === void 0) {
          y = M.hit(t);
          if (one.size < 2e4) one.set(t, y);
        }
        return y;
      }, shown2 = o.in === "shown", had = {};
      (o.box ? boxesOf(s, o.box) : [{ r0: 0, r1: s.n - 1, c0: 0, c1: s.m - 1 }]).forEach(function(b, x, all) {
        for (var r = Math.max(a, b.r0); r <= z && r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) {
          var v = val(s, r, c);
          see(1);
          if (v === "") continue;
          if (hits(shown2 ? tells(s, r, c).t : raw(s, r, c)) && !(all.length > 1 && had[r + "," + c])) {
            if (all.length > 1) had[r + "," + c] = 1;
            out.push([r, c]);
          }
        }
      });
      return out.sort(inOrder);
    }
    function replace(s, a) {
      var M = TR().tmatch(a.w, a), g = open(s), hits = [], len = s.tr.length;
      if (!M) return s;
      var K = Array.isArray(a.cells) ? null : runs(s);
      (Array.isArray(a.cells) ? a.cells : find(s, a.w, a)).forEach(function(p) {
        if (K && !K.has(p[0])) return;
        var v = val(s, whole(p[0], 0, s.n - 1), whole(p[1], 0, s.m - 1)), fm = isFm(v), y = typeof v === "string" ? { t: v } : Object.assign({}, v);
        see(1);
        if (fm && a.in === "shown") return;
        if (fm) {
          y.fm = fmSeen(s, v);
          delete y.sh;
          delete y.so;
          if (len) y.g = len;
          else delete y.g;
        }
        if (y.runs) y.runs = y.runs.map(function(r) {
          return Object.assign({}, r);
        });
        if (!TR().treplOne(y, M, a.by, ANYS.cell)) return;
        if (isFm(y)) y.fm = toKept(s, y.fm);
        else {
          delete y.g;
          TR().tperIn(y, eff(v, wornBy(s, s.co[p[1]])).nf);
        }
        set(g, p[0], p[1], kept(y));
        hits.push({ r0: p[0], r1: p[0], c0: p[1], c1: p[1] });
      });
      hit = hits.length > 200 ? null : hits;
      return done(g);
    }
    function full(s, r, c) {
      var q = cell(s, r, c), v = q.ff || q.fm === void 0 && q.t || s.mg && isUnder(s, r, c) ? null : result(s, r, c);
      if (!v) return q;
      var y = Object.assign({}, q, { t: v.t, calc: 1 });
      delete y.fm;
      if (v.v && v.v.e) y.err = v.v.e;
      return y;
    }
    var BANDS = /* @__PURE__ */ new WeakMap(), COLS = /* @__PURE__ */ new WeakMap(), WORKS = {
      all: function(each) {
        var F2 = TR().tfact0(), add = TR().tfact;
        each(function(c) {
          add(F2, c);
        });
        return F2;
      },
      figs: function(each) {
        var l = [];
        each(function(c) {
          var x = c.t === "" ? null : TR().cvFig(c);
          if (x) l.push(x.v);
        });
        return l.sort(function(a, b) {
          return a - b;
        });
      },
      many: function(each) {
        var M = /* @__PURE__ */ new Map();
        each(function(c) {
          var k = TR().cvKey(c);
          if (k) M.set(k, (M.get(k) || 0) + 1);
        });
        return M;
      },
      role: function(each) {
        var o = { v: false, no: false };
        each(function(c) {
          if (c.r === "v") o.v = true;
          else if (c.t) o.no = true;
        });
        return o;
      }
    };
    function bandOfFacts(s, k, c, a, b, book, rows2) {
      var B = s.bands[k], slot = s.co[c], arr = B.c[slot];
      if (!arr) return null;
      var nf = wornBy(s, slot).nf, K = B.h && B.h[slot] && B.h[slot][0] ? calc(s) : null, turn = K ? K.turn(c) : "", e = book.get(arr);
      if (!e || e.a !== a || e.b !== b || e.nf !== nf || e.K !== K || e.turn !== turn) {
        e = { a: a, b: b, nf: nf, K: K, turn: turn };
        book.set(arr, e);
      }
      return e;
    }
    function inBand(s, k, c, a, b, what, book, rows2) {
      s = shown(s);
      var e = bandOfFacts(s, k, c, a, b, book || BANDS, rows2), arr = s.bands[k].c[s.co[c]], at2 = s.at[k];
      if (!e) return null;
      if (e[what] === void 0) {
        var may = (s.way || s.own) && !(e.nf && e.nf.k === "text");
        see(b - a + 1);
        e[what] = WORKS[what](function(fn) {
          for (var i = a; i <= b; i++) {
            var r = rows2 ? rows2[i] - at2 : i, v = arr[r];
            fn(typeof v === "string" ? { t: may && at2 + r > 0 && /\d[eE]/.test(v) && wayCol(s, c) ? powered(v) : v, nf: e.nf } : full(s, at2 + r, c));
          }
        });
      }
      return e[what];
    }
    var CUTS = /* @__PURE__ */ new WeakMap();
    function pieces(s, rows2, head) {
      var B = body(s, head), out = [], k, i, j;
      if (rows2) {
        var x = CUTS.get(rows2);
        if (x.l) return x.l;
        x.l = out;
        see(s.bands.length);
        for (i = 0; i < rows2.length; i = j) {
          k = bandOf(s, rows2[i]);
          var end = s.at[k] + s.bands[k].n, lo = i, hi = rows2.length;
          while (lo < hi) {
            var mid = lo + hi >> 1;
            if (rows2[mid] < end) lo = mid + 1;
            else hi = mid;
          }
          j = lo;
          out.push([k, i, j - 1, x.book, rows2]);
        }
        return out;
      }
      for (k = B[1] > B[0] ? bandOf(s, B[0]) : s.bands.length; k < s.bands.length && s.at[k] < B[1]; k++) out.push([k, Math.max(0, B[0] - s.at[k]), Math.min(s.bands[k].n, B[1] - s.at[k]) - 1, BANDS]);
      see(out.length);
      return out;
    }
    WORKS.words = function(each) {
      var M = /* @__PURE__ */ new Map();
      each(function(c) {
        var t = String(c.t).trim();
        M.set(t, (M.get(t) || 0) + 1);
      });
      return M;
    };
    WORKS.kin = function(each) {
      var o = { by: {}, w: 0, n: 0, m: 0, lo: Infinity, hi: -Infinity, per: null };
      each(function(c) {
        if (!/\S/.test(c.t)) return;
        o.w++;
        if (c.nf && c.nf.k === "text") return;
        var x = TR().tnum(c.t);
        if (x) {
          o.n++;
          if (x.v < o.lo) o.lo = x.v;
          if (x.v > o.hi) o.hi = x.v;
          if (o.per === null) o.per = TR().isPer(x, c.nf);
        } else if (TR().monthKey(c.t)) o.m++;
        else app.united(o.by, c);
      });
      return o;
    };
    WORKS.months = function(each) {
      var M = /* @__PURE__ */ new Map();
      each(function(c) {
        var k = TR().monthKey(c.t);
        if (k) M.set(k, (M.get(k) || 0) + 1);
      });
      return M;
    };
    WORKS.stood = function(each) {
      var O = C().order, o = { a: null, z: null, up: true, down: true };
      each(function(c) {
        var k = O.rank(TR().tkey(c));
        if (o.z) {
          if (O.apart(o.z, k) > 0) o.up = false;
          if (O.apart(o.z, k, true) > 0) o.down = false;
        } else o.a = k;
        o.z = k;
      });
      return o;
    };
    function odd(t) {
      return /\S/.test(t) && !TR().ttick(t) && !TR().tunticked(t);
    }
    WORKS.wordy = function(each) {
      var n2 = 0;
      each(function(c) {
        if (odd(String(c.t))) n2++;
      });
      return n2;
    };
    function wordy(s, cols2) {
      return cols2.reduce(function(n2, c) {
        n2 += ofHead(s, c, "wordy").reduce(function(a, b) {
          return a + (b || 0);
        }, 0);
        for (var r = 1; r <= (s.low || 0) && r < s.n; r++) if (odd(String(shows(s, r, c)))) n2--;
        return n2;
      }, 0);
    }
    var HEADS = /* @__PURE__ */ new WeakMap();
    function ofHead(s, c, what, rows2) {
      return pieces(s, rows2, 1).map(function(p) {
        return inBand(s, p[0], c, p[1], p[2], what, rows2 ? p[3] : HEADS, p[4]);
      });
    }
    function counted(l) {
      var M = /* @__PURE__ */ new Map();
      l.forEach(function(m) {
        if (m) {
          see(m.size);
          m.forEach(function(n2, k) {
            M.set(k, (M.get(k) || 0) + n2);
          });
        }
      });
      return Array.from(M);
    }
    function offer(s, c, kind, sure) {
      var most = sure ? 0.5 : 0.9, o = { w: 0, n: 0, m: 0, lo: Infinity, hi: -Infinity, per: null };
      if (kind !== "text") ofHead(s, c, "kin").forEach(function(x) {
        if (!x) return;
        o.w += x.w;
        o.n += x.n;
        o.m += x.m;
        o.lo = Math.min(o.lo, x.lo);
        o.hi = Math.max(o.hi, x.hi);
        if (o.per === null) o.per = x.per;
      });
      if (kind === "num" && o.w && o.n >= o.w * most) return { kind: "num", lo: o.lo, hi: o.hi, per: !!o.per };
      if (kind === "month" && o.w && o.m >= o.w * most) return { kind: "month", list: daysIn(s, c) || counted(ofHead(s, c, "months")).sort(function(a, b) {
        return a[0] < b[0] ? -1 : 1;
      }) };
      var ps = pieces(s, void 0, 1), l = counted(overTold(s, c, ofHead(s, c, "words").map(function(m, i) {
        return m || /* @__PURE__ */ new Map([["", ps[i][2] - ps[i][1] + 1]]);
      })));
      return { kind: "text", list: l.sort(function(a, b) {
        return (a[0] === "") - (b[0] === "") || b[1] - a[1];
      }) };
    }
    function overTold(s, c, maps) {
      if (!s.own || !s.mg) return maps;
      var B = body(s, 1), more2 = /* @__PURE__ */ new Map(), n2 = 0;
      merges(s).forEach(function(q) {
        var a = Math.max(q[0] + 1, B[0]), z = Math.min(q[0] + q[2], B[1]), w, t;
        if (q[1] !== c || q[2] < 2 || z <= a) return;
        w = says1(s, a, c);
        if (!w) return;
        t = shows(s, w[0], w[1]);
        if (t === "") return;
        more2.set(t, (more2.get(t) || 0) + z - a);
        n2 += z - a;
      });
      if (!n2) return maps;
      maps = maps.map(function(m) {
        var k = m.get("") || 0, out;
        if (!n2 || !k) return m;
        out = new Map(m);
        if (k > n2) out.set("", k - n2);
        else out.delete("");
        n2 -= Math.min(k, n2);
        return out;
      });
      return maps.concat([more2]);
    }
    function daysIn(s, c) {
      var any = false, M = {}, out = [], ps = pieces(s, void 0, 1), l = counted(overTold(s, c, ofHead(s, c, "words").map(function(m, i) {
        return m || /* @__PURE__ */ new Map([["", ps[i][2] - ps[i][1] + 1]]);
      })));
      l.forEach(function(w) {
        var k = TR().monthKey(w[0]), t = TR().dayAlone(w[0]), g = t.match(/\d+/g) || [], x = k && (g.length > 2 || g.length === 2 && /[^\d\s.\/-]{3}/.test(t)), at2;
        if (!k) {
          out.push(w);
          return;
        }
        any = any || !!x;
        at2 = M[k] || (M[k] = { n: 0, d: {} });
        at2.n += w[1];
        if (x) at2.d[t] = (at2.d[t] || 0) + w[1];
      });
      if (!any) return null;
      var when = function(t) {
        return TR().tdate(t).v;
      };
      return Object.keys(M).sort().map(function(k) {
        var d = Object.keys(M[k].d);
        return [k, M[k].n].concat(d.length ? [d.sort(function(a, b) {
          return when(a) - when(b);
        }).map(function(t) {
          return [t, M[k].d[t]];
        })] : []);
      }).concat(out.sort(function(a, b) {
        return (a[0] === "") - (b[0] === "") || b[1] - a[1];
      }));
    }
    function lead(s, c) {
      var nf = wornBy(s, s.co[c]).nf || null, r, n2 = Math.min(s.n, 1e3);
      if (!nf && holds(s, "nf", { c: c })) for (r = 1; r < n2 && !nf; r++) nf = eff(val(s, r, c), BARE).nf || null;
      return nf;
    }
    function readAs(s, c) {
      if ((values(s).dv || []).some(function(d) {
        return d.c === c && d.k === "tick";
      })) {
        var yes = "", no = "", i, w;
        for (i = 1; i < Math.min(s.n, 1e3) && !(yes && no); i++) {
          w = shows(s, i, c).trim();
          if (!w) continue;
          if (TR().ttick(w)) yes = yes || w;
          else if (TR().tunticked(w)) no = no || w;
        }
        return function(t) {
          return !/\S/.test(t) ? t : TR().ttick(t) ? yes || t : TR().tunticked(t) ? no || t : t;
        };
      }
      var nf = lead(s, c), k = nf && nf.k, W = wornBy(s, s.co[c]), r, n2 = Math.min(s.n, 1e3), v;
      if (/^(dur|frac|sci)$/.test(k)) {
        v = function(t) {
          return TR().tkey({ t: t, nf: nf });
        };
        v.form = k;
        return v;
      }
      if (k !== "text") return null;
      for (r = 1; r < n2; r++) {
        v = val(s, r, c);
        if (/\S/.test(typeof v === "string" ? v : v.t || v.fm) && (eff(v, W).nf || BARE).k !== "text") return null;
      }
      return "text";
    }
    function writes(s, c) {
      var nf = lead(s, c);
      return function(t) {
        return nf ? TR().tword({ t: t, nf: nf }).t : t;
      };
    }
    var TAILED = /* @__PURE__ */ new WeakMap();
    function stood(s, c, down) {
      var K = runs(s), last = null, O = C().order, k = down ? "down" : "up", nil = O.rank("");
      var T = K || typeof addsTail !== "function" ? -1 : addsTail(s), L = T < 0 ? ofHead(s, c, "stood", K ? K.rows : void 0) : pieces(s, void 0, 1).filter(function(p) {
        return s.at[p[0]] + p[1] < T;
      }).map(function(p) {
        return inBand(s, p[0], c, p[1], Math.min(p[2], T - 1 - s.at[p[0]]), "stood", TAILED);
      });
      return L.every(function(x) {
        x = x || { a: nil, z: nil, up: true, down: true };
        if (!x.a) return true;
        var ok = x[k] && (!last || O.apart(last, x.a, !!down) <= 0);
        last = x.z;
        return ok;
      });
    }
    function filterOf(c, x) {
      x = x || {};
      if (x.dye) return x.dye.length ? { c: c, k: "dye", v: x.dye.slice() } : null;
      if (x.r) return { c: c, k: "r", r: x.r };
      if (Array.isArray(x.in)) return x.in.length ? { c: c, k: "v", v: x.in.map(String) } : null;
      var f = { c: c, k: "min" in x || "max" in x ? "bt" : "mo" }, a = f.k === "bt" ? x.min : x.from, b = f.k === "bt" ? x.max : x.to, none = function(v) {
        return v === void 0 || v === null || v === "";
      };
      if (none(a) && none(b)) return null;
      if (!none(a)) f.a = a;
      if (!none(b)) f.b = b;
      return f;
    }
    function filterAs(f) {
      if (!f) return {};
      var o = {};
      if (f.k === "v") return { in: f.v.slice() };
      if (f.k === "r") return { r: f.r };
      if (f.k === "dye") return { dye: f.v.slice() };
      if (f.k !== "bt" && f.k !== "mo") return null;
      if (f.a !== void 0) o[f.k === "bt" ? "min" : "from"] = f.a;
      if (f.b !== void 0) o[f.k === "bt" ? "max" : "to"] = f.b;
      return o;
    }
    var FIGD = /* @__PURE__ */ new WeakMap();
    function figd(s, c, rows2) {
      if (!s.own || values(s).head) return facts(s, c, rows2).fig;
      if (has(s, c)) return figures(s, c, 1) > 0;
      var l = FIGD.get(s);
      if (!l) FIGD.set(s, l = []);
      if (l[c] === void 0) l[c] = figures(s, c, 1) > 0;
      return l[c];
    }
    function sparks(s, c) {
      var L = columns(s), at2 = L.indexOf(c), g = at2 < 0 ? [0, -1] : TR().sparkAt(at2, L.length, void 0, function(j) {
        return figd(s, L[j]);
      });
      return g[1] - g[0] + 1 - (at2 >= g[0] && at2 <= g[1] ? 1 : 0);
    }
    function facts(s, c, rows2) {
      var book = COLS.get(rows2 || s);
      if (!book || rows2 && book.s !== s) {
        book = { s: rows2 ? s : 0 };
        COLS.set(rows2 || s, book);
      }
      if (book[c]) return book[c];
      var g = rows2 && rows2.sub ? rows2 : null, list = g ? g.open : rows2, cut = !list || CUTS.has(list) ? pieces(s, list) : null, own = {};
      var of = function(what) {
        if (own[what]) return own[what];
        var l = own[what] = cut ? cut.map(function(p) {
          return inBand(s, p[0], c, p[1], p[2], what, p[3], p[4]);
        }).filter(Boolean) : [WORKS[what](function(fn) {
          see(list.length);
          list.forEach(function(r) {
            fn(full(s, r, c));
          });
        })];
        if (g) l.push(WORKS[what](function(fn) {
          subcells(s, g, c).forEach(fn);
        }));
        return l;
      };
      var F2 = TR().tfact0(), S = F2.S;
      of("all").forEach(function(x) {
        var y = x.S;
        S.v += y.v;
        S.any = S.any || y.any;
        S.all = S.all && y.all;
        S.like = S.like || y.like;
        S.d = Math.max(S.d, y.d);
        S.grp = S.grp || y.grp;
        F2.lo = Math.min(F2.lo, x.lo);
        F2.hi = Math.max(F2.hi, x.hi);
        F2.big = Math.max(F2.big, x.big);
        F2.n += x.n;
        F2.tot += x.tot;
        F2.dt = F2.dt || x.dt;
      });
      F2.figs = function(n2, low) {
        var l = [];
        of("figs").forEach(function(x) {
          see(Math.min(n2, x.length));
          (x.length <= n2 ? x : low ? x.slice(0, n2) : x.slice(x.length - n2)).forEach(function(y) {
            l.push(y);
          });
        });
        return l;
      };
      F2.many = function(key) {
        var n2 = 0, L = of("many");
        see(L.length);
        for (var i = 0; i < L.length && n2 < 2; i++) n2 += L[i].get(key) || 0;
        return n2;
      };
      F2.role = function() {
        var o = { v: false, no: false };
        of("role").forEach(function(x) {
          o.v = o.v || x.v;
          o.no = o.no || x.no;
        });
        return o;
      };
      F2.fig = S.any && S.all;
      return book[c] = F2;
    }
    var SUBS = /* @__PURE__ */ new WeakMap();
    function subcells(s, p, c) {
      var book = SUBS.get(p), slot = s.co[c], F2 = c === values(s).gb.c ? null : facts(s, c), K = has(s, c) ? calc(s) : null, now = { on: !!F2 && F2.fig && !F2.dt, av: averaged(s, c), dv: JSON.stringify(dividedIn(s, c)), nf: wornBy(s, slot).nf, K: K, turn: K ? K.turn(c) : "", arr: s.bands.map(function(b) {
        return b.c[slot];
      }) }, e, off = [];
      if (!book) SUBS.set(p, book = {});
      e = book[slot];
      see(now.arr.length);
      if (e && e.on === now.on && e.av === now.av && e.dv === now.dv && now.dv === "null" && e.nf === now.nf && e.K === K && e.turn === now.turn) {
        now.arr.forEach(function(a, k) {
          if (a !== e.arr[k]) off.push([s.at[k], s.at[k] + s.bands[k].n]);
        });
        if (!off.length) return e.cells;
      } else e = null;
      now.cells = p.list.map(function(g, i) {
        return e && !off.some(function(x) {
          return g.a < x[1] && g.b > x[0];
        }) ? e.cells[i] : subcell(s, g, c, p.rows);
      });
      book[slot] = now;
      return now.cells;
    }
    var SHOWN = /* @__PURE__ */ new WeakMap();
    function columns(s, all) {
      if (all && s.og && s.og.c) return columns(next(s, { og: s.og.r ? { r: s.og.r, c: null } : null }));
      var V = values(s), had = SHOWN.get(s), out = [], span2 = {}, c, n2 = 0, H = {}, W = s.og && s.og.c ? app.shutCols(s) : null;
      if (had && had.V === V && had.og === s.og) return had.l;
      if (V.hc) {
        if (!s.own) merges(s).forEach(function(q) {
          see(1);
          if (q[3] > 1) for (var j = q[1]; j < q[1] + q[3]; j++) span2[j] = 1;
        });
        V.hc.forEach(function(c2) {
          if (!span2[c2] && n2 < s.m - 1) {
            H[c2] = 1;
            n2++;
          }
        });
      }
      for (c = 0; c < s.m; c++) if (!H[c] && !(W && W[c])) out.push(c);
      if (!out.length) {
        for (c = 0; c < s.m; c++) if (!H[c]) out.push(c);
      }
      see(s.m);
      SHOWN.set(s, { V: V, og: s.og, l: out });
      return out;
    }
    function totalIn(s, c, F2, rows2) {
      var t = TR().tsumOf(F2.S), two = t && F2.n ? dividedIn(s, c) : null, B, v;
      if (two) {
        B = body(s, 1);
        v = divSum(s, two, function(fn) {
          var A = addsUp(s), i;
          if (rows2) rows2.forEach(function(r) {
            if (!isGroup(r) && !A.has(r)) fn(r);
          });
          else for (i = B[0]; i < B[1]; i++) if (!A.has(i)) fn(i);
        });
        return v === null ? null : divided(t, v);
      }
      return t && F2.n && averaged(s, c) ? TR().ttavg(t, F2.n) : t;
    }
    function tells(s, r, c, o) {
      var q = full(s, r, c), V = values(s), B, own = !s.mg || !isUnder(s, r, c), last = !(o && o.late) && own && V.total && s.n > 1 && r === s.n - 1 && !/\S/.test(q.t), d = V.dv && ruleAt(V.dv, c);
      if (d && d.k === "tick") B = body(s);
      var x = TR().tword(q, o, last ? totalIn(s, c, facts(s, c, o && o.rows), o && o.rows) : null, !!B && own && r >= B[0] && r < B[1]);
      if (r && !q.nf && filed(s, c) && !worded(s, r, c)) x.t = figured(x.t);
      if (own && r > 1 && r === s.n - 1 && !(o && o.late) && (V.total || q.calc && app.sumRow(s) === r)) saysHow(s, c, x, x.total ? x.div ? "div" : x.avg ? "avg" : "sum" : q.calc ? divAt(s, r, c) ? "div" : TR().footOf(raw(s, r, c), c, 1, r - 1) : "");
      return x;
    }
    function saysHow(s, c, x, k) {
      var h = k && TR().thow(k === "div" ? k : k === "avg", shows(s, 0, c), x.t);
      if (h) x.how = h;
      return x;
    }
    function gsaid(s, g, c, q, o) {
      var x = TR().tword(q, o, null, false);
      return x.sub === 1 && /\S/.test(x.t) ? saysHow(s, c, x, q.dv ? "div" : q.sa ? "avg" : "sum") : x;
    }
    var PLAIN = /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i;
    var WAYS = /* @__PURE__ */ new WeakMap();
    function filed(s, c) {
      if (!s.way) return false;
      if (s.way[s.co[c]]) return true;
      if (!holds(s, "fm", { c: c })) return false;
      var had = WAYS.get(s), m;
      if (!had) WAYS.set(s, had = {});
      if (had[c] !== void 0) return had[c];
      had[c] = false;
      m = app.made(s, c);
      return had[c] = !!m && !m.own && asFigures(s, m.text, c);
    }
    function asFigures(s, text2, c) {
      return !!s.way && ((F().lex(text2) || []).some(function(t) {
        return t.k === "ref" && t.c !== c && t.c < s.m && filed(s, t.c);
      }) || !!F().farFig && F().fars(text2).some(function(x) {
        return F().farFig(x[0], x[1]);
      }));
    }
    function figured(t) {
      if (!PLAIN.test(t) || !isFinite(+t)) return t;
      var q = (+t).toFixed(4).replace(/\.?0+$/, "").split(".");
      return q[0].replace(/\B(?=(\d{3})+$)/g, ",") + (q[1] ? "." + q[1] : "");
    }
    function worded(s, r, c) {
      var x = result(s, r, c);
      return !!x && typeof x.v === "string";
    }
    function reads(s, r, c) {
      var t = String(shows(s, r, c));
      return r && s.way && filed(s, c) && !(s.wr && wornBy(s, s.co[c]).nf) && !worded(s, r, c) ? figured(t) : t;
    }
    function isUnder(s, r, c) {
      var w = under(s, r, c);
      return !!w && (w[0] !== r || w[1] !== c);
    }
    function tone(s, r, c, o) {
      var G0 = isGroup(r) ? r : null, w = !G0 && s.mg ? under(s, r, c) : null;
      if (w) {
        r = w[0];
        c = w[1];
      }
      var at1 = function(c2) {
        return G0 ? subcell(s, G0, c2, o.rows, o.late) : full(s, r, c2);
      };
      var V = values(s), L = columns(s), q = at1(c), p = partOf(s, V, G0 ? -1 : r, c, q.r, [L[0], L[L.length - 1]]), out = { part: p, bold: !!(styleOf(V)[p] || {}).b }, B = body(s), x = V.cv && !(o && o.late) && (G0 || r >= B[0] && r < B[1]) ? ruleAt(V.cv, c) : null;
      if (q.f) out.f = q.f;
      if (!x || L.indexOf(c) < 0) return out;
      var rows2 = o && (o.plan && o.plan.groups ? o.plan : o.rows), F2 = facts(s, c, rows2), R = TR(), fig = R.cvFig(q), pts = null, cv = out.cv = { k: x.k, v: fig ? fig.v : null, lo: F2.lo, hi: F2.hi, big: F2.big };
      if (x.col) cv.col = x.col;
      if (x.k === "scale" || x.k === "bars") return out;
      if (x.k === "spark") {
        var at2 = L.indexOf(c), g = R.sparkAt(at2, L.length, x.f != null && L.indexOf(x.f) >= 0 ? L.indexOf(x.f) : void 0, function(j2) {
          return figd(s, L[j2], rows2);
        });
        pts = [];
        for (var j = g[0]; j <= g[1]; j++) {
          if (j === at2) continue;
          var y = R.tfig(at1(L[j]));
          if (y) pts.push(y.v);
        }
      }
      if (x.k === "goal" && x.f != null) {
        var yg = R.tfig(at1(x.f));
        pts = yg ? [yg.v] : [];
      }
      if (x.k === "top") {
        F2["t" + x.n + (x.low || "")] = F2["t" + x.n + (x.low || "")] || [R.cvThr(x, F2.figs(x.n, x.low))];
        F2.thr = F2["t" + x.n + (x.low || "")][0];
      }
      cv.on = R.cvLit(x, F2, q, pts);
      return out;
    }
    function edges(s, r, c, o) {
      var L = columns(s), at2 = L.indexOf(c), up = o && o.up !== void 0 ? o.up : r - 1, down = o && o.down !== void 0 ? o.down : r + 1, out = {};
      var of = function(r2, c2) {
        if (r2 == null || !(r2 >= 0 && r2 < s.n) || c2 === void 0) return null;
        var w = s.mg ? under(s, r2, c2) : null;
        return w ? [w[0], w[1]] : [r2, c2];
      };
      var line2 = function(k, A, a, Z, z) {
        if (A && Z && A[0] === Z[0] && A[1] === Z[1]) {
          out[k] = null;
          return;
        }
        var e = A ? (cell(s, A[0], A[1]).bd || {})[a] : void 0;
        if (e === void 0 && Z) e = (cell(s, Z[0], Z[1]).bd || {})[z];
        if (e !== void 0) out[k] = e;
      };
      var me = of(r, c);
      line2("t", of(up, c), "b", me, "t");
      line2("b", me, "b", of(down, c), "t");
      line2("l", of(r, L[at2 - 1]), "r", me, "l");
      line2("r", me, "r", of(r, L[at2 + 1]), "l");
      return out;
    }
    var GROUPS = /* @__PURE__ */ new WeakMap(), SEEN = /* @__PURE__ */ new WeakMap();
    function showing(s, rows2) {
      var m = SEEN.get(rows2);
      if (!m || m.length !== s.n) {
        m = new Uint8Array(s.n);
        see(rows2.length);
        rows2.forEach(function(r) {
          m[r] = 1;
        });
        SEEN.set(rows2, m);
      }
      return m;
    }
    function groups(s, rows2) {
      var V = values(s), B, out = [], had = GROUPS.get(s), on, i;
      if (!V.gb || tall(s)) return out;
      if (had && had.V === V && had.rows === rows2) return had.l;
      B = body(s);
      on = rows2 ? showing(s, rows2) : null;
      see(B[1] - B[0]);
      for (i = B[0]; i < B[1]; i++) {
        var k = String(full(s, i, V.gb.c).t).trim(), g = out[out.length - 1];
        if (!g || g.key !== k) out.push(g = { a: i, b: i, key: k, n: 0, shut: false });
        g.b = i + 1;
        if (!on || on[i]) g.n++;
      }
      var sh = {};
      (V.gb.shut || []).forEach(function(t) {
        sh["~" + t] = 1;
      });
      out.forEach(function(g2) {
        g2.shut = sh["~" + g2.key] === 1;
      });
      GROUPS.set(s, { V: V, rows: rows2, l: out });
      return out;
    }
    function isGroup(r) {
      return !!r && typeof r === "object";
    }
    function subtotal(s, g, c, rows2, o) {
      return gsaid(s, g, c, subcell(s, g, c, rows2), o);
    }
    var AVGS = {};
    function averages(whose, fn) {
      if (fn) AVGS["~" + whose] = fn;
      else delete AVGS["~" + whose];
    }
    var DIVS = {};
    function divides(whose, fn) {
      if (fn) DIVS["~" + whose] = fn;
      else delete DIVS["~" + whose];
    }
    function dividedIn(s, c) {
      var fn = s.own ? DIVS["~" + s.own] : null;
      return fn && fn(s, c) || null;
    }
    function divSay(q, z) {
      var A = F().addr, say2 = function(c) {
        return "SUBTOTAL(9," + A(1, c) + ":" + A(z, c) + ")";
      };
      return "=" + (q.n !== 1 ? F().numSay(q.n) + "*" : "") + say2(q.a) + "/" + say2(q.b) + (q.m !== 1 ? "/" + F().numSay(q.m) : "");
    }
    var DIVT = /^=(?:(-?\d+(?:\.\d+)?)\*)?SUBTOTAL\(9,([A-Z]{1,3})2:([A-Z]{1,3})(\d+)\)\/SUBTOTAL\(9,([A-Z]{1,3})2:([A-Z]{1,3})(\d+)\)(?:\/(-?\d+(?:\.\d+)?))?$/;
    function divRead(t, r) {
      var x = DIVT.exec(String(t).replace(/[\s$]/g, "").toUpperCase());
      return !x || x[2] !== x[3] || x[5] !== x[6] || +x[4] !== r || +x[7] !== r ? null : { a: F().colNo(x[2]), b: F().colNo(x[5]), n: x[1] === void 0 ? 1 : +x[1], m: x[8] === void 0 ? 1 : +x[8] };
    }
    function divAt(s, r, c) {
      if (r < 2 || r !== footRow(s) || !(s.ro && s.ro[s.co[c]] || s.mk && s.mk[s.co[c]] || s.mo && s.mo[s.co[c]])) return null;
      var v = val(s, r, c);
      return isFm(v) ? divRead(fmSeen(s, v), r) : null;
    }
    function divSum(s, q, on) {
      var T = divState(s, q);
      on(T.take);
      return T.sum();
    }
    function divState(s, q) {
      var a, b, add = (ask.page.exact() || {}).add || function(x, y) {
        return (x || 0) + y;
      }, fig = function(r, c) {
        var x = full(s, r, c);
        x = /\S/.test(x.t) && !x.err ? TR().tfig(x) : null;
        return x ? x.v : null;
      };
      return { take: function(r) {
        var x = fig(r, q.a), y = fig(r, q.b);
        if (x === null || !y) return;
        a = add(a, x);
        b = add(b, y);
      }, sum: function() {
        return b ? q.n * a / b / q.m : null;
      } };
    }
    function divTotals(s, q, boxes) {
      var T = divState(s, q), K = runs(s), A = addsUp(s), i = 0, k = 0, r = boxes.length ? boxes[0][0] : 0;
      return { sum: T.sum, more: function(most) {
        for (; i < boxes.length; i++, k = 0, r = boxes[i] ? boxes[i][0] : 0) {
          if (K) {
            for (; k < K.rows.length; k++) {
              if (most-- <= 0) return false;
              if (K.rows[k] >= boxes[i][0] && K.rows[k] <= boxes[i][1] && !A.has(K.rows[k])) T.take(K.rows[k]);
            }
          } else for (; r <= boxes[i][1]; r++) {
            if (most-- <= 0) return false;
            if (!A.has(r)) T.take(r);
          }
        }
        return true;
      } };
    }
    function divHeld(s, q, r) {
      return divSum(s, q, function(fn) {
        fn(r);
      }) !== null;
    }
    function divided(o, v) {
      var most = TR().isPer(o.x || o.like.x, o.like.nf) ? 4 : 2;
      delete o.sa;
      o.dv = 1;
      o.v = v;
      for (var i = 0; i < most; i++) {
        var k = Math.pow(10, o.d);
        if (Math.abs(v * k - Math.round(v * k)) <= 1e-9) break;
        o.d++;
      }
      return o;
    }
    function averaged(s, c) {
      var fn = s.own ? AVGS["~" + s.own] : null;
      return !!(fn && fn(s, c));
    }
    function averagedIn(q, c) {
      if (Array.isArray(q.av)) return q.av.indexOf(c) >= 0;
      var fn = AVGS["~"];
      return !!(fn && fn(q, c));
    }
    function addedOf(q) {
      var V = TR().tview(q, [], { shut: [] }), out = [];
      TR().tsay(V).forEach(function(l) {
        l.forEach(function(s, j) {
          if (s.how === "sum" && out.indexOf(V.oc[j]) < 0) out.push(V.oc[j]);
        });
      });
      return out.sort(function(a, b) {
        return a - b;
      });
    }
    function averagesOf(q) {
      var out = [], m = q.rows && q.rows[0] ? q.rows[0].length : 0, c;
      for (c = 0; c < m; c++) if (averagedIn(q, c)) out.push(c);
      return out;
    }
    function subcell(s, g, c, rows2, late) {
      var R = TR(), key = c === values(s).gb.c, on = rows2 ? showing(s, rows2) : null, F2 = key || late ? null : facts(s, c), sum = null, i;
      var A = s.own && typeof addsUp === "function" ? addsUp(s) : null;
      if (A && !A.rows.length) A = null;
      if (F2 && F2.fig && !F2.dt) {
        see(g.b - g.a);
        for (i = g.a; i < g.b; i++) {
          if (on && !on[i] || A && A.has(i)) continue;
          var q = full(s, i, c);
          if (/\S/.test(q.t)) sum = R.tgadd(sum, q);
        }
      }
      var two = sum ? dividedIn(s, c) : null, v;
      if (two) {
        v = divSum(s, two, function(fn) {
          for (i = g.a; i < g.b; i++) if (!(on && !on[i]) && !(A && A.has(i))) fn(i);
        });
        sum = v === null ? null : divided(sum, v);
      } else if (sum && averaged(s, c)) R.tgavg(sum);
      return R.tgcell(g, key, sum);
    }
    var ORDERS = /* @__PURE__ */ new WeakMap();
    function asks(s, c) {
      return ask.page.grid().askOf(sorts(s, 1), c);
    }
    function kept9(s, c) {
      return ask.page.grid().kept(sorts(s, 1), c);
    }
    function byCol(s) {
      for (var c = 0; c < s.m; c++) {
        if (offer(s, c, "num", true).kind === "num") return c;
      }
      return -1;
    }
    function sorts(s, head) {
      var B = body(s, head), d = ORDERS.get(s);
      if (d && d.b0 === B[0] && d.n === B[1] - B[0]) return d;
      d = { n: B[1] - B[0], b0: B[0], at: function(i, c) {
        return under1(s, B[0] + i, c);
      }, get by() {
        return this._by === void 0 ? this._by = byCol(s) : this._by;
      }, cols: s.co.map(function(x, c) {
        var A = null;
        return { label: "", get asks() {
          return A || (A = TR().flAsks(lead(s, c)));
        }, keeps: function(f) {
          f = TR().flOf(Object.assign({}, f, { c: c }), s.m, ANYS);
          if (!f) return null;
          var ok = TR().flTest(f, f.k === "top" ? TR().flTop(f, facts(s, c).figs(f.n)) : Infinity);
          var nf = f.k === "v" || f.k === "mo" ? null : lead(s, c);
          return function(v) {
            return ok(String(nf ? TR().tkey({ t: v, nf: nf }) : v).trim());
          };
        } };
      }) };
      ORDERS.set(s, d);
      return d;
    }
    function order(s, st, memo) {
      st = st || {};
      memo = memo || {};
      var V = values(s), high = tall0(s), fl = {}, d = sorts(s, st.head), out, hr = V.hr, by = JSON.stringify(st.by || []);
      var held = !high && st.fl === void 0 && V.fr && V.fl;
      (high ? [] : st.fl || []).forEach(function(f) {
        if (f && fl[f.c] === void 0) fl[f.c] = f;
      });
      if (st.hand) hr = null;
      var dy = Object.keys(fl).filter(function(c) {
        return fl[c].k === "dye";
      }), on0 = null;
      dy.forEach(function(c) {
        var rs = dyed(s, +c, fl[c].v);
        delete fl[c];
        if (on0) {
          var h9 = new Set(rs);
          on0 = on0.filter(function(r) {
            return h9.has(r);
          });
        } else on0 = rs;
      });
      if (on0) {
        if (st.only) {
          var h8 = new Set(st.only.rows || []);
          on0 = on0.filter(function(r) {
            return h8.has(r);
          });
        }
        st = Object.assign({}, st, { only: { rows: on0 } });
      }
      out = ask.page.grid().order(d, { q: st.q, key: -1, filters: fl, only: st.only ? { rows: (st.only.rows || []).map(function(r) {
        return r - d.b0;
      }) } : null }, memo.g || (memo.g = {}));
      if (memo.found === out && memo.held === held && memo.hr === hr && memo.high === high && memo.by === by && memo.s === s) return memo.rows;
      var off = null;
      if (hr && !high || held) {
        off = new Uint8Array(s.n);
        if (held) s.bands.forEach(function(b, k) {
          if (b.x) off.set(b.x, s.at[k]);
        });
        if (hr) hr.forEach(function(r) {
          off[r] = 1;
        });
      }
      var rows2 = [];
      out.forEach(function(i) {
        if (!off || !off[i + d.b0]) rows2.push(i + d.b0);
      });
      see(out.length);
      rows2 = ordered(s, rows2, st.by);
      memo.found = out;
      memo.held = held;
      memo.hr = hr;
      memo.high = high;
      memo.by = by;
      memo.s = s;
      memo.rows = rows2;
      return rows2;
    }
    function size(s, a) {
      var p = span(s, a), v = +a.v, i, cw = s.cw, rh = s.rh;
      if (Array.isArray(a.by)) {
        cw = cw.slice();
        a.by.forEach(function(q) {
          var c = +q[0], w = +q[1];
          if (c >= 0 && c < s.m) cw[c] = w > 0 ? Math.min(60, Math.round(w * 100) / 100) : 0;
        });
        see(a.by.length);
        hit = false;
        return next(s, { cw: cw });
      }
      v = isFinite(v) && v > 0 ? Math.min(60, Math.round(v * 100) / 100) : 0;
      if (a.what !== "col" && s.lk) {
        rh = Object.assign({}, rh);
        if (!p[0]) {
          if (v) rh[0] = v;
          else delete rh[0];
        }
        see(1);
        hit = false;
        return next(s, p[1] ? { rh: rh, ra: v } : { rh: rh });
      }
      if (a.what === "col") {
        cw = cw.slice();
        for (i = p[0]; i <= p[1]; i++) cw[i] = v;
      } else {
        rh = Object.assign({}, rh);
        over(runs(s), p[0], p[1], function(i2, z) {
          for (; i2 <= z; i2++) {
            if (v) rh[i2] = v;
            else delete rh[i2];
          }
        });
      }
      see(p[1] - p[0] + 1);
      hit = false;
      return next(s, { cw: cw, rh: rh });
    }
    function said(s, r0, r1) {
      s = shown(s);
      var out = [], a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), m = s.m, r = a, c, i;
      while (r <= b) {
        var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1), part = new Array(len);
        for (i = 0; i < len; i++) part[i] = new Array(m);
        for (c = 0; c < m; c++) {
          var arr = band.c[s.co[c]];
          for (i = 0; i < len; i++) {
            var v = arr ? arr[o + i] : "";
            part[i][c] = typeof v === "string" ? v : shows(s, r + i, c);
          }
        }
        for (i = 0; i < len; i++) out.push(part[i]);
        r += len;
      }
      see((b - a + 1) * m);
      return out;
    }
    function quoted(t) {
      return /[\t\n]|^"/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    }
    function text(s, b0) {
      var b = boxOf(s, b0), out = [];
      over(runs(s), b.r0, b.r1, function(r, z) {
        for (; r <= z; r++) {
          var line2 = [];
          for (var c = b.c0; c <= b.c1; c++) line2.push(quoted(String(shows(s, r, c))));
          out.push(line2.join("	"));
        }
      });
      see((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1));
      return out.join("\n");
    }
    function letters(s, c, r0, r1) {
      s = shown(s);
      var m = 0, a = r0 == null ? 0 : whole(r0, 0, s.n - 1), b = r1 == null ? s.n - 1 : whole(r1, 0, s.n - 1), r = a, nf;
      c = whole(c, 0, s.m - 1);
      nf = holds(s, "nf", { c: c });
      var way = !nf && filed(s, c);
      while (r <= b) {
        var k = bandOf(s, r), band = s.bands[k], o = r - s.at[k], len = Math.min(band.n - o, b - r + 1), arr = band.c[s.co[c]], i, v;
        if (arr) for (i = 0; i < len; i++) {
          v = arr[o + i];
          if (nf || typeof v !== "string") v = nf ? tells(s, r + i, c).t : String(shows(s, r + i, c));
          if (way && r + i && !worded(s, r + i, c)) v = figured(v);
          if (v.length > m) m = v.length;
        }
        r += len;
      }
      see(b - a + 1);
      return m;
    }
    function fit(s, c) {
      return wide(letters(s, c));
    }
    function wide(n2) {
      return Math.max(0.5, Math.min(6, Math.round((0.3 + Math.max(0, +n2 || 0) * 0.085) * 100) / 100));
    }
    var ACTS = {
      put: put,
      look: lookOf,
      size: size,
      insert: insert,
      "delete": remove,
      move: move,
      fill: fill,
      paste: paste,
      edit: edit,
      colour: colour,
      nf: format,
      border: border,
      clear: clear,
      merge: merge,
      split: split,
      set: setting,
      cv: byValue,
      dv: listed,
      kd: kinded,
      hide: hide,
      show: show,
      group: group,
      filter: filter,
      sort: sort,
      replace: replace,
      anew: anew
    };
    var STEPS = /* @__PURE__ */ new WeakMap();
    function follow(s) {
      STEPS.set(s, { n: 0 });
      return s;
    }
    function asOne(from, to) {
      var q = STEPS.get(to), z = STEPS.get(from), n2 = z ? z.n : 0;
      while (q && q.n > n2 + 1) {
        q.j = 1;
        q = q.up;
      }
    }
    function steps(s) {
      var q = STEPS.get(s), l = [];
      while (q && q.n) {
        l.push(q);
        q = q.up;
      }
      return l.reverse();
    }
    function act(s, a) {
      var to = act0(s, a), up = to !== s && STEPS.get(s);
      if (up && !STEPS.has(to)) STEPS.set(to, { up: up, a: a, of: a.of ? STEPS.get(a.of) : null, n: up.n + 1 });
      return to;
    }
    function crosses(q, b) {
      return q[0] <= b.r1 && q[0] + q[2] > b.r0 && q[1] <= b.c1 && q[1] + q[3] > b.c0;
    }
    function within(q, b) {
      return q[0] >= b.r0 && q[0] <= b.r1 && q[1] >= b.c0 && q[1] <= b.c1;
    }
    function aimsAt(s, a) {
      var b, p, r, c;
      if (a.k === "put") return [boxOf(s, { r0: a.at && a.at[0], c0: a.at && a.at[1] })];
      if (a.k === "edit" || a.k === "merge") return a.k === "merge" ? boxes0(s, a.box, 1) : boxesOf(s, a.box);
      if (a.k === "paste") {
        p = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY });
        r = whole(a.at && a.at[0], 0, s.n - 1);
        c = whole(a.at && a.at[1], 0, s.m - 1);
        return [{ r0: r, r1: r + (p ? p.rows : 1) - 1, c0: c, c1: c + (p ? p.cells[0].length : 1) - 1 }];
      }
      if (a.k === "fill") {
        b = boxOf(s, a.from);
        p = a.to || {};
        return [+p.r1 > b.r1 ? { r0: b.r1 + 1, r1: +p.r1, c0: b.c0, c1: b.c1 } : +p.r0 < b.r0 ? { r0: +p.r0, r1: b.r0 - 1, c0: b.c0, c1: b.c1 } : +p.c1 > b.c1 ? { r0: b.r0, r1: b.r1, c0: b.c1 + 1, c1: +p.c1 } : { r0: b.r0, r1: b.r1, c0: +p.c0 || 0, c1: b.c0 - 1 }];
      }
      if (a.k === "carry" && ACTS.carry) {
        p = app.carryOf(s, a);
        return p ? [app.carryBox(p)].concat(a.copy ? [] : [p.b]) : [];
      }
      if (a.k === "lay" && a.only !== "look") return [app.layBox(app.layOf(s, a))];
      if (a.k === "slide") return [app.slideOf(s, a).box];
      return null;
    }
    function liesIn(s, a) {
      var B, L, q;
      if (!a || !fillsOf(s).length) return null;
      if (a.k === "clear") {
        if (a.what === "look") return null;
        B = boxesOf(s, a.box);
      } else B = aimsAt(s, a);
      if (!B || !B.length) return null;
      L = [];
      B.forEach(function(b) {
        lying(s, [b.r0, Math.min(s.n - 1, b.r1)], [b.c0, b.c1]).forEach(function(y) {
          L.push(y);
        });
      });
      q = L.filter(function(y) {
        return B.some(function(b) {
          return crosses(y, b);
        }) && !B.some(function(b) {
          return within(y, b);
        });
      })[0];
      if (!q || a.k === "clear" && B.some(function(b) {
        var v = val(s, b.r0, b.c0);
        return (typeof v === "string" ? v !== "" : v.t !== "" || typeof v.fm === "string") || !!takenIn(s, b.r0, b.r1, b.c0, b.c1);
      })) return null;
      return q;
    }
    function whyLies(s, a) {
      if (a && a.what === "col" && /^(move|insert|delete)$/.test(a.k)) return ask.page.cells().tornBy && fillsOf(s).length ? ask.page.cells().tornBy(s, a) : "";
      var q = liesIn(s, a);
      return q ? liesSaid(SAY.lies, q) : "";
    }
    function owner(s, a) {
      var q = liesIn(s, a);
      return q ? [q[0], q[1]] : null;
    }
    function anew(s, a) {
      var bs = boxesOf(s, a.box), to = eachIn(s, bs, function(v) {
        return isFm(v) && !v.ff && !v.fa && F().before(v.fm) ? kept(Object.assign({}, v, { fa: 1 })) : v;
      }, "fm");
      hit = to === s ? false : bs;
      return to;
    }
    function copied(s, a) {
      if ((a.k === "put" || a.k === "edit") && s.ko && !a.name && /^\s*=./.test(String(a.t)) && F().counting(String(a.t))) return SAY.places;
      var q = a.k === "fill" ? { of: s, b: boxOf(s, a.from) } : a.k === "carry" && a.copy ? app.carryOf(s, a) : a.k === "lay" && a.only !== "look" ? app.layOf(s, a) : null, r, c, v, n2 = 0;
      if (!q || !q.b || !q.of || !has(q.of)) return "";
      for (r = q.b.r0; r <= q.b.r1 && r < q.of.n; r++) for (c = q.b.c0; c <= q.b.c1 && c < q.of.m && n2 < 500; c++) {
        n2++;
        v = val(q.of, r, c);
        if (isFm(v) && !v.ff && !v.fa && F().before(v.fm)) return SAY.copied;
      }
      return "";
    }
    function roomy(s) {
      for (var t = 0, L, K, n2, m, z, s0 = s, was = null; t < 4 && !s.lk; t++) {
        L = fillsOf(s);
        if (!L.length) return s;
        K = calc(s);
        n2 = m = 0;
        if (L.length > FEWS) L = L.filter(function(p) {
          return ROOMS.some(function(b) {
            return p[0] >= b.r0 && p[0] <= b.r1 && p[1] >= b.c0 && p[1] <= b.c1;
          });
        }).slice(0, FEWS);
        L.forEach(function(p) {
          var x = K.at(p[0], p[1]), q = x && x.v && x.v.e === "#SPILL!" && x.v.q;
          if (q && (q[0] === "room" || q[0] === "foot")) {
            n2 = Math.max(n2, q[1]);
            m = Math.max(m, q[2]);
          }
        });
        if (!n2 && !m) return s;
        if (was && n2 >= was[0] && m >= was[1]) return s0;
        was = [n2, m];
        if (s.most && (s.n + n2 > s.most[0] || s.m + m > s.most[1])) return s;
        hit = [];
        z = s.most && s.n > 1 && values(s).total ? s.n - 1 : footRow(s);
        var to = z > 0 && n2 ? grown(taking(insert(s, { what: "row", at: z, n: n2 }), [z, n2]), 0, s.m + m) : grown(s, s.n + n2, s.m + m);
        if (z > 0 && n2) hit = null;
        carry2(s, to);
        s = to;
      }
      return s;
    }
    function seated(s) {
      fillsOf(s).filter(function(p) {
        return ROOMS.some(function(b) {
          return p[0] >= b.r0 && p[0] <= b.r1 && p[1] >= b.c0 && p[1] <= b.c1;
        });
      }).slice(0, FEWS).forEach(function(p) {
        var c = p[1], x, w, l, ko, i;
        if (!s.ko) return;
        x = calc(s).at(p[0], c);
        w = x && (x.box || x.v && x.v.size || [1, 1])[1];
        if (!(w > 1)) return;
        if (c + w > s.m) {
          if (s.most && c + w > s.most[1]) return;
          s = grown(s, 0, c + w);
          if (!s.ko) return;
        }
        l = s.co.slice(c, c + w);
        i = s.ko.indexOf(l[0]);
        if (l.every(function(y, j) {
          return s.ko[i + j] === y;
        })) return;
        ko = s.ko.filter(function(y) {
          return y === l[0] || l.indexOf(y) < 0;
        });
        Array.prototype.splice.apply(ko, [ko.indexOf(l[0]) + 1, 0].concat(l.slice(1)));
        s = settled(s, ko);
      });
      return s;
    }
    var FEWS = 500, ROOMS = [];
    function roomed(s) {
      if (!fillsOf(s).length) return s;
      ROOMS = [{ r0: 0, r1: s.n, c0: 0, c1: s.m }];
      hit = null;
      var to = roomy(s);
      hit = null;
      return to;
    }
    function act0(s, a) {
      if (a && a.k === "room") return s.lk ? s : roomed(s);
      if (!a || !Object.prototype.hasOwnProperty.call(ACTS, a.k) || s.lk && whyLooks(s, a) || whyLies(s, a)) return s;
      ROOMS = [];
      if (a.apart && TAKESAPART[a.k] && why(s, a)) return s;
      var to = act1(a.apart && TAKESAPART[a.k] ? asunder(s) : s, a);
      return to === s || a.hold ? to : roomy(to.ko ? seated(to) : to);
    }
    function act1(s, a) {
      if (s.lk && ask.page.cells().grows && ask.page.cells().grows(s, a) !== null) return ask.page.cells().gained(s, a);
      hit = null;
      var T = footed(s, a);
      if (T) {
        if (!T.a) return s;
        if (T.s !== s) carry2(s, T.s);
        s = T.s;
        a = T.a;
      }
      var to = noting(s, ACTS[a.k](s, a), a);
      if (T && T.off && to !== s) {
        carry2(s, to);
        to = setting(to, { v: { total: 0 } });
      }
      if (T && T.foot && to !== s && has(s)) {
        carry2(s, to);
        to = standing(s, to);
      }
      if (T && T.grew && to !== s) {
        carry2(s, to);
        to = taking(to, T.grew);
      }
      if (to !== s) {
        var U = summing(s, to, a) || turning(s, to);
        if (U) {
          carry2(s, to);
          hit = U.hit;
          carry2(to, U.s);
          return U.s;
        }
        ROOMS = hit || [{ r0: 0, r1: to.n, c0: 0, c1: to.m }];
        carry2(s, to);
        if (hit === false && ORDERS.has(s)) ORDERS.set(to, ORDERS.get(s));
      }
      return to;
    }
    function footed(s, a) {
      var z = s.n - 1;
      if (z < 1 || !s.own || !values(s).total) return null;
      var row = a.what !== "col", p, n2, r, h, b;
      if (a.k === "insert" && row) {
        r = whole(a.at, 0, s.n);
        if (r < z) return null;
        n2 = whole(a.n == null ? 1 : a.n, 1, ANY);
        return { s: s, a: Object.assign({}, a, { at: z }), grew: [z, n2] };
      }
      if (a.k === "move" && row) {
        p = span(s, a);
        return p[1] === z ? { s: s, a: null } : whole(a.at, 0, s.n) > z ? { s: s, a: Object.assign({}, a, { at: z }) } : null;
      }
      if (a.k === "delete" && row) {
        p = span(s, a);
        return p[1] === z && p[0] > 0 ? { s: s, a: a, off: 1 } : null;
      }
      if (a.k === "fill") {
        b = boxOf(s, a.from);
        if (!a.to || !(+a.to.r1 > b.r1) || +a.to.r1 < z) return null;
        return b.r1 >= z - 1 ? { s: s, a: null } : { s: s, a: Object.assign({}, a, { to: Object.assign({}, a.to, { r1: z - 1 }) }) };
      }
      if (a.k === "paste") {
        p = ask.page.grid().paste([], 0, 0, a.text, { rows: ANY, cols: ANY });
        r = whole(a.at && a.at[0], 0, z);
        h = p ? p.rows : 1;
        b = places1(s, runs(s), r, h);
      } else if (a.k === "carry" && ACTS.carry) {
        p = app.carryOf(s, a);
        if (!p || app.whyCarry(s, a)) return null;
        h = p.h * p.x;
        r = p.r;
        b = p.D;
      } else if (a.k === "lay") {
        p = app.layOf(s, a);
        if (app.whyLay(s, a)) return null;
        h = p.Hn;
        r = p.r;
        b = p.D;
        if (a.only === "look") return (b ? b[h - 1] : r + h - 1) > z ? { s: s, a: null } : null;
      } else if (a.k === "slide" && row) {
        n2 = a.n > 0 ? whole(a.n, 1, ANY) : 0;
        return { s: n2 ? taking(insert(s, { what: "row", at: z, n: n2 }), [z, n2]) : s, a: a, foot: 1 };
      } else return null;
      if (h < 2 || (b ? b[h - 1] : r + h - 1) < z) return null;
      n2 = b ? b.filter(function(y) {
        return y >= z;
      }).length : r + h - z;
      p = insert(s, { what: "row", at: z, n: n2 });
      return { s: taking(p, [z, n2]), a: a };
    }
    function footRow(s) {
      return s.own && s.n > 1 && values(s).total ? s.n - 1 : -1;
    }
    var ADDS = /* @__PURE__ */ new WeakMap(), ADDW = /* @__PURE__ */ new WeakMap(), ADDF = /* @__PURE__ */ new WeakMap(), ADDK = /* @__PURE__ */ new WeakMap(), ADDB = /* @__PURE__ */ new WeakMap(), ADDNO = { rows: [], bare: [], held: [], has: function() {
      return false;
    } };
    function addWord(t) {
      var IN = ask.page.ingest();
      return t.length > 2 && /tot|sum|ove/i.test(t) && !!(IN && IN.totalWord && IN.totalWord(t));
    }
    function addWords(s, k) {
      var b = s.bands[k], had = ADDK.get(b.c), out, any = false;
      if (had) return had;
      out = {};
      s.co.forEach(function(slot) {
        if (s.ro && s.ro[slot]) return;
        var a = b.c[slot], l, i, v;
        if (!a) return;
        l = ADDW.get(a);
        if (!l) {
          l = [];
          see(a.length);
          for (i = 0; i < a.length; i++) {
            v = a[i];
            if (typeof v !== "string") v = v.t;
            if (v && addWord(v)) l.push(i);
          }
          ADDW.set(a, l);
        }
        l.forEach(function(i2) {
          out[i2] = 1;
          any = true;
        });
      });
      return any ? Object.keys(out).map(Number) : [];
    }
    function addText(t, r, c) {
      var m = /^=\s*(SUM|SUBTOTAL|AVERAGE|COUNT|COUNTA|MEDIAN|MIN|MAX)\s*\(([^()]*)\)\s*$/i.exec(t), l, way = "", a, i, q;
      if (!m) return "";
      l = m[2].split(",");
      way = m[1].toUpperCase();
      if (way === "SUBTOTAL") {
        q = l.shift().trim();
        if (!/^\d{1,3}$/.test(q)) return "";
        way = +q % 100 === 9 ? "SUM" : "AGG";
      }
      if (!l.length) return "";
      a = F().colAZ(c);
      for (i = 0; i < l.length; i++) {
        q = /^\s*\$?([A-Z]{1,3})\$?(\d+)\s*(?::\s*\$?([A-Z]{1,3})\$?(\d+)\s*)?$/i.exec(l[i]);
        if (!q || q[1].toUpperCase() !== a || q[3] && q[3].toUpperCase() !== a || !(+q[2] >= 1 && +q[2] <= r) || q[4] && !(+q[4] >= 1 && +q[4] <= r)) return "";
      }
      return way === "SUM" ? "sum" : "agg";
    }
    function addSums(s) {
      var had = ADDB.get(s), out = {};
      if (had) return had;
      ADDB.set(s, out);
      var low = (s.low || 0) + 1, z = footRow(s);
      var mark = s.tr.length ? s.tr[s.tr.length - 1] : null, still = !s.ko && s.tr.every(function(x) {
        return x.rows && !x.cols && !x.kcols;
      });
      s.co.forEach(function(slot, c) {
        if (s.ro && s.ro[slot] || !holds(s, "fm", { c: c })) return;
        var me = F().colAZ(c);
        s.bands.forEach(function(b, k) {
          var a = b.c[slot], at2 = s.at[k], e, i, v, q;
          if (!a) return;
          e = ADDF.get(a);
          if (!e || e.at !== at2 || e.c !== c || e.mark !== mark || e.ko !== s.ko) {
            e = { at: at2, c: c, mark: mark, ko: s.ko, l: [] };
            see(a.length);
            for (i = 0; i < a.length; i++) {
              v = a[i];
              if (typeof v === "string" || typeof v.fm !== "string" || v.ff || !(q = /^=\s*(?:SUM|SUBTOTAL)\s*\((?:\s*\d+\s*,)?\s*\$?([A-Z]{1,3})/i.exec(v.fm))) continue;
              if (still && !(v.sh && v.sh[1]) && q[1].toUpperCase() !== me) continue;
              if (addText(fmSeen(s, v), at2 + i, c) === "sum") e.l.push(i);
            }
            ADDF.set(a, e);
          }
          e.l.forEach(function(i2) {
            var r = at2 + i2;
            if (r >= low && r !== z) (out[r] = out[r] || []).push(c);
          });
        });
      });
      return out;
    }
    function addAlone(s, r, cols2) {
      for (var c = 0, v, w; c < s.m; c++) {
        see(1);
        if (cols2.indexOf(c) >= 0 || s.ro && s.ro[s.co[c]]) continue;
        v = val(s, r, c);
        if (isFm(v)) {
          if (!addText(fmSeen(s, v), r, c)) return false;
          continue;
        }
        if (/\S/.test(typeof v === "string" ? v : v.t)) return false;
        if (!TWIN.has(s) && lies(s, r, c) && /\S/.test(shows(s, r, c))) return false;
        w = s.mg ? says1(s, r, c) : null;
        if (w && w[0] !== r && /\S/.test(shows(s, w[0], w[1]))) return false;
      }
      return true;
    }
    var ADDING = /* @__PURE__ */ new Set(), ADDL = /* @__PURE__ */ new WeakMap();
    function addsLoose(s) {
      var had = ADDL.get(s);
      if (had === void 0) ADDL.set(s, had = !!s.own && !s.all && !s.lead && has(s) && !TWIN.has(s) && !!(s.mg || fillsOf(s).length) && Object.keys(addSums(s)).length > 0);
      return had;
    }
    function addsUp(s) {
      if (ADDING.has(s)) return ADDNO;
      var had = ADDS.get(s), K, out, z;
      if (had && had.fixed) return had;
      K = addsLoose(s) ? worker(s) : null;
      if (had && (!K || had.said === K.mark())) return had;
      if (!K) return addsFind(s);
      ADDING.add(s);
      try {
        out = Object.assign({}, addsFind(s));
      } finally {
        ADDING.delete(s);
      }
      z = footRow(s);
      if (z > 0 && !(had && same(had.rows, out.rows))) K.touch([{ r0: z, r1: z, c0: 0, c1: s.m - 1 }]);
      out.said = K.mark();
      ADDS.set(s, out);
      return out;
    }
    function addNames(s) {
      var IN = ask.page.ingest(), P = IN && IN.page, h = s.low || 0, out = [], open2 = s.bands.map(function(b, k) {
        return k;
      }).filter(function(k) {
        return !ADDK.has(s.bands[k].c);
      }), norm = function(t) {
        return String(t).toLowerCase().replace(/\s+/g, " ").trim();
      };
      if (!P || !P.sameLine || !open2.length) return out;
      var ks = s.co.map(function(x, c) {
        return c;
      }).filter(function(c) {
        return !(s.ro && s.ro[s.co[c]]);
      }), words2 = function(r2) {
        return ks.map(function(c) {
          return shows(s, r2, c);
        });
      }, H = words2(h), on = ks.filter(function(c, i2) {
        return norm(H[i2]);
      }), was = s.said && !P.sameLine(H, s.said) ? s.said : null;
      if (on.length < 2) return out;
      var find2 = function(c, w) {
        open2.forEach(function(k) {
          var a = s.bands[k].c[s.co[c]], i2, v, r2;
          if (!a) return;
          see(a.length);
          for (i2 = 0; i2 < a.length; i2++) {
            v = a[i2];
            v = typeof v === "string" ? v : v.t;
            if (!v || !w[norm(v)]) continue;
            r2 = s.at[k] + i2;
            if (r2 > h && out.indexOf(r2) < 0 && (v = words2(r2)) && (H.every(function(t, j) {
              return norm(t) === norm(v[j]);
            }) || was && P.sameLine(v, was))) out.push(r2);
          }
        });
      }, w1 = {}, i, rest = [], r;
      w1[norm(H[ks.indexOf(on[0])])] = 1;
      find2(on[0], w1);
      if (was) {
        was.names.forEach(function(t) {
          w1[t] = 1;
        });
        for (i = 0; i < ks.length && i < 12 && !out.length; i++) find2(ks[i], w1);
      }
      if (out.length && !s.said) {
        for (r = h + 1; r < s.n && rest.length < 200; r++) if (out.indexOf(r) < 0) {
          i = words2(r);
          if (i.some(Boolean)) rest.push(i);
        }
        if (!P.saysNames(H, rest, rest)) return [];
      }
      return out;
    }
    function addsFind(s) {
      if (!s.own || s.lead || s.all || s.n < 2 || !ask.page.ingest()) return ADDNO;
      var on = {}, bare1 = [], held = [], low = (s.low || 0) + 1, z = footRow(s), S = addSums(s), out;
      s.bands.forEach(function(b, k) {
        addWords(s, k).forEach(function(i) {
          var r = s.at[k] + i;
          if (r >= low && r !== z) on[r] = 1;
        });
      });
      addNames(s).forEach(function(r) {
        if (r !== z) on[r] = 1;
      });
      merges(s).forEach(function(q) {
        if (q[2] < 2 || q[0] < low || !addWord(String(shows(s, q[0], q[1])))) return;
        for (var r = q[0]; r < q[0] + q[2]; r++) if (r !== z) on[r] = 1;
      });
      Object.keys(S).forEach(function(r) {
        r = +r;
        if (on[r]) return;
        if (!s.sums0 && addAlone(s, r, S[r])) {
          on[r] = 1;
          bare1.push(r);
        } else held.push(r);
      });
      var from = 0;
      held = held.filter(function(r, i) {
        if (i && held[i - 1] !== r - 1) from = i;
        return held[from + 4] !== held[from] + 4;
      });
      out = Object.keys(on).map(Number);
      if (!out.length && !held.length) {
        ADDS.set(s, ADDNO);
        return ADDNO;
      }
      see(out.length);
      ADDS.set(s, out = { rows: out, bare: bare1, held: held, has: function(r) {
        return on[r] === 1;
      } });
      return out;
    }
    function addsTail(s) {
      if (!s.own) return -1;
      var A = addsUp(s), B = body(s, 1), r = B[1] - 1, at2 = -1;
      if (!A.rows.length) return -1;
      var blank2 = function(r2) {
        for (var c = 0; c < s.m; c++) {
          see(1);
          if (app.stands(s, r2, c)) return false;
        }
        return true;
      };
      for (; r >= B[0]; r--) if (A.has(r)) at2 = r;
      else if (!blank2(r)) break;
      return at2;
    }
    function addsAlike(a, b) {
      return same(addsUp(a).rows, addsUp(b).rows);
    }
    function addsHeld(s) {
      if (!s.own || s.all || !has(s) || !Object.keys(addSums(s)).length) return [];
      return addsUp(s).held.map(function(r) {
        return { r: r, own: !addAlone(s, r, addSums(s)[r]) };
      });
    }
    function addsKnown(s, rows2) {
      var by = s.bands.map(function() {
        return [];
      });
      rows2.forEach(function(r) {
        var k = bandOf(s, r);
        by[k].push(r - s.at[k]);
      });
      s.bands.forEach(function(b, k) {
        if (!ADDK.has(b.c)) ADDK.set(b.c, by[k]);
      });
      return s;
    }
    function addsKept(s, counted2) {
      if (!s || !s.own || s.all || !counted2 || !has(s) || s.sums0) return s;
      var S = addSums(s), l = Object.keys(S);
      return !l.length ? s : next(s, l.some(function(r) {
        return addAlone(s, +r, S[r]);
      }) ? { sums0: 1, sums1: 1 } : { sums1: 1 });
    }
    function addsSaid(s) {
      if (s.lead) return s.own && !s.all && s.low && has(s) ? addsUp(next(s, { lead: 0, low: 0 })).bare.filter(function(r) {
        return r < s.low;
      }) : null;
      var A = addsUp(s);
      return A.bare.length ? A.bare : !s.own || s.all || s.sums0 || s.sums1 || !has(s) || !Object.keys(addSums(s)).length ? null : [];
    }
    function addsTo(s, to, rows2) {
      var A = addsUp(s), on = {}, out;
      if (!A.rows.length) {
        if (!A.held.length) ADDS.set(to, Object.assign({}, ADDNO, { fixed: 1 }));
        return;
      }
      rows2.forEach(function(r, i) {
        if (A.has(r)) on[i + 1] = 1;
      });
      see(rows2.length);
      out = Object.keys(on).map(Number);
      ADDS.set(to, { rows: out, bare: [], held: [], fixed: 1, has: function(r) {
        return on[r] === 1;
      } });
    }
    var FIRSTS = { put: 1, edit: 1, paste: 1, fill: 1, carry: 1, lay: 1 };
    function summing(s, to, a) {
      var z = footRow(to), g = null, hits = [], c, c1, t, now, was, auto, p, r;
      if (z < 1 || !FIRSTS[a.k]) return null;
      c = a.k === "put" ? whole(a.at && a.at[1], 0, s.m - 1) : 0;
      c1 = a.k === "put" ? c : to.m - 1;
      for (; c <= c1; c++) {
        t = String(raw(to, z, c)).trim();
        p = F().addr(1, c) + ":" + F().addr(z - 1, c);
        auto = "=" + (runs(to) ? "SUBTOTAL(9," : "SUM(") + p + ")";
        if (t && t !== auto || app.isOwn(to, c) || to.ro && to.ro[to.co[c]]) continue;
        now = figures(to, c, 0.9);
        was = c < s.m && s.n > 1 ? figures(s, c, 0) : 0;
        if (t ? figures(to, c, 0) || !was : !now || was || String(c < s.m && footRow(s) > 0 ? raw(s, footRow(s), c) : "").trim()) continue;
        if (!t) {
          for (r = 1; r < Math.min(z, 50) && !/^0\d/.test(shows(to, r, c)); ) r++;
          if (r < Math.min(z, 50)) continue;
        }
        g = g || open(to);
        set(g, z, c, typed2(t ? "" : auto, wears(val(to, z, c)), to));
        hits.push({ r0: z, r1: z, c0: c, c1: c });
      }
      return g ? { s: done(g), hit: hits } : null;
    }
    var PUTS = { nf: 1, clear: 1, carry: 1, fill: 1, lay: 1 };
    function wornPer(s, c) {
      var nf = wornBy(s, s.co[c]).nf;
      return !!nf && nf.k === "pct";
    }
    function ownForms(s, c) {
      return s.ct[KINDS.indexOf("nf")][s.co[c]] > 0;
    }
    function allPer(s, c) {
      var B = body(s, 1), r, v, x, per = wornPer(s, c), any = false, bare = true;
      if (!ownForms(s, c)) return per;
      for (r = Math.max(1, B[0]); r < B[1]; r++) {
        v = val(s, r, c);
        x = typeof v === "string" || v.nf === void 0 ? per : !!v.nf && v.nf.k === "pct";
        if (typeof v === "string" ? !/\S/.test(v) : !/\S/.test(v.t || "") && !v.fm) {
          bare = bare && x;
          continue;
        }
        any = true;
        if (!x) return false;
      }
      return any || bare;
    }
    function noting(s, to, a) {
      var tn = null, put1 = function(c, on) {
        var x = to.co[c];
        if (on && c < s.m && wornPer(s, c) && !ownForms(s, c) || s.ro && s.ro[x] && !s.lk) return;
        tn = tn || Object.assign({}, to.tn);
        tn[x] = on ? 1 : 0;
      }, full2 = function(b2) {
        return b2.r0 === 0 && b2.r1 >= s.n - 1;
      }, each = function(b2, fn) {
        for (var c = b2.c0; c <= b2.c1; c++) fn(c);
      }, q, b, n2;
      if (to === s || a.k === "nf" && a.nf && a.nf.k === void 0 || !PUTS[a.k] || runs(s) && !s.lk) return to;
      if (a.k === "nf" || a.k === "clear" && a.what !== "words") {
        n2 = !!a.box && a.box.all === "col";
        boxesOf(s, a.box).filter(function(x) {
          return n2 || full2(x);
        }).forEach(function(x) {
          each(x, function(c) {
            put1(c, allPer(to, c));
          });
        });
      } else if (a.k === "carry") {
        q = app.carryOf(s, a);
        b = app.carryBox(q);
        if (!a.copy && full2(q.b)) each(q.b, function(c) {
          put1(c, false);
        });
        if (full2(b)) each(b, function(c) {
          put1(c, allPer(to, c));
        });
      } else if (a.k === "lay" && a.only !== "words") {
        b = app.layBox(app.layOf(s, a));
        if (full2(b)) each(b, function(c) {
          put1(c, allPer(to, c));
        });
      } else if (a.k === "fill") {
        q = boxOf(s, a.from);
        if (full2(q)) {
          for (n2 = 0; n2 < to.m; n2++) if (n2 > q.c1 && n2 <= +(a.to || {}).c1 || n2 < q.c0 && n2 >= +(a.to || {}).c0) put1(n2, allPer(to, n2));
        }
      }
      return tn ? next(to, { tn: tn }) : to;
    }
    function turning(s, to) {
      var z = footRow(to), z0 = footRow(s), g = null, hits = [], c, c0, t, k;
      if (z < 2 || z0 < 0 || to.tn === s.tn) return null;
      for (c = 0; c < to.m; c++) {
        t = String(raw(to, z, c));
        k = TR().footOf(t, c, 1, z - 1);
        c0 = k ? s.co.indexOf(to.co[c]) : -1;
        if (c0 < 0 || (to.tn || {})[to.co[c]] === (s.tn || {})[to.co[c]] || TR().footOf(raw(s, z0, c0), c0, 1, z0 - 1) !== k || averaged(s, c0) !== (k === "avg") || averaged(to, c) === (k === "avg")) continue;
        g = g || open(to);
        set(g, z, c, typed2(TR().footAs(t, k === "avg" ? "sum" : "avg"), wears(val(to, z, c)), to));
        hits.push({ r0: z, r1: z, c0: c, c1: c });
      }
      return g ? { s: done(g), hit: hits } : null;
    }
    function perNoted(s, on) {
      var tn = null;
      s.co.forEach(function(x) {
        var v = on(x);
        if (v === 0 || v === 1) (tn = tn || Object.assign({}, s.tn))[x] = v;
      });
      if (!tn) return s;
      var to = next(s, { tn: tn }), T = turning(s, to);
      return T ? T.s : to;
    }
    function sumsUnits(s, t) {
      if (s.ko && F().counting(t)) return true;
      if (!s.own || !/\b(SUM|SUBTOTAL|AVERAGE|MIN|MAX|COUNT|MEDIAN|PRODUCT|LARGE|SMALL|RANK|MODE|STDEV|VAR|PERCENTILE|QUARTILE|AGGREGATE|D(?:SUM|COUNT|AVERAGE|MAX|MIN|GET)|HARMEAN|TRIMMEAN|AVEDEV|DEVSQ|SKEW|KURT|PERCENTRANK|CORREL|PEARSON|RSQ|SLOPE|INTERCEPT|STEYX|FORECAST|COVAR|XNPV|XIRR|MIRR|FVSCHEDULE|GCD|LCM|SERIESSUM)/i.test(t)) return false;
      var m, R = /\$?([A-Z]{1,3})\$?\d*:\$?([A-Z]{1,3})\$?\d*/gi, no = function(w2) {
        return w2.toUpperCase().split("").reduce(function(n3, x) {
          return n3 * 26 + x.charCodeAt(0) - 64;
        }, 0) - 1;
      }, c;
      while (m = R.exec(t)) for (c = no(m[1]); c <= Math.min(no(m[2]), s.m - 1); c++) {
        var n2 = 0, w = 0, by = {};
        ofHead(s, c, "kin").forEach(function(x) {
          if (x) {
            n2 += x.n;
            w += x.w;
            app.meet(by, x.by);
          }
        });
        if (app.agreed(by, w, n2)) return true;
      }
      return false;
    }
    function figures(s, c, most) {
      var n2 = 0, w = 0, by = {}, e;
      ofHead(s, c, "kin").forEach(function(x) {
        if (x) {
          n2 += x.n;
          w += x.w;
          app.meet(by, x.by);
        }
      });
      e = s.own ? app.agreed(by, w, n2) : null;
      if (e) n2 += e.n;
      return n2 >= w * most ? n2 : 0;
    }
    function footTyped(was, s) {
      var z = footRow(s), y = footRow(was), c;
      if (z < 0 || y < 0 || was === s) return false;
      for (c = 0; c < s.m; c++) if (TR().tnum(raw(s, z, c)) && !(c < was.m && raw(was, y, c) === raw(s, z, c))) return true;
      return false;
    }
    function taking(s, q) {
      if (!has(s)) return s;
      var g = null, r = s.n - 1, c, v, t;
      for (c = 0; c < s.m; c++) {
        v = val(s, r, c);
        see(1);
        if (!isFm(v)) continue;
        t = F().grown(fmSeen(s, v), q[0] - 1, q[1]);
        if (t !== null) {
          g = g || open(s);
          set(g, r, c, typed2(t, wears(v), s, v));
        }
      }
      return g ? done(g) : s;
    }
    function standing(s, to) {
      var g = open(to), r = s.n - 1, c, v;
      for (c = 0; c < s.m; c++) {
        v = val(s, r, c);
        see(1);
        if (isFm(v)) set(g, r, c, typed2(fmSeen(s, v), wears(v), to, v));
      }
      return done(g);
    }
    var DRESSES = { look: 1, colour: 1, nf: 1, border: 1, cv: 1, set: 1, size: 1, filter: 1 }, ONCOLS = { hide: 1, show: 1, move: 1 }, PUTAWAY = { tie: 1, untie: 1, fold: 1 };
    function whyLooks(s, a) {
      if (s.gt && a.k !== "size" && !a.name && (DRESSES[a.k] || a.k === "clear" || ONCOLS[a.k]) && !app.onMade(s, a)) return app.GROW.table;
      if (s.lk && a.rows && (DRESSES[a.k] || a.k === "clear")) return SAY.rowLook;
      if (!s.lk || DRESSES[a.k] || PUTAWAY[a.k] || a.k === "clear" && a.what === "look" || ONCOLS[a.k] && a.what !== "row" || a.k === "put" && a.name && Array.isArray(a.at) && a.at[0] === 0 || a.k === "carry" && Array.isArray(a.from) && a.from.length > 1) return "";
      var y = ask.page.cells().grows ? ask.page.cells().grows(s, a) : null;
      return y !== null ? y : a.k === "hide" ? SAY.oneRow : s.lk;
    }
    function looks(s, why1) {
      return why1 === void 0 ? s.lk || "" : next(s, { lk: String(why1 || "") });
    }
    var WRITES = { put: 1, edit: 1, look: 1, colour: 1, nf: 1, border: 1, clear: 1, merge: 1, fill: 1, paste: 1, carry: 1, lay: 1, cv: 1, dv: 1, once: 0, trim: 1, caps: 1, parts: 1, gaps: 1, alike: 1 };
    function onWorked(s, a) {
      if (!s.ro || !WRITES[a.k] || s.lk || a.own && a.k === "put" && a.at[0] === footRow(s)) return false;
      var hit1 = function(c0, c1) {
        for (var c = Math.max(0, c0); c <= c1 && c < s.m; c++) if (s.ro[s.co[c]]) return true;
        return false;
      }, at2 = function(b) {
        return Array.isArray(b) && typeof b[0] === "number" ? hit1(b[1], b[1]) : [].concat(b || []).some(function(x) {
          x = boxOf(s, x);
          return hit1(x.c0, x.c1);
        });
      };
      return Array.isArray(a.cols) ? a.cols.some(function(c) {
        return hit1(c, c);
      }) : a.k === "put" || a.k === "paste" ? at2(a.at) : at2(a.k === "fill" || a.k === "carry" || a.k === "lay" ? Array.isArray(a.to) ? [a.to] : a.to : a.box) || a.k === "carry" && !a.copy && at2(a.from);
    }
    function why(s, a) {
      a = a || {};
      if (a.apart && TAKESAPART[a.k]) s = asunder(s);
      if (s.lk) {
        var no = whyLooks(s, a);
        if (no) return no;
      }
      if (onWorked(s, a)) return SAY.worked;
      no = whyLies(s, a);
      if (no) return no;
      if (a.k === "delete") {
        var p = span(s, a);
        return (a.what !== "col" && runs(s) ? runs(s).many(p[0], p[1]) : p[1] - p[0] + 1) >= p[2] ? SAY.least : "";
      }
      if ((a.k === "move" || a.k === "fill" || a.k === "lay") && (footed(s, a) || {}).a === null) return SAY.foot;
      if (a.k === "move") {
        var v = span(s, a), at2 = whole(a.at, 0, v[2]);
        return at2 >= v[0] && at2 <= v[1] + 1 ? "" : torn(s, a.what, v[0], v[1], at2) ? SAY.merged : a.what !== "col" && apartBy(s, v[0], v[1]) ? SAY.left : "";
      }
      if (a.k === "merge") return whyMerge(s, a);
      if (a.k === "colour") return fillOf(a.fill) === null ? SAY.colour : "";
      if (a.k === "border") return edgeNow(a) === void 0 ? SAY.colour : "";
      if (a.k === "nf") return whyFormat(a);
      if (a.k === "hide") return whyHide(s, a);
      if (a.k === "tie") return app.whyTie(s, a);
      if (a.k === "untie") return app.tiesIn(s, a).length ? "" : SAY.untie;
      if (a.k === "fold") return app.whyFold(s, a);
      if (a.k === "sort" || a.k === "group") return whySort(s, a);
      if (a.k === "filter") return whyFilter(s, a);
      if (a.k === "dv") return a.rule && a.rule.k === "list" && a.rule.v && !a.rule.v.some(function(t2) {
        return /\S/.test(String(t2));
      }) ? SAY.list : "";
      if (a.k === "fill") {
        var f = boxOf(s, a.from), t = a.to || {}, tall02 = +t.r1 > f.r1 || +t.r0 < f.r0;
        return fillsOver(s, f, tall02, tall02 ? Math.min(f.r0, +t.r0 || 0) : Math.min(f.c0, +t.c0 || 0), tall02 ? Math.max(f.r1, +t.r1 || 0) : Math.max(f.c1, +t.c1 || 0)) ? SAY.merged : "";
      }
      if (a.k === "paste") return pastesUnder(s, a) ? SAY.under : "";
      if (a.k === "carry" && ACTS.carry) return app.whyCarry(s, a);
      if (a.k === "lay") return app.whyLay(s, a);
      if (a.k === "slide") return app.whySlide((footed(s, a) || { s: s }).s, a);
      if (TIDIES[a.k]) return app.whyTidy(s, a);
      return "";
    }
    return {
      BAND: BAND,
      ANY: ANY,
      ANYS: ANYS,
      SRC: SRC,
      see: see,
      whole: whole,
      flat: flat2,
      words: words,
      isFm: isFm,
      kinds: kinds,
      tally: tally,
      counts: counts,
      kept: kept,
      wears: wears,
      BARE: BARE,
      MOST: MOST,
      wornBy: wornBy,
      eff: eff,
      same: same,
      clad: clad,
      typed: typed2,
      plain: plain,
      inches: inches,
      places: places,
      noughts: noughts,
      isSheet: isSheet,
      make: make,
      next: next,
      sheet: sheet,
      inOrder: inOrder,
      more: more,
      spelled: spelled,
      blank: blank,
      bandOf: bandOf,
      val: val,
      runsTo: runsTo,
      whereTo: whereTo,
      koOf: koOf,
      toKept: toKept,
      fmSeen: fmSeen,
      fmOf: fmOf,
      moved: moved,
      reread: reread,
      rows: rows,
      cols: cols,
      powered: powered,
      figuresOf: figuresOf,
      waysSaid: waysSaid,
      cell: cell,
      raw: raw,
      look: look,
      width: width,
      height: height,
      heightsOf: heightsOf,
      holds: holds,
      has: has,
      colId: colId,
      rich: rich,
      through: through,
      reach: reach,
      hiddenGo: hiddenGo,
      merges: merges,
      under: under,
      values: values,
      CALC: CALC,
      TWIN: TWIN,
      fillsOf: fillsOf,
      lies: lies,
      spill: spill,
      lying: lying,
      shown: shown,
      source: source,
      footOver: footOver,
      leftOut: leftOut,
      calc: calc,
      thrown: thrown,
      carry: carry2,
      result: result,
      area: area,
      otherwise: otherwise,
      shows: shows,
      reaches: reaches,
      table: table,
      select: select,
      box: box,
      pIns: pIns,
      pDel: pDel,
      pMov: pMov,
      went: went,
      shifts: shifts,
      rowNow: rowNow,
      among: among,
      trOf: trOf,
      knit: knit,
      rowsDone: rowsDone,
      wider: wider,
      settled: settled,
      insert: insert,
      span: span,
      remove: remove,
      move: move,
      grown: grown,
      open: open,
      set: set,
      done: done,
      boxOf: boxOf,
      meets: meets,
      boxesOf: boxesOf,
      boxes0: boxes0,
      body: body,
      runs: runs,
      over: over,
      places1: places1,
      apartBy: apartBy,
      marked: marked,
      partOf: partOf,
      styleOf: styleOf,
      inside: inside,
      byTotal: byTotal,
      ruleAt: ruleAt,
      tall: tall,
      ordered: ordered,
      dyes: dyes,
      dyesIn: dyesIn,
      dyed: dyed,
      under1: under1,
      says1: says1,
      asunder: asunder,
      aparts: aparts,
      TAKESAPART: TAKESAPART,
      figured1: figured1,
      joins: joins,
      whySort: whySort,
      liesSaid: liesSaid,
      inOrder1: inOrder1,
      find: find,
      full: full,
      WORKS: WORKS,
      bandOfFacts: bandOfFacts,
      inBand: inBand,
      CUTS: CUTS,
      pieces: pieces,
      wordy: wordy,
      offer: offer,
      readAs: readAs,
      writes: writes,
      stood: stood,
      filterOf: filterOf,
      filterAs: filterAs,
      figd: figd,
      sparks: sparks,
      facts: facts,
      columns: columns,
      tells: tells,
      gsaid: gsaid,
      filed: filed,
      asFigures: asFigures,
      figured: figured,
      reads: reads,
      isUnder: isUnder,
      tone: tone,
      edges: edges,
      groups: groups,
      isGroup: isGroup,
      subtotal: subtotal,
      averages: averages,
      divides: divides,
      dividedIn: dividedIn,
      divSay: divSay,
      divAt: divAt,
      divTotals: divTotals,
      divHeld: divHeld,
      averaged: averaged,
      averagedIn: averagedIn,
      addedOf: addedOf,
      averagesOf: averagesOf,
      subcell: subcell,
      asks: asks,
      kept9: kept9,
      sorts: sorts,
      order: order,
      said: said,
      text: text,
      letters: letters,
      fit: fit,
      wide: wide,
      ACTS: ACTS,
      follow: follow,
      asOne: asOne,
      steps: steps,
      act: act,
      crosses: crosses,
      within: within,
      owner: owner,
      copied: copied,
      roomed: roomed,
      footRow: footRow,
      ADDNO: ADDNO,
      addText: addText,
      addSums: addSums,
      addAlone: addAlone,
      addsUp: addsUp,
      addsAlike: addsAlike,
      addsHeld: addsHeld,
      addsKnown: addsKnown,
      addsKept: addsKept,
      addsSaid: addsSaid,
      addsTo: addsTo,
      perNoted: perNoted,
      sumsUnits: sumsUnits,
      footTyped: footTyped,
      looks: looks,
      why: why,
      visits: function() {
        return seen;
      },
      theirs: function(given) {
        app = given;
      },
      get hit() {
        return hit;
      },
      set hit(v) {
        hit = v;
      },
      get AWAY() {
        return AWAY;
      },
      set AWAY(fn) {
        AWAY = fn;
      }
    };
  }

  // packages/ground-words/src/cells-sentences.ts
  var SHEET_WHY = {
    least: "A sheet keeps at least one row and one column.",
    colour: "That is not a colour this sheet can use.",
    merged: "A merged cell is in the way: split it first.",
    under: "What was pasted under a merged cell was left out.",
    cur: "A currency is its three letters (USD, EUR, GBP\u2026).",
    ends: "The header and the total row always show: choose rows under the header row.",
    keep: "A table keeps at least one column showing.",
    hideRow: "A merged cell reaches across rows: split it before hiding rows.",
    hideCol: "A merged cell reaches across these columns: split it before hiding them.",
    filter: "A filter needs a header row and a row under it.",
    filterTall: "Rows with a merged cell across them are not filtered: split it first.",
    mergeLeft: "Cells across rows are not merged while a filter is on: clear the filter first.",
    left: "Rows the filter leaves out stand among these: clear the filter first.",
    low: "The headings of this sheet stand under other rows, so its rows are not sorted, filtered or cleared of duplicates here.",
    sortTall: "Rows with a merged cell across them are not sorted: split it first.",
    sortLone: "A formula here reads another row by its place, among typed cells: sorted, it would be wrong. Give it a column of its own first.",
    sortFew: "Nothing to sort: it takes two rows or more under the header row.",
    groupTall: "Rows with a merged cell across them are not grouped: split it first.",
    groupFew: "It takes two rows or more under the header row to group them.",
    list: "A list needs one value at the least: write them with commas between them.",
    apart: "Drop them clear of where they stand, or above or below in the same columns.",
    one: "Several ranges are chosen: choose one to copy, move or fill it.",
    worked: "This column is worked out from the others: it is changed in its card.",
    cols: "Choose at least one column.",
    sign: "Type the sign the words are split at.",
    foot: "The total row stays the last row.",
    tieNone: "Choose rows under the headings to group them.",
    tieCross: "These would cut through a group that stands there: ungroup it first.",
    tieSame: "These are a group already.",
    tieDeep: "Groups stand seven deep at the most.",
    tieLeft: "The other columns are folded away: open a group first.",
    tieAll: "It holds every column that shows: show another one first.",
    tieMerged: "A merged cell stands half in it: split it first, or choose all of it.",
    tieBy: "The rows are grouped by a column: take that off first.",
    tieSort: "Rows grouped by hand keep their places: ungroup them first.",
    untie: "No group is chosen.",
    stands: "Something stands where the total would go: nothing was written over.",
    summed: "Its total stands there already.",
    oneRow: "Here a look goes on whole columns: a newer file could not keep that of one row.",
    rowLook: "A newer file keeps the look of a column, not of a row: choose columns, or the row of headings.",
    inHand: "This cell holds something: choose the figures, or the empty cell under or beside them.",
    noFigures: "No figures there: choose figures, or the empty cell under or beside them.",
    footTyped: "This is the total row: a figure typed here is no row of the data.",
    places: "This formula counts the columns as the source keeps them, not as they show now.",
    fileSays: "The file says {a} here; the app\u2019s own formula says the figure that shows.",
    lies: "This cell belongs to the answer of {a}. Change the formula there.",
    liesMove: "The answer of {a} lies over these columns: move them all together.",
    liesPut: "The answer of {a} lies over these columns: put the new one before or after them.",
    liesSort: "The answer of {a} lies over these rows, beside words typed there: give it columns of its own first.",
    copied: "The copies answer as the formula they come from does, the way it was written. \u201CWork it out anew\u201D in the panel for formulas changes them.",
    liesBy: "This column is the answer of {a} and stands in its own order: use SORT in the formula."
  };

  // apps/bridge/src/carried/cells-table-rules.ts
  var names = { cutCellsTableRules: { cellsSheet: cellsSheet, cellsTableRules: cellsTableRules, copiedWords: copiedWords, fileFormula: fileFormula, formulaEngine: formulaEngine, pastedCells: pastedCells, SHEET_WHY: SHEET_WHY, sourceTerms: sourceTerms, workbookLanguage: workbookLanguage, workbookRead: workbookRead } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/cells-table-rules.ts", "carried": ["cutCellsTableRules"], "dropped": [], "where": [] });
})();
