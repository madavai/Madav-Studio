// Words copied in another program, as the values of a text: its paragraphs with their bold, italics, underline, links and lists, line by line. The copy is markup, and is
// read as text, tag by tag, by fixed rules: nothing of it is ever run, and none of it is put into a page.
//   wordsIn(html, o?)     -> { paras, cut, dressed, tables }: `o` { chars, paras }: as many letters and lines as the place holds; `cut`: how many letters did not fit
//   wordsIn.plain(t, o?)  -> the same of bare words: a line a paragraph, no look
//   wordsIn.cells(html)   -> true where the copy holds a table and no word beside it: cells, not words
//   wordsIn.parts(html)   -> [{ words: markup } | { table: markup }], in their order
// What a style and a tag say is read by the rules of pasted cells, which are handed in with the canvas's own rules (`CopiedAsk`).
import { BOOK, xun } from './sheetbook-workbook-read.ts';

type Loose = Record<string, any>;
export interface CopiedAsk {
  LIMITS: { chars: number; paras: number };                           // how many letters and lines a text holds
  r2(x: number): number; webOf(v: string): string;                    // to two places; a web address cleaned, "" where it is none
  cssDecl(text: string): Record<string, string>; hat(tag: string, name: string): string;      // what a style says by its names; what a tag says under a name
}
export interface Place { chars?: number; paras?: number }             // how much the place the words go to holds
export interface Copied { paras: Loose[]; cut: number; dressed: boolean; tables: boolean }

