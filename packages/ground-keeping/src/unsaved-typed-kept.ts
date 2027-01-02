// What was typed and not saved yet, kept on this device: lost without a word on Back, another address, a reload or a closed tab it must never be. `keeper` is the one keeping for whatever is changed and
// saved later, a data source's sheet first, a dashboard and a presentation after it: when it is written, brought back and let go is said here once, what is written is the place's. It knows no page and
// no sheet; its store is the one of `ingest-browser-store-unsaved.ts` (`unsaved`), asked anew each time.
//   keeper(o) -> K            `o`: { id: what it is kept under;  base: what the thing as it was opened is known by, so that nothing is brought back onto another one;
//                             take(parts) -> null: nothing changed since `parts`, else { keep: how many of them stay, acts: one part more (a list of plain values; empty: none), and what the place needs to know the part by };
//                             redo(parts) -> { more(ms) -> done?, parts: the parts as they stand then }: the kept parts done again, a while at a time;  more() -> values that go with the head (a name);  held() -> true while nothing may be written;
//                             full(on) -> told once as the browser has no room to keep it (true), and as it has again (false) }
//     K.soon()                something changed: written once nothing was changed for half a second, never at a key;  K.now() at once (the page is left; heard by itself as the browser hides or closes it)
//     K.back(going)           -> a promise of what was found: "" nothing, "other" it was kept of another one than this (put aside whole, never written over), "back" it is done again; `going(true)` as it begins, `going(false)` as it ends
//     K.over(drop)            the end of it: `drop` where it was saved or let go, else it stays kept
//   leaving(fn) -> off()     `fn(going)` is told as the browser hides the page (false) or the page goes away (true), after the keepers wrote: the one hearing of it
//   left(going)              for the old line that hears the browser: every keeper writes, then whoever asked is told
//   since(head)              from when it is, in words: "14:20", another day "22 Dec 2026, 14:20"
// As the page goes away the last words are sent and nothing is waited for: what is asked of the store, its order and every waiting point are the keeping. None is added, none is taken away.
import type { LocalDay } from './drive-saved-copy-parts.ts';

type Loose = Record<string, any>;
export interface TypedPart { keep: number; acts: unknown[]; [more: string]: unknown }          // what `take` gives
export interface KeptTyped { head: Loose; parts: any[] }
export interface TypedStore {                                                                  // the store of what is not saved, as far as it is asked here
  room?: () => unknown;
  put(id: string, head: Loose, keep: number, acts: unknown[], going: boolean, was?: string): Promise<unknown>;
  get(id: string, base: unknown): Promise<KeptTyped | null | undefined>;
  aside(id: string): Promise<unknown>;
  drop(id: string): unknown;
}
export interface KeeperOf {
  id: string; base: unknown;
  take(parts: any[]): TypedPart | null;
  redo(parts: any[]): { more(ms: number): unknown; parts: any[] };
  more?: () => Loose; held?: () => unknown; full?: (on: boolean) => void;
}
export interface Keeper {
  id: string; soon(): void; now(going?: boolean): void; over(drop?: unknown): void; busy(): boolean;
  back(going?: (on: boolean, head?: Loose) => void): Promise<string>;
}
export interface UnsavedAsk {
  store(): TypedStore | null | undefined;                            // the store, or nothing until the reader of files has come
  later(run: () => void, ms: number): any; forget(t: any): void;     // a timer, and its clearing
  written(): string;                                                 // the time of now, written
  chance(): number;                                                  // a number by chance, from 0 up to 1
  at(when: any): LocalDay; today(): LocalDay;                        // how a written time stands in the reader's own day, and the day of now
  day(when: any): string;                                            // a day in words
}

