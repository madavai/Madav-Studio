// Business rules on a data source ("When Revenue is over 10,000 and Country is France, then mark Needs approval"): run over a table in the rules' order, their results in columns of their own,
// tried before they are kept, and said and read as a sentence of chosen words in three languages. Values in, values out. No page reads it yet: its rules are built, its screen is to come.
//
//
// What is kept with a data source (cleaned elsewhere, and handed in):
//   { n, cols: [{ key: "r<n>", label, by: "mark" | "set" | "group" }], list: [rule, ...] }
//   `n` the last number given: a column's key ("r3") and a rule's id ("u4") never come back, as a reader's own column's (`calcN`).
//   A column is the rules' own, never the file's: a rule never changes a figure that was brought in. It is kept while a rule names it.
//   rule: { id: "u<n>", name, off? (1: switched off), when: tree, then: [result, ...] (1 to 3, each another column) }
//   tree: { join: "and" | "or", of: [condition | { join, of: [condition, ...] }] }: one group inside the other at most
//   condition, on a column of this source:       { col, op, v?, v2?, list? }
//              found in another source or not:   { col, op: "found" | "lost", src, to }: `col` here and `to` there are the pair
//              on a column of a linked source:   { src, by, to, col, op, ... }: `by` here and `to` there are the pair, `col` is theirs
//              The pair is values handed in; what may be joined is the offer alone, which asks the one rule of links. A pair that
//              is not offered is refused in words; `keep` writes in the pair that was offered where a draft names none.
//   op, by what the column is (OPS): any: is, not, empty, given; a grouping: in, out (a list), has, starts, ends, found, lost; a
//   figure: over, under, least, most, between; a date: before, after, between ("2026-03" a month, "2026-03-15" a day).
//   result: { do: "mark", to } the column says Yes where a rule holds and No elsewhere; { do: "set", to, v } a value, words or a
//   figure; { do: "group", to, v } the source's one column Group. Where two rules write one column the first in the list that holds
//   wins (a mark: Yes where any holds). A draft, what the builder holds and a sentence reads, names its columns by their words:
//   { do: "mark", as }, { do: "set", col, v }, { do: "group", v }; `keep` gives them their keys.
// The limits guard what is kept, never a file's size: 100 rules a source, 20 conditions and 3 results a rule, 60 values a list, 120
// letters a value, 60 a column's name, 80 a rule's. None cuts in silence: what passes one is refused in words when the rule is made
// (`why`, `keep`, `tryOn`, `read`), and `keep` keeps a rule whole or not at all. A value is kept and compared as it was written
// ("<30 days" stays so): what the page needs cleaned is cleaned where it is drawn, never in what is compared.
//
// A table is the shape the one profile reads (`rows`, `cols`, `dims`, `sums`, `month`, and `at`, `months`, `vals`, `said`, `told`
// where a table has them); no row is copied or changed. Across data sources only by a pair the one rule of links offers (the same
// header, both groupings), values compared as a link compares them (capitals, and spaces in front, behind and
// doubled, do not count): a grouping or a date of the linked source is its first row that matches, a figure all its matching rows
// added up, as a link counts it. Words are compared the same way everywhere; an empty cell is the profile's (its rule of what says nothing).
// A negation is the exact other half: "is not" holds wherever "is" does not, an empty cell included.
//
//   heads(id, title, table) -> a source's own heads with a date that carries its days marked "month": what `me` and `others` take
//   blank(o), more(draft, "c" | "g" | "t", o), less(draft, part) -> a draft to start from; with a condition, a group or a result
//     more; without the one a part names
//   why(draft, o) -> "" or why it cannot be kept, in words; o: { lang, me: heads, others: [heads], set }
//   keep(set, draft, o) -> { set, id, why }: the draft kept (a new rule last, a known id in its place; a result's column found by its
//     header or made); draft(set, id) -> a kept rule as a draft; drop(set, id), move(set, id, at), turn(set, id, on),
//     rename(set, key, label, o) -> { set, why }
//   run(table, set, o) -> { n, cols: [{ key, label, by, kind: "dim" | "sum", names?, vals, n, rules: [ids] }], rules: [{ id, off, n,
//     wrote: { key: rows }, why }] }; a grouping's `vals` are places in `names` (the first name is the empty one), a figure's are
//     numbers or null; a rule that cannot run says why and writes nothing, the others run. o: { lang, me: { id, title } | heads,
//     others: [{ id, title, table }], yes, no }
//   tryOn(table, set, draft, o) -> { n, of, eg: [{ row, cells: [{ id, label, v }] }] (the first three), adds: [{ label, by, fresh }], why }
//   line(tried, o) -> "1,204 rows match. A column "Needs approval" will be added (Yes / No)."; o: { lang, count(n) }
//   say(rule, o) -> { lines: [[{ t } | { part, id?, ref?, t }]], text }: the two lines When and then; a part is "c:<path>:col|op|v|v2",
//     "j:<path>" (a group's and/or), "t:<i>:do|as|col|v"; o: { lang, me, others, set, figure(key, v) }. A value whose own words
//     could be read as the sentence's stands in quotes ("Not started" after "is", a name that holds "and", a comma, a bracket)
//   choices(rule, part, o) -> [{ id, ref?, t }]; choose(rule, part, c, o) -> the draft changed, or null where it does not fit
//     (c: an id, { id, ref } or { t: what was typed })
//   read(text, o) -> { rule: draft | null, not: [words not understood], why, ok }: a sentence back into a rule, its words cut and
//     stemmed by the phrase reader; "and" joins tighter than "or", a group stands in brackets
/*app<*/
import type * as Words from '@madav-studio/ground-words';

type Loose = Record<string, any>;
type Lang = keyof typeof Words.JUDGE_WORDS;
type Op = [op: string, kinds: string, takes: number | string];        // what is asked, of a grouping (d), a figure (s) or a date (m), and what it takes: so many values, a list, another source
export interface Result { n: number; cols: any[]; rules: any[]; [more: string]: any }
export interface ReadRule { rule: any; not: string[]; why: string; ok: boolean; [more: string]: any }
export interface JudgeAsk {
  words: Pick<typeof Words, 'JUDGE_WORDS'>;                           // the words a rule is said and read by, in three languages
  sources(): any;                                                     // how a column's name is kept and compared, a source's columns, what may be joined, the day of a date
  empty(): ((name: string) => boolean) | null | undefined;            // whether a name says nothing: the one profile's
  phrase(): any;                                                      // a sentence cut into words and stemmed
  // a set of rules, a draft and their pieces, cleaned
  clean(set: any): any; loose(draft: any, set?: any): any; cond(c: any, loose?: boolean): any; tree(when: any, loose?: boolean): any; flat(tree: any, out?: any[]): any[]; levels(tree: any): number;
  val(v: any, whole?: boolean): any; named(v: any): string; texts(v: any, most?: number, whole?: boolean): string[];
}

