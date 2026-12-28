// What a downloaded file of chosen pages holds (step SF1; docs/briefs/SF1.md). A file for others holds what its own pages need and nothing
// else of what this browser keeps. The writer (portalHtml in templates/shell/views.js) gathers what is kept as values and asks here once,
// for "the pages of this file"; each name below says how it is cut to them. ALLOWED BY NAME, never forbidden by name: a name that does not
// stand here is not in the file, so what a later step keeps stays out by itself until it is written here, with its cut.
//
//   front(all, o)      what the block fp-data holds -> the same cut to the pages
//   slides(sl, fp, o)  the default design theme laid over the slides (sl-data): only where a page of the file wears it, its cover and closing
//                      only where the file plays them (`fp` what front() gave)
//   sections(sx, o)    the sections (sx-data): those the pages stand in, with these pages alone; never the person's folders
//   company(c)         the company's settings a file reads (its names, colours, words, switches and web address)
//   asks(v)            what the things of the file read of each dashboard: { "page-<id>": [a chart's or a figure's values, a filter's grouping] }
//   figures(d, asks)   a dashboard's data (its table as PORTAL.sources.derive gives it) -> the same cut to what those ask: the columns they
//                      name and the months, the rows their own filters let through, the names that stand in those rows; added up to one row
//                      for each combination (`~n` how many rows it stands for; a figure that is averaged as [its sum, how many values]),
//                      but where a chart lists every row. Beside it `needs`: what a joined source is asked ({ "<id>": [columns] })
//   page(spec)         a dashboard's own file (what `viewer()` of kpihost.js says of it) -> the same with the columns that are read alone: those
//                      its tiles name (`asked`), its filters', the months; every row stays (the records behind it list each), no note of a step
//   o { pages: the addresses in the file, views: the view each is drawn by, only: true for a file of one page alone,
//       trails: the addresses in the pages' trails, notes: true where the speaker's notes go along (the Download window's switch) }
// Values only: no page, no store. tools/check-filecut.mjs (tests/test_filecut.py) holds it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = G.PORTAL = G.PORTAL || {};
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function pick(v, ok) { var out = {}; Object.keys(isObj(v) ? v : {}).forEach(function (k) { if (ok(k)) out[k] = v[k]; }); return out; }
  function named(v, names) { return pick(v, function (k) { return names.indexOf(k) >= 0; }); }
  function has(l, x) { return l.indexOf(x) >= 0; }

  // a presentation as a file reads it: the slides of it that are in the file, the sections those stand in, its look, its own cover and closing
  var DECK = ["id", "title", "look", "cover", "closing"];
  function decks(v, C) {
    return list(v).map(function (d) {
      var was = list(d && d.slides), sl = was.filter(function (id) { return has(C.pages, "slide-" + id); }); if (!sl.length) return null;
      var o = named(d, DECK); o.slides = sl; var s = P.decksecs && d.secs ? P.decksecs.follow(d.secs, was, sl) : []; if (s.length) o.secs = s; return o;
    }).filter(Boolean);
  }
  // the design theme a page wears by its own choice ("" the default): a slide's, a page's laid out as a slide
  function worn(id, fp) { var m = /^slide-(.+)$/.exec(id), s = m ? list(fp.slides).filter(function (x) { return x.id === m[1]; })[0] : ((fp.canvas || {}).slides || {})["page-" + id]; return (s && s.theme) || ""; }
  function byPage(v, C) { return pick(v, function (k) { return has(C.keys, k); }); }
  var FIGURES = function (v, C) { return has(C.views, "home") || has(C.views, "executive") ? v : undefined; };      // the front page's own figures: for a section's page and the executive summary alone

  // the names of fp-data, in the order they are cut (a later one may read an earlier one in `C.out`)
  var FRONT = {
    mark: function (v) { return v; }, source: FIGURES, org: FIGURES, chargeback: FIGURES, projects: FIGURES, people: FIGURES, none: FIGURES, band: FIGURES, logo: FIGURES,
    // a hidden slide starts out of a file; one put into it on purpose is one of its slides as any other there: its `hide` stays here (step PS1)
    slides: function (v, C) { return list(v).filter(function (s) { return has(C.pages, "slide-" + s.id); }).map(function (s) { if (!s.hide) return s; var o = Object.assign({}, s); delete o.hide; return o; }); },
    decks: decks,
    // the arrangement of a dashboard, or of a block of a section's page; a slide's own stands on its canvas
    kpis: function (v, C) { return pick(v, function (k) { return !/^slide-/.test(k) && (has(C.pages, k) || has(C.views, k) || (/^ops-/.test(k) && (has(C.views, "home") || has(C.views, "americas")))); }); },
    canvas: function (v, C) { return isObj(v) ? { v: v.v, slides: pick(v.slides, function (k) { return has(C.pages, "slide-" + k) || (/^page-/.test(k) && has(C.pages, k.slice(5))); }) } : undefined; },
    themes: function (v, C) { var k = C.pages.map(function (p) { return worn(p, C.out); }).concat(Object.keys(C.out.kpis || {}).map(function (n) { return C.out.kpis[n].th; })); return pick(v, function (t) { return has(k, t); }); },
    deckends: function (v, C) {
      var ids = list(C.out.decks).map(function (d) { return d.id; }), out = pick(v, function (k) { return has(ids, k); }), up = list(v && v._up), use = {};
      Object.keys(out).forEach(function (k) { ["cover", "closing"].forEach(function (w) { var e = out[k][w]; if (e && typeof e.up === "number") use[e.up] = 1; }); });
      if (Object.keys(use).length) out._up = up.map(function (u, i) { return use[i] ? u : null; });      // the places stay: a cover names its file by them
      return out;
    },
    actions: function (v, C) { return list(v).filter(function (a) { return a && a.page && has(C.keys, a.page); }); },
    notes: function (v, C) { return C.notes ? byPage(v, C) : undefined; }, story: byPage,
    hidden: function (v, C) { return list(v).filter(function (p) { return has(C.pages, p); }); }
  };
  function empty(v) { return v == null || (Array.isArray(v) ? !v.length : isObj(v) && !Object.keys(v).length); }

  function front(all, o) {
    all = isObj(all) ? all : {}; o = o || {}; var C = { pages: list(o.pages), views: list(o.views), notes: !!o.notes, out: {} };
    // what is written about a page: under its address, its presentation's cover and closing, and the presentation itself where the file holds it whole
    C.keys = C.pages.slice(); list(all.decks).forEach(function (d) { var n = list(d.slides).filter(function (s) { return has(C.pages, "slide-" + s); }).length; if (n) C.keys.push("cover-" + d.id, "closing-" + d.id); if (n && n === d.slides.length) C.keys.push("deck-" + d.id); });
    Object.keys(FRONT).forEach(function (k) { if (!(k in all)) return; var v = FRONT[k](all[k], C); if (k === "mark" || !empty(v)) C.out[k] = v; });
    return C.notes ? C.out : hush(C.out);
  }
  // the same values without the notes of their steps (`nt`, what the speaker says at a step): what holds none is handed back as it is
  function hush(v, steps) {
    if (!v || typeof v !== "object") return v; var out = v;
    Object.keys(v).forEach(function (k) {
      var x = steps && k === "nt" ? undefined : hush(v[k], k === "steps" && Array.isArray(v[k]) || Array.isArray(v) && steps); if (x === v[k]) return;
      if (out === v) out = Array.isArray(v) ? v.slice() : Object.assign({}, v); if (x === undefined) delete out[k]; else out[k] = x;
    });
    return out;
  }
  // the names of a column that goes along for a filter alone, which nothing in the file shows (step SW2, F707): one that a filter names stays, any other is a mark, in or out. `views`: each
  // filter as { has(name, place): is it let through?, named: { name: 1 } the names it says }; members that every filter treats alike are one, called what `word` says for them (else their own
  // name); those no filter lets through are blank (`rest`: a member of their own). `apart`: what ranks needs each member by itself, still without its name. -> { of: [a place's new one, or null], names }
  function veil(names, views, o) {
    var out = { of: [], names: [] }, by = {}; o = o || {};
    names.forEach(function (nm, i) {
      var n = nm == null ? "" : String(nm), say = views.some(function (v) { return v.named && v.named[n]; }), sig = views.map(function (v) { return v.has(n, i) ? 1 : 0; }).join(""), w = say ? nm : o.word ? o.word(sig, n) : "";
      if (!say && !o.rest && !o.apart && sig.indexOf("1") < 0) { out.of.push(null); return; }
      var key = say || o.apart || w === n ? "=" + i : sig; if (by[key] === undefined) { by[key] = out.names.length; out.names.push(w); } out.of.push(by[key]);
    });
    return out;
  }
  function page(spec) {
    var s = Object.assign({}, spec), ask = s.asked, K = {}, M = {}, meas = s.meas || {}, dims = s.dims || {}; delete s.asked; s.steps = hush(s.steps); if (!s.steps) delete s.steps; if (Array.isArray(s.srcs)) s.srcs = s.srcs.map(function (x) { return summed(page(x)); });      // the other sources its charts read, each cut the same way (step VF2, F496)
    if (!ask || !s.every) return s;
    ask.concat(list(s.filters).map(function (f) { return f.key; }), Object.keys((s.state || {}).F || {}), Object.keys((s.state || {}).rank || {}).reduce(function (l, k) { return l.concat(k, s.state.rank[k].by || []); }, [])).forEach(function (k) { if (dims[k]) K[k] = 1; else if (meas[k]) M[k] = 1; });
    var vw = (s.steps || {}).vw || {}, K0 = Object.assign({}, K), M0 = Object.assign({}, M), VL = {}; Object.keys(vw).forEach(function (id) { var an = vw[id].an || {}; Object.keys(vw[id].F || {}).concat(Object.keys(an.F || {})).forEach(function (k) { if (dims[k]) K[k] = 1; }); });      // what a step's view filters by (step SW2, F707)
    // the question a step ranked by goes along only where the file holds what it is asked of anyway: a figure no tile shows does not go in for it, its answer stands (the marks)
    function asks9(id) { var q = (vw[id].an || {}).q; return !!q && Object.keys(q).every(function (k) { return q[k].top ? !q[k].by || !!M0[q[k].by] : !!M0[k]; }); }
    if (!Object.keys(M).length) M[meas.rows ? "rows" : Object.keys(meas)[0]] = 1;      // no tile counts anything: the rows are counted
    function kept(c) { return c === "month" || c === N || /^[ryt]_/.test(c)      /* (what a filter ranks, what a pivot reads, whose row it is) */ || (dims[c] ? K[c] : M[c.slice(2)]); }      // (a division's two figures, `o_` and `u_`, go with its own: step R-Total-3)
    var cols = s.cols.filter(kept), at = cols.map(function (c) { return s.cols.indexOf(c); }); 
    // a grouping only a step's view filters by: the names that view says, the others a mark; no column of the records either
    Object.keys(K).filter(function (k) { return !K0[k]; }).forEach(function (k) {
      var ids = Object.keys(vw), apart = ids.some(function (id) { return asks9(id) && !!vw[id].an.q[k]; }), sets = [];
      ids.forEach(function (id) { [vw[id], vw[id].an || {}].forEach(function (x, n) { if ((x.F || {})[k]) sets.push([id, x.F[k], n]); }); });
      VL[k] = veil(dims[k], sets.map(function (x) {
        var on = {}, named = {}, said = !!x[2] || list(vw[x[0]].said).some(function (y) { return y[0] === k; }); x[1].forEach(function (i) { on[i] = 1; if (!said) named[String(dims[k][i])] = 1; }); return { has: function (n, i) { return !!on[i]; }, named: named };
      }), { rest: true, apart: apart });
    });
    var lost = Object.keys(vw).filter(function (id) { return (vw[id].an || {}).q && !asks9(id); }); if (cols.length === s.cols.length && !Object.keys(VL).length && !lost.length) return s;
    if (Object.keys(VL).length || lost.length) {
      s.steps = Object.assign({}, s.steps, { vw: {} }); Object.keys(vw).forEach(function (id) {
        var w = s.steps.vw[id] = Object.assign({}, vw[id]), turn = function (f) { var g = {}; Object.keys(f).forEach(function (k) { g[k] = !VL[k] ? f[k] : f[k].map(function (i) { return VL[k].of[i]; }).filter(function (x, i, l) { return l.indexOf(x) === i; }); }); return g; };
        if (w.F) w.F = turn(w.F); if (w.an) { w.an = Object.assign({}, w.an, { F: turn(w.an.F || {}) }); if (w.an.q && !asks9(id)) delete w.an.q; }
      });
    }
    Object.keys(meas).forEach(function (k) { if (!M[k]) { delete s["w_" + k]; delete s["s_" + k]; } });      // what each of a joined measure's IDs is worth, and how many rows of its source stand behind it (point F349)
    s.cols = cols; var vl = cols.map(function (c) { return VL[c] ? VL[c].of : null; }); s.rows = s.rows.map(function (r) { return at.map(function (i, j) { return vl[j] && vl[j][r[i]] !== undefined ? vl[j][r[i]] : r[i]; }); });
    s.dims = pick(dims, function (k) { return K[k]; }); Object.keys(VL).forEach(function (k) { s.dims[k] = VL[k].names; }); s.meas = pick(meas, function (k) { return M[k]; }); s.dimsAll = s.dimsAll.filter(function (d) { return K[d.key]; });
    s.every = Object.assign({}, s.every, { part: 1, cols: s.every.cols.filter(function (c) { return kept(c[0]) && (dims[c[0]] ? K0[c[0]] : c[0].slice(0, 2) !== "m_" || M0[c[0].slice(2)] || !Object.keys(M0).length); }) });
    return s;
  }
  // another source's rows added up as far as the page's own presses allow (step VF2, F496): one row for each month and names its charts read, `~n` how many stand behind it; line by line
  // only where a chart asks each row (`raw`: a filter on a figure, a pivot) or a figure does (an average, people counted once)
  function summed(s) {
    var raw = s.raw, meas = s.meas || {}, add = P.exact && P.exact.add ? P.exact.add : function (a, b) { return a + b; }, by = {}, rows = [], fig = s.cols.map(function (c) { return /^m_/.test(c); }), at = s.cols.indexOf(N); if (at >= 0) fig[at] = true; delete s.raw;
    if (raw || s.cols.some(function (c) { return /^[ry]_/.test(c); }) || Object.keys(meas).some(function (k) { return !meas[k].sum; })) return s; delete s.every;      // (rows added up are no records to look at)
    s.rows.forEach(function (r) {
      var k = r.filter(function (_, i) { return !fig[i]; }).join("\u0001"), w = by[k]; if (!w) { w = by[k] = at < 0 ? r.concat(1) : r.slice(); rows.push(w); return; }
      r.forEach(function (v, i) { if (fig[i] && v != null) w[i] = w[i] == null ? v : add(w[i], v); }); if (at < 0) w[r.length]++;
    });
    if (at < 0) s.cols = s.cols.concat(N); s.rows = rows; return s;
  }
  function slides(sl, fp, o) {
    o = o || {}; fp = fp || {}; var pages = list(o.pages), T = fp.themes || {}, out = {};
    if (pages.some(function (p) { var t = worn(p, fp); return t !== "none" && !T[t]; })) out = named(sl, ["theme"]);
    var own = list(fp.decks).some(function (d) { return (fp.deckends || {})[d.id] && pages.every(function (p) { return has(d.slides, p.replace(/^slide-/, "")); }); });
    return o.only || own ? out : Object.assign(out, named(sl, ["ends", "up"]));
  }
  function sections(sx, o) {
    var pages = list((o || {}).pages), at = list((o || {}).trails).concat(pages);
    return { sections: list(isObj(sx) ? sx.sections : null).filter(function (s) { return s && has(at, s.id); }).map(function (s) { return Object.assign({}, s, { tiles: list(s.tiles).filter(function (t) { return t && has(at, t.page); }) }); }) };
  }
  // ---- the figures the file's own charts read (its second part). A thing that shows a figure of a dashboard keeps `from`, the dashboard's
  // key, beside its description; a page filter and a controller that drives one keep [the key, the grouping]
  var PAGE = /^page-[a-z0-9]{4,12}$/, WORDS = { id: 1, title: 1, name: 1, memo: 1, note: 1, uname: 1, unit: 1, t: 1, words: 1 }, N = "~n";
  function asks(v) {
    var out = {}; function put(k, x) { (out[k] = out[k] || []).push(x); }
    // (`S`: the slide in hand: the dashboards its things read, and the views it keeps, each kept only for a dashboard something on it reads: one no thing reads brings nothing into the file)
    (function walk(x, n, S) {
      if (!x || typeof x !== "object" || n > 20) return;
      if (Array.isArray(x)) { if (x.length === 2 && typeof x[1] === "string" && PAGE.test(String(x[0]))) put(x[0], [x[1]]); else x.forEach(function (y) { walk(y, n + 1, S); }); return; }
      var own = Array.isArray(x.objs); if (own) S = { read: {}, views: [] };
      if (typeof x.from === "string" && PAGE.test(x.from)) { put(x.from, x); S.read[x.from] = 1; }
      Object.keys(x).forEach(function (k) { if (PAGE.test(k) && isObj(x[k]) && isObj(x[k].F)) S.views.push([k, [{ form: "view", f: x[k].F }]]); walk(x[k], n + 1, S); });      // the view a step keeps (`vw`), its filters by the page they are on, read as a chart's own: their columns go along, with the names they ask for (step SW2, F707)
      if (own || !n) S.views.forEach(function (w) { if (S.read[w[0]]) put(w[0], w[1]); });
    })(v, 0, { read: {}, views: [] });
    return out;
  }
  // what a pivot asks of the rows themselves (step PT1b, V21): a figure worked out line by line (an average, a middle, how many), a figure in steps, a day or
  // a week; a sum by names and months is the same from rows added up. -> { raw, days: { column: 1 } the dates whose days it reads }
  function lined(pv, d) {
    var o = { raw: false, days: {} }, avg = list(d.avg), said = list(d.said);
    list(pv.r).concat(list(pv.c), list(pv.f)).forEach(function (e) { if (!e) return; if (e.k !== "month" && !(d.dims || {})[e.k]) o.raw = true; if ((e.g === "w" || e.g === "d") && said.indexOf(e.k) >= 0) o.raw = o.days[e.k] = true; });
    list(pv.v).forEach(function (x) { if (x && (x.k || x.m === "rows" || (x.ag && x.ag !== "sum") || (!x.op && !x.per && avg.indexOf(x.m) >= 0))) o.raw = true; }); return o;
  }
  // stand-ins for figures: { get(figure) }, or null where they are no plain figures. `rules`: the ranges and "the n largest" asked of them
  function likes(rules, all) {
    if (all.some(function (v) { return v != null && typeof v !== "number"; })) return null;
    var B = [], V = Array.from(new Set(all.filter(function (v) { return v != null; }))), most = rules.some(function (x) { return x.most; }), M = new Map(), up = function (a, b) { return a - b; };
    rules.forEach(function (x) { [x.min, x.max].forEach(function (e) { if (typeof e === "number" && B.indexOf(e) < 0) B.push(e); }); }); B.sort(up); V.sort(up);
    for (var i = 0; i <= B.length; i++) {      // those between two ends: evenly, or one figure for all where no order is asked
      var lo = B[i - 1], hi = B[i], L = V.filter(function (v) { return (i === 0 || v > lo) && (i === B.length || v < hi); }), n = L.length;
      L.forEach(function (v, j) { var a = most ? (j + 1) / (n + 1) : 0.5; M.set(v, i === 0 ? (B.length ? hi : n + 1) - (most ? n - j : 1) : i === B.length ? lo + (most ? j + 1 : 1) : lo + a * (hi - lo)); });
    }
    B.forEach(function (e) { M.set(e, e); }); return M;
  }
  function figures(d, list_) {
    var C = {}, K = {}, needs = {}, raw = false, DAY = {}, only = {}, word = {}, apart = {}, ends = {}, open = {}, set = {}; d.cols.forEach(function (k, i) { C[k] = i; });
    var links = list(d.links), sums = list(d.sums), avg = list(d.avg), dims = d.dims || {};
    function name(k) {
      if (C[k] != null && k !== N) K[k] = open[k] = 1;
      links.forEach(function (l) { var p = "j" + l.id + "_"; if (k.indexOf(p) === 0) { K[l.a] = 1; (needs[l.to] = needs[l.to] || [l.b]).push(k.slice(p.length)); } });
    }
    function sets(F) { Object.keys(isObj(F) ? F : {}).forEach(function (g) { if (Array.isArray(F[g])) F[g].forEach(function (v) { (set[g] = set[g] || {})[v] = 1; }); }); }
    list(list_).forEach(function (ask) {
      if (Array.isArray(ask)) ask.forEach(function (v) { if (isObj(v) && v.form === "view") sets(v.f); }); else if (isObj(ask) && isObj(ask.kpi)) { sets(ask.kpi.f); sets(ask.kpi.xf); }      // (a name it leaves out is in the data though no row of the file has it, F638)
      (function walk(x, n) {
        if (typeof x === "string") { name(x); return; } if (!x || typeof x !== "object" || n > 20) return;
        if (Array.isArray(x)) { x.forEach(function (y) { walk(y, n + 1); }); return; } if (n && typeof x.from === "string") return;
        if (x.form === "stock") raw = true;      // the highest and the lowest of a day are read from its rows, never from their sum
        var pv9 = P.pivot && P.pivot.of ? P.pivot.of(x) : isObj(x.pv) ? x.pv : null; if (pv9) { var L9 = lined(pv9, d); if (L9.raw) raw = true; Object.keys(L9.days).forEach(function (k) { DAY[k] = 1; }); }
        if (x.form && (isObj(x.ag) || [x.m, x.m2, x.mz].concat(list(x.xm)).some(function (k) { return k && dims[k]; }) || list(x.more).some(function (L) { return L && dims[L.m]; }))) raw = true;      // an average, a count, the smallest: worked out from each row (point C3)
        if (isObj(x.pg)) Object.keys(x.pg).forEach(function (k) { if ((x.pg[k] === "w" || x.pg[k] === "d") && list(d.said).indexOf(k) >= 0) raw = DAY[k] = 1; });      // a chart's days by week or by day read the day of each row (step CP1b, point C2)
        if (x.form === "lines") { raw = true; if (!list(x.cols).length) d.cols.forEach(name); }      // every row, as it is
        Object.keys(x).forEach(function (k) {
          if (WORDS[k]) return;
          if (k === "f" && x.form && isObj(x.f)) { Object.keys(x.f).forEach(function (g) {
            var rl = isObj(x.f[g]) ? x.f[g] : null; if (rl && !dims[g] && sums.indexOf(g) >= 0) raw = true;      // a rule on a figure is asked of each row, never of rows added up (step VF1)
            if (rl && x.form === "view" && !dims[g] && sums.indexOf(g) >= 0 && !rl.over) { K[g] = 1; (ends[g] = ends[g] || []).push(rl); return; }
            if (rl && rl.top) name(rl.by || sums.filter(function (k) { return avg.indexOf(k) < 0; })[0] || ""); if (rl && x.form === "view" && dims[g] && C[g] != null && !rl.last) { K[g] = 1; if (rl.top) apart[g] = 1; (word[g] = word[g] || []).push(rl); return; }      // by its words: which members it lets through, never the names of all
            if (rl || !dims[g] || C[g] == null) { name(g); return; } K[g] = 1; only[g] = only[g] || {}; list(x.f[g]).forEach(function (v) { only[g][v] = 1; }); }); return; }      // a chart's own filter
          if (x[k] && !(k === "m2" && x.form)) name(k); walk(x[k], n + 1);      // a key names a column too (a tile's members left out); a description's own field `m2` is none
        });
      })(ask, 0);
    });
    if (d.month && C[d.month] != null) K[d.month] = 1;      // the period every chart says, and the show's handle of time
    // (step R-Total-3, F421) a column that is one division: its cell holds its two figures ([over the line, under it], added up as an average's sum and count are); where every row goes as it is, its two columns go along
    var over = isObj(d.over) ? d.over : {}; if (raw) Object.keys(over).forEach(function (k) { if (K[k] && over[k].a !== undefined) K[over[k].a] = K[over[k].b] = 1; });
    var cols = d.cols.filter(function (k) { return K[k]; }), at = cols.map(function (k) { return C[k]; }), ds = cols.map(function (k) { return dims[k] ? { names: [], ix: new Map() } : null; });
    // a grouping no chart shows, only filters by: the members it names, any other is blank, so the rest is one sum
    var blank = cols.map(function (k) { return (only[k] || word[k]) && !open[k] ? veil(dims[k], (only[k] ? [{ has: function (n) { return !!only[k][n]; }, named: only[k] }] : []).concat(list(word[k]).map(function (v) { return { has: function (n) { return P.filters.fits(v, n); }, named: v.not || !v.in ? null : v.in.reduce(function (o, n) { o[n] = 1; return o; }, {}) }; })), { apart: !!apart[k], word: function (sig, n) {
      // the file asks the same words again, by the same rule: what stands for these members is a word of the filters themselves, let through and left out by the same ones; else their own name
      var W = [""].concat(list(word[k]).reduce(function (l, v) { return l.concat(v.begin || [], v.hold || [], (v.begin || "") + (v.hold || "") || []); }, [])), F9 = (only[k] ? [function (x) { return !!only[k][x]; }] : []).concat(list(word[k]).map(function (v) { return function (x) { return P.filters.fits(v, x); }; }));
      var w = W.filter(function (x) { return F9.map(function (f) { return f(x) ? 1 : 0; }).join("") === sig; })[0]; return w === undefined ? n : w;
    } }) : null; });
    // the rows a chart can reach: with a filter of its own it shows those alone, whatever a reader presses
    var own = raw ? null : list(list_).map(function (a) { var f = isObj(a) && isObj(a.kpi) && isObj(a.kpi.f) ? a.kpi.f : null; return Array.isArray(a) ? undefined : !f ? null : Object.keys(f).filter(function (k) { return dims[k] && C[k] != null; }).map(function (k) { var s = {}; if (isObj(f[k])) dims[k].forEach(function (n) { if (P.filters.fits(f[k], n)) s[n == null ? "" : n] = 1; }); else list(f[k]).forEach(function (v) { s[v] = 1; }); return [C[k], dims[k], s]; }); }).filter(function (x) { return x !== undefined; });
    if (own && (!own.length || own.some(function (x) { return !x || !x.length; }))) own = null;
    // a figure only a step's view asks a range or its largest rows of, which nothing in the file shows: a stand-in on each row, in the same order and on the same side of every end, so the app's own rule
    // answers as before and the figure itself stays out (above average is measured on the figures themselves: there it goes along)
    var inplace = cols.map(function (k) { return ends[k] && !open[k] ? likes(ends[k], d.rows.map(function (r) { return r[C[k]]; })) : null; });
    var rows = [], by = new Map(), w = C[N], add = P.exact && P.exact.add ? P.exact.add : function (a, b) { return a + b; };
    var dk = cols.filter(function (k) { return DAY[k]; }), da = dk.map(function (k) { return d.cols.length + d.said.indexOf(k); });      // a date's day stands after the columns, as a data source keeps it
    d.rows.forEach(function (r) {
      if (own && !own.some(function (f) { return f.every(function (x) { var n = x[1][r[x[0]]]; return x[2][n == null ? "" : String(n)]; }); })) return;
      var o = at.map(function (i, j) { var x = ds[j], v = r[i], q; if (inplace[j] && v != null) return inplace[j].get(v); if (!x || v == null) return v == null ? null : !raw && avg.indexOf(cols[j]) >= 0 && !Array.isArray(v) ? (over[cols[j]] && over[cols[j]].a !== undefined ? (r[C[over[cols[j]].a]] == null || !r[C[over[cols[j]].b]] ? null : [r[C[over[cols[j]].a]], r[C[over[cols[j]].b]]]) : [v, 1]) : v; if (blank[j]) { v = blank[j].of[v]; if (v == null) return null; } q = x.ix.get(v); if (q == null) { q = x.names.length; x.ix.set(v, q); x.names.push(blank[j] ? blank[j].names[v] : dims[cols[j]][v]); } return q; }), n = w == null ? 1 : r[w];
      if (raw) { da.forEach(function (i) { o.push(typeof r[i] === "number" ? Math.floor(r[i]) : null); }); rows.push(o); return; }
      var key = o.filter(function (_, j) { return sums.indexOf(cols[j]) < 0; }).join("\u0001"), was = by.get(key); if (!was) { o.push(n); by.set(key, o); rows.push(o); return; }
      cols.forEach(function (k, j) { if (sums.indexOf(k) >= 0 && o[j] != null) was[j] = was[j] == null ? o[j] : Array.isArray(o[j]) ? [add(was[j][0], o[j][0]), add(was[j][1], o[j][1])] : add(was[j], o[j]); }); was[cols.length] += n;
    });
    var out = { title: d.title, source: isObj(d.source) && d.source.currency ? { currency: d.source.currency } : {}, dims: {}, cols: raw ? cols : cols.concat([N]), sums: sums.filter(function (k) { return K[k]; }), labels: pick(d.labels, function (k) { return K[k]; }), rows: rows };
    if (d.face) { out.face = pick(d.face, function (k) { return K[k]; }); if (!Object.keys(out.face).length) delete out.face; }
    if (dk.length) out.said = dk; cols.forEach(function (k, j) { if (ds[j]) out.dims[k] = ds[j].names; });
    // a filter goes as the person set it (F738): a name it asks for that no row of the file has goes along as a name, and every month of the data, so what is left of it is nothing here too, and "This month" is the same one
    cols.forEach(function (k, j) { if (ds[j] && set[k]) dims[k].forEach(function (n) { if (set[k][n] && ds[j].names.indexOf(n) < 0) ds[j].names.push(n); }); });
    if (own && d.month && C[d.month] != null) { var ms = {}; d.rows.forEach(function (r) { if (r[C[d.month]]) ms[r[C[d.month]]] = 1; }); out.months = Object.keys(ms).sort(); }
    if (d.month && K[d.month]) out.month = d.month; if (avg.some(function (k) { return K[k]; })) out.avg = avg.filter(function (k) { return K[k]; }); Object.keys(over).forEach(function (k) { if (K[k]) (out.over = out.over || {})[k] = raw ? over[k] : { n: over[k].n, m: over[k].m }; }); if (d.words) out.words = pick(d.words, function (k) { return K[k]; }); if (d.mixed) { out.mixed = pick(d.mixed, function (k) { return K[k]; }); Object.keys(out.mixed).forEach(function (k) { out.mixed[k] = { u: out.mixed[k].u }; }); }
    var ls = links.filter(function (l) { return needs[l.to]; }); if (ls.length) out.links = ls;
    if (d.thing !== undefined) out.thing = d.thing; if (d.hund) out.hund = pick(d.hund, function (k) { return K[k]; }); if (d.filed) out.filed = pick(d.filed, function (k) { return K[k]; });      // `filed`: "%" for a per cent under another name, never the file's own heading
    return { data: out, needs: needs };
  }
  var COMPANY = ["name", "short", "product", "productShort", "title", "colours", "slides", "currency", "terms", "ops", "pages", "admin", "address"];
  P.filecut = { front: front, page: page, asks: asks, figures: figures, slides: slides, sections: sections, company: function (c) { return named(c, COMPANY); }, NAMES: Object.keys(FRONT), COMPANY: COMPANY };
})();
