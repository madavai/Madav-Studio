// The basket of what was collected while reading, as this browser keeps it: read, counted, asked whether it holds a piece, and kept. What a piece is and how a basket is cleaned is handed in.
// It is read once and held until what is kept changes: a tile asks at every drawing, and the common case, an empty basket, costs one look. So a page makes one set and keeps it.
import type { SmallStore } from './small-store.ts';

export type Piece = Record<string, any>;                             // { from, std | kpi, name, at }
export interface Basket { list: Piece[]; keep: number }              // the pieces in the order collected; `keep` 1: it is not emptied once it was used
export interface BasketAsk {
  small(): SmallStore;
  clean(raw: unknown): Basket; one(piece: unknown): Piece | null; sig(piece: Piece): string;
  told(): void;                                                      // tells the page that what is kept has changed
}

export function basketKept(ask: BasketAsk) {
  var KEY = "portal.basket";
  var RAW: string | null = null, HELD: Basket | null = null, SIGS: Record<string, number> | null = null;
  function read(): Basket {
    var raw = ""; try { raw = ask.small().getItem(KEY) || ""; } catch (e) { raw = ""; }
    if (raw === RAW && HELD) return { list: HELD.list.slice(), keep: HELD.keep };
    try { HELD = ask.clean(raw ? JSON.parse(raw) : null); } catch (e) { HELD = ask.clean(null); }
    RAW = raw; SIGS = {}; HELD.list.forEach(function (x) { SIGS![ask.sig(x)] = 1; });
    return { list: HELD.list.slice(), keep: HELD.keep };
  }
  function count(): number { var raw = ""; try { raw = ask.small().getItem(KEY) || ""; } catch (e) { raw = ""; } if (!raw) return 0; if (raw !== RAW || !HELD) read(); return HELD!.list.length; }
  function holds(p: unknown): boolean { if (!count()) return false; var q = ask.one(p); return !!q && !!SIGS![ask.sig(q)]; }
  function keep(b: unknown): boolean {
    var c = ask.clean(b);
    try { if (c.list.length || c.keep) ask.small().setItem(KEY, JSON.stringify(c)); else ask.small().removeItem(KEY); } catch (e) { return false; }
    try { ask.told(); } catch (e) {}
    return true;
  }
  return { KEY: KEY, read: read, count: count, holds: holds, keep: keep };
}