export function judgeRules(ask: JudgeAsk) {
  var JUDGE_WORDS = ask.words.JUDGE_WORDS;
  var LANGS = ["en", "fr", "es"], DOS = ["mark", "set", "group"], KEY = /^[A-Za-z0-9_~-]{1,60}$/, MOST = { rules: 100, conds: 20, then: 3, list: 60, text: 120, label: 60, name: 80 };
  // [op, what it fits (d a grouping, s a figure, m a date), what it takes (0, 1 or 2 values, "list", "src" another data source)]
  var OPS: Op[] = [["is", "dsm", 1], ["not", "dsm", 1], ["in", "d", "list"], ["out", "d", "list"], ["has", "d", 1], ["starts", "d", 1], ["ends", "d", 1], ["over", "s", 1], ["under", "s", 1], ["least", "s", 1], ["most", "s", 1], ["between", "sm", 2], ["before", "m", 1], ["after", "m", 1], ["empty", "dsm", 0], ["given", "dsm", 0], ["found", "d", "src"], ["lost", "d", "src"]];
  var BY: Record<string, Op> = {}, NEG: Record<string, string> = { not: "is", out: "in", given: "empty", lost: "found" }, KIND: Record<string, string> = { dim: "d", sum: "s", month: "m" }; OPS.forEach(function (o: any) { BY[o[0]] = o; });
  function has(o: object, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v: any): any[] { return Array.isArray(v) ? v : []; }
  function isObj(v: any): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v: any) { return JSON.parse(JSON.stringify(v)); }
  function text(v: any, n: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function fin(v: unknown): v is number { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function low(v: any): string { return String(v == null ? "" : v).toLowerCase().replace(/\s+/g, " ").trim(); }      // as a link compares two sources' values (`linked`, views/sheet.js)
  function lang(o: any): Lang { return o && LANGS.indexOf(o.lang) >= 0 ? o.lang : "en"; }
  function fill(s: any, m: Loose): string { return String(s).replace(/\{(\w)\}/g, function (x: any, k: any) { return has(m, k) ? m[k] : ""; }); }
  // a value as a person or a file wrote it: what is compared is never changed for the page's sake ("<30 days" stays "<30 days";
  // whoever draws it draws it as words). Only what cannot be seen goes, and spaces are made one, which no comparison counts
  function said(v: any): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim(); }
  function two(n: number): string { return (n < 10 ? "0" : "") + n; }
  // a day as a spreadsheet counts it worked out with no clock; a month is its first day to its last
  function dayNo(y: number, m: number, d: number): number { if (m <= 2) y--; var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1; return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy - 719468 + 25569; }
  function iso(n: number): string {
    var z = n - 25569 + 719468, era = Math.floor(z / 146097), doe = z - era * 146097, yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
    var doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100)), mp = Math.floor((5 * doy + 2) / 153), d = doy - Math.floor((153 * mp + 2) / 5) + 1, m = mp < 10 ? mp + 3 : mp - 9;
    return (yoe + era * 400 + (m <= 2 ? 1 : 0)) + "-" + two(m) + "-" + two(d);
  }
  function span(v: unknown, open?: boolean): [number, number] | null {
    var m = (open ? /^(\d{4})-(\d{2})(?:-(\d{2}))?/ : /^(\d{4})-(\d{2})(?:-(\d{2}))?$/).exec(String(v == null ? "" : v).trim()); if (!m) return null;
    var y = +m[1], mo = +m[2]; if (mo < 1 || mo > 12) return null;
    var a: any = dayNo(y, mo, 1), z = (mo === 12 ? dayNo(y + 1, 1, 1) : dayNo(y, mo + 1, 1)) - 1, d = m[3] ? a + (+m[3]) - 1 : 0;
    return !m[3] ? [a, z] : d < a || d > z ? null : [d, d];
  }
  // a figure as a language writes it, and read back: 10,000.5 (en), 10 000,5 (fr), 10.000,5 (es); what could be two figures is none
  function num(v: any, l: Lang): string {
    if (!fin(v)) return ""; var s = String(Math.abs(v)); if (/e/.test(s)) return String(v);
    var p = s.split("."); return (v < 0 ? "-" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, JUDGE_WORDS[l].sep[0]) + (p[1] ? JUDGE_WORDS[l].sep[1] + p[1] : "");
  }
  function unnum(t: any, l: Lang): number | null {
    var s = String(t == null ? "" : t).replace(/[\s\u00a0\u202f]/g, ""), neg = /^[-\u2212]/.test(s), th = JUDGE_WORDS[l].sep[0], de = JUDGE_WORDS[l].sep[1]; if (neg || s.charAt(0) === "+") s = s.slice(1);
    var p = s.split(de), a: any = p[0], n: any; if (!s || p.length > 2) return null;
    if (p.length === 1 && th !== "." && /^\d+\.\d+$/.test(a)) n = +a;
    else {
      if (th !== " " && a.indexOf(th) >= 0) { if (!new RegExp("^\\d{1,3}(\\" + th + "\\d{3})+$").test(a)) return null; a = a.split(th).join(""); }
      if (!/^\d+$/.test(a) || (p.length === 2 && !/^\d+$/.test(p[1]))) return null;
      n = +(a + (p.length === 2 ? "." + p[1] : ""));
    }
    return fin(n) ? (neg ? -n : n) : null;
  }

  // ---- the columns a sentence and a run know: this source's and those of the sources it can be joined with
  function heads(id: any, title?: any, T?: any) {
    var S = ask.sources(), h = S.heads(id == null ? "" : id, title, isObj(T) ? T : {});
    h.cols.forEach(function (c: any) { if (c.kind === "dim" && S.dayAt(T, c.key) >= 0) c.kind = "month"; });      // a date with its days is asked as a date
    return h;
  }
  function lite(o: any, T?: any) {
    o = o || {}; var meIn = isObj(o.me) ? o.me : {}, me = Array.isArray(meIn.cols) ? { id: String(meIn.id == null ? "" : meIn.id), title: text(meIn.title, 120), cols: meIn.cols } : T ? heads(meIn.id, meIn.title, T) : null, tabs = Object.create(null), hs: any[] = [], offers = Object.create(null), mine = Object.create(null);      // keyed by what a file or a kept value names: "constructor" is a name like any other
    list(o.others).forEach(function (x: any) {
      if (!isObj(x) || !KEY.test(String(x.id)) || has(tabs, String(x.id)) || (me && String(x.id) === me.id)) return; var tab = isObj(x.table) ? x.table : null;
      var h = Array.isArray(x.cols) ? { id: String(x.id), title: text(x.title, 120), cols: x.cols } : tab ? heads(x.id, x.title, tab) : null; if (!h) return;
      var by = Object.create(null); h.cols.forEach(function (c: any) { if (isObj(c)) by[c.key] = c; }); tabs[h.id] = { heads: h, table: tab, by: by }; hs.push(h);
    });
    if (me) { me.cols.forEach(function (c: any) { if (isObj(c)) mine[c.key] = c; }); ask.sources().linkable(me, hs).offers.forEach(function (f: any) { offers[f.id] = f; }); }
    return { me: me, mine: mine, tabs: tabs, hs: hs, offers: offers, W: JUDGE_WORDS[lang(o)], l: lang(o) };
  }
  // A condition's pair of columns is values (`col` or `by` here, `to` there); what may be joined is the offer alone (`lite`, the one
  // place that asks the one rule of links): a pair that is not offered is refused in words, and another offer needs no other rule
  function pairOf(L: any, src: any, a?: any, b?: any) { var f: any = L.offers[src], on = f ? f.on : []; return on.filter(function (p: any) { return (!a || p.a === a) && (!b || p.b === b); })[0] || null; }
  // the other side in words: its source, and its column where that stands under another header
  function there(L: any, src: any, mine?: any, to?: any) { var t = L.tabs[src], x = t && to ? t.by[to] : null; return !t ? String(src) : t.heads.title + (x && ask.sources().header(x.label) !== ask.sources().header(mine || "") ? L.W.dot + x.label : ""); }
  function linked(c: any) { return !!c.src && BY[c.op][2] !== "src"; }
  // what a condition's column is, by the heads: { k: "d" | "s" | "m" | "", label } or a reason it cannot be asked
  function colOf(L: any, c: any) {
    if (linked(c)) {
      var p = pairOf(L, c.src, c.by, c.to), t = L.tabs[c.src]; var x = t ? t.by[c.col] : null;
      if (!p) return { why: "link", a: (L.mine[c.by] || {}).label || (x ? x.label : c.col), b: there(L, c.src, (L.mine[c.by] || {}).label, c.to), label: x ? t.heads.title + L.W.dot + x.label : "" }; return x && KIND[x.kind] ? { k: KIND[x.kind], label: t.heads.title + L.W.dot + x.label, own: x.label } : { why: "gone" };
    }
    var m = L.mine[c.col]; if (!m || !KIND[m.kind]) return { why: "gone" };
    if (BY[c.op][2] === "src" && c.src && !pairOf(L, c.src, c.col, c.to)) return { why: "link", a: m.label, b: there(L, c.src, m.label, c.to), label: m.label };
    return { k: KIND[m.kind], label: m.label };
  }
  function fits(c: any, k?: any): string {      // "" or what is missing of a condition on a column of kind k
    var op = BY[c.op], takes = op[2]; if (op[1].indexOf(k) < 0) return "fit";
    if (takes === "src") return c.src ? "" : "value";
    if (takes === "list") return list(c.list).length ? "" : "value";
    if (takes === 0) return "";
    var ok = function (v: any) { return k === "s" ? fin(v) : k === "m" ? !!span(v) : v !== "" && v != null; };
    return ok(c.v) && (takes === 1 || ok(c.v2)) ? "" : "value";
  }
  // what of a rule handed in would not be kept as it stands: a limit passed, a third level of groups, a part that cannot be read.
  // It is said in words at the moment the rule is made (`why`, so `keep`, `tryOn` and `read`); nothing is ever cut in silence
  function over(d: any): any {
    d = isObj(d) ? d : {}; var n = 0, ok = 0, junk = false, big = false, long: any = null, then = 0, w = d.when;
    var len = function (v: any, most: any) { if (typeof v !== "string" || long) return; v = said(v); if (v.length > most) long = { why: "long", a: v.slice(0, 30) + "\u2026", n: most }; };
    var walk = function (x: any) {
      if (isObj(x) && Array.isArray(x.of)) { x.of.forEach(walk); return; }
      n++; if (!ask.cond(x, true)) { junk = true; return; } ok++;
      len(x.v, MOST.text); len(x.v2, MOST.text); if (Array.isArray(x.list)) { x.list.forEach(function (v: any) { len(v, MOST.text); }); if (ask.texts(x.list, 1e9, true).length > MOST.list) big = true; }
    };
    if (isObj(w) && !Array.isArray(w.of) && w.op) w = { of: [w] };
    if (isObj(w) && Array.isArray(w.of)) walk(w);
    list(d.then).forEach(function (x: any) { if (!isObj(x) || DOS.indexOf(x.do) < 0) { junk = true; return; } then++; len(x.as, MOST.label); len(x.col, MOST.label); len(x.v, MOST.text); });
    len(d.name, MOST.name);
    return long || (n > MOST.conds ? { why: "conds", n: MOST.conds } : big ? { why: "list", n: MOST.list } : then > MOST.then ? { why: "results", n: MOST.then } : junk ? { why: "junk" } : ask.levels(ask.tree(w, true)) > 2 ? { why: "deep" } : null);
  }
  function why(d: any, o?: any): string {
    o = o || {}; var r = ask.loose(d, o.set), L = lite(o), W = L.W, cs = ask.flat(r.when), i: any, c: any, k: any, y: any, seen = Object.create(null), taken = Object.create(null), mine = Object.create(null), x: any, h: any, label: any, ov = over(d);
    if (ov) return fill(W.why[ov.why], ov);
    if (!cs.length) return W.why.none;
    for (i = 0; i < cs.length; i++) {
      c = cs[i]; k = L.me ? colOf(L, c) : { k: "", label: c.col };
      if (k.why) return fill(W.why[k.why], k);
      y = k.k ? fits(c, k.k) : BY[c.op][2] === "src" && !c.src ? "value" : (BY[c.op][2] === 1 && c.v === "") || (BY[c.op][2] === 2 && (c.v === "" || c.v2 === "")) || (BY[c.op][2] === "list" && !c.list.length) ? "value" : "";
      if (y) return fill(W.why[y], { a: k.label, b: W.op[c.op] });
    }
    if (!r.then.length) return W.why.result;
    if (L.me) L.me.cols.forEach(function (m: any) { if (isObj(m)) taken[ask.sources().header(m.label)] = m.label; });
    list(isObj(o.set) ? ask.clean(o.set).cols : null).forEach(function (m: any) { mine[ask.sources().header(m.label)] = m; });
    for (i = 0; i < r.then.length; i++) {
      x = r.then[i]; label = x.do === "mark" ? x.as : x.do === "set" ? x.col : ""; h = x.do === "group" ? "\u0001group" : ask.sources().header(label);
      if (x.do !== "group" && !h) return W.why.name;
      if (x.do !== "mark" && x.v === "") return fill(W.why.value, { a: x.do === "set" ? label : W.does.group });
      if (seen[h]) return W.why.twice; seen[h] = 1;
      if (x.do !== "group" && (taken[h] || (mine[h] && mine[h].by !== x.do))) return fill(W.why.taken, { a: taken[h] || mine[h].label });
    }
    return "";
  }
  function keep(set: any, d: any, o?: any): { set: any; id: string; why: string } {
    o = o || {}; var s = ask.clean(set), W = JUDGE_WORDS[lang(o)], y = why(d, { lang: o.lang, me: o.me, others: o.others, set: s }); if (y) return { set: s, id: "", why: y };
    var r = ask.loose(d, s), L = lite(o), by = Object.create(null), taken = Object.create(null), was = s.list.filter(function (x: any) { return x.id === r.id; })[0] || null, then: any[] = [];
    s.cols.forEach(function (c: any) { by[ask.sources().header(c.label)] = c; }); list(isObj(o.me) ? o.me.cols : null).forEach(function (m: any) { if (isObj(m)) taken[ask.sources().header(m.label)] = 1; });
    ask.flat(r.when).forEach(function (c: any) { var p = !c.src || !L.me ? null : linked(c) ? pairOf(L, c.src, c.by, c.to) : pairOf(L, c.src, c.col, c.to); if (!p) return; c.to = p.b; if (linked(c)) c.by = p.a; });      // the pair it was offered is kept with it
    if (!was && s.list.length >= MOST.rules) return { set: s, id: "", why: fill(W.why.rules, { n: MOST.rules }) };
    var others = function (key: any) { return s.list.some(function (x: any) { return x !== was && x.then.some(function (t: any) { return t.to === key; }); }); };
    // first every result whose column is there by its header; only then a column for the others, so that a new name never takes
    // the column another result of the same rule writes
    var found = r.then.map(function (x: any) { return x.do === "group" ? s.cols.filter(function (c: any) { return c.by === "group"; })[0] || null : by[ask.sources().header(x.do === "mark" ? x.as : x.col)] || null; }), claimed: Loose = {};
    found.forEach(function (c: any) { if (c) claimed[c.key] = 1; });
    r.then.forEach(function (x: any, i: any) {
      var label = x.do === "mark" ? x.as : x.do === "set" ? x.col : W.group, col: any = found[i], old = was && was.then[i] && was.then[i].do === x.do ? s.cols.filter(function (c: any) { return c.key === was.then[i].to; })[0] : null, k: any = 1;
      if (x.do === "group" && !col) while (taken[ask.sources().header(label)] || by[ask.sources().header(label)]) label = W.group + " " + (++k);
      if (!col && old && !claimed[old.key] && !others(old.key)) { delete by[ask.sources().header(old.label)]; old.label = label; col = old; }      // its own column under a new name, written by this result alone, keeps its key
      if (!col) { col = { key: "r" + (++s.n), label: label, by: x.do }; s.cols.push(col); }
      by[ask.sources().header(col.label)] = col; claimed[col.key] = 1; if (x.do === "group") found = found.map(function (c: any, j: any) { return r.then[j].do === "group" ? col : c; });
      then.push(x.do === "mark" ? { do: "mark", to: col.key } : { do: x.do, to: col.key, v: x.v });
    });
    var out: any = { id: was ? was.id : "u" + (++s.n), name: r.name, when: r.when, then: then }, kept: any, got: any; if (r.off) out.off = 1;
    if (was) s.list[s.list.indexOf(was)] = out; else s.list.push(out);
    kept = ask.clean(s); got = kept.list.filter(function (x: any) { return x.id === out.id; })[0];
    if (!got || got.then.length !== r.then.length || ask.flat(got.when).length !== ask.flat(r.when).length) return { set: ask.clean(set), id: "", why: W.why.junk };      // never kept in part
    return { set: kept, id: out.id, why: "" };
  }
  function draft(set: any, id: any) { var s = ask.clean(set), r = s.list.filter(function (x: any) { return x.id === id; })[0]; return r ? ask.loose(r, s) : null; }
  function drop(set: any, id: any) { var s = ask.clean(set); s.list = s.list.filter(function (x: any) { return x.id !== id; }); return ask.clean(s); }
  function move(set: any, id: any, at: any) { var s = ask.clean(set), i = -1; s.list.forEach(function (x: any, j: any) { if (x.id === id) i = j; }); if (i < 0) return s; var r = s.list.splice(i, 1)[0]; s.list.splice(Math.max(0, Math.min(s.list.length, Math.floor(+at) || 0)), 0, r); return s; }
  function turn(set: any, id: any, on: any) { var s = ask.clean(set); s.list.forEach(function (x: any) { if (x.id !== id) return; if (on) delete x.off; else x.off = 1; }); return s; }
  function rename(set: any, key: any, label: any, o?: any): { set: any; why: string } {
    o = o || {}; var s = ask.clean(set), W = JUDGE_WORDS[lang(o)], t = ask.sources().tidy(label), h = ask.sources().header(t), c = s.cols.filter(function (x: any) { return x.key === key; })[0], hit: any; if (!c) return { set: s, why: "" };
    if (!h) return { set: s, why: W.why.name };
    if (said(label).length > MOST.label) return { set: s, why: fill(W.why.long, { a: said(label).slice(0, 30) + "\u2026", n: MOST.label }) };
    hit = s.cols.filter(function (x: any) { return x !== c && ask.sources().header(x.label) === h; })[0] || list(isObj(o.me) ? o.me.cols : null).filter(function (m: any) { return isObj(m) && ask.sources().header(m.label) === h; })[0];
    if (hit) return { set: s, why: fill(W.why.taken, { a: hit.label }) };
    c.label = t; return { set: s, why: "" };
  }

  // ---- reading a table: one column's cells, by what the column is
  function reader(T: any, key: any) {
    var cols = list(T.cols), rows = list(T.rows), at = T.at && has(T.at, key) ? T.at[key] : cols.indexOf(key), own: any = T.vals && has(T.vals, key) ? list(T.vals[key]) : null; if (at < 0 && !own) return null;
    var names: any = T.dims && has(T.dims, key) && Array.isArray(T.dims[key]) ? T.dims[key] : null, mon: any = !!T.month && key === T.month, months = mon && Array.isArray(T.months) ? T.months : null;
    var fig = !names && !mon && (list(T.sums).indexOf(key) >= 0 || !!own), day: any = own || fig || !ask.sources() ? -1 : ask.sources().dayAt(T, key), kind = mon || (names && day >= 0) ? "m" : names ? "d" : fig ? "s" : ""; if (!kind) return null;
    var cell = function (i: any) { var v = own ? own[i] : rows[i] ? rows[i][at] : null; return Array.isArray(v) ? v[0] : v; };
    var ix = function (i: any) { var v = cell(i); return typeof v === "number" && v >= 0 && v < names.length ? v : -1; };
    var when = function (i: any) {
      var d = day >= 0 && rows[i] ? rows[i][day] : null, v: any; if (fin(d)) { d = Math.floor(d); return [d, d]; }
      v = cell(i); if (months) v = typeof v === "number" ? months[v] : v; else if (names) v = typeof v === "number" ? names[v] : null;
      return span(v, true);
    };
    return { key: key, kind: kind, names: names, n: rows.length, ix: ix, when: when, fig: function (i: any) { var v = cell(i); return fin(v) ? v : null; },
      show: function (i: any) { var x: any; if (kind === "s") return this.fig(i); if (kind === "d") { x = ix(i); return x < 0 ? "" : String(names[x] == null ? "" : names[x]); } x = when(i); return !x ? "" : x[0] === x[1] ? iso(x[0]) : iso(x[0]).slice(0, 7); } };
  }
  // a condition on a column of the table itself -> { fn(i), blank (what a row with no cell answers), of(v) (a figure's answer), rd } | { why }
  function local(T: any, c: any, emp?: any) {
    var rd: any = reader(T, c.col), op = BY[c.op], neg = has(NEG, c.op), base = neg ? NEG[c.op] : c.op, y: any, pos: any, blank: any, lv: any, set: Loose = {}, a: any, b: any;
    if (!rd) return { why: "gone" };
    y = fits(c, rd.kind); if (y) return { why: y, b: c.op };
    blank = (base === "empty") !== neg;
    if (rd.kind === "d") {
      lv = low(c.v); list(c.list).forEach(function (x: any) { set["k" + low(x)] = 1; });
      var ok = rd.names.map(function (nm: any) {
        nm = String(nm == null ? "" : nm); var said = emp ? !emp(nm) : nm.trim() !== "", t = low(nm);
        var p = base === "empty" ? !said : base === "is" ? t === lv : base === "in" ? set["k" + t] === 1 : base === "has" ? t.indexOf(lv) >= 0 : base === "starts" ? t.slice(0, lv.length) === lv : t.slice(t.length - lv.length) === lv;
        return p !== neg;
      });
      return { rd: rd, blank: blank, fn: function (i: any) { var x = rd.ix(i); return x < 0 ? blank : ok[x]; } };
    }
    if (rd.kind === "s") {
      a = c.v; b = c.v2;
      pos = base === "empty" ? function () { return false; } : base === "is" ? function (v: any) { return v === a; } : base === "over" ? function (v: any) { return v > a; } : base === "under" ? function (v: any) { return v < a; } : base === "least" ? function (v: any) { return v >= a; } : base === "most" ? function (v: any) { return v <= a; } : function (v: any) { return v >= a && v <= b; };
      var of = function (v: any) { return (v === null ? base === "empty" : pos(v)) !== neg; };
      return { rd: rd, blank: blank, of: of, fn: function (i: any) { return of(rd.fig(i)); } };
    }
    a = span(c.v); b = span(c.v2);
    pos = base === "empty" ? function () { return false; } : base === "is" ? function (r: any) { return r[0] >= a[0] && r[1] <= a[1]; } : base === "before" ? function (r: any) { return r[1] < a[0]; } : base === "after" ? function (r: any) { return r[0] > a[1]; } : function (r: any) { return r[0] >= a[0] && r[1] <= b[1]; };
    return { rd: rd, blank: blank, fn: function (i: any) { var r = rd.when(i); return (r === null ? base === "empty" : pos(r)) !== neg; } };
  }
  // the other source of a pair, walked once a pair and column: the values it holds, each value's first row, each value's figures added up
  function far(ctx: any, src: any, bKey: any, figKey?: any) {
    var id = src + "\u0001" + bKey + "\u0001" + (figKey || ""), got = ctx.cache[id]; if (got) return got;
    var tab = ctx.L.tabs[src], T = tab && tab.table, rb: any = T ? reader(T, bKey) : null, rf = T && figKey ? reader(T, figKey) : null; if (!rb || rb.kind !== "d" || (figKey && !rf)) return null;
    var keys = rb.names.map(function (nm: any) { nm = String(nm == null ? "" : nm); return (ctx.emp ? ctx.emp(nm) : nm.trim() === "") ? null : low(nm); }), first = new Map(), sum = new Map(), i: any, x: any, k: any, v: any;
    for (i = 0; i < rb.n; i++) { x = rb.ix(i); k = x < 0 ? null : keys[x]; if (k === null) continue; if (!first.has(k)) first.set(k, i); if (rf) { v = rf.fig(i); if (v !== null) sum.set(k, (sum.get(k) || 0) + v); } }
    return (ctx.cache[id] = { first: first, sum: sum, T: T });
  }
  function compile(c: any, ctx: any) {
    var L = ctx.L, T = ctx.T, emp = ctx.emp, p: any, ra: any, F: any, keys: any, ok: any, inner: any, neg: any, blank: any;
    var mine = function (nm: any) { nm = String(nm == null ? "" : nm); return (emp ? emp(nm) : nm.trim() === "") ? null : low(nm); };
    var seen = function (id: any, label: any, show: any) { if (!ctx.reads.some(function (r: any) { return r.id === id; })) ctx.reads.push({ id: id, label: label, show: show }); };
    if (BY[c.op][2] === "src") {
      ra = reader(T, c.col); if (!ra) return { why: "gone" }; if (ra.kind !== "d") return { why: "fit", a: (L.mine[c.col] || {}).label || c.col, b: c.op };
      p = pairOf(L, c.src, c.col, c.to); F = p ? far(ctx, c.src, p.b) : null; if (!F) return { why: "link", a: (L.mine[c.col] || {}).label || c.col, b: there(L, c.src, (L.mine[c.col] || {}).label, c.to) };
      neg = c.op === "lost"; ok = ra.names.map(function (nm: any) { var k: any = mine(nm); return (k !== null && F.first.has(k)) !== neg; });
      seen(c.col, (L.mine[c.col] || {}).label || c.col, function (i: any) { return ra.show(i); });
      return { fn: function (i: any) { var x = ra.ix(i); return x < 0 ? neg : ok[x]; } };
    }
    if (linked(c)) {
      p = pairOf(L, c.src, c.by, c.to); ra = p ? reader(T, p.a) : null; F = p && ra && ra.kind === "d" ? far(ctx, c.src, p.b) : null; if (!F) return { why: "link", a: (L.mine[c.by] || {}).label || c.col, b: there(L, c.src, (L.mine[c.by] || {}).label, c.to) };
      inner = local(F.T, c, emp); if (inner.why) return { why: inner.why, a: colOf(L, c).label || c.col, b: c.op };
      keys = ra.names.map(mine); var label = colOf(L, c).label || c.col, id = c.src + "\u0001" + p.a + "\u0001" + c.col;
      if (inner.rd.kind === "s") {
        F = far(ctx, c.src, p.b, c.col); var tot = keys.map(function (k: any) { return k !== null && F.sum.has(k) ? F.sum.get(k) : null; });
        ok = tot.map(inner.of); blank = inner.of(null); seen(id, label, function (i: any) { var x = ra.ix(i); return x < 0 ? null : tot[x]; });
      } else {
        var row = keys.map(function (k: any) { return k !== null && F.first.has(k) ? F.first.get(k) : -1; });
        ok = row.map(function (j: any) { return j < 0 ? inner.blank : inner.fn(j); }); blank = inner.blank; seen(id, label, function (i: any) { var x = ra.ix(i); return x < 0 || row[x] < 0 ? "" : inner.rd.show(row[x]); });
      }
      return { fn: function (i: any) { var x = ra.ix(i); return x < 0 ? blank : ok[x]; } };
    }
    inner = local(T, c, emp); if (inner.why) return { why: inner.why, a: (L.mine[c.col] || {}).label || c.col, b: c.op };
    seen(c.col, (L.mine[c.col] || {}).label || c.col, function (i: any) { return inner.rd.show(i); });
    return inner;
  }
  function build(node: any, ctx: any) {
    var parts: any[] = [], i: any, b: any, n: any, bad = null;
    if (!node.of) return compile(node, ctx);
    for (i = 0; i < node.of.length; i++) { b = build(node.of[i], ctx); if (b.why) { bad = bad || b; continue; } parts.push(b.fn); }
    if (bad) return bad; n = parts.length;
    if (n === 1) return { fn: parts[0] };
    return { fn: node.join === "or" ? function (r: any) { for (var j = 0; j < n; j++) if (parts[j](r)) return true; return false; } : function (r: any) { for (var j = 0; j < n; j++) if (!parts[j](r)) return false; return true; } };
  }
  function context(T: any, o: any) { return { T: T, L: lite(o, T), cache: {}, reads: [], emp: ask.empty() }; }
  function sayWhy(b: any, W: any): string { return fill(W.why[b.why] || "", { a: b.a || "", b: has(W.op, String(b.b)) ? W.op[b.b] : b.b || "" }); }

  // ---- the rules run over a table, in their order
  function run(T: any, set: any, o?: any): Result {
    T = isObj(T) ? T : {}; o = o || {}; var s = ask.clean(set), n = list(T.rows).length, ctx = context(T, o), W = ctx.L.W, cols: Loose = {}, rules: any[] = [];
    s.cols.forEach(function (c: any) { cols[c.key] = { key: c.key, label: c.label, by: c.by, w: typeof Int32Array === "function" ? new Int32Array(n) : null, vs: [], at: {}, n: 0, rules: [] }; if (!cols[c.key].w) { cols[c.key].w = []; for (var i = 0; i < n; i++) cols[c.key].w.push(0); } });
    s.list.forEach(function (r: any) {
      if (r.off) { rules.push({ id: r.id, off: true, n: 0, wrote: {}, why: "" }); return; }
      var b: any = build(r.when, ctx), wrote: Loose = {}, hit = 0, i: any, j: any, t: any; if (b.why) { rules.push({ id: r.id, off: false, n: 0, wrote: {}, why: sayWhy(b, W) }); return; }
      var tg = r.then.map(function (x: any) {
        var c = cols[x.to], k: any = (typeof x.v) + ":" + (x.do === "mark" ? "" : x.v); c.rules.push(r.id); wrote[x.to] = 0;
        if (!has(c.at, k)) { c.vs.push(x.do === "mark" ? 1 : x.v); c.at[k] = c.vs.length; }
        return { c: c, v: c.at[k] };
      });
      for (i = 0; i < n; i++) if (b.fn(i)) { hit++; for (j = 0; j < tg.length; j++) { t = tg[j]; if (t.c.w[i] === 0) { t.c.w[i] = t.v; wrote[t.c.key]++; t.c.n++; } } }
      rules.push({ id: r.id, off: false, n: hit, wrote: wrote, why: "" });
    });
    return { n: n, rules: rules, cols: s.cols.map(function (k: any) {
      var c = cols[k.key], out: any = { key: c.key, label: c.label, by: c.by, kind: "dim", n: c.n, rules: c.rules }, i: any, vals = new Array(n), figs = c.by === "set" && c.vs.length > 0 && c.vs.every(fin);
      if (figs) { out.kind = "sum"; for (i = 0; i < n; i++) vals[i] = c.w[i] ? c.vs[c.w[i] - 1] : null; }
      else if (c.by === "mark") { out.names = [text(o.no, 60) || W.no, text(o.yes, 60) || W.yes]; for (i = 0; i < n; i++) vals[i] = c.w[i]; }
      else { var ix = [0], seen: Loose = {}; out.names = [""]; c.vs.forEach(function (v: any) { var t = "k" + v; if (!has(seen, t)) { seen[t] = out.names.length; out.names.push(String(v)); } ix.push(seen[t]); }); for (i = 0; i < n; i++) vals[i] = ix[c.w[i]]; }      // 5 and "5" are one name
      out.vals = vals; return out;
    }) };
  }
  // a rule tried before it is kept: how many rows, the first three with what its conditions read, what it adds
  function tryOn(T: any, set: any, d: any, o?: any) {
    T = isObj(T) ? T : {}; o = o || {}; var s = ask.clean(set), n = list(T.rows).length, ctx = context(T, o), out: any = { n: 0, of: n, eg: [], adds: [], why: "" }, r = ask.loose(d, s), i: any;
    out.why = why(d, { lang: o.lang, me: ctx.L.me, others: ctx.L.hs, set: s }); if (out.why) return out;
    var b: any = build(ask.tree(r.when), ctx); if (b.why) { out.why = sayWhy(b, ctx.L.W); return out; }
    for (i = 0; i < n; i++) if (b.fn(i)) { out.n++; if (out.eg.length < 3) out.eg.push({ row: i, cells: ctx.reads.map(function (x: any) { return { id: x.id, label: x.label, v: x.show(i) }; }) }); }
    r.then.forEach(function (x: any) {
      var label = x.do === "mark" ? x.as : x.do === "set" ? x.col : "", c = x.do === "group" ? s.cols.filter(function (k: any) { return k.by === "group"; })[0] : s.cols.filter(function (k: any) { return ask.sources().header(k.label) === ask.sources().header(label); })[0];
      out.adds.push({ label: c ? c.label : label || ctx.L.W.group, by: x.do, fresh: !c });
    });
    return out;
  }
  function line(t: any, o?: any) {
    o = o || {}; var W = JUDGE_WORDS[lang(o)], l = lang(o), count = typeof o.count === "function" ? o.count : function (n: any) { return num(n, l); }; if (!isObj(t) || t.why) return isObj(t) ? String(t.why) : "";
    var out: any = [t.n === 0 ? W.tried.n0 : t.n === 1 ? W.tried.n1 : fill(W.tried.n, { n: count(t.n) })];
    list(t.adds).forEach(function (a: any) { out.push(fill(!a.fresh ? W.tried.into : a.by === "mark" ? W.tried.mark : W.tried.add, { a: a.label, y: text(o.yes, 60) || W.yes, x: text(o.no, 60) || W.no })); });
    return out.join(" ");
  }

  // ---- a rule as a sentence of chosen words, both ways
  function stems(s: string): string[] { return ask.phrase().words(s).map(function (w: any) { return w.s; }); }
  var LEX: Loose = {};
  function lex(l: Lang) { var W = JUDGE_WORDS[l]; return LEX[l] || (LEX[l] = { and: stems(W.and), or: stems(W.or), then: stems(W.then), when: stems(W.when), to: stems(W.to), by: stems(W.by), ops: OPS.map(function (p: any) { return { s: stems(W.op[p[0]]), op: p[0] }; }), dos: DOS.map(function (k: any) { return { s: stems(W.does[k]), k: k }; }) }); }
  var QUOTED = /^"((?:[^"]|"")*)"$/;
  function unq(s: any) { var m = QUOTED.exec(s); return m ? m[1].replace(/""/g, "\"") : s; }
  // a value as the sentence writes it: in quotes where its own words could be read as the sentence's ("Not started" after "is", a
  // name that holds "and", a bracket, a comma), so that every sentence said is read back as the very rule
  function written(v: any, l: any, op?: any, where?: any): string {
    v = String(v); var X = lex(l), vs = stems(v), os = op ? X.ops.filter(function (o: any) { return o.op === op; })[0].s : null;
    var risky = !vs.length || /["(),;]|^:/.test(v) || vs.some(function (s: any) { return s === X.and[0] || s === X.or[0] || (where === "c" && s === X.then[0]) || (where === "to" && s === X.to[0]); })
      || (!!os && X.ops.some(function (o: any) { return o.s.length > os.length && o.s[os.length] === vs[0] && o.s.slice(0, os.length).join(" ") === os.join(" "); })) || (where === "v" && unnum(v, l) !== null);
    return risky ? "\"" + v.replace(/"/g, "\"\"") + "\"" : v;
  }
  function at(t: any, path: any) { var n = t, p = String(path).split("."), i: any; if (path === "") return t; for (i = 0; i < p.length; i++) { if (!n || !n.of || !/^\d+$/.test(p[i])) return null; n = n.of[+p[i]]; } return n || null; }
  function shown(c: any, v: any, k: any, L: any, o: any): string { return v === "" || v == null ? "\u2026" : fin(v) ? (typeof o.figure === "function" ? String(o.figure(c.col, v)) : num(v, L.l)) : k === "m" ? String(v) : written(v, L.l, c.op, "c"); }
  function say(d: any, o?: any) {
    o = o || {}; var r = ask.loose(d, o.set), L = lite(o), W: any = L.W, a: any = [{ t: W.when + " " }], b: any = [{ t: W.then + " " }];
    function one(c: any, path: any) {
      var k: any = L.me ? colOf(L, c) : {}, label = k.label || c.col, takes = BY[c.op][2], col: any = { part: "c:" + path + ":col", id: c.col, t: label }, p: any;
      if (linked(c)) { col.ref = c.src; p = L.offers[c.src]; if (c.by && p && p.on.length > 1 && L.mine[c.by]) col.t += " " + W.by + " " + L.mine[c.by].label; }
      a.push(col, { t: " " }, { part: "c:" + path + ":op", id: c.op, t: W.op[c.op] }); if (takes === 0) return;
      a.push({ t: " " });
      if (takes === "src") { p = { part: "c:" + path + ":v", id: c.src || "", t: c.src ? there(L, c.src, k.label, c.to) : "\u2026" }; if (c.to) p.ref = c.to; a.push(p); }
      else if (takes === "list") a.push({ part: "c:" + path + ":v", t: c.list.length ? c.list.map(function (v: any) { return written(v, L.l, c.op, "c"); }).join(", ") : "\u2026" });
      else { a.push({ part: "c:" + path + ":v", t: shown(c, c.v, k.k, L, o) }); if (takes === 2) a.push({ t: " " + W.and + " " }, { part: "c:" + path + ":v2", t: shown(c, c.v2, k.k, L, o) }); }
    }
    function grp(g: any, path: any) {
      g.of.forEach(function (x: any, i: any) {
        var p = path === "" ? String(i) : path + "." + i; if (i) a.push({ t: " " }, { part: "j:" + path, id: g.join, t: W[g.join] }, { t: " " });
        if (x.of) { a.push({ t: "(" }); grp(x, p); a.push({ t: ")" }); } else one(x, p);
      });
    }
    grp(r.when, "");
    r.then.forEach(function (x: any, i: any) {
      if (i) b.push({ t: " " + W.and + " " });
      b.push({ part: "t:" + i + ":do", id: x.do, t: W.does[x.do] }, { t: " " });
      if (x.do === "mark") b.push({ part: "t:" + i + ":as", t: x.as ? written(x.as, L.l, null, "t") : "\u2026" });
      else if (x.do === "set") b.push({ part: "t:" + i + ":col", t: x.col ? written(x.col, L.l, null, "to") : "\u2026" }, { t: " " + W.to + " " }, { part: "t:" + i + ":v", t: x.v === "" ? "\u2026" : fin(x.v) ? num(x.v, L.l) : written(x.v, L.l, null, "v") });
      else b.push({ part: "t:" + i + ":v", t: x.v ? written(x.v, L.l, null, "t") : "\u2026" });
    });
    var txt = function (ps: any) { return ps.map(function (p: any) { return p.t; }).join(""); };
    return { lines: [a, b], text: txt(a) + ", " + txt(b) };
  }
  // a condition's values made to fit what its column and its word take
  function refit(c: any, k: any) {
    var takes = BY[c.op][2], ok = function (v: any) { return k === "s" ? (fin(v) ? v : "") : k === "m" ? (span(v) ? v : "") : v == null || fin(v) ? "" : v; };
    if (takes === 1) { c.v = ok(c.v !== undefined && c.v !== "" ? c.v : list(c.list)[0]); delete c.v2; delete c.list; }
    else if (takes === 2) { c.v = ok(c.v); c.v2 = ok(c.v2); delete c.list; }
    else if (takes === "list") { c.list = list(c.list).length ? c.list : c.v !== undefined && c.v !== "" ? [String(c.v)] : []; delete c.v; delete c.v2; }
    else { delete c.v; delete c.v2; delete c.list; }
    if (takes !== "src" && !linked(c)) { delete c.src; delete c.by; delete c.to; }
    return c;
  }
  function choose(d: any, part: any, c: any, o?: any) {
    o = o || {}; var r = ask.loose(d, o.set), L = lite(o), id = typeof c === "string" || fin(c) ? c : isObj(c) ? c.id : undefined, ref = isObj(c) && c.ref != null ? String(c.ref) : "", typed = isObj(c) && typeof c.t === "string" ? c.t : null, m: any, x: any, k: any, v: any, f: any;
    var value = function (kind: any) { if (kind === "s") return fin(id) ? id : unnum(typed != null ? typed : id, L.l); v = said(typed != null ? typed : id); return kind === "m" ? (span(v) ? v : null) : v || null; };
    if ((m = /^c:([\d.]+):(col|op|v|v2)$/.exec(String(part)))) {
      x = at(r.when, m[1]); if (!x || x.of || !L.me) return null;
      if (m[2] === "col") {
        if (ref) { if (!pairOf(L, ref, null) || BY[x.op][2] === "src") { if (!pairOf(L, ref, null)) return null; x.op = "is"; } x.src = ref; x.col = String(id); delete x.by; delete x.to; }
        else { x.col = String(id); if (linked(x)) { delete x.src; delete x.by; delete x.to; } else if (x.src) { f = pairOf(L, x.src, x.col) ? x.src : (L.hs.filter(function (h: any) { return pairOf(L, h.id, x.col); })[0] || {}).id; if (f) { x.src = f; x.to = pairOf(L, f, x.col).b; } else { x.op = "is"; delete x.src; delete x.to; } } }
        k = colOf(L, x); if (k.why) return null; if (BY[x.op][1].indexOf(k.k) < 0) x.op = "is"; refit(x, k.k);
      } else if (m[2] === "op") {
        if (!has(BY, String(id))) return null; k = colOf(L, x); if (k.why && k.why !== "link") return null;
        if (BY[id][2] === "src") { if (linked(x)) return null; f = x.src && pairOf(L, x.src, x.col) ? x.src : (L.hs.filter(function (h: any) { return pairOf(L, h.id, x.col); })[0] || {}).id; if (!f) return null; x.src = f; x.to = pairOf(L, f, x.col).b; x.op = id; k = colOf(L, x); }
        else { if (BY[x.op][2] === "src") { delete x.src; delete x.to; } x.op = id; k = colOf(L, x); }
        if (k.why || BY[id][1].indexOf(k.k) < 0) return null; refit(x, k.k);
      } else {
        k = colOf(L, x); f = BY[x.op][2]; if (k.why && !(f === "src" && k.why === "link")) return null;
        if (f === "src") { v = m[2] === "v" ? pairOf(L, String(id), x.col, ref || null) : null; if (!v) return null; x.src = String(id); x.to = v.b; }
        else if (f === "list") { if (m[2] !== "v") return null; x.list = ask.texts(isObj(c) && Array.isArray(c.list) ? c.list : String(typed != null ? typed : id == null ? "" : id).split(","), 1e9, true); if (!x.list.length || x.list.length > MOST.list) return null; }
        else if (f === 0 || (m[2] === "v2" && f !== 2)) return null;
        else { v = value(k.k); if (v === null) return null; x[m[2]] = v; }
      }
    } else if ((m = /^j:([\d.]*)$/.exec(String(part)))) { x = at(r.when, m[1]); if (!x || !x.of || (id !== "and" && id !== "or")) return null; x.join = id; }
    else if ((m = /^t:(\d+):(do|as|col|v)$/.exec(String(part)))) {
      x = r.then[+m[1]]; if (!x) return null;
      if (m[2] === "do") {
        if (DOS.indexOf(id) < 0 || (id === "group" && r.then.some(function (y: any) { return y !== x && y.do === "group"; }))) return null;
        v = x.do === "mark" ? x.as : x.do === "set" ? x.col : ""; f = x.do === "mark" ? "" : x.v;
        r.then[+m[1]] = id === "mark" ? { do: "mark", as: v || (fin(f) ? "" : f) } : id === "set" ? { do: "set", col: v, v: f } : { do: "group", v: fin(f) ? String(f) : f || v };
      } else if (m[2] === "as" && x.do === "mark") { v = ask.named(typed != null ? typed : id); if (!v) return null; x.as = v; }
      else if (m[2] === "col" && x.do === "set") { v = ask.named(typed != null ? typed : id); if (!v) return null; x.col = v; }
      else if (m[2] === "v" && x.do !== "mark") { v = fin(id) ? id : typed != null && x.do === "set" && unnum(typed, L.l) !== null ? unnum(typed, L.l) : said(typed != null ? typed : id); if (v === "") return null; x.v = x.do === "group" ? String(v) : v; }
      else return null;
    } else return null;
    return ask.loose(r);
  }
  function choices(d: any, part: any, o?: any) {
    o = o || {}; var r = ask.loose(d, o.set), L = lite(o), W: any = L.W, out: any = [], m: any, x: any, ok = function (c: any) { return !!choose(r, part, c, o); }, s = isObj(o.set) ? ask.clean(o.set) : { cols: [], list: [] };
    if ((m = /^c:([\d.]+):(col|op|v|v2)$/.exec(String(part)))) {
      x = at(r.when, m[1]); if (!x || x.of || !L.me) return out;
      if (m[2] === "col") {
        L.me.cols.forEach(function (c: any) { if (isObj(c) && KIND[c.kind] && ok(c.key)) out.push({ id: c.key, t: c.label }); });
        L.hs.forEach(function (h: any) { if (pairOf(L, h.id, null)) h.cols.forEach(function (c: any) { if (isObj(c) && KIND[c.kind] && ok({ id: c.key, ref: h.id })) out.push({ id: c.key, ref: h.id, t: h.title + W.dot + c.label }); }); });
      } else if (m[2] === "op") OPS.forEach(function (p: any) { if (ok(p[0])) out.push({ id: p[0], t: W.op[p[0]] }); });
      else if (BY[x.op][2] === "src") L.hs.forEach(function (h: any) { (L.offers[h.id] ? L.offers[h.id].on : []).forEach(function (p: any) { if (p.a === x.col) out.push({ id: h.id, ref: p.b, t: there(L, h.id, (L.mine[x.col] || {}).label, p.b) }); }); });
      else if (!linked(x) && o.profile && o.profile.by && o.profile.by[x.col] && /^(is|not|in|out)$/.test(x.op)) list(o.profile.by[x.col].all).slice(0, MOST.list).forEach(function (t: any) { out.push({ id: String(t.name), t: String(t.name) }); });
    } else if (/^j:/.test(String(part))) ["and", "or"].forEach(function (j: any) { if (ok(j)) out.push({ id: j, t: W[j] }); });
    else if ((m = /^t:(\d+):(do|as|col|v)$/.exec(String(part)))) {
      x = r.then[+m[1]]; if (!x) return out;
      if (m[2] === "do") DOS.forEach(function (k: any) { if (ok(k)) out.push({ id: k, t: W.does[k] }); });
      else if (m[2] === "v" && x.do === "group") s.list.forEach(function (q: any) { q.then.forEach(function (t: any) { if (t.do === "group" && !out.some(function (y: any) { return y.id === t.v; })) out.push({ id: t.v, t: t.v }); }); });
      else if (m[2] !== "v") s.cols.forEach(function (c: any) { if (c.by === x.do && c.by !== "group") out.push({ id: c.label, t: c.label }); });
    }
    return out;
  }
  function firstCond(L: any) { var c = L.me ? L.me.cols.filter(function (x: any) { return isObj(x) && KIND[x.kind]; })[0] : null; return c ? refit({ col: c.key, op: "is" }, KIND[c.kind]) : null; }
  function blank(o?: any) { var c = firstCond(lite(o)); return ask.loose({ when: { join: "and", of: c ? [c] : [] }, then: [{ do: "mark", as: "" }] }); }
  function more(d: any, what: any, o?: any) {
    o = o || {}; var r = ask.loose(d, o.set), c = firstCond(lite(o));
    if (what === "t") { if (r.then.length >= MOST.then) return null; r.then.push({ do: "mark", as: "" }); return r; }
    if (!c || ask.flat(r.when).length >= MOST.conds) return null;
    r.when.of.push(what === "g" ? { join: r.when.join === "and" ? "or" : "and", of: [c] } : c); return ask.loose(r);
  }
  function less(d: any, part: any, o?: any) {
    var r = ask.loose(d, o && o.set), m: any, p: any, g: any;
    if ((m = /^t:(\d+)/.exec(String(part)))) { if (!r.then[+m[1]]) return null; r.then.splice(+m[1], 1); return r; }
    if (!(m = /^c:([\d.]+)/.exec(String(part))) || !at(r.when, m[1])) return null;
    p = m[1].split("."); g = p.length > 1 ? at(r.when, p.slice(0, -1).join(".")) : r.when; g.of.splice(+p[p.length - 1], 1); return ask.loose(r);
  }
  // a sentence read back into a rule: the phrase reader's words and stems, the longest name wins at each place
  function read(txt: any, o?: any): ReadRule {
    o = o || {}; txt = String(txt == null ? "" : txt); var PH: any = ask.phrase(), L = lite(o), W = L.W, X = lex(L.l), ws = PH.words(txt), not: any[] = [], st = stems, qs: any[] = [], QRE = /"((?:[^"]|"")*)"/g, qm: any;
    // a value in quotes is one word of the sentence, never read as the sentence's own
    while ((qm = QRE.exec(txt))) qs.push({ t: qm[0], s: "\u0001" + qs.length, at: qm.index, end: QRE.lastIndex });
    if (qs.length) ws = ws.filter(function (w: any) { return !qs.some(function (q: any) { return w.at >= q.at && w.end <= q.end; }); }).concat(qs).sort(function (a: any, b: any) { return a.at - b.at; });
    var hit = function (p: any, a: any) { if (!a.length || p + a.length > ws.length) return false; for (var i = 0; i < a.length; i++) if (ws[p + i].s !== a[i]) return false; return true; };
    var best = function (p: any, es: any) { var b: any = null; es.forEach(function (e: any) { if (hit(p, e.s) && (!b || e.s.length > b.s.length)) b = e; }); return b; };
    var AND = X.and, OR = X.or, THEN = X.then, WHEN = X.when, TO = X.to, BYW = X.by, cols: any[] = [], ops = X.ops, dos = X.dos;
    if (L.me) L.me.cols.forEach(function (c: any) { if (isObj(c) && KIND[c.kind]) cols.push({ s: st(c.label), col: c.key, k: KIND[c.kind] }); });
    L.hs.forEach(function (h: any) { if (pairOf(L, h.id, null)) h.cols.forEach(function (c: any) { if (isObj(c) && KIND[c.kind]) cols.push({ s: st(h.title).concat(st(c.label)), col: c.key, src: h.id, k: KIND[c.kind] }); }); });
    var srcs = L.hs.map(function (h: any) { return { s: st(h.title), id: h.id }; }), end = ws.length, i: any, p = 0, seq: any[] = [], deep = 0, then: any[] = [];
    var gap = function (a: any, b: any) { return txt.slice(a < 0 ? 0 : ws[a].end, b >= ws.length ? txt.length : ws[b].at); };      // what stands between two words
    var raw = function (a: any, b: any, stop?: any) { var s = txt.slice(a === 0 ? 0 : ws[a - 1].end, b >= ws.length ? txt.length : ws[b].at).replace(/^[\s:]+/, "").replace(/[\s,;]+$/, ""), t = s.replace(/[\s)]+$/, ""); return stop && /\)$/.test(s) && (QUOTED.test(t) || s.indexOf("(") < 0) ? t : s; };
    var items = function (s: any) { var out: any = [], re = /\s*(?:("(?:[^"]|"")*")|([^,]*))\s*(?:,|$)/g, m: any; while ((m = re.exec(s)) && m[0] !== "") { out.push(m[1] != null ? unq(m[1]) : m[2].trim()); if (re.lastIndex >= s.length) break; } return out; };
    var joinAt = function (q: any) { return q < end && (hit(q, AND) || hit(q, OR)) && (!!best(q + 1, cols) || /\(/.test(gap(q, q + 1))); };
    var stop = function (q: any) { return q >= end || hit(q, THEN) || joinAt(q); };      // where a value ends: a join before a column's name, the sentence's then
    if (hit(0, WHEN)) p = WHEN.length;
    while (p < end) {
      // a column's name comes first where one is due: a header may hold "and", "or" or "then" ("Now and then") and is read as said
      var due = !seq.length || !!seq[seq.length - 1].j || seq[seq.length - 1] === "(", named = due && best(p, cols);
      if (hit(p, THEN) && !named) { end = p; break; }
      if ((hit(p, AND) || hit(p, OR)) && !named && (seq.length || joinAt(p))) { if (!due) seq.push({ j: hit(p, AND) ? "and" : "or" }); p++; continue; }
      if (/\(/.test(gap(p - 1, p)) && deep === 0) { seq.push("("); deep = 1; }
      var e: any = best(p, cols), c: any, q: any, f: any, k: any, v: any, z: any;
      if (!e) { not.push(ws[p].t); p++; continue; }
      p += e.s.length; c = { col: e.col }; if (e.src) { c.src = e.src; if (hit(p, BYW) && (f = best(p + BYW.length, cols.filter(function (x: any) { return !x.src && pairOf(L, e.src, x.col); })))) { c.by = f.col; p += BYW.length + f.s.length; } f = pairOf(L, e.src, c.by); if (f) { c.by = f.a; c.to = f.b; } }
      f = best(p, ops.filter(function (x: any) { return BY[x.op][1].indexOf(e.k) >= 0 && !(e.src && BY[x.op][2] === "src"); })); if (!f) { if (p < end && !hit(p, THEN)) not.push(ws[p].t); while (!stop(p)) p++; continue; }
      p += f.s.length; c.op = f.op; k = BY[c.op][2]; q = p;
      if (k === "src") { z = best(p, srcs); if (z) { c.src = z.id; p += z.s.length; f = best(p, L.tabs[z.id].heads.cols.filter(isObj).map(function (x: any) { return { s: st(x.label), col: x.key }; })); if (f) { c.to = f.col; p += f.s.length; } else if ((f = pairOf(L, z.id, c.col))) c.to = f.b; q = p; } else { while (!stop(q)) q++; not.push(raw(p, q, deep)); p = q; continue; } }
      else if (k !== 0) {
        while (!stop(q) && !(q > p && /\)/.test(gap(q - 1, q)))) q++;
        v = raw(p, q, deep);
        if (k === 2) { for (i = p + 1, z = -1; i < q; i++) if (hit(i, AND)) { z = i; break; } if (z < 0) { not.push(v); p = q; continue; } c.v = unq(raw(p, z)); c.v2 = unq(raw(z + 1, q, deep)); if (e.k === "s") { c.v = unnum(c.v, L.l); c.v2 = unnum(c.v2, L.l); } if (c.v === null || c.v2 === null) { not.push(v); p = q; continue; } }
        else if (k === "list") c.list = items(v);
        else { c.v = e.k === "s" ? unnum(unq(v), L.l) : unq(v); if (c.v === null) { not.push(v); p = q; continue; } }
        p = q;
      }
      if (!ask.cond(c, true)) { not.push(raw(p - 1, p)); continue; }
      seq.push({ c: c });      // as it was written: what a limit would cut is said by `why`, never dropped here
      if (deep && /\)/.test(gap(p - 1, p))) { seq.push(")"); deep = 0; }
    }
    // the sequence as a tree: a bracket is a group; "and" joins tighter than "or"; a third level is not read
    var top: any[] = [], cur = top, deepOk = true;
    seq.forEach(function (x: any) { if (x === "(") { cur = []; top.push({ g: cur }); } else if (x === ")") cur = top; else cur.push(x); });
    var fold = function (items: any) {
      var runs: any = [[]], joins: Loose = {}; items.forEach(function (x: any) { if (x.j) { joins[x.j] = 1; if (x.j === "or") runs.push([]); } else runs[runs.length - 1].push(x.g ? fold(x.g) : x.c); });
      runs = runs.filter(function (a: any) { return a.length; }); if (!joins.or || runs.length < 2) return { join: joins.or ? "or" : "and", of: runs[0] || [] };
      return { join: "or", of: runs.map(function (a: any) { return a.length === 1 ? a[0] : { join: "and", of: a }; }) };
    };
    var whenT = fold(top), depth = function (n: any) { return n.of ? 1 + Math.max.apply(null, [0].concat(n.of.map(depth))) : 0; }; if (depth(whenT) > 2) deepOk = false;
    p = end + THEN.length;
    while (p < ws.length) {
      if (then.length && hit(p, AND)) { p++; continue; }
      var dd = best(p, dos), qq: any, r1: any; if (!dd) { not.push(ws[p].t); p++; continue; }
      p += dd.s.length; qq = p; while (qq < ws.length && !(hit(qq, AND) && best(qq + 1, dos))) qq++;
      if (dd.k === "set") { for (i = p + 1, z = -1; i < qq; i++) if (hit(i, TO)) { z = i; break; } if (z < 0) { not.push(raw(p, qq)); p = qq; continue; } r1 = raw(z + 1, qq); then.push({ do: "set", col: unq(raw(p, z)), v: !QUOTED.test(r1) && unnum(r1, L.l) !== null ? unnum(r1, L.l) : unq(r1) }); }
      else then.push(dd.k === "mark" ? { do: "mark", as: unq(raw(p, qq)) } : { do: "group", v: unq(raw(p, qq)) });
      p = qq;
    }
    var asRead = { when: whenT, then: then }, out: any = ask.loose(asRead), y = deepOk ? why(asRead, o) : W.why.deep;
    return { rule: ask.flat(out.when).length || out.then.length ? out : null, not: not.filter(function (x: any) { return x; }), why: y, ok: !y && !not.length && end < ws.length };
  }
  return { OPS: OPS, DOS: DOS, LANGS: LANGS, KEY: KEY, MOST: MOST, span: span, heads: heads, blank: blank, more: more, less: less, why: why, keep: keep, draft: draft, drop: drop, move: move, turn: turn, rename: rename, run: run, tryOn: tryOn, line: line, say: say, choices: choices, choose: choose, read: read };
}
