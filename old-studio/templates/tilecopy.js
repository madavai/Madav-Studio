// A tile copied, by one function, whatever asks for it (PORTAL.tilecopy; step CD1, the points F196, F197, B13 and B17): Duplicate, a paste,
// Send to…, the New screen's picker, Add an existing chart and the copy of a whole dashboard. Pure: values in, values out; no page, no
// screen, no element and no browser call. tools/check-tilecopy.mjs checks it, run by tests/test_tilecopy.py.
//
// What was wrong before: a chart keeps the KEYS of its columns ("m0", "d1"), which another data source gives to other columns. Copied as it
// stood, "Sales" showed that dashboard's Budget under the title Sales. So a chart that lands where another source is read keeps where its
// figures come from: the DATA SOURCE itself, never the dashboard it was copied from, which may be filtered, changed or deleted.
//
//   give(tiles, o) -> { tiles, ids, lost }
//     `tiles` as a dashboard keeps them. o: { here (the dashboard they stand on), to (where they land), base(key) -> { key, whl } | null (the
//     data source a dashboard reads; `whl`: that source is itself a dashboard, so its own filters must not reach the copy), id(), tid() (a new
//     tile's and a new table's id), std(from, id) -> description | null (a tile named by its id alone), name(tile) -> text, cols(key) ->
//     [[column's key, its name]], all (the ids of every tile of `here`) }.
//     Landing where the same source is read a chart is an ordinary chart of that dashboard; elsewhere `type: "far"` with `from`. Tiles copied
//     together keep what ties them (a chart to its table); what names a tile, a tab or a step that does not come along is left out. `ids`: each
//     old id -> its new one. `lost`: [{ tile, what }], a column a controller drives that is not there: said by the place, never dropped in silence
//     What a copy does with every key a tile holds is one table, WAYS, by kind and name; the whole list with the reasons is tests/tile_keys.json, held
//     against the cleaner itself. A key this table does not name is kept word for word, one nobody has written down yet too: never left out for its name
//   far(d, from, o) -> a chart's description as the tile of another source: what the TILE wears (LIFT: its note, look, callouts…) stands on the
//     tile, the rest in `kpi`. o: { id, size, name, whl }
//   own(t) -> the way back: such a tile as an ordinary chart
//   live(t, here, o) -> a tile that follows the one it was made from: `li` { at (its dashboard), id (the tile) }, and what that tile is now
//   free(t, to, base) -> a live tile let go: it stands by itself on the dashboard `to`
//   follow(t, now) -> `t` as the tile it follows is now: its own place, size, tab and steps kept
//   same(a, b) -> do two tiles show the same thing (place and size aside)?
//   twin(kept, from, to, o) -> what a whole dashboard keeps, under another key: every view with its tiles, tabs, steps, theme, filters and looks. Its
//     tiles get ids of their own (o.id, o.tid), those its file made the ids the new key gives them. -> { kept, ids }
//   odd(t, mine, others) -> an ordinary chart whose title names a column of ANOTHER source by the very key it holds, while here that key is another
//     column: what a copy sent before step CD1 looks like ("Sales", showing Budget). mine: [[key, name]]; others: [{ key, name, whl, cols }].
//     -> { says, is, all: [{ key, name, whl }] (the sources that have it) } or null. It is said on the tile and changed by the person's press alone; a title that names neither tells nothing, nor one the person said is right (`ttr`)
//   part(store, from, to, ids) -> of a table kept by dashboard ("page-x") or by chart ("page-x|tile"), the copy's own entries
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var LIFT = ["memo", "wn", "wo", "fx", "co", "tn", "tp", "mt"], PAGE = /^page-[a-z0-9]{4,12}$/;
  // what a copy does with what a tile holds, by kind of tile (`tile`: every kind; `figure`: a figure inside one) and name; all else is kept.
  //   new     an id of its own                       place   where it stood: never comes along
  //   steps   of this dashboard's own steps and looks: stays where the copy lands on the same dashboard, else left out
  //   ties    names other tiles, a tab, a step or a look: turned to the copies that came along, left out where one did not
  //   names   the tile it belongs to: turned to its copy, else as it was          source   turned to what is read where it lands
  //   follows  a live tile's first: a copy on another dashboard stands by itself
  var WAYS = {
    tile: { id: "new", tab: "place", at: "place", over: "place", hide: "place", shows: "steps", se: "steps", pk: "steps", mo: "ties", rc: "ties", on: "ties" },
    far: { from: "source", whl: "source", std: "source", li: "follows" }, shape: { zn: "place" }, table: { "tb.id": "new" }, lchart: { "lk.tb": "names" },
    ctl: { dv: "source", "ob.lk": "steps", "ob.src": "ties", "ob.wf": "ties", "ob.sc": "ties" }, figure: { from: "source", whl: "source" }
  };
  function kindOf(t) { return t.type === "far" ? "far" : t.kind ? String(t.kind) : "chart"; }
  function those(kind, way) { var o = Object.assign({}, WAYS.tile, kind !== "tile" && kind !== "figure" && Object.prototype.hasOwnProperty.call(WAYS, kind) ? WAYS[kind] : null); return Object.keys(o).filter(function (k) { return o[k] === way; }); }
  function drop(t, kind, way) { those(kind, way).forEach(function (k) { var p = k.split("."), v = p.length > 1 ? t[p[0]] : t; if (isObj(v)) delete v[p[p.length - 1]]; }); }
  var PLACE = those("tile", "place"), STEP = those("tile", "steps"), TIES = those("tile", "ties");
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function chart(t) { return isObj(t) && (t.type === "far" || (t.type === "kpi" && !t.kind && t.form !== "text")); }
  function far(d, from, o) {
    o = o || {}; var k = copy(d) || {}, t = { id: String(o.id || ""), type: "far", from: from, size: o.size || k.size || "w6" };
    LIFT.forEach(function (f) { if (k[f] != null && k[f] !== "") t[f] = k[f]; delete k[f]; });
    TIES.concat(STEP).forEach(function (f) { if (k[f] != null) t[f] = k[f]; delete k[f]; });
    ["id", "size"].concat(PLACE).forEach(function (f) { delete k[f]; });
    t.kpi = k; if (o.name) t.name = String(o.name); if (o.whl) t.whl = 1; return t;
  }
  function own(t) {      // what the tile wears lies on its chart; its name is the chart's title there
    var d = copy(t.kpi) || {}; Object.keys(t).forEach(function (f) { if (["type", "from", "size", "kpi", "std", "name", "whl", "li"].indexOf(f) < 0 && t[f] != null) d[f] = copy(t[f]); });
    d.type = "kpi"; d.size = t.size || d.size || "w6"; return d;
  }
  // of a whole dashboard: every id, wherever a view keeps it (a tile's, a step's, a connector's, a look's), as a word of its own, put to the new one. Only
  // ids the app made are given new ones (`MADE`): one that could be a person's word stays as it is, as a tile's id is the dashboard's own
  function ided(v, ids, pre) {
    function word(s) { return s.length > 300 ? s : s.replace(/[\w-]+/g, function (w) { return Object.prototype.hasOwnProperty.call(ids, w) ? ids[w] : pre && (w === pre[0] || w.indexOf(pre[0] + "-") === 0) ? pre[1] + w.slice(pre[0].length) : w; }); }
    if (typeof v === "string") return word(v); if (Array.isArray(v)) return v.map(function (x) { return ided(x, ids, pre); }); if (!isObj(v)) return v;
    var o = {}; Object.keys(v).forEach(function (k) { o[word(k)] = SAYS[k] && typeof v[k] === "string" ? v[k] : ided(v[k], ids, pre); }); return o;
  }
  var SAYS = { title: 1, note: 1, memo: 1, name: 1, t: 1, nm: 1, uname: 1 }, MADE = /^[ko](?=[a-z]*\d)[a-z0-9]{7,}$/;      // words a person wrote: never an id
  // where the figures inside a tile come from (a living block, a shape that fills, a figure in words): `at(from)` -> { from, whl }. `whl` is a figure in
  // words' own (`fg`): a block and a shape read their source without any dashboard's filters by themselves, and a block may hold any value of its own
  function figs(v, at, as) {
    if (Array.isArray(v)) { v.forEach(function (x) { figs(x, at, as); }); return; } if (!isObj(v)) return;
    if (typeof v.from === "string" && PAGE.test(v.from) && (v.kpi || v.std)) { var x = at(v.from); if (x) { v.from = x.from; if (as === "fg") { if (x.whl) v.whl = 1; else delete v.whl; } } return; }
    Object.keys(v).forEach(function (k) { if (typeof v[k] === "object") figs(v[k], at, k); });
  }
  // what ties a tile to others, at the places that hold an id and nowhere else (a shop called as a tile's id stays a shop): put to the copies' ids. `away`:
  // it lands on another dashboard, so what names a tile, a tab, a step or a look that is not there is left out. `gone(id)`: did that tile stay behind?
  function tied(t, ids, away, gone) {
    function to(id) { return typeof id === "string" && Object.prototype.hasOwnProperty.call(ids, id) ? ids[id] : id; } function off(id) { return away && typeof id === "string" && gone(id); }
    var by = isObj(t.mo) && t.mo.by, ob = t.kind === "ctl" && isObj(t.ob) ? t.ob : null, W = ob && ob.wf;
    if (isObj(by) && by.id != null) { if (off(by.id)) delete t.mo; else by.id = to(by.id); }
    if (Array.isArray(t.rc)) {
      t.rc = t.rc.filter(function (r) { return !isObj(r) || !(off(r.ctl) || off(r.of) || (Array.isArray(r.things) && r.things.some(off)) || (away && r.t === "look")); }); if (!t.rc.length) delete t.rc;
      (t.rc || []).forEach(function (r) { if (!isObj(r)) return; ["ctl", "of"].forEach(function (k) { if (r[k] != null) r[k] = to(r[k]); }); if (Array.isArray(r.things)) r.things = r.things.map(to); });
    }
    if (isObj(t.on)) { if (away && (t.on.go === "tab" || t.on.go === "step" || (Array.isArray(t.on.things) && t.on.things.some(off)))) delete t.on; else if (Array.isArray(t.on.things)) t.on.things = t.on.things.map(to); }
    if (t.kind === "lchart" && isObj(t.lk) && t.lk.tb != null) t.lk.tb = to(t.lk.tb);
    if (!ob) return t;
    if (off(ob.src)) delete ob.src; else if (ob.src != null) ob.src = to(ob.src);
    if (isObj(W) && Array.isArray(W["in"])) { if (W["in"].some(off)) delete ob.wf; else W["in"] = W["in"].map(to); }
    if (Array.isArray(ob.sc)) ob.sc.forEach(function (s) { if (!isObj(s) || !isObj(s.at)) return; var n = {}; Object.keys(s.at).forEach(function (id) { if (!off(id)) n[to(id)] = s.at[id]; }); s.at = n; });
    return t;
  }
  // what a controller drives, by its columns' names on the other source: { dv } or { what } the name that is not there
  function driven(dv, mine, theirs) {
    var out = copy(dv), what = "";
    ["g", "m", "m2"].forEach(function (f) {
      if (what || out[f] == null) return; var nm = (mine.filter(function (c) { return c[0] === out[f]; })[0] || [])[1], hit = nm == null ? null : theirs.filter(function (c) { return String(c[1]).toLowerCase() === String(nm).toLowerCase(); })[0];
      if (hit) out[f] = hit[0]; else what = nm == null ? String(out[f]) : String(nm);
    });
    if (!what && out.d === "month" && !theirs.some(function (c) { return c[0] === "month"; })) what = "Month";
    return what ? { what: what } : { dv: out };
  }
  function give(tiles, o) {
    var here = o.here, to = o.to, same = here === to, S = o.base(here), T = o.base(to), as1 = !!(S && T && S.key === T.key), ids = {}, lost = [], out = [];
    function at(from) { if (same) return null; var B = o.base(from); return !B ? null : T && B.key === T.key ? { from: to } : { from: B.key, whl: B.whl }; }
    (tiles || []).forEach(function (t0) {
      var t = copy(t0), d, kd;
      if (!t.type) { d = o.std ? o.std(here, t.id) : null; if (!d) { lost.push({ tile: o.name ? o.name(t0) : "", what: "" }); return; } t = Object.assign(copy(d), t, { type: "kpi" }); }
      kd = kindOf(t); drop(t, kd, "place"); if (!same) { drop(t, kd, "steps"); drop(t, kd, "follows"); }
      if (t.type === "far" && !same) {
        var x = at(t.from);
        if (t.std && x && (d = copy(o.std ? o.std(t.from, t.std) : null))) { if (!d.title && t.name) d.title = t.name; t.kpi = d; delete t.std; }
        if (x && x.from === to && t.kpi) t = own(t); else if (x && t.kpi) { t.from = x.from; if (x.whl) t.whl = 1; else delete t.whl; }
      } else if (!same && chart(t) && !S) { lost.push({ tile: o.name ? o.name(t0) : "", what: "" }); return;      // its data source is not here: never laid down on another one's columns
      } else if (!same && !as1 && chart(t)) t = far(t, S.key, { id: t.id, size: t.size, name: o.name ? o.name(t0) : "", whl: S.whl });
      else if (!same && !chart(t)) {
        ["ob", "tb", "bk"].forEach(function (k) { figs(t[k], at, k); });
        if (t.kind === "ctl" && t.dv && !as1) { var r = driven(t.dv, o.cols(here) || [], T ? o.cols(to) || [] : []); if (r.dv) t.dv = r.dv; else { delete t.dv; lost.push({ tile: o.name ? o.name(t0) : "", what: r.what }); } }
      }
      ids[t0.id] = o.id(); if (t.kind === "table" && isObj(t.tb) && o.tid) t.tb.id = o.tid();
      out.push(t);
    });
    var gone = {}; if (!same) (o.all || []).forEach(function (id) { if (!ids[id]) gone[id] = 1; });
    out = out.map(function (t) { t.id = ids[t.id]; return tied(t, ids, !same, function (id) { return gone[id] === 1; }); });
    return { tiles: out, ids: ids, lost: lost };
  }
  function live(t, here, o) { var n = t.type === "far" ? Object.assign(copy(t), { id: String(o.id || ""), size: t.size || "w6" }) : far(t, here, o); PLACE.concat(STEP, TIES).forEach(function (f) { delete n[f]; }); n.li = { at: here, id: String(t.id) }; return n; }
  // a live tile let go of the one it followed: by itself on the dashboard `to`, as a copy put there would be
  function free(t, to, base) { var n = copy(t), B = base(n.from), T = base(to); delete n.li; if (!B || !n.kpi) return n; if (T && T.key === B.key) return own(n); n.from = B.key; if (B.whl) n.whl = 1; else delete n.whl; return n; }
  var OWN = ["id", "size", "li"].concat(TIES, PLACE, STEP);
  function bare(t) { var n = copy(t) || {}; OWN.forEach(function (f) { delete n[f]; }); return n; }
  function follow(t, now) { var n = bare(now); OWN.forEach(function (f) { if (t[f] != null) n[f] = copy(t[f]); }); return n; }
  function flat(v) { return Array.isArray(v) ? v.map(flat) : isObj(v) ? Object.keys(v).sort().reduce(function (o, k) { if (v[k] !== undefined && v[k] !== "" && v[k] !== null && v[k] !== false) o[k] = flat(v[k]); return o; }, {}) : v; }
  function same(a, b) { return JSON.stringify(flat(bare(a))) === JSON.stringify(flat(bare(b))); }
  function twin(kept, from, to, o) {
    var ids = {}, k = copy(kept) || {}; function all(l) { (Array.isArray(l) ? l : []).forEach(function (t) {
      if (!isObj(t) || typeof t.id !== "string") return; if (!ids[t.id] && MADE.test(t.id)) ids[t.id] = o.id();
      if (isObj(t.tb) && typeof t.tb.id === "string" && MADE.test(t.tb.id) && !ids[t.tb.id]) ids[t.tb.id] = o.tid(); }); }
    (Array.isArray(k.views) ? k.views : [k]).forEach(function (v) { if (!isObj(v)) return; all(v.items); });
    all(k.inbox); return { kept: ided(k, ids, [from, to]), ids: ids };
  }
  function part(store, from, to, ids) {
    var out = {}; Object.keys(isObj(store) ? store : {}).forEach(function (k) { if (k !== from && k.indexOf(from + "|") !== 0) return; out[ided(k, ids, [from, to])] = ided(copy(store[k]), ids, [from, to]); }); return out;
  }
  // does the text begin with these words, or hold them as words of its own?
  function low(v) { return " " + String(v == null ? "" : v).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " "; }
  function odd(t, mine, others) {
    if (!chart(t) || t.type === "far" || t.ttr || !t.m || !t.title) return null; var ti = low(t.title), is = (mine.filter(function (c) { return c[0] === t.m; })[0] || [])[1]; if (is == null) return null;
    if (mine.some(function (c) { return c[0] !== "month" && low(c[1]).trim() && ti.indexOf(low(c[1])) >= 0; })) return null;      // it names a column of this very source: nothing to say
    var hit = (others || []).filter(function (o) { var n = (o.cols.filter(function (c) { return c[0] === t.m; })[0] || [])[1]; return n != null && low(n).trim() && ti.indexOf(low(n)) === 0; });
    if (!hit.length) return null; var n = hit[0].cols.filter(function (c) { return c[0] === t.m; })[0][1];
    return { says: String(n), is: String(is), all: hit.map(function (o) { return { key: o.key, name: o.name, whl: o.whl }; }) };
  }
  P.tilecopy = { odd: odd, give: give, far: far, own: own, live: live, free: free, follow: follow, same: same, twin: twin, part: part, LIFT: LIFT, WAYS: WAYS };
})();
