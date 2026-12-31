// A formula typed into a cell of a page's table, and what is said of it: the words the field shows for a cell, what is typed put into the cell, and the line under the field that says why a formula
// has no answer, whose answer a cell is, or how far one fills. Values in, values out; one thing is written into, the cell of the table that is handed in to be changed.
// The table's own rules and the formula engine are handed in and asked each time.

type Loose = Record<string, any>;                                    // a table, a cell, a cell's result: as the table's rules hold them
export interface Told { note: string; state: "" | "file" | "err" | "on" }      // the line under the field ("" none), and how the cell's formula stands ("" none)
export interface TypedSaidAsk {
  limits(): { fm: number; cell: number };                            // how long a formula and a cell's words may be
  read(cell: Loose): unknown; per(cell: Loose): unknown;             // a cell's words read as a formula; a figure typed into a cell of per cents
  dated(table: Loose, row: number, column: number): unknown;         // whether a cell's formula answers a day ("dt": with its time)
  spoken(formula: unknown): string; why(mistake: Loose): string; mend(mistake: Loose): string; whyAway(why: unknown): string; addr(row: number, column: number): string;
}

export function formulaTyped(ask: TypedSaidAsk) {
  // the words the field shows: while its words are typed the words alone, else its formula (from "=" on)
  function says(c: Loose, typing: boolean): string { return typing ? c.t || "" : ask.spoken(c.fm) || c.t || ""; }
  function words(v: unknown): string {
    v = String(v == null ? "" : v).replace(/\r\n?/g, "\n").trim(); if (/^=/.test(v as string)) v = (v as string).replace(/\n+/g, " ");      // the lines of a cell's words stay
    return v as string;
  }
  // what is typed stands in a cell: its words, or its formula from "=" on (a formula that answers a day is written as a day)
  function into(t: Loose, a: number[], v: string, nf?: Loose | null): void {
    var c = t.rows[a[0]!][a[1]!];
    c.t = v.slice(0, /^=./.test(v) ? ask.limits().fm : ask.limits().cell); delete c.runs; ask.read(c); ask.per(c);
    var dated = c.fm && !c.nf && ask.dated(t, a[0]!, a[1]!); if (dated) c.nf = { k: "date", p: dated === "dt" ? "dt" : "d" };
    if (c.fm && nf && !c.nf) c.nf = JSON.parse(JSON.stringify(nf));
  }
  var FM_WHY: Record<string, string> = { "#REF!": "A cell this formula points to is not there.", "#DIV/0!": "This formula divides by nought.", "#NAME?": "This formula uses a name the app does not know.", "#VALUE!": "This formula needs a figure where it finds words.", "#N/A": "This formula found nothing to answer with.", "#NUM!": "This formula's figure is too large to write.", "#CYCLE!": "This formula points back at itself.", "#ERROR!": "This formula cannot be read." };
  // `res`: what the cell's formula answers, where the app works it out; `fl`: what the cell has to do with an answer that fills several (`by`: another cell's); `whose`: the sentence that says whose it is
  function told(c: Loose, res: Loose | null | undefined, fl: Loose | null | undefined, whose: () => string): Told {
    var err = (res && res.v && /^#(SPILL|CALC)!$/.test(res.v.e) && ask.why(res.v) + ask.mend(res.v)) || (res && FM_WHY[res.t]) || "", by = fl && fl.by;
    var w = c.fm && c.ff ? "This formula is not one the app works out. It shows the result the file saved, marked \"from the file\". Upload a newer file to refresh it." : (res && res.aw && ask.whyAway(res.aw)) || (res && res.v && res.v.why && ask.whyAway(res.v.why)) || err;      // (a sheet it reads taken out, or of another shape)
    if (by) w = whose(); else if (!w && fl && fl.box && !fl.old) w = "It fills " + ask.addr(fl.box.r0, fl.box.c0) + " to " + ask.addr(fl.box.r1, fl.box.c1) + ".";
    return { note: w, state: c.fm ? (c.ff ? "file" : err ? "err" : "on") : "" };
  }
  return { says: says, words: words, into: into, told: told };
}
