// A board to decide at: each column's figure is the sum of its cards, and after its rule that times (1 + a per cent), the total following; the day a board is decided stands on its row.
// Values in, values out: the day is handed in. How a board, its rows and its table are cleaned, and a card moved, is handed in (`ask`).

export type BoardColumn = [string, number];                           // a column's name and its per cent
export interface BoardRow { p: Record<string, number>; at: string }   // the column each card stands in (none: the first), and the day decided, "YYYY-MM-DD" or ""
export interface BoardCard { k: string; v?: unknown; n?: unknown }    // its key, its figure, its name
export interface BoardFigures { cols: { n: string; p: number; cards: string[]; now: number; after: number }[]; now: number; after: number }
export interface BoardAsk {
  cols(bd: unknown): BoardColumn[];                                   // a board's columns, cleaned
  row(r: unknown): BoardRow;                                          // a row, cleaned: a new one each time
  col(r: unknown, card: unknown, n?: number): number;                 // the column a card stands in
}

export function boardRules(ask: BoardAsk) {
  var DAY = /^\d{4}-\d{2}-\d{2}$/;
  function num(v: unknown): number { return typeof v === "number" && isFinite(v) ? v : 0; }
  function after(v: unknown, p: number): number { return num(v) * (100 + p) / 100; }
  function figs(cards: unknown, r: unknown, bd: unknown): BoardFigures {
    var C = ask.cols(bd), R = ask.row(r), out: BoardFigures = { cols: C.map(function (x) { return { n: x[0], p: x[1], cards: [], now: 0, after: 0 }; }), now: 0, after: 0 };
    (Array.isArray(cards) ? cards : []).forEach(function (c: BoardCard) {
      if (!c) return; var i = ask.col(R, c.k, C.length), x = out.cols[i], v = num(c.v);
      x.cards.push(c.k); x.now += v; x.after += after(v, x.p); out.now += v; out.after += after(v, x.p);
    });
    return out;
  }
  // the row stamped with the day it was decided, and taken back
  function decide(r: unknown, day: unknown): BoardRow { var o = ask.row(r); if (typeof day === "string" && DAY.test(day)) o.at = day; return o; }
  function undecide(r: unknown): BoardRow { var o = ask.row(r); o.at = ""; return o; }
  // the decision's table, in the cards' order: card, column, figure, after
  function decision(cards: unknown, r: unknown, bd: unknown): [string, string, number, number][] {
    var C = ask.cols(bd), R = ask.row(r);
    return (Array.isArray(cards) ? cards : []).filter(Boolean).map(function (c: BoardCard) { var i = ask.col(R, c.k, C.length); return [String(c.n != null ? c.n : c.k), C[i][0], num(c.v), after(c.v, C[i][1])]; });
  }
  return { figs: figs, decide: decide, undecide: undecide, decision: decision };
}
