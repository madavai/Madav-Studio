// A pivot said in words: the names of its values and fields, the sentence that says it whole, all that narrows it, and what its largest only leave out.
export interface PivotField { g?: string; w?: number; top?: number; rest?: number; min?: number | null; [more: string]: unknown }
export interface PivotValue { k?: string; ag?: string; as?: string; uname?: string }
export interface Pivot { v: PivotValue[]; r: PivotField[]; c: PivotField[]; f: PivotField[]; cut?: number }
export type PivotPiece = [words: string, name?: 1];      // 1: a name or a figure of the pivot's own, drawn apart
// How the place that shows it says things: a field's name, a value's, what a filter keeps ("" where it keeps everything), the app's own words in the
// reader's language, a figure, the tile's own filters, and whether a field's largest only can leave anything out.
export interface PivotNames {
  field: (e: PivotField) => string; value: (x: PivotValue) => string; only?: (e: PivotField) => string; words?: (t: string) => string; num?: (n: number) => string;
  own?: () => string[]; cuts?: (e: PivotField) => unknown;
}
// A total worked out: whether a depth left something out (`folded`) and how many stood there (`was`).
export interface PivotWorked { folded: (across: boolean, depth: number) => unknown; was: (across: boolean, depth: number) => unknown }

// ["the 5 largest of 12, the rest together"]
export function pivotNotes(pv: Pivot, W: PivotWorked): string[] {
  const out: string[] = [];
  if (pv.cut && W.folded(false, pv.r.length - 1)) out.push('the ' + pv.cut + ' largest of ' + W.was(false, pv.r.length - 1) + ', the rest together');
  pv.r.forEach((e, d) => { if (e.top && W.folded(false, d)) out.push((d ? 'the ' + e.top + ' largest of each group' : 'the ' + e.top + ' largest of ' + W.was(false, d)) + (e.rest === 0 ? ', the rest not shown' : ', the rest together')); });
  return out;
}

// `low`: a label inside a sentence, its first letter small where it is no name; `as`: how the value is shown ("Share of row"), in words.
export function pivotValue(x: PivotValue, label: string, low: (t: string) => string, as: string): string {
  if (x.uname) return x.uname;
  const ag = x.k ? x.ag || 'count' : x.ag || '';
  const base = ag === 'avg' ? 'Average ' + low(label) : ag === 'count' ? 'Count of ' + low(label) : ag === 'diff' ? 'Different ' + low(label) : ag === 'min' ? 'Smallest ' + low(label)
    : ag === 'max' ? 'Largest ' + low(label) : ag === 'med' ? 'Middle ' + low(label) : ag === 'sd' ? 'Spread of ' + low(label) : label;
  return x.as ? base + ', ' + low(as) : base;
}
// "Order date, quarter"; a column named Month by month is "Month". `step`: the word of the step its dates are grouped by, "" where there is none.
export function pivotField(e: PivotField, label: string, step: string, low: (t: string) => string): string {
  return label + (step && step.toLowerCase() !== String(label).toLowerCase() ? ', ' + low(step) : '') + (e.w ? ', in steps of ' + e.w : '');
}

// "Shows Revenue for each Region, then Country, across Quarter, only 2026."
export function pivotSays(pv: Pivot, N: PivotNames): PivotPiece[] {
  let out: PivotPiece[] = [];
  const put = (t: string, b?: boolean): void => { out.push(b ? [t, 1] : [t]); };
  const join = <T>(list: T[], name: (x: T) => string, sep: string): void => { list.forEach((e, i) => { if (i) put(sep); put(name(e), true); }); };
  if (!pv.v.length) put('Nothing to work out yet'); else { put('Shows '); join(pv.v, N.value, ' and '); }
  if (pv.r.length) { put(' for each '); join(pv.r, N.field, ', then '); }
  if (pv.c.length) { put(', across '); join(pv.c, N.field, ', then '); }
  out = out.concat(pivotNarrows(pv, N));
  put('.');
  return out;
}
// All that narrows the figures (", only Shop", ", keeping the 5 largest of Product"): under a picture of the table too.
export function pivotNarrows(pv: Pivot, N: PivotNames): PivotPiece[] {
  const out: PivotPiece[] = [], put = (t: string, b?: boolean): void => { out.push(b ? [t, 1] : [t]); };
  const only = pv.f.concat(pv.r, pv.c).map((e) => (N.only ? N.only(e) : '')).filter(Boolean);
  if (only.length) { put(', only '); only.forEach((t, i) => { if (i) put(' and '); put(t, true); }); }
  // a field that keeps its largest or those of at least so much, and the tile's own filter
  pv.r.concat(pv.c).forEach((e) => {
    if (e.top && (!N.cuts || N.cuts(e))) { put(', keeping '); put(N.words ? N.words('the ' + e.top + ' largest') : 'the ' + e.top + ' largest', true); put(' of '); put(N.field(e), true); }
    if (e.min != null) { put(', keeping '); put(N.field(e), true); put(' of at least '); put(N.num ? N.num(e.min) : String(e.min), true); }
  });
  (N.own ? N.own() : []).forEach((t) => { put(', where '); put(t, true); });
  return out;
}
