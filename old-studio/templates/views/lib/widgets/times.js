  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: calcWord, isT, SYF, timed, timely, tmBy, tmCan, tmDays, tmDim, tmFn, tmG, tmGroup, tmOwn, tmPairs, tmRaw, tmStill, tmSy
  offers on PORTAL: nothing
  uses model.js: C, CALC, CALC1, D, DIM, env, MI, NODIM, X
  uses lines.js: LAG, low
  uses ways.js: ways
  uses on PORTAL ledger.js: ledger
  */
  // ---- a date by its day, week, month, quarter or year, and this year beside last year (step CP1b, points C2 and C40; the owner: "Days by week, quarter or
  // year, and back"). The periods are the pivot's own (PORTAL.periods): nothing here counts a week. What a chart keeps beside its fields:
  //   pg   { <a date field of it>: "y" | "q" | "m" | "w" | "d" }, only where it is not what the field is by itself (its months; its days where its names are days)
  //   sy   1: Year stands in Split by colour beside the same date along the axis: the axis is one year's, January to December, a colour a year
  // Kept beside the real field, so whoever reads which columns a chart needs reads true, and an older app shows its months.
  //   tmOwn(k)     what a date field is by itself, "m" or "d"; "" of any other field      tmCan(k, g)  does the data hold it by `g`
  //   tmG(d, k)    the period a date field of a chart stands by                            tmSy(d)      are its years beside each other
  //   timed(d)     the description as it is drawn: such a field under a key of its own (PORTAL.periods.dim: "month:q"), which DIM, `keyFn`, `colsOf`, `text`,
  //                `isOn` and a click know, so every form counts and draws it as any grouping, in the order of time
  //   isT(dim)     does a grouping run over time      timely(d)  is it a chart over one date, kept or as it is drawn
  //   tmPairs(l)   a press as the page's filters take it: a quarter is its months; null where they cannot say it (a week and a day of a column kept by its months)
  var TMN = {};
  function tmOwn(k) {
    if (k === "month") return DIM.month ? "m" : ""; if (!DIM[k] || DIM[k].tm || !D || !D.dims || !D.dims[k] || !PORTAL.periods) return "";
    if (TMN[k] === undefined) TMN[k] = PORTAL.periods.holds(D.dims[k]); return TMN[k];
  }
  function tmDays(k) { return (DIM[k] && env.day && env.day(k)) || null; }      // fn(line) -> the day its date gave, where the file holds days
  function tmCan(k, g) { var o = tmOwn(k); return !!o && (g === "y" || g === "q" || g === "m" || ((g === "w" || g === "d") && (o === "d" || !!tmDays(k)))); }
  function tmG(d, k) { var g = d.pg && d.pg[k]; return g && tmCan(k, g) && !(g === "y" && d.sy && d.split === k) ? g : tmOwn(k); }
  function tmDim(k, g, w) {
    if (g === tmOwn(k) && !w) return k; var PE = PORTAL.periods, v = PE.dim(k, g, w), y = g === "y" || w === "+", said = y ? "Year" : PE.word(g);
    if (!DIM[v]) Object.defineProperty(DIM, v, { value: { key: v, label: k === "month" ? said : DIM[k].label + ", " + low(said), many: y ? "years" : PE.many(g), tm: PE.part(v) } });      // (known, never listed: no list of the page's groupings offers it)
    return v;
  }
  var SYF = { columns: 1, bars: 1, line: 1, area: 1, radar: 1, table: 1, heat: 1 };      // the forms that show years beside each other; a table and a heat map a column a year
  function tmSy(d) { return !!(d && d.sy && d.split && d.dims.length === 1 && d.dims[0] === d.split && SYF[d.form] && tmOwn(d.split)); }
  function timed(d) {
    if (d) d = ways(d); if (!d || (!d.pg && !d.sy) || d.form === "pivot" || d.form === "text") return d;
    var o = {}, sy = tmSy(d), g = sy ? tmG(d, d.split) : "", f = function (k) { return tmOwn(k) ? tmDim(k, tmG(d, k), sy ? "-" : "") : k; }; Object.keys(d).forEach(function (k) { if (k !== "pg" && k !== "sy") o[k] = d[k]; });
    o.dims = d.dims.map(f); if (d.split) o.split = sy ? tmDim(d.split, g === "w" ? "w" : "y", g === "w" ? "+" : "") : f(d.split); if (sy) o._sy = g; return o;
  }
  function isT(k) { return k === "month" || !!(DIM[k] && DIM[k].tm); }
  function timely(d) { var k = d.dims.length === 1 ? d.dims[0] : ""; return !!k && (isT(k) || !!(d.pg && d.pg[k] && tmG(d, k) !== tmOwn(k))); }
  function tmBy(d) { var k = d.dims[0], p = DIM[k] && DIM[k].tm; return p ? p.g : k === "month" || (d.pg && d.pg[k]) ? tmG(d, k) : ""; }      // the period a chart over time runs by
  // the period of a line under such a key, each day and month worked out once
  function tmFn(dim) {
    var PE = PORTAL.periods, p = DIM[dim].tm, day = p.g === "w" || p.g === "d" ? tmDays(p.k) : null, col = C[p.k], names = p.k === "month" ? null : D.dims[p.k], seen = new Map(), lag = LAG;
    return function (r) {
      var n = day ? day(r) : null, raw = n == null ? r[col] : null, id = n == null ? "m" + raw : Math.floor(n), v, b; if (n == null && raw == null) return null;
      v = seen.get(id); if (v === undefined) { b = n != null ? PE.day(id) : names ? names[raw] : typeof raw === "number" ? (X.M || [])[raw] : raw; if (lag && n != null) b = (+b.slice(0, 4) + 1) + b.slice(4); v = PE.of(PE.key(b, p.g), p.w); seen.set(id, v); } return v;      // (`lag`: a year before under its own days, the lens)
    };
  }
  // the page's lines as that period's members, for a sum down the columns (`colsOf`): once per list of every line
  function tmGroup(every, dim) {
    return PORTAL.ledger.once(every, "tm|" + dim, function () {
      var f = tmFn(dim), at = new Int32Array(every.length), keys = [], ix = new Map(), i, v, n; for (i = 0; i < every.length; i++) { v = f(every[i]); if (v == null) { at[i] = -1; continue; } n = ix.get(v); if (n === undefined) { n = keys.length; ix.set(v, n); keys.push(v); } at[i] = n; }
      return { at: at, keys: keys, n: keys.length };
    });
  }
  // the members of the real field that stand in a period, or null where the page cannot filter by them
  function tmRaw(dim, k) {
    var PE = PORTAL.periods, p = DIM[dim].tm, names; if ((p.g === "w" || p.g === "d") && tmOwn(p.k) !== "d") return null;
    names = p.k === "month" ? Object.keys(MI) : D.dims[p.k]; return names.map(function (n, i) { return PE.of(PE.key(n, p.g), p.w) === k ? (p.k === "month" ? n : i) : null; }).filter(function (x) { return x !== null; });
  }
  function tmPairs(pairs) {
    if (!pairs.some(function (p) { return DIM[p[0]] && DIM[p[0]].tm; })) return pairs; var by = {}, out = [], no = false;
    pairs.forEach(function (p) {
      var t = DIM[p[0]] && DIM[p[0]].tm; if (!t) { out.push(p); return; } var l = tmRaw(p[0], p[1]); if (!l) { no = true; return; }
      if (by[t.k]) by[t.k][1] = by[t.k][1].filter(function (x) { return l.indexOf(x) >= 0; }); else out.push(by[t.k] = [t.k, l]);      // January and 2026 together: that one month
    });
    return no || out.some(function (p) { return Array.isArray(p[1]) && !p[1].length; }) ? null : out.map(function (p) { return Array.isArray(p[1]) && p[1].length === 1 ? [p[0], p[1][0]] : p; });
  }
  // why a mark over time filters nothing here, said on its hover ("" where it filters)
  function tmStill(def) { var g = timely(def) ? tmBy(def) : ""; return (g === "w" || g === "d") && tmOwn(DIM[def.dims[0]].tm ? DIM[def.dims[0]].tm.k : def.dims[0]) !== "d" ? "The page filters by month, so a press here filters nothing." : ""; }
  // a calculation over time in words: by the month as ever, by another period without naming the month
  var CALCT = { prev: "Change on the one before", prevp: "Change on the one before, in percent", yoy: "Change on a year before", yoyp: "Change on a year before, in percent", ma3: "Moving average of 3", ma6: "Moving average of 6" };
  function calcWord(def, c) { return (NODIM[def.form] ? CALC1 : timely(def) && tmBy(def) !== "m" && CALCT[c] ? CALCT : CALC)[c]; }
