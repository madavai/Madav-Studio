// Paste anything (plan step F18 of docs/plan-editor.md, section 22; the owner's observation 163, second round: "Paste anything" (a
// pasted table lands as a finished living slide)). The pure rule: what was pasted in, cells and a verdict out. Values in, values out;
// no page, no screen, no store, no clock and no chance, and no model reads anything. It only says whether a paste is figures and
// sets them out as a table of cells; the figures themselves are read by the app's one reader (templates/ingest.js, through
// PORTAL.shell.pages.make) and the block is one of the living blocks' own (PORTAL.blocks.alive, wish). The editing screen
// (templates/editor/files.js) asks it for a slide and a dashboard alike (observation 274). tools/check-pasteany.mjs runs it in Node.
//
//   cells(text)            words set out as a table -> [[cell, ...], ...]: tabs, a table drawn with bars and dashes, semicolons, commas,
//                          bars, or columns parted by two spaces or more; [] where it is no table
//   num(s)                 a cell as a number, or null (thousands marks, a decimal comma, a currency sign, per cent, brackets)
//   read(cells)            { kind: "figures" | "table" | "", cells (tidied, with a heading row), rows, cols, nums: [columns of numbers],
//                          named: was its first row a heading }
//   takes(clip, place)     what a paste may bring to a place, and the words where it brings nothing (step SV1): `clip` { text, files: the kinds of the files on the clipboard ("image/png"), own: an empty
//                          cell copied in the app itself }, `place` a key of PLACES -> { take: "words" | "picture" | "", say: "" or the sentence }. Words go before a picture (a copied range brings both).
//                          Every place that takes a paste asks this one rule; one that learns to hold a picture says so in PLACES
//   csv(cells)             the cells as the reader takes them
//   plan(about, alive)     what a page's figures become: { d: { form, m, dims }, bk } (`alive`: PORTAL.blocks.alive)
//   title(about, d, words) the slide's title by rule: "Sales by Region" (`words`: { by, month } in the language in use)
//   name(read, words, taken)  the name the figures are kept under as a source, from their headings; one already taken gets a number
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var ROWS = 2000, COLS = 40;
  var NONE = "There is nothing to paste. Nothing was changed.";
  // `words: false`: bare words bring nothing there (no place says so since step PC1: on a slide they are a text, a picture a picture)
  var PLACES = { cell: { picture: false, none: "A picture cannot stand in a cell yet. Nothing was changed." },
    slide: { picture: true, none: "Nothing was pasted: what was copied holds no words, no cells and no picture." } };
  // `names`: the names of the files on the clipboard: a picture copied as a file brings its name as words, and is the picture
  function takes(clip, place) {
    var c = clip || {}, p = PLACES[place] || PLACES.cell, t = trim(c.text), pic = p.picture && (c.files || []).some(function (x) { return /^image\//.test(x); }); if (c.own) return { take: "words", say: "" };
    if (t && p.words !== false && !(pic && (c.names || []).indexOf(t) >= 0)) return { take: "words", say: "" };
    return pic ? { take: "picture", say: "" } : { take: "", say: (c.files || []).length || place === "slide" ? p.none : NONE };
  }
  function trim(s) { return String(s == null ? "" : s).replace(/[\u00a0\u202f\u2007\u2009]/g, " ").replace(/[ \t\r\n]+/g, " ").replace(/^ | $/g, ""); }
  function num(s) {
    var t = trim(s); if (!t || t.length > 40) return null;
    var neg = false;
    if (/^\(.*\)$/.test(t)) { neg = true; t = t.slice(1, -1); }
    t = t.replace(/^[-−–]\s*/, function () { neg = !neg; return ""; }).replace(/^\+\s*/, "");
    t = t.replace(/^(?:[$€£¥₹]|[A-Z]{3}\s)\s*/, "").replace(/\s*(?:%|[$€£¥₹]|\s[A-Z]{3})$/, "");
    t = t.replace(/^[-−–]\s*/, function () { neg = !neg; return ""; });
    if (!/^[0-9][0-9 .,']*$/.test(t) && !/^[.,][0-9]+$/.test(t)) return null;
    t = t.replace(/[ ']/g, "");
    var dot = t.lastIndexOf("."), com = t.lastIndexOf(",");
    if (dot >= 0 && com >= 0) t = dot > com ? t.replace(/,/g, "") : t.replace(/\./g, "").replace(",", ".");
    else if (com >= 0) t = /^[0-9]{1,3}(,[0-9]{3})+$/.test(t) ? t.replace(/,/g, "") : t.split(",").length === 2 ? t.replace(",", ".") : "x";
    else if (dot >= 0 && t.split(".").length > 2) t = /^[0-9]{1,3}(\.[0-9]{3})+$/.test(t) ? t.replace(/\./g, "") : "x";
    var v = Number(t); if (!isFinite(v) || t === "x" || t === "") return null;
    return neg ? -v : v;
  }
  // one line parted at a mark, quotes holding the mark and doubled quotes
  function part(line, d) {
    var out = [], cell = "", q = false;
    for (var i = 0; i < line.length; i++) {
      var c = line.charAt(i);
      if (q) { if (c === '"') { if (line.charAt(i + 1) === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"' && !cell) q = true;
      else if (c === d) { out.push(cell); cell = ""; }
      else cell += c;
    }
    out.push(cell); return out;
  }
  function cells(text) {
    var lines = String(text == null ? "" : text).slice(0, 2000000).replace(/\r\n?/g, "\n").split("\n").filter(function (l) { return trim(l) !== ""; }).slice(0, ROWS);
    if (lines.length < 2) return [];
    var rows = null;
    if (lines.some(function (l) { return l.indexOf("\t") >= 0; })) rows = lines.map(function (l) { return l.split("\t"); });
    else if (lines.every(function (l) { return /^\s*\|.*\|\s*$/.test(l); }))      // a table drawn with bars; its line of dashes is no row
      rows = lines.filter(function (l) { return !/^[\s|:\-=+]+$/.test(l); }).map(function (l) { return part(l.replace(/^\s*\|/, "").replace(/\|\s*$/, ""), "|"); });
    else {
      var marks = [";", ",", "|"], best = "", top = 0;
      marks.forEach(function (d) {
        var ns = lines.map(function (l) { return part(l, d).length - 1; }), n0 = ns[0], same = ns.filter(function (n) { return n === n0; }).length;
        if (n0 >= 1 && same >= 0.8 * lines.length && n0 > top) { top = n0; best = d; }
      });
      if (best) rows = lines.map(function (l) { return part(l, best); });
      else { var sp = lines.map(function (l) { return l.replace(/^ +| +$/g, "").split(/ {2,}/); }), w0 = sp[0].length; if (w0 >= 2 && sp.filter(function (r) { return r.length === w0; }).length >= 0.8 * sp.length) rows = sp; }
    }
    return rows ? rows.map(function (r) { return r.slice(0, COLS).map(trim); }) : [];
  }
  function tidy(C) {
    var rows = (Array.isArray(C) ? C : []).slice(0, ROWS).map(function (r) { return (Array.isArray(r) ? r : []).slice(0, COLS).map(function (c) { return trim(c).slice(0, 120); }); }).filter(function (r) { return r.some(function (c) { return c; }); });
    var keep = [], w = 0; rows.forEach(function (r) { w = Math.max(w, r.length); });
    for (var j = 0; j < w; j++) if (rows.some(function (r) { return r[j]; })) keep.push(j);
    return rows.map(function (r) { return keep.map(function (j) { return r[j] || ""; }); });
  }
  function read(C) {
    var rows = tidy(C), out = { kind: "", cells: rows, rows: rows.length, cols: rows.length ? rows[0].length : 0, nums: [], named: true };
    if (out.rows < 2 || out.cols < 2) return out;
    out.kind = "table";
    var named = rows[0].every(function (c) { return num(c) === null; }) && rows[0].filter(function (c) { return c; }).length >= Math.min(2, out.cols);
    var data = named ? rows.slice(1) : rows, nums = [];
    for (var j = 0; j < out.cols; j++) {
      var filled = data.filter(function (r) { return r[j]; }), n = filled.filter(function (r) { return num(r[j]) !== null; }).length;
      if (filled.length && n >= 0.6 * filled.length) nums.push(j);
    }
    out.nums = nums; out.named = named;
    if (!nums.length || data.length < 2) return out;
    if (!named) {      // no heading: the columns named by rule, in their order
      var a = 0, b = 0, head = []; for (var k = 0; k < out.cols; k++) head.push(nums.indexOf(k) >= 0 ? "Value" + (b++ ? " " + b : "") : "Name" + (a++ ? " " + a : ""));
      out.cells = [head].concat(rows); out.rows = out.cells.length;
    } else {           // a heading left empty, or said twice, is named by rule: the reader needs every column named once
      var seen = {}; out.cells = [rows[0].map(function (c, i) { var nm = c || "Column " + (i + 1), base = nm, x = 1; while (seen[nm.toLowerCase()]) nm = base + " " + (++x); seen[nm.toLowerCase()] = 1; return nm; })].concat(rows.slice(1));
    }
    out.kind = "figures"; return out;
  }
  function csv(C) { return (Array.isArray(C) ? C : []).map(function (r) { return (Array.isArray(r) ? r : []).map(function (c) { return '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"'; }).join(","); }).join("\n"); }
  // what the figures become, by rule: a grouping's bars (with months they race, without them a podium), months alone a line by
  // month, neither the figure; the living blocks' own rule names the block
  function plan(A, alive) {
    if (!A || typeof A !== "object" || !Array.isArray(A.measures) || !A.measures.length) return null;
    var m = String(A.measures[0][0]), dims = Array.isArray(A.dims) ? A.dims : [], g = dims.filter(function (x) { return x && x[0] !== "month"; }).map(function (x) { return String(x[0]); });
    var hasM = dims.some(function (x) { return x && x[0] === "month"; }) && Array.isArray(A.months) && A.months.length > 1;
    var d = g.length ? { form: "bars", m: m, dims: [g[0]] } : hasM ? { form: "line", m: m, dims: ["month"] } : { form: "figure", m: m, dims: [] };
    var bk = typeof alive === "function" ? String(alive(d, A) || "") : "";
    return { d: d, bk: bk || (g.length ? (hasM ? "race" : "podium") : hasM ? "line" : "count") };
  }
  function title(A, d, words) {
    if (!A || !d) return ""; var W = words || {}, lab = function (list, k) { var x = (Array.isArray(list) ? list : []).filter(function (y) { return y && String(y[0]) === String(k); })[0]; return x ? trim(x[1] || x[0]) : ""; };
    var m = lab(A.measures, d.m), k = (d.dims || [])[0], by = !k ? "" : k === "month" ? (W.month || "month") : lab(A.dims, k);
    return (by ? m + " " + (W.by || "by") + " " + by : m).slice(0, 80);
  }
  // the name the figures are kept under as a source, from their own headings: the first column of numbers by the first other
  // column; a name already taken (`taken`: the names in use) gets the next number
  function name(R, words, taken) {
    if (!R || !Array.isArray(R.cells) || !R.cells.length) return "";
    var h = R.cells[0], W = words || {}, n = (R.nums || [])[0], o = -1; for (var j = 0; j < h.length; j++) if ((R.nums || []).indexOf(j) < 0) { o = j; break; }
    var base = (n == null ? "" : o < 0 ? h[n] : h[n] + " " + (W.by || "by") + " " + h[o]).slice(0, 52), nm = base, x = 1, used = (Array.isArray(taken) ? taken : []).map(function (t) { return String(t).toLowerCase(); });
    if (!base) return "";
    while (used.indexOf(nm.toLowerCase()) >= 0) nm = base + " " + (++x);
    return nm;
  }
  G.PORTAL.pasteany = { takes: takes, cells: cells, num: num, read: read, csv: csv, plan: plan, title: title, name: name };
})();
