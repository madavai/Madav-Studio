// Earlier versions of whatever a person keeps (step VS1: "yesterday's version is gone after Save"): which are kept and for how long, how they are kept beside the record itself, and what the list of them shows.
// A version is the thing as it stood until a save took its place. A large source is not kept twice: each of its parts in the store has a name, given once and never used again; a save writes the parts that
// changed under new names, hands the ones they replace to the versions that still name them, and leaves the others where they are. A version is a head that names its parts, so any one can go without another
// being touched. In the store, beside the record `page:<id>`:
//   was:page:<id>           the index: [{ id, at: when it was made, left: until when it stood, made: by what, rows, names: its parts }], the oldest first
//   was:page:<id>~<version> its head;   was:page:<id>#<name>  a part no longer in the record itself
//
//   keep(list, now)         -> { keep, drop }: every version that stood until today or yesterday, then the last of each day, for 30 days
//   marks(head)             the lists a head says are cut, in the store's order: [["rows", { n, parts }], ["typed", { n, parts }]]
//   same(a, b)              whether two parts read the same
//   recut(old, list, per)   a list cut where the parts it had still stand, wherever they moved to: -> [{ from: the old part it is, -1 a new one, rows }]. So rows put in or taken out change the part they
//                           stand in and no other; a new part holds `per` entries (half as many more before it is split)
//   plan(names, from, name) `names` of the parts as they stand, `from` the old part each new one is: -> { names, put: [the places to write], gone: [the places whose part is not in the record any more] }
//   lines(tabs, now)        what the list shows. tabs: [{ id, since, now: { at, made, rows }, was: index }], a source's tabs; a line is a moment and the whole source as it stood then:
//                           [{ at, made, tab, on: it is the one in use, of: { tab's id: version's id }, miss: [tabs with no state of then left] }], the newest first; of a day before yesterday its last moment alone
//   days(lines)             the same by day: [{ day: "2026-12-24", lines }]
//   oldest(all, n)          all: { kind: index }: -> [[kind, version]] the oldest `n` of them all, never the newest of a thing (what goes first as the browser's room runs short)
//   put, list, load, room, told   the keeping itself, in the store's own transaction: what is asked of it, its order and every waiting point are the keeping. None is added, none is taken away.
import type { LocalDay } from './drive-saved-copy-parts.ts';
import type { SmallStore } from './small-store.ts';

type Loose = any;
type Parts = Loose[][];
export interface Version { id: string; at: string; left: string; made: Loose; rows: number; names: string[] }
export interface VersionsStore {                                       // what the store hands over (`versions` of `ingest-browser-store-unsaved.ts`)
  tx(mode: string, act: (store: Loose) => unknown, big?: boolean): Promise<Loose>;
  key(kind: string): string;
  tail: string;
  cut(kind: string, record: Loose): { head: Loose; parts: Parts };
  mark(head: Loose): string;
  held(rows: Loose): string;                                           // the mark they were written with
  did(count: string): void;
  drop(store: Loose, kind: string, from: number): void;
}
export interface VersionsAsk {
  store(): VersionsStore;
  sources(): { SHEET_LISTS: string[]; MAPS: string[]; bulk(record: Loose): Parts; rowsOf(data: Loose): number; whole(head: Loose, parts: Loose[]): Loose };      // how a source is cut and put together
  small(): SmallStore;                                                 // what this browser keeps as texts; it may be full or refused
  between(from: string, to: string): Loose;                            // every name of the store from one to the other
  now(): number; written(): string;                                    // the time of now, in milliseconds and as it is written
  chance(): number;                                                    // a throw of the dice, 0 to 1
  read(written: any): number; time(when: any): number;                 // a written time in milliseconds, and any time in milliseconds, or no number
  day(when: any, back: number): LocalDay | null;                       // the reader's own day of a time, so many days before it; null where it is no time
}

