// A dashboard comes back as it was left: the filters, the tab, the saved view and the controllers a person left it with stand again when it is next opened, on this device alone. What is kept is the very
// value a link to a view holds, cleaned by the link's own rule (`link().clean`), so what the dashboard does not have any more is said. Two stores, one name:
//   the visit's own (`tab`)   what this tab showed: a page read again shows it, whatever another tab did meanwhile
//   the browser's (`own`)     what was left last, in whichever tab: the next visit, a new tab. Only what a person changed (`d`: f the filters, t the tab, w the view, c the controllers), one value a
//                             dashboard: two tabs' filters are never mixed into a view nobody chose. Read anew before every writing, so a tab never takes away what another left of another dashboard
// `p` is a print of the dashboard's own arrangement as it was left: where it is another by the next opening, the arrangement shows, and the tab and the view left are not put over it
//   read(key) -> { v: the value with its print `p`, d }, or null;  stands(key, l): it opened so in this tab (null: as it does by itself): read again it does the same, whatever another tab left;
//   keep(key, { v, p, d }, hand): it shows so now, `hand`: by a person's own act in this tab;  hand(): how many presses there were;
//   drop(key, gone): the star was pressed, which says how the next visit opens (the later of the two counts); `gone`: the dashboard is removed for good
// It remembers what this very tab left: a page makes one and keeps it.
import type { SmallStore } from './small-store.ts';

type View = Record<string, any>;                                     // what a link to a view holds
type All = Record<string, any>;                                      // every dashboard's, as it lies in a store
export interface LeftSo { v: View; p?: string; d: string }
export interface LeftAsk {
  tab(): SmallStore; own(): SmallStore;                              // the store that ends with the visit, and the browser's: asked anew inside each `try`
  link(): { clean(v: unknown): View | null; behind(): void };        // the rule of a link to a view: its cleaner, and what the link said is behind it now
  hand(): number;                                                    // a person's own presses and keys in this tab, counted
}

export function leftAsKept(ask: LeftAsk) {
  var NAME = "portal.left", MOST = 200, ROOM = 400000;
  function all(s: () => SmallStore): All { try { var v = JSON.parse(s().getItem(NAME) || "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
  var tab = ask.tab, own = ask.own;
  function put(s: () => SmallStore, key: string, v: View | null): void {
    var a = all(s), ks, t; delete a[key]; if (v) a[key] = v;      // the last one stands last: the oldest goes first where there are more than a browser needs
    ks = Object.keys(a); while (ks.length > MOST) delete a[ks.shift()!]; t = JSON.stringify(a); while (t.length > ROOM && ks.length > 1) { delete a[ks.shift()!]; t = JSON.stringify(a); }
    try { if (ks.length) s().setItem(NAME, t); else s().removeItem(NAME); } catch (e) {}      // no room: the page opens as it does by itself
  }
  // as it is kept: the value with its print `p` and the letters of what a person changed `d`; of that value those parts alone
  function flat(v: View, l: { p?: string; d?: string }): View { return Object.assign({}, v, { p: l.p || v.p || "", d: l.d }); }
  function parts(v: View, d: string): View { var o: View = {}; ([["f", "f"], ["f", "l"], ["t", "t"], ["w", "w"], ["w", "n"], ["c", "c"]] as [string, string][]).forEach(function (x) { if (d.indexOf(x[0]) >= 0 && v[x[1]] !== undefined) o[x[1]] = v[x[1]]; }); return o; }
  function whole(x: any): LeftSo | null { var v = ask.link().clean(x), d = x && typeof x.d === "string" && /^[ftwc]{1,4}$/.test(x.d) ? x.d : ""; if (!v || !d) return null; v.p = typeof x.p === "string" ? x.p.slice(0, 80) : ""; return { v: v, d: d }; }
  // is what the browser's store holds of a dashboard what this very tab left? Then what changed with it since (its arrangement, a name gone) goes along without another press
  var MINE: Record<string, string> = {}; function mine(key: string): boolean { return !!MINE[key] && JSON.stringify(all(own)[key]) === MINE[key]; }
  return {
    hand: ask.hand,
    read: function (key: string): LeftSo | null { var has = Object.prototype.hasOwnProperty, a = all(tab); if (has.call(a, key)) return whole(a[key]); a = all(own); return has.call(a, key) ? whole(a[key]) : null; },
    keep: function (key: string, l: LeftSo | null, hand: unknown): void { if (!l || !l.v) return; put(tab, key, flat(l.v, l)); if (hand || mine(key)) { put(own, key, flat(parts(l.v, l.d), l)); MINE[key] = JSON.stringify(all(own)[key]); } ask.link().behind(); },      // what the link said is behind it now
    stands: function (key: string, l: LeftSo | null): void { put(tab, key, l ? flat(l.v, l) : {}); },
    drop: function (key: string, gone?: unknown): void { put(own, key, null); if (gone) put(tab, key, null); }
  };
}
