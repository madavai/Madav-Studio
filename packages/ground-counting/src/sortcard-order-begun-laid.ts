// An order of one's own for the values of a column: what it begins with, how it is laid on the values there are now, and how it is kept. Values in, values out.

// What the rules of names say, handed in: how a name reads without its marks, and where each stands in the order of names.
export interface Naming { filters: { bare(name: string): unknown }; names: { places(first: string[], names: string[]): { get(name: string): unknown } } }

var RUNS = [["mon", "tue", "wed", "thu", "fri", "sat", "sun"], ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
  ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"],
  ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]];
// The order one's own begins with: as they follow one another where they are days of the week or months, else by name.
export function orderBegin(names: readonly unknown[] | null | undefined, P: Naming): string[] {
  var l = Array.from(new Set((names || []).map(String))).filter(function (t) { return P.filters.bare(t) !== ""; }), low = function (t: string) { return t.trim().toLowerCase().replace(/\.$/, ""); }, run = RUNS.filter(function (r) { return l.length > 1 && l.every(function (t) { return r.indexOf(low(t)) >= 0; }); })[0];
  if (run) return l.sort(function (a, b) { return run!.indexOf(low(a)) - run!.indexOf(low(b)); }); var M = P.names.places([], l); return l.sort(function (a, b) { return (M.get(a) as number) - (M.get(b) as number); });
}
// The names there are, in that order; those it does not know yet stand at the end, and are named (`fresh`).
export function orderLaid(own: readonly string[] | null | undefined, now: readonly unknown[] | null | undefined, P: Naming): { list: string[]; fresh: string[] } { var l = orderBegin(now, P), has = new Set(l), had = new Set(own || []); return { list: (own || []).filter(function (t) { return has.has(t); }).concat(l.filter(function (t) { return !had.has(t); })), fresh: l.filter(function (t) { return !had.has(t); }) }; }
// That order with the names a file does not bring just now where they stood.
export function orderKept(list: readonly string[], own: readonly string[] | null | undefined): string[] { var out = list.slice(), has = new Set(list), last = ""; (own || []).forEach(function (t) { if (!has.has(t)) { out.splice(last === "" ? 0 : out.indexOf(last) + 1, 0, t); has.add(t); } last = t; }); return out; }
