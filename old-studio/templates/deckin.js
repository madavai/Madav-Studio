// A deck brought in (piece 7 of the studio, "Writing a slide, and decks in"; docs/history/studio-plan.md). A presentation file is read by the
// one reading of such a file (templates/deckread.js, step OP1: `whole` of what `read` gives is that reading), a Markdown or an HTML file
// here, into plain slides: a title, a subtitle, and blocks (a text of lines, a list, a table, a picture), with the speaker's notes. Then
// one of these, as the owner chose ("Open it as it is", step OP1, asks the whole reading alone):
//   - "Make it beautiful": the same slides in the design theme, laid out again by FIXED RULES where a slide is crowded
//     (`beautify`): a long list is split over several slides, a short list becomes tiles or steps, a long table is split,
//     a table of figures becomes a chart (the table kept as a choice). Every change is listed and each can be undone.
//   - "Turn its figures into a dashboard": its tables of figures (`figures`), each a dashboard of its own.
// No model: the same file always gives the same slides and the same changes. Nothing is sent anywhere. The page alone reads
// such a file (nothing is built from it), so there is no Python twin. Not part of a downloaded file.
(function () {
  "use strict";
  var G = window, PORTAL = G.PORTAL = G.PORTAL || {};
  function said(words) { var e = new Error(words); e.words = words; return e; }
  var NOT = "This file could not be read as a presentation. Choose a PowerPoint (.pptx), a Markdown (.md) or an HTML file.";
  var MAXS = 60, MAXP = 24;                                           // slides and pictures taken from one file; what is beyond is said
  function clip(t, n) { t = String(t || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[ \t ]+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trim() + "…" : t; }
  function words(t) { return String(t || "").split(/\s+/).filter(Boolean).length; }

  // ---- Markdown: a heading of the first or second level starts a slide; lists, tables, quotes and paragraphs are its blocks
  function inline(t) {
    return clip(String(t).replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/(\*|_)([^*_]+?)\1/g, "$2").replace(/`([^`]+)`/g, "$1").replace(/<[^>]+>/g, ""), 400);
  }
  function markdown(text, name) {
    var deck = { name: name, slides: [], pics: 0, left: [], hidden: 0 }, s = null, para = [], list = null, table = null, quote = [];
    function slide(title) { if (deck.slides.length >= MAXS) { if (deck.left.indexOf("slides") < 0) deck.left.push("slides"); s = { title: "", lead: "", blocks: [], notes: "", off: 1 }; return; } s = { title: title, lead: "", blocks: [], notes: "" }; deck.slides.push(s); }
    function cur() { if (!s) slide(""); return s; }
    function flush() {
      if (para.length) { var t = inline(para.join(" ")); if (t) cur().blocks.push({ t: "text", lines: [{ s: t, lvl: 0, bu: 0 }] }); para = []; }
      if (list) { cur().blocks.push({ t: "text", lines: list }); list = null; }
      if (table) { if (table.length) cur().blocks.push({ t: "table", rows: table }); table = null; }
      if (quote.length) { cur().blocks.push({ t: "quote", s: inline(quote.join(" ")) }); quote = []; }
    }
    String(text).replace(/\r\n?/g, "\n").replace(/^﻿/, "").replace(/^---\n[\s\S]*?\n---\n/, "").split("\n").forEach(function (raw) {
      var l = raw.replace(/\t/g, "    "), m;
      if ((m = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l))) {
        flush(); var lv = m[1].length, t = inline(m[2]);
        if (lv <= 2) { if (s && !s.title && !s.blocks.length) s.title = t; else slide(t); }
        else if (!cur().title) s.title = t; else s.blocks.push({ t: "head", s: t });
        return;
      }
      if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(l)) { flush(); if (s && (s.title || s.blocks.length)) slide(""); return; }
      if ((m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(l))) { if (para.length || table || quote.length) { var keep = list; list = null; flush(); list = keep; } list = list || []; list.push({ s: inline(m[3]), lvl: Math.min(4, Math.floor(m[1].length / 2)), bu: /\d/.test(m[2]) ? 2 : 1 }); return; }
      if (/^\s*\|.*\|\s*$/.test(l)) {
        if (!table) { flush(); table = []; }
        if (/^\s*\|[\s:|-]+\|\s*$/.test(l) && /-/.test(l)) return;
        table.push(l.trim().replace(/^\||\|$/g, "").split("|").map(function (c) { return inline(c); })); return;
      }
      if ((m = /^\s*>\s?(.*)$/.exec(l))) { if (!quote.length) flush(); quote.push(m[1]); return; }
      if ((m = /!\[([^\]]*)\]\((data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+)\)/.exec(l))) { flush(); if (m[2].length <= 700000) cur().blocks.push({ t: "pic", img: m[2] }); return; }
      if (!l.trim()) { flush(); return; }
      if (list && /^\s{2,}\S/.test(l)) { list[list.length - 1].s = clip(list[list.length - 1].s + " " + inline(l), 400); return; }
      if (list || table) flush();
      para.push(l.trim());
    });
    flush();
    deck.slides = deck.slides.filter(function (x) { return !x.off && (x.title || x.blocks.length); });
    if (!deck.slides.length) throw said("This file holds no text to make slides of.");
    return Promise.resolve(deck);
  }

  // ---- HTML: read as a document (its scripts are never run); a heading of the first or second level starts a slide
  function html(text, name) {
    var doc = new DOMParser().parseFromString(String(text), "text/html"), deck = { name: clip((doc.title || "").trim(), 80) || name, slides: [], pics: 0, left: [], hidden: 0 }, s = null;
    function slide(title) { if (deck.slides.length >= MAXS) { if (deck.left.indexOf("slides") < 0) deck.left.push("slides"); s = { title: "", lead: "", blocks: [], notes: "", off: 1 }; return; } s = { title: title, lead: "", blocks: [], notes: "" }; deck.slides.push(s); }
    function cur() { if (!s) slide(""); return s; }
    function txt(n) { return clip(n.textContent, 400); }
    function items(n, lvl, out) {
      Array.prototype.forEach.call(n.children, function (li) {
        if (li.tagName !== "LI") return;
        var own = Array.prototype.filter.call(li.childNodes, function (c) { return !(c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)); }).map(function (c) { return c.textContent; }).join(" ");
        if (clip(own, 400)) out.push({ s: clip(own, 400), lvl: Math.min(4, lvl), bu: n.tagName === "OL" ? 2 : 1 });
        Array.prototype.forEach.call(li.children, function (c) { if (/^(UL|OL)$/.test(c.tagName)) items(c, lvl + 1, out); });
      });
      return out;
    }
    function walk(n) {
      Array.prototype.forEach.call(n.children, function (c) {
        var t = c.tagName;
        if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|NAV|FOOTER|HEADER|IFRAME|OBJECT|SVG|FORM|BUTTON|SELECT|INPUT)$/.test(t)) return;
        if (t === "H1" || t === "H2") { var tt = txt(c); if (s && !s.title && !s.blocks.length) s.title = tt; else slide(tt); return; }
        if (/^H[3-6]$/.test(t)) { if (!cur().title) s.title = txt(c); else s.blocks.push({ t: "head", s: txt(c) }); return; }
        if (t === "HR") { if (s && (s.title || s.blocks.length)) slide(""); return; }
        if (t === "UL" || t === "OL") { var ls = items(c, 0, []); if (ls.length) cur().blocks.push({ t: "text", lines: ls }); return; }
        if (t === "TABLE") {
          var rows = Array.prototype.map.call(c.querySelectorAll("tr"), function (tr) { return Array.prototype.map.call(tr.children, function (td) { return clip(td.textContent, 120); }); }).filter(function (r) { return r.some(function (x) { return x; }); });
          if (rows.length) cur().blocks.push({ t: "table", rows: rows }); return;
        }
        if (t === "BLOCKQUOTE") { var q = txt(c); if (q) cur().blocks.push({ t: "quote", s: q }); return; }
        if (t === "IMG") { var src = c.getAttribute("src") || ""; if (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(src) && src.length <= 700000) cur().blocks.push({ t: "pic", img: src }); return; }
        if (t === "P" || t === "PRE") { var im = c.querySelector("img"); if (im && !txt(c)) { walk(c); return; } var p = txt(c); if (p) cur().blocks.push({ t: "text", lines: [{ s: p, lvl: 0, bu: 0 }] }); return; }
        if (c.children.length) walk(c); else { var w = txt(c); if (w) cur().blocks.push({ t: "text", lines: [{ s: w, lvl: 0, bu: 0 }] }); }
      });
    }
    if (doc.body) walk(doc.body);
    deck.slides = deck.slides.filter(function (x) { return !x.off && (x.title || x.blocks.length); });
    if (!deck.slides.length) throw said("This file holds no text to make slides of.");
    return Promise.resolve(deck);
  }

  // the names a presentation file goes by (one format: a presentation, a template, a show, each with or without macros, which are never read), and those of the format before it
  var DECKS = /\.(pptx|potx|ppsx|pptm|potm|ppsm)$/i, OLD = /\.(ppt|pot|pps)$/i;
  // ---- which reader: by what the file is, never by its name alone
  function kindOf(name, bytes) {
    if (bytes.length > 3 && bytes[0] === 0x50 && bytes[1] === 0x4b) return "pptx";
    var head = new TextDecoder("utf-8").decode(bytes.subarray(0, 4096)).replace(/^﻿/, "").trim().toLowerCase();
    if (/\.(html?|xhtml)$/i.test(name) || /^<(!doctype html|html|head|body|h1|h2|section|article|div|p)\b/.test(head)) return "html";
    if (/\.(md|markdown|mdown|txt)$/i.test(name) || /^#\s|\n#{1,2}\s/.test(head)) return "md";
    return "";
  }
  // whether a file is a deck to bring in (the home sends a dropped file here, or to "Bring your figures")
  function isDeck(name, bytes) {
    if (DECKS.test(name) || OLD.test(name)) return true;               // one that cannot be read is said as a presentation too, never as a file with no table (step OP1)
    var k = kindOf(name, bytes || new Uint8Array(0));
    if (k === "pptx") return false;
    if (k === "md") return true;
    if (k === "html") { try { var d = new DOMParser().parseFromString(new TextDecoder("utf-8").decode(bytes), "text/html"); return !!d.querySelector("h1,h2,h3"); } catch (e) { return false; } }
    return false;
  }
  // `o.step(n, of)` is told each slide of a presentation file as it is read
  function read(file, o) {
    var name = String(file && file.name || "Presentation").replace(/\.[a-z0-9]+$/i, "").slice(0, 80) || "Presentation";
    return (file.arrayBuffer ? file.arrayBuffer() : Promise.resolve(file)).then(function (buf) {
      var b = new Uint8Array(buf), k = kindOf(file.name || "", b);
      if (OLD.test(file.name || "")) throw said("The old PowerPoint format (.ppt) cannot be read. Save it as .pptx and choose that file.");
      if (DECKS.test(file.name || "") && b[0] === 0xD0 && b[1] === 0xCF && b[2] === 0x11 && b[3] === 0xE0) throw said("This file is locked with a password, so it cannot be opened here. Save it without the password and choose that file.");      // a locked file is another container by its first bytes
      if (k === "pptx" || DECKS.test(file.name || "")) { if (!PORTAL.deckRead) throw said("This browser cannot open a PowerPoint file here."); return PORTAL.deckRead.read(b, name, o).then(function (rd) { rd.bytes = b; rd.file = file.name || name; var d = PORTAL.deckRead.plain(rd); Object.defineProperty(d, "whole", { value: rd }); return d; }); }      // never a part of what is kept of the plain slides
      var text = new TextDecoder("utf-8").decode(b);
      if (k === "html") return html(text, name);
      if (k === "md") return markdown(text, name);
      throw said(NOT);
    });
  }

  // ---- "Make it beautiful": fixed rules over each slide. A change has an id (its slide, its rule, its block) and a sentence;
  // `off` holds the ids of changes taken back, and the slide is then built without that one. The same slide and the same
  // `off` always give the same components.
  var NUM = /^[-+(]?[€$£¥]?\s?\d[\d.,   ]*\s?(%|[kKmM]|bn|[€$£¥])?\)?$/;
  function isNum(c) { return NUM.test(String(c || "").trim()); }
  function figCols(rows) {                                            // the columns, after the first, whose every value is a figure
    if (rows.length < 3) return [];
    var n = rows[0].length, body = rows.slice(1), out = [];
    for (var c = 1; c < n; c++) if (body.every(function (r) { return !r[c] || isNum(r[c]); }) && body.filter(function (r) { return r[c]; }).length >= 2) out.push(c);
    return out;
  }
  function lineText(l) { return (l.lvl ? new Array(l.lvl + 1).join("  ") : "") + l.s; }
  function beautify(src, off) {
    off = off || {}; var out = [], changes = [];
    src.slides.forEach(function (s, si) {
      var title = s.title || "Slide " + (si + 1), parts = [], extra = [], lead = s.lead || "";
      // the first slide's one short line under its title is its subtitle (a Markdown or HTML text has no other place for it)
      var b0 = s.blocks[0];
      if (!si && !lead && s.title && b0 && b0.t === "text" && b0.lines.length === 1 && !b0.lines[0].bu && words(b0.lines[0].s) <= 30) { lead = b0.lines[0].s; s = { title: s.title, lead: lead, blocks: s.blocks.slice(1), notes: s.notes }; }       // parts: [kind, components] for the first slide; extra: slides it is split into
      function ch(rule, bi, what) { var id = si + ":" + rule + ":" + bi; changes.push({ id: id, si: si, what: what }); return !off[id]; }
      var pics = s.blocks.filter(function (b) { return b.t === "pic"; }).length, texts = s.blocks.filter(function (b) { return b.t !== "pic"; }).length;
      s.blocks.forEach(function (b, bi) {
        if (b.t === "head") { parts.push({ kind: "head", title: clip(b.s, 80), note: "" }); return; }
        if (b.t === "quote") { parts.push({ kind: "quote", note: clip(b.s, 600), title: "" }); return; }
        if (b.t === "pic") { parts.push({ kind: "pic", img: b.img, title: "", note: "" }); return; }
        if (b.t === "table") {
          var rows = b.rows.map(function (r) { return r.map(function (c) { return clip(String(c).replace(/\|/g, "/"), 60); }); }), w = rows.reduce(function (a, r) { return Math.max(a, r.length); }, 0);
          rows = rows.map(function (r) { while (r.length < w) r.push(""); return r.slice(0, 12); });
          var fc = figCols(rows);
          if (fc.length && ch("chart", bi, (b.chart ? "Its chart is drawn again from the chart's own figures" : "Its table of figures is shown as a chart") + " (" + (rows.length - 1) + " rows); the table stays a choice")) {
            parts.push({ kind: "chart", rows: rows.slice(0, 60), cols: fc, title: clip(b.title || "", 80), key: si + ":" + bi }); return;
          }
          if (rows.length > 11 && ch("rows", bi, "A table of " + (rows.length - 1) + " rows is split over " + Math.ceil((rows.length - 1) / 10) + " slides, 10 rows each")) {
            for (var k = 1; k < rows.length; k += 10) { var piece = { kind: "table", note: [rows[0]].concat(rows.slice(k, k + 10)).map(function (r) { return r.join(" | "); }).join("\n"), title: "" }; if (k === 1) parts.push(piece); else extra.push([piece]); }
            return;
          }
          parts.push({ kind: "table", note: rows.slice(0, 60).map(function (r) { return r.join(" | "); }).join("\n"), title: clip(b.title || "", 80) }); return;
        }
        // a text: one paragraph, or a list of lines
        var ls = b.lines || [], bul = ls.some(function (l) { return l.bu; }), ord = ls.length && ls.every(function (l) { return l.bu === 2; }), flat = ls.every(function (l) { return !l.lvl; });
        var total = ls.reduce(function (a, l) { return a + words(l.s); }, 0);
        if (!bul && ls.length <= 2 && total <= 120) { parts.push({ kind: "para", note: ls.map(function (l) { return l.s; }).join("\n"), title: "" }); return; }
        if (ls.length > 7 || total > 110) {
          var per = 6;
          if (ch("split", bi, ls.length + " points are split over " + Math.ceil(ls.length / per) + " slides, " + per + " each")) {
            for (var i = 0; i < ls.length; i += per) { var p = { kind: ord ? "steps" : "list", note: ls.slice(i, i + per).map(lineText).join("\n"), title: "" }; if (!i) parts.push(p); else extra.push([p]); }
            return;
          }
        } else if (flat && ls.length >= 3 && ls.length <= 6 && ls.every(function (l) { return words(l.s) <= 16; }) && texts === 1 && !pics) {
          if (ord) { if (ch("steps", bi, ls.length + " numbered points are shown as steps")) { parts.push({ kind: "steps", note: ls.map(function (l) { return l.s; }).join("\n"), title: "" }); return; } }
          else if (ch("tiles", bi, ls.length + " points are shown as " + ls.length + " tiles")) {
            ls.forEach(function (l) {
              var m = /^(.{2,48}?)\s*(?::|–|—| - )\s+(.+)$/.exec(l.s);      // "A name: what it says" is the tile's title and its text
              parts.push(m ? { kind: "para", title: clip(m[1], 80), note: m[2], tile: ls.length } : { kind: "para", title: "", note: l.s, tile: ls.length });
            });
            return;
          }
        }
        parts.push({ kind: ord ? "steps" : bul ? "list" : "para", note: ls.map(bul ? lineText : function (l) { return l.s; }).join("\n"), title: "" });
      });
      // the place of each component: a picture beside the words, two tables or charts side by side, tiles in a row
      function sized(list) {
        var pc = list.filter(function (p) { return p.kind === "pic"; }).length, wd = list.filter(function (p) { return p.kind !== "pic"; }).length, big = list.filter(function (p) { return p.kind === "chart" || p.kind === "table"; }).length;
        return list.map(function (p) {
          var w = 12;
          if (p.tile) w = p.tile === 4 ? 3 : p.tile === 5 || p.tile === 6 ? 4 : 4;
          else if (p.kind === "pic") w = wd ? 5 : pc > 1 ? 6 : 12;
          else if (pc && p.kind !== "head") w = 7;
          else if (big === 2 && (p.kind === "chart" || p.kind === "table")) w = 6;
          if (p.kind === "head") w = 12;
          var o = {}; Object.keys(p).forEach(function (k) { if (k !== "tile") o[k] = p[k]; }); o.size = "w" + (w === 7 ? 8 : w === 5 ? 4 : w); return o;
        });
      }
      var n = 1 + extra.length;
      out.push({ si: si, title: clip(title, 200), lead: clip(lead, 160), parts: sized(parts), notes: s.notes || "" });
      extra.forEach(function (e, i) { out.push({ si: si, title: clip(title + " (" + (i + 2) + " of " + n + ")", 200), lead: "", parts: sized(e), notes: "" }); });
      if (n > 1) out[out.length - n].title = clip(title + " (1 of " + n + ")", 200);
    });
    return { slides: out, changes: changes };
  }
  // ---- "Turn its figures into a dashboard": every table with a column of figures (a chart's own figures too)
  function figures(src) {
    var out = [];
    src.slides.forEach(function (s, si) {
      s.blocks.forEach(function (b, bi) {
        if (b.t !== "table") return;
        var w = b.rows.reduce(function (a, r) { return Math.max(a, r.length); }, 0), rows = b.rows.map(function (r) { r = r.slice(0, 12); while (r.length < w) r.push(""); return r; });
        if (!figCols(rows).length) return;
        if (!rows[0][0]) rows[0][0] = "Name";
        out.push({ key: si + ":" + bi, name: clip(b.title || s.title || src.name, 60) || "Figures", rows: rows.slice(0, 200), from: clip(s.title || "Slide " + (si + 1), 80) });
      });
    });
    return out;
  }
  // a table as the CSV text the reader of "a page from a file" takes
  function csv(rows) { return rows.map(function (r) { return r.map(function (c) { c = String(c || ""); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(","); }).join("\n"); }
  // the pictures of a presentation file made for the plain slides, asked for by the way that lays them out again (`read` only names them) -> a promise of `src`
  function pictures(src) { return src.whole ? PORTAL.deckRead.pictures(src, src.whole) : Promise.resolve(src); }
  PORTAL.deckIn = { read: read, pictures: pictures, kindOf: kindOf, isDeck: isDeck, beautify: beautify, figures: figures, csv: csv, figCols: figCols };
})();
