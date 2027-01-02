// A formula's term that names another data source, or another tab of the same one: a column by its heading, a cell or an area by its address. What is kept names the source's id and the column's key, never
// a name, so a source and a column may be named anew; shown and typed it is the names as they are now (`farSpoken`, `farHome`). The one formula engine reads such a term with the rules here and never with
// a pattern of its own. Every letter of what is kept is read by every later build (`CLAUDE.md` of this part). Values in, values out: no page, no store.
//
// The set is made before the engine, which is handed eight names of it as it is made; then the engine's own readers are handed back, once (`reads`). So no rule pays a call for either. Until then no rule here
// is asked. Who answers for the other sources (`at.host`) is given another value while the page runs: the one object both sides look at is handed in, never a copy of it.

export interface End { ac: boolean; c: number; ar: boolean; r: number; all?: "col" | "row" }      // one end of an area: its column and row from 0, whether each is held by a $; `all`: a whole column
export interface Area { a: End; b: End | null }
export interface Named { n: string; h: string; s?: undefined; p?: undefined }                      // a column by the names as they were typed
export interface Kept { s: string; c: string; p?: undefined }                                     // by the source's id and the column's key
export interface Cells { s: string; w: string; p: Area; c?: string }                              // by its address
export type Said = Kept | Cells;
export interface Head { key: string; label: string; kind?: string }
export interface Listed { id: string; name: string; cols: Head[]; book?: string; tab?: string; no?: number }      // a source that is there; a tab says its source, its own name and its place
export interface Gone { id: string; key: string; name: string; head: string; tab?: string; book?: string }        // what is gone, by the names it was last known by
export interface Letters { kept: number[]; shown: number[]; late?: number }                       // the sheet's column of each letter of the page (-1: the reader's own), and the other way; `late`: not known yet
export interface TermHost { list(): Listed[]; past?(): Gone[]; shape?(id: string): string; letters?(id: string): Letters | null; key?(id: string, key: string): string }
export type EachSheet = (name: string, last: string, area: string, from: number, to: number) => string | null;
// The engine's own readers of a formula: its letters as tokens, a reference's words, a column's number, the end of a whole column, the functions that take many cells, and runs of areas side by side joined.
export interface TermReaders { fmLex(text: string): any[] | null; refSay(end: End): string; colNo(letters: string): number; END: number; LISTS: RegExp; fmJoined(text: string): string }

