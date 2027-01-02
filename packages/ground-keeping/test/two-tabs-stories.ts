// Made-up stories for the rule of two tabs (../src/join.ts), the same each time: `alone(n)` one question to one of its functions, `together(n)` two or three tabs of a browser over one small store, each asking
// and each answer written down. `old/join.json` holds what the old file answered. The store tells the other tabs of a writing as a browser does, in one order, and may be full or refuse for good.
import { createHash } from 'node:crypto';

type Loose = any;
export type Rules = Record<string, Loose>;
type Dice = (() => number) & { of: <T>(l: readonly T[]) => T; int: (n: number) => number };
function dice(seed: number): Dice {
  let a = seed | 0; const r = (() => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }) as Dice;
  r.of = (l) => l[Math.floor(r() * l.length)]!; r.int = (n) => Math.floor(r() * n); return r;
}
const LONG = ['L'.repeat(999), 'L'.repeat(1000), 'M'.repeat(1400), 'N'.repeat(100001)], WORDS = ['a', 'b', 'c', 'd', '', 'id', 'x/y', '\u0001', '\u0002', 'toString', '0', '5'];

// What is written down: a text of anything, a long run of one letter by its length, an error by its first words (the browser names a variable in the rest).
export function said(v: unknown): string {
  const t = JSON.stringify(v, (_k, x: unknown) => (x === undefined ? '~u' : typeof x === 'number' && (x !== x || Object.is(x, -0)) ? `~${x}` : x)); return (t ?? '~u').replace(/([A-Z])\1{50,}/g, (m, c: string) => `<${c} ${m.length}>`);
}
// A long line by its beginning and the print of the whole.
const short = (t: string): string => (t.length > 60 ? `${t.slice(0, 40)}... ${createHash('sha1').update(t).digest('hex').slice(0, 10)}` : t);
const stops = (e: unknown): string => `stops: ${(e as Error).constructor.name}: ${String((e as Error).message).replace(/'.*|\b[\w.]+ is not.*/s, '')}`;

