// The home's pure rules (plan steps U15 and U15b; the owner's observations 121, 128, 129 and 130). Values in, values out: no page, no screen named, so
// the work carries over when the studio becomes a product of its own. Read by the home (views/home.js), by the shell's "Arrange Home
// Page" window (shell/shared.js) and by a downloaded HTML file; checked alone, in Node, by tools/check-homeplan.mjs.
//
//   PORTAL.homeplan.tiles(docs, front) -> [{ key, on }]
//     every tile of the home in the order it shows: `docs` the documents ({ key }) in the shell's order (newest first), `front` what the
//     reader arranged (`order: "mine"` with `keys`, `hide`). Nothing is fixed: the app's own tiles are tiles like any other. A tile whose
//     key the reader's order does not know yet follows those it knows, in the shell's order. `on` false: switched off (the document kept).
//   PORTAL.homeplan.turn(front, key, on) -> front      a tile switched on or off (`hide`); nothing else of `front` changes
//   PORTAL.homeplan.move(docs, front, key, to) -> front the tile put at place `to` (0 the first) of every tile; the order becomes the reader's
//   PORTAL.homeplan.KINDS   what the home holds, in the one order every place lists it (step HO1; the owner, observation 520: "First comes Data
//     sources, then comes Dashboards, then comes Presentations"): the home's row of kinds, New's menu, the tab bar of a phone and a tablet
//   PORTAL.homeplan.folders(list, docs, kind, src) -> { "<id>": { docs, subs } }
//     the folders a list of the home shows (step HO2, observation 496: each list "only shows" its own) and what each holds there: `list` the
//     folders ({ id, in, k }), `docs` what can stand in one ({ kind, folder }), `kind` the list ("all": every kind). One shows when it
//     holds a thing of the list, when a folder in it shows, or when nothing is in it yet and it was made under that list (`k`; under All
//     every empty one; a data source's only where the data sources stand there, `src`: a downloaded file has none; F222)
//   PORTAL.homeplan.lead(items, can) -> key   the figure a dashboard's tile shows large (step FX29, decision 5911): the measure of the first
//     of its tiles that shows a figure added up or counted (`items` in the order they stand, `can` { measure: 1 }); one divided, compared or
//     taken from another dashboard is passed over while a plain one stands; none: "rows", the rows counted. Never a column no tile reads
//   PORTAL.homeplan.look(t) -> { kind, title, controls, legend, caption, opens, counts }
//     what a block of a tile draws on the home, by its kind (`t`, a block's `t`): a chart ("vis", "far") is the chart and its figures
//     alone, its name a small caption under it, no title on top, no controls, no legend, a click opening its dashboard (observation 128); a
//     figure ("fig", "row", "turn") counts up (observation 129); slides and a document's preview as they are.
//   PORTAL.homeplan.count(text) -> { pre, end, dec, sep, post } | null
//     a figure as written ("€12.4M", "16%", "1,204") read as the number that runs and what stays (its signs and unit); null when the
//     text holds no number.
//   PORTAL.homeplan.at(c, k) -> text   the figure written at the moment `k` (0 to 1) of its count, eased out; at 1 the number itself
//   PORTAL.homeplan.write(c, v) -> text   the number `v` written as the figure `c` is (its decimals, its commas, the words round it): what `at`
//     writes each moment, and what a figure that counts on a slide writes (plan step L1: PORTAL.motion.figure asks it, never a second rule)
//   PORTAL.homeplan.anim(b, calm) -> { counts, hold, ms }   whether a block's figures count up (plan step U15f, observation 138: "give a
//     small option to the user about whether he wants animation or not in the same block option"): a figure block ("fig", "row", "turn")
//     counts unless its Animate switch is off (`anim: 0`, kept with the block; on by default) or the reader asked for reduced motion
//     (`calm`); `hold` how long it stays at zero once in view before it runs (so it is seen, never run while the page still comes in),
//     `ms` how long it runs; `turns` whether a turning block of one's own (plan step U15b) moves on: not with its Animate switch off,
//     never with reduced motion. Since observation 460 a tile's own preview ("own", "As it showed") counts its figure and "slides" turn
//     by the same switch
//   PORTAL.homeplan.turning   the one rule of a turning block's beat and order (plan step U15b, the owner's observation 130), lifted from
//     the tile's own "Figures, turning" so that the tile's block and the reader's own turn alike: `BEAT` (one turning moves on each beat,
//     the turnings of the home in turn, never together), `beat(i, n)` which of `n` turnings moves on the beat `i`; `per(n, own)` how many
//     small figures stand under the big one (the tile's own four; a block of one's own all of them up to six, else four to a page);
//     `pool(n, per, own)` how many are shown (the tile's own whole pages); `next(pos, n, per)` the place after `pos` ({ page, at }): the
//     next on its page, then the next page; `jump(i, per)` the place of the `i`th; `index(pos, per)` the other way
//   PORTAL.homeplan.spin      a turning block of one's own as values (plan step U15b): "tfig" figures from any dashboards (`f`, each
//     { src, key, at?, n? } or, a dashboard's own figure since step FX13, { from, std | kpi, name, n? }), "tchart" charts from any dashboards (`c`, each { from, std | kpi, name, n? } or { src, vis: 1, n? }), their
//     order the list's; `clean(b)` the block cleaned (null when nothing good is left); `add(b, items)` items added at the end (one already
//     there not twice; twelve at most), `drop(b, i)` one removed (null when none is left: the block goes), `move(b, i, to)` one put at
//     place `to`, `order(b, idx)` the items in a new order; none of them touches the value given; `fig(x)` one figure of a dashboard cleaned
//     ({ from, std | kpi, name }), as a big figure and a row of figures keep it (step FX13)
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  function ok(k) { return typeof k === "string" && /^[\w.:-]{1,80}$/.test(k) && k !== "__proto__"; }
  function keysOf(docs) { var seen = {}, out = []; (Array.isArray(docs) ? docs : []).forEach(function (d) { var k = d && (typeof d === "string" ? d : d.key); if (ok(k) && !seen[k]) { seen[k] = 1; out.push(k); } }); return out; }
  function plain(front) {                                            // a copy of what was arranged: only the two values this rule reads are cleaned
    var f = front && typeof front === "object" ? JSON.parse(JSON.stringify(front)) : {};
    f.keys = Array.isArray(f.keys) ? f.keys.filter(function (k, i, a) { return ok(k) && a.indexOf(k) === i; }) : [];
    f.hide = Array.isArray(f.hide) ? f.hide.filter(function (k, i, a) { return ok(k) && a.indexOf(k) === i; }) : [];
    return f;
  }
  function order(keys, f) {
    if (f.order !== "mine") return keys.slice();
    var at = {}; f.keys.forEach(function (k, i) { at[k] = i; });
    return keys.map(function (k, i) { return [k, at[k] != null ? at[k] : 1e6 + i]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; });
  }
  function tiles(docs, front) { var f = plain(front); return order(keysOf(docs), f).map(function (k) { return { key: k, on: f.hide.indexOf(k) < 0 }; }); }
  function turn(front, key, on) {
    var f = plain(front); if (!ok(key)) return f;
    f.hide = f.hide.filter(function (k) { return k !== key; }); if (!on) f.hide.push(key);
    return f;
  }
  function move(docs, front, key, to) {
    var f = plain(front), all = order(keysOf(docs), f), i = all.indexOf(key); if (i < 0) return f;
    var j = Math.max(0, Math.min(all.length - 1, Math.round(+to || 0)));
    all.splice(i, 1); all.splice(j, 0, key);
    f.order = "mine"; f.keys = all.concat(f.keys.filter(function (k) { return all.indexOf(k) < 0; }));      // keys of documents not here now keep their places after
    return f;
  }
  var MUTE = { text: 1, slicer: 1, timeline: 1 };                    // a tile that shows no figure of its own measure, or only leads to one
  function lead(items, can) {
    var own = (Array.isArray(items) ? items : []).filter(function (x) { return x && !x.from && !MUTE[x.form] && typeof x.m === "string" && can && can[x.m]; });
    var plain = own.filter(function (x) { return !x.per && !x.op && !x.calc; })[0] || own[0];
    return plain ? plain.m : "rows";
  }
  var LOOK = {
    vis: "chart", far: "chart", fig: "figure", row: "figure", turn: "figure", tfig: "figure", tchart: "charts", slides: "slides", own: "own"
  };
  function look(t) {
    var kind = LOOK[t] || "own", chart = kind === "chart" || kind === "charts";
    return { kind: kind, title: !chart, controls: !chart, legend: !chart, caption: chart, opens: chart, counts: kind === "figure" || t === "own", turns: t === "tfig" || t === "tchart" || t === "slides" };
  }
  function count(text) {
    var m = /^(\D*?)(\d[\d,]*\.?\d*)([\s\S]*)$/.exec(String(text == null ? "" : text)); if (!m) return null;
    var end = parseFloat(m[2].replace(/,/g, "")); if (!isFinite(end)) return null;
    return { pre: m[1], end: end, dec: (m[2].split(".")[1] || "").length, sep: m[2].indexOf(",") >= 0, post: m[3], text: String(text) };
  }
  function ease(k) { k = Math.max(0, Math.min(1, +k || 0)); return 1 - Math.pow(1 - k, 2); }      // eased out evenly enough to be seen counting (U15f)
  var HOLD = 350, RUN = 1600;
  function anim(b, calm) { var t = b && typeof b === "object" ? b.t : b, L = look(t), still = !!(b && b.anim === 0) || !!calm, on = L.counts && !still; return { counts: on, turns: L.turns && !still, hold: on ? HOLD : 0, ms: on ? RUN : 0 }; }
  // ---- the one rule of a turning block's beat and order (plan step U15b): the tile's own "Figures, turning" and the reader's own
  var BEAT = 1000, PER = 4, MAXN = 12;
  function n0(n) { n = Math.floor(+n || 0); return n > 0 ? n : 0; }
  function per(n, own) { n = n0(n); return own ? (n >= 1 && n <= 6 ? n : PER) : PER; }
  function pool(n, p, own) { n = n0(n); p = n0(p) || 1; return own ? n : Math.min(n, Math.max(p, Math.floor(n / p) * p)); }
  function next(pos, n, p) {
    n = n0(n); p = n0(p) || 1; var pages = Math.ceil(n / p) || 1, page = n0(pos && pos.page) % pages, at = n0(pos && pos.at) + 1;
    if (at >= Math.min(p, n - page * p)) { at = 0; if (pages > 1) page = (page + 1) % pages; }
    return { page: page, at: at };
  }
  function jump(i, p) { i = n0(i); p = n0(p) || 1; return { page: Math.floor(i / p), at: i % p }; }
  function index(pos, p) { p = n0(p) || 1; return n0(pos && pos.page) * p + n0(pos && pos.at); }
  function beatOf(i, n) { n = n0(n); return n ? n0(i) % n : -1; }
  // ---- a turning block of one's own as values (plan step U15b)
  function sKey(k) { return typeof k === "string" && /^[\w.:-]{1,80}$/.test(k) && k !== "__proto__"; }
  function sWords(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function sPlace(v) { v = +v; return v >= 0 && v < 100 && v === Math.floor(v) ? v : null; }
  function sItem(t, x) {
    if (!x || typeof x !== "object") return null; var o, n = sWords(x.n, 80);
    if (t === "tfig" && !x.from) {                                   // (a figure of a dashboard, `from`, is kept as a chart of one is, below: step FX13)
      if (!sKey(x.src) || !/^\w{1,40}$/.test(x.key || "")) return null; o = { src: x.src, key: x.key }; if (sPlace(x.at) != null) o.at = sPlace(x.at);
    } else if (x.vis) {
      if (!sKey(x.src)) return null; o = { src: x.src, vis: 1 };
    } else {
      if (!sKey(x.from)) return null; o = { from: x.from };
      if (typeof x.std === "string" && sKey(x.std)) o.std = x.std;
      else if (x.kpi && typeof x.kpi === "object" && !Array.isArray(x.kpi)) { var j = ""; try { j = JSON.stringify(x.kpi); } catch (e) { j = ""; } if (!j || j.length > 6000 || /<|javascript:/i.test(j)) return null; o.kpi = JSON.parse(j); }
      else return null;
      var nm = sWords(x.name, 120); if (nm) o.name = nm;
    }
    if (n) o.n = n; return o;
  }
  function sId(x) { return x.src && x.key ? "f|" + x.src + "|" + x.key + "|" + (x.at == null ? "" : x.at) : x.vis ? "v|" + x.src : "c|" + x.from + "|" + (x.std || JSON.stringify(x.kpi)); }
  // one figure of a dashboard as a block keeps it (step FX13): { from, std: a tile's id | kpi: a description, name } or null
  function sFig(x) { return x && typeof x === "object" && x.from ? sItem("tchart", { from: x.from, std: x.std, kpi: x.kpi, name: x.name }) : null; }
  function sList(b) { return b && b.t === "tfig" ? "f" : b && b.t === "tchart" ? "c" : null; }
  function sClean(b) {
    var L = sList(b); if (!L) return null;
    var seen = {}, out = (Array.isArray(b[L]) ? b[L] : []).map(function (x) { return sItem(b.t, x); }).filter(function (x) { if (!x) return false; var k = sId(x); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, MAXN);
    if (!out.length) return null;
    var o = { t: b.t }; if (b.sz === "s" || b.sz === "h" || b.sz === "f") o.sz = b.sz; if (b.anim === 0) o.anim = 0;
    var n = sWords(b.n, 80); if (n) o.n = n; o[L] = out; return o;
  }
  function sAdd(b, items) { var c = sClean(b) || (sList(b) ? { t: b.t } : null); if (!c) return null; var L = sList(c); c[L] = (c[L] || []).concat(Array.isArray(items) ? items : [items]); return sClean(c); }
  function sDrop(b, i) { var c = sClean(b); if (!c) return null; var L = sList(c); i = Math.floor(+i); if (!(i >= 0 && i < c[L].length)) return c; c[L].splice(i, 1); return c[L].length ? c : null; }
  function sMove(b, i, to) { var c = sClean(b); if (!c) return null; var L = sList(c), l = c[L]; i = Math.floor(+i); if (!(i >= 0 && i < l.length)) return c; var j = Math.max(0, Math.min(l.length - 1, Math.round(+to || 0))), x = l.splice(i, 1)[0]; l.splice(j, 0, x); return c; }
  function sOrder(b, idx) { var c = sClean(b); if (!c) return null; var L = sList(c), l = c[L], seen = {}, out = (Array.isArray(idx) ? idx : []).map(function (k) { k = Math.floor(+k); if (seen[k] || !(k >= 0 && k < l.length)) return null; seen[k] = 1; return l[k]; }).filter(Boolean);
    l.forEach(function (x, k) { if (!seen[k]) out.push(x); }); c[L] = out; return c; }
  function write(c, v) {
    if (!c) return "";
    var t = (+v || 0).toFixed(c.dec); if (c.sep) t = t.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return c.pre + t + c.post;
  }
  function at(c, k) {
    if (!c) return "";
    if (+k >= 1) return c.text;
    return write(c, c.end * ease(k));
  }
  function folders(list, docs, kind, src) {
    var out = {}, mine = {}, any = {}, all = kind === "all";
    docs.forEach(function (d) { if (!d.folder) return; any[d.folder] = 1; if (all ? d.kind !== "data" || src : d.kind === kind) mine[d.folder] = (mine[d.folder] || 0) + 1; });
    function inside(f) { return list.filter(function (x) { return x["in"] === f.id; }); }
    function full(f) { return !!any[f.id] || inside(f).some(full); }
    function see(f) {
      var subs = inside(f).filter(see).length;
      if (!subs && !mine[f.id] && (full(f) || (all ? f.k === "data" && !src : f.k !== kind))) return false;
      out[f.id] = { docs: mine[f.id] || 0, subs: subs }; return true;
    }
    list.forEach(see); return out;
  }
  P.homeplan = { folders: folders, tiles: tiles, turn: turn, move: move, lead: lead, look: look, count: count, at: at, write: write, ease: ease, anim: anim, kinds: Object.keys(LOOK), KINDS: ["data", "dashboard", "presentation"],
    turning: { BEAT: BEAT, PER: PER, beat: beatOf, per: per, pool: pool, next: next, jump: jump, index: index },
    spin: { MAX: MAXN, clean: sClean, add: sAdd, drop: sDrop, move: sMove, order: sOrder, id: sId, list: sList, fig: sFig } };
})();
