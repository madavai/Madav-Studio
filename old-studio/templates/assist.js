// The assistant (piece 9 of the studio, "A place for Madav.ai, and proof"; docs/assistant-interface.md, docs/history/studio-plan.md).
// No model is built into the portal. This is the interface an assistant uses, and the one entry point where it hands the app a
// description to draw: a presentation, a dashboard, or one tile added to the document that shows (the owner chose "presentation,
// dashboard, one tile"; nothing that exists is changed). A description is values, never code (`clean`): whatever is not
// understood is left out and said. The app shows what it will make and what it leaves out, and nothing is made until the
// reader draws it; Undo takes it back (the owner chose "show it, then Draw").
// Three ways in, one entry point (`offer`):
//   - a call inside the page: PORTAL.assist.draw(description), .read(), .sources(), .source(id);
//   - a message from the page that holds the app, only from the origins the company's settings list ("assistant": { "hosts" },
//     engine/company.py), answered with a message to that origin alone;
//   - New > From a description on the home: paste or drop a description, see it, draw it.
// And the panel beside the page (the owner: "the simplicity and the interface, how Claude does with the sheets and whiteboard,
// where a user can also talk to Claude and build it"): a conversation, kept per document in this browser (`portal.assist`, a part
// of the workspace), suggestions that fit the page (fixed rules), a microphone where the device has one. Who answers: the host
// page's assistant when it says it answers (Madav.ai), the person's own model when the app stands in Madav's window, Claude inside the Claude artifact, Claude at the web address once the
// owner switches it on (functions/api/assist.js, a key the owner adds in Cloudflare), else nobody, which the panel says.
// The assistant reads the page with its figures (the owner chose "with its figures"), and the panel says so.
// What it is told and the tools it has are one file, templates/assistant.json (block as-data, and site/assistant.json).
// Not part of a downloaded file, not for a viewer.
(function () {
  "use strict";
  var G = window, PORTAL = G.PORTAL = G.PORTAL || {};
  var HOSTED = !!(G.claude && G.claude.use);
  var CFG = (function () { try { var c = JSON.parse((document.getElementById("as-data") || { textContent: "{}" }).textContent || "{}"); return c && typeof c === "object" ? c : {}; } catch (e) { return {}; } })();
  var HOSTS = (Array.isArray(CFG.hosts) ? CFG.hosts : []).filter(function (h) { return typeof h === "string" && /^(https:\/\/[a-z0-9.-]+(:\d+)?|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/i.test(h); });
  var SYSTEM = Array.isArray(CFG.system) ? CFG.system.join("\n") : "", TOOLS = Array.isArray(CFG.tools) ? CFG.tools : [], ALONE = Array.isArray(CFG.alone) ? CFG.alone.join("\n") : "";
  var KINDS = ["head", "para", "list", "steps", "quote", "fig", "table", "link", "chart"];
  var DASH = ["figure", "spark", "trend", "by", "columns", "bars", "line", "area", "pie", "ring", "treemap", "table", "heat", "funnel", "pareto", "waterfall", "bridge", "fcast", "pivot"];
  var TILE = ["figure", "spark", "columns", "bars", "line", "area", "pie", "ring", "treemap", "table", "heat", "funnel", "pareto", "waterfall", "gauge", "bullet", "combo", "scatter", "pivot", "radar", "hist", "score", "fcast", "bridge"];
  var WIDE = [3, 4, 5, 6, 7, 8, 12], TOPS = [3, 5, 10, 20], MAXS = 30, MAXP = 12, MAXT = 16, MAXR = 20000, MAXC = 40;
  var FORM = { figure: "a figure", spark: "a figure with its trend", trend: "a chart by month", by: "a chart by a grouping", columns: "columns", bars: "bars", line: "a line", area: "an area", pie: "a pie", ring: "a ring",
    treemap: "a tree map", table: "a table", heat: "a heat map", funnel: "a funnel", pareto: "a Pareto chart", waterfall: "a waterfall", bridge: "what changed", fcast: "a forecast to the year's end",
    pivot: "a pivot table", gauge: "a gauge", bullet: "a bullet", combo: "columns and a line", scatter: "a scatter", radar: "a radar", hist: "a histogram", score: "a scorecard" };
  var PART = { head: "a heading", para: "a text", list: "a list", steps: "steps", quote: "a statement", fig: "a figure", table: "a table", link: "a link", chart: "a chart" };
  function bad(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""); }
  function one(v, n) { return typeof v === "string" || typeof v === "number" ? bad(v).replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function many(v, n) {
    if (Array.isArray(v)) v = v.filter(function (x) { return typeof x === "string" || typeof x === "number"; }).join("\n");
    if (typeof v !== "string") return "";
    return bad(v.replace(/\r\n?/g, "\n")).split("\n").map(function (l) { return l.replace(/[ \t\f\v]+/g, " ").trim(); }).join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, n);
  }
  function wide(v, d) { var w = Math.round(+v); if (!isFinite(w) || w < 2) return d; var best = d; WIDE.forEach(function (x) { if (Math.abs(x - w) < Math.abs(best - w)) best = x; }); return best; }
  function cell(v) { return typeof v === "number" ? (isFinite(v) ? v : "") : v == null ? "" : one(String(v), 120); }
  function isNum(v) { if (typeof v === "number") return isFinite(v); var s = String(v == null ? "" : v).replace(/[\s€$£%]/g, "").replace(/^\((.*)\)$/, "-$1"); return s !== "" && /^[-+]?(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$/.test(s); }
  function grid(rows, maxR, maxC) {                                   // a table as rows of cells, its width that of its widest row
    if (!Array.isArray(rows)) return [];
    var out = rows.filter(Array.isArray).slice(0, maxR).map(function (r) { return r.slice(0, maxC).map(cell); }), w = 0;
    out.forEach(function (r) { w = Math.max(w, r.length); }); out.forEach(function (r) { while (r.length < w) r.push(""); });
    return out.filter(function (r) { return r.some(function (c) { return c !== ""; }); });
  }
  function plural(n, a, b) { return n + " " + (n === 1 ? a : b); }
  var KEY_RX = /^[\w-]{1,60}$/;

  // ---- a description, made safe: { d, left } (what will be drawn, and in words what was left out), or { why }
  // a description as text, read as JSON, and read again leniently when it is JSON as people paste it (round step R4: the owner's "When I
  // enter JSON and click on Draw, nothing happens"): from a chat, between code fences ```json … ```, with words before or after the object;
  // written on a phone, its quotes turned curly; with a comma before a closing bracket. The same text always reads the same way.
  function loose(t) {
    try { return JSON.parse(t); } catch (e) {}
    var x = String(t).replace(/^\uFEFF/, "").replace(/```[a-zA-Z]*\s*/g, "").replace(/[\u201C\u201D\u201E\u201F\u2033\u00AB\u00BB]/g, '"').replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'").replace(/\u00A0/g, " ");
    var a = x.indexOf("{"), b = x.lastIndexOf("}"); if (a >= 0 && b > a) x = x.slice(a, b + 1);
    x = x.replace(/,(\s*[}\]])/g, "$1");
    try { return JSON.parse(x); } catch (e) { return undefined; }
  }
  function clean(raw) {
    var d = raw;
    if (typeof d === "string") { d = loose(d); if (d === undefined) return { why: "This is not a description: it could not be read as JSON." }; }
    if (d && typeof d === "object" && d.description && typeof d.description === "object") d = d.description;      // as the propose tool hands it
    if (!d || typeof d !== "object" || Array.isArray(d)) return { why: "A description is an object whose make is deck, dashboard or tile." };
    if (d.kind && d.kind !== "portal.draw" && d.kind !== "dtc-draw") return { why: "This is not a description of something to draw (its kind is “" + one(d.kind, 40) + "”)." };
    var left = [], out;
    if (d.make === "deck") out = cleanDeck(d, left);
    else if (d.make === "dashboard") out = cleanDash(d, left);
    else if (d.make === "tile") out = cleanTile(d.tile && typeof d.tile === "object" ? d.tile : d.part && typeof d.part === "object" ? d.part : null, left);
    else return { why: "Its make must be deck, dashboard or tile." };
    if (typeof out === "string") return { why: out };
    if (d.make === "tile") out.make = "tile"; else { out.kind = "portal.draw"; out.v = 1; }      // a tile's own `kind` is a part's kind
    return { d: out, left: left };
  }
  function cleanPart(p, left, unknown) {
    if (!p || typeof p !== "object") return null;
    if (KINDS.indexOf(p.kind) < 0) { unknown[one(p.kind, 24) || "?"] = 1; return null; }
    var q = { kind: p.kind, w: wide(p.w, p.kind === "head" || p.kind === "quote" || p.kind === "chart" ? 12 : p.kind === "fig" ? 4 : 6) }, tt = one(p.title, 120), tx = many(p.text, 1500), va = one(p.value, 24), to = one(p.to, 60);
    if (tt) q.title = tt; if (tx) q.text = tx; if (va) q.value = va;
    if (p.kind === "link") { if (!KEY_RX.test(to)) { left.push("A link without a page to lead to is left out."); return null; } q.to = to; }
    if (p.kind === "table" || p.kind === "chart") {
      var rows = grid(p.rows, p.kind === "chart" ? 60 : 30, 12);
      if (p.kind === "table" && !rows.length && tx) rows = grid(tx.split("\n").map(function (l) { return l.split("|"); }), 30, 12);
      if (rows.length < 2) { left.push((p.kind === "chart" ? "A chart" : "A table") + " without rows under its headings is left out."); return null; }
      if (p.kind === "chart") {
        var cols = []; for (var j = 1; j < rows[0].length; j++) if (rows.slice(1).every(function (r) { return r[j] === "" || isNum(r[j]); }) && rows.slice(1).some(function (r) { return r[j] !== ""; })) cols.push(j);
        if (!cols.length) { left.push("“" + (tt || "A chart") + "” has no column of figures: it stays a table."); q.kind = "table"; q.w = wide(p.w, 6); }
        else q.cols = cols.slice(0, 4);
      }
      q.rows = rows; delete q.text;
    }
    if (p.kind === "fig" && !va) { left.push("A figure without its value is left out."); return null; }
    if (!q.title && !q.text && !q.rows && !q.value && p.kind !== "link") return null;
    return q;
  }
  function cleanDeck(d, left) {
    var out = { make: "deck", title: one(d.title, 80) || "A presentation", slides: [], look: {} }, lk = d.look && typeof d.look === "object" ? d.look : {}, unknown = {};
    if (lk.ground != null) left.push("The ground described is left out: the slides wear the theme chosen, its ground too.");      // the owner's observation 16c
    if (typeof lk.move === "string" && /^[a-z]{1,12}$/.test(lk.move)) out.look.move = lk.move;
    var slides = Array.isArray(d.slides) ? d.slides : [];
    if (slides.length > MAXS) left.push(plural(slides.length - MAXS, "slide", "slides") + " beyond the thirtieth " + (slides.length - MAXS === 1 ? "is" : "are") + " left out.");
    slides.slice(0, MAXS).forEach(function (s) {
      if (!s || typeof s !== "object") return;
      var o = { title: one(s.title, 120), lead: one(s.lead, 160), say: many(s.say, 1200), parts: [] }, ps = Array.isArray(s.parts) ? s.parts : [];
      if (ps.length > MAXP) left.push("“" + (o.title || "A slide") + "” keeps its first twelve parts.");
      ps.slice(0, MAXP).forEach(function (p) { var q = cleanPart(p, left, unknown); if (q) o.parts.push(q); });
      if (o.title || o.parts.length) { if (!o.title) o.title = "A slide"; out.slides.push(o); }
    });
    var u = Object.keys(unknown); if (u.length) left.push("Parts of a kind not known here (" + u.join(", ") + ") are left out.");
    if (!out.slides.length) return "This presentation has no slide with a title or a part.";
    return out;
  }
  function cleanTiles(list, left, forms) {
    var out = [], gone = 0, arr = Array.isArray(list) ? list : [];
    if (arr.length > MAXT) left.push(plural(arr.length - MAXT, "tile", "tiles") + " beyond the sixteenth " + (arr.length - MAXT === 1 ? "is" : "are") + " left out.");
    arr.slice(0, MAXT).forEach(function (x) {
      if (!x || typeof x !== "object" || forms.indexOf(x.form) < 0 || !one(x.m, 60)) { gone++; return; }
      var o = { form: x.form, m: one(x.m, 60), by: [], w: wide(x.w, x.form === "figure" || x.form === "spark" ? 3 : 6) };
      (Array.isArray(x.by) ? x.by : typeof x.by === "string" ? [x.by] : []).forEach(function (b) { b = one(b, 60); if (b && o.by.indexOf(b) < 0 && o.by.length < 3) o.by.push(b); });
      if (one(x.split, 60)) o.split = one(x.split, 60); if (TOPS.indexOf(+x.top) >= 0) o.top = +x.top; if (one(x.title, 80)) o.title = one(x.title, 80);
      out.push(o);
    });
    if (gone) left.push(plural(gone, "tile", "tiles") + " of a form not known here, or without the figure it counts, " + (gone === 1 ? "is" : "are") + " left out.");
    return out;
  }
  function cleanDash(d, left) {
    var out = { make: "dashboard", title: one(d.title, 60) || "A dashboard" };
    var src = one(d.source, 12);
    if (src) { if (!/^[a-z0-9]{4,12}$/.test(src)) return "Its source must be the id of one of your data sets (list_sources)."; out.source = src; }
    else {
      var cols = Array.isArray(d.columns) ? d.columns.map(function (c) { return one(c, 60); }) : [], rows = Array.isArray(d.rows) ? d.rows.filter(Array.isArray) : [];
      if (!cols.length && rows.length) { cols = rows[0].map(function (c) { return one(c, 60); }); rows = rows.slice(1); }
      if (cols.length > MAXC) { left.push(plural(cols.length - MAXC, "column", "columns") + " beyond the fortieth " + (cols.length - MAXC === 1 ? "is" : "are") + " left out."); cols = cols.slice(0, MAXC); }
      var seen = {}; cols = cols.map(function (c, i) { var b = c || "Column " + (i + 1), n = b, k = 1; while (seen[n.toLowerCase()]) n = b + " " + (++k); seen[n.toLowerCase()] = 1; return n; });
      if (rows.length > MAXR) { left.push("Only the first " + MAXR.toLocaleString("en-US") + " rows are drawn."); rows = rows.slice(0, MAXR); }
      rows = rows.map(function (r) { var o = r.slice(0, cols.length).map(cell); while (o.length < cols.length) o.push(""); return o; }).filter(function (r) { return r.some(function (c) { return c !== ""; }); });
      if (!cols.length || !rows.length) return "A dashboard needs figures: a source, or columns and rows.";
      out.columns = cols; out.rows = rows;
    }
    out.tiles = cleanTiles(d.tiles, left, DASH);
    return out;
  }
  function cleanTile(t, left) {
    if (!t) return "A tile is described under tile.";
    var o = { w: wide(t.w, 6) };
    if (t.kind) { var unknown = {}, q = cleanPart(t, left, unknown); if (!q || q.kind === "chart") return Object.keys(unknown).length ? "A part of a kind not known here (" + Object.keys(unknown).join(", ") + ")." : "This part has nothing to show."; return q; }
    if (TILE.indexOf(t.form) < 0) return "A tile's form must be one of: " + TILE.join(", ") + ".";
    o.form = t.form; o.m = one(t.m, 60); o.by = [];
    (Array.isArray(t.by) ? t.by : typeof t.by === "string" ? [t.by] : []).forEach(function (b) { b = one(b, 60); if (b && o.by.indexOf(b) < 0 && o.by.length < 3) o.by.push(b); });
    if (one(t.split, 60)) o.split = one(t.split, 60); if (TOPS.indexOf(+t.top) >= 0) o.top = +t.top; if (typeof t.target === "number" && isFinite(t.target)) o.target = t.target;
    if (one(t.title, 80)) o.title = one(t.title, 80); if (KEY_RX.test(one(t.from, 60))) o.from = one(t.from, 60);
    return o;
  }
  // a dashboard's tiles named by column keys, as kept with a page (views/sheet.js, `fill` in views/lib/kpihost.js)
  function keyed(t) {
    if (!t || typeof t !== "object" || t.by !== "keys" || !Array.isArray(t.tiles)) return null;
    var K = /^k:[A-Za-z0-9_]{1,24}$/, tiles = [];
    t.tiles.slice(0, MAXT).forEach(function (x) {
      if (!x || DASH.indexOf(x.form) < 0 || !K.test(String(x.m))) return;
      var o = { form: x.form, m: x.m, w: wide(x.w, 6) };
      if (x.dims === "rows") o.dims = "rows"; else if (Array.isArray(x.dims)) { var ds = x.dims.filter(function (k) { return K.test(String(k)); }).slice(0, 3); if (ds.length) o.dims = ds; }
      if (K.test(String(x.split))) o.split = x.split; if (TOPS.indexOf(x.top) >= 0) o.top = x.top; if (one(x.title, 80)) o.title = one(x.title, 80);
      tiles.push(o);
    });
    return tiles.length ? { kind: "portal.template", by: "keys", id: "described", name: one(t.name, 60) || "Described", tiles: tiles } : null;
  }
  // ---- what a description will make, in words (before the page has looked at it; the page then says it more exactly)
  function words(d) {
    if (!d) return [];
    if (d.make === "deck") return ["A presentation, “" + d.title + "”, of " + plural(d.slides.length, "slide", "slides") + "."].concat(d.slides.slice(0, 12).map(function (s, i) {
      var k = {}; s.parts.forEach(function (p) { k[PART[p.kind]] = (k[PART[p.kind]] || 0) + 1; });
      return "Slide " + (i + 1) + ", “" + s.title + "”" + (s.parts.length ? ": " + Object.keys(k).map(function (x) { return k[x] > 1 ? k[x] + " × " + x : x; }).join(" · ") : "");
    })).concat(d.slides.length > 12 ? ["And " + plural(d.slides.length - 12, "more slide", "more slides") + "."] : []);
    if (d.make === "dashboard") return ["A dashboard, “" + d.title + "”, " + (d.source ? "drawn from one of your data sets" : "of " + plural(d.rows.length, "row", "rows") + ": " + d.columns.slice(0, 6).join(", ") + (d.columns.length > 6 ? "…" : "")) + "."]
      .concat(d.tiles.length ? d.tiles.map(tileWords) : ["Its tiles built at once by the portal's fixed rules."]);
    if ((d.kind === "portal.draw" || d.kind === "dtc-draw") && d.make === "tile") return [];
    return [];
  }
  // a tile in words: its form first, then what it counts ("Columns: Sales by Month, Region"), so the languages put the frame round the names
  function coarse() { return !!(G.matchMedia && G.matchMedia("(pointer: coarse)").matches); }
  function cap(x) { return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }
  function tileWords(t) {
    if (!t) return "";
    if (t.kind) return cap(PART[t.kind]) + (t.title ? ", “" + t.title + "”" : "");
    var what = (t.m || "") + (t.by && t.by.length ? " by " + t.by.join(", ") : "");
    return cap(FORM[t.form] || t.form) + (t.title ? ", “" + t.title + "”" : "") + (what ? ": " + what : "");
  }
  // a description's shape for the gallery's live drawing (tpPrev in shell.js): a presentation's slides, a dashboard's map
  function shape(d) {
    if (d.make === "deck") return { "for": "deck", name: d.title, look: d.look || {}, slides: d.slides.map(function (s) { return { title: s.title, lead: s.lead, parts: s.parts.map(function (p) { return { kind: p.kind === "chart" ? "chart" : p.kind, w: p.w, title: p.title || "", text: p.rows ? p.rows.slice(0, 4).map(function (r) { return r.join(" | "); }).join("\n") : p.text || "", value: p.value || "" }; }) }; }) };
    if (d.make === "dashboard") return { "for": "dashboard", name: d.title, tiles: (d.tiles.length ? d.tiles : [{ form: "figure", w: 4 }, { form: "figure", w: 4 }, { form: "figure", w: 4 }, { form: "columns", w: 12 }, { form: "ring", w: 6 }, { form: "bars", w: 6 }]).map(function (x) { return { form: x.form, w: x.w }; }) };
    return d.kind ? { "for": "deck", name: "", look: {}, slides: [{ title: d.title || PART[d.kind], parts: [{ kind: d.kind, w: 12, title: d.title || "", text: d.rows ? d.rows.slice(0, 4).map(function (r) { return r.join(" | "); }).join("\n") : d.text || "", value: d.value || "" }] }] } : { "for": "dashboard", tiles: [{ form: DASH.indexOf(d.form) >= 0 ? d.form : "columns", w: 12 }] };
  }
  function csv(rows) {
    return rows.map(function (r) { return r.map(function (c) { var s = String(c == null ? "" : c); return /[",\n\r;]/.test(s) || /^\s|\s$/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(","); }).join("\n") + "\n";
  }

  // ---- the conversation, kept per document in this browser (the owner chose "kept per document"): what was said, never the
  // page's figures; a description it offered is kept with it while it is small, so it can still be drawn after a reload
  var KEY = "portal.assist", MAXDOC = 30, MAXMSG = 40;
  function store() { try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); return s && typeof s === "object" && s.docs && typeof s.docs === "object" ? s : { v: 1, docs: {} }; } catch (e) { return { v: 1, docs: {} }; } }
  function talkOf(doc) { var l = store().docs[doc]; return Array.isArray(l) ? l.filter(function (m) { return m && (m.who === "me" || m.who === "ai") && (typeof m.text === "string" || m.card); }) : []; }
  function keepTalk(doc, list) {
    var s = store(); s.v = 1;
    if (list && list.length) s.docs[doc] = list.slice(-MAXMSG); else delete s.docs[doc];
    var ks = Object.keys(s.docs); if (ks.length > MAXDOC) ks.map(function (k) { var l = s.docs[k]; return [k, (l[l.length - 1] || {}).at || ""]; }).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; }).slice(0, ks.length - MAXDOC).forEach(function (x) { delete s.docs[x[0]]; });
    try { if (Object.keys(s.docs).length) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch (e) {}
  }

  // ---- what the page has: the shell hands it over once it stands (`mount`)
  var K = null, pane = null, dv = null, log = null, input = null, sugs = null, micB = null, sendB = null, isOpen = false, busy = false, doc = "home", api = {}, pendingCards = [];
  function can() { return !!K && !K.file() && !K.viewer(); }
  function el(t, a, k) { return K.el(t, a, k); }
  function ic(p) { return K.icon(p); }
  var IC = { mark: ["M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"], send: ["M5 12h14", "M13 6l6 6-6 6"],
    mic: ["M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z", "M5 11a7 7 0 0 0 14 0", "M12 18v3"], fresh: ["M4 20h4L19 9l-4-4L4 16z", "M13.5 6.5l4 4"], close: ["M6 6l12 12", "M18 6L6 18"],
    draw: ["M12 19l7-7 3 3-7 7z", "M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z", "M2 2l7.6 7.6"], undo: ["M9 14L4 9l5-5", "M4 9h10.5a5.5 5.5 0 0 1 0 11H11"], open: ["M5 12h14", "M13 6l6 6-6 6"],
    page: ["M4 4h16v16H4z", "M4 9h16", "M9 9v11"], deck: ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"], dash: ["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"], tile: ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h16v7H4z"] };

  // ---- who answers. In order: the host page's assistant, when it says it answers; the person's own model, when the app stands in Madav's window; Claude in the Claude artifact; Claude at the
  // web address, once the owner has switched it on; else nobody (the panel still draws a description pasted into it)
  var who = null, probed = null, host = null, sampleNs = null;
  function probe() {
    if (probed) return probed;
    probed = new Promise(function (ok) {
      if (host && host.answers) { ok({ kind: "host", name: host.name }); return; }
      if (inMadav()) {                                               // no answer now is asked for again with the next question
        connector().then(function (m) { return m.hello().then(function () { madav = m; ok({ kind: "madav", name: "Madav" }); }); }).catch(function (e) { probed = null; ok({ kind: "off", madav: (e && e.message) || NOMADAV }); });
        return;
      }
      if (HOSTED) {
        var t = setTimeout(function () { ok(null); }, 11000);
        G.claude.use("sample").then(function (s) { clearTimeout(t); sampleNs = s; ok(s ? { kind: "claude", name: "Claude" } : null); }, function () { clearTimeout(t); ok(null); });
        return;
      }
      if (/^https?:$/.test(location.protocol) && !document.documentElement.hasAttribute("data-file") && typeof fetch === "function") {
        fetch("/api/assist", { method: "GET", credentials: "same-origin", headers: { accept: "application/json" } })
          .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { ok(j && j.on === true && j.kind === "portal.assist" ? { kind: "web", name: "Claude" } : j && j.kind === "portal.assist" ? { kind: "off", why: one(j.why, 200) } : null); }, function () { ok(null); });
        return;
      }
      ok(null);
    }).then(function (w) { who = w && w.kind !== "off" ? w : null; api.madav = (w && w.madav) || ""; if (w && w.kind === "off") api.off = w.why || "off"; paintWho(); return who; });
    return probed;
  }
  // who answers is not shown (step AS1, observation 289: "Dont add any line. No one is using it yet"): the pane only carries it
  // (the line under the box says what is read: a model in Madav is sent the data sets with every question, so there it says that)
  var READS = "Reads this page, its figures included. Nothing is made until you draw it.", SENDS = "Your model in Madav is sent this page and your data sets, figures included. Nothing is made until you draw it.";
  function paintWho() { if (!pane) return; pane.toggleAttribute("data-none", !who); var f = pane.querySelector("#as-foot span"), t = who && who.kind === "madav" ? SENDS : READS; if (f && f.getAttribute("data-says") !== t) { f.setAttribute("data-says", t); f.textContent = t; } }

  // ---- the person's own model, when the app stands in Madav's window. Madav shows it in a frame of its page at an address of its own,
  // http://<id>.localhost:<port>/; there alone the page takes Madav's connector (madav-connector.js beside the page, as Madav gives it: it
  // sets window.madav), so nothing is loaded, asked or sent this way anywhere else, and a page that is not Madav's never gets a question.
  // The door is one question to the model the person set in Madav: no tools, nothing remembered. So all the model may know goes with the
  // question (`brief`), within the door's 50,000 characters, and the answer comes back as a description (`answerShape`), cleaned and shown
  // like every other. The person allows it in Madav; a no is Madav's own sentence, shown as it is
  var madav = null, BRIEF = 50000, NOMADAV = "Madav could not be reached from this page. Close the app and open it again.";
  function inMadav() { var l = G.location || {}; return !!G.parent && G.parent !== G && l.protocol === "http:" && /^[a-z0-9-]+\.localhost$/.test(String(l.hostname || "")); }
  function connector() {
    function there() { return G.madav && typeof G.madav.hello === "function" && G.madav.model ? G.madav : null; }
    if (there()) return Promise.resolve(there());
    return new Promise(function (ok, no) {
      var s = document.createElement("script"); s.src = "madav-connector.js";
      s.onload = function () { if (there()) ok(there()); else no(new Error(NOMADAV)); }; s.onerror = function () { s.remove(); no(new Error(NOMADAV)); };
      document.head.appendChild(s);
    });
  }
  // the shape asked for: the propose tool's description, with the words to the person beside it. Not one level deeper: the door takes a
  // shape of twelve levels and 8,000 characters at most (tools/check-assist.mjs)
  function answerShape() {
    var t = TOOLS.filter(function (x) { return x.name === "propose"; })[0], d = t.input_schema.properties.description.properties, o = {};
    Object.keys(d).forEach(function (k) { o[k] = d[k]; });
    o.make = { type: "string", "enum": d.make["enum"].concat(["none"]), description: "What to make; none for an answer in words alone." };
    o.say = { type: "string", description: "What you say to the person: a few short sentences." };
    return { type: "object", properties: o, required: ["make", "say"], additionalProperties: false };
  }
  // a value written as JSON in at most n characters: what a page shows is thinned first (`trim`), then only its beginning is given
  function within(o, n) {
    var s = JSON.stringify(trim(o, n)); if (s.length <= n) return s;
    return n < 400 ? "" : JSON.stringify({ note: "This is larger than can be given; here is its beginning.", text: JSON.stringify(o).slice(0, Math.floor((n - 120) / 2)) });
  }
  // as many of these as fit in n characters, whole ones only, in their order: { text, n }
  function some(list, n) { var out = [], at = 2; list.every(function (x) { var s = JSON.stringify(x); if (at + s.length + 1 > n) return false; out.push(s); at += s.length + 1; return true; }); return { text: "[" + out.join(",") + "]", n: out.length }; }
  // the data sets in the order they matter to this question: that of the page that is open, those the person names, then as they stand:
  // [{ s, near }]. Those near the question give up to 60 of their first rows, the others five (what stands in their columns), so no more of
  // a person's figures is sent, or paid for, than the question is about; with one or two data sets both are near
  function ranked(sets, page, text) {
    var t = " " + String(text).toLowerCase() + " ", key = String((page && page.key) || "");
    function weight(s) { var n = String(s.title || "").toLowerCase(), w = key === "page-" + s.id ? 100 : 0; if (n && t.indexOf(n) >= 0) w += 50; n.split(/[^\p{L}\p{N}]+/u).forEach(function (x) { if (x.length > 3 && t.indexOf(x) >= 0) w += 5; }); return w; }
    return sets.map(function (s, i) { return [weight(s), i, s]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return { s: x[2], near: x[0] > 0 || sets.length < 3 }; });
  }
  function brief(text) {
    var page = null, src = null, past = history(talkOf(doc)); if (past.length && past[past.length - 1].role === "user") past.pop();
    return Promise.resolve().then(function () { return K.read(); }).then(function (r) { page = r; return K.sources(); }).then(function (r) {
      src = r || {}; var sets = ranked(src.yours || [], page, text);
      return sets.slice(0, 8).reduce(function (p, s) { return p.then(function (l) { return Promise.resolve(K.source(s.s.id, s.near ? 60 : 5)).then(function (x) { if (x) l.push(x); return l; }, function () { return l; }); }); }, Promise.resolve([])).then(function (rows) { return { sets: sets, rows: rows }; });
    }).then(function (g) {
      var head = ALONE + "\n\nToday is " + new Date().toISOString().slice(0, 10) + ".", end = "\n\n## What the person says now\n" + text, left = [], out = [], room = BRIEF - head.length - end.length - 400;
      function put(name, body) { var b = "\n\n## " + name + "\n" + body; if (!body || b.length > room) return false; out.push(b); room -= b.length; return true; }
      // in the order of their use to the question, each with its share; what no longer fits is left out from the end
      put("The page that is open (read_page)", within(page || {}, 16000));
      var cat = some(g.sets.map(function (x) { var s = x.s; return { id: s.id, title: s.title, rows: s.rows, columns: (s.columns || []).map(function (c) { return { name: c.name, kind: c.kind }; }) }; }), 10000);
      put("The person's data sets (list_sources)", g.sets.length ? cat.text : "None yet."); if (cat.n < g.sets.length) left.push(plural(g.sets.length - cat.n, "more data set", "more data sets"));
      var talk = [], tl = 0; past.slice().reverse().every(function (m) { var l = (m.role === "user" ? "The person: " : "You: ") + m.content; if (tl + l.length > 8000) return false; talk.unshift(l); tl += l.length + 2; return true; });
      if (talk.length) put("What was said before", talk.join("\n\n"));
      g.rows.forEach(function (x, i) {
        var first = (x.first || []).map(function (r) { return r.map(function (v) { return typeof v === "string" && v.length > 120 ? v.slice(0, 120) + "…" : v; }); }), cols = JSON.stringify(x.columns), got = some(first, Math.min(8000, Math.floor(room / (g.rows.length - i)) - cols.length - 200));
        if (!got.n || !put("Rows of “" + one(x.title, 80) + "” (" + x.id + "): " + (got.n >= x.rows ? "all its " + x.rows + " rows" : "the first " + got.n + " of its " + x.rows + " rows, not the whole"), cols + "\n" + got.text)) left.push("the rows of “" + one(x.title, 80) + "”");
      });
      if (g.sets.length > g.rows.length) left.push("the rows of " + plural(g.sets.length - g.rows.length, "other data set", "other data sets"));
      var pgs = some((src.pages || []).map(function (p) { return { key: p.key, title: p.title, measures: p.measures.map(function (m) { return m.name; }), groupings: p.groupings.map(function (m) { return m.name; }) }; }), Math.min(6000, room - 200));
      if (pgs.n) put("The app's own pages of figures", pgs.text);
      var lk = page && page.pages ? { n: 0 } : some(src.links || [], Math.min(4000, room - 200)); if (lk.n) put("The pages a link can lead to", lk.text);
      return head + out.join("") + (left.length ? "\n\nNot given here, for want of room: " + left.join("; ").slice(0, 360) + "." : "") + end;
    });
  }
  function askMadav(text) {
    return brief(text).then(function (prompt) { return madav.model.ask(prompt, { schema: answerShape() }); }).then(function (r) {
      var o = r && r.structured != null ? r.structured : loose(r && r.text), MAKES = ["deck", "dashboard", "tile"];
      if (!o || typeof o !== "object" || Array.isArray(o) || (!many(o.say, 10) && MAKES.indexOf(o.make) < 0)) throw new Error("The model's answer could not be read. Ask again, or say it in other words.");
      var out = { text: many(o.say, 8000) }; if (MAKES.indexOf(o.make) < 0) return out;
      var c = clean(o); if (c.why) { out.why = c.why; return out; }
      return prepare(c).then(function (p) { pendingCards.push({ c: c, p: p }); return out; });
    }, function (e) {
      var w = (e && e.message) || "Something went wrong.";
      throw new Error(e && e.name === "MadavRefused" && /\bnot allowed\b/i.test(w) ? w + "\n\nYou can allow it in Madav, on this app's page in the Store, under Permissions." : w);
    });
  }
  // the app's own mark (the company setting "mark", PORTAL.mark, as the bar draws it); none given: today's sparkle in its tile
  function appMark() { var m = PORTAL.mark; return typeof m === "string" && /^data:image\/(png|svg\+xml);base64,/.test(m) ? m : ""; }

  // ---- the tools an assistant is given, run in the page
  function trim(o, n) { var s = JSON.stringify(o); if (s.length <= n) return o;
    if (o && o.tiles) { o.tiles.forEach(function (t) { if (t.figures) { t.figures.rows = t.figures.rows.slice(0, 12); t.figures.more = (t.figures.more || 0) + 1; } if (t.shows) t.shows = t.shows.slice(0, 300); }); s = JSON.stringify(o); }
    if (s.length > n && o && o.tiles) { o.tiles.forEach(function (t) { if (t.figures) t.figures.rows = t.figures.rows.slice(0, 4); delete t.shows; }); s = JSON.stringify(o); }
    return s.length > n ? { note: "What shows is larger than can be read at once; here is its beginning.", text: s.slice(0, n) } : o; }
  function run(name, inp) {
    inp = inp && typeof inp === "object" ? inp : {};
    if (name === "read_page") return Promise.resolve(K.read()).then(function (r) { return trim(r, 60000); });
    if (name === "list_sources") return Promise.resolve(K.sources()).then(function (r) { return trim(r, 40000); });
    if (name === "read_source") return Promise.resolve(K.source(one(inp.id, 12), Math.max(1, Math.min(200, Math.round(+inp.rows) || 50)))).then(function (r) { return trim(r || { error: "There is no data set with this id." }, 60000); });
    if (name === "propose") {
      var c = clean(inp);
      if (c.why) return Promise.resolve({ error: c.why });
      return prepare(c).then(function (p) {
        pendingCards.push({ c: c, p: p });
        return p.stop ? { error: p.stop } : { shown: true, holds: p.lines, left: c.left.concat(p.left) };
      });
    }
    return Promise.resolve({ error: "No such tool." });
  }
  // what the page will really make of it: the shell looks (a dashboard's figures read, a tile checked by the page's own rules)
  function prepare(c) {
    return Promise.resolve(K.plan(c.d)).then(function (p) { p = p || {}; return { shape: p.shape || shape(c.d), lines: p.lines && p.lines.length ? p.lines : words(c.d).length ? words(c.d) : [tileWords(c.d)], left: p.left || [], stop: p.stop || "" }; },
      function (e) { return { shape: shape(c.d), lines: words(c.d), left: [], stop: (e && e.message) || "This cannot be drawn here." }; });
  }

  // ---- asking: the conversation goes to whoever answers, with the tools; what they propose becomes a card under the answer
  var apiMsgs = {};                                                  // this visit's exchange with the web address, per document
  function history(list) {
    var out = [];
    list.forEach(function (m) { var t = m.who === "me" ? m.text : m.text || (m.card ? "(I proposed: " + (m.card.lines || []).slice(0, 2).join(" ") + ")" : ""); if (!t) return; var r = m.who === "me" ? "user" : "assistant"; if (out.length && out[out.length - 1].role === r) out[out.length - 1].content += "\n\n" + t; else out.push({ role: r, content: t }); });
    out = out.slice(-16);
    while (out.length && out[0].role !== "user") out.shift();                       // a conversation starts with what the person said
    return out;
  }
  function askHost(text) {
    return new Promise(function (ok, no) {
      var id = "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t = setTimeout(function () { delete waits[id]; no(new Error("Madav did not answer in time.")); }, 120000);
      waits[id] = function (m) { clearTimeout(t); delete waits[id]; var out = { text: many(m.text, 6000) }; if (m.description) { var c = clean(m.description); if (!c.why) return prepare(c).then(function (p) { pendingCards.push({ c: c, p: p }); ok(out); }); } ok(out); };
      host.post({ op: "ask", id: id, text: text, history: history(talkOf(doc)) });
    });
  }
  function askClaude(text) {
    var list = history(talkOf(doc)), sys = SYSTEM + "\n\nToday is " + new Date().toISOString().slice(0, 10) + ". The person is on: " + (K.title() || "the home") + ".";
    if (!list.length || list[list.length - 1].role !== "user") list.push({ role: "user", content: text });
    list[0] = { role: "user", content: "Your instructions:\n" + sys + "\n\nThe person says:\n" + list[0].content };
    var tools = TOOLS.map(function (t) { return { name: t.name, description: t.description, inputSchema: t.input_schema, execute: function (inp) { return run(t.name, inp); } }; });
    return sampleNs(list, { tools: tools, onText: function (o) { typing(o && o.text); } }).then(function (r) { return { text: many(r && r.text, 8000) }; }, function (e) {
      if (e && e.code === "not_granted") throw new Error("Claude was not allowed to answer on this page. It can be allowed the next time it asks.");
      if (e && e.code === "rate_limited") throw new Error("Claude has answered a lot just now. Try again in a moment.");
      throw new Error((e && e.message) || "Claude could not answer.");
    });
  }
  function askWeb(text) {
    var msgs = apiMsgs[doc] || (apiMsgs[doc] = history(talkOf(doc)));
    if (!msgs.length || msgs[msgs.length - 1].role !== "user" || typeof msgs[msgs.length - 1].content !== "string" || msgs[msgs.length - 1].content.indexOf(text) < 0) msgs.push({ role: "user", content: text });
    var said = [], round = 0;
    function post() {
      return fetch("/api/assist", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify({ messages: msgs, page: K.title() || "" }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(one(j && j.error, 300) || "Madav could not answer (" + r.status + ")."); return j; }); });
    }
    function step() {
      return post().then(function (j) {
        var content = Array.isArray(j.content) ? j.content : [];
        msgs.push({ role: "assistant", content: content });
        content.forEach(function (b) { if (b && b.type === "text" && b.text) said.push(b.text); });
        if (j.stop_reason === "refusal") { said.push("I can't help with that request."); return; }
        var uses = content.filter(function (b) { return b && b.type === "tool_use"; });
        if (j.stop_reason !== "tool_use" || !uses.length) return;
        if (++round > 8) { said.push("(I stopped after eight steps.)"); return; }
        typing(said.join("\n\n"));
        return Promise.all(uses.map(function (b) { return run(b.name, b.input).then(function (r) { return { type: "tool_result", tool_use_id: b.id, content: JSON.stringify(r), is_error: !!(r && r.error) || undefined }; }, function (e) { return { type: "tool_result", tool_use_id: b.id, content: (e && e.message) || "This failed.", is_error: true }; }); }))
          .then(function (results) { msgs.push({ role: "user", content: results }); return step(); });
      });
    }
    return step().then(function () { while (msgs.length > 60) msgs.shift(); while (msgs.length && (msgs[0].role !== "user" || typeof msgs[0].content !== "string")) msgs.shift(); return { text: many(said.join("\n\n"), 8000) }; },
      function (e) { delete apiMsgs[doc]; throw e; });
  }
  function ask(text) {
    text = many(text, 4000); if (!text || busy || !can()) return Promise.resolve(null);
    open();
    var list = talkOf(doc); list.push({ who: "me", text: text, at: new Date().toISOString() }); keepTalk(doc, list); paintMsg(list[list.length - 1]);
    busy = true; paintBusy(); pendingCards = []; typing("");
    return probe().then(function (w) {
      if (!w && api.madav) throw new Error(api.madav);
      if (!w) throw new Error(api.off ? "The assistant at this address is switched off. The owner switches it on in Cloudflare (docs/assistant-interface.md). A description can still be drawn: New > From a description." : "No assistant answers here. Inside the Claude app Claude answers; at the web address, once the owner switches it on. A description can still be drawn: New > From a description.");
      return w.kind === "host" ? askHost(text) : w.kind === "madav" ? askMadav(text) : w.kind === "claude" ? askClaude(text) : askWeb(text);
    }).then(function (r) {
      untyping(); busy = false; paintBusy();
      var l2 = talkOf(doc), cards = pendingCards; pendingCards = [];
      if (r && r.text) { var m = { who: "ai", text: r.text, at: new Date().toISOString() }; l2.push(m); paintMsg(m); }
      if (r && r.why) paintMsg({ who: "ai", text: r.why, err: 1 });      // what was described cannot be drawn: said under the answer, not kept
      cards.forEach(function (x) { var m2 = { who: "ai", card: cardRec(x.c, x.p), at: new Date().toISOString() }; l2.push(m2); paintCard(x.c, x.p, m2, null); });
      keepTalk(doc, l2); paintSugs(); return r;
    }, function (e) {
      untyping(); busy = false; paintBusy(); pendingCards = [];
      var m = { who: "ai", text: (e && e.message) || "Something went wrong.", err: 1, at: new Date().toISOString() }; paintMsg(m); return null;
    });
  }
  var undos = {};                                                    // this visit's Undo of what was drawn, by the card's time
  function carry(r) {
    if (!r || !r.doc || r.doc === doc) return;
    var l = talkOf(doc); if (l.length) keepTalk(r.doc, talkOf(r.doc).concat(l));
    if (apiMsgs[doc]) { apiMsgs[r.doc] = apiMsgs[doc]; }
  }
  function cardRec(c, p) { var o = { lines: p.lines.slice(0, 16), left: c.left.concat(p.left).slice(0, 8), stop: p.stop || "" }; var s = JSON.stringify(c.d); if (s.length <= 40000) o.d = c.d; return o; }

  // ---- the entry point: a description offered, drawn only when the reader says so. Resolves { made, what, key, title } or
  // { made: false, why } (left as it was, or not drawable here)
  function offer(raw, from) {
    if (!can()) return Promise.resolve({ made: false, why: "Nothing can be drawn in this copy of the portal." });
    var c = raw && raw.d ? raw : clean(raw); if (c.why) return Promise.resolve({ made: false, why: c.why });
    open();
    return prepare(c).then(function (p) {
      return new Promise(function (done) {
        var l = talkOf(doc), m = { who: "ai", card: cardRec(c, p), at: new Date().toISOString(), from: from || "call" }; l.push(m); keepTalk(doc, l);
        paintCard(c, p, m, done);
      });
    });
  }

  // ---- the panel
  function mount(kit) {
    K = kit; if (!can()) return;
    pane = el("aside", { class: "fl-pane as-pane", id: "assist", role: "complementary", "aria-label": "Madav", hidden: "" });
    var fresh = el("button", { type: "button", class: "ib as-ib", id: "as-new", title: "New conversation", "aria-label": "New conversation" }, [ic(IC.fresh)]);
    var shut = el("button", { type: "button", class: "ib as-ib", id: "as-close", title: "Close Madav", "aria-label": "Close Madav" }, [ic(IC.close)]);
    fresh.addEventListener("click", function () { keepTalk(doc, []); delete apiMsgs[doc]; paint(); if (input) input.focus(); });
    shut.addEventListener("click", function () { close(); });
    log = el("div", { class: "as-log", id: "as-log", role: "log", "aria-live": "polite" });
    sugs = el("div", { class: "as-sugs", id: "as-sugs" });
    input = el("textarea", { id: "as-in", rows: "1", maxlength: "4000", placeholder: "Ask, or say what to make", "aria-label": "Ask Madav, or say what to make" });
    micB = el("button", { type: "button", class: "ib as-ib as-mic", id: "as-mic", title: "Speak instead of typing", "aria-label": "Speak instead of typing", "aria-pressed": "false" }, [ic(IC.mic)]);
    sendB = el("button", { type: "submit", class: "ib as-ib as-send", id: "as-send", title: "Send", "aria-label": "Send" }, [ic(IC.send)]);
    var form = el("form", { class: "as-ask", id: "as-form" }, [input, el("span", { class: "as-acts" }, [micB, sendB])]);
    form.addEventListener("submit", function (e) { e.preventDefault(); var t = input.value; if (!t.trim()) return; input.value = ""; grow(); ask(t); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true })); } if (e.key === "Escape") { e.preventDefault(); close(); } });
    input.addEventListener("input", grow);
    micB.addEventListener("click", listen);
    var mk = appMark(), head = el("header", { class: "fl-ph as-head" }, [mk ? el("img", { class: "as-logo", src: mk, alt: "" }) : el("span", { class: "as-mark", "aria-hidden": "true" }, [ic(IC.mark)]), el("b", { class: "fl-pn as-ht", text: "Madav" }), fresh, shut]);
    var foot = el("p", { class: "as-foot", id: "as-foot" }, [el("span", { text: READS, "data-says": READS })]);
    pane.appendChild(head); pane.appendChild(log); pane.appendChild(sugs); pane.appendChild(form); pane.appendChild(foot);
    pane.addEventListener("keydown", function (e) { if (e.key === "Escape" && e.target !== input) { e.preventDefault(); close(); } });
    document.body.appendChild(pane);
    // its width (step AS1): the app's one divider at its left edge, as the slides' pane has it: 380 to half the window, kept on this device
    if (PORTAL.sidePane) { dv = PORTAL.sidePane({ pane: pane, name: "assist-panel", prop: "--as-pw", min: 380 }); if (dv.el) { dv.el.classList.add("as-dv"); dv.el.id = "as-dv"; } }
    micPaint();
    try { if (sessionStorage.getItem("portal.assist-open") === "1") open(true); } catch (e) {}
  }
  function grow() { if (!input) return; input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 160) + "px"; }
  function open(quiet) {
    if (!can() || !pane) return;
    var was = isOpen; isOpen = true; pane.hidden = false; if (dv) dv.shown(true); document.documentElement.setAttribute("data-assist", "");
    try { sessionStorage.setItem("portal.assist-open", "1"); } catch (e) {}
    if (K.opened) K.opened(true);
    if (!was) { paint(); probe(); if (!quiet && !coarse()) setTimeout(function () { try { input.focus(); } catch (e) {} }, 60); }
  }
  function close() {
    if (!pane) return; isOpen = false; pane.hidden = true; if (dv) dv.shown(false); document.documentElement.removeAttribute("data-assist");
    try { sessionStorage.removeItem("portal.assist-open"); } catch (e) {}
    stopListening(); if (K && K.opened) K.opened(false);
  }
  function toggle() { if (isOpen) close(); else open(); }
  function route() {                                                 // the page changed: its own conversation and suggestions
    if (!K) return; var d = K.doc() || "home";
    if (!can()) { if (isOpen) close(); return; }
    if (d !== doc) { doc = d; if (isOpen) paint(); } else if (isOpen) paintSugs();
  }
  function paint() {
    if (!log) return; log.textContent = "";
    var list = talkOf(doc);
    if (!list.length) hello(); else list.forEach(function (m) { if (m.card) paintCard(m.card.d ? { d: m.card.d, left: [] } : null, { lines: m.card.lines || [], left: m.card.left || [], stop: m.card.stop || "", shape: m.card.d ? shape(m.card.d) : null }, m, null, true); else paintMsg(m); });
    paintSugs(); paintWho(); scroll();
  }
  function hello() {
    if (!log) return; var old = log.querySelector(".as-hello"); if (old) old.remove();
    // the empty conversation (step AS1): only the big M mark, breathing slowly; no words (the owner: "remove all of that")
    var mk = appMark(), h = el("div", { class: "as-hello", "aria-hidden": "true" }, [mk ? el("span", { class: "as-big" }, [el("img", { src: mk, alt: "" })]) : el("span", { class: "as-orb" }, [ic(IC.mark)])]);
    log.appendChild(h);
  }
  function scroll() { if (log) requestAnimationFrame(function () { log.scrollTop = log.scrollHeight; }); }
  function paintMsg(m) {
    if (!log) return; var hi = log.querySelector(".as-hello"); if (hi) hi.remove();
    var b = el("div", { class: "as-msg " + (m.who === "me" ? "me" : "ai") + (m.err ? " err" : ""), translate: m.err ? null : "no" });
    String(m.text || "").split(/\n{2,}/).forEach(function (para) { if (para.trim()) b.appendChild(el("p", { text: para.trim() })); });
    log.appendChild(b); scroll();
  }
  var typingEl = null;
  function typing(text) {
    if (!log) return; if (!typingEl) { typingEl = el("div", { class: "as-msg ai as-typing", translate: "no", "aria-label": "Madav is answering" }); log.appendChild(typingEl); }
    typingEl.textContent = ""; if (text) typingEl.appendChild(el("p", { text: String(text).slice(-1600) })); else typingEl.appendChild(el("span", { class: "as-dots", "aria-hidden": "true" }, [el("i"), el("i"), el("i")]));
    var hi = log.querySelector(".as-hello"); if (hi) hi.remove(); scroll();
  }
  function untyping() { if (typingEl) { typingEl.remove(); typingEl = null; } }
  function paintBusy() { if (sendB) sendB.disabled = busy; if (pane) pane.toggleAttribute("data-busy", busy); }
  // a card: the live drawing of what will be made, what it holds and leaves out, and Draw; once drawn, Open and Undo
  var thN = 0;                                                       // the cards' dropdowns of themes, each its own id
  function paintCard(c, p, rec, done, old) {
    if (!log) return; var hi = log.querySelector(".as-hello"); if (hi) hi.remove();
    var d = c && c.d, kind = d ? (d.make === "deck" ? "deck" : d.make === "dashboard" ? "dash" : "tile") : "tile";
    var box = el("div", { class: "as-card", "data-make": d ? d.make || "tile" : "" });
    if (p.shape && K.prev) { try { var pv = K.prev(p.shape); if (pv) box.appendChild(el("div", { class: "as-prev" }, [pv])); } catch (e) {} }
    var lines = (p.lines || []).slice(0, 14), head = lines[0] || "";
    box.appendChild(el("div", { class: "as-ct" }, [el("span", { class: "as-cic", "aria-hidden": "true" }, [ic(IC[kind])]), el("b", { text: head })]));
    if (lines.length > 1) box.appendChild(el("ul", { class: "as-lines" }, lines.slice(1).map(function (t) { return el("li", { text: t }); })));
    var left = (c ? c.left : []).concat(p.left || []); if (left.length) box.appendChild(el("div", { class: "as-left" }, [el("small", { text: "Left out\u2060" })].concat(left.slice(0, 8).map(function (t) { return el("p", { text: t }); }))));
    var acts = el("div", { class: "as-cacts" }), state = rec && rec.state;
    // the theme its slides wear, chosen on the card (plan step S15; the owner's observation 16b), the default chosen: a presentation not
    // drawn yet only
    var thr = d && d.make === "deck" && !p.stop && !state && !old && K.themes ? K.themes("as-themes-" + (++thN)) : null; if (thr) box.appendChild(el("div", { class: "as-th" }, [thr.el]));
    function settle(r) { if (done) { var f = done; done = null; f(r); } }
    function drawn(r) {
      acts.textContent = ""; box.classList.add("drawn");
      acts.appendChild(el("span", { class: "as-ok" }, [ic(["M5 12.5l4.5 4.5L19 7.5"]), el("span", { text: "Drawn" })]));
      if (r && r.key && ("#" + r.key) !== location.hash) { var go = el("a", { class: "tb as-go", href: "#" + r.key }, [el("span", { text: "Open" }), ic(IC.open)]); acts.appendChild(go); }
      if (r && r.undo) { var u = el("button", { type: "button", class: "tb as-undo" }, [ic(IC.undo), el("span", { text: "Undo" })]); u.addEventListener("click", function () { var f = r.undo; r.undo = null; if (rec) delete undos[rec.at]; mark("undone"); try { if (f) f(); } catch (e) {} acts.textContent = ""; acts.appendChild(el("span", { class: "as-ok off" }, [el("span", { text: "Taken back" })])); box.classList.remove("drawn"); }); acts.appendChild(u); }
    }
    function mark(s) { if (!rec) return; rec.state = s; Object.keys(store().docs).forEach(function (k) { var l = talkOf(k), hit = false; l.forEach(function (m) { if (m.at === rec.at && m.card) { m.state = s; hit = true; } }); if (hit) keepTalk(k, l); }); }
    if (state === "drawn" && rec && undos[rec.at]) drawn(undos[rec.at]);
    else if (state === "drawn" || state === "undone") { acts.appendChild(el("span", { class: "as-ok" + (state === "undone" ? " off" : "") }, [el("span", { text: state === "drawn" ? "Drawn" : "Taken back" })])); }
    else if (p.stop) { acts.appendChild(el("p", { class: "as-stop", text: p.stop })); settle({ made: false, why: p.stop }); }
    else if (!d) { acts.appendChild(el("p", { class: "as-stop", text: "This description was too large to keep: ask for it again to draw it." })); }
    else {
      var go = el("button", { type: "button", class: "tb pz-go as-draw" }, [ic(IC.draw), el("span", { text: "Draw" })]);
      var no = el("button", { type: "button", class: "tb as-skip" }, [el("span", { text: "Not now" })]);
      go.addEventListener("click", function () {
        go.disabled = true; no.disabled = true; go.lastChild.textContent = "Drawing…";
        Promise.resolve().then(function () { return K.make(d, { theme: thr ? thr.value() : "" }); }).then(function (r) { if (thr && thr.el.parentNode) thr.el.parentNode.remove(); if (rec) undos[rec.at] = r; mark("drawn"); carry(r); drawn(r); settle({ made: true, what: d.make || "tile", key: r && r.key || "", title: r && r.title || "" }); },
          function (e) { go.disabled = false; no.disabled = false; go.lastChild.textContent = "Draw"; var w = (e && e.message) || "This could not be drawn."; var x = box.querySelector(".as-stop"); if (x) x.remove(); box.appendChild(el("p", { class: "as-stop", text: w })); settle({ made: false, why: w }); });
      });
      no.addEventListener("click", function () { if (thr && thr.el.parentNode) thr.el.parentNode.remove(); mark("skipped"); acts.textContent = ""; acts.appendChild(el("span", { class: "as-ok off" }, [el("span", { text: "Not drawn" })])); settle({ made: false, why: "The reader did not draw it." }); });
      if (state === "skipped") acts.appendChild(el("span", { class: "as-ok off" }, [el("span", { text: "Not drawn" })]));
      else { acts.appendChild(go); acts.appendChild(no); }
    }
    box.appendChild(acts); log.appendChild(box); scroll();
    // the keyboard lands on Draw; a touch screen keeps no ring on it
    if (!old && done && !coarse()) setTimeout(function () { try { box.querySelector(".as-draw").focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  // suggestions that fit the page (fixed rules over what it holds; the owner chose "suggestions that fit the page")
  function suggest() {
    var r = {}; try { r = K.glance() || {}; } catch (e) {}
    if (r.kind === "home") return ["Make a presentation of my latest figures", "Make a dashboard of my figures", "What do my documents hold?"];
    if (r.kind === "slide") return ["Add three points that sum up this slide", "Make a presentation of five slides on this subject", "What does this slide say?"];
    if (r.kind === "dashboard" || r.kind === "sent dashboard") {
      var m = r.m || "", g = r.g || "";
      return [m && g ? "Add " + m + " by " + g + " as columns" : "Add a chart of the main figure", "What stands out on this page?", "Make a presentation of this page"];
    }
    return ["Sum up this page in three points", "Make a presentation of this page", "What does this page say?"];
  }
  function paintSugs() {
    if (!sugs) return; sugs.textContent = "";
    suggest().forEach(function (t) { var b = el("button", { type: "button", class: "as-sug", text: t }); b.addEventListener("click", function () { if (busy) return; ask((b.textContent || t).trim()); }); sugs.appendChild(b); });
  }
  // the microphone: the Claude app's dictation, else the browser's own speech recognition, else none (the owner chose "a microphone")
  var dict = null, noDict = false, rec = null, listening = false, said0 = "";
  function micPaint() {
    if (!micB) return;
    var SR = G.SpeechRecognition || G.webkitSpeechRecognition;
    micB.hidden = noDict || (!HOSTED && !SR);
    if (HOSTED && !dict && !noDict) G.claude.use("dictation").then(function (d) { dict = d; micB.hidden = !d && !SR; if (d) { d.onPartial(function (o) { if (listening) input.value = said0 + (o && o.text || ""); grow(); }); d.onFinal(function (o) { said0 += (o && o.text ? o.text + " " : ""); input.value = said0; grow(); }); d.onState(function (o) { if (o && o.state === "idle") { listening = false; micState(); } }); } }, function () { micB.hidden = !SR; });
  }
  function micState() { if (!micB) return; micB.classList.toggle("on", listening); micB.setAttribute("aria-pressed", String(listening)); micB.title = listening ? "Stop listening" : "Speak instead of typing"; }
  function listen() {
    if (listening) { stopListening(); return; }
    said0 = input.value ? input.value.replace(/\s*$/, " ") : "";
    if (dict) { listening = true; micState(); dict.start().catch(function (e) { listening = false; micState(); if (e && e.code === "not_granted") { noDict = true; dict = null; micB.hidden = true; } }); return; }
    var SR = G.SpeechRecognition || G.webkitSpeechRecognition; if (!SR) return;
    try { rec = new SR(); } catch (e) { return; }
    rec.interimResults = true; rec.continuous = false; rec.lang = document.documentElement.lang || "en";
    rec.onresult = function (e) { var fin = "", part = ""; for (var i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript; else part += e.results[i][0].transcript; } if (fin) said0 += fin + " "; input.value = said0 + part; grow(); };
    rec.onend = function () { listening = false; micState(); rec = null; };
    rec.onerror = function () { listening = false; micState(); };
    listening = true; micState(); try { rec.start(); } catch (e) { listening = false; micState(); }
  }
  function stopListening() { if (!listening) return; listening = false; micState(); try { if (dict) dict.stop(); } catch (e) {} try { if (rec) rec.stop(); } catch (e) {} }

  // ---- the page that holds the app: messages from the origins listed, answered to that origin alone
  var waits = {};
  function hostOk(o) { return HOSTS.indexOf(o) >= 0; }
  G.addEventListener("message", function (e) {
    if (!hostOk(e.origin) || !e.data || typeof e.data !== "object" || e.data.type !== "portal.assist") return;
    var m = e.data, src = e.source, org = e.origin, id = one(m.id, 40);
    function reply(o) { try { o.type = "portal.assist"; if (id) o.id = id; src.postMessage(o, org); } catch (x) {} }
    if (!can()) { reply({ op: m.op, ok: false, why: "Nothing can be drawn or read in this copy of the portal." }); return; }
    if (m.op === "hello") { host = { origin: org, name: one(m.name, 40) || "Madav.ai", answers: !!m.answers, post: function (o) { o.type = "portal.assist"; try { src.postMessage(o, org); } catch (x) {} } }; if (host.answers) { probed = null; who = null; } reply({ op: "hello", ok: true, v: 1, ops: ["read", "sources", "source", "draw", "open"] }); if (isOpen) probe(); return; }
    if (m.op === "read") { Promise.resolve(K.read()).then(function (r) { reply({ op: "read", ok: true, result: r }); }); return; }
    if (m.op === "sources") { Promise.resolve(K.sources()).then(function (r) { reply({ op: "sources", ok: true, result: r }); }); return; }
    if (m.op === "source") { Promise.resolve(K.source(one(m.source, 12), Math.max(1, Math.min(200, Math.round(+m.rows) || 50)))).then(function (r) { reply({ op: "source", ok: !!r, result: r || null }); }); return; }
    if (m.op === "draw") { offer(m.description, "host").then(function (r) { reply({ op: "draw", ok: !!r.made, result: r }); }); return; }
    if (m.op === "open") { open(); reply({ op: "open", ok: true }); return; }
    if (m.op === "answer" && waits[id]) { waits[id](m); return; }
  });
  function hello0() { if (!HOSTS.length || G.parent === G) return; HOSTS.forEach(function (o) { try { G.parent.postMessage({ type: "portal.assist", op: "ready", v: 1 }, o); } catch (e) {} }); }

  // ---- From a description (the third way in): paste or drop a description, see what it makes, draw it. Since round step R4 it stands
  // inside the Templates screen ("Bring a template" > "Paste a description"; the owner's observation 39.5: "move this option inside the
  // Template screen"): `o.host` is where it is drawn (no window of its own), `o.theme()` the theme chosen there for a presentation's
  // slides, `o.done()` closes what holds it. Without a host it is a window of its own, as before. Draw is never left greyed without a
  // word: pressed before the description is read it reads it first; what cannot be drawn is said beside it; a drawing the browser does
  // not finish is said after a while, and Draw comes back (the owner's "nothing happens", reproduced: a description pasted with curly
  // quotes or code fences was refused with Draw greyed and the reason under the preview; the folder chosen was lost on the way, `into`)
  function fromWindow(into, o) {
    if (!can()) return; o = o || {};
    var host = o.host || null, area = el("textarea", { id: "as-desc", rows: "9", spellcheck: "false", placeholder: "{ \"make\": \"deck\", \"title\": \"…\", \"slides\": [ … ] }", "aria-label": "The description to draw" });
    var said = el("div", { class: "as-wsaid", id: "as-wsaid", role: "status" }), prev = el("div", { class: "as-wprev", id: "as-wprev" }), why = el("p", { class: "as-dwhy", id: "as-dwhy", role: "alert" });
    // its file through the one engine (step OL-4): Upload, Folder and Drive in the window's own row, the one rail, each acting at once (observation 393)
    var pick = PORTAL.bringin ? PORTAL.bringin.rail({ from: "assist", makes: ["desc"], ids: { up: "as-dpick" }, id: "as-dway", said: said1, done: take }) : null;
    var go = el("button", { type: "button", class: "tb pz-go", id: "as-ddraw", disabled: "" }, [ic(IC.draw), el("span", { text: "Draw" })]);
    var no = host ? null : el("button", { type: "button", class: "tb", id: "as-dclose" }, [el("span", { text: "Cancel" })]);
    var intro = el("p", { class: "as-wintro", text: "A description says what to make: a presentation, a dashboard, or a tile on the page that shows. It is how an assistant hands the portal its work. Paste one, or drop its file here." }),
      grid = el("div", { class: "as-wgrid" }, [el("div", { class: "as-wleft" }, [area, el("div", { class: "as-wrow" }, [pick, el("a", { class: "as-wdoc", href: "#", id: "as-dsample", text: "Show an example" })])]), el("div", { class: "as-wright" }, [prev, said])]);
    var w = host ? null : PORTAL.win.open({ id: "as-win", cls: "as-wcard", title: "From a description", line: intro, lead: el("span", { class: "as-mark", "aria-hidden": "true" }, [ic(IC.mark)]), body: grid, said: why, foot: [no, go], full: { key: "describe", id: "as-full" } });
    var box = w ? w.el : host.appendChild(el("div", { class: "as-wcard as-inside", id: "as-win" }, [intro, grid, el("div", { class: "as-dfoot" }, [why, go])]));
    var cur = null, seq = 0, thr = null, busy = null;
    function shutW() { if (w) w.close(); else if (o.done) o.done(); else box.remove(); }
    if (no) no.addEventListener("click", shutW);
    function tell(t) { why.textContent = t || ""; }
    function look() {
      var t = area.value.trim(), n = ++seq; prev.textContent = ""; said.textContent = ""; cur = null; tell("");
      go.disabled = !t; if (!t) return Promise.resolve(null);
      var c = clean(t); if (c.why) { said.appendChild(el("p", { class: "as-stop", text: c.why })); return Promise.resolve({ why: c.why }); }
      return prepare(c).then(function (p) {
        if (n !== seq) return null; cur = { c: c, p: p };
        if (p.shape && K.prev) { try { prev.appendChild(K.prev(p.shape)); } catch (e) {} }
        if (c.d.make === "deck" && !p.stop && !o.theme && K.themes) { thr = thr || K.themes("as-wthemes", host ? null : shutW); if (thr) said.appendChild(thr.el); }      // the theme its slides wear (plan step S15); inside the Templates screen, its dropdown
        said.appendChild(el("b", { text: p.lines[0] || "" }));
        if (p.lines.length > 1) said.appendChild(el("ul", { class: "as-lines" }, p.lines.slice(1, 14).map(function (x) { return el("li", { text: x }); })));
        var left = c.left.concat(p.left); if (left.length) said.appendChild(el("div", { class: "as-left" }, [el("small", { text: "Left out\u2060" })].concat(left.slice(0, 8).map(function (x) { return el("p", { text: x }); }))));
        if (p.stop) { said.appendChild(el("p", { class: "as-stop", text: p.stop })); return { why: p.stop }; }
        return cur;
      }, function () { return n === seq ? { why: "This description could not be read." } : null; });
    }
    var tm = 0, pending = null;
    function soon() {                                               // the text read a moment after the last key; Draw stays pressable meanwhile
      clearTimeout(tm); go.disabled = !area.value.trim(); tell(""); cur = null;
      var mine = pending = new Promise(function (ok) { tm = setTimeout(function () { look().then(function (r) { if (pending === mine) pending = null; ok(r); }); }, 250); });
    }
    area.addEventListener("input", soon);
    function take(f) { if (!f) return; if (f.size > 8 * 1024 * 1024) { said.textContent = ""; said.appendChild(el("p", { class: "as-stop", text: "This file is larger than a description can be (8 MB)." })); return; } f.text().then(function (t) { area.value = t; clearTimeout(tm); pending = null; look(); }); }
    // a file dropped on the box lands through the engine's one drop zone, asking Upload (observation 396)
    function said1(t) { said.textContent = ""; said.appendChild(el("p", { class: "as-stop", text: t })); }
    if (PORTAL.bringin) PORTAL.bringin.zone(box, { said: said1, take: take });
    box.querySelector("#as-dsample").addEventListener("click", function (e) { e.preventDefault(); area.value = JSON.stringify(SAMPLE, null, 2); clearTimeout(tm); pending = null; look(); });
    function draw() {
      var c = cur.c, p = cur.p, theme = c.d.make === "deck" ? (o.theme ? o.theme() : thr ? thr.value() : "") : "", done = false;
      go.disabled = true; go.lastChild.textContent = "Drawing…"; tell("");
      if (K.into) K.into(into || null);
      var guard = setTimeout(function () { if (done) return; go.lastChild.textContent = "Draw"; tell("This browser has not finished drawing it: it may not let the page keep data here (a private window, or storage switched off or full). Nothing more happens until it answers."); }, 20000);
      busy = Promise.resolve().then(function () { return K.make(c.d, { theme: theme }); }).then(function (r) {
        done = true; clearTimeout(guard); busy = null;
        shutW(); if (K.trail) K.trail("Drawn from a description: " + (c.d.title || tileWords(c.d)));
        if (r && r.undo) K.say((c.d.make === "deck" ? "The presentation is drawn." : c.d.make === "dashboard" ? "The dashboard is drawn." : "The tile is drawn.") + " Undo is in Madav's panel.");
        var at = new Date().toISOString(), where = r && r.doc ? r.doc : K.doc() || doc, l = talkOf(where), m = { who: "ai", card: cardRec(c, p), state: "drawn", at: at, from: "window" }; l.push(m); keepTalk(where, l); if (r) undos[at] = r;
        if (isOpen) paint();
      }, function (e) { done = true; clearTimeout(guard); busy = null; go.disabled = false; go.lastChild.textContent = "Draw"; tell((e && e.message) || "This could not be drawn."); });
    }
    go.addEventListener("click", function () {
      if (busy || !area.value.trim()) return;
      if (cur && !pending) { draw(); return; }
      go.disabled = true; clearTimeout(tm); pending = null;          // pressed before the description was read: read it now, then draw
      look().then(function (r) { go.disabled = !area.value.trim(); if (r && r.c) draw(); else if (r && r.why) { tell(r.why); try { area.focus(); } catch (e) {} } });
    });
    setTimeout(function () { try { area.focus(); } catch (e) {} }, 60);
  }
  var SAMPLE = { kind: "portal.draw", v: 1, make: "deck", title: "Quarter in review", look: { move: "fade" }, slides: [
    { title: "Quarter in review", lead: "What we did and what comes next", say: "Open with the three points of the quarter." },
    { title: "Three things to know", parts: [{ kind: "list", w: 12, text: "Delivery on time\nCosts within plan\nTwo new teams" }] },
    { title: "Next steps", parts: [{ kind: "steps", w: 8, text: "Agree the plan\nStaff the teams\nReview in a month" }, { kind: "quote", w: 4, text: "Small steps, every week." }] }] };

  // ---- the call inside the page: an assistant running in the page (or a test) hands its description here
  PORTAL.assist = {
    clean: clean, words: words, tileWords: tileWords, shape: shape, keyed: keyed, csv: csv, isNum: isNum,
    draw: function (desc) { return offer(desc, "call"); },
    read: function () { return can() ? Promise.resolve(K.read()) : Promise.resolve(null); },
    sources: function () { return can() ? Promise.resolve(K.sources()) : Promise.resolve(null); },
    source: function (id, n) { return can() ? Promise.resolve(K.source(one(id, 12), Math.max(1, Math.min(200, Math.round(+n) || 50)))) : Promise.resolve(null); },
    ask: function (t) { return ask(t); }, open: open, close: close, toggle: toggle, route: route, mount: mount, fromWindow: fromWindow, isOpen: function () { return isOpen; },
    can: can, who: function () { return who; }, probe: probe, brief: brief, answerShape: answerShape, hosts: HOSTS.slice(), tools: TOOLS, system: SYSTEM, run: run, offer: offer,
    hello: hello0
  };
})();