export function copiedWords(ask: CopiedAsk) {
  var LIMITS = ask.LIMITS, r2 = ask.r2, webOf = ask.webOf, cssDecl = ask.cssDecl, hat = ask.hat;
  var WI_VOID = /^(br|img|hr|meta|link|input|col|wbr|area|base|embed|source|track|param)$/, WI_SKIP = /^(script|style|title|head|template|svg|math|object|iframe|noscript|select|textarea|button|audio|video)$/;
  var WI_BLOCK = /^(p|div|li|h[1-6]|blockquote|pre|section|article|header|footer|main|aside|nav|form|fieldset|address|figure|figcaption|ul|ol|dl|dt|dd|table|caption|thead|tbody|tfoot|tr|details|summary|center)$/, WI_LOOK = ["b", "i", "u", "s", "sup", "sub", "web"];
  var WI_NUM: Loose = { "1": "1.", a: "a.", A: "A.", i: "i.", I: "I.", decimal: "1.", "lower-alpha": "a.", "lower-latin": "a.", "upper-alpha": "A.", "upper-latin": "A.", "lower-roman": "i.", "upper-roman": "I." };
  function wiFit(ps: Loose[], o?: Place): Copied {                                              // no empty line at the ends, never two together; as many letters and lines as the place holds
    var most = (o && o.chars) || LIMITS.chars, lines = (o && o.paras) || LIMITS.paras, out: Loose[] = [], cut = 0, n = 0, full = function (p: Loose) { return /\S/.test(p.t); };
    ps.forEach(function (p) {
      if (!full(p) && (!out.length || !full(out[out.length - 1]))) return;
      if (n >= most || out.length >= lines) { cut += p.t.length; return; }
      if (n + p.t.length > most) { var room = most - n, r = 0; cut += p.t.length - room; p.t = p.t.slice(0, room); if (p.runs) p.runs = p.runs.filter(function (x: any) { x.t = x.t.slice(0, Math.max(0, room - r)); r += x.t.length; return x.t; }); }
      n += p.t.length; out.push(p);
    });
    while (out.length && !full(out[out.length - 1])) out.pop();
    return { paras: out, cut: cut, dressed: out.some(function (p: Loose) { return !!p.runs || !!p.r; }), tables: false };
  }
  function wordsIn(html: unknown, o?: Place): Copied {
    var s = typeof html === "string" ? html.slice(0, BOOK.html) : "", ps: Loose[] = [], cur: Loose | null = null, st: Loose[] = [], tables = false, m, gap = false;
    // the part that was copied, where the program marks it: what stands before it says only where the words stood (a list they were taken out of)
    var from = s.indexOf("<!--StartFragment"), to = s.lastIndexOf("<!--EndFragment"); if (from < 0) from = -1; if (to < from || to < 0) to = s.length;
    var top: Loose = { tag: "", b: 0, i: 0, u: 0, s: 0, sup: 0, sub: 0, web: "", pre: 0, off: 0, li: null, lists: [] };
    function now(): Loose { return st.length ? st[st.length - 1] : top; }
    function ends(): void { if (cur && (cur.t || cur.held)) { if (cur.w) { cur.t = cur.t.replace(/ +$/, ""); ps.push(cur); } else if (cur.held) ps.push({ t: "", cs: [] }); } cur = null; gap = false; }
    function para(): Loose {                                                  // the paragraph in hand: one of a list says its level and its mark
      if (cur) return cur; cur = { t: "", cs: [], w: 0, held: 0 }; var li = now().li; if (!li) return cur;
      cur.r = li.r; if (li.lv) cur.lv = li.lv;
      if (li.r === "n") { cur.mk = { n: li.n }; if (li.at > 1) cur.mk.at = li.at; cur.pf = { l: r2(0.3 + 0.25 * li.lv), i: -0.3 }; }
      return cur;
    }
    function put(t: string, x: Loose) { var p = para(); if (gap && p.t && !/\s$/.test(p.t)) t = " " + t; gap = false; for (var j = 0; j < t.length; j++) p.cs.push(x); p.t += t; if (/\S/.test(t)) p.w = 1; }
    function text(t: string) {
      var x = now(); if (x.off) return; t = xun(t.replace(/&nbsp;/g, "\u00a0")).replace(/[\u200b\ufeff\u00ad]/g, "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
      if (x.pre) { t.replace(/\r\n?/g, "\n").split("\n").forEach(function (l, k) { if (k) breaks(); l = l.replace(/\t/g, "\u2003").replace(/\u00a0/g, " "); if (l) put(l, x); }); return; }
      t = t.replace(/[ \t\r\n]+/g, " ").replace(/\u00a0/g, "\u0001"); if (t === " " && !cur) return;
      if (t.charAt(0) === " " && (!cur || !cur.t || / $/.test(cur.t))) t = t.slice(1);
      if (!cur && !/[^\u0001]/.test(t) && t) { para().held = 1; return; }      // a line kept open by a hard space alone is an empty line
      if (t) put(t.replace(/\u0001/g, " "), x);
    }
    function breaks() { if (now().off) return; if (now().li) { if (cur && cur.t) gap = true; return; } if (!cur) { para().held = 1; ends(); return; } ends(); }      // a line break inside an item of a list keeps the item one line: a second one would be an item of its own
    function shut(i: number) { while (st.length > i) { var x = st.pop()!; if (WI_BLOCK.test(x.tag)) { if (x.item) { ends(); continue; } if (now().li && x.tag !== "ul" && x.tag !== "ol") { if (cur && cur.t) gap = true; } else ends(); } } }
    function open(tag: string, at: string, bare: boolean) {
      var i: number, x: Loose, css = cssDecl(hat(at, "style")), P0, lists;
      if (tag === "li") { for (i = st.length - 1; i >= 0 && !/^(ul|ol)$/.test(st[i].tag); i--) if (st[i].tag === "li") { shut(i); break; } }
      if (tag === "p" || /^h[1-6]$/.test(tag)) for (i = st.length - 1; i >= 0 && !/^(li|td|th|div|table)$/.test(st[i].tag); i--) if (st[i].tag === "p") { shut(i); break; }
      if (tag === "br") { breaks(); return; }
      if (tag === "td" || tag === "th") { tables = true; if (cur && cur.t && !now().off) put("\u2003", now()); }
      P0 = now(); x = { tag: tag, b: P0.b, i: P0.i, u: P0.u, s: P0.s, sup: P0.sup, sub: P0.sub, web: P0.web, pre: P0.pre, off: P0.off, li: P0.li, lists: P0.lists };
      if (WI_VOID.test(tag) || bare) return;
      if (/^(b|strong|th|h[1-6])$/.test(tag)) x.b = 1; if (/^(i|em|cite|dfn)$/.test(tag)) x.i = 1; if (/^(u|ins)$/.test(tag)) x.u = 1; if (/^(s|strike|del)$/.test(tag)) x.s = 1; if (tag === "sup") x.sup = 1; if (tag === "sub") x.sub = 1; if (tag === "pre") x.pre = 1;
      var fw = String(css["font-weight"] || "").toLowerCase(), de = String(css["text-decoration"] || "") + " " + String(css["text-decoration-line"] || ""), va = String(css["vertical-align"] || "").toLowerCase(), ws = String(css["white-space"] || "").toLowerCase();
      if (fw === "bold" || fw === "bolder" || +fw >= 600) x.b = 1; else if (fw === "normal" || fw === "lighter" || (+fw > 0 && +fw < 600)) x.b = 0;
      if (/italic|oblique/i.test(css["font-style"] || "")) x.i = 1; else if (/normal/i.test(css["font-style"] || "")) x.i = 0;
      if (/underline/i.test(de)) x.u = 1; else if (/none/i.test(de) && tag === "u") x.u = 0; if (/line-through/i.test(de)) x.s = 1; if (va === "super") x.sup = 1; else if (va === "sub") x.sub = 1; else if (va === "baseline") { x.sup = 0; x.sub = 0; } if (x.sup) x.sub = 0;
      if (/^pre/.test(ws)) x.pre = ws === "pre-line" ? 0 : 1; else if (/^(normal|nowrap)$/.test(ws)) x.pre = 0;
      if (WI_SKIP.test(tag) || /^none$/i.test(css.display || "") || /^all$/i.test(css["mso-hide"] || "") || /ignore/i.test(css["mso-list"] || "")) x.off = 1;
      if (tag === "a") { x.web = webOf(hat(at, "href")) || ""; if (/^tel:/i.test(x.web)) x.web = ""; if (x.web) x.u = 1; }
      if (tag === "ul" || tag === "ol") { lists = P0.lists.concat([{ r: tag === "ol" ? "n" : "b", n: WI_NUM[String(css["list-style-type"] || "").toLowerCase()] || WI_NUM[hat(at, "type")] || "1.", at: parseInt(hat(at, "start"), 10) || 1, k: 0 }]); x.lists = lists; }
      // what this block ends: the line before it, unless both stand inside one item of a list
      if (WI_BLOCK.test(tag)) { if (tag === "li" || tag === "ul" || tag === "ol" || !P0.li) ends(); else if (cur && cur.t) gap = true; }
      if (tag === "li") {
        var L = P0.lists[P0.lists.length - 1] || { r: "b", k: 0 }, lt = String(css["list-style-type"] || "").toLowerCase(), v = parseInt(hat(at, "value"), 10); x.item = 1;
        if (L.r === "n" && WI_NUM[lt]) L.n = WI_NUM[lt]; x.li = { r: L.r, lv: Math.min(4, Math.max(0, P0.lists.length - 1)), n: L.n || "1.", at: L.k && !(v > 0) ? 1 : v > 0 ? v : L.at }; L.k++;
      }
      // a word processor's own list: a paragraph that says its level, its mark written out in a part of its own that says to be passed over
      var ml = /level(\d)/i.exec(css["mso-list"] || ""); if (ml && WI_BLOCK.test(tag) && tag !== "li") { x.item = 1; x.li = { r: "b", lv: Math.min(4, Math.max(0, +ml[1] - 1)), n: "1.", at: 1, wp: 1 }; }
      st.push(x);
    }
    // the mark a word processor wrote before an item says whether it is numbered, and how: "2." and "b)" are numbers, a dot or a sign is a bullet
    var wpAt: Loose = {};
    function wpMark(t: string) {
      var x: any = null, i; for (i = st.length - 1; i >= 0 && !x; i--) if (st[i].li && st[i].li.wp && st[i].item) x = st[i].li; if (!x || x.read) return;
      t = xun(t).replace(/[\s\u00a0]/g, ""); if (!t) return; x.read = 1; var g = /^\(?(\d{1,4}|[ivxlc]{1,6}|[IVXLC]{1,6}|[a-z]|[A-Z])[.)]$/.exec(t); if (!g || t === "o") return;
      var was = wpAt[x.lv], c = g[1], how = /\d/.test(c) ? "1" : was && was.how && /[a-z]/i.test(was.how) && was.next === c ? was.how : /^[ivx]+$/.test(c) && c !== "v" && c !== "x" ? "i" : /^[IVX]+$/.test(c) && c !== "V" && c !== "X" ? "I" : /[a-z]/.test(c) ? "a" : "A";
      x.r = "n"; x.n = t.replace(c, how); x.at = how === "1" && !(was && was.n === x.n && was.k + 1 === +c) ? +c : 1;
      wpAt[x.lv] = { how: how, n: x.n, k: how === "1" ? +c : 0, next: how === "a" || how === "A" ? String.fromCharCode(c.charCodeAt(0) + 1) : "" }; Object.keys(wpAt).forEach(function (k) { if (+k > x.lv) delete wpAt[k]; });
    }
    // tag by tag, from the first letter to the last, once: a tag never closed is passed over, and so is all that stands in a script or a style sheet
    var lo = s.toLowerCase(), N = s.length, at = 0, z, open1 = true, tok, tag, k, all = 0, most = 3 * ((o && o.chars) || LIMITS.chars);
    while (at < N && all <= most) {
      if (s.charAt(at) !== "<" || !open1 || !/[a-zA-Z\/!?]/.test(s.charAt(at + 1))) {
        z = open1 ? s.indexOf("<", at + 1) : -1; if (z < 0) z = N; tok = s.slice(at, z);
        if (at >= from && at < to) { if (now().off) wpMark(tok); else { text(tok); all += tok.trim().length; } } at = z; continue;
      }
      if (s.substr(at, 4) === "<!--") { z = s.indexOf("-->", at + 4); at = z < 0 ? N : z + 3; continue; }
      for (z = at + 1, k = ""; z < N; z++) { var ch = s.charAt(z); if (k) { if (ch === k) k = ""; } else if ((ch === '"' || ch === "'") && s.charAt(z - 1) === "=") k = ch; else if (ch === ">") break; }
      if (z >= N) { open1 = false; at = N; continue; }
      tok = s.slice(at, z + 1); at = z + 1; m = /^<\/?([a-zA-Z][\w:-]*)([\s\S]*)>$/.exec(tok); if (!m) continue; tag = m[1].toLowerCase();
      if (tok.charAt(1) === "/") { for (k = st.length - 1; k >= 0; k--) if (st[k].tag === tag) { shut(k); break; } continue; }
      if (/^(script|style|title|template|noscript|textarea|iframe)$/.test(tag)) { if (!/\/>$/.test(tok)) { z = lo.indexOf("</" + tag, at); at = z < 0 ? N : z; } continue; }
      open(tag, m[2], /\/>$/.test(tok) && /:/.test(tag)); if (st.length > 400) break;
    }
    shut(0); ends();
    var out = ps.map(function (p: Loose) {
      var q: Loose = { t: p.t }, rs: Loose[] = [], key = null; if (p.r) q.r = p.r; if (p.lv) q.lv = p.lv; if (p.mk) q.mk = p.mk; if (p.pf) q.pf = p.pf;
      for (var j = 0; j < p.t.length; j++) { var x = p.cs[j], kk = WI_LOOK.map(function (n) { return x[n] || ""; }).join("|"); if (rs.length && kk === key) { rs[rs.length - 1].t += p.t.charAt(j); continue; } var r: Loose = {}; WI_LOOK.forEach(function (n) { if (x[n]) r[n] = x[n]; }); r.t = p.t.charAt(j); rs.push(r); key = kk; }
      if (rs.some(function (r) { return Object.keys(r).length > 1; })) q.runs = rs; return q;
    }), got = wiFit(out, o); got.tables = tables; if (at < N && all > most) got.cut = Math.max(1, got.cut); return got;
  }
  wordsIn.plain = function (t: unknown, o: Place | undefined) { return wiFit(String(t == null ? "" : t).slice(0, 2000000).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b\ufeff]/g, "").split("\n").map(function (l) { return { t: l.replace(/\t/g, "\u2003").replace(/\u00a0/g, " ").replace(/\s+$/, "") }; }), o); };
  wordsIn.cells = function (html: unknown) { var L = wordsIn.parts(html); return L.some(function (x: Loose) { return x.table; }) && !L.some(function (x: Loose) { return x.words; }); };
  // the copy cut into its tables and the words that stand beside and between them, in their order; a table within a table is part of it. What stands in a note, a
  // script or a style sheet is no table. The style sheets go with each table: its cells name their looks there. From the first letter to the last, once
  wordsIn.parts = function (html: unknown) {
    var s = typeof html === "string" ? html.slice(0, BOOK.html) : "", lo = s.toLowerCase(), N = s.length, out = [], css = "", at = 0, from = 0, deep = 0, a = 0, z, k, gone: Loose = {};
    var f0 = Math.max(0, s.indexOf("<!--StartFragment")), f1 = s.lastIndexOf("<!--EndFragment"); if (f1 < f0) f1 = N;
    function words(x: number, y: number): void { var t = s.slice(Math.max(x, f0), Math.max(0, Math.min(y, f1))); if (/[^\s]/.test(t) && wordsIn(t).paras.length) out.push({ words: t }); }
    function end(what: string, i: number): number { if (gone[what]) return N; var e = lo.indexOf(what, i); if (e < 0) { gone[what] = 1; return N; } return e; }
    while ((at = s.indexOf("<", at)) >= 0) {
      if (lo.substr(at, 4) === "<!--") { at = end("-->", at + 4); continue; }
      k = /^<(script|style)\b/.exec(lo.substr(at, 8)); if (k) { z = end("</" + k[1], at); if (k[1] === "style" && css.length < 200000) css += s.slice(at, z) + "</style>"; at = z + 1; continue; }
      if (/^<table[\s>\/]/.test(lo.substr(at, 7))) { if (!deep++) { words(from, at); a = at; } }
      else if (deep && lo.substr(at, 7) === "</table" && !--deep) { z = lo.indexOf(">", at); from = z < 0 ? N : z + 1; out.push({ table: s.slice(a, from) }); }
      at++;
    }
    if (deep) out.push({ table: s.slice(a) }); else words(from, N);
    out.forEach(function (x) { if (x.table) x.table = css + x.table; }); return out;
  };
  return wordsIn;
}
