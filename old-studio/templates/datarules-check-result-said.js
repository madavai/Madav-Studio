// Made by tools/bridge.mjs from apps/bridge/src/carried/datarules-check-result-said.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    var order2 = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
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

  // packages/ground-counting/src/datarules.ts
  function dataRules(ask) {
    var checkSaid2 = ask.words.checkSaid, checkFound2 = ask.words.checkFound;
    var KINDS = [["given", "Never empty"], ["unique", "No value twice"], ["list", "One of a list"], ["between", "Between two figures"], ["pattern", "A pattern"], ["date", "A date"]];
    var RANK = {};
    KINDS.forEach(function(k, i) {
      RANK[k[0]] = i;
    });
    function has(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    }
    function list(v) {
      return Array.isArray(v) ? v : [];
    }
    function text(v, n2) {
      return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2);
    }
    function fin(v) {
      return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity;
    }
    function one(c) {
      if (!c || typeof c !== "object" || !has(RANK, String(c.kind))) return null;
      var col = String(c.col == null ? "" : c.col);
      if (!/^[A-Za-z0-9_-]{1,60}$/.test(col)) return null;
      var out = { id: c.kind + ":" + col, kind: String(c.kind), col: col };
      if (out.kind === "list") {
        var seen = {};
        out.list = [];
        list(c.list).forEach(function(v) {
          v = text(v, 120);
          if (!v || seen["k" + v] || out.list.length >= 60) return;
          seen["k" + v] = 1;
          out.list.push(v);
        });
        if (!out.list.length) return null;
      } else if (out.kind === "between") {
        if (!fin(c.min) || !fin(c.max)) return null;
        out.min = Math.min(c.min, c.max);
        out.max = Math.max(c.min, c.max);
      } else if (out.kind === "pattern") {
        out.pattern = String(c.pattern == null ? "" : c.pattern).replace(/[\u0000-\u001f<>]/g, " ").slice(0, 40);
        if (!/[A0]/.test(out.pattern)) return null;
        out.like = String(c.like == null ? "" : c.like).replace(/[\u0000-\u001f<>]/g, " ").slice(0, 40);
        if (out.like.length !== out.pattern.length) out.like = out.pattern;
      }
      return out;
    }
    function clean(checks) {
      var seen = {}, out = [];
      list(checks).forEach(function(c) {
        c = one(c);
        if (!c || seen[c.id] || out.length >= 200) return;
        seen[c.id] = 1;
        out.push(c);
      });
      return out;
    }
    function likeOf(c, form) {
      var like = null, i;
      list(c.all).forEach(function(t) {
        var nm = String(t.name).trim();
        if (form(nm) !== c.pattern) return;
        if (like === null) {
          like = nm.split("");
          return;
        }
        for (i = 0; i < like.length; i++) if (like[i] !== nm.charAt(i)) like[i] = "";
      });
      if (!like) return c.pattern;
      return c.pattern.split("").map(function(s, j) {
        return s === "A" && like[j] ? like[j] : s;
      }).join("");
    }
    function propose(pr, cols) {
      if (!pr || pr.lean || !pr.n) return [];
      var want = cols ? list(cols).map(function(c) {
        return String(c && typeof c === "object" ? c.key : c);
      }) : null, out = [], n2 = pr.n, form = ask.form();
      list(pr.cols).forEach(function(c) {
        if (!c || want && want.indexOf(c.key) < 0) return;
        var some = c.given > 0, full = some && c.empty <= 0.05 * n2;
        if (c.kind === "month") {
          if (some) out.push({ kind: "date", col: c.key });
          return;
        }
        if (full) out.push({ kind: "given", col: c.key });
        if (c.kind === "dim") {
          var few = c.distinct >= 2 && c.distinct <= 12 && c.given >= 2 * c.distinct;
          if (c.unique) out.push({ kind: "unique", col: c.key });
          if (few) out.push({ kind: "list", col: c.key, list: list(c.all).map(function(t) {
            return t.name;
          }) });
          else if (c.pattern && c.distinct > 12 && form) out.push({ kind: "pattern", col: c.key, pattern: c.pattern, like: likeOf(c, form) });
        } else if (some && fin(c.min) && fin(c.max)) out.push({ kind: "between", col: c.key, min: c.min, max: c.max });
      });
      return clean(out);
    }
    function column(T, key, mine, by) {
      var rows = list(T.rows), n2 = rows.length, at2 = T.at && has(T.at, key) ? T.at[key] : list(T.cols).indexOf(key), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null, day = own || list(T.sums).indexOf(key) >= 0 || list(T.told).indexOf(key) >= 0 ? -1 : list(T.said).indexOf(key);
      if (day >= 0) day += list(T.cols).length;
      var names2 = T.dims && has(T.dims, key) && Array.isArray(T.dims[key]) ? T.dims[key] : null, month = !!T.month && key === T.month, months = month && Array.isArray(T.months) ? T.months : null;
      var empty = ask.empty(), form = ask.form(), i, j, v, c, ok;
      ask.did("checkCol");
      var said2 = names2 ? names2.map(function(nm) {
        nm = String(nm == null ? "" : nm);
        return empty ? !empty(nm) : nm.trim() !== "";
      }) : null;
      var tests = mine.map(function(k) {
        var out = by[k.id].rows, t = { k: k, out: out };
        if (k.kind === "unique") {
          t.seen = typeof Map === "function" ? /* @__PURE__ */ new Map() : null;
          t.first = [];
          return t;
        }
        if (!names2) return t;
        if (k.kind === "list") {
          var set = {};
          k.list.forEach(function(x) {
            set["k" + x] = 1;
          });
          t.ok = names2.map(function(nm, ix) {
            return !said2[ix] || set["k" + text(nm, 120)] === 1;
          });
        }
        if (k.kind === "pattern") t.ok = names2.map(function(nm, ix) {
          return !said2[ix] || !form || form(String(nm).trim()) === k.pattern;
        });
        return t;
      });
      for (i = 0; i < n2; i++) {
        v = own ? own[i] : rows[i][at2];
        if (month) {
          v = typeof v === "number" ? months && months[v] || "" : v || "";
          ok = /^\d{4}-\d{2}/.test(v);
        } else if (names2) ok = typeof v === "number" && v >= 0 && v < names2.length && said2[v];
        else ok = fin(v);
        for (j = 0; j < tests.length; j++) {
          c = tests[j];
          if (c.k.kind === "given" || c.k.kind === "date") {
            if (!ok) c.out.push(i);
          } else if (!ok) continue;
          else if (c.k.kind === "unique") {
            if (!c.seen) continue;
            var u = day >= 0 && rows[i][day] != null ? rows[i][day] : v, f = c.seen.get(u);
            if (f === void 0) c.seen.set(u, i);
            else {
              if (f >= 0) {
                c.first.push(f);
                c.seen.set(u, -1);
              }
              c.out.push(i);
            }
          } else if (c.k.kind === "between") {
            if (!names2 && !month && (v < c.k.min || v > c.k.max)) c.out.push(i);
          } else if (c.ok && !c.ok[v]) c.out.push(i);
        }
      }
      tests.forEach(function(t) {
        if (t.first && t.first.length) {
          var all2 = t.out.concat(t.first).sort(function(a, b) {
            return a - b;
          });
          by[t.k.id].rows = all2;
        }
      });
    }
    function check(T, checks) {
      T = T && typeof T === "object" ? T : {};
      var cs = clean(checks), cols = list(T.cols), by = {}, per = {}, order2 = [];
      cs.forEach(function(c) {
        if (cols.indexOf(c.col) < 0) return;
        by[c.id] = { id: c.id, n: 0, rows: [] };
        if (!per[c.col]) {
          per[c.col] = [];
          order2.push(c.col);
        }
        per[c.col].push(c);
      });
      order2.forEach(function(k) {
        column(T, k, per[k], by);
      });
      return cs.filter(function(c) {
        return by[c.id];
      }).map(function(c) {
        var x = by[c.id];
        x.n = x.rows.length;
        return x;
      });
    }
    function health(issues) {
      var out = { pass: 0, found: 0 };
      list(issues).forEach(function(x) {
        if (x && x.n > 0) out.found++;
        else if (x) out.pass++;
      });
      return out;
    }
    function say2(c, o) {
      c = one(c);
      return c ? checkSaid2(c, o) : "";
    }
    function all(pr, kept) {
      var mine = clean(kept), by = {}, used = {}, out = [], order2 = pr ? list(pr.cols).map(function(c) {
        return c.key;
      }) : [];
      mine.forEach(function(c) {
        by[c.id] = c;
      });
      var prop = propose(pr), rest = function(col) {
        mine.forEach(function(c) {
          if (c.col === col && !used[c.id]) {
            used[c.id] = 1;
            out.push(c);
          }
        });
      };
      order2.forEach(function(col) {
        prop.forEach(function(c) {
          if (c.col !== col) return;
          used[c.id] = 1;
          out.push(by[c.id] || c);
        });
        rest(col);
      });
      return out;
    }
    function lines(pr, kept, issues, o) {
      var on = {}, at2 = {};
      clean(kept).forEach(function(c) {
        on[c.id] = 1;
      });
      list(issues).forEach(function(x) {
        if (x) at2[x.id] = x;
      });
      return all(pr, kept).map(function(c) {
        var x = at2[c.id] || null;
        return { id: c.id, col: c.col, kind: c.kind, check: c, on: on[c.id] === 1, text: say2(c, o), n: x ? x.n : 0, found: checkFound2(x, o) };
      });
    }
    return { KINDS: KINDS, clean: clean, propose: propose, check: check, health: health, say: say2, found: checkFound2, head: ask.words.checksHead, all: all, lines: lines };
  }

  // packages/ground-words/src/datarules-check-result-said.ts
  function ways(o) {
    o = o || {};
    return { label: typeof o.label === "function" ? o.label : String, count: typeof o.count === "function" ? o.count : String, figure: typeof o.figure === "function" ? o.figure : function(_, v) {
      return String(v);
    } };
  }
  function checkSaid(c, o) {
    var w = ways(o), L = w.label(c.col);
    return c.kind === "given" ? L + " is never empty" : c.kind === "unique" ? L + " has no value twice" : c.kind === "list" ? c.list.length === 1 ? L + " is always " + c.list[0] : L + " is one of " + w.count(c.list.length) + " values" : c.kind === "between" ? c.min === c.max ? L + " is " + w.figure(c.col, c.min) : L + " is between " + w.figure(c.col, c.min) + " and " + w.figure(c.col, c.max) : c.kind === "pattern" ? L + " looks like " + c.like : L + " is a date";
  }
  function checkFound(x, o) {
    var n2 = x && x.n > 0 ? x.n : 0;
    return n2 ? ways(o).count(n2) + (n2 === 1 ? " row" : " rows") : "";
  }
  function checksHead(h, o) {
    if (!h || !(h.pass + h.found)) return "";
    return h.found ? ways(o).count(h.found) + (h.found === 1 ? " check found something" : " checks found something") : "All checks pass";
  }

  // apps/bridge/src/carried/datarules-check-result-said.ts
  var names = {
    cutDatarulesCheckResultSaid: { dataRules: dataRules, checkSaid: checkSaid, checkFound: checkFound, checksHead: checksHead }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/datarules-check-result-said.ts", "carried": ["cutDatarulesCheckResultSaid"], "dropped": [], "where": [] });
})();