function odd(r: Dice): Loose { return r.of([undefined, null, 0, 1, '', 'a', true, false, [], {}, [null], [undefined], [[1]]]); }
function leaf(r: Dice): Loose { const d = r(); return d < .5 ? r.int(3) : d < .8 ? r.of(WORDS) : d < .86 ? r.of(LONG.slice(0, 3)) : d < .94 ? r.of([null, true, false, 1.5]) : odd(r); }
function rec(r: Dice, n: number, kw?: string | null): Loose { const o: Loose = {}; if (kw) o[kw] = r.of(['a', 'b', 'c', 'd', 'e']); for (let i = r.int(4); i > 0; i--) o[r.of(['t', 'x', 'y', 'f', 'items', 'objs', 'g'])] = value(r, n - 1); return o; }
function value(r: Dice, n: number): Loose {
  const d = r(), l: Loose[] = []; if (n <= 0 || d < .25) return leaf(r); if (d < .5) return rec(r, n);
  if (d < .8) { const kw = r.of(['id', 'id', 'key', null]), seen: Loose = {}; for (let i = r.int(5); i > 0; i--) l.push(rec(r, n, kw)); return kw && r() < .85 ? l.filter((x) => !seen[x[kw]] && (seen[x[kw]] = 1)) : l; }
  if (d < .92) { for (let i = r.int(5); i > 0; i--) l.push(r.of(['a', 'b', 'c', 'd', 'e'])); return r() < .8 ? [...new Set(l)] : l; }
  for (let i = r.int(4); i > 0; i--) l.push(leaf(r)); return l;
}
function copy<T>(v: T): T { if (Array.isArray(v)) return v.map(copy) as T; if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, copy(x)])) as T; return v; }
// the same value, a little changed: a thing moved, added, taken away, its keys written in another order
function other(r: Dice, given: Loose, n: number): Loose {
  const v = copy(given), d = r(); if (d < .25) return v; if (d < .32) return value(r, n);
  if (Array.isArray(v)) {
    const e = r(), i = r.int(v.length); if (e < .3 && v.length) v.splice(i, 1); else if (e < .5) v.splice(r.int(v.length + 1), 0, v.length && typeof v[0] === 'object' ? rec(r, n, v[0]?.key ? 'key' : 'id') : r.of(['m', 'n', 'o', 'a']));
    else if (e < .7 && v.length > 1) { const x = v.splice(i, 1)[0]; v.splice(r.int(v.length + 1), 0, x); } else if (v.length) { const was = v[i]; v[i] = other(r, was, n - 1); if (was && v[i] && typeof v[i] === 'object' && !Array.isArray(v[i]) && r() < .9) for (const kw of ['id', 'key']) if (was[kw]) v[i][kw] = was[kw]; }
    return v;
  }
  if (!v || typeof v !== 'object') return leaf(r);
  const ks = Object.keys(v), e = r(); if (e < .2 && ks.length) delete v[r.of(ks)]; else if (e < .45) v[r.of(['t', 'x', 'y', 'f', 'z'])] = value(r, n - 1); else if (ks.length) { const k = r.of(ks); if (k !== 'id' && k !== 'key') v[k] = other(r, v[k], n - 1); }
  return r() < .2 ? Object.fromEntries(Object.entries(v).reverse()) : v;
}
// three pictures of a slide, and three records of files
function pictures(r: Dice): Loose[] {
  const mk = (): Loose => { const p: Loose = {}, d: Loose = {}; for (const w of ['cv', 'bg', 'x']) { if (r() < .2) continue; const ids = ['a', 'b', 'c', 'd'].filter(() => r() < .6); for (const i of ids) p[`${w}/${i}`] = JSON.stringify({ id: i, x: r.int(2), t: r.of(['q', 'w']) }); d[w] = { objs: r() < .5 ? ids : ids.slice().reverse(), bg: r.int(2) }; if (r() < .1) d[w].objs.push('zz'); if (r() < .05) d[w] = 5; } return { p, r: r() < .05 ? '!whole' : JSON.stringify(d) }; };
  const b = r() < .1 ? null : mk(), vary = (): Loose => {
    if (!b || r() < .2) return mk(); const q = copy(b);
    for (let i = r.int(4); i > 0; i--) {
      const k = r.of(Object.keys(q.p).concat([`cv/n${r.int(3)}`])), id = k.split('/')[1]!; if (r() < .3) delete q.p[k]; else q.p[k] = JSON.stringify({ id, x: r.int(4), t: r.of(['q', 'w', 'e']) });
      if (q.r[0] === '{' && r() < .5) { const d = JSON.parse(q.r), w = r.of(Object.keys(d).concat(['cv'])), at = d[w]?.objs?.indexOf(id); if (at >= 0) d[w].objs.splice(at, 1); else if (d[w]?.objs) d[w].objs.push(id); else delete d[w]; q.r = JSON.stringify(d); }
    }
    return q;
  };
  return [b, vary(), vary()];
}
function filed(r: Dice): Loose[] {
  const bytes = (...l: number[]) => new Uint8Array(l), file = (): Loose => r.of([null, undefined, 0, { src: 'data:a', name: 'A' }, { src: 'data:b', name: 'B' }, { src: 'data:c', name: 'C' }, { name: 'A', src: 'data:b' }, { raw: bytes(1, 2, 3), name: 'f' }, { raw: bytes(1, 2, 4), name: 'f' }, { raw: bytes(1, 2), name: 'f' }, { raw: [1, 2, 3], name: 'g' }, { n: 1 }, 'text']);
  const mk = (): Loose => { const o: Loose = {}; for (const k of ['logos', 'spics', 'pptx', 'ground', 'when', 'hero', 'template']) { if (r() < .4) continue; if (k === 'logos' || k === 'spics') { o[k] = []; for (let n = r.int(r() < .1 ? 12 : 6); n > 0; n--) o[k].push(file()); } else o[k] = file(); } return o; };
  const b = r() < .1 ? null : mk(), vary = (): Loose => { if (!b || r() < .2) return mk(); const o: Loose = {}; for (const k of Object.keys(b)) { o[k] = Array.isArray(b[k]) ? b[k].slice() : b[k]; if (r() < .4) { if (Array.isArray(o[k])) o[k][r.int(o[k].length + 1)] = file(); else o[k] = file(); } if (r() < .05) delete o[k]; } return o; };
  return [b, r() < .03 ? null : vary(), vary(), r() < .5 ? undefined : { most: r.of([0, 1, 2, 3, 8]) }];
}

