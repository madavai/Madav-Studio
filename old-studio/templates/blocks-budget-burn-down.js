// Made by tools/bridge.mjs from apps/bridge/src/carried/blocks-budget-burn-down.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    const offers = Object.keys(offered);
    for (let i = 0; i < offers.length; i += 1) {
      const name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    const order2 = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
    for (let i = 0; i < order2.length; i += 1) hang(shared, offered, list, order2[i]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    const steps = name.split(".");
    const last = steps.pop();
    let holder = shared;
    for (let i = 0; i < steps.length; i += 1) {
      const next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-counting/src/blocks-figures.ts
  var fin = function(v) {
    return typeof v === "number" && isFinite(v);
  };
  function r3(v) {
    return Math.round(v * 1e3) / 1e3;
  }
  function nice(v) {
    if (!(v > 0)) return 100;
    const p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), x = v / p, st = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    for (let i = 0; i < st.length; i++) if (st[i] >= x - 1e-9) return r3(st[i] * p);
    return 10 * p;
  }
  function whole(r) {
    return fin(r.w) ? r.w : r.v.reduce(function(a, b) {
      return a + b;
    }, 0);
  }
  function monthOf(key) {
    return /^(\d{4})-(\d{2})$/.exec(key);
  }

  // packages/ground-counting/src/blocks-budget-burn-down.ts
  var CARDS = 24;
  var MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var STATUS = [/^(to ?do|backlog|new|open|queued|planned|waiting)\b/i, /^(doing|in progress|progress|active|in review|review|testing|started|working)\b/i, /^(done|closed|resolved|complete|completed|finished|shipped)\b/i];
  var added = function(l) {
    return l.reduce(function(s, v) {
      return s + (v || 0);
    }, 0);
  };
  function runOf(v) {
    let c = 0;
    return v.map(function(x) {
      c += x || 0;
      return r3(c);
    });
  }
  function burnOf(q, F) {
    const n = F.months.length;
    if (n < 2) return null;
    const run = runOf(F.tot.v), scope = q && q.tg > 0 ? q.tg : nice(run[n - 1] * 1.2);
    if (!(scope > 0)) return null;
    const left = run.map(function(c) {
      return r3(Math.max(0, scope - c));
    }), ideal = F.months.map(function(_, j) {
      return r3(scope * (1 - (j + 1) / n));
    });
    return { high: Math.max.apply(null, left.concat([scope])), scope: scope, left: left, ideal: ideal, end: left[n - 1], ahead: left[n - 1] <= ideal[n - 1] + 1e-9 };
  }
  function statusOf(nm) {
    for (let c = 0; c < STATUS.length; c++) if (STATUS[c].test(String(nm).trim())) return c;
    return -1;
  }
  function cardsOf(F) {
    const R = F.rows.map(function(r) {
      return { r: r, c: statusOf(r.n) };
    }).filter(function(x) {
      return x.c >= 0;
    }), cols = [];
    if (R.length < 2 || R.length * 2 < F.rows.length) return null;
    R.forEach(function(x) {
      if (cols.indexOf(x.c) < 0) cols.push(x.c);
    });
    if (cols.length < 2) return null;
    cols.sort();
    const n = Math.max(1, F.months.length), real = [];
    for (let j = 0; j < n; j++) real.push(cols.map(function(c) {
      return R.filter(function(x) {
        return x.c === c;
      }).reduce(function(a, x) {
        return a + (F.months.length ? x.r.v[j] || 0 : whole(x.r));
      }, 0);
    }));
    const by = real.map(function(b) {
      return b.map(function(v) {
        return Math.max(0, v);
      });
    });
    const busy = Math.max.apply(null, by.map(function(b) {
      return b.reduce(function(a, v) {
        return a + v;
      }, 0);
    }).concat([1e-9])), per = busy / CARDS;
    return { cols: cols.map(function(c) {
      return { c: c, n: R.filter(function(x) {
        return x.c === c;
      })[0].r.n };
    }), by: by, real: real, cards: by.map(function(b) {
      return b.map(function(v) {
        return Math.round(v / per);
      });
    }), per: r3(per), n: n };
  }
  function monthOn(key, m) {
    const M = monthOf(key || "");
    if (!M) return "";
    const t = +M[1] * 12 + (+M[2] - 1) + m;
    return MON3[t % 12] + " " + Math.floor(t / 12);
  }
  function drainOf(q, F) {
    const n = F.months.length;
    if (!n) return null;
    const run = runOf(F.tot.v), budget = q && q.tg > 0 ? q.tg : nice(run[n - 1] * 1.2);
    if (!(budget > 0)) return null;
    const left = run.map(function(c) {
      return r3(budget - c);
    }), a = Math.max(0, n - 3), pace = added(F.tot.v.slice(a)) / (n - a);
    let out = -1;
    for (let j = n - 1; j >= 0 && left[j] <= 0; j--) out = j;
    if (out >= 0) return { budget: budget, left: left, pace: r3(pace), by: "spent", at: F.names[out], months: 0 };
    if (!(pace > 0)) return { budget: budget, left: left, pace: 0, by: "lasts", at: "", months: 0 };
    const m = Math.ceil(left[n - 1] / pace - 1e-9), on = monthOn(F.months[n - 1], m);
    return { budget: budget, left: left, pace: r3(pace), by: "runs", at: on || "", months: m };
  }
  function evenOf(q, F) {
    const n = F.months.length;
    if (n < 2) return null;
    let A, B, an, bn;
    if (q && q.tg > 0) {
      A = runOf(F.tot.v);
      B = F.months.map(function() {
        return q.tg;
      });
      an = F.m;
      bn = "";
    } else {
      if (F.rows.length < 2) return null;
      A = runOf(F.rows[0].v);
      B = runOf(F.rows[1].v);
      an = F.rows[0].n;
      bn = F.rows[1].n;
    }
    let at = -1;
    for (let j = 0; j < n; j++) if (A[j] >= B[j] - 1e-9) {
      at = j;
      break;
    }
    return { A: A, B: B, an: an, bn: bn, at: at, month: at >= 0 ? F.names[at] : "", by: q && q.tg > 0 ? "target" : "rows" };
  }
  function snowOf(F) {
    const n = F.months.length;
    if (n < 2) return null;
    const run = runOf(F.tot.v), i0 = run.findIndex ? run.findIndex(function(c) {
      return c > 0;
    }) : -1;
    if (i0 < 0 || i0 >= n - 1 || !(run[n - 1] > 0)) return null;
    const g = Math.pow(run[n - 1] / run[i0], 1 / (n - 1 - i0)) - 1;
    return { run: run, grow: r3(g), last: run[n - 1], high: Math.max.apply(null, run) };
  }
  function paceOf(q, F) {
    const n = F.months.length;
    if (!n) return null;
    const M = monthOf(F.months[n - 1]);
    let a = 0;
    if (M) {
      for (let j = n - 1; j >= 0; j--) {
        const K = monthOf(F.months[j]);
        if (!K || K[1] !== M[1]) break;
        a = j;
      }
    }
    const done = M ? Math.min(12, +M[2]) : Math.min(12, n - a), so = added(F.tot.v.slice(a));
    if (!(so > 0)) return null;
    const per = so / Math.max(1, n - a), end = so + per * (12 - done), tg = q && q.tg > 0 ? q.tg : nice(end), on = end >= tg - 1e-9, rest = 12 - done;
    return { so: r3(so), per: r3(per), end: r3(end), tg: tg, on: on, done: done, need: on || !rest ? 0 : r3((tg - so) / rest), short: on || rest ? 0 : r3(tg - so), year: M ? M[1] : "" };
  }
  function bucketOf(F) {
    const n = F.months.length;
    if (n < 2 || F.rows.length < 2) return null;
    const I = F.rows[0], O = F.rows[1];
    let c = 0;
    const kept = F.months.map(function(_, j) {
      c += (I.v[j] || 0) - (O.v[j] || 0);
      return r3(c);
    });
    return { inn: I, out: O, kept: kept, max: Math.max.apply(null, kept.map(Math.abs).concat([1e-9])) };
  }

  // apps/bridge/src/carried/blocks-budget-burn-down.ts
  var names = {
    cutBlocksBudgetBurnDown: { bucketOf: bucketOf, burnOf: burnOf, cardsOf: cardsOf, drainOf: drainOf, evenOf: evenOf, paceOf: paceOf, runOf: runOf, snowOf: snowOf, statusOf: statusOf }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/blocks-budget-burn-down.ts", "carried": ["cutBlocksBudgetBurnDown"], "dropped": [], "where": [] });
})();