export function unsavedKept(ask: UnsavedAsk) {
  var REST = 500, LIVE: Keeper[] = [], EARS: ((going: boolean) => void)[] = [], store = ask.store;
  function keeper(o: KeeperOf): Keeper {
    var K = { id: o.id } as Keeper, parts: any[] = [], t: any = 0, off = false, busy = false, last: string = "", full = false, was = "", by = ask.chance().toString(36).slice(2, 10), more = function (): Loose { return o.more ? o.more() : {}; }, headOf = function (m: Loose): Loose { return Object.assign({ when: ask.written(), base: o.base, by: by }, m); };
    function tell(no: boolean): void { if (off || no === full) return; full = no; if (o.full) o.full(no); }      // no room in the store, or none beside it for the last words as the page goes away
    K.soon = function () { if (off) return; ask.forget(t); t = ask.later(K.now, REST); };
    K.now = function (going) {
      ask.forget(t); var I = store(), q: any, m: Loose, n = 0, l: unknown[]; if (off || !I || (o.held && o.held())) return;
      if (busy) { q = going === true && o.take([]); m = more(); if ((q && q.acts.length) || (going === true && m.bar)) I.put(K.id, headOf(m), -1, q ? q.acts : [], true); return; }      // the page goes away while the store is still asked what was kept: what is typed goes after it, whatever that is
      if (going === true) {      // and what was sent to the store and not confirmed yet goes along, or the browser drops it half written
        q = o.take(parts); if (q) { parts = parts.slice(0, q.keep); if (q.acts.length) parts.push(q); } while (n < parts.length && !parts[n].acts.length) n++; m = more(); l = parts.slice(n).reduce(function (a, p) { return a.concat(p.acts); }, []);
        if (!parts.length && !m.bar) { if (q) I.drop(K.id); return; } if (q || l.length || JSON.stringify(m) !== last) { last = JSON.stringify(m); I.put(K.id, headOf(m), n, l, true, was || undefined).then(null, function () {}); } return;
      }
      m = more(); q = o.take(parts) || ((parts.length || m.bar) && JSON.stringify(m) !== last ? { keep: parts.length, acts: [] } : null); if (!q) return;
      parts = parts.slice(0, q.keep); if (q.acts.length) parts.push(q); last = JSON.stringify(m); if (!parts.length && !m.bar) { I.drop(K.id); return; }
      I.put(K.id, headOf(m), q.keep, q.acts, false).then(function (on) { if (on !== false) q.acts = []; if (on === false && !off) { parts = []; K.now(); } else tell(!!I!.room && !I!.room()); }, function () { parts = []; last = ""; tell(true); });      // another window wrote its own there since: all of this one's is written, never one's parts after the other's
      // what is written is not held here a second time: it is let go as the store says it is in
    };
    K.over = function (drop) { ask.forget(t); off = true; LIVE = LIVE.filter(function (x) { return x !== K; }); if (drop && store()) store()!.drop(K.id); };
    K.back = function (going) {
      var I = store()!; if (!I) return Promise.resolve(""); busy = true;
      return I.get(K.id, o.base).then(function (k): any {
        if (off || !k || !(k.parts.length || k.head.bar)) { busy = false; K.soon(); return ""; } if (k.head.base !== o.base) return I.aside(K.id).then(function () { busy = false; K.soon(); return "other"; }); if (going) going(true, k.head);
        return new Promise(function (ok) { var R = o.redo(k.parts); (function on() { if (off) { ok(""); return; } if (!R.more(24)) { ask.later(on, 0); return; } parts = R.parts.map(function (x) { return Object.assign({}, x, { acts: [] }); }); last = JSON.stringify(more()); was = k.head.by || "-"; I.put(K.id, Object.assign({}, k.head, { by: by, lost: undefined }), k.parts.length, [], false, was).then(function (on) { was = ""; if (on === false && !off) { parts = []; K.now(); } }, function () { parts = []; was = ""; }); busy = false; if (going) going(false); ok("back"); K.soon(); })(); });      // whose they are now is written meanwhile (`was`: whose they were until then): the reader never waits for it
      });
    };
    K.busy = function () { return busy; };      // the store is still asked, or what it had is done again
    LIVE.push(K); if (store() && store()!.room && !store()!.room!()) ask.later(function () { tell(true); }, 0); return K;
  }
  function since(head: Loose): string { var d = ask.at(head.when), now = ask.today(), two = function (n: number) { return (n < 10 ? "0" : "") + n; }; return (d.year === now.year && d.month === now.month && d.date === now.date ? "" : ask.day(head.when) + ", ") + two(d.hour) + ":" + two(d.minute); }
  // the one hearing of "the browser hides this page, or it goes away": the keepers above write then, and whatever else keeps a moment after a change (a slide's editing screen) asks here to be told,
  // never the browser itself. `fn(going)`: true as the page goes away for good -> a function that ends the asking
  function leaving(fn: (going: boolean) => void): () => void { EARS.push(fn); return function () { EARS = EARS.filter(function (x) { return x !== fn; }); }; }
  function left(going: boolean): void { LIVE.forEach(function (K) { K.now(going || undefined); }); EARS.slice().forEach(function (fn) { try { fn(going); } catch (e) {} }); }
  return { keeper: keeper, leaving: leaving, left: left, since: since };
}