// One question to one function. What it was handed is written down after it, so a change made in it is seen.
export function alone(seed: number, J: Rules): string {
  const r = dice(seed), b = r() < .03 ? odd(r) : value(r, 3), m = r() < .03 ? odd(r) : other(r, b, 3), t = r() < .03 ? odd(r) : other(r, b, 3), one = r() < .3 ? (at: string) => at.length % 3 === 0 : undefined, apart = r() < .5 ? () => false : (at: string) => at.length % 4 === 1, d = r(), at = r.int(11), a = [copy(b), copy(m), copy(t)];
  const names = (v: Loose): string[] => (Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : String(x?.id || 'z'))) : ['a', 'b']);
  const ask: (() => unknown)[] = [
    () => { const s = d < .2 ? null : { both: 0, one }; return ['three', J.three(a[0], a[1], a[2], s), s?.both, a]; },
    () => { const s: Loose = { one }; return ['three', J.three(a[0], a[2], a[1], s, '/q'), s.both, a]; },
    () => { const log: unknown[] = []; return ['order', J.order(names(b), names(m), names(t), d < .3 ? null : (x: string, here: boolean) => { log.push([x, here]); return x < 'c' || here; }), log]; },
    () => ['same', J.same(b, m), J.same(m, t), J.same(b, copy(b))],
    () => ['change', J.change(a[0], a[1]), a],
    () => { const c = J.change(a[0], a[1]); return ['wire', J.wire(d < .2 ? [c[0], c[1], { z: 1 }] : c, apart), a]; },
    () => { const w = JSON.parse(JSON.stringify(J.wire(J.change(a[0], a[1]), apart))); return ['whole', J.whole(w, d < .5 ? [a[0], a[2]] : [a[2]]), a]; },
    () => ['whole', J.whole(d < .5 ? [a[0], a[1]] : [a[0], a[1], a[2]], [a[2], a[1]]), a],
    () => ['pictures', J.pictures(...pictures(r))],
    () => { const f = filed(r); return ['files', J.files(...f), J.sameFiles(f[0], f[1]), J.sameFiles(f[1], f[2])]; },
    () => { const f = filed(r), first = (v: Loose): Loose => (Array.isArray(v) ? v[0] : v), x = Object.values(f[0] ?? {}).map(first), y = Object.values(f[1] ?? {}).map(first); return ['sameFile', J.sameFile(x[0], y[0]), J.sameFile(x[0], x[0]), J.sameFile(b, m), J.sameFile(x[1], copy(x[1]))]; },
  ];
  try { return short(said(ask[at]!())); } catch (e) { return stops(e); }
}

