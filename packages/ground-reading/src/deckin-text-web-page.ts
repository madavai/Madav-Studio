// A Markdown text or a web page read into plain slides: a title, a subtitle, and blocks (a text of lines, a heading, a list, a table, a quote, a picture). And which kind a file is, told by
// what it holds, never by its name alone. The same file always gives the same slides. A web page's scripts are never run: the page's own reader of markup makes a document of it, and
// is handed in (`DeckAsk`), so nothing here names a page.
//   markdown(text, name), html(text, name) -> a promise of { name, slides, pics, left, hidden }; a file with no text in it is refused in words (an error with `words`)
//   kindOf(name, bytes)  -> "pptx" | "html" | "md" | ""
//   isDeck(name, bytes)  -> whether a file is a deck to bring in; DECKS, OLD: the names a presentation file goes by, and those of the format before it
//   clip(text, n)        -> a text on one line, of `n` letters at the most; words(text) -> how many words it has; said(words) -> an error that says them

// A page as the reader of markup gives it, and the few things that are asked of it.
export interface Node1 { nodeType: number; tagName?: string; textContent: string | null }
export interface Element1 extends Node1 {
  tagName: string; children: ArrayLike<Element1>; childNodes: ArrayLike<Node1>;
  getAttribute(name: string): string | null;
}
export interface Page1 { title: string; body: Element1 | null }
export interface DeckAsk {
  markup(text: string): Page1;                                        // a document made of a text; nothing of it is run
  first(inside: Element1 | Page1, which: string): Element1 | null; every(inside: Element1, which: string): ArrayLike<Element1>;       // the first element of a kind in it, and every one
}

export interface Line { s: string; lvl: number; bu: number }          // a line, how deep it stands, and its mark (0 none, 1 a dot, 2 a number)
export type Block = { t: "text"; lines: Line[] } | { t: "head"; s: string } | { t: "quote"; s: string } | { t: "table"; rows: string[][] } | { t: "pic"; img: string };
export interface Slide { title: string; lead: string; blocks: Block[]; notes: string; off?: number }
export interface Deck { name: string; slides: Slide[]; pics: number; left: string[]; hidden: number }