export function earlierVersions(ask: VersionsAsk) {
  var DAYS = 30, DAY = 86400000, NEAR = 2000, WAS = "was:";
  function two(n: number): string { return (n < 10 ? "0" : "") + n; }
  function named(d: LocalDay | null): string { return !d ? "" : d.year + "-" + two(d.month + 1) + "-" + two(d.date); }
  function dayOf(t: Loose): string { return named(ask.day(t, 0)); }
  function before(now: Loose, n: number): string { return named(ask.day(now, n)); }
  // ---- how many are kept
  function keep(list: Loose[], now: Loose): { keep: Loose[]; drop: Loose[] } {
    var last: Record<string, Loose> = {}, near = before(now, 1), out: { keep: Loose[]; drop: Loose[] } = { keep: [], drop: [] }, t = ask.time(now);
    list.forEach(function (v) { var d = dayOf(v.at); if (!last[d] || last[d].at <= v.at) last[d] = v; });
    list.forEach(function (v) {
      var on = dayOf(v.left) >= near || (last[dayOf(v.at)] === v && dayOf(v.left) > dayOf(v.at) && t - ask.read(v.left) <= DAYS * DAY);
      out[on ? "keep" : "drop"].push(v);
    }); return out;
  }
  function oldest(all: Record<string, Loose[]>, n: number): [string, string][] {
    var l: [string, string, Loose][] = []; Object.keys(all).forEach(function (k) { all[k]!.slice(0, -1).forEach(function (v) { l.push([k, v.id, v.left]); }); });
    return l.sort(function (a, b) { return a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0; }).slice(0, n).map(function (x) { return [x[0], x[1]]; });
  }
  // ---- the parts
  function marks(head: Loose): [string, Loose][] {      // where a head says a list is cut: { n, parts } each, by the list, in the order of the source's own parts
    var d = head && head.data, out: [string, Loose][] = [], cut = function (v: Loose) { return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0; }, put = function (k: string, v: Loose) { if (cut(v)) out.push([k, v]); };
    if (!d || typeof d !== "object" || !cut(d.rows)) return out;
    put("rows", d.rows); if (d.dims && !Array.isArray(d.dims)) Object.keys(d.dims).forEach(function (g) { put("dims/" + g, d.dims[g]); }); put("typed", d.typed);
    if (d.sheet && typeof d.sheet === "object") { put("sheet", d.sheet.rows); ask.sources().SHEET_LISTS.forEach(function (j) { put("sheet/" + j, d.sheet[j]); }); }
    ask.sources().MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function (g) { put(m + "/" + g, d[m][g]); }); });      // the lists a column of its own: the words of a figure's cells, what a formula's column gives (step OE1c)
    return out;
  }
  function same(a: Loose, b: Loose): boolean {
    if (a === b) return true; if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return a !== a && b !== b;
    var i, k; if (Array.isArray(a)) { if (!Array.isArray(b) || a.length !== b.length) return false; for (i = 0; i < a.length; i++) if (a[i] !== b[i] && !same(a[i], b[i])) return false; return true; }
    if (Array.isArray(b)) return false; k = Object.keys(a); if (k.length !== Object.keys(b).length) return false; for (i = 0; i < k.length; i++) if (!Object.prototype.hasOwnProperty.call(b, k[i]!) || !same(a[k[i]!], b[k[i]!])) return false; return true;
  }
  function recut(old: Parts, list: Loose[], per: number): { from: number; rows: Loose[] }[] {
    var out: { from: number; rows: Loose[] }[] = [], end = 0, from = 0, shift = 0, more = list.length - old.reduce(function (n, p) { return n + p.length; }, 0);
    var fits = function (p: Loose[], at: number) { if (at < end || at + p.length > list.length) return false; for (var i = 0; i < p.length; i++) if (p[i] !== list[at + i] && !same(p[i], list[at + i])) return false; return true; };
    // changed at several places: looked for within NEAR entries of where it would stand, by its first and last entry, and read whole a few times at the most
    var near = function (p: Loose[], at: number): number | undefined { for (var k = 1, n = 0; k <= NEAR && n < 4; k++) for (var q = -1; q < 2; q += 2) { var x = at + q * k; if (x < end || x + p.length > list.length || !same(p[0], list[x]) || !same(p[p.length - 1], list[x + p.length - 1])) continue; n++; if (fits(p, x)) return x; } return undefined; };
    var fill = function (to: number) { while (end < to) { var n = to - end <= per * (old.length ? 1.5 : 1) ? to - end : Math.min(per, to - end); out.push({ from: -1, rows: list.slice(end, end + n) }); end += n; } };      // a part that stood may grow by half, so rows put in move none after it; a first cut is the store's own
    old.forEach(function (p, j) {
      var s = from; from += p.length; if (!p.length) return; var at: number | undefined = [s + shift, s, s + more].filter(function (x) { return fits(p, x); })[0]; if (at === undefined) at = near(p, s + shift); if (at === undefined) return;
      fill(at); shift = at - s; out.push({ from: j, rows: p }); end = at + p.length;
    }); fill(list.length);
    // rows put in between two parts, before the first or after the last join the part beside them, so no part after them changes its place in the store
    for (var i = 0; i < out.length; i++) {
      var x = out[i]!, a = out[i - 1], b = out[i + 1], ja = a ? a.from : -1, jb = b ? b.from : old.length; if (x.from >= 0 || (a && ja < 0) || jb < 0 || jb !== ja + 1) continue;
      var by = a || b; if (!by || by.rows.length + x.rows.length > per * 1.5) continue; x.rows = a ? a.rows.concat(x.rows) : x.rows.concat(b!.rows); out.splice(a ? i - 1 : i + 1, 1); if (a) i--;
    } return out;
  }
  function plan(names: string[], from: number[], name: () => string): { names: string[]; put: number[]; gone: number[] } {
    var stays: Record<number, number> = {}, out: { names: string[]; put: number[]; gone: number[] } = { names: [], put: [], gone: [] };
    from.forEach(function (j, i) { if (j < 0) { out.names.push(name()); out.put.push(i); return; } out.names.push(names[j]!); stays[j] = 1; if (j !== i) out.put.push(i); });      // the same part at another place in the store
    names.forEach(function (n, j) { if (!stays[j]) out.gone.push(j); }); return out;
  }
  // ---- what the list shows
  function lines(tabs: Loose[], now: Loose): Loose[] {
    var near = before(now, 1), all: Loose[] = [], had: Loose = {}, seen: Loose = {}, day: Loose = {}, many = tabs.length > 1;
    tabs.forEach(function (t) { t.was.map(function (v: Loose) { return { id: v.id, at: v.at, made: v.made, rows: v.rows }; }).concat([{ id: "", at: t.now.at, made: t.now.made, rows: t.now.rows }]).forEach(function (v: Loose) { all.push({ at: v.at, made: v.made, rows: v.rows, tab: t.id, v: v.id }); }); });
    all.sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
    var out: Loose[] = []; all.forEach(function (x) {
      if (had[x.at]) return; var set = (x.made && x.made.set) || all.some(function (y) { return y !== x && y.at === x.at; }), of: Loose = {}, on = true, miss: Loose[] = []; if (x.made && x.made.set) { if (seen[set]) return; seen[set] = 1; } had[x.at] = 1;      // one file that brought several tabs is one moment, its last
      tabs.forEach(function (t) {
        var got: Loose = t.id === x.tab ? { id: x.v } : null; if (!got) { if (t.now.at <= x.at) got = { id: "" }; else t.was.forEach(function (v: Loose) { if (v.at <= x.at) got = { id: v.id }; }); }      // the state that stood then
        if (!got) { if (t.since && t.since <= x.at) miss.push(t.id); return; } of[t.id] = got.id; if (got.id) on = false;
      });
      if (out.length && on) return;
      if (dayOf(x.at) < near) { if (day[dayOf(x.at)]) return; day[dayOf(x.at)] = 1; }
      var m = x.made; if (m && m.set && m.k === "newer") m = Object.assign({}, m, { rows: all.reduce(function (n, y) { return n + (y.made && y.made.set === m.set ? y.made.rows : 0); }, 0) });      // what the one file brought to all of them
      var tab = many && !set ? x.tab : "", rows = x.rows; if (m && m.set && m.k === "read") all.some(function (y) { if (!y.made || y.made.set !== m.set || y.made.k === "read") return false; m = y.made; rows = y.rows; tab = many ? y.tab : ""; return true; });      // (step WB1b) a save that moved what other tabs read: the moment tells the save and its tab, not the formulas said anew after it
      out.push({ at: x.at, made: m, rows: rows, tab: tab, on: on, of: of, miss: miss });      // `miss`: tabs whose state of then is let go already: they stay as they are, and the list says so
    }); return out;
  }
  function days(l: Loose[]): { day: string; lines: Loose[] }[] { var out: { day: string; lines: Loose[] }[] = []; l.forEach(function (x) { var d = dayOf(x.at), z = out[out.length - 1]; if (z && z.day === d) z.lines.push(x); else out.push({ day: d, lines: [x] }); }); return out; }

  // ---- the keeping. `T` is what the store hands over: { tx, key(kind), tail, cut(kind, record), mark(head), held(rows) -> the mark they were written with, did(count), drop(st, kind, from) }
  var N = 0; function fresh(): string { return ask.now().toString(36) + (N++).toString(36) + ask.chance().toString(36).slice(2, 7); }
  function namesOf(head: Loose): string[] | null { var r = head && head.data && head.data.rows; return r && !Array.isArray(r) && Array.isArray(r.names) ? r.names : null; }
  // the index as it will be kept: the versions let go deleted, with the parts nothing names any more
  function tidy(st: Loose, T: VersionsStore, kind: string, list: Version[], going: Version[]): Record<string, number> {
    var need: Record<string, number> = {}, k = WAS + kind; list.forEach(function (v) { v.names.forEach(function (n) { need[n] = 1; }); });
    going.forEach(function (v) { st["delete"](k + "~" + v.id + T.tail); v.names.forEach(function (n) { if (!need[n]) st["delete"](k + "#" + n + T.tail); }); });
    if (list.length) st.put(list, k + T.tail); else st["delete"](k + T.tail); return need;
  }
  function bare(head: Loose): string {      // a head without what every save writes anew: two that read the same hold the same
    var o: Loose = Object.assign({}, head, { when: 0, made: 0, tile: 0, health: 0 }), d = o.data = Object.assign({}, head.data); if (d.rows && !Array.isArray(d.rows)) d.rows = d.rows.n; d.source = Object.assign({}, d.source, { edits: 0 }); return JSON.stringify(o);
  }
  // one save in the store's own transaction. `o`: { was: the record as this page holds it, made: what the save did (none: it makes no version), since: when the thing was first kept (a state no save made is as old as that, whatever was written of its look since) }; `then(lists, mark)` as the store's own
  function put(st: Loose, T: VersionsStore, kind: string, record: Loose, o: Loose, then?: (lists: Parts, mark: string) => void): void {
    var S = ask.sources(), c = T.cut(kind, record), of = S.bulk(record), k = WAS + kind, m1 = marks(c.head), q = st.get(T.key(kind)), qi = st.get(k + T.tail), now = ask.written();
    qi.onsuccess = function () {
      var was = q.result || null, list: Version[] = (qi.result || []).slice(), m0 = marks(was), need = m0.reduce(function (n, x) { return n + x[1].parts; }, 0), names0: string[] = namesOf(was)!, rec = o.was, hm = rec && rec.data && Array.isArray(rec.data.rows) ? T.held(rec.data.rows) : "";
      if (!names0) for (names0 = []; names0.length < need;) names0.push(fresh());
      // what stands, from this page's own memory where it is what the store holds (cut as the store's head says), else read from the store: another window wrote it, or this page never read it
      var sizes = need && was.data.rows.cuts, old: Parts | null = null, l0 = need && hm && hm === T.mark(was) ? S.bulk(rec) : null;
      if (l0 && l0.length === m0.length) { if (!sizes) old = T.cut(kind, rec).parts; else { old = []; l0.forEach(function (l, i) { var o = 0; sizes[i].forEach(function (n: number) { old!.push(l.slice(o, o + n)); o += n; }); }); } if (old.length !== need) old = null; }
      if (old || !need) { go(old || []); return; }
      old = []; names0.forEach(function (x, i) { var g = st.get(kind + "#" + i + T.tail); g.onsuccess = function () { T.did("partGet"); old![i] = g.result || []; if (!--need) go(old!); }; });
      function go(old: Parts) {
        var at0: Record<string, [number, number]> = {}, n0 = 0, n1 = 0, parts: Parts = [], from: number[] = [], cuts: number[][] = []; m0.forEach(function (x) { at0[x[0]] = [n0, x[1].parts]; n0 += x[1].parts; });
        m1.forEach(function (x, i) {
          var even = c.parts.slice(n1, n1 += x[1].parts), a = at0[x[0]], l = recut(a ? old.slice(a[0], a[0] + a[1]) : [], of[i]!, even[0]!.length);
          if (l.length > even.length * 2 + 2) l = even.map(function (q) { return { from: -1, rows: q }; });      // cut too small by many changes: evenly again
          x[1].parts = l.length; cuts.push(l.map(function (q) { return q.rows.length; })); l.forEach(function (q) { parts.push(q.rows); from.push(q.from < 0 ? -1 : a![0] + q.from); });
        });
        var p = plan(names0, from, fresh), touched = p.put.length > 0 || p.gone.length > 0, m = o.made && was ? o.made : null, going: Version[] = [];
        if (m && !touched && bare(was) === bare(c.head)) m = null;      // nothing changed: no version
        if (m) { var v: Version = { id: fresh(), at: (was.made && was.made.at) || o.since || was.when || now, left: now, made: was.made || null, rows: S.rowsOf(was.data || {}), names: names0 }, h = was; if (n0 && !namesOf(was)) { h = Object.assign({}, was, { data: Object.assign({}, was.data) }); h.data.rows = Object.assign({}, was.data.rows, { names: names0 }); } st.put(h, k + "~" + v.id + T.tail); T.did("versPut"); list.push(v); }
        if (m || list.length) { var K = keep(list, now); list = K.keep; going = K.drop; var used = tidy(st, T, kind, list, going); p.gone.forEach(function (i) { if (used[names0[i]!]) { st.put(old[i], k + "#" + names0[i] + T.tail); T.did("versPart"); } }); }
        c.head.made = m ? Object.assign({ at: now }, m) : (was && was.made) || null; if (!c.head.made) delete c.head.made;
        var mark = touched || !T.mark(was) ? (parts.length ? fresh() : "") : T.mark(was); if (parts.length) { c.head.data.rows.v = mark; c.head.data.rows.names = p.names; c.head.data.rows.cuts = cuts; }
        st.put(c.head, T.key(kind)); if (!p.put.length) T.did("headPut"); p.put.forEach(function (i) { st.put(parts[i], kind + "#" + i + T.tail); T.did("partPut"); });
        if (parts.length < n0) T.drop(st, kind, parts.length); if (then) then(of, mark);
      }
    };
  }
  // -> a promise of { now: { at, made, rows }, was: the index } of a thing, nothing read but its head and its index; what is past its days is let go here too
  function list(kind: string): Promise<{ now: { at: string; made: Loose; rows: number } | null; was: Version[] }> {
    var T = ask.store(), out: { now: { at: string; made: Loose; rows: number } | null; was: Version[] } = { now: null, was: [] }; return T.tx("readwrite", function (st) {
      var q = st.get(T.key(kind)), qi = st.get(WAS + kind + T.tail); qi.onsuccess = function () {
        var h = q.result; if (h) out.now = { at: (h.made && h.made.at) || h.when || "", made: h.made || null, rows: ask.sources().rowsOf(h.data || {}) }; var K = keep(qi.result || [], ask.written()); out.was = K.keep; if (K.drop.length) tidy(st, T, kind, K.keep, K.drop);
      }; return null;
    }).then(function () { return out; });
  }
  // -> a promise of a version's record, whole; null where it, or a part of it, is not there
  function load(kind: string, id: string): Promise<Loose> {
    var T = ask.store(), parts: Loose[] = [], head: Loose = null, lost = false; return T.tx("readonly", function (st) {
      var q = st.get(T.key(kind)), g = st.get(WAS + kind + "~" + id + T.tail); g.onsuccess = function () {
        head = g.result || null; var live = namesOf(q.result) || [], at: Record<string, number> = {}; live.forEach(function (n, i) { at[n] = i; });
        (namesOf(head) || []).forEach(function (n, i) { var r = st.get(at[n] === undefined ? WAS + kind + "#" + n + T.tail : kind + "#" + at[n] + T.tail); r.onsuccess = function () { T.did("partGet"); parts[i] = r.result; if (r.result == null) lost = true; }; });
      }; return null;
    }).then(function () { if (!head || lost) return null; var w = ask.sources().whole(head, parts); delete w.made; return w; });
  }
  // the browser has no room: the oldest versions go, a quarter of them at a time and never the newest of a thing -> a promise of how many went
  var FULL = "portal.versions";
  function room(): Promise<number> {
    var T = ask.store(), all: Record<string, Version[]> = {}, n = 0; return T.tx("readwrite", function (st) {
      var q = st.getAllKeys(ask.between(WAS, WAS + "\uffff")); q.onsuccess = function () {
        var l: string[] = (q.result || []).map(String).filter(function (k: string) { return k.slice(-T.tail.length) === T.tail && !/[~#]/.test(k.slice(0, -T.tail.length)); }), left = l.length;
        l.forEach(function (k) { var g = st.get(k); g.onsuccess = function () { all[k.slice(WAS.length, -T.tail.length)] = g.result || []; if (--left) return;
          var sum = 0; Object.keys(all).forEach(function (x) { sum += Math.max(0, all[x]!.length - 1); }); var go: Record<string, Record<string, number>> = {}; oldest(all, Math.ceil(sum / 4)).forEach(function (x) { (go[x[0]] = go[x[0]] || {})[x[1]] = 1; n++; });
          Object.keys(go).forEach(function (x) { tidy(st, T, x, all[x]!.filter(function (v) { return !go[x]![v.id]; }), all[x]!.filter(function (v) { return go[x]![v.id]; })); }); }; });
      }; return null;
    }, true).then(function () { if (n) try { ask.small().setItem(FULL, "1"); } catch (e) {} return n; });
  }
  function told(): boolean { var on = false; try { on = !!ask.small().getItem(FULL); ask.small().removeItem(FULL); } catch (e) {} return on; }      // said once, by the next list that opens
  return { DAYS: DAYS, WAS: WAS, dayOf: dayOf, keep: keep, oldest: oldest, marks: marks, same: same, recut: recut, plan: plan, lines: lines, days: days, put: put, list: list, load: load, room: room, told: told };
}
