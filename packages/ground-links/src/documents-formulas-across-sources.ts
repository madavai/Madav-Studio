// What a formula that reads another data source is answered with, and what follows a change there: whether what was worked out of a source still holds, the letters its page shows against the columns its sheet
// keeps, when an address is refused and why, formulas said anew after rows moved, and the names of what reads a source. The page holds the sources, reads their rows, draws and saves; it asks these rules where
// it needs them, and each is asked once for a source as it stands, never for a cell. Values in, values out.
type Loose = Record<string, any>;                                      // a source's kept record, as it lies in the store
export type Mark = [rows: unknown, typed: unknown, rest: string];      // what the answers of a source were made of: its rows and words as they are, its own columns, keys and order as text
export interface Shown { kept: number[]; shown: number[] }             // the sheet's column of each letter of the page (-1: one of the reader's own), and the page's letter of each column
export interface PageOf { id: string; title: unknown; tab?: { of: string; name: unknown } }                             // a source in the app's list; a tab says its source and its own name
export interface Offered { id: string; name: string; cols: unknown[]; book?: string; tab?: string; no?: number }        // as the formulas are given it
export interface Reads { id: string; name: string; cols: string[]; cells: boolean }                                     // a source whose formulas read another; `cells`: by its cells
export interface SourceRules { labelled(head: readonly unknown[]): string[]; ownKey(column: Loose): string; look: { clean(look: unknown, keys: string[]): { order?: string[] } } }