export function deckTexts(ask: DeckAsk) {
  function said(words: string) { var e = new Error(words) as Error & { words: string }; e.words = words; return e; }
  var MAXS = 60, MAXP = 24;                                           // slides and pictures taken from one file; what is beyond is said
  function clip(t: any, n: number): string { t = String(t || "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[ \t ]+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).trim() + "…" : t; }
  function words(t: unknown): number { return String(t || "").split(/\s+/).filter(Boolean).length; }

  // ---- Markdown: a heading of the first or second level starts a slide; lists, tables, quotes and paragraphs are its blocks
  function inline(t: unknown): string {
    return clip(String(t).replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/(\*|_)([^*_]+?)\1/g, "$2").replace(/`([^`]+)`/g, "$1").replace(/<[^>]+>/g, ""), 400);
  }
  function markdown(text: unknown, name: string): Promise<Deck> {
    var deck: Deck = { name: name, slides: [], pics: 0, left: [], hidden: 0 }, s: Slide | null = null, para: string[] = [], list: Line[] | null = null, table: string[][] | null = null, quote: string[] = [];
    function slide(title: string) { if (deck.slides.length >= MAXS) { if (deck.left.indexOf("slides") < 0) deck.left.push("slides"); s = { title: "", lead: "", blocks: [], notes: "", off: 1 }; return; } s = { title: title, lead: "", blocks: [], notes: "" }; deck.slides.push(s); }
    function cur(): Slide { if (!s) slide(""); return s!; }
    function flush() {
      if (para.length) { var t = inline(para.join(" ")); if (t) cur().blocks.push({ t: "text", lines: [{ s: t, lvl: 0, bu: 0 }] }); para = []; }
      if (list) { cur().blocks.push({ t: "text", lines: list }); list = null; }
      if (table) { if (table.length) cur().blocks.push({ t: "table", rows: table }); table = null; }
      if (quote.length) { cur().blocks.push({ t: "quote", s: inline(quote.join(" ")) }); quote = []; }
    }
    String(text).replace(/\r\n?/g, "\n").replace(/^﻿/, "").replace(/^---\n[\s\S]*?\n---\n/, "").split("\n").forEach(function (raw) {
      var l = raw.replace(/\t/g, "    "), m: RegExpExecArray | null;
      if ((m = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l))) {
        flush(); var lv = m[1].length, t = inline(m[2]);
        if (lv <= 2) { if (s && !s.title && !s.blocks.length) s.title = t; else slide(t); }
        else if (!cur().title) s!.title = t; else s!.blocks.push({ t: "head", s: t });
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
  function html(text: unknown, name: string): Promise<Deck> {
    var doc = ask.markup(String(text)), deck: Deck = { name: clip((doc.title || "").trim(), 80) || name, slides: [], pics: 0, left: [], hidden: 0 }, s: Slide | null = null;
    function slide(title: string) { if (deck.slides.length >= MAXS) { if (deck.left.indexOf("slides") < 0) deck.left.push("slides"); s = { title: "", lead: "", blocks: [], notes: "", off: 1 }; return; } s = { title: title, lead: "", blocks: [], notes: "" }; deck.slides.push(s); }
    function cur(): Slide { if (!s) slide(""); return s!; }
    function txt(n: Node1) { return clip(n.textContent, 400); }
    function items(n: Element1, lvl: number, out: Line[]): Line[] {
      Array.prototype.forEach.call(n.children, function (li) {
        if (li.tagName !== "LI") return;
        var own = Array.prototype.filter.call(li.childNodes, function (c) { return !(c.nodeType === 1 && /^(UL|OL)$/.test(c.tagName)); }).map(function (c) { return c.textContent; }).join(" ");
        if (clip(own, 400)) out.push({ s: clip(own, 400), lvl: Math.min(4, lvl), bu: n.tagName === "OL" ? 2 : 1 });
        Array.prototype.forEach.call(li.children, function (c) { if (/^(UL|OL)$/.test(c.tagName)) items(c, lvl + 1, out); });
      });
      return out;
    }
    function walk(n: Element1) {
      Array.prototype.forEach.call(n.children, function (c) {
        var t = c.tagName;
        if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|NAV|FOOTER|HEADER|IFRAME|OBJECT|SVG|FORM|BUTTON|SELECT|INPUT)$/.test(t)) return;
        if (t === "H1" || t === "H2") { var tt = txt(c); if (s && !s.title && !s.blocks.length) s.title = tt; else slide(tt); return; }
        if (/^H[3-6]$/.test(t)) { if (!cur().title) s!.title = txt(c); else s!.blocks.push({ t: "head", s: txt(c) }); return; }
        if (t === "HR") { if (s && (s.title || s.blocks.length)) slide(""); return; }
        if (t === "UL" || t === "OL") { var ls = items(c, 0, []); if (ls.length) cur().blocks.push({ t: "text", lines: ls }); return; }
        if (t === "TABLE") {
          var rows = (Array.prototype.map.call(ask.every(c, "tr"), function (tr) { return Array.prototype.map.call(tr.children, function (td) { return clip(td.textContent, 120); }); }) as string[][]).filter(function (r) { return r.some(function (x) { return x; }); });
          if (rows.length) cur().blocks.push({ t: "table", rows: rows }); return;
        }
        if (t === "BLOCKQUOTE") { var q = txt(c); if (q) cur().blocks.push({ t: "quote", s: q }); return; }
        if (t === "IMG") { var src = c.getAttribute("src") || ""; if (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(src) && src.length <= 700000) cur().blocks.push({ t: "pic", img: src }); return; }
        if (t === "P" || t === "PRE") { var im = ask.first(c, "img"); if (im && !txt(c)) { walk(c); return; } var p = txt(c); if (p) cur().blocks.push({ t: "text", lines: [{ s: p, lvl: 0, bu: 0 }] }); return; }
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
  function kindOf(name: string, bytes: Uint8Array): "pptx" | "html" | "md" | "" {
    if (bytes.length > 3 && bytes[0] === 0x50 && bytes[1] === 0x4b) return "pptx";
    var head = new TextDecoder("utf-8").decode(bytes.subarray(0, 4096)).replace(/^﻿/, "").trim().toLowerCase();
    if (/\.(html?|xhtml)$/i.test(name) || /^<(!doctype html|html|head|body|h1|h2|section|article|div|p)\b/.test(head)) return "html";
    if (/\.(md|markdown|mdown|txt)$/i.test(name) || /^#\s|\n#{1,2}\s/.test(head)) return "md";
    return "";
  }
  // whether a file is a deck to bring in (the home sends a dropped file here, or to "Bring your figures")
  function isDeck(name: string, bytes: Uint8Array): boolean {
    if (DECKS.test(name) || OLD.test(name)) return true;               // one that cannot be read is said as a presentation too, never as a file with no table (step OP1)
    var k = kindOf(name, bytes || new Uint8Array(0));
    if (k === "pptx") return false;
    if (k === "md") return true;
    if (k === "html") { try { var d = ask.markup(new TextDecoder("utf-8").decode(bytes)); return !!ask.first(d, "h1,h2,h3"); } catch (e) { return false; } }
    return false;
  }
  return { said: said, clip: clip, words: words, markdown: markdown, html: html, kindOf: kindOf, isDeck: isDeck, DECKS: DECKS, OLD: OLD };
}
