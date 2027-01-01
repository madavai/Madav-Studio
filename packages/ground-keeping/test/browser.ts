// A browser without a page, for the store: databases with transactions, a small store for all windows and one for each visit, a list of locks, a clock and chance that stand still unless a test moves them.
// Several windows share it, each with a store of its own. Every asking is written down in its order, so a test sees what was read and written and not only what came out.
import { browserStore, type StoreAsk } from '../src/index.ts';

type Raw = any;
export interface Range { from: string; to: string }
const same = (v: unknown): Raw => (v === undefined ? undefined : structuredClone(v));
let stirs = 0; const soon = (act: () => void): void => { setImmediate(() => { stirs += 1; act(); }); };
const fault = (name: string): Error => Object.assign(new Error(name), { name });

// One database: its records by their keys, and one transaction after the other. One that is over its room is undone whole.
export class Base {
  rows = new Map<string, Raw>(); closed = 0; onversionchange: (() => void) | null = null;
  private line: (() => void)[] = []; private busy = false;
  readonly name: string; private of: Browser;
  constructor(name: string, of: Browser) { this.name = name; this.of = of; }
  close(): void { this.closed += 1; this.of.log.push(`close ${this.name}`); }
  drop(): void { this.line = []; }                                   // what waits is never done: the page that asked is gone
  next(): void { if (!this.busy && !this.of.held && this.line.length) { this.busy = true; this.line.shift()!(); } }
  transaction(_store: string, mode: string): Raw {
    const { of } = this, log = (w: string): void => { of.log.push(w); }; if (of.stuck) throw fault('InvalidStateError');
    const t: Raw = { error: null }, asked: [Raw, () => unknown][] = [], now = { rows: this.rows };
    const ask = (said: string, act: () => unknown): Raw => { const q: Raw = {}; asked.push([q, () => { log(said); return act(); }]); return q; };
    const keys = (r?: Range): string[] => [...now.rows.keys()].sort((a, b) => (a < b ? -1 : 1)).filter((k) => !r || (k >= r.from && k <= r.to)), word = (k: string | Range): string => (typeof k === 'string' ? k : `${k.from}..${k.to}`);
    const away = (k: string | Range): void => { for (const x of typeof k === 'string' ? [k] : keys(k)) now.rows.delete(x); };
    const st = {
      get: (k: string) => ask(`get ${k}`, () => same(now.rows.get(k))), put: (v: Raw, k: string) => { const c = same(v); return ask(`put ${k} ${JSON.stringify(c)}`, () => { now.rows.set(k, c); return k; }); },
      delete: (k: string | Range) => ask(`delete ${word(k)}`, () => { away(k); }), count: (r: Range) => ask(`count ${word(r)}`, () => keys(r).length), getAllKeys: (r?: Range) => ask(`keys ${r ? word(r) : 'all'}`, () => keys(r)),
      openCursor: (r?: Range) => {
        const q = ask(`walk ${r ? word(r) : 'all'}`, () => step('')) as Raw;
        const step = (after: string): Raw => { const k = keys(r).find((x) => x > after); if (k === undefined) return null; return { key: k, value: same(now.rows.get(k)), delete: () => ask(`delete ${k}`, () => { away(k); }), continue: () => { asked.push([q, () => step(k)]); } }; };
        return q;
      },
    };
    const end = (bad: string): void => {
      if (bad) { t.error = fault(bad); log(`undone ${bad}`); } else if (mode === 'readwrite') this.rows = now.rows;
      this.busy = false; try { (bad ? t.onabort : t.oncomplete)?.(); } catch (e) { log(`stops ${(e as Error).message}`); } this.next();
    };
    const go = (): void => {
      const one = asked.shift(); if (!one) { const full = mode === 'readwrite' && of.room < JSON.stringify([...now.rows]).length; end(of.fails ? 'UnknownError' : full ? 'QuotaExceededError' : ''); return; }
      one[0].result = one[1](); try { one[0].onsuccess?.(); } catch (e) { log(`stops ${(e as Error).message}`); end('AbortError'); return; } soon(go);      // what stops in an answer undoes the whole transaction, as a browser does
    };
    this.line.push(() => { if (mode === 'readwrite') now.rows = new Map(this.rows); else now.rows = this.rows; log(mode); soon(go); }); soon(() => this.next());
    t.objectStore = () => st; return t;
  }
}