// One set a page: a closed function, so none of these short names stands at the top of a script.
export function acrossSources() {
  function mark(d: Loose | null | undefined): Mark | null { return !d || !Array.isArray(d.rows) ? null : [d.rows, d.typed, JSON.stringify([d.calc || 0, d.keys || 0, (d.look && d.look.order) || 0])]; }
  function same(a: Mark | null | undefined, b: Mark | null | undefined): boolean { return !!a && !!b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
  // the page's order of columns is a look, kept by their keys, with the reader's own columns after the sheet's. `heads`: the sheet's first row as it shows; `col`: the sheet's own name of a column. null: the same letters
  function letters(d: Loose, heads: unknown[], S: SourceRules, col: (i: number) => unknown): Shown | null {
    var own: Loose[] = d.calc || [], n = heads.length, by: Record<string, string> = {}, at: Record<string, number> = {}; d.cols.forEach(function (k: string) { by[String((d.labels || {})[k] == null ? k : d.labels[k]).toLowerCase()] = k; });
    var N = S.labelled(heads).map(function (t, i) { return by[t.toLowerCase()] || "#" + col(i); }).concat(own.map(S.ownKey)); N.forEach(function (k, i) { at[k] = i; });
    var K = (S.look.clean(d.look, N).order || N).map(function (k) { return at[k] < n ? at[k] : -1; }); if (!own.length && K.every(function (x, i) { return x === i; })) return null;
    var W = N.map(function () { return -1; }); K.forEach(function (x, i) { if (x >= 0) W[x] = i; }); return { kept: K, shown: W };
  }
  // an address written for another shape of that sheet: #REF!, never the figure of another row, with the reason the last change of shape left where it was written for that one. `now`: the shape as it is, `w`: what it was written for
  function moved(source: Loose | null | undefined, now: string, w: string | undefined): { why: "moved"; told: string } {
    var tl = source && source.told; return { why: "moved", told: tl && tl.now === now && (tl.was === (w || "") || ((source || {}).past || []).some(function (x: Loose) { return x.w === (w || ""); })) ? String(tl.why) : "" };
  }
  // more than is read for one term: past the last column a sheet has, or over four million cells. `B`: [first row, last row, first column, last column], `rows`: how many the sheet has
  function over(B: readonly number[], rows: number): boolean { return B[2] >= 16384 || (Math.min(B[1], rows) - B[0] + 1) * (B[3] - B[2] + 1) > 4000000; }
  // the sources as the formulas are given them: two of one name are told apart, and a tab says its source, its own name and its place, as its file's formulas name it
  function listed(pages: PageOf[], records: Record<string, Loose>, offered: (id: string, title: unknown, d: Loose) => Offered, tabs: (id: string) => string[]): Offered[] {
    var n: Record<string, number> = {};
    return pages.map(function (p) { var o = offered(p.id, p.title, records[p.id]), k = o.name.toLowerCase(); n[k] = (n[k] || 0) + 1; if (n[k] > 1) o.name += " (" + n[k] + ")"; if (p.tab && p.tab.of) { o.book = String(p.tab.of); o.tab = String(p.tab.name || ""); o.no = tabs(p.id).indexOf(p.id); } return o; });
  }
  // a reader's formulas said anew for where the cells of `base` stand now: one written for the shape it had until now (`was`), or for one before it that still held (`pasts`); one written for yet another stays. null: none differs
  function anew(fm: any[][], base: string, was: string, pasts: { w: string; out: number[] }[], reread: (text: string, w: string, out?: number[]) => string): any[][] | null {
    var any = false, all = fm.map(function (f) { if (typeof f[2] !== "string" || f[2].indexOf("'#" + base) < 0) return f; var t = pasts.reduce(function (s, x) { return reread(s, x.w, x.out); }, reread(f[2], was)), g: any[]; if (t === f[2]) return f; any = true; g = f.slice(); g[2] = t; return g; });
    return any ? all : null;
  }
  // what a save is followed by, by name: a tab of the same source by its own name, any other by its title. `apart`: not all of them are tabs of it
  function followed(id: string, f: { tabs: string[]; pages: string[] }, pages: PageOf[]): { tabs: string[]; pages: string[]; apart: boolean } {
    var by: Record<string, PageOf> = {}, me: PageOf | undefined; pages.forEach(function (p) { by[p.id] = p; }); me = by[id];
    var sib = function (k: string) { return !!(me && me.tab && by[k] && by[k].tab && by[k].tab!.of === me.tab.of); }, name = function (k: string) { return sib(k) ? String(by[k].tab!.name || "") : by[k] ? String(by[k].title) : ""; };
    return { tabs: f.tabs.map(name).filter(Boolean), pages: f.pages.map(function (k) { return by[k] ? String(by[k].title) : ""; }).filter(Boolean), apart: !f.tabs.every(sib) };
  }
  // what reads a source, before it is taken out or removed: those that read its columns keep their last figures, those that read its cells say #REF! from then on; each by its name, with its columns that hold the formulas
  function readers(by: Reads[], id: string, pages: PageOf[]): { said: string; lines: string[] }[] {
    var of: Record<string, PageOf> = {}, me: PageOf | undefined; pages.forEach(function (p) { of[p.id] = p; }); me = of[id];
    var line = function (x: Reads) { var p = of[x.id]; return (p && p.tab && me && me.tab && p.tab.of === me.tab.of ? String(p.tab.name || "") : x.name) + (x.cols.length ? ": " + x.cols.join(", ") : ""); };
    var cols = by.filter(function (x) { return !x.cells; }), cells = by.filter(function (x) { return x.cells; }), out: { said: string; lines: string[] }[] = [];
    if (cols.length) out.push({ said: "These columns read it. They keep their last figures until they are changed:", lines: cols.map(line) });
    if (cells.length) out.push({ said: "These read its cells. Their formulas say #REF! until it is put back or they are changed:", lines: cells.map(line) });
    return out;
  }
  // whether the kept words of a slide hold a formula that reads `base`, by a column or by its cells
  function within(words: string, base: string): boolean { return /^[\[!]/.test(words.split("'#" + base).slice(1).map(function (t) { return (/^(?:~[a-z0-9]{1,12})?'([\[!])/.exec(t) || [])[1] || ""; }).join("")); }
  return { anew: anew, followed: followed, letters: letters, listed: listed, mark: mark, moved: moved, over: over, readers: readers, same: same, within: within };
}
