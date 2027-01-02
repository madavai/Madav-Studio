// A description of something to draw, made safe: a presentation, a dashboard, or one tile. An assistant or a person hands it in, as values or as the text of them. It is read
// by what is listed here and by nothing else: whatever is not understood is left out, and said in words. It is values, never code.
//   clean(raw)                     { d, left }: what will be drawn, and in words what was left out; or { why }, in words, where it is no description
//   keyed(t)                       a dashboard's tiles named by the keys of its columns, cleaned, or null
//   words(d), tileWords(t)         what a cleaned description, or one tile of it, will make, in words
//   shape(d)                       its shape alone, for a small drawing of it
//   csv(rows)                      rows as a text, for the reader of a file
//   isNum(v)                       whether a cell is a figure, also as it is written: with a currency's sign, a per cent, commas or in brackets
//   loose(t)                       a text read as JSON, and read once more leniently; undefined where it is none
//   one(v, n), many(v, n)          a text without control signs, on one line, or on many, of `n` letters at most
//   plural(n, a, b)                a number with its word, for one and for more
import type { Loose, Raw } from '@madav-studio/ground-figures';

export type Cell = string | number;
export type Cleaned = { d: Loose; left: string[]; why?: undefined } | { why: string; d?: undefined; left?: undefined };

export function descriptionCleaner() {
  var KINDS = ["head", "para", "list", "steps", "quote", "fig", "table", "link", "chart"];
  var DASH = ["figure", "spark", "trend", "by", "columns", "bars", "line", "area", "pie", "ring", "treemap", "table", "heat", "funnel", "pareto", "waterfall", "bridge", "fcast", "pivot"];
  var TILE = ["figure", "spark", "columns", "bars", "line", "area", "pie", "ring", "treemap", "table", "heat", "funnel", "pareto", "waterfall", "gauge", "bullet", "combo", "scatter", "pivot", "radar", "hist", "score", "fcast", "bridge"];
  var WIDE = [3, 4, 5, 6, 7, 8, 12], TOPS = [3, 5, 10, 20], MAXS = 30, MAXP = 12, MAXT = 16, MAXR = 20000, MAXC = 40;
  var FORM: Loose = { figure: "a figure", spark: "a figure with its trend", trend: "a chart by month", by: "a chart by a grouping", columns: "columns", bars: "bars", line: "a line", area: "an area", pie: "a pie", ring: "a ring",
    treemap: "a tree map", table: "a table", heat: "a heat map", funnel: "a funnel", pareto: "a Pareto chart", waterfall: "a waterfall", bridge: "what changed", fcast: "a forecast to the year's end",
    pivot: "a pivot table", gauge: "a gauge", bullet: "a bullet", combo: "columns and a line", scatter: "a scatter", radar: "a radar", hist: "a histogram", score: "a scorecard" };
  var PART: Loose = { head: "a heading", para: "a text", list: "a list", steps: "steps", quote: "a statement", fig: "a figure", table: "a table", link: "a link", chart: "a chart" };
  function bad(s: unknown): string { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""); }
  function one(v: unknown, n: number): string { return typeof v === "string" || typeof v === "number" ? bad(v).replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function many(v: Raw, n: number): string {
    if (Array.isArray(v)) v = v.filter(function (x) { return typeof x === "string" || typeof x === "number"; }).join("\n");
    if (typeof v !== "string") return "";
    return bad(v.replace(/\r\n?/g, "\n")).split("\n").map(function (l: string) { return l.replace(/[ \t\f\v]+/g, " ").trim(); }).join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, n);
  }
  function wide(v: Raw, d: number): number { var w = Math.round(+v); if (!isFinite(w) || w < 2) return d; var best = d; WIDE.forEach(function (x) { if (Math.abs(x - w) < Math.abs(best - w)) best = x; }); return best; }
  function cell(v: unknown): Cell { return typeof v === "number" ? (isFinite(v) ? v : "") : v == null ? "" : one(String(v), 120); }
  function isNum(v: unknown): boolean { if (typeof v === "number") return isFinite(v); var s = String(v == null ? "" : v).replace(/[\s\u20AC\u0024\u00A3%]/g, "").replace(/^\((.*)\)$/, "-$1"); return s !== "" && /^[-+]?(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$/.test(s); }
  function grid(rows: unknown, maxR: number, maxC: number): Cell[][] {                                   // a table as rows of cells, its width that of its widest row
    if (!Array.isArray(rows)) return [];
    var out = rows.filter(Array.isArray).slice(0, maxR).map(function (r) { return r.slice(0, maxC).map(cell); }), w = 0;
    out.forEach(function (r) { w = Math.max(w, r.length); }); out.forEach(function (r) { while (r.length < w) r.push(""); });
    return out.filter(function (r) { return r.some(function (c) { return c !== ""; }); });
  }
  function plural(n: number, a: string, b: string): string { return n + " " + (n === 1 ? a : b); }
  var KEY_RX = /^[\w-]{1,60}$/;

  // A description as text, read as JSON, and read again leniently when it is JSON as people paste it: from a chat, between code fences ```json … ```, with words before or after
  // the object; written on a phone, its quotes turned curly; with a comma before a closing bracket. The same text always reads the same way.
  function loose(t: string): Raw {
    try { return JSON.parse(t); } catch (e) {}
    var x = String(t).replace(/^\uFEFF/, "").replace(/```[a-zA-Z]*\s*/g, "").replace(/[\u201C\u201D\u201E\u201F\u2033\u00AB\u00BB]/g, '"').replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'").replace(/\u00A0/g, " ");
    var a = x.indexOf("{"), b = x.lastIndexOf("}"); if (a >= 0 && b > a) x = x.slice(a, b + 1);
    x = x.replace(/,(\s*[}\]])/g, "$1");
    try { return JSON.parse(x); } catch (e) { return undefined; }
  }
  function clean(raw: Raw): Cleaned {
    var d = raw;
    if (typeof d === "string") { d = loose(d); if (d === undefined) return { why: "This is not a description: it could not be read as JSON." }; }
    if (d && typeof d === "object" && d.description && typeof d.description === "object") d = d.description;      // as the propose tool hands it
    if (!d || typeof d !== "object" || Array.isArray(d)) return { why: "A description is an object whose make is deck, dashboard or tile." };
    if (d.kind && d.kind !== "portal.draw" && d.kind !== "dtc-draw") return { why: "This is not a description of something to draw (its kind is “" + one(d.kind, 40) + "”)." };
    var left: string[] = [], out: Raw;
    if (d.make === "deck") out = cleanDeck(d, left);
    else if (d.make === "dashboard") out = cleanDash(d, left);
    else if (d.make === "tile") out = cleanTile(d.tile && typeof d.tile === "object" ? d.tile : d.part && typeof d.part === "object" ? d.part : null, left);
    else return { why: "Its make must be deck, dashboard or tile." };
    if (typeof out === "string") return { why: out };
    if (d.make === "tile") out.make = "tile"; else { out.kind = "portal.draw"; out.v = 1; }      // a tile's own `kind` is a part's kind
    return { d: out, left: left };
  }
  function cleanPart(p: Raw, left: string[], unknown: Loose): Loose | null {
    if (!p || typeof p !== "object") return null;
    if (KINDS.indexOf(p.kind) < 0) { unknown[one(p.kind, 24) || "?"] = 1; return null; }
    var q: Loose = { kind: p.kind, w: wide(p.w, p.kind === "head" || p.kind === "quote" || p.kind === "chart" ? 12 : p.kind === "fig" ? 4 : 6) }, tt = one(p.title, 120), tx = many(p.text, 1500), va = one(p.value, 24), to = one(p.to, 60);
    if (tt) q.title = tt; if (tx) q.text = tx; if (va) q.value = va;
    if (p.kind === "link") { if (!KEY_RX.test(to)) { left.push("A link without a page to lead to is left out."); return null; } q.to = to; }
    if (p.kind === "table" || p.kind === "chart") {
      var rows = grid(p.rows, p.kind === "chart" ? 60 : 30, 12);
      if (p.kind === "table" && !rows.length && tx) rows = grid(tx.split("\n").map(function (l: string) { return l.split("|"); }), 30, 12);
      if (rows.length < 2) { left.push((p.kind === "chart" ? "A chart" : "A table") + " without rows under its headings is left out."); return null; }
      if (p.kind === "chart") {
        var cols: number[] = []; for (var j = 1; j < rows[0].length; j++) if (rows.slice(1).every(function (r) { return r[j] === "" || isNum(r[j]); }) && rows.slice(1).some(function (r) { return r[j] !== ""; })) cols.push(j);
        if (!cols.length) { left.push("“" + (tt || "A chart") + "” has no column of figures: it stays a table."); q.kind = "table"; q.w = wide(p.w, 6); }
        else q.cols = cols.slice(0, 4);
      }
      q.rows = rows; delete q.text;
    }
    if (p.kind === "fig" && !va) { left.push("A figure without its value is left out."); return null; }
    if (!q.title && !q.text && !q.rows && !q.value && p.kind !== "link") return null;
    return q;
  }
  function cleanDeck(d: Raw, left: string[]): Loose | string {
    var out: Loose = { make: "deck", title: one(d.title, 80) || "A presentation", slides: [], look: {} }, lk = d.look && typeof d.look === "object" ? d.look : {}, unknown: Loose = {};
    if (lk.ground != null) left.push("The ground described is left out: the slides wear the theme chosen, its ground too.");
    if (typeof lk.move === "string" && /^[a-z]{1,12}$/.test(lk.move)) out.look.move = lk.move;
    var slides = Array.isArray(d.slides) ? d.slides : [];
    if (slides.length > MAXS) left.push(plural(slides.length - MAXS, "slide", "slides") + " beyond the thirtieth " + (slides.length - MAXS === 1 ? "is" : "are") + " left out.");
    slides.slice(0, MAXS).forEach(function (s: Raw) {
      if (!s || typeof s !== "object") return;
      var o: Loose = { title: one(s.title, 120), lead: one(s.lead, 160), say: many(s.say, 1200), parts: [] }, ps = Array.isArray(s.parts) ? s.parts : [];
      if (ps.length > MAXP) left.push("“" + (o.title || "A slide") + "” keeps its first twelve parts.");
      ps.slice(0, MAXP).forEach(function (p: Raw) { var q = cleanPart(p, left, unknown); if (q) o.parts.push(q); });
      if (o.title || o.parts.length) { if (!o.title) o.title = "A slide"; out.slides.push(o); }
    });
    var u = Object.keys(unknown); if (u.length) left.push("Parts of a kind not known here (" + u.join(", ") + ") are left out.");
    if (!out.slides.length) return "This presentation has no slide with a title or a part.";
    return out;
  }
  function cleanTiles(list: unknown, left: string[], forms: string[]): Loose[] {
    var out: Loose[] = [], gone = 0, arr = Array.isArray(list) ? list : [];
    if (arr.length > MAXT) left.push(plural(arr.length - MAXT, "tile", "tiles") + " beyond the sixteenth " + (arr.length - MAXT === 1 ? "is" : "are") + " left out.");
    arr.slice(0, MAXT).forEach(function (x) {
      if (!x || typeof x !== "object" || forms.indexOf(x.form) < 0 || !one(x.m, 60)) { gone++; return; }
      var o: Loose = { form: x.form, m: one(x.m, 60), by: [], w: wide(x.w, x.form === "figure" || x.form === "spark" ? 3 : 6) };
      (Array.isArray(x.by) ? x.by : typeof x.by === "string" ? [x.by] : []).forEach(function (b: Raw) { b = one(b, 60); if (b && o.by.indexOf(b) < 0 && o.by.length < 3) o.by.push(b); });
      if (one(x.split, 60)) o.split = one(x.split, 60); if (TOPS.indexOf(+x.top) >= 0) o.top = +x.top; if (one(x.title, 80)) o.title = one(x.title, 80);
      out.push(o);
    });
    if (gone) left.push(plural(gone, "tile", "tiles") + " of a form not known here, or without the figure it counts, " + (gone === 1 ? "is" : "are") + " left out.");
    return out;
  }
  function cleanDash(d: Raw, left: string[]): Loose | string {
    var out: Loose = { make: "dashboard", title: one(d.title, 60) || "A dashboard" };
    var src = one(d.source, 12);
    if (src) { if (!/^[a-z0-9]{4,12}$/.test(src)) return "Its source must be the id of one of your data sets (list_sources)."; out.source = src; }
    else {
      var cols = Array.isArray(d.columns) ? d.columns.map(function (c: Raw) { return one(c, 60); }) : [], rows = Array.isArray(d.rows) ? d.rows.filter(Array.isArray) : [];
      if (!cols.length && rows.length) { cols = rows[0].map(function (c: Raw) { return one(c, 60); }); rows = rows.slice(1); }
      if (cols.length > MAXC) { left.push(plural(cols.length - MAXC, "column", "columns") + " beyond the fortieth " + (cols.length - MAXC === 1 ? "is" : "are") + " left out."); cols = cols.slice(0, MAXC); }
      var seen: Loose = {}; cols = cols.map(function (c: string, i: number) { var b = c || "Column " + (i + 1), n = b, k = 1; while (seen[n.toLowerCase()]) n = b + " " + (++k); seen[n.toLowerCase()] = 1; return n; });
      if (rows.length > MAXR) { left.push("Only the first " + MAXR.toLocaleString("en-US") + " rows are drawn."); rows = rows.slice(0, MAXR); }
      rows = rows.map(function (r: Raw[]) { var o = r.slice(0, cols.length).map(cell); while (o.length < cols.length) o.push(""); return o; }).filter(function (r: Cell[]) { return r.some(function (c) { return c !== ""; }); });
      if (!cols.length || !rows.length) return "A dashboard needs figures: a source, or columns and rows.";
      out.columns = cols; out.rows = rows;
    }
    out.tiles = cleanTiles(d.tiles, left, DASH);
    return out;
  }
  function cleanTile(t: Raw, left: string[]): Loose | string {
    if (!t) return "A tile is described under tile.";
    var o: Loose = { w: wide(t.w, 6) };
    if (t.kind) { var unknown: Loose = {}, q = cleanPart(t, left, unknown); if (!q || q.kind === "chart") return Object.keys(unknown).length ? "A part of a kind not known here (" + Object.keys(unknown).join(", ") + ")." : "This part has nothing to show."; return q; }
    if (TILE.indexOf(t.form) < 0) return "A tile's form must be one of: " + TILE.join(", ") + ".";
    o.form = t.form; o.m = one(t.m, 60); o.by = [];
    (Array.isArray(t.by) ? t.by : typeof t.by === "string" ? [t.by] : []).forEach(function (b: Raw) { b = one(b, 60); if (b && o.by.indexOf(b) < 0 && o.by.length < 3) o.by.push(b); });
    if (one(t.split, 60)) o.split = one(t.split, 60); if (TOPS.indexOf(+t.top) >= 0) o.top = +t.top; if (typeof t.target === "number" && isFinite(t.target)) o.target = t.target;
    if (one(t.title, 80)) o.title = one(t.title, 80); if (KEY_RX.test(one(t.from, 60))) o.from = one(t.from, 60);
    return o;
  }
  // A dashboard's tiles named by the keys of its columns, as they are kept with a page.
  function keyed(t: Raw): Loose | null {
    if (!t || typeof t !== "object" || t.by !== "keys" || !Array.isArray(t.tiles)) return null;
    var K = /^k:[A-Za-z0-9_]{1,24}$/, tiles: Loose[] = [];
    t.tiles.slice(0, MAXT).forEach(function (x: Raw) {
      if (!x || DASH.indexOf(x.form) < 0 || !K.test(String(x.m))) return;
      var o: Loose = { form: x.form, m: x.m, w: wide(x.w, 6) };
      if (x.dims === "rows") o.dims = "rows"; else if (Array.isArray(x.dims)) { var ds = x.dims.filter(function (k: Raw) { return K.test(String(k)); }).slice(0, 3); if (ds.length) o.dims = ds; }
      if (K.test(String(x.split))) o.split = x.split; if (TOPS.indexOf(x.top) >= 0) o.top = x.top; if (one(x.title, 80)) o.title = one(x.title, 80);
      tiles.push(o);
    });
    return tiles.length ? { kind: "portal.template", by: "keys", id: "described", name: one(t.name, 60) || "Described", tiles: tiles } : null;
  }
  // What a description will make, in words, before the page has looked at it; the page then says it more exactly.
  function words(d: Raw): string[] {
    if (!d) return [];
    if (d.make === "deck") return ["A presentation, “" + d.title + "”, of " + plural(d.slides.length, "slide", "slides") + "."].concat(d.slides.slice(0, 12).map(function (s: Raw, i: number) {
      var k: Loose = {}; s.parts.forEach(function (p: Raw) { k[PART[p.kind]] = (k[PART[p.kind]] || 0) + 1; });
      return "Slide " + (i + 1) + ", “" + s.title + "”" + (s.parts.length ? ": " + Object.keys(k).map(function (x) { return k[x] > 1 ? k[x] + " × " + x : x; }).join(" · ") : "");
    })).concat(d.slides.length > 12 ? ["And " + plural(d.slides.length - 12, "more slide", "more slides") + "."] : []);
    if (d.make === "dashboard") return ["A dashboard, “" + d.title + "”, " + (d.source ? "drawn from one of your data sets" : "of " + plural(d.rows.length, "row", "rows") + ": " + d.columns.slice(0, 6).join(", ") + (d.columns.length > 6 ? "…" : "")) + "."]
      .concat(d.tiles.length ? d.tiles.map(tileWords) : ["Its tiles built at once by the portal's fixed rules."]);
    if ((d.kind === "portal.draw" || d.kind === "dtc-draw") && d.make === "tile") return [];
    return [];
  }
  // A tile in words: its form first, then what it counts ("Columns: Sales by Month, Region"), so the languages put the frame round the names.
  function cap(x: string): string { return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }
  function tileWords(t: Raw): string {
    if (!t) return "";
    if (t.kind) return cap(PART[t.kind]) + (t.title ? ", “" + t.title + "”" : "");
    var what = (t.m || "") + (t.by && t.by.length ? " by " + t.by.join(", ") : "");
    return cap(FORM[t.form] || t.form) + (t.title ? ", “" + t.title + "”" : "") + (what ? ": " + what : "");
  }
  // A description's shape for the small live drawing of it: a presentation's slides, a dashboard's map.
  function shape(d: Raw): Loose {
    if (d.make === "deck") return { "for": "deck", name: d.title, look: d.look || {}, slides: d.slides.map(function (s: Raw) { return { title: s.title, lead: s.lead, parts: s.parts.map(function (p: Raw) { return { kind: p.kind === "chart" ? "chart" : p.kind, w: p.w, title: p.title || "", text: p.rows ? p.rows.slice(0, 4).map(function (r: Raw) { return r.join(" | "); }).join("\n") : p.text || "", value: p.value || "" }; }) }; }) };
    if (d.make === "dashboard") return { "for": "dashboard", name: d.title, tiles: (d.tiles.length ? d.tiles : [{ form: "figure", w: 4 }, { form: "figure", w: 4 }, { form: "figure", w: 4 }, { form: "columns", w: 12 }, { form: "ring", w: 6 }, { form: "bars", w: 6 }]).map(function (x: Raw) { return { form: x.form, w: x.w }; }) };
    return d.kind ? { "for": "deck", name: "", look: {}, slides: [{ title: d.title || PART[d.kind], parts: [{ kind: d.kind, w: 12, title: d.title || "", text: d.rows ? d.rows.slice(0, 4).map(function (r: Raw) { return r.join(" | "); }).join("\n") : d.text || "", value: d.value || "" }] }] } : { "for": "dashboard", tiles: [{ form: DASH.indexOf(d.form) >= 0 ? d.form : "columns", w: 12 }] };
  }
  function csv(rows: Raw[][]): string {
    return rows.map(function (r) { return r.map(function (c) { var s = String(c == null ? "" : c); return /[",\n\r;]/.test(s) || /^\s|\s$/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(","); }).join("\n") + "\n";
  }
  return { one: one, many: many, isNum: isNum, plural: plural, loose: loose, clean: clean, keyed: keyed, words: words, tileWords: tileWords, shape: shape, csv: csv };
}
