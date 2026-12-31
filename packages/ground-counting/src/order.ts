// The order a chart's members stand in: by figure, by name, as in the data, by another figure or by hand. Values in, an order out; the app and a downloaded file ask it alike.
// What a chart keeps:  sort  "value" (largest first), "name", "data" (as its rows have them), "by" (another figure: `sb`, a measure's key), "hand"
//                      up    1: turned round (smallest first, Z to A)         tl   1: of `top` so many, the smallest rather than the largest
//                      hand  a grouping, or "*" where several stand together -> the names in the order given by hand; a member it does not name stands last
//                      so    1: the colours of a split, their legend and a funnel's stages stand in that order too

export interface Ordered { sort?: any; up?: any; tl?: any; hand?: any; so?: any; sb?: any; top?: any }
export interface OrderBy {
  val?: any;                                                          // a member's figure
  by?: any;                                                           // its other figure
  name?: any;                                                         // its name, as it is kept
  sorter?: any;                                                       // two names compared
  hand?: readonly string[] | null;                                    // the names in the order given by hand, for these members
}
export interface OrderAsk { inData(a: string, b: string): number }    // the order "as in the data" of two members

export function orderRules(ask: OrderAsk) {
  // the ways, in the order of their tiles: a value, its word, its word turned round
  var HOWS: [string, string, string][] = [["value", "Largest first", "Smallest first"], ["name", "By name", "Z to A"], ["data", "As in the data", "Last row first"], ["by", "By another figure", "Its smallest first"], ["hand", "By hand", "Turned round"]], ALL = "*", MOST = 300;
  function names(l: any): string[] { var seen: Record<string, number> = {}; return (Array.isArray(l) ? l : []).map(String).filter(function (n: string) { if (n.length > 200 || seen["=" + n]) return false; seen["=" + n] = 1; return true; }).slice(0, MOST); }
  // an order kept as it was before it could be turned round, asked of another figure or made by hand
  function plain(d: Ordered): boolean { return !d.up && !d.so && d.sort !== "by" && d.sort !== "hand"; }
  // those keys of a description made safe ({} where it stands as ever); `meas`: is there such a measure
  function clean(d: Ordered, meas: (k: string) => unknown): Ordered {
    var o: Ordered = {}, h: Record<string, string[]> = {}; if (d.sort === "by" || d.sort === "hand") o.sort = d.sort; if (d.sort === "by") { if (d.sb && meas(String(d.sb))) o.sb = String(d.sb); else delete o.sort; }
    if (d.hand && typeof d.hand === "object" && !Array.isArray(d.hand)) Object.keys(d.hand).slice(0, 6).forEach(function (k) { var l = names(d.hand[k]); if (l.length && /^[\w~:*-]{1,40}$/.test(k)) h[k] = l; });
    if (o.sort === "hand") { if (Object.keys(h).length) o.hand = h; else delete o.sort; }
    if (d.up) o.up = 1; if (d.tl && +d.top) o.tl = 1; if (d.so && (o.up || o.sort || d.sort === "name" || d.sort === "data")) o.so = 1; return o;
  }
  // the same description for the colours of its split: in the chart's order, or, where `so` is not said, the largest first
  function for2(d: Ordered): Ordered { return d.sort === "data" && !d.up ? { sort: "data" } : d.so ? d : { sort: "value" }; }
  // the keys in order, "~" (the rest) last
  function sort(keys: readonly string[], d: Ordered, o: OrderBy): string[] {
    var how = d.sort || "value", rest = keys.indexOf("~") >= 0, l = keys.filter(function (k) { return k !== "~"; }), turn = d.up ? -1 : 1, IN = ask.inData, at: Record<string, number> = {}, nm: Record<string, any> = {};
    function figs(f: (k: string) => any) { l.sort(function (x, y) { var a = f(x), b = f(y); if (a == null || b == null) return a == null && b == null ? IN(x, y) : a == null ? 1 : -1; return (b - a) * turn || IN(x, y); }); }
    if (how === "hand" && o.hand) {
      o.hand.forEach(function (n, i) { at["=" + n] = i + 1; }); l.forEach(function (k) { nm[k] = at["=" + o.name(k)] || 0; });
      l.sort(function (x, y) { var a = nm[x], b = nm[y]; return !a || !b ? (a ? -1 : b ? 1 : IN(x, y)) : (a - b) * turn; });
    } else if (how === "name") { l.forEach(function (k) { nm[k] = String(o.name(k)); }); l.sort(function (x, y) { return (o.sorter ? o.sorter(nm[x], nm[y]) : nm[x].localeCompare(nm[y])) * turn; }); }
    else if (how === "data") l.sort(function (x, y) { return IN(x, y) * turn; });
    else if (how === "by" && o.by) figs(o.by); else figs(o.val);
    return rest ? l.concat("~") : l;
  }
  // which of the members show, in one word: "The 8 largest of 12."; `stood`: they stand over time or as in the data, so the first of them are drawn, whatever their figures
  function which(d?: Ordered | null, stood?: unknown): string { d = d || {}; return stood || d.sort === "name" || d.sort === "by" || d.sort === "hand" || (d.up && d.sort === "data") ? "first" : d.up && (d.sort || "value") === "value" ? "smallest" : "largest"; }
  // the list with one of them at another place
  function moved<T>(list: readonly T[], from: number, to: number): T[] { var l = list.slice(), x = l.splice(from, 1)[0]; if (x !== undefined) l.splice(Math.max(0, Math.min(l.length, to)), 0, x); return l; }
  return { HOWS: HOWS, ALL: ALL, clean: clean, plain: plain, for2: for2, sort: sort, which: which, moved: moved };
}
