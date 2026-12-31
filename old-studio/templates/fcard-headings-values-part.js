// Made by tools/bridge.mjs from apps/bridge/src/carried/fcard-headings-values-part.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-formulas/src/fcard-headings-values-part.ts
  function cardHeadings(ask) {
    var H = ask.place, FC = ask.hand, fcCard = ask.card, say = ask.say, big = ask.big;
    function fcAsks(q) {
      return q.k !== "pick" && q.k !== "num";
    }
    function fsWhole(c) {
      return !!H.sheet && !!c && (!!H.room || c.parts.some(function(q) {
        return /^(col|mine|run)$/.test(q.k);
      }));
    }
    function fsHas(c, i) {
      var q = c.parts[i];
      return !!H.sheet && (fsWhole(c) || !!q.row && fcAsks(q));
    }
    function fsAt() {
      var cur = H.cur();
      if (!cur || !H.sheet) return null;
      var s = H.sheet(), T = ask.cells().tables(s, !!H.head), O2;
      var far = function(t2) {
        return cur.c < t2.c0 ? 1e5 + t2.c0 - cur.c : Math.max(0, cur.c - t2.c1 - 1);
      }, near = function(l) {
        return l.slice().sort(function(a, b) {
          return far(a) - far(b);
        })[0] || null;
      };
      var on = near(T.filter(function(t2) {
        return cur.r >= t2.a && cur.r <= t2.b;
      })), up = near(T.filter(function(t2) {
        return t2.r === cur.r;
      })), t = on || up || near(T), F = ask.formula();
      F.refs(cur.text).some(function(x) {
        var b = x.box, o = b.r0 === cur.r && b.r1 === cur.r && b.c0 === b.c1 && T.filter(function(y) {
          return cur.r >= y.a && cur.r <= y.b && b.c0 >= y.c0 && b.c0 <= y.c1;
        })[0];
        if (o) t = on = o;
        return !!o;
      });
      O2 = F.others(s.own, t && t.heads);
      if (O2.length) T = T.concat(O2);
      return { s: s, T: T, own: t, rows: !!on, r: on || !t || /^=./.test(cur.text) ? cur.r : t.a, c: cur.c, at: cur };
    }
    function fsName(t, c) {
      return t.heads && t.heads[c - t.c0] || say("Column") + " " + ask.formula().colAZ(c);
    }
    function fsHeadName(t, c) {
      return fsName(t, c) + (t.far ? " \xB7 " + t.name : "");
    }
    function fsHead(A, i) {
      var v = FC.vals[i];
      return v && A ? ask.formula().heading(v, A.T, A.r) : null;
    }
    function fsFig(t, c) {
      if (t.far) return t.figs[c - t.c0];
      var n = 0, r, x;
      for (r = t.a; r <= t.b && n < 20; r++) {
        x = H.shows(r, c);
        if (!x) continue;
        if (!ask.cells().tnum(x)) return false;
        n++;
      }
      return n > 0;
    }
    function fsLike(t) {
      return ask.header(t);
    }
    function fsBox(q, b) {
      var F = ask.formula(), A = fsAt(), one = b.r0 === b.r1 && b.c0 === b.c1, a = F.addr(b.r0, b.c0), z = F.addr(b.r1, b.c1), inT = A.T.filter(function(t) {
        return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && b.r0 >= t.r && b.r0 <= t.b;
      })[0];
      if (b.all) {
        var T1 = A.T.filter(function(t) {
          return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && A.r >= t.r && A.r <= t.b;
        })[0] || A.own, v = F.letter(q.k, b.all, b.c0, A.r, T1 ? T1.a : Math.min(1, A.r));
        if (v !== void 0) return v;
      }
      if (b.all) return q.k === "col" ? F.fixed(F.nameOf(b)) : F.nameOf(b);
      if (q.k === "col") return one && inT ? F.column(inT, b.c0, "col") : F.fixed(a + ":" + z);
      if (q.k === "cells") return one && inT ? F.column(inT, b.c0, "col") : one ? a : a + ":" + z;
      if (q.k === "cell") return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : a;
      if (q.k === "run") return F.column({ a: !one || !inT ? b.r0 : inT.a, b: 0 }, b.c0, "run", A.r);
      return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : F.fixed(a);
    }
    function fsGive(i) {
      var F = ask.formula(), c = fcCard(), v = FC.vals, A = fsAt(), x = fsHead(A, i), best = null, O = A && A.own;
      if (c.parts[i].k === "else") FC.said = true;
      if (!x) return;
      var T = A.T[x.tab];
      c.parts.forEach(function(q, j) {
        if (q.from === i && !x.part) v[j] = F.column(T, x.c, q.k, A.r);
        if (q.of !== i || !v[j]) return;
        var y = fsHead(A, j);
        if (q.k === "col" && y && y.tab !== x.tab) {
          v[j] = "";
          c.parts.forEach(function(p, k) {
            if (p.of === j && /^"/.test(v[k])) v[k] = "";
          });
        }
        if (q.k === "val" && c.parts[i].k === "col" && /^"/.test(v[j])) v[j] = "";
      });
      if (c.k === "find" && !i && !FC.said) v[3] = fsFig(T, x.c) ? '""' : F.lit(say(c.parts[3].list[0]));
      if (c.k !== "find" || !O || i > 1) return;
      var from = i ? [x.c] : T.heads ? T.heads.map(function(t, k) {
        return T.c0 + k;
      }).filter(function(k) {
        return k !== x.c;
      }).sort(function(a, b) {
        return Math.abs(a - x.c) - Math.abs(b - x.c);
      }) : [];
      if (!v[i ? 2 : 1]) from.forEach(function(a) {
        if (!best && O.heads) O.heads.forEach(function(t, k) {
          var b = O.c0 + k;
          if (!best && b !== A.c && fsLike(t) && fsLike(t) === fsLike(fsName(T, a)) && !(O === T && a === b)) best = [a, b];
        });
      });
      if (best) {
        v[1] = F.column(T, best[0], "col");
        v[2] = F.column(O, best[1], "mine", A.r);
      }
    }
    function fsLines(i) {
      var F = ask.formula(), c = fcCard(), q = c.parts[i], A = fsAt(), l = [], O = A && A.own, of = q.of == null ? null : fsHead(A, q.of), op = c.parts[i - 1], k;
      var mine = function(only) {
        if (O) {
          for (k = O.c0; k <= O.c1; k++) if ((only == null || k === only) && (k !== A.c || O.heads && O.heads[k - O.c0])) l.push({ v: F.column(O, k, "mine", A.r), t: fsName(O, k), own: 1, mine: 1, s: F.colAZ(k) });
        }
      };
      if (q.k === "pick") return q.list.map(function(o) {
        return { v: o[0], t: o[1] };
      });
      if (q.k === "num") return [1, 2, 3, 4, 5, 6, 8, 10].map(function(n) {
        return { v: n, t: String(n), own: 1 };
      });
      if (q.k === "else") return [{ v: F.lit(say(q.list[0])), t: q.list[0] }, { v: '""', t: "an empty cell" }];
      if (/^(col|run|cells)$/.test(q.k)) {
        var rest = false;
        A.T.slice().sort(function(a, b) {
          return (a.far ? a.near ? 1 : 2 : 0) - (b.far ? b.near ? 1 : 2 : 0);
        }).forEach(function(t2) {
          var n = A.T.indexOf(t2);
          if (of && of.tab !== n || q.k === "run" && t2 !== O) return;
          if (t2.far) {
            var off = !t2.near && !of && !FC.every;
            if (off && !rest) {
              rest = true;
              l.push({ every: 1 });
            }
            if (t2.loop) {
              l.push({ loop: 1, t: t2.name, own: 1, off: off });
              return;
            }
            if (!of) l.push({ head: t2.name, own: 1, off: off });
            for (k = 0; k <= t2.c1; k++) l.push({ v: F.column(t2, k, "col"), t: t2.heads[k], own: 1, src: of ? "" : t2.name, off: off });
            return;
          }
          if (A.T.length > 1 && !of && q.k === "col") l.push({ head: t2 === O ? "This table" : "Another list, at " + F.addr(Math.max(0, t2.r), t2.c0) });
          for (k = t2.c0; k <= t2.c1; k++) l.push({ v: F.column(t2, k, q.k === "cells" ? "col" : q.k, A.r), t: fsName(t2, k), own: 1, s: F.colAZ(k) });
        });
        return l;
      }
      if (of && q.k === "val" && op.k === "pick" && /^(=|<>)$/.test(FC.vals[i - 1])) {
        var t = A.T[of.tab];
        if (t === O) mine(of.c);
        else if (O && O.heads) O.heads.forEach(function(x, n) {
          if (fsLike(x) && fsLike(x) === fsLike(fsName(t, of.c))) mine(O.c0 + n);
        });
        (t.far ? F.farListed(t.far, t.keys[of.c]) : ask.cells().listed(A.s, of.c, t.a, t.b)).forEach(function(x) {
          l.push(x[0] === "" ? { v: '""', t: "an empty cell", s: big(x[1]) } : { v: F.lit(x[0]), t: x[0], own: 1, s: big(x[1]) });
        });
      } else mine();
      return l;
    }
    return { whole: fsWhole, has: fsHas, at: fsAt, name: fsName, headName: fsHeadName, head: fsHead, figures: fsFig, like: fsLike, box: fsBox, give: fsGive, lines: fsLines };
  }

  // apps/bridge/src/carried/fcard-headings-values-part.ts
  var names = { cutFcardHeadingsValuesPart: { cardHeadings: cardHeadings } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fcard-headings-values-part.ts", "carried": ["cutFcardHeadingsValuesPart"], "dropped": [], "where": [] });
})();