export class Browser {
  log: string[] = []; bases = new Map<string, Base>(); small = new Map<string, string>(); locks = new Map<string, number>(); private waits = new Map<string, (() => void)[]>();
  held = false;                                                      // the databases do nothing until they are let go
  room = Infinity; most = Infinity;                                  // how many letters a database, and the small store, take
  fails = false; stuck = false;                                      // every transaction ends badly; none can be begun
  none = false; refused = false; lockless = false; come: '' | 'late' | 'there' = ''; clock = 1_798_761_600_000; private seed = 7;
  between = (from: string, to: string): Range => ({ from, to });
  let(): void { this.held = false; for (const b of this.bases.values()) b.next(); }
  base(name: string): Base { let b = this.bases.get(name); if (!b) this.bases.set(name, (b = new Base(name, this))); return b; }
  open = (name: string, stores: string[]): Promise<{ d: Raw; made: boolean }> => { this.log.push(`open ${name} ${stores}`); if (this.none) return Promise.reject(new Error('no store')); const made = !this.bases.has(name); return Promise.resolve({ d: this.base(name), made }); };
  late(): Promise<void> { if (this.come !== 'late') return Promise.resolve(); this.log.push('late'); this.come = 'there'; return Promise.resolve(); }
  chance = (): number => { this.seed = (this.seed * 48271) % 2147483647; return this.seed / 2147483647; };
  texts(which: string, m: Map<string, string>): Raw {
    if (this.refused) { this.log.push(`${which} refused`); throw fault('SecurityError'); } const log = (w: string): void => { this.log.push(`${which} ${w}`); }, size = (): number => [...m].reduce((n, [k, t]) => n + k.length + t.length, 0), short = (t: string): string => (t.length > 400 ? `${t.length} letters` : t);
    return {
      get length() { return m.size; }, key: (i: number) => [...m.keys()][i] ?? null, getItem: (k: string) => { log(`get ${k}`); return m.get(k) ?? null; }, removeItem: (k: string) => { log(`remove ${k}`); m.delete(k); },
      setItem: (k: string, t: string) => { log(`set ${k} ${short(String(t))}`); if (size() - (m.get(k)?.length ?? -k.length) + String(t).length > this.most) throw fault('QuotaExceededError'); m.set(k, String(t)); },
    };
  }
  request(name: string, act: () => unknown, mine: Set<string>): Promise<unknown> {
    this.log.push(`lock ${name}`); return new Promise((ok, no) => {
      const go = (): void => { this.locks.set(name, 1); mine.add(name); Promise.resolve().then(act).then(ok, no).finally(() => { mine.delete(name); this.free(name); }); };
      if (this.locks.has(name)) this.waits.set(name, [...(this.waits.get(name) ?? []), go]); else go();
    });
  }
  free(name: string): void { this.locks.delete(name); const l = this.waits.get(name) ?? []; l.shift()?.(); }
}

