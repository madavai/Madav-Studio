// Made by tools/bridge.mjs from apps/bridge/src/carried/cells-table-rules.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(() => {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
    for (const name of Object.keys(offered)) {
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
      }
    }
    const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
    hang: for (const name of order) {
      if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
        throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
      }
      const steps = name.split(".");
      const last = steps.pop();
      let holder = shared;
      for (const [i, step] of steps.entries()) {
        const next = holder[step];
        if (!isHolder(next) && list.where.includes(name)) continue hang;
        if (!isHolder(next)) {
          throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
        }
        holder = next;
      }
      holder[last] = offered[name];
    }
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
      var o = { c }, w = ask.num(e.w, 0.25, 6);
      if (w !== void 0 && w !== 1) o.w = w;
      if (e.d === "dash" || e.d === "dot") o.d = e.d;
      return o;
    }
    function cellOf(c, L) {
      if (!ask.isObj(c)) return { t: "" };
      L = ask.isObj(L) ? L : ask.LIMITS;
      var full = ask.words(c.t, 1e5), t = full.slice(0, L.cell || ask.LIMITS.cell), q = { t }, rn = ask.runs(c.runs, full, t.length);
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
    return { NFS, CVS, NF_P, NF_NG, NF_FR, CV_OP, HOUR, FLS, MO, nfOf, cvOf, edgeOf, cellOf, table, tidy, tkeys, dvOf, dayAlone, monthKey, flOf };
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
      return { v: neg ? -v : v, d: mul > 1 ? 0 : Math.min(6, tail.length), pre, suf, pct, grp: apart || /[.,]/.test(head) };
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
      return { v: n2 + tm, day: !v, time };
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
      if (!S.like) S.like = { x, nf: c.nf || null };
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
        s.t = tfmt({ v, d: sum.d, pre: lx.pre, suf: lx.suf, pct: lx.pct, grp: sum.grp }, nf && nf.k !== "date" ? Object.assign({}, nf, { d: nf.d != null ? nf.d : /^(short|sci|acc)$/.test(nf.k) ? void 0 : v !== sum.v ? sum.d : tdec({ d: sum.d, pct: isPer(lx, sum.like.nf) }, nf.k === "pct") }) : null, o);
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
      MON,
      DAY0,
      figWords,
      hundred,
      isPer,
      tdec,
      tper,
      tperIn,
      signed,
      respell,
      isPerCol,
      moneySigns,
      tnum,
      figTyped,
      figField,
      tfig,
      tkey,
      roundUp,
      apartBy3,
      curSign,
      tfmt,
      nfShown,
      monthOf,
      dayNo,
      tdate,
      tdays,
      tunticked,
      tdfmt,
      tdOf,
      tbody,
      ttick,
      said1,
      tsum0,
      tadd,
      tfact0,
      tfact,
      tsumOf,
      tword,
      footOf,
      footAs,
      thow,
      FORMULA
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
          return { t, x: x2, v: !x2 ? null : x2.pct ? hundred(x2.v) : x2.v };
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
      return { s: r.s === "dots" ? "dot" : lv, lv };
    }
    function tcv(q) {
      q = given.tres(q);
      var R = q.rows, m = R[0].length, cov = tcover(q), B = tbody(q), out = {};
      var own = function(i, j) {
        return cov[i][j][0] === i && cov[i][j][1] === j;
      };
      (Array.isArray(q.cv) ? q.cv : []).forEach(function(r) {
        if (!given.isObj(r) || CVS.indexOf(r.k) < 0 || !(r.c >= 0 && r.c < m) || out[r.c]) return;
        var F = out[r.c] = { r, k: r.k, vals: [], lo: Infinity, hi: -Infinity, big: 0, on: [] }, fs = [], cnt = {}, i, j;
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
          var x = tnum(String(nf ? tkey({ t: String(t), nf }) : t).trim());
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
        seen["~" + t] = { t, say: String(SAY[a[0]][a[1]].t || "").trim(), n: 1, k: tkey(R[a[0]][a[1]]) };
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
          return c >= 0 ? Object.assign({}, r, { c }) : null;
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
      TMIN,
      TPAD,
      HAIR: ask.HAIR,
      FIRM: ask.FIRM,
      RULE: ask.RULE,
      TSTYLES: ask.TSTYLES,
      TSTYLE: ask.TSTYLE,
      TPARTS,
      CELL_F,
      SIDES,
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
      slant,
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
      sparkAt,
      cvFig: on(cvFig),
      cvKey,
      cvThr,
      cvLit: on(cvLit),
      tcv: on(tcv),
      flTop,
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

  // apps/bridge/src/carried/cells-table-rules.ts
  var names = { cutCellsTableRules: { cellsTableRules } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/cells-table-rules.ts", "carried": ["cutCellsTableRules"], "dropped": [], "where": [] });
})();