// Several tabs over one store. `rules`: the first tab's, the second's, and so on round again: two builds side by side are two of them.
interface Tab { i: number; q: [string, string | null, string | null][]; J: Loose; open: Loose[]; held: Loose; set(k: string, t: string): void; raw(k: string, t: string): void; drop(k: string): void }
const thing = (r: Dice, big: boolean): Loose => ({ id: r.of(['a', 'b', 'c', 'd', 'e', 'f']), x: r.int(4), t: r() < .15 ? r.of(big ? LONG : LONG.slice(0, 3)) : r.of(['q', 'w', 'e']), ...(r() < .3 ? { items: [{ id: 'i1', n: r.int(3) }, { id: 'i2', n: r.int(3) }] } : {}), ...(r() < .2 ? { f: { k: r.int(2), v: r.int(2) } } : {}) });
const things = (r: Dice): Loose[] => { const s: Loose = {}; return Array.from({ length: r.int(5) }, () => thing(r, false)).filter((x) => !s[x.id] && (s[x.id] = 1)); };
const parts = (r: Dice, big: boolean): Loose => { const o: Loose = {}; for (const k of ['p', 'q', 'f', 'x']) if (r() < .6) o[k] = k === 'x' ? r.int(4) : thing(r, big); return o; };
function worked(r: Dice, given: Loose[], big: boolean): Loose[] {
  const l = copy(given), e = r(); if (e < .35) { const t = thing(r, big), i = l.findIndex((x) => x.id === t.id); if (i < 0) l.splice(r.int(l.length + 1), 0, t); else l[i] = { ...l[i], x: r.int(5) }; } else if (e < .55 && l.length) l.splice(r.int(l.length), 1); else if (e < .75 && l.length > 1) l.push(l.shift()!);
  else if (l.length) { const q = r.of(l); q.t = r.of(['n', 'm', LONG[2]]); if (q.items && r() < .6) q.items[0].n = r.int(9); } return l;
}
const list = (v: Loose): Loose[] => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object' && x.id) : []), record = (v: Loose): Loose => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export function together(seed: number, ...rules: Rules[]): string[] {
  const r = dice(seed), store = new Map<string, string>(), log: unknown[] = [], tabs: Tab[] = [], big = r() < .15, keyed = r(), clocked = r() < .8, stubborn = r() < .3, get = (k: string): string | null => store.get(k) ?? null; let now = 1e12, room = 0, never = false;
  const anew = (k: string): string => JSON.stringify(k === 'open' ? things(r) : parts(r, big)); for (const k of ['open', 'plain', 'held']) if (r() < .5) store.set(k, anew(k));
  const note = (what: string, i: number, k = ''): void => { const last = log.at(-1); if (Array.isArray(last) && last[0] === 'asks') last.push(`${what} ${i} ${k}`.trim()); else log.push(['asks', `${what} ${i} ${k}`.trim()]); };
  const tell = (from: Tab, k: string, t: string | null, was: string | null): void => { if (was !== t) for (const o of tabs) if (o !== from) o.q.push([k, t, was]); };
  const opened = (i: number): Tab => {
    const T = { i, q: [], held: record(JSON.parse(get('held') ?? 'null')), open: list(JSON.parse(get('open') ?? 'null')) } as unknown as Tab;
    T.raw = (k, t) => { const was = get(k); if (never || (room && t.length > room)) { log.push(['refused', i, k, t.length]); throw new Error('full'); } store.set(k, t); log.push(['set', i, k, t]); tell(T, k, t, was); };
    T.set = (k, t) => {      // as the page's own seam does: what waits for the others is told first, a full store is asked again once the notes are shortened, and what it refuses for good was no writing
      let was: string | null | undefined; const o = T.J.over(k, t, () => (was === undefined ? (was = get(k)) : was)), text = o === undefined ? t : o;
      try { T.raw(k, text); } catch (e) { if (T.J.room()) try { T.raw(k, text); return; } catch { /* refused for good */ } T.J.refused(k); throw e; }
    };
    T.drop = (k) => { const was = get(k); store.delete(k); T.J.gone(k); tell(T, k, null, was); };
    T.J = rules[i % rules.length]!.tabs!({ me: `t${i}${r.int(36).toString(36)}`, get: (k: string) => { note('get', i, k); return get(k); }, set: (k: string, t: string) => T.set(k, t), mark: (k: string) => `${k}-by`, ...(clocked ? { now: () => { note('now', i); return now; } } : {}) });
    T.J.open('open', get('open'), { now: () => T.open, clean: list, take: (v: Loose) => { T.open = list(v).map((x) => ({ ...x })); }, ...(stubborn ? { hold: (v: Loose[], was: Loose[]) => (v.some((x) => x.id === 'a') ? v : v.concat(was.filter((x) => x.id === 'a'))) } : {}) });
    T.J.way('plain', keyed < .5 ? undefined : { one: (at: string) => /\/f$/.test(at) }); T.J.way('held', { now: () => T.held, clean: record, take: (v: Loose) => { T.held = v; }, one: (at: string) => /\/(f|x)$/.test(at), ...(keyed < .3 ? { whole: true } : {}) });
    return T;
  };
  const ask = (i: number, what: string, f: () => unknown): void => { let a: unknown; try { a = f(); } catch (e) { a = stops(e); } log.push([what, i, a]); };
  const hear = (T: Tab): void => { const e = T.q.shift()!; ask(T.i, `hear ${e[0]}`, () => T.J.hear(...e)); };
  for (let i = 0, n = 2 + r.int(2); i < n; i++) tabs.push(opened(i));
  for (let s = 0, n = 6 + r.int(20); s < n; s++) {
    now += r.of([5, 900, 12000]); const at = r.int(tabs.length), T = tabs[at]!, i = T.i, d = r(), k = r.of(['open', 'plain', 'held']); if (r() < .06) { room = r.of([0, 0, 40, 400, 3000]); never = r() < .15; } else if (r() < .2) { room = 0; never = false; }
    if (d < .28) { T.open = worked(r, T.open, big); ask(i, 'keep', () => T.J.keep('open')); }
    else if (d < .42) { const w = record(other(r, JSON.parse(get('plain') ?? '{}'), 2)); if (r() < .2) T.J.from('plain', { p: { x: 1, t: 'made' } }); ask(i, 'write plain', () => T.set('plain', JSON.stringify(w))); }
    else if (d < .5) { const v = T.J.hand('plain'), w = { ...v, [r.of(['p', 'q', 'f', 'x'])]: rec(r, 1, 'id') }; if (r() < .3) delete w.p; if (v) ask(i, 'write plain by hand', () => T.set('plain', JSON.stringify(w))); }
    else if (d < .62) { T.held = record(other(r, T.held, 2)); ask(i, 'write held', () => T.set('held', JSON.stringify(T.held))); }
    else if (d < .66) ask(i, 'look', () => [T.J.holds(k), ...['plain', 'odd'].map((x) => T.J.value(x)), ...['open', 'held', 'plain', 'odd'].map((x) => T.J.text(x))]);
    else if (d < .7) { const t = r() < .7 ? anew(k) : null; ask(i, `put back ${k}`, () => { T.drop(k); if (t !== null) T.set(k, t); T.J.settle(); }); }
    else if (d < .72) ask(i, `an older build writes ${k}`, () => T.raw(k, anew(k)));
    else if (d < .74) ask(i, 'of no name', () => [T.J.over('odd', 'x'), T.J.keep('odd'), T.J.hand('odd'), T.J.hear('odd', 'x', null), T.J.over(k, r.of([null, '[]', '{}', '5']))]);
    else if (d < .76) { tabs[at] = opened(i + 10 * (s + 1)); log.push(['opened anew', i]); } else if (d < .78 && T.q.length) { T.q.splice(r.int(T.q.length), 1); log.push(['not heard', i]); } else for (let j = 1 + r.int(4); j > 0 && T.q.length; j--) hear(T);
  }
  room = 0; never = false; for (let g = 0; g < 60 && tabs.some((T) => T.q.length); g++) for (const T of tabs) while (T.q.length) hear(T);
  log.push(['at the end', tabs.map((T) => [T.open, T.held, T.J.value('plain')]), [...store]]); return log.map((x) => short(said(x)));
}
