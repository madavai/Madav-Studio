// The pivot table drawn (PORTAL.pivotDraw; steps PT1 and PT1b; the owner, 23 December 2026: "the pivot table is not dynamic in our dashboards").
// ONE drawing for the app and a downloaded file (decision 9965; point V22: "it opens, shuts, orders and filters as in the app"): any number of
// rows with sub-totals at every level that open and shut, up to two fields across, every value under every column, filters in a row over the
// table and on each heading, the order by a press on a heading, a search, colour by value, and what a figure is made of in its foot. It works
// nothing out (PORTAL.pivot `work` did) and holds no page, screen or store: whoever holds the lines hands
//   E { pv, W: the working out, st: the visit's own { sort, own, q, open, at, back, again }, put(pv, more?): a change of what is kept,
//       h, icon, grouped, pct, low, t?: how the holder makes a node, an icon, a figure, a share, a word inside a line, a translation,
//       base(k): a field's name, group(e): a field as a column (PORTAL.pivot.fields), vals: each value's { label, fmt(v), cur, avg } (null: a grouping counted),
//       day(k), dims: the groupings a filter can be added on [{ key, label }], recs: ["record", "records"], title, n: rows in sight, cf: colour by value,
//       root(): where its lists hang, editing(): on the editing screen, hand?(part), still: drawn for a file it cannot be worked out in,
//       tileOwn?: [{ label, names, drop? }] the tile's own filters, own?(): those in words, pair(e, member) -> [grouping, value] | null, isOn(grouping, value),
//       count?(numbers): how many records those lines stand for, where a file holds them added up,
//       press(node, fn), pick(pairs): the page filtered, lines?(numbers, title, said): the lines behind a figure shown (none: See the rows is greyed with its reason), note(text) }
//   -> { node, narrowed(), sheet() -> { head, rows() }: the table as it stands, for a spreadsheet }
// It stands with the pivot's rules, after the shell (templates/shell.html, the script `shell-pivot`), handed to a downloaded file that holds a pivot.
PORTAL.pivotDraw = function (E) {
  "use strict";
  var PV = PORTAL.pivot, h = E.h, pv = E.pv, W = E.W, st = E.st, put = E.put, base = E.base, group = E.group, VM = E.vals, F = pv.r.concat(pv.c), nr = pv.r.length, nc = pv.c.length, nV = pv.v.length;
  var FUN = ["M4 5h16l-6 7v6l-4 2v-8z"];
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function SO() { return st.own ? st.sort : pv.so || null; }      // the order that stands: a visit's own press, else what is kept with the pivot
  function fname(e) { return PV.fieldName(e, base(e.k)); }
  // what the figures are narrowed to, the panel's own words as one line ("Only Shop, keeping the 5 largest of Product."), or nothing: a picture of the
  // table says it under it, where the row of filters is put away (`pvFit`)
  function narrowed() {
    var T = function (w) { var k = String(w).trim(), x = E.t ? E.t(k) : k; return String(w).replace(k, function () { return x; }); };
    var s = PV.narrows(pv, { field: fname, only: function (e) { return (e.out || []).length ? T(kept(e)) : ""; }, words: T, num: E.grouped, own: function () { return E.own ? E.own() : []; }, cuts: function (e) { return group(e).keys.length > e.top; } })
      .map(function (x) { return x[1] ? x[0] : T(x[0]); }).join("").replace(/^,\s*/, ""); return s && s.charAt(0).toUpperCase() + s.slice(1) + ".";
  }
  function vname(i) { var x = pv.v[i]; return PV.valueName(x, x.k ? base(x.k) : VM[i].label); }
  function write(i, s) {
    if (s.v == null) return s.dash ? "\u2013" : ""; var x = pv.v[i], v = s.v, sg = s.signed && v > 0 ? "+" : "", ag = x.k ? "count" : x.ag || "";
    if (s.as === "pct") return (v < 0 ? "" : sg) + E.pct(v); if (s.as === "idx") return v.toFixed(2); if (s.as === "rank") return String(v);
    if (ag === "count" || ag === "diff") return sg + E.grouped(v);
    return sg + ((ag === "avg" || ag === "sd" || ag === "med") && !VM[i].cur && !VM[i].avg && PORTAL.figures.mid(v) || VM[i].fmt(v));
  }
  function member(p) { var G = W.F[p[0]]; return p[1] === PV.REST ? "All others" : G && G.names ? G.names(p[1]) : p[1]; }
  // a row's members as the page's filters take them, or nothing where one of them is no member of a grouping (a quarter, a step, All others)
  function pairs(r, c) {
    var wt = W.what(r, c || { j: 0, b: 0 }), w = c ? wt.row.concat(wt.col) : wt.row, out = [], ok = w.length > 0;
    w.forEach(function (p) { var x = p[1] === PV.REST ? null : E.pair(F[p[0]], p[1]); if (x) out.push(x); else ok = false; });
    return ok ? out : null;
  }
  var wrap = h("div", { cls: "wg-body wg-pvb" }), find = h("input", { type: "search", cls: "wg-pvq", placeholder: "Search the rows", "aria-label": "Search the rows", value: st.q });
  var fb = h("div", { cls: "wg-pvfb", role: "group", "aria-label": "Filters" }), holder = h("div", { cls: "heat-wrap wg-pvw" }), foot = h("div", { cls: "wg-pvft", role: "status" }), tools = h("div", { cls: "wg-pvbar" }, [find]);
  if (E.n) holder.style.maxHeight = (E.n + 3) * 34 + "px";
  find.addEventListener("input", function () { st.q = find.value; paint(); });
  if (nr > 1) [["Open all", true], ["Shut all", false]].forEach(function (x) {
    var b = h("button", { type: "button", cls: "btn wg-pvoa", text: x[0] });
    b.addEventListener("click", function () { st.open = {}; if ((pv.st === "shut") === x[1] || pv.op) { if (E.editing()) { var p2 = copy(pv); if (x[1]) delete p2.st; else p2.st = "shut"; delete p2.op; put(p2); return; } W.groups().forEach(function (g) { st.open[g] = x[1]; }); } paint(); });
    tools.appendChild(b);
  });
  // ---- the filters: a row over the table, and a funnel on each heading; one list, the app's own (PORTAL.kpiHost.pop's)
  function live1(e, box, ix) { return !!((e.out || []).length || e.min != null || (e.top && box !== "f" && W.folded(box === "c", ix))); }      // the largest only counts as a filter where it leaves something out
  function kept(e) { var G = group(e), ks = G.keys.filter(function (k) { return e.out.indexOf(k) < 0; }); return ks.length > 2 ? E.grouped(ks.length) + " kept" : ks.map(function (k) { return G.names ? G.names(k) : k; }).join(", ") || "none"; }
  function says(e) { return [(e.out || []).length ? kept(e) : e.top || e.min != null ? "" : "All", e.top ? "top " + e.top : "", e.min != null ? "at least " + E.grouped(e.min) : ""].filter(Boolean).join(", "); }
  function setF(box, ix, ch, again) { var p2 = copy(pv), e = p2[box][ix]; Object.keys(ch).forEach(function (k) { if (ch[k] == null) delete e[k]; else e[k] = ch[k]; }); if (again) { var ol = E.root().querySelector(".wg-pvfl"), q = ol && ol.getBoundingClientRect(); again.stood = q ? { x: q.left, y: q.top, h: q.height } : null; st.again = again; } put(p2); }      // (where the list stood: it is opened again at that very place, though what is drawn anew moves its heading: the reviewer's F78)
  function inHand(part) { if (E.hand) E.hand(part); }      // on the editing screen a heading pressed is also the part in hand: the right panel shows its card
  function listOf(by, box, ix, K, stood) {
    var e = pv[box][ix], G = group(e), keys = PV.listed(G), out = (e.out || []).slice(), K2 = K || {};
    function set(o2) { setF(box, ix, { out: o2.length && o2.length < keys.length ? o2 : null }, { box: box, ix: ix, K: K2, chip: by.hasAttribute("data-chip") }); }
    var below = box === "f" || !nV ? [] : [null, { head: "Or keep only" }].concat([3, 5, 10].map(function (n) { return { t: "Top " + n, on: e.top === n, role: "menuitemradio", fn: function () { setF(box, ix, { top: e.top === n ? null : n }); } }; }));
    if (below.length) {
      var num = h("input", { type: "number", cls: "wg-pvmin", placeholder: "At least", "aria-label": "At least", value: e.min == null ? "" : String(e.min) }), numBox = PORTAL.ticks.figure(num);      // typed and said as every figure is (step R-Typed, decision 10226), in a file too
      num.addEventListener("change", function () { setF(box, ix, { min: num.value.trim() === "" || !isFinite(PORTAL.ticks.value(num)) ? null : PORTAL.ticks.value(num) }); }); num.addEventListener("click", function (ev) { ev.stopPropagation(); }); below.push(numBox);
    }
    return PORTAL.ticks.open({ by: by, again: true, stood: stood, host: E.root(), side: "end", cls: "wg-hpop wg-pvfl", label: "Filter " + fname(e), many: E.low(base(e.k)) + " values", own: G.kind === "word", none: "Nothing to choose from.", keep: K2,
      list: keys.map(function (k) { return [k, null, G.names ? G.names(k) : k]; }), on: function (k) { return out.length > 0 && out.indexOf(k) < 0; },
      toggle: function (k) { set(!out.length ? keys.filter(function (y) { return y !== k; }) : out.indexOf(k) >= 0 ? out.filter(function (y) { return y !== k; }) : out.concat([k])); }, clear: function () { set([]); }, below: below });
  }
  function funnel(box, ix) {
    var e = pv[box][ix], b = h("button", { type: "button", cls: "wg-pvfun" + (live1(e, box, ix) ? " on" : ""), title: "Filter " + fname(e), "aria-label": "Filter " + fname(e), "aria-haspopup": "menu", "data-f": box + ix }, [E.icon(FUN)]);
    b.addEventListener("click", function (ev) { ev.stopPropagation(); if (PORTAL.menu.of(b)) { PORTAL.menu.shut(PORTAL.menu.of(b).el); return; } listOf(b, box, ix); inHand(box + ":" + ix); }); return b;
  }
  function chips() {
    fb.textContent = ""; fb.appendChild(h("span", { cls: "wg-pvfl0" }, [E.icon(FUN), h("span", { text: "Filters" })]));
    (E.tileOwn || []).forEach(function (o) {      // a filter of the tile's own, kept before by the names it keeps: shown here, taken off here
      var x0 = o.drop ? h("button", { type: "button", cls: "wg-pvfx", title: "Take this filter off", "aria-label": "Take this filter off" }, [E.icon(["M6 6l12 12", "M18 6L6 18"])]) : null; if (x0) x0.addEventListener("click", o.drop);
      fb.appendChild(h("span", { cls: "wg-pvfc on" }, [h("span", {}, [h("span", { text: o.label }), h("b", { text: o.names.length > 2 ? E.grouped(o.names.length) + " kept" : o.names.join(", "), translate: "no" })]), x0]));
    });
    ["f", "r", "c"].forEach(function (box) { pv[box].forEach(function (e, ix) {
      if (box !== "f" && !live1(e, box, ix)) return;
      var b = h("button", { type: "button", "aria-haspopup": "menu", "data-f": box + ix, "data-chip": "1" }, [h("span", { text: base(e.k) }), h("b", { text: says(e), translate: "no" })]), x = h("button", { type: "button", cls: "wg-pvfx", title: "Take this filter off", "aria-label": "Take this filter off" }, [E.icon(["M6 6l12 12", "M18 6L6 18"])]);
      b.addEventListener("click", function (ev) { ev.stopPropagation(); if (PORTAL.menu.of(b)) { PORTAL.menu.shut(PORTAL.menu.of(b).el); return; } listOf(b, box, ix); });
      x.addEventListener("click", function () { var p2 = copy(pv); if (box === "f") p2.f.splice(ix, 1); else { delete p2[box][ix].out; delete p2[box][ix].top; delete p2[box][ix].min; } put(p2); });
      fb.appendChild(h("span", { cls: "wg-pvfc" + (live1(e, box, ix) ? " on" : "") }, [b, x]));
    }); });
    var free = E.dims.filter(function (d) { return !pv.f.some(function (e) { return e.k === d.key; }); });
    if (free.length && pv.f.length < PV.LIM.f) {
      var add = h("button", { type: "button", cls: "btn wg-pvfa", text: "Add a filter", "aria-haspopup": "menu" });
      add.addEventListener("click", function (ev) { ev.stopPropagation(); if (PORTAL.menu.of(add)) { PORTAL.menu.shut(PORTAL.menu.of(add).el); return; }
        PORTAL.menu.open({ by: add, host: E.root(), cls: "wg-hpop wg-pvfm", label: "Filter by", rows: [{ head: "Filter by" }].concat(free.map(function (d) { return { t: d.key === "month" ? E.base("month") : d.label, own: true, fn: function () { var p2 = copy(pv), e = { k: d.key }; if (E.day(d.key)) e.g = "y"; p2.f.push(e); st.again = { box: "f", ix: p2.f.length - 1, K: {} }; put(p2); } }; })) }); });
      fb.appendChild(add);
    }
  }
  // ---- the table
  var cols = W.cols(), side = pv.lay === "side" && nr > 1, n0 = side ? nr : 1, RG = W.rg || (W.rg = {}), rows = [], from = -1, to = -1, tb = null, RH = 0;
  function valsOf(c) { return pv.xv === "tot" && nc && !c.grand ? [0] : pv.v.map(function (_, i) { return i; }); }
  function range(vi, i) {      // the smallest and the largest figure shown at one level of rows, for the colour by value (asked once)
    var id = vi + ":" + i; if (RG[id]) return RG[id]; var lo = Infinity, hi = -Infinity, a, k, v, cs = cols.filter(function (c) { return !c.sub && (!c.grand || !nc); });
    for (a = 0; a < W.R[i].n; a++) for (k = 0; k < cs.length; k++) { v = W.shown(vi, { i: i, a: a }, cs[k], cols).v; if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; } }
    return (RG[id] = isFinite(lo) ? [lo, hi] : [0, 0]);
  }
  function deco(td, vi, r, c, s) {
    if (!E.cf || s.v == null || s.as === "rank" || r.total || r.sub || r.open === true || c.sub || (c.grand && nc) || (vi && pv.xv === "tot")) return;      // an open group's row is a sub-total: out of the scale its lines stand in (the reviewer's F75)
    var g = range(vi, r.i), lo = g[0], hi = g[1], v = s.v, p = (v - lo) / ((hi - lo) || 1);
    if (E.cf === "bars") { td.classList.add("wg-db"); td.style.setProperty("--w", (hi > 0 ? Math.max(0, Math.min(1, v / hi)) * 100 : 0).toFixed(1) + "%"); }
    else if (E.cf === "scale") td.classList.add("wg-pvsc"), td.style.background = "color-mix(in srgb, var(--acc) " + (Math.max(0, Math.min(1, p)) * 55).toFixed(0) + "%, transparent)";
    else td.insertBefore(h("i", { cls: "wg-ic " + (p > 2 / 3 ? "up" : p < 1 / 3 ? "dn" : "mid"), "aria-hidden": "true" }), td.firstChild);
  }
  // where a column's figures of one value stand among a row's figures (the file's viewer orders by that place)
  function tdAt(key, vi) { var k = 0, at = -1; cols.forEach(function (c) { valsOf(c).forEach(function (v) { if (at < 0 && W.colId(c) === key && v === vi) at = k; k++; }); }); return at; }
  // how wide the names' columns stand, told to the stylesheet once the table is laid out: each further names' column of rows side by side
  // stays where it stands (`--l1` ...), and a heading over several columns keeps its words in sight beside them (`--lw`)
  function widths(t) {
    var set = function () { if (!t.isConnected || !t.tHead || !t.tHead.rows[0]) return; var x = 0; [].forEach.call(t.tHead.rows[0].querySelectorAll("th.wg-pvrh"), function (th, i) { if (i) t.style.setProperty("--l" + i, x + "px"); x += th.offsetWidth; }); t.style.setProperty("--lw", x + "px"); };
    set(); (window.requestAnimationFrame || setTimeout)(set);
  }
  function sortBy(key, vi) {
    var b = h("button", { type: "button", cls: "wg-pvs" });
    if (E.still) b.setAttribute("data-s", key === "@" ? "@" : String(tdAt(key, vi)));      // which figures it orders by, for the file's own viewer (templates/viewer.js `pvLive`)
    var so = SO(), on = so && (key === "@" ? !!so.name : so.c === key && so.v === vi), dir = on ? so.dir : 0, up = key === "@" ? 1 : -1;      // a name's first press runs A to Z, a figure's largest first
    if (on) b.classList.add((key === "@" ? -dir : dir) < 0 ? "dn" : "up");
    b.addEventListener("click", function () {
      var next = !on ? (key === "@" ? { name: 1, dir: up } : { c: key, v: vi, dir: up }) : dir === up ? (key === "@" ? { name: 1, dir: -up } : { c: key, v: vi, dir: -up }) : null;
      if (E.editing()) { var p2 = copy(pv); if (next) p2.so = next; else delete p2.so; st.own = false; st.sort = null; put(p2); inHand(key === "@" ? "r:0" : "v:" + vi); return; }      // kept with the pivot on the editing screen (the reviewer's F73), a visit's when read
      st.sort = next; st.own = true; paint(); inHand(key === "@" ? "r:0" : "v:" + vi);
    });
    return b;
  }
  function heads() {
    var multi = pv.xv !== "tot" && nV > 1 && nc > 0, HL = nc ? nc + (multi ? 1 : 0) : 1, trs = [], L, th, b;
    for (L = 0; L < HL; L++) trs.push(h("tr"));
    // the rows' own heading: each field's name with its funnel; the first orders the rows by name
    (side ? pv.r.map(function (e, i) { return [i]; }) : [pv.r.map(function (_, i) { return i; })]).forEach(function (list, x) {
      th = h("th", { scope: "col", rowspan: String(HL), cls: "wg-pvrh" });
      if (!nr) th.appendChild(h("span", { text: "All " + E.recs[1] }));
      list.forEach(function (i, y) {
        if (y) th.appendChild(h("span", { cls: "wg-pvthen", text: " \u00b7 " }));
        if (!x && !y) { b = sortBy("@", 0); b.textContent = fname(pv.r[i]); b.title = fname(pv.r[i]) + ": click to sort"; th.appendChild(b); } else th.appendChild(h("span", { text: fname(pv.r[i]) }));
        th.appendChild(funnel("r", i));
      });
      trs[0].appendChild(th);
    });
    function sorter(c, vi, words, title) { th = h("th", { scope: "col", cls: "num" }); b = sortBy(W.colId(c), vi); b.textContent = words; b.title = (title || words) + ": click to sort"; th.appendChild(b); return th; }
    // a column's last heading, in the heading row L: where one value stands under it the heading orders by it (a pivot kept before:
    // "Total sales", then its further measures); where several do, each value's name orders, in the last row
    function leaf(c, label, title, L) {
      var vs = valsOf(c);
      if (vs.length === 1 || pv.xv === "tot") vs.forEach(function (vi, n) { th = sorter(c, vi, n ? vname(vi) : c.grand && nV > 1 && nc ? "Total " + E.low(pv.v[0].k ? base(pv.v[0].k) : VM[0].label) : label, n ? "" : title); th.setAttribute("rowspan", String(HL - L)); if (n) th.classList.add("wg-xh"); trs[L].appendChild(th); });
      else { trs[L].appendChild(h("th", { scope: "colgroup", cls: "num wg-pvg", colspan: String(vs.length), rowspan: String(HL - 1 - L), title: title || label }, [h("span", { cls: "wg-pvgl", text: label })]));      /* (its name stays in sight over its columns while they pass sideways: the reviewer's F79) */ vs.forEach(function (vi) { trs[HL - 1].appendChild(sorter(c, vi, vname(vi))); }); }
      return trs[L].lastChild;
    }
    if (!nc) pv.v.forEach(function (_, vi) { trs[0].appendChild(sorter({ grand: true }, vi, vname(vi))); });
    else {
      var first = {};
      cols.forEach(function (c, x) {
        var top = c.sub ? c.b : c.up, was = x ? cols[x - 1] : null, cell;
        if (c.grand) { leaf(c, "Total", "Total", 0); return; }
        if (nc === 1) { cell = leaf(c, W.label(true, 1, c.b), "", 0); if (!first[0]) { first[0] = 1; cell.insertBefore(funnel("c", 0), cell.firstChild); } return; }
        if (!was || was.grand || (was.sub ? was.b : was.up) !== top) {      // under the first field's member: its own heading once, over every column it holds
          var span = 0, y = x; while (y < cols.length && !cols[y].grand && (cols[y].sub ? cols[y].b : cols[y].up) === top) { span += valsOf(cols[y]).length; y++; }
          th = h("th", { scope: "colgroup", cls: "num wg-pvg", colspan: String(span) }, [h("span", { cls: "wg-pvgl", text: W.label(true, 1, top) })]); if (!first[0]) { first[0] = 1; th.insertBefore(funnel("c", 0), th.firstChild); } trs[0].appendChild(th);
        }
        cell = leaf(c, c.sub ? "Total" : W.label(true, 2, c.b), c.sub ? W.label(true, 1, c.b) + ", total" : "", 1);
        if (!c.sub && !first[1]) { first[1] = 1; cell = multi ? trs[1].lastChild : cell; cell.insertBefore(funnel("c", 1), cell.firstChild); }
      });
    }
    return h("thead", {}, trs);
  }
  function toggle(r, op, label) {
    var b = h("button", { type: "button", cls: "wg-tg" + (op ? " open" : ""), "aria-expanded": op ? "true" : "false", text: label, title: (op ? "Close " : "Open ") + label });
    // a group opened or shut: kept with the pivot on the editing screen (`op`: those that stand the other way than it starts), a visit's when read
    b._g = W.rowId(r);
    b.addEventListener("click", function () {
      var id = b._g;
      if (E.editing() && (pv.op || []).length < PV.LIM.op) { var p2 = copy(pv), l = (p2.op || []).filter(function (x) { return x !== id; }); if ((!op) !== (pv.st !== "shut")) l.push(id); if (l.length) p2.op = l; else delete p2.op; delete st.open[id]; st.back = id; put(p2); return; }
      st.open[id] = !op; paint(true);
    }); return b;
  }
  function rowEl(r, x) {
    var tr = h("tr"), label = r.total ? "Total" : W.label(false, r.i, r.a), th, k, hush = pv.sub === 0 && r.open != null;      // sub-totals hidden: a group says its figures only while it is shut, and plain
    if (r.total) { tr.className = "sum"; tr.appendChild(h("th", { scope: "row", colspan: String(n0), text: "Total" })); }
    else if (r.sub) { tr.className = "wg-sub wg-pvsub"; tr.appendChild(h("th", { scope: "row", colspan: String(n0), text: label + " total", style: "--d:" + r.d })); }
    else {
      var grp = r.open != null, ps = grp ? null : pairs(r), on = ps && ps.every(function (p) { return E.isOn(p[0], p[1]); });
      tr.className = (grp && !side ? "wg-sub" : "") + (on ? " picked" : "");
      var own = function () { if (grp) return toggle(r, r.open, label); if (!ps) return h("span", { text: label }); var bt = h("button", { type: "button", text: label, title: "Show only " + label }); E.press(bt, function () { E.pick(ps); }); if (E.mark) bt._mk = E.mark(ps, E.lines ? function () { behind({ r: r, c: { j: 0, b: 0 } }); } : null); return bt; };
      if (!side) { th = h("th", { scope: "row", cls: r.d ? "wg-kid" : "", style: "--d:" + r.d }, [own()]); tr.appendChild(th); }
      else for (k = 0; k < n0; k++) {
        var ld = (r.lead || []).filter(function (l) { return l.i === k + 1; })[0];
        tr.appendChild(h("th", { scope: "row", cls: k ? "wg-pvsd" : "" }, ld ? [toggle(ld, true, W.label(false, ld.i, ld.a))] : k === r.d ? [own()] : []));
      }
    }
    cols.forEach(function (c, ck) { valsOf(c).forEach(function (vi, n) {
      var s = W.shown(vi, r, c, cols), td = h("td", { cls: "num" + (c.sub || c.grand ? (n && pv.xv === "tot" ? " wg-xv" : " tot") : "") + (s.signed && s.v ? (s.v > 0 ? " wg-up" : " wg-dn") : ""), text: r.bare ? "" : write(vi, s), tabindex: "-1", "data-c": x + "|" + ck + "|" + vi });
      if (s.dash) td.title = "From nought or below, a change in percent says nothing.";
      if (E.still && s.v != null) td.setAttribute("data-n", String(Math.round(s.v * 1e6) / 1e6));      // its value beside its words: the file's viewer orders by it
      if (hush && E.still) td.setAttribute("data-v", write(vi, s));      // the file's own viewer writes it when the group is shut there
      if (st.at && st.at.v === vi && st.at.c === W.colId(c) && st.at.r === (r.sub ? "=" : "") + (r.total ? "0:" : W.rowId(r))) td.classList.add("wg-at");
      if (!hush) deco(td, vi, r, c, s);
      // the figure of a total, a sub-total and a group's own line says how it is made, where it stands as it is and its value's name does not say it already (step R-Total-2)
      if ((r.total || r.sub || r.open != null) && s.v != null && !s.as && !pv.v[vi].ag && !r.bare && VM[vi]) PORTAL.howmade.lay(td, VM[vi].how == null ? PORTAL.howmade.measure(VM[vi]) : VM[vi].how); tr.appendChild(td);
    }); });
    return tr;
  }
  function spacer(n) { return h("tr", { cls: "wg-pvsp", "aria-hidden": "true" }, [h("td", { colspan: String(n0 + cols.reduce(function (t, c) { return t + valsOf(c).length; }, 0)), style: "height:" + Math.round(n * (RH || 30)) + "px" })]); }
  function fill(a, b) { var i; tb.textContent = ""; if (a) tb.appendChild(spacer(a)); for (i = a; i < b; i++) tb.appendChild(rowEl(rows[i], i)); if (b < rows.length) tb.appendChild(spacer(rows.length - b)); from = a; to = b; }
  function win() {      // past 200 rows only those in view (and a few around them) are elements
    if (rows.length <= 200) return; if (!RH) { var r1 = tb.querySelector("tr:not(.wg-pvsp)"); RH = (r1 && r1.offsetHeight) || 30; }
    var a = Math.max(0, Math.floor(holder.scrollTop / RH) - 30), b = Math.min(rows.length, a + Math.ceil((holder.clientHeight || 440) / RH) + 60); if (a !== from || b !== to) fill(a, b);
  }
  holder.addEventListener("scroll", win, { passive: true });
  function cellOf(td) { var p = (td.getAttribute("data-c") || "").split("|"), r = rows[+p[0]], c = cols[+p[1]]; return r && c ? { r: r, c: c, v: +p[2] } : null; }
  function mark(td) {
    var a = cellOf(td); if (!a) return; st.at = { r: (a.r.sub ? "=" : "") + (a.r.total ? "0:" : W.rowId(a.r)), c: W.colId(a.c), v: a.v };
    Array.prototype.forEach.call(holder.querySelectorAll('td.wg-at, td[tabindex="0"]'), function (n) { n.classList.remove("wg-at"); n.setAttribute("tabindex", "-1"); }); td.classList.add("wg-at"); td.setAttribute("tabindex", "0"); footSay(a);
  }
  function behind(a) {
    if (!E.lines) return;
    var w = W.what(a.r, a.c, a.v), names = w.row.concat(w.col).map(member), ls = W.lines(a.r, a.c, a.v); if (!ls.length) return;
    E.lines(ls, E.title + (names.length ? ": " + names.join(", ") : ""), "The " + E.recs[1] + " that make this figure");
  }
  function footSay(a) {
    foot.textContent = ""; if (!a) { foot.appendChild(h("span", { cls: "muted", text: "Press a figure to see what it is made of. Press a heading to sort." })); return; }
    var w = W.what(a.r, a.c, a.v), names = w.row.concat(w.col).map(member), t = write(a.v, W.shown(a.v, a.r, a.c, cols));
    foot.appendChild(h("b", { text: names.join(", ") || "Everything", translate: "no" })); foot.appendChild(h("span", { cls: "wg-pvfv", text: vname(a.v) + " " + (t || "\u2013"), translate: "no" }));
    if (w.n != null && E.count) w.n = E.count(W.lines(a.r, a.c, a.v)); if (w.n != null) { foot.appendChild(h("span", { text: "from" })); foot.appendChild(h("span", { text: E.grouped(w.n) + " " + E.recs[w.n === 1 ? 0 : 1] })); }
    var see = h("button", { type: "button", cls: "btn wg-pvsee", text: "See the rows" }); see.disabled = !w.n || !E.lines; if (!E.lines) see.title = "A downloaded presentation holds the figures. The rows behind them open in the app."; see.addEventListener("click", function () { behind(a); }); foot.appendChild(see);
    var ps = pairs(a.r, a.c); if (ps) { var only = h("button", { type: "button", cls: "btn wg-pvonly", text: "Filter the page", title: "Show only " + names.join(", ") }); E.press(only, function () { E.pick(ps); }); foot.appendChild(only); }      // what a press on a figure did before: the page narrowed to its row and its column
  }
  // a right click on a figure (point B16): its rows and what the page is narrowed to are the foot's own, asked where the menu stands
  if (E.mark) holder._mkAt = function (t) { var td = t.closest ? t.closest("td[data-c]") : null, a = td && cellOf(td); if (!a) return null; mark(td); return E.mark(pairs(a.r, a.c), E.lines && W.lines(a.r, a.c, a.v).length ? function () { behind(a); } : null); };
  holder.addEventListener("click", function (ev) { var td = ev.target.closest ? ev.target.closest("td[data-c]") : null; if (td) mark(td); });
  holder.addEventListener("dblclick", function (ev) { var td = ev.target.closest ? ev.target.closest("td[data-c]") : null, a = td && cellOf(td); if (a) { ev.stopPropagation(); ev.preventDefault(); mark(td); behind(a); } });      // (the rows behind the figure, never the tile made larger: the reviewer's F82)
  holder.addEventListener("keydown", function (ev) {      // the arrows walk the figures; Enter opens the lines behind one
    var td = ev.target.closest ? ev.target.closest("td[data-c]") : null; if (!td) return; var tr = td.parentNode, ix = Array.prototype.indexOf.call(tr.children, td), to2 = null;
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); mark(td); if (ev.key === "Enter") behind(cellOf(td)); return; }
    if (ev.key === "ArrowRight") to2 = td.nextElementSibling; else if (ev.key === "ArrowLeft") to2 = td.previousElementSibling;
    else if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { var t2 = ev.key === "ArrowDown" ? tr.nextElementSibling : tr.previousElementSibling; to2 = t2 && t2.children[ix + t2.children.length - tr.children.length]; }
    if (to2 && to2.matches("td[data-c]")) { ev.preventDefault(); mark(to2); to2.focus(); }
  });
  // drawn for the page's file (`board.stands`, E.still): every row stands in it, those under a shut group put away, so that the file's own
  // viewer opens and shuts them with nothing worked out (templates/viewer.js `pvLive`); as many levels as 3,000 rows hold, the rest left
  // out and said. Rows side by side go as they stand
  function stood(t) {
    var all = {}, deep = nr, full, cut = -1, n = 0; W.groups().forEach(function (g) { all[g] = true; }); full = W.rows({ open: all, sort: SO() });
    var fits = function (d) { return full.filter(function (r) { return r.total || r.i <= d; }).length <= 3000; }; while (deep > 1 && !fits(deep)) deep--;
    rows = full.filter(function (r) { return r.total || r.i <= deep; }); tb.textContent = "";
    // where a row's name stands in the order of one's own of its column (step FL2, D36): the file's heading orders by it
    var OP = {}, ordAt = function (r, hand) { var t = function (x) { return String(W.label(false, x.i, x.a)); }, w = t(r); if (!OP[r.d]) OP[r.d] = PORTAL.names.places(hand, rows.filter(function (x) { return !x.total && x.d === r.d; }).map(t)); return PORTAL.filters && PORTAL.filters.bare(w) === "" ? 1e12 : OP[r.d].get(w); };
    rows.forEach(function (r, x) {
      var id = r.total ? "" : W.rowId(r), grp = !r.total && r.i < deep; if (!r.total) { r.open = grp ? W.opens(id, st.open) : null; r.bare = pv.sub === 0 && !!r.open; }
      var tr = rowEl(r, x); if (r.total) { tb.appendChild(tr); return; }
      tr.setAttribute("data-d", String(r.d)); var sh = W.F && W.F[r.d] && W.F[r.d].sheet; if (Array.isArray(sh)) tr.setAttribute("data-ord", String(ordAt(r, sh))); else if (sh) tr.setAttribute("data-fig", "1"); if (cut >= 0 && r.d > cut) tr.hidden = true; else { cut = grp && !r.open ? r.d : -1; n++; }
      tb.appendChild(tr);
    });
    t.setAttribute("data-live", "1"); if (deep < nr) E.note("this file holds its first " + deep + " levels of rows");
  }
  function paint(keep) {
    var needle = st.q.trim().toLowerCase(), y = keep ? holder.scrollTop : 0, t = h("table", { cls: "wg-pv" + (side ? " wg-pvside" : "") });
    rows = W.rows({ open: st.open, sort: SO(), hit: needle ? function (i, a) { return String(W.label(false, i, a)).toLowerCase().indexOf(needle) >= 0; } : null }); wrap._pvSays = narrowed; wrap._pvRows = rows.length;      // how many rows stand in all (a slide's picture for a file says how many it leaves out)
    tb = h("tbody"); t.appendChild(heads()); t.appendChild(tb); from = to = -1;
    if (E.still && !side && nr > 1) { stood(t); holder.textContent = ""; holder.appendChild(t); widths(t); return; }
    fill(0, Math.min(rows.length, rows.length <= 200 ? rows.length : 120));
    if (needle && !rows.some(function (r) { return !r.total; })) { tb.textContent = ""; tb.appendChild(h("tr", {}, [h("td", { colspan: String(n0 + cols.reduce(function (s, c) { return s + valsOf(c).length; }, 0)), cls: "muted", text: "No row has that in its name." })])); }
    holder.textContent = ""; holder.appendChild(t); var f0 = tb.querySelector("td[data-c]"); if (f0) f0.setAttribute("tabindex", "0");
    widths(t);
    if (keep) holder.scrollTop = y; win();
    var hs = t.tHead.rows; if (hs.length > 1) (window.requestAnimationFrame || setTimeout)(function () { var top = 0, i, j; for (i = 0; i < hs.length; i++) { if (i) for (j = 0; j < hs[i].cells.length; j++) hs[i].cells[j].style.top = top + "px"; top += hs[i].offsetHeight; } });      // every heading row stays, under the one before
  }
  chips(); paint(); var at0 = holder.querySelector("td.wg-at"); footSay(at0 ? cellOf(at0) : null); wrap.appendChild(tools); wrap.appendChild(fb); wrap.appendChild(holder); wrap.appendChild(foot);
  if (st.back) { var bk = st.back; st.back = null; (window.requestAnimationFrame || setTimeout)(function () { [].some.call(wrap.querySelectorAll(".wg-tg"), function (b) { if (b._g !== bk) return false; b.focus({ preventScroll: true }); return true; }); }); }      // the group opened by a press that was kept: the focus stays on it
  if (st.again) { var ag = st.again; st.again = null; (window.requestAnimationFrame || setTimeout)(function () { var by = ag.chip !== false && wrap.querySelector('[data-chip][data-f="' + ag.box + ag.ix + '"]') || wrap.querySelector('[data-f="' + ag.box + ag.ix + '"]'); if (!by || !by.isConnected) return; listOf(by, ag.box, ag.ix, ag.K, ag.stood); }); }      // a list stays open while its values are ticked
  // what its download holds: the table as it stands, every row field a column, every column's members in its heading
  function sheet() {
    return { head: (nr ? pv.r.map(fname) : ["All " + E.recs[1]]).concat([].concat.apply([], cols.map(function (c) { var w = c.grand ? ["Total"] : W.what({ i: 0, a: 0 }, c).col.map(member).concat(c.sub ? ["total"] : []); return valsOf(c).map(function (vi) { return (w.join(" ") + (nV > 1 || !nc ? " " + vname(vi) : "")).trim(); }); }))), rows: function () {
      return rows.filter(function (r) { return !r.sub; }).map(function (r) {
        var names = r.total ? ["Total"] : W.what(r, { j: 0, b: 0 }).row.map(member), lead = pv.r.map(function (_, i) { return names[i] || ""; }); if (!nr) lead = ["Total"];
        return lead.concat([].concat.apply([], cols.map(function (c) { return valsOf(c).map(function (vi) { var v = W.shown(vi, r, c, cols).v; return PORTAL.exact.cell(v); }); })));
      });
    } };
  }
  return { node: wrap, narrowed: narrowed, sheet: sheet };
};
