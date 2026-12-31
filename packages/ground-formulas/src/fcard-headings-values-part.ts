// What a part of a formula's sentence may be: the headings and values a part offers, what a click or a drag in the table means for it, and what follows from a part as it was answered.
// A formula's card asks here for one place that holds a table. Which tables stand there and what they show is asked of the sheet, how a term is written of the formula engine: both are handed in and asked each time.
// Values in, values out; one thing is written into, the list of the parts' values the card keeps (`InHand`).

type Loose = Record<string, any>;                                    // a sheet, a card and its parts: as the engines hold them
export interface TableAt {                                           // a table of the sheet, or another data source (`far`) by its headings
  r: number; a: number; b: number; c0: number; c1: number; heads?: string[] | null; name?: string; far?: any; near?: unknown; loop?: unknown; keys: string[]; figs: unknown[];
}
export interface Standing { s: Loose; T: TableAt[]; own: TableAt | null; rows: boolean; r: number; c: number; at: Cell }      // where the formula in hand stands, and the row its sentence is said of (`r`)
export interface Cell { r: number; c: number; text: string }
export interface Heading { tab: number; c: number; mine?: unknown; part?: [number, number]; all?: unknown }
export interface Line { v?: unknown; t?: string; own?: 1; mine?: 1; s?: string; head?: string; off?: boolean; every?: 1; loop?: 1; src?: string | undefined }
export interface Box { r0: number; r1: number; c0: number; c1: number; all?: any }
export interface Place { cur(): Cell | null; sheet?: (() => Loose) | undefined; shows(row: number, column: number): string | null; room?: unknown; head?: unknown }      // the place that holds the table
export interface InHand { vals: any[]; every: boolean; said?: unknown; [more: string]: any }      // what the card holds of the formula in hand: its parts' values, and what it keeps beside them
export interface HeadingFormula {
  refs(formula: unknown, rows?: number, columns?: number): { box: Box }[]; others(own: unknown, heads: unknown): TableAt[]; colAZ(column: number): string; heading(term: unknown, tables: TableAt[], row: number): Heading | null;
  addr(row: number, column: number): string; nameOf(box: Box): string; fixed(term: string): string; letter(kind: string, all: unknown, column: number, row: number, first: number): string | undefined;
  column(table: { a: number; b: number }, column: number, kind: string, row?: number): string; lit(words: unknown): string; farListed(far: unknown, key: unknown): [string, number][];
}
export interface HeadingCells { tables(sheet: Loose, head: boolean): TableAt[]; listed(sheet: Loose, column: number, from: number, to: number): [string, number][]; tnum(words: unknown): unknown }
export interface HeadingsAsk {
  place: Place; hand: InHand; card(): any;                           // the card of the sentence in hand, null for none
  say(words: string): string; big(n: number): string;                // words in the reader's language, a figure in words
  formula(): HeadingFormula; cells(): HeadingCells; header(words: unknown): string;      // the one rule headings are compared by
}