// How a source is cut, as plain as it can be: two rows a part, and a grouping of more than two values likewise. The app's own rule stands in another file.
const two = (l: Raw[]): Raw[][] => l.reduce((o: Raw[][], x, i) => { if (i % 2) o[o.length - 1]!.push(x); else o.push([x]); return o; }, []), long = (d: Raw): string[] => Object.keys(d?.dims ?? {}).filter((g) => Array.isArray(d.dims[g]) && d.dims[g].length > 2);
export const sources: Raw = {
  SHEET_LISTS: ['names'], MAPS: ['made'],
  bulk: (r: Raw) => (r?.data && Array.isArray(r.data.rows) && r.data.rows.length ? [r.data.rows, ...long(r.data).map((g) => r.data.dims[g])] : []),
  parts: (r: Raw) => {
    const l = sources.bulk(r); if (!l.length) return { head: r, parts: [] }; const cut = l.map(two), says = (i: number): Raw => ({ n: l[i].length, parts: cut[i].length }), data = { ...r.data, rows: says(0) };
    if (l.length > 1) data.dims = { ...r.data.dims, ...Object.fromEntries(long(r.data).map((g, i) => [g, says(i + 1)])) }; return { head: { ...r, data }, parts: cut.flat() };
  },
  cuts: (h: Raw) => (h?.data?.rows && !Array.isArray(h.data.rows) ? [h.data.rows, ...Object.values(h.data.dims ?? {}).filter((x: Raw) => x && x.parts && x.cut !== 0)] : []),
  pieces: (h: Raw) => sources.cuts(h).reduce((n: number, c: Raw) => n + c.parts, 0),
  whole: (h: Raw, parts: Raw[]) => {
    let at = 0; const take = (c: Raw): Raw => { const l = parts.slice(at, at + c.parts).flat(); at += c.parts; return l; }, data = { ...h.data, rows: take(h.data.rows) };
    if (data.dims) data.dims = Object.fromEntries(Object.entries(data.dims).map(([g, x]: Raw) => [g, x && x.parts && x.cut !== 0 ? take(x) : x])); return { ...h, data };
  },
  brief: (d: Raw) => (d.rows.length ? { n: d.rows.length } : null), briefOf: (t: Raw) => (t && t.n ? t : null), health: (d: Raw) => (d.checks ? { on: d.checks } : null),
};

// The rule of the earlier versions, as plain: it writes the record, and lets one of what stood before go at a time. `come`: whether it is there yet.
export const versions = (b: Browser): Raw => ({
  put: (st: Raw, T: Raw, kind: string, record: Raw, o: Raw, then?: (of: Raw[], v: string) => void) => {
    b.log.push(`versions ${kind} ${JSON.stringify(o.made ?? null)}`); const c = T.cut(kind, record), v = c.parts.length ? 'v1' : ''; if (v) { c.head.data.rows.v = v; c.head.data.rows.names = ['a']; } c.head.made = o.made ?? null;
    st.put(record, `was:${kind}~1${T.tail}`); st.put(c.head, T.key(kind)); c.parts.forEach((p: Raw, i: number) => { st.put(p, `${kind}#${i}${T.tail}`); T.did('partPut'); }); T.drop(st, kind, c.parts.length); then?.(sources.bulk(record), v);
  },
  room: () => { const db = b.base('portal.data'), k = [...db.rows.keys()].find((x) => x.startsWith('was:')); b.log.push('room'); if (k) db.rows.delete(k); return Promise.resolve(k ? 1 : 0); },
});

// One window of it, with a store of its own.
export class Window {
  visit = new Map<string, string>(); locks = new Set<string>(); did: string[] = []; touched = 0; store: ReturnType<typeof browserStore>; private of: Browser;
  constructor(of: Browser, o: Partial<StoreAsk> = {}, visit?: Map<string, string>) { this.of = of; if (visit) this.visit = new Map(visit); this.store = browserStore({ ...this.ask(), ...o }); }
  ask(): StoreAsk {
    const b = this.of;
    return {
      inArtifact: false, path: '/app', open: b.open, unmake: (n) => { b.log.push(`unmake ${n}`); b.bases.delete(n); }, between: b.between, small: () => b.texts('small', b.small), visit: () => b.texts('visit', this.visit),
      locks: () => (b.lockless ? undefined : { query: async () => ({ held: [...b.locks.keys()].map((name) => ({ name })) }), request: (n: string, act: () => unknown) => b.request(n, act, this.locks) }),
      now: () => (b.clock += 1), chance: b.chance, read: (w) => Date.parse(w), pad: (n, w) => String(n).padStart(w, '0'), beside: () => { throw new TypeError('text is not a function'); },
      sources: () => sources, versions: () => (b.come === 'there' ? versions(b) : undefined), late: () => b.late(), did: (w) => { this.did.push(w); }, touch: () => { this.touched += 1; },
    };
  }
  close(): void { for (const n of [...this.locks]) this.of.free(n); this.locks.clear(); }      // shut: its marks go out of the list
}
// Until nothing is under way any more.
export async function quiet(): Promise<void> { for (let still = 0, was = stirs; still < 5;) { await new Promise((ok) => setImmediate(ok)); if (stirs === was) still += 1; else { still = 0; was = stirs; } } }
