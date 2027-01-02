// A board to decide at, as it is kept: its columns (each a name and a per cent), which card stands in which of them, and every move of a card. Values in, values out.
// A board has 2 to 5 columns, a name of 24 letters at most, a per cent whole from -100 to 200; a row holds 200 places at most, and there are 200 rows at most.
//   COLS                         the columns when none are given
//   clean(bd)                    a board's columns as kept on a chart's description, or null; `true` or {} gives the columns of COLS
//   parse(names, rules, bd)      the two rows of the panel ("Keep, Grow, Cut" and "0, 10, -100") made one board's columns, or why not
//   names(bd), rules(bd)         the two rows' words back
//   row(r), table(t)             one board's row, and the table of all of them ("<page>|<chart>": row), cleaned
//   move(r, card, col, n)        the row with the card in column `col` (0 the first: no place kept); a move clears the day decided
//   next(r, card, n, by)         the row with the card moved on by `by` (1 or -1; past the last back to the first)
//   col(r, card, n)              the column a card stands in
import type { Loose, Raw } from '@madav-studio/ground-figures';

export type KeptColumn = [name: string, rule: number];
export interface KeptRow { p: Record<string, number>; at: string }

export function boardCards() {
  var COLS: KeptColumn[] = [["Keep", 0], ["Grow", 10], ["Cut", -100]], DAY = /^\d{4}-\d{2}-\d{2}$/;
  function isObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t: unknown, n: number): string { return typeof t === "string" || typeof t === "number" ? String(t).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function pct(v: Raw): number | null { v = Math.round(+v); return isFinite(v) ? Math.max(-100, Math.min(200, v)) : null; }
  function copy<T>(v: T): T { return JSON.parse(JSON.stringify(v)); }
  function clean(bd: Raw): { c: KeptColumn[] } | null {
    if (bd === true || bd === 1 || (isObj(bd) && !Array.isArray(bd.c))) return { c: copy(COLS) };
    if (!isObj(bd)) return null;
    var c: KeptColumn[] = [], seen: Loose = {};
    bd.c.slice(0, 20).forEach(function (x: Raw) { if (!Array.isArray(x) || c.length >= 5) return; var n = text(x[0], 24), p = pct(x[1]); if (!n || p === null || seen[n.toLowerCase()]) return; seen[n.toLowerCase()] = 1; c.push([n, p]); });
    return c.length >= 2 ? { c: c } : { c: copy(COLS) };
  }
  function cols(bd: Raw): KeptColumn[] { var b = clean(bd); return b ? b.c : copy(COLS); }
  function names(bd: Raw): string { return cols(bd).map(function (x) { return x[0]; }).join(", "); }
  function rules(bd: Raw): string { return cols(bd).map(function (x) { return String(x[1]); }).join(", "); }
  function parse(nm: Raw, rl: Raw, bd?: Raw): { bd: { c: KeptColumn[] }; why?: undefined } | { why: string; bd?: undefined } {
    var was = cols(bd), N = nm == null ? was.map(function (x) { return x[0]; }) : String(nm).split(",").map(function (s) { return text(s, 24); }).filter(Boolean);
    var P: Raw[] = rl == null ? was.map(function (x) { return x[1]; }) : String(rl).split(",").map(function (s) { return s.trim(); }).filter(function (s) { return s !== ""; });
    if (N.length < 2 || N.length > 5) return { why: "A board has 2 to 5 columns, their names parted by commas." };
    if (P.some(function (s) { return !/^[+-]?\d+(\.\d+)?%?$/.test(s); })) return { why: "Each column's rule is a per cent, such as 0, 10 or -100." };
    P = P.map(function (s) { return pct(parseFloat(s)); });
    var c = N.map(function (n, i): KeptColumn { return [n, P[i] != null ? P[i] : 0]; });
    var low = c.map(function (x) { return x[0].toLowerCase(); }); if (low.some(function (x, i) { return low.indexOf(x) !== i; })) return { why: "Each column needs a name of its own." };
    return { bd: { c: c } };
  }
  function row(r: Raw): KeptRow {
    var o: KeptRow = { p: {}, at: "" }; if (!isObj(r)) return o; var n = 0;
    if (isObj(r.p)) Object.keys(r.p).forEach(function (k) { var nm = text(k, 120), v = Math.round(+r.p[k]); if (!nm || !(v >= 1 && v <= 4) || n >= 200) return; o.p[nm] = v; n++; });
    if (typeof r.at === "string" && DAY.test(r.at)) o.at = r.at;
    return o;
  }
  function table(t: Raw): Record<string, KeptRow> {
    var out: Record<string, KeptRow> = {}, n = 0; if (!isObj(t)) return out;
    Object.keys(t).forEach(function (k) { if (n >= 200 || typeof k !== "string" || k.length > 120 || !/^[^|]{1,60}\|[\w-]{1,40}$/.test(k)) return; var r = row(t[k]); if (!Object.keys(r.p).length && !r.at) return; out[k] = r; n++; });
    return out;
  }
  function col(r: Raw, card: unknown, n?: number): number { var v = row(r).p[text(card, 120)] || 0; return v < (n || COLS.length) ? v : 0; }
  function move(r: Raw, card: unknown, c: Raw, n?: number): KeptRow {
    var o = row(r), k = text(card, 120); if (!k) return o; n = n || COLS.length; c = Math.round(+c);
    if (!(c >= 0 && c < n)) return o;
    if (c) o.p[k] = c; else delete o.p[k]; o.at = ""; return o;
  }
  function next(r: Raw, card: unknown, n?: number, by?: unknown): KeptRow { n = n || COLS.length; var c = col(r, card, n); return move(r, card, ((c + (by === -1 ? -1 : 1)) % n + n) % n, n); }
  return { COLS: copy(COLS), clean: clean, cols: cols, names: names, rules: rules, parse: parse, row: row, table: table, col: col, move: move, next: next };
}