export function sourceTerms(ask: { at: { host: TermHost | null } }) {
  var AT = ask.at, fmLex: TermReaders["fmLex"], refSay: TermReaders["refSay"], colNo: TermReaders["colNo"], END: number, LISTS: RegExp, fmJoined: TermReaders["fmJoined"];
  function reads(engine: TermReaders): void { fmLex = engine.fmLex; refSay = engine.refSay; colNo = engine.colNo; END = engine.END; LISTS = engine.LISTS; fmJoined = engine.fmJoined; }
  // The first form, a column by its heading: '#<id>'[<key>]. Shown and typed it is the names of the source and of the column, 'Price list'[Price] (a ' in a name twice, a ] twice).
  var FAR_ID = /^#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?$/, FAR_KEY = /^[a-z0-9_]{1,40}$/;
  function farOf(a: string, b: string): Named | Kept { var m = FAR_ID.exec(a); return m && !m[2] && FAR_KEY.test(b) ? { s: m[1], c: b } : { n: a.replace(/''/g, "'"), h: b.replace(/\]\]/g, "]") }; }
  function farSay(t: Said): string { return t.p ? "'#" + t.s + (t.w ? "~" + t.w : "") + "'!" + areaSay(t.p) : "'#" + t.s + "'[" + t.c + "]"; }
  // The second form, a cell or an area by its address: '#<id>'!B2, '#<id>~<mark>'!$A$2:$C$9, '#<id>'!A:B (`p`: its two ends, `b` null for one cell; `c` is "!" for every such term, so a
  // source read by address is one entry of `fars`). `w` is the mark of that sheet's shape the address was written for: a sheet of another shape answers "moved", never the figure of another cell.
  var FAR_AT = /^'#([a-z0-9]{4,12})(?:~([a-z0-9]{1,12}))?'!(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(?::\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3})(?![A-Za-z0-9_.(!$:])/;
  var NAME1 = "[A-Za-z_\\u00C0-\\uFFFF][A-Za-z0-9_.\\u00C0-\\uFFFF]*", AREA_RE = "(?:\\$?[A-Za-z]{1,3}\\$?[0-9]{1,7}(?::\\$?[A-Za-z]{1,3}\\$?[0-9]{1,7})?|\\$?[A-Za-z]{1,3}:\\$?[A-Za-z]{1,3})";
  // (it remembers its place while one formula is gone through: there is one of it, never one a script)
  var SHEET_AT = new RegExp("(?:'((?:[^']|'')+)'|(" + NAME1 + ")(?::(" + NAME1 + "))?)!(" + AREA_RE + ")(?![A-Za-z0-9_.(!$:])", "g");
  function areaOf(t: string): Area | null {
    var e = function (d: string, w: string, d2: string, n: string): End { return { ac: !!d, c: colNo(w), ar: !!d2, r: +n - 1 }; }, m = /^(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7})(?::(\$?)([A-Za-z]{1,3})(\$?)([0-9]{1,7}))?$/.exec(t);
    if (m) return !+m[4] || (m[6] && !+m[8]) ? null : { a: e(m[1], m[2], m[3], m[4]), b: m[6] ? e(m[5], m[6], m[7], m[8]) : null };
    m = /^(\$?)([A-Za-z]{1,3}):(\$?)([A-Za-z]{1,3})$/.exec(t); return m ? { a: { all: "col", ac: !!m[1], c: colNo(m[2]), ar: true, r: 0 }, b: { all: "col", ac: !!m[3], c: colNo(m[4]), ar: true, r: END } } : null;
  }
  function areaSay(p: Area): string { return refSay(p.a) + (p.b ? ":" + refSay(p.b) : ""); }
  // a text's own words hidden, every place kept
  function fmMask(f: string): string { return f.replace(/"(?:[^"]|"")*"/g, function (m) { return '"' + new Array(m.length - 1).join(" ") + '"'; }); }
  function sheetSay(n: string): string { n = String(n); return new RegExp("^" + NAME1 + "$").test(n) && !/^(?:[A-Za-z]{1,3}[0-9]{1,7}|TRUE|FALSE)$/i.test(n) ? n : "'" + n.replace(/'/g, "''") + "'"; }
  // every reference to a sheet by its name in a formula's words, said anew: fn(its name, the last name of a run of sheets or "", the area's words, its place) -> its new words; null: as it stands
  function sheetEach(f: string, fn: EachSheet): string {
    var mask = fmMask(f), out = "", last = 0, m: RegExpExecArray | null, w: string | null; SHEET_AT.lastIndex = 0;
    while ((m = SHEET_AT.exec(mask))) {
      if (/[A-Za-z0-9_.$'\]!:\u00C0-\uFFFF]/.test(mask.charAt(m.index - 1))) continue;
      var q = m[1] != null ? f.substr(m.index + 1, m[1].length).replace(/''/g, "'") : null, two = q != null && !/^\[/.test(q) ? /^([^:]+):([^:]+)$/.exec(q) : null;
      w = fn(q != null ? (two ? two[1] : q) : m[2], q != null ? (two ? two[2] : "") : m[3] || "", m[4], m.index, m.index + m[0].length); if (typeof w === "string") { out += f.slice(last, m.index) + w; last = m.index + m[0].length; }
    }
    return out + f.slice(last);
  }
  // the source a name typed stands for: a tab of the same source as `own` by its own name, a source or a tab by its whole name, else the one tab of that name ("" none)
  function farFind(name: string, own?: string): string {
    var L = AT.host!.list(), lo = farLow(name), me = own ? L.filter(function (x) { return x.id === own; })[0] : null, is = function (k: "name" | "tab") { return function (x: Listed) { return !!x[k] && farLow(x[k]) === lo; }; }, hit: any;
    hit = me && me.book ? L.filter(function (x) { return x.book === me!.book && is("tab")(x); })[0] : null; if (hit) return hit.id;
    hit = L.filter(is("name"))[0]; if (hit) return hit.id; hit = L.filter(is("tab")); return hit.length === 1 ? hit[0].id : "";
  }
  // the tabs of one source from the one named first to the one named last, in their order; none where they are not two tabs of one source
  function farRun(a: string, b: string, own?: string): string[] {
    var L = AT.host!.list(), by = function (id: string) { return L.filter(function (x) { return x.id === id; })[0]; }, A = by(farFind(a, own)), B = A && by(farFind(b, A.id)), T: Listed[], i: number, j: number;
    if (!A || !B || !A.book || A.book !== B.book) return []; T = L.filter(function (x) { return x.book === A!.book; }).sort(function (x, y) { return x.no! - y.no!; }); i = T.indexOf(A); j = T.indexOf(B);
    return T.slice(Math.min(i, j), Math.max(i, j) + 1).map(function (x) { return x.id; });
  }
  // a cell named through a run of sheets is a range of one cell, B6:B6, so words in one of the sheets are passed by as in any range
  function runArea(area: string, b: string): string { return b && area.indexOf(":") < 0 ? area + ":" + area : area; }
  function farShape(id: string): string { return (AT.host && AT.host.shape && AT.host.shape(id)) || ""; }
  // Whose letters an address is said in. A person types the letters the source's page shows; a page may show its columns in another order than its sheet keeps them, and columns of the reader's own after
  // them. A term is kept by the sheet's own columns, so it stays with its column wherever that is shown. An area that cannot be said so is kept as it was typed under the mark OFF, which is no sheet's.
  //   farRuns  the column a run stands at through that list, -1 where it does not stand side by side; farCols  the area through the list, null where it cannot be said
  var OFF = "off";
  function farLetters(id: string): Letters | null { return (AT.host && AT.host.letters && AT.host.letters(id)) || null; }
  function farRuns(l: readonly number[], a: number, b: number): number { var at = function (c: number) { return c < l.length ? l[c] : c; }, x = at(a), c: number; if (x < 0) return -1; for (c = a + 1; c <= b && c <= l.length; c++) if (at(c) !== x + c - a) return -1; return x; }
  function farCols(p: Area, l: readonly number[]): Area | null {
    var a = p.b ? Math.min(p.a.c, p.b.c) : p.a.c, b = p.b ? Math.max(p.a.c, p.b.c) : a, x = farRuns(l, a, b), to = function (e: End): End { return Object.assign({}, e, { c: e.c - a + x }); }; return x < 0 ? null : { a: to(p.a), b: p.b ? to(p.b) : null };
  }
  // one whose columns stand in several runs there is those runs side by side, HSTACK(Rates!C2:C9,Rates!B2:B9), the very same cells in the order it names them. null: a column of the reader's own is among
  // them. `alone`: it is all that a sum or a count is given, for which the order says nothing, so one range where they stand in one run in any order
  function farSides(p: Area, l: readonly number[], alone?: boolean): Area[] | null {
    if (!p.b) return null; var a = Math.min(p.a.c, p.b.c), b = Math.max(p.a.c, p.b.c), R: number[][] = [], c: number, x: number, lo: number, hi: number; for (c = a; c <= b; c++) { if (c >= l.length && R.length) { if (R[R.length - 1][1] === c - 1) R[R.length - 1][1] = b; else R.push([c, b]); break; } x = c < l.length ? l[c] : c; if (x < 0) return null; if (R.length && R[R.length - 1][1] === x - 1) R[R.length - 1][1] = x; else R.push([x, x]); }
    lo = Math.min.apply(null, R.map(function (q) { return q[0]; })); hi = Math.max.apply(null, R.map(function (q) { return q[1]; })); if (alone && hi - lo === b - a) R = [[lo, hi]];
    return R.map(function (q) { return { a: Object.assign({}, p.a, { c: q[0] }), b: Object.assign({}, p.b!, { c: q[1] }) }; });
  }
  function farBeside<T>(P: T[], say: (p: T) => string): string { return P.length > 1 ? "HSTACK(" + P.map(say).join(",") + ")" : say(P[0]); }
  function farAlone(text: string, a: number, b: number): boolean { var m = /([A-Za-z.]+)\($/.exec(text.slice(0, a)); return !!m && LISTS.test(m[1].toUpperCase()) && text.charAt(b) === ")"; }
  // the letters of a term as its source's page has them
  function farPage(t: Cells, alone?: boolean): Area[] { var l = t.w === OFF ? null : farLetters(t.s), p = l ? farCols(t.p, l.shown) : t.p; return p ? [p] : (l && farSides(t.p, l.shown, alone)) || [t.p]; }
  // what was typed by names, kept by ids: a sheet taken out, written by the name it had, is the same sheet, so it reads again once it is put back
  function farAtHome(text: string, own?: string): string {
    var any = false, to = sheetEach(text, function (a, b, area, from, to) {
      if (FAR_ID.test(a)) return null; var ids = b ? farRun(a, b, own) : [farFind(a, own)], L: Listed[], me: Listed | null, e: Gone | null;
      if (!b && !ids[0]) { L = AT.host!.list(); me = own ? L.filter(function (x) { return x.id === own; })[0] : null; e = farWas(function (x) { return x.key === "!" && (farLow(x.name) === farLow(a) || (!!x.tab && !!me && me.book === x.book && farLow(x.tab) === farLow(a))); }); if (e) ids = [e.id]; }
      return ids.length && ids[0] ? ids.map(function (id) { var w = farShape(id), l = farLetters(id), p = l && areaOf(area), q: any; any = any || !!l; q = p && !l!.late ? farCols(p, l!.kept) : null; q = q ? [q] : p && !l!.late ? farSides(p, l!.kept, farAlone(text, from, to)) : null; if (p && !q) w = OFF; return farBeside<Area | null>(q || [null], function (x) { return "'#" + id + (w ? "~" + w : "") + "'!" + runArea(x ? areaSay(x) : area, b); }); }).join(",") : null;
    }); return any ? fmJoined(to) : to;
  }
  // what a formula reads of the source `id` by its cells, said anew: fn(the area's words) -> its new words, false where the term stays as it is written; one that is no area any more (a cell taken out)
  // is #REF!. `was`, `now`: the marks of the sheet's shape before and after; a term written for yet another shape stays as it is
  function farAreas(text: any, id: string, fn: (area: string) => string | false | null | undefined, was?: string, now?: string): any {
    if (typeof text !== "string" || !new RegExp("'#" + id + "(?:~[a-z0-9]{1,12})?'!").test(text)) return text;
    return farEach(text, function (t: any) { if (!t.p || t.s !== id || !farFits(t.w, was, !!t.p.a.all)) return null; var w = fn(areaSay(t.p)); if (w === false) return null; var l = typeof w === "string" && /^HSTACK\((.+)\)$/.exec(w); if (l && l[1].split(",").every(areaOf)) return "HSTACK(" + l[1].split(",").map(function (x) { return farSay({ s: id, w: now || "", p: areaOf(x)! }); }).join(",") + ")";
      return typeof w === "string" && areaOf(w) ? farSay({ s: id, w: now || "", p: areaOf(w)! }) : "#REF!"; });
  }
  // whether an address written for the shape `w` holds in the shape `now` (five letters that change with the columns, five with the rows): the same shape, or a whole column where only rows were moved
  function farFits(w: string | undefined, now: string | undefined, all?: boolean): boolean { w = w || ""; now = now || ""; return w === now || (all! && (w || "00000").slice(0, 5) === (now || "00000").slice(0, 5)); }
  // a term by its address, as it is shown: a sheet that is there no longer by the name it had last, never by the id it is kept by
  function farAtSay(t: Cells, own?: string, alone?: boolean): string | null {
    var L = AT.host!.list(), q = L.filter(function (x) { return x.id === t.s; })[0], me = own && q && q.book ? L.filter(function (x) { return x.id === own; })[0] : null, e: Gone | null;
    if (q) return farBeside(farPage(t, alone), function (p) { return sheetSay(me && me.book === q.book && q.tab ? q.tab : q.name) + "!" + areaSay(p); });
    e = farWas(function (x) { return x.id === t.s; }); me = e && e.book && own ? L.filter(function (x) { return x.id === own; })[0] : null; return e ? sheetSay(me && me.book === e.book && e.tab ? e.tab : e.name) + "!" + areaSay(t.p) : null;
  }
  function farWas(is: (x: Gone) => boolean): Gone | null { var l = (AT.host!.past ? AT.host!.past() : []).filter(is); return l.filter(function (x) { return x.key === "!"; })[0] || l[0] || null; }
  function farName(n: string, h: string): string { return "'" + String(n).replace(/'/g, "''") + "'[" + String(h).replace(/\]/g, "]]") + "]"; }
  function farLow(t: unknown): string { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
  // each such term of a formula said anew: fn(token) -> its new words, null as it stands
  function farEach(text: string, fn: (t: any) => string | null): string {
    var T = fmLex(text), out = "", last = 0; if (!T) return text;
    T.forEach(function (t) { var w = t.k === "far" ? fn(t) : null; if (typeof w === "string") { out += text.slice(last, t.a) + w; last = t.b; } }); return out + text.slice(last);
  }
  function farHome(text: any, own?: string): any {
    if (!AT.host || typeof text !== "string" || !/^=/.test(text)) return text; if (text.indexOf("!") >= 0) text = farAtHome(text, own);
    if (!/(^|[^'])'(?!#[a-z0-9]{4,12}(?:~[a-z0-9]{1,12})?'[\[!])/.test(text)) return text;
    return farEach(text, function (t: any) { return t.s ? null : farPut(t.n, t.h); });
  }
  // the term two names stand for: a source and a column that are there, else the first that is gone and was last known so; null: none
  function farPut(n: string, h: string): string | null {
    var q = AT.host!.list().filter(function (x) { return farLow(x.name) === farLow(n); })[0], c: any = q && q.cols.filter(function (x) { return farLow(x.label) === farLow(h); })[0]; if (c) return farSay({ s: q.id, c: c.key });
    c = (AT.host!.past ? AT.host!.past() : []).filter(function (x) { return x.key !== "!" && farLow(x.name) === farLow(n) && farLow(x.head) === farLow(h); })[0]; return c ? farSay({ s: c.id, c: c.key }) : null;
  }
  // a term whose source or column is gone, by its last names; none where those names are another's now, so what is shown typed back is the same term
  function farPast(t: { s?: string; c?: string }): Gone | null { var e = (AT.host && AT.host.past ? AT.host.past() : []).filter(function (x) { return x.id === t.s && x.key === t.c; })[0]; return e && farPut(e.name, e.head) === farSay(t as Kept) ? e : null; }
  function farSpoken(text: any, own?: string): any {
    if (!AT.host || typeof text !== "string" || text.indexOf("'#") < 0) return text; var L = AT.host.list();
    var any = false, to = farEach(text, function (t: any) { if (t.p) any = any || !!farLetters(t.s); if (t.p) return farAtSay(t, own, farAlone(text, t.a, t.b)) || "#REF!"; var q: any = t.s && L.filter(function (x) { return x.id === t.s; })[0], c = q && q.cols.filter(function (x: Head) { return x.key === (AT.host!.key ? AT.host!.key(t.s, t.c) : t.c); })[0]; if (c) return farName(q.name, c.label); c = t.s && farPast(t); return c ? farName(c.name, c.head) : null; }); return any ? fmJoined(to) : to;
  }
  function fars(text: unknown): [id: string, key: string][] { var out: [string, string][] = []; if (typeof text !== "string" || text.indexOf("'#") < 0) return out; (fmLex(text) || []).forEach(function (t) { if (t.k === "far" && t.s && !out.some(function (x) { return x[0] === t.s && x[1] === t.c; })) out.push([t.s, t.c]); }); return out; }
  return { reads, AREA_RE, FAR_AT, NAME1, areaOf, farAreas, farFind, farFits, farHome, farLow, farName, farOf, farPast, farRuns, farSay, farSpoken, fars, fmMask, runArea, sheetEach, sheetSay };
}
