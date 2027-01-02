// Collect while reading: what a piece of the basket is, cleaned, and the basket itself. Values in, values out. A piece is what lands anywhere, without a place:
//   { from (the page that draws it), std (one of that page's own tiles, by its id) | kpi (a chart, by its description), name, at (the page it was collected on) }
// The basket is a list of pieces in the order collected, each once, forty at most, and one choice: whether it is emptied once it was used. Where it is kept: packages/ground-keeping.
//   clean(raw) -> { list, keep }           what is kept, made safe (anything else is dropped);  one(p) -> a piece, or null;  sig(p) -> which piece it is, as one text
//   has(b, piece), add(b, piece) -> { b, added, full }, drop(b, piece) -> b, empty(b) -> b, keeping(b, on) -> b
//   pages(b) -> how many pages the pieces were collected on;  says(b) -> "5 from 3 dashboards"
//   tile(piece, id) -> the piece as a tile of a dashboard or a slide ({ id, type: "far", from, std | kpi, name, size })
import type { Loose, Raw } from '@madav-studio/ground-figures';

export interface Piece { from: string; std?: string; kpi?: Raw; name?: string; at?: string }
export interface Basket { list: Piece[]; keep: 0 | 1 }
export interface FarTile { id: string; type: "far"; from: string; size: string; std?: string; name?: string; kpi?: Raw }

export function basketPieces() {
  var MAX = 40;
  function text(v: Raw, n: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function okKey(k: Raw): boolean { return /^[a-z0-9][a-z0-9-]{0,60}$/.test(String(k || "")); }
  function one(p: Raw): Piece | null {
    if (!p || typeof p !== "object" || Array.isArray(p) || !okKey(p.from)) return null;
    var o: Piece = { from: String(p.from) };
    if (/^[\w-]{1,40}$/.test(String(p.std || ""))) o.std = String(p.std);
    else if (p.kpi && typeof p.kpi === "object" && !Array.isArray(p.kpi)) {
      var k = ""; try { k = JSON.stringify(p.kpi); } catch (e) { return null; } if (k.length > 6000) return null;
      o.kpi = JSON.parse(k); ["id", "tab", "at", "over", "hide", "shows", "se", "pk"].forEach(function (f) { delete o.kpi[f]; });
    } else return null;
    var n = text(p.name, 80); if (n) o.name = n;
    if (okKey(p.at)) o.at = String(p.at);
    return o;
  }
  function sig(p: Piece): string { return p.from + "\u0001" + (p.std ? "s" + p.std : "k" + JSON.stringify(p.kpi)); }
  function clean(raw: Raw): Basket {
    var l = raw && typeof raw === "object" && Array.isArray(raw.list) ? raw.list : [], seen: Loose = {}, out: Piece[] = [];
    l.forEach(function (x: Raw) { var p = one(x); if (!p || out.length >= MAX) return; var s = sig(p); if (seen[s]) return; seen[s] = 1; out.push(p); });
    return { list: out, keep: raw && raw.keep ? 1 : 0 };
  }
  function has(b: Raw, p: Raw): boolean { var q = one(p); if (!q) return false; var s = sig(q); return clean(b).list.some(function (x) { return sig(x) === s; }); }
  function add(b: Raw, p: Raw): { b: Basket; added: boolean; full: boolean } {
    var c = clean(b), q = one(p); if (!q || has(c, q)) return { b: c, added: false, full: false };
    if (c.list.length >= MAX) return { b: c, added: false, full: true };
    c.list.push(q); return { b: c, added: true, full: false };
  }
  function drop(b: Raw, p: Raw): Basket { var c = clean(b), q = one(p); if (!q) return c; var s = sig(q); c.list = c.list.filter(function (x) { return sig(x) !== s; }); return c; }
  function empty(b: Raw): Basket { var c = clean(b); c.list = []; return c; }
  function keeping(b: Raw, on: unknown): Basket { var c = clean(b); c.keep = on ? 1 : 0; return c; }
  function pages(b: Raw): number { var at: Loose = {}; clean(b).list.forEach(function (x) { at[x.at || x.from] = 1; }); return Object.keys(at).length; }
  function says(b: Raw): string { var n = clean(b).list.length, m = pages(b); return n + " from " + m + (m === 1 ? " dashboard" : " dashboards"); }
  function tile(p: Raw, id: Raw): FarTile | null {
    var q = one(p); if (!q) return null;
    var o: FarTile = { id: String(id || ""), type: "far", from: q.from, size: "w6" };
    if (q.std) { o.std = q.std; if (q.name) o.name = q.name; } else { o.kpi = q.kpi; if (q.kpi.size && /^w(3|4|5|6|8|9|12)$/.test(String(q.kpi.size))) o.size = q.kpi.size; delete o.kpi.size; }
    return o;
  }
  return { MAX: MAX, one: one, sig: sig, clean: clean, has: has, add: add, drop: drop, empty: empty, keeping: keeping, pages: pages, says: says, tile: tile };
}
