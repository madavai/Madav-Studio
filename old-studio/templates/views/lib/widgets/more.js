  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: FCALC, FDIM, figClean, figsForm, flowForm, keysClean, keysForm, later, lineCol, lineKeys, linesForm, NFIG, plain, sheetCols
  offers on PORTAL: nothing
  uses model.js: C, D, DIM, DIMS, dressed, env, h, MEAS, num, signed, X, XA
  uses lines.js: click, cube, isOn, low, text
  uses apiece.js: itself
  uses kpi.js: CMPAGE, EXPORT, months2
  uses standing.js: turned
  uses on PORTAL figures.js: figures
  uses on PORTAL tablook.js: tablook
  uses on PORTAL plot.js: plot
  */
  // ---- What the Organization pages' own tiles were, as forms of the one engine (plan step OL-5; the owner's observation 253: "each
  // built-in tile becomes an ordinary chart where a chart can say what it shows; what no chart can say today ... becomes a capability of
  // the one engine, so every tile is one logic"). Each is a description of values, drawn here for any page's data, on a dashboard and
  // on a slide: figures in a row (`figs`), every line (`lines`), a list of members with columns (`keys`), started and stopped (`flow`).
  var FCALC = [["total", "The total"], ["latest", "The later month, with its change"], ["share", "One member's share"], ["count", "How many members"], ["active", "Members in the later month"],
    ["top", "The largest members' share"], ["avgmonth", "Average a member a month"], ["withsub", "With a second measure"], ["inmonth", "Members in the later month, with their change"],
    ["pair", "Two members side by side"], ["started", "Members that started"], ["stopped", "Members that stopped"], ["permonth", "One measure for each of another, in the later month"], ["members", "Members, with the largest"]];
  var NFIG = 8, FDIM = { share: 1, count: 1, active: 1, top: 1, avgmonth: 1, inmonth: 1, pair: 1, started: 1, stopped: 1, members: 1 };
  function figClean(list, m0) {
    var out = [];
    (Array.isArray(list) ? list : []).slice(0, NFIG).forEach(function (f) {
      if (!f || typeof f !== "object" || !FCALC.some(function (c) { return c[0] === f.calc; })) return;
      var o = { calc: String(f.calc), m: MEAS[f.m] ? String(f.m) : m0 }, t = function (v, n) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n); };
      if (t(f.k, 60)) o.k = t(f.k, 60); if (t(f.note, 80)) o.note = t(f.note, 80); if (f.dim && DIM[f.dim]) o.dim = String(f.dim); if (t(f.value, 120)) o.value = t(f.value, 120); if (t(f.value2, 120)) o.value2 = t(f.value2, 120);
      if (MEAS[f.sub]) o.sub = String(f.sub); if (+f.n >= 1 && +f.n <= 60) o.n = Math.round(+f.n); if (f.run) o.run = 1;
      if (FDIM[o.calc] && !o.dim) return; out.push(o);
    });
    return out;
  }
  // what a tile's download holds, its rows worked out when they are asked for and never at each drawing (a list of every line is long)
  function later(o, rows) { var v = null; Object.defineProperty(o, "rows", { enumerable: true, configurable: true, get: function () { return v || (v = rows()); } }); return o; }
  // a table's sheet: every column it shows, every row (step S17-Fc, point F264): a figure as a figure, a share (`of`: the whole it is taken of) as a per
  // cent, `fig` null: no figure there, a drawing (`node`) left out; `head` a column's longer name where the tile shortens it; `tot`: its Total row last ({ words, row, count(col, rows) }); `said()`: head and rows with a share in words, for a downloaded page
  function sheetCols(cols, rows, tot) {
    cols = cols.filter(function (c) { return !c.node; }); var first = cols[0] && cols[0].key === "rank" ? 1 : 0;
    function own(r) { return !(r && r.k === "~") && !(tot && r === tot.row); }      // a member's own row: whether it holds a figure is known of it alone, never of the rest together or of the total
    function cell(c, r, said) {
      if (c.key === "rank") return +c.text(r) || "";      // its place, as the tile says it
      if (!c.num) return c.text ? c.text(r) : String(c.val(r)); if (own(r) && c.fig && c.fig(r) == null) return ""; var v = c.val(r); if (typeof v !== "number" || !isFinite(v) || (c.text && c.text(r) === "" && !v)) return "";
      return c.of && said ? c.text(r) : c.of ? { v: Math.round(v / c.of * 10000) / 10000, nf: { k: "pct", d: 1 } } : PORTAL.exact.cell(v);
    }
    function all(said) {
      return rows.map(function (r) { return cols.map(function (c) { return cell(c, r, said); }); }).concat(tot && rows.length ? [cols.map(function (c, i) { return i === first ? tot.words : !c.num || c.key === "rank" ? "" : tot.count ? tot.count(c, rows) : cell(c, tot.row, said); })] : []);
    }
    var o = later({ head: cols.map(function (c) { return c.head || c.label; }) }, function () { return all(); }); o.said = function () { return [o.head].concat(all(true)); }; return o;
  }
  function plain(mk, dims) { return { form: dims && dims.length ? "bars" : "figure", m: mk, per: "", op: "", mb: "", uname: "", unit: "", dims: dims || [], split: "", sort: "value" }; }
  function sum1(rows, mk) { return num(cube(rows, plain(mk), 0, 0).total); }
  function sumBy(rows, mk, dim) { return cube(rows, plain(mk, [dim]), 0, 0); }
  // the members of a dimension a line stands for (a line of no person is no member, where people are the dimension)
  function memberOf(dim) { var col = C[dim], ids = dim === "person" && D && D.personIds ? D.personIds : null; return function (r) { var k = r[col]; return ids && !ids[k] ? null : k; }; }
  function memberSet(rows, dim) { var f = memberOf(dim), s = {}; rows.forEach(function (r) { var k = f(r); if (k != null) s[k] = 1; }); return s; }
  // the first and the last month each member has a line in, and in how many months
  function spansOf(rows, dim) {
    var f = memberOf(dim), out = {}, seen = {};
    rows.forEach(function (r) { var k = f(r), mo = r[C.month]; if (k == null) return; var s = out[k] || (out[k] = { first: mo, last: mo, n: 0 }); if (mo < s.first) s.first = mo; if (mo > s.last) s.last = mo; if (!seen[k + "|" + mo]) { seen[k + "|" + mo] = 1; s.n++; } });
    return out;
  }
  function liveKeys(v1, m) { var least = m && m.cur ? 1 : 1e-9; return Object.keys(v1).filter(function (k) { return k !== "~" && Math.abs(num(v1[k])) >= least; }); }
  function firstMonth() { return X.M && X.M.length ? X.M[0] : ""; }
  // the lines a tile reads whatever months the page shows (the two compared months may lie outside them)
  function anyMonth(o) { var c = env.cur(); return !o.alone && c.all ? c.all : o.rows; }
  function words(t, tw) { return !t ? "" : !tw ? t : t.replace(/\{a\}/g, tw.nameA).replace(/\{b\}/g, tw.nameB).replace(/\{B\}/g, X.monYear(tw.mb)).replace(/\{A\}/g, X.monYear(tw.ma)); }
  function figTile(k, v, d) { return h("div", { cls: "tile" }, [h("div", { cls: "k", text: k }), h("div", { cls: "v", text: v }), h("div", { cls: "d", text: d || " " })]); }
  var FNOTE = { top: 1, avgmonth: 1, started: 1, stopped: 1, permonth: 1 };      // these say the words typed under a figure in a place of their own
  function figOne(def, f, o) {
    if (f.note && def.act && !(FNOTE[f.calc] && !(f.calc === "top" && (f.n || 1) === 1))) { var f0 = {}; Object.keys(f).forEach(function (k) { if (k !== "note") f0[k] = f[k]; }); var t0 = figOne(def, f0, o), tw0 = C.month !== undefined ? months2(anyMonth(o), CMPAGE ? "pick" : "") : ""; t0.querySelector(".d").textContent = words(f.note, tw0 && typeof tw0 !== "string" ? tw0 : null); return t0; }      // typed, they stand under every other figure too (point C43)
    var m = dressed(def, MEAS[f.m]), rows = o.rows, EV = o.itself && (f.calc === "latest" || (f.calc === "inmonth" && itself(def, [f.dim]))), all = EV ? o.each(1) : anyMonth(o), tots = o.tots || (o.tots = {}), total = f.m in tots ? tots[f.m] : (tots[f.m] = sum1(rows, f.m)), tw = C.month !== undefined ? months2(all, CMPAGE ? "pick" : "") : "", two = tw && typeof tw !== "string" ? tw : null;
    var pc = function (v) { return X.pct(v); }, nm = function (dim, k) { return String(text(dim, k, true)); };
    if (f.calc === "total") return figTile(f.k || m.label, m.fmt(total), (env.rangeText ? env.rangeText() + " \u00b7 " : "") + m.full(total));
    if (f.calc === "share") { var ix = D.dims[f.dim] ? D.dims[f.dim].indexOf(f.value) : -1, col = C[f.dim], some = ix < 0 ? 0 : sum1(rows.filter(function (r) { return r[col] === ix; }), f.m); return figTile(f.k || f.value || "", total ? pc(some / total * 100) : "\u2013", m.fmt(some) + " of " + m.fmt(total)); }
    if (f.calc === "count") return figTile(f.k || DIM[f.dim].label, X.grouped(liveKeys(sumBy(rows, f.m, f.dim).v1, m).length), (env.rangeText ? env.rangeText() + " \u00b7 " : "") + m.fmt(total));
    if (f.calc === "top") {
      var q = sumBy(rows, f.m, f.dim), by = liveKeys(q.v1, m).sort(function (x, y) { return q.v1[y] - q.v1[x]; }), n = f.n || 1, topn = by.slice(0, n).reduce(function (a, k) { return XA(a, q.v1[k]); }, 0);
      if (n === 1) return figTile(f.k || "", by[0] != null && total ? pc(q.v1[by[0]] / total * 100) : "\u2013", by[0] != null ? nm(f.dim, by[0]) + " \u00b7 " + m.fmt(q.v1[by[0]]) : "");
      return figTile(f.k || "", total ? pc(topn / total * 100) : "\u2013", (f.note ? f.note + " \u00b7 " : "") + m.fmt(topn));
    }
    if (f.calc === "avgmonth") { var qc = cube(rows, Object.assign(plain(f.m, [f.dim]), { split: "month" }), 0, 0), pm = liveKeys(qc.cell, m).length; return figTile(f.k || "", pm ? m.fmt(total / pm) : "\u2013", f.note || ""); }
    if (f.calc === "withsub") return figTile(f.k || m.label, m.fmt(total), f.sub ? dressed(def, MEAS[f.sub]).full(sum1(rows, f.sub)) : "");
    if (f.calc === "members") { var qm = sumBy(rows, f.m, f.dim), mk = qm.keys1.filter(function (k) { return k !== "~" && num(qm.v1[k]) > 0; }); return figTile(f.k || DIM[f.dim].label, X.grouped(mk.length), mk[0] != null ? nm(f.dim, mk[0]) + " \u00b7 " + m.fmt(qm.v1[mk[0]]) : ""); }
    if (!two) return figTile(f.k || m.label, "\u2013", typeof tw === "string" ? tw : "");      // the rest read two months
    var A = two.nameA, B = two.nameB, BB = X.monYear(two.mb);
    if (f.calc === "latest") { var a = sum1(two.ra, f.m), b = sum1(two.rb, f.m), ch = a ? (b / a - 1) * 100 : null; return figTile(BB, m.fmt(b), ch == null ? "" : (ch >= 0 ? "\u25b2 " : "\u25bc ") + pc(Math.abs(ch)) + (ch >= 0 ? " up on " : " down on ") + A + " (" + signed(m, b - a) + ")"); }
    if (f.calc === "active") {
      var ia = sumBy(two.ra, f.m, f.dim).v1, ib = sumBy(two.rb, f.m, f.dim).v1, sp = spansOf(all, f.dim), act = liveKeys(ib, m), inB = {}; act.forEach(function (k) { inB[k] = 1; });
      return figTile((f.k || "Active") + " in " + BB, X.grouped(act.length), act.filter(function (k) { return sp[k] && sp[k].first === two.mb && two.mb !== firstMonth(); }).length + " new \u00b7 " + liveKeys(ia, m).filter(function (k) { return !inB[k]; }).length + " stopped since " + A);
    }
    var sa = memberSet(two.ra, f.dim || "person"), sb = memberSet(two.rb, f.dim || "person"), nA = Object.keys(sa).length, nB = Object.keys(sb).length;
    if (f.calc === "inmonth") { var c2 = nA ? (nB / nA - 1) * 100 : null; return figTile((f.k || DIM[f.dim].label) + " in " + BB, X.grouped(nB), c2 == null ? "" : (c2 >= 0 ? "\u25b2 " : "\u25bc ") + pc(Math.abs(c2)) + " on " + A + " (" + (nB - nA >= 0 ? "+" : "") + (nB - nA) + ")"); }
    if (f.calc === "pair") {
      var qp = sumBy(two.rb, f.m, f.dim).v1, of = function (v) { var i = D.dims[f.dim] ? D.dims[f.dim].indexOf(v) : -1; return i < 0 ? 0 : num(qp[i]); }, whole = sum1(two.rb, f.m);
      return figTile(f.k || (f.value + " \u00b7 " + f.value2), X.grouped(of(f.value)) + " \u00b7 " + X.grouped(of(f.value2)), whole ? pc(of(f.value2) / whole * 100) + " " + low(f.value2 || "") + " in " + B : "");
    }
    if (f.calc === "started") { var ps = spansOf(all, f.dim); return figTile(f.k || "Started", X.grouped(Object.keys(sb).filter(function (k) { return ps[k] && ps[k].first === two.mb && two.mb !== firstMonth(); }).length), words(f.note, two) || "first seen in " + BB); }
    if (f.calc === "stopped") return figTile(f.k || "Stopped", X.grouped(Object.keys(sa).filter(function (k) { return !sb[k]; }).length), words(f.note, two) || "in " + A + ", not in " + B);
    if (f.calc === "permonth") { var den = f.sub ? sum1(two.rb, f.sub) : 0; return figTile(f.k || m.label, den ? X.grouped(sum1(two.rb, f.m) / den) : "\u2013", words(f.note, two) || "average in " + BB); }
    return figTile(f.k || m.label, m.fmt(total), "");
  }
  function figsForm(def, o) {
    var list = def.figs && def.figs.length ? def.figs : [{ calc: "total", m: def.m }];
    return h("div", { cls: "wg-row wg-kpi wg-figs" }, [h("div", { cls: "tiles" }, list.map(function (f) { try { return figOne(def, f, o); } catch (e) { return figTile(f.k || "", "\u2013", ""); } }))]);
  }
  // Every line behind the figures: a column for the month, for each dimension, for each measure that has a figure a row (PORTAL.figures.each) and for what else the page
  // says a line holds (`env.lineCols`: { key: { label, val(line), text(line), num } }), in the description's order. A heading sorts, the
  // search narrows, a value shows only its lines, some at a time.
  function lineCol(k, def) {
    var L = env.lineCols && env.lineCols[k], col;
    if (L) return { key: k, label: L.label, num: !!L.num, val: L.val, text: L.text || function (r) { return String(L.val(r)); }, click: L.dim && DIM[L.dim] ? function (r) { return click(L.dim, r[C[L.dim]]); } : null };
    if (k === "month" && C.month !== undefined) return { key: k, label: "Month", val: function (r) { return r[C.month]; }, text: function (r) { return r[C.month] ? X.monYear(r[C.month]) : ""; } };
    if (DIM[k]) { col = C[k]; return { key: k, label: DIM[k].label, sheet: PORTAL.names.by(DIM[k]), val: function (r) { return String(X.name(k, r[col])); }, click: function (r) { return click(k, r[col]); } }; }
    if (PORTAL.figures.each(MEAS[k])) { var m = def ? dressed(def, MEAS[k]) : MEAS[k], mc = m.col, v = m.each ? function (r) { return num(m.each.of(r)); } : mc !== undefined ? function (r) { return r[mc] || 0; } : function (r) { return num(m.val(m.add(undefined, r))); }; return { key: k, label: m.label, num: true, cls: m.cur ? function () { return "b"; } : null, val: v, text: function (r) { var x = v(r); return m.shaped ? (x || m.cur ? m.fmt(x) : "") : m.cur ? m.full(x) : x ? String(x) : ""; }, m: m }; }
    return null;
  }
  function lineKeys() { return (C.month !== undefined ? ["month"] : []).concat(DIMS.map(function (d) { return d.key; }).filter(function (k) { return k !== "month"; }), Object.keys(MEAS).filter(function (k) { return PORTAL.figures.each(MEAS[k]) && k !== "lines"; })); }
  function linesForm(def, id, o, title, cap, cls) {
    var keys = def.cols && def.cols.length ? def.cols : lineKeys(), cols = keys.map(function (k) { return lineCol(k, def); }).filter(function (c) { return c; }), sums = cols.filter(function (c) { return c.m; });
    var sort = cols.some(function (c) { return c.key === def.lsort; }) ? def.lsort : (sums.filter(function (c) { return c.m.cur; })[0] || sums[0] || cols[0] || {}).key;
    cols.forEach(function (c) { if (!c.cls) delete c.cls; if (!c.click) delete c.click; });
    EXPORT[def.id] = later({ head: cols.map(function (c) { return c.label; }) }, function () { return o.rows.map(function (r) { return cols.map(function (c) { return c.num ? PORTAL.exact.cell(c.val(r)) : c.text ? c.text(r) : String(c.val(r)); }); }); });
    return X.table(id, { cls: cls + " lines", turned: turned(def), tcls: "lines", shape: "lines|" + keys.join(","), list: o.rows, cols: cols, sort: sort, dir: cols.some(function (c) { return c.key === sort && c.num; }) ? -1 : 1, size: def.n || 25, searchText: "Search lines", title: title, cap: cap,
      foot: function (l) { return X.grouped(l.length) + (l.length === 1 ? " line" : " lines") + sums.map(function (c) { return " \u00b7 " + (c.m.each ? c.m.each.told(c.m.val(l.reduce(function (a, r) { return c.m.add(a, r); }, undefined))) : c.m.full(l.reduce(function (a, r) { return XA(a, c.val(r)); }, 0))); }).join(""); } });
  }
  // A list of the members of a dimension, a row each, with columns named as values (`cols`: [kind, label, of]): its name, an ID the page
  // gives (`env.idOf`), its status between the two compared months, a small trend, a measure, its share, its change, its first and last
  // month, in how many months, its main member of another dimension, how many members of another dimension. Search, sort, some at a time.
  var KCOLS = { name: 1, id: 1, status: 1, spark: 1, share: 1, change: 1, first: 1, last: 1, months: 1, main: 1, n: 1 };
  function keysClean(list) {
    var out = [];
    (Array.isArray(list) ? list : []).slice(0, 20).forEach(function (c) {
      c = Array.isArray(c) ? c : [c]; var k = String(c[0] || ""), lab = String(c[1] == null ? "" : c[1]).replace(/\s+/g, " ").trim().slice(0, 40), of = c[2] ? String(c[2]) : "";
      if (!KCOLS[k] && !MEAS[k]) return; if ((k === "main" || k === "n") && !DIM[of]) return;
      out.push(of ? [k, lab, of] : lab ? [k, lab] : [k]);
    });
    return out;
  }
  function mainOf(rows, dim, by, mk) {      // each member's member of another dimension with the most of the measure
    var f = memberOf(dim), col = C[by], m = MEAS[mk], acc = {}, best = {}, out = {};
    rows.forEach(function (r) { var k = f(r); if (k == null) return; var key = k + "|" + r[col]; acc[key] = m.add(acc[key], r); });
    Object.keys(acc).forEach(function (key) { var p = key.split("|"), v = num(m.val(acc[key])); if (!best[p[0]] || v > best[p[0]][1]) best[p[0]] = [p[1], v]; });
    Object.keys(best).forEach(function (k) { out[k] = String(X.name(by, best[k][0])); });
    return out;
  }
  function keysForm(def, id, o, title, cap, cls) {
    var dim = def.dims[0], m = dressed(def, MEAS[def.m]), rows = o.rows, all = anyMonth(o), tw = C.month !== undefined ? months2(all, CMPAGE ? "pick" : "") : "", two = tw && typeof tw !== "string" ? tw : null;
    var q = sumBy(rows, def.m, dim), set = memberSet(rows, dim), ids = Object.keys(set).filter(function (k) { return !def.run || Math.abs(num(q.v1[k])) >= 1; }), total = sum1(rows, def.m);
    var spec = def.cols && def.cols.length ? def.cols : [["name"], [def.m], ["share"]], span = null, inA = null, inB = null, vA = null, vB = null, per = null, months = [];
    var need = function (k) { return spec.some(function (c) { return c[0] === k; }); };
    if (C.month !== undefined && (need("status") || need("first") || need("last") || need("months"))) span = spansOf(all, dim);
    if (two && (need("status") || need("change"))) { vA = sumBy(two.ra, def.m, dim).v1; vB = sumBy(two.rb, def.m, dim).v1; inA = memberSet(two.ra, dim); inB = def.run ? null : memberSet(two.rb, dim); }
    if (need("spark") && C.month !== undefined) { var qs = cube(rows, Object.assign(plain(def.m, [dim]), { split: "month" }), 0, 0); per = qs.cell; months = qs.keys2.filter(function (b) { return b !== "~"; }).sort(); }
    function live(k) { return def.run ? Math.abs(num(vB[k])) >= 1 : !!inB[k]; }
    function status(k) {
      var s = span && span[k]; if (!s || !two) return "";
      if (def.run) { if (s.first === two.mb && two.mb !== firstMonth()) return "New"; if (s.first > two.mb) return "Later"; return !live(k) && s.last < two.mb ? "Stopped" : "Running"; }
      if (live(k)) return s.first === two.mb && two.mb !== firstMonth() ? "New" : "Active";
      return s.last < two.mb ? "Stopped" : "Later";
    }
    function gap(r) { return vA[r] === null || vB[r] === null ? null : num(vB[r]) - num(vA[r]); }      // no change where a side holds no figure (step HF9, point F435)
    var cols = [];
    spec.forEach(function (c, ci) {
      var k = c[0], lab = c[1], of = c[2], key = k + (of ? "-" + of : "");
      if (k === "name") cols.push({ key: key, label: lab || DIM[dim].label, sheet: PORTAL.names.by(DIM[dim]), val: function (r) { return String(X.name(dim, r)); }, click: function (r) { return click(dim, r); } });
      else if (k === "id") { if (env.idOf) cols.push({ key: key, label: lab || "ID", val: function (r) { return env.idOf(dim, r) || ""; } }); }
      else if (k === "status") { if (span && two) cols.push({ key: key, label: (lab || "Status") + " (" + two.nameB + ")", val: status, node: function (r) { var s = status(r); return h("span", { cls: "st st-" + s.toLowerCase(), text: s }); } }); }
      else if (k === "spark") { if (per) cols.push({ key: key, label: lab || "Trend", val: function (r) { return num(q.v1[r]); }, node: function (r) {
        var vals = months.map(function (mm) { return Math.max(0, num(per[r + "|" + mm])); }), max = Math.max.apply(null, vals.concat([1])), s = h("span", { cls: "spark", "aria-hidden": "true" });
        vals.forEach(function (v) { s.appendChild(h("i", { style: "height:" + Math.max(v ? 8 : 0, v / max * 100) + "%" })); }); return s; } }); }
      else if (k === "share") cols.push({ key: key, label: lab || "Share", num: true, val: function (r) { return num(q.v1[r]); }, of: total, text: function (r) { return q.v1[r] === null ? "\u2013" : total ? X.pct(num(q.v1[r]) / total * 100) : ""; } });
      else if (k === "change") { if (vA) cols.push({ key: key, label: lab || two.nameA + " \u2192 " + two.nameB, num: true, val: function (r) { return num(gap(r)); }, cls: function (r) { var d = num(gap(r)); return d > 0 ? "up" : d < 0 ? "dn" : ""; },
        text: function (r) { var d = gap(r); return d == null ? "\u2013" : PORTAL.tablook.seen(num(vA[r]), d, 1) ? signed(m, d) : ""; } }); }
      else if (k === "first" || k === "last") { if (span) cols.push({ key: key, label: lab || (k === "first" ? "First" : "Last"), val: function (r) { return span[r] ? span[r][k] : ""; }, text: function (r) { return span[r] ? X.monYear(span[r][k]) : ""; } }); }
      else if (k === "months") { if (span) cols.push({ key: key, label: lab || "Months", num: true, val: function (r) { return span[r] ? span[r].n : 0; } }); }
      else if (k === "main") { var mn = mainOf(rows, dim, of, def.m); cols.push({ key: key, label: lab || DIM[of].label, val: function (r) { return mn[r] || ""; } }); }
      else if (k === "n") { var f1 = memberOf(dim), sets = {}, col2 = C[of]; rows.forEach(function (r) { var x = f1(r); if (x != null) (sets[x] || (sets[x] = {}))[r[col2]] = 1; }); cols.push({ key: key, label: lab || DIM[of].label, num: true, val: function (r) { return sets[r] ? Object.keys(sets[r]).length : 0; } }); }
      else if (MEAS[k]) { var mk = dressed(def, MEAS[k]), v1 = k === def.m ? q.v1 : sumBy(rows, k, dim).v1; cols.push(mk.cur || mk.shaped ? { key: key, label: lab || mk.label, num: true, cls: mk.cur ? function () { return "b"; } : undefined, val: function (r) { return num(v1[r]); }, text: function (r) { return v1[r] === null ? "\u2013" : mk.fmt(num(v1[r])); }, title: function (r) { return v1[r] === null ? "No figure" : mk.full(num(v1[r])); } }
        : { key: key, label: lab || mk.label, num: true, val: function (r) { return num(v1[r]); }, text: function (r) { return v1[r] === null ? "\u2013" : v1[r] ? X.grouped(v1[r]) : ""; } }); }
    });
    if (!cols.length) cols.push({ key: "name", label: DIM[dim].label, val: function (r) { return String(X.name(dim, r)); } });
    cols.forEach(function (c) { if (!c.cls) delete c.cls; });
    var sort = cols.some(function (c) { return c.key === def.m; }) ? def.m : cols[0].key, byName = def.sort === "name" && cols.some(function (c) { return c.key === "name"; }); if (def.sort === "data") ids.sort(PORTAL.plot.inData);      // its order as chosen, until a heading is pressed (point C43)
    EXPORT[def.id] = sheetCols(cols, ids);
    return X.table(id, { cls: cls, turned: turned(def), shape: ["keys", dim, def.m, two ? two.ma + two.mb : "", spec.length].concat(def.sort === "name" || def.sort === "data" ? [def.sort] : []).join("|"), list: ids, cols: cols, sort: byName ? "name" : def.sort === "data" ? "" : sort, dir: byName ? 1 : -1, size: def.n || 15, searchText: "Search " + low(DIM[dim].many), title: title + " (" + ids.length + ")", cap: cap,
      picked: function (r) { return isOn(dim, r); }, foot: function (l) { return X.grouped(l.length) + " " + low(DIM[dim].many) + (m.sum && need("share") ? " \u00b7 " + m.full(l.reduce(function (a, r) { return XA(a, num(q.v1[r])); }, 0)) : ""); } });      // the total where the list shows each one's share of it
  }
  // Started and stopped, month by month: a member starts in its first month with a line, stops when it had one the month before and
  // none this month. Where the page compares two months, a click on a month compares it with the one before.
  function flowForm(def, id, o) {
    var dim = def.dims[0], all = anyMonth(o), f = memberOf(dim), seen = {}, first = {}, ALL = X.M && X.M.length ? X.M : null, shown = {}, join = {}, leave = {};
    all.forEach(function (r) { var k = f(r), mo = r[C.month]; if (k == null) return; (seen[k] || (seen[k] = {}))[mo] = 1; if (!first[k] || mo < first[k]) first[k] = mo; });
    if (!ALL) { var ms = {}; all.forEach(function (r) { ms[r[C.month]] = 1; }); ALL = Object.keys(ms).sort(); }
    o.rows.forEach(function (r) { shown[r[C.month]] = 1; });
    Object.keys(seen).forEach(function (k) { var s = seen[k]; ALL.forEach(function (mo, i) { if (!i) return; var pr = ALL[i - 1]; if (s[mo] && !s[pr] && first[k] === mo) join[mo] = (join[mo] || 0) + 1; if (!s[mo] && s[pr]) leave[mo] = (leave[mo] || 0) + 1; }); });
    var months = ALL.filter(function (mo) { return shown[mo]; }), mmax = Math.max.apply(null, months.map(function (mo) { return Math.max(join[mo] || 0, leave[mo] || 0); }).concat([1])), flow = h("div", { cls: "flow" }), cb = CMPAGE ? X.M[X.cmp().b] : "";
    months.forEach(function (mo) {
      var i = ALL.indexOf(mo), up = join[mo] || 0, dn = leave[mo] || 0, c = h("button", { cls: "fc" + (mo === cb ? " on" : ""), type: "button" }, [
        h("span", { cls: "fu" }, [h("span", { cls: "fv", text: up ? "+" + up : "" }), h("i", { style: "height:" + (up / mmax * 100) + "%" })]),
        h("span", { cls: "fd" }, [h("i", { style: "height:" + (dn / mmax * 100) + "%" }), h("span", { cls: "fv", text: dn ? "-" + dn : "" })]), h("span", { cls: "fm", text: X.mon(mo) })]);
      X.tipOn(c, X.monYear(mo), [i === 0 ? "First month of the data: nothing to compare" : up + " started", i === 0 ? "" : dn + " stopped (in " + X.mon(ALL[i - 1]) + ", not in " + X.mon(mo) + ")", i > 0 && CMPAGE ? "Click to compare " + X.mon(ALL[i - 1]) + " with " + X.mon(mo) : ""]);
      if (i > 0 && CMPAGE) c.addEventListener("click", function () { X.setCompare(i - 1, i); }); else if (!CMPAGE) c.disabled = true;
      flow.appendChild(c);
    });
    EXPORT[def.id] = { head: ["Month", "Started", "Stopped"], rows: months.map(function (mo) { return [X.monYear(mo), join[mo] || 0, leave[mo] || 0]; }) };
    return h("div", { cls: "wg-body" }, [h("div", { cls: "legend" }, [h("span", {}, [h("i", { style: "--c:var(--s2)" }), "Started"]), h("span", {}, [h("i", { style: "--c:var(--s3)" }), "Stopped"])]), flow]);
  }
