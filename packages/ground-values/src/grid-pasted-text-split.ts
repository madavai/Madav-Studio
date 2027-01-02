// A table of typed cells, in edit mode: pasted text split into its cells, the table grown and cut. Values in, values out. `lim`: the place's own limits, { rows, cols }.
//   table(cells, lim)                the cells as the grid holds them: a copy, cut to the limits, every row as wide as the widest, three by three when none came
//   plain(v), line1(t)               a cell's words as they are kept, 32,767 letters at most, a new line one mark; and a text on one line
//   paste(cells, r, c, text, lim)    what a text pasted into the cell (r, c) makes of the table: { cells, at, rows, cut }, or null when it is one cell's text (it is pasted as usual)
//   more(cells, what, lim)           the table with one more row ("row") or column ("col") at its end, or null at the limit
//   less(cells, what, i)             the table without its row or column i, or null when that would leave none
//   pasted()                         the last text split from nothing is let go: a sheet asks the same paste three times, and is answered from memory until then
import type { Raw } from '@madav-studio/ground-figures';

export interface Places { rows: number; cols: number }
export interface Laid { cells: Raw[][]; at: [number, number]; rows: number; cut: boolean }

export function typedCells() {
  function list(v: Raw): Raw[] { return Array.isArray(v) ? v : []; }
  function table(cells: Raw, lim: Places): Raw[][] {
    var g = (list(cells).length ? cells : [["", "", ""], ["", "", ""], ["", "", ""]]).map(function (r: Raw) { return list(r).slice(0, lim.cols); }).slice(0, lim.rows), w = 1;
    g.forEach(function (r: Raw[]) { w = Math.max(w, r.length); }); g.forEach(function (r: Raw[]) { while (r.length < w) r.push(""); });
    return g;
  }
  // (step DA4a3: a handmade sheet asks the same split three times for one paste, what it can do, its words and the act; the last
  // text split from nothing is kept until the sheet says the paste is done, `pasted`)
  var PASTED: { t: string; rows: number; cols: number; got: Laid } | null = null;
  // a cell's words as they are kept, whoever brings them (step XH2): a new line in a cell is one mark, \n; every line of it without its spare spaces
  function line1(t: string): string { return t.replace(/\s+/g, " ").trim(); }
  function plain(v: Raw): string {
    var t = String(v == null ? "" : v);
    return (/[\r\n]/.test(t) ? t.replace(/\r\n?/g, "\n").split("\n").map(line1).join("\n").trim() : line1(t)).slice(0, 32767);
  }
  // copied text split into its cells: a cell in quotes up to the next tab, line or end is one cell, whatever stands in it (a tab, a new line, a quote written twice)
  function split(t: string): string[][] {
    t = t.replace(/\r\n?/g, "\n").replace(/\n+$/, ""); if (t.indexOf('"') < 0) return t.split("\n").map(function (l) { return l.split("\t"); });
    var rows: string[][] = [], row: string[] = [], at = 0, q = /"((?:[^"]|"")*)"(?=[\t\n]|$)/y, p = /[^\t\n]*/y, m;
    for (;;) {
      q.lastIndex = p.lastIndex = at; m = q.exec(t); if (m) { row.push(m[1].replace(/""/g, '"')); at = q.lastIndex; } else { row.push(p.exec(t)![0]); at = p.lastIndex; }
      if (at >= t.length) { rows.push(row); return rows; } if (t.charAt(at) === "\n") { rows.push(row); row = []; } at++;
    }
  }
  function paste(cells: Raw[][], r: number, c: number, text: Raw, lim: Places): Laid | null {
    var t = text == null ? "" : String(text); if (!t || !/\t|\n[\r\n]*[^\r\n]/.test(t)) return null;      // one cell's text: no tab, and no new line but at its end
    var fresh = !cells.length && !r && !c; if (fresh && PASTED && PASTED.t === t && PASTED.rows === lim.rows && PASTED.cols === lim.cols) return PASTED.got;
    var g = cells.map(function (x) { return x.slice(); }), lines = split(t), cut = false;
    lines.forEach(function (ln, i) {
      var rr = r + i; if (rr >= lim.rows) { cut = true; return; } while (g.length <= rr) g.push([]);
      ln.forEach(function (v, j) { var cc = c + j; if (cc >= lim.cols) { cut = true; return; } while (g[rr].length <= cc) g[rr].push(""); g[rr][cc] = plain(v); });
    });
    var got: Laid = { cells: table(g, lim), at: [Math.min(g.length - 1, r + lines.length - 1), c], rows: lines.length, cut: cut };
    if (fresh) PASTED = { t: t, rows: lim.rows, cols: lim.cols, got: got };
    return got;
  }
  function more(cells: Raw, what: unknown, lim: Places): Raw[][] | null {
    var g = table(cells, lim);
    if (what === "col") { if (g[0].length >= lim.cols) return null; g.forEach(function (r) { r.push(""); }); return g; }
    if (g.length >= lim.rows) return null; g.push(g[0].map(function () { return ""; })); return g;
  }
  function less(cells: Raw[][], what: unknown, i: number): Raw[][] | null {
    var g = cells.map(function (x) { return x.slice(); });
    if (what === "col") { if (g[0].length <= 1) return null; g.forEach(function (r) { r.splice(i, 1); }); return g; }
    if (g.length <= 1) return null; g.splice(i, 1); return g;
  }
  return { table: table, line1: line1, plain: plain, paste: paste, more: more, less: less, pasted: function () { PASTED = null; } };
}