export function cardHeadings(ask: HeadingsAsk) {
  var H = ask.place, FC = ask.hand, fcCard = ask.card, say = ask.say, big = ask.big;
  function fcAsks(q: Loose): boolean { return q.k !== "pick" && q.k !== "num"; }
  function fsWhole(c: any): boolean { return !!H.sheet && !!c && (!!H.room || c.parts.some(function (q: Loose) { return /^(col|mine|run)$/.test(q.k); })); }      // a card that is its sentence alone: every part a chip with its list
  function fsHas(c: any, i: number): boolean { var q = c.parts[i]; return !!H.sheet && (fsWhole(c) || (!!q.row && fcAsks(q))); }
  // where the formula in hand stands: the sheet, its tables, the table whose rows the cell in hand is one of (else the one it stands beside), and the row
  // its sentence is said of (`r`): the cell's own; from a heading or beside no row, the first under the headings
  function fsAt(): Standing | null {
    var cur = H.cur(); if (!cur || !H.sheet) return null; var s = H.sheet(), T = ask.cells().tables(s, !!H.head), O2: TableAt[];
    var far = function (t: TableAt) { return cur!.c < t.c0 ? 100000 + t.c0 - cur!.c : Math.max(0, cur!.c - t.c1 - 1); }, near = function (l: TableAt[]) { return l.slice().sort(function (a, b) { return far(a) - far(b); })[0] || null; };
    var on: TableAt | null | undefined = near(T.filter(function (t) { return cur!.r >= t.a && cur!.r <= t.b; })), up = near(T.filter(function (t) { return t.r === cur!.r; })), t = on || up || near(T), F = ask.formula();
    // a formula that stands there already says itself whose row it reads
    F.refs(cur.text).some(function (x) { var b = x.box, o = b.r0 === cur!.r && b.r1 === cur!.r && b.c0 === b.c1 && T.filter(function (y) { return cur!.r >= y.a && cur!.r <= y.b && b.c0 >= y.c0 && b.c0 <= y.c1; })[0]; if (o) t = on = o; return !!o; });
    O2 = F.others(s.own, t && t.heads); if (O2.length) T = T.concat(O2);      // the other data sources after this sheet's own tables
    return { s: s, T: T, own: t, rows: !!on, r: on || !t || /^=./.test(cur.text) ? cur.r : t.a, c: cur.c, at: cur };
  }
  function fsName(t: TableAt, c: number): string { return (t.heads && t.heads[c - t.c0]) || say("Column") + " " + ask.formula().colAZ(c); }
  function fsHeadName(t: TableAt, c: number): string { return fsName(t, c) + (t.far ? " \u00b7 " + t.name : ""); }
  function fsHead(A: Standing | null, i: number): Heading | null { var v = FC.vals[i]; return v && A ? ask.formula().heading(v, A.T, A.r) : null; }
  // whether a heading holds figures: a source's own kind; in the sheet, the first twenty cells that hold anything
  function fsFig(t: TableAt, c: number): unknown {
    if (t.far) return t.figs[c - t.c0]; var n = 0, r: number, x: string | null; for (r = t.a; r <= t.b && n < 20; r++) { x = H.shows(r, c); if (!x) continue; if (!ask.cells().tnum(x)) return false; n++; } return n > 0;
  }
  function fsLike(t: unknown): string { return ask.header(t); }
  // a click or a drag in the table as a part takes it: for a column a cell names its whole column, for this row's a cell of its own row's table the heading
  // it stands under; a cell of another table stays that very cell
  function fsBox(q: Loose, b: Box): string {
    var F = ask.formula(), A = fsAt()!, one = b.r0 === b.r1 && b.c0 === b.c1, a = F.addr(b.r0, b.c0), z = F.addr(b.r1, b.c1), inT = A.T.filter(function (t) { return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && b.r0 >= t.r && b.r0 <= t.b; })[0];
    // a letter pressed where the part asks for this row's cell, or for a column from its first row down to this one, means that column as a cell of it pressed says it; a row's
    // number cannot stand there: the part stays open and the card's note says what to press (the engine’s `letter`)
    if (b.all) { var T1 = A.T.filter(function (t) { return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && A.r >= t.r && A.r <= t.b; })[0] || A.own, v = F.letter(q.k, b.all, b.c0, A.r, T1 ? T1.a : Math.min(1, A.r)); if (v !== undefined) return v; }
    if (b.all) return q.k === "col" ? F.fixed(F.nameOf(b)) : F.nameOf(b);      // a letter or a number pressed: the whole column or row
    if (q.k === "col") return one && inT ? F.column(inT, b.c0, "col") : F.fixed(a + ":" + z);
    if (q.k === "cells") return one && inT ? F.column(inT, b.c0, "col") : one ? a : a + ":" + z;      // a heading's figures, or the very cells dragged over
    if (q.k === "cell") return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : a;
    if (q.k === "run") return F.column({ a: !one || !inT ? b.r0 : inT.a, b: 0 }, b.c0, "run", A.r);
    return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : F.fixed(a);
  }
  // what follows from part i as it was just answered: the same heading where another part takes it first, the heading a look-up finds by (the one rule
  // headings are compared by), and what no longer goes with it asked again
  function fsGive(i: number): void {
    var F = ask.formula(), c = fcCard(), v = FC.vals, A = fsAt(), x = fsHead(A, i), best: [number, number] | null = null, O = A && A.own; if (c.parts[i].k === "else") FC.said = true; if (!x) return; var T = A!.T[x.tab]!;
    c.parts.forEach(function (q: Loose, j: number) {
      if (q.from === i && !x!.part) v[j] = F.column(T, x!.c, q.k, A!.r);
      if (q.of !== i || !v[j]) return; var y = fsHead(A, j);
      if (q.k === "col" && y && y.tab !== x!.tab) { v[j] = ""; c.parts.forEach(function (p: Loose, k: number) { if (p.of === j && /^"/.test(v[k])) v[k] = ""; }); }
      if (q.k === "val" && c.parts[i].k === "col" && /^"/.test(v[j])) v[j] = "";      // words of the column before
    });
    // a row not found: where a figure is brought an empty cell is proposed, so the column stays figures; else the words; what the reader says stays
    if (c.k === "find" && !i && !FC.said) v[3] = fsFig(T, x.c) ? '""' : F.lit(say(c.parts[3].list[0]));
    if (c.k !== "find" || !O || i > 1) return;
    var from: number[] = i ? [x.c] : T.heads ? T.heads.map(function (t, k) { return T.c0 + k; }).filter(function (k) { return k !== x!.c; }).sort(function (a, b) { return Math.abs(a - x!.c) - Math.abs(b - x!.c); }) : [];
    if (!v[i ? 2 : 1]) from.forEach(function (a: number) { if (!best && O!.heads) O!.heads.forEach(function (t, k) { var b = O!.c0 + k; if (!best && b !== A!.c && fsLike(t) && fsLike(t) === fsLike(fsName(T, a)) && !(O === T && a === b)) best = [a, b]; }); });
    if (best) { v[1] = F.column(T, best[0], "col"); v[2] = F.column(O, best[1], "mine", A!.r); }
  }
  // the lines a part's list offers: [{ v: the part's value, t: its words, own: the reader's, mine: said as this row's, s: its note } | { head }]
  function fsLines(i: number): Line[] {
    var F = ask.formula(), c = fcCard(), q = c.parts[i], A = fsAt(), l: Line[] = [], O = A && A.own, of = q.of == null ? null : fsHead(A, q.of), op = c.parts[i - 1], k: number;
    var mine = function (only?: number) { if (O) for (k = O.c0; k <= O.c1; k++) if ((only == null || k === only) && (k !== A!.c || (O.heads && O.heads[k - O.c0]))) l.push({ v: F.column(O, k, "mine", A!.r), t: fsName(O, k), own: 1, mine: 1, s: F.colAZ(k) }); };
    if (q.k === "pick") return q.list.map(function (o: string[]) { return { v: o[0], t: o[1] }; });
    if (q.k === "num") return [1, 2, 3, 4, 5, 6, 8, 10].map(function (n) { return { v: n, t: String(n), own: 1 }; });
    if (q.k === "else") return [{ v: F.lit(say(q.list[0])), t: q.list[0] }, { v: '""', t: "an empty cell" }];
    if (/^(col|run|cells)$/.test(q.k)) {
      var rest = false;
      A!.T.slice().sort(function (a, b) { return (a.far ? a.near ? 1 : 2 : 0) - (b.far ? b.near ? 1 : 2 : 0); }).forEach(function (t) {
        var n = A!.T.indexOf(t); if ((of && of.tab !== n) || (q.k === "run" && t !== O)) return;
        if (t.far) {      // another data source: offered at once where a heading is the same, else behind "Every data source"
          var off = !t.near && !of && !FC.every; if (off && !rest) { rest = true; l.push({ every: 1 }); }
          if (t.loop) { l.push({ loop: 1, t: t.name, own: 1, off: off }); return; } if (!of) l.push({ head: t.name, own: 1, off: off });
          for (k = 0; k <= t.c1; k++) l.push({ v: F.column(t, k, "col"), t: t.heads![k]!, own: 1, src: of ? "" : t.name, off: off }); return;
        }
        if (A!.T.length > 1 && !of && q.k === "col") l.push({ head: t === O ? "This table" : "Another list, at " + F.addr(Math.max(0, t.r), t.c0) });
        for (k = t.c0; k <= t.c1; k++) l.push({ v: F.column(t, k, q.k === "cells" ? "col" : q.k, A!.r), t: fsName(t, k), own: 1, s: F.colAZ(k) });
      }); return l;
    }
    if (of && q.k === "val" && op.k === "pick" && /^(=|<>)$/.test(FC.vals[i - 1])) {
      var t = A!.T[of.tab]!; if (t === O) mine(of.c); else if (O && O.heads) O.heads.forEach(function (x, n) { if (fsLike(x) && fsLike(x) === fsLike(fsName(t, of!.c))) mine(O!.c0 + n); });
      (t.far ? F.farListed(t.far, t.keys[of.c]) : ask.cells().listed(A!.s, of.c, t.a, t.b)).forEach(function (x) { l.push(x[0] === "" ? { v: '""', t: "an empty cell", s: big(x[1]) } : { v: F.lit(x[0]), t: x[0], own: 1, s: big(x[1]) }); });
    } else mine();
    return l;
  }
  return { whole: fsWhole, has: fsHas, at: fsAt, name: fsName, headName: fsHeadName, head: fsHead, figures: fsFig, like: fsLike, box: fsBox, give: fsGive, lines: fsLines };
}
export type Headings = ReturnType<typeof cardHeadings>;
