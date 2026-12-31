// What a link to another source gives: each of that source's figures as a measure here, counted once for each value of the linked column. Values in, values out;
// what stays with the page is handed in, and asked each time.

type Loose = Record<string, any>;                                     // a source as it lies in the store
export interface JoinedAsk {
  other(source: string): Loose | null | undefined;                    // the other source, under the names its columns have now
  meet(names: unknown, name: unknown, theirs: unknown, ours: unknown): number[];      // a name's places among names written another way
  hundred(source: Loose, column: string): number; percent(source: Loose, column: string): unknown;
  mean(sum: any, figure: any): any; value(figure: unknown): number | null; word(label: string): string;
}
export interface JoinedMeasure { label: string; ids(line: any): (string | undefined)[]; worth(id: string): any; avg?: boolean | undefined; pct?: unknown; one: string; many: string; span: string; note: string; seen(id: string): number; whole(): number; of: string }

function asSaid(t: unknown): string { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }

export function sheetJoined(d: Loose, measures: Record<string, JoinedMeasure>, ask: JoinedAsk): void {
  var C: Record<string, number> = {}; d.cols.forEach(function (n: string, i: number) { C[n] = i; });
  (d.links || []).forEach(function (l: { id: string; a: string; b: string; to: string }) {
    var o = ask.other(l.to); if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims[l.b]) return;
    var bi = o.cols.indexOf(l.b), pl = function (v: any) { return Array.isArray(v) ? v[0] : v; }, wi = o.cols.indexOf("~n"), theirs: string[] = o.dims[l.b].map(asSaid), fa = (d.face || {})[l.a], fb = (o.face || {})[l.b], ai = C[l.a]!, tot: Record<string, Record<string, any>> = {};
    // a value's own rows there: by its words, and where one of the two columns is named as a workbook's sheet shows, by its figure (a new source's 25% and an older one's 0.25)
    var names: (string | undefined)[][] = d.dims[l.a].map(function (n: unknown) { var w = [asSaid(n)]; if (fa === 1 || fb === 1) ask.meet(o!.dims[l.b], n, fb, fa).forEach(function (i) { if (w.indexOf(theirs[i]) < 0) w.push(theirs[i]!); }); return w; });
    o.sums.concat(["rows"]).forEach(function (mk: string) {
      var mi = o!.cols.indexOf(mk), w: Record<string, any> = tot[mk] = {}, mean = mk !== "rows" && (o!.avg || []).indexOf(mk) >= 0, x = mean ? ask.hundred(o!, mk) : 1;
      // One its own source averages, a Kind chosen there or the reader's rule, is averaged here too: of each value of the linked column its sum and how many figures it holds
      if (mean) o!.rows.forEach(function (r: any) { var id = asSaid(o!.dims[l.b][r[bi]]), v = r[mi]; w[id] = ask.mean(w[id], Array.isArray(v) ? [v[0] * x, v[1]] : ask.value(v) === null ? null : v * x); });
      else o!.rows.forEach(function (r: any) { var id = asSaid(o!.dims[l.b][r[bi]]); w[id] = (w[id] || 0) + (mk === "rows" ? wi < 0 ? 1 : r[wi] : pl(r[mi])); });
      var label = (mk === "rows" ? "Rows" : o!.labels[mk]) + " (" + o!.title + ")";
      // `seen`, `whole`, `of`: how many rows of the joined source stand behind an ID, how many it holds, its name: the engine says with them how much of it a figure covers
      measures["j" + l.id + "_" + mk] = { label: label, ids: function (r: any) { return names[r[ai]] || [undefined]; }, worth: function (id: string) { return w[id] || (mean ? null : 0); }, avg: mean || undefined, pct: (mean && ask.percent(o!, mk)) || undefined, one: ask.word(label), many: ask.word(label), span: "all of " + o!.title, note: "Joined on " + d.labels[l.a],
        seen: function (id: string) { return Object.prototype.hasOwnProperty.call(tot.rows!, id) ? tot.rows![id] : 0; }, whole: function () { var n = 0; Object.keys(tot.rows!).forEach(function (id) { n += tot.rows![id]; }); return n; }, of: o!.title };
    });
  });
}
