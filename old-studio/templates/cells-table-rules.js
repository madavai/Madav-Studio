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

  // packages/ground-sheet/src/cells-cleaners.ts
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
    function typed(t, w, s, of) {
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
      var q = typed(text2, w, s, of);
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
          var y = typed(q2[2], x, null, x);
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
      var q0 = typed(entry(s, r, c, a.t), wears(val(s, r, c)), s, a.asis ? {} : null), b = a.was || s;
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
      for (i = 0; i < B.length; i++) for (y = D ? D[i] : r + i, j = 0; j < w; j++) set(g, y, c + j, typed(entry(s1, y, c + j, B[i][j]), y < s.n && c + j < s.m ? wears(val(s, y, c + j)) : void 0, s1));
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
        set(g, z, c, typed(t ? "" : auto, wears(val(to, z, c)), to));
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
        set(g, z, c, typed(TR().footAs(t, k === "avg" ? "sum" : "avg"), wears(val(to, z, c)), to));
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
          set(g, r, c, typed(t, wears(v), s, v));
        }
      }
      return g ? done(g) : s;
    }
    function standing(s, to) {
      var g = open(to), r = s.n - 1, c, v;
      for (c = 0; c < s.m; c++) {
        v = val(s, r, c);
        see(1);
        if (isFm(v)) set(g, r, c, typed(fmSeen(s, v), wears(v), to, v));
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
      typed: typed,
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
  var names = { cutCellsTableRules: { cellsSheet: cellsSheet, cellsTableRules: cellsTableRules, SHEET_WHY: SHEET_WHY } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/cells-table-rules.ts", "carried": ["cutCellsTableRules"], "dropped": [], "where": [] });
})();
