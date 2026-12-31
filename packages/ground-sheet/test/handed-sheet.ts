// What the sheet is handed, in the smallest form, and how it is asked: a story (a sheet, acts upon it, one after another) and what is said of the sheet after each.
// The old lines were told the same stories, with these very stand-ins, before they were taken away.
import type { Loose, Raw } from '@madav-studio/ground-figures';
import { cellsSheet, cellsTableRules } from '../src/index.ts';
import type { Act, SheetAsk } from '../src/index.ts';
import { canvas as small, sheet as table } from './handed.ts';

const az = (c: number): string => (c > 25 ? String.fromCharCode(64 + Math.floor(c / 26)) : '') + String.fromCharCode(65 + (c % 26));
const no = (t: string): number => [...t].reduce((k, x) => k * 26 + x.charCodeAt(0) - 64, 0) - 1;
interface At { r: number; c: number; ar: string; ac: string }
const REF = /(\$?)([A-Z]{1,2})(\$?)([1-9]\d{0,5})(?::(\$?)([A-Z]{1,2})(\$?)([1-9]\d{0,5}))?(?![A-Z0-9(])/g;
const say = (a: At): string => a.ac + az(a.c) + a.ar + (a.r + 1);
// A formula's text with each cell and range it names said anew; null: that name is gone.
const anew = (text: string, one: (a: At) => At | null, two?: (a: At, b: At) => [At, At] | null): string => text.replace(REF, (_, ac, c, ar, r, ac2, c2, ar2, r2) => {
  const a = { r: +r - 1, c: no(c), ar, ac }; if (!c2) { const x = one(a); return x ? say(x) : '#REF!'; }
  const b = { r: +r2 - 1, c: no(c2), ar: ar2, ac: ac2 }, y = two ? two(a, b) : [one(a), one(b)]; return y && y[0] && y[1] ? `${say(y[0])}:${say(y[1])}` : '#REF!';
});
const piece = (P: Raw[], i: number): Raw => P.find((p) => i <= p[1]) ?? P.at(-1);
const went = (P: Raw[] | null, i: number): number => { const p = P?.length ? piece(P, i) : null; return !p || i < p[0] || i > p[1] ? i : p[2] === null ? -1 : i + p[2]; };
const stays = (P: Raw[], a: number, b: number): number[] | null => { const p = piece(P, a), q = piece(P, b), lo = p[2] === null ? p[1] + 1 : a, hi = q[2] === null ? q[0] - 1 : b; return lo > hi ? null : [went(P, lo), went(P, hi)]; };
const run = (P: Raw, a: number, b: number): number[] | null => { if (!P) return [a, b]; const l = []; for (let i = a; i <= b; i++) { const x = went(P, i); if (x >= 0) l.push(x); } return l.length ? [Math.min(...l), Math.max(...l)] : null; };
const moved = (text: string, rows: Raw, cols: Raw): string => anew(text, (a) => { const r = went(rows, a.r), c = went(cols, a.c); return r < 0 || c < 0 ? null : { ...a, r, c }; },
  (a, b) => { const r = run(rows, a.r, b.r), c = run(cols, Math.min(a.c, b.c), Math.max(a.c, b.c)); return r && c ? [{ ...a, r: r[0]!, c: c[0]! }, { ...b, r: r[1]!, c: c[1]! }] : null; });
const numSay = (v: number): string => String(parseFloat(v.toPrecision(15)));

// A formula worked out: a sum of terms (a figure, a cell, SUM, SUBTOTAL, COUNT, AVERAGE of a range or of a whole column), LIST(range) which fills the cells under it, DICE() by
// chance. It asks the sheet all that the one engine asks: what stands in the way of an answer, which rows are left out or passed by, which total is one divided by another.
function live(first: Raw): Raw {
  let src = first, kept = new Map<string, Raw>(), marks = 0; const busy = new Set<string>();
  const lies = (r: number, c: number): Raw => { for (const [r0, c0] of src.fills()) if (c0 === c && r >= r0 && r < r0 + 3) { const q = at(r0, c0); if (q?.l && r - r0 < q.l.length) return { v: q.l[r - r0], t: String(q.l[r - r0]), at: [r0, c0] }; } return null; };
  const words = (r: number, c: number): string => { for (const [r0, c0, rs, cs] of src.merged()) if (r >= r0 && r < r0 + rs && c >= c0 && c < c0 + cs && (r !== r0 || c !== c0)) return ''; const v = r < src.n && c < src.m ? src.at(r, c) : ''; if (typeof v !== 'string' && typeof v.fm === 'string') return at(r, c)?.t ?? v.t; const t = typeof v === 'string' ? v : v.t; return t === '' ? lies(r, c)?.t ?? '' : t; };
  const fig = (t: string): number | null => (/^-?[\d,]+(\.\d+)?%?$/.test(t) ? parseFloat(t.replace(/,/g, '')) / (t.endsWith('%') ? 100 : 1) : null);
  const work = (fm: string, r: number, c = 0): Raw => {
    let v = 0; const list = /^=LIST\(([A-Z]+)(\d+):[A-Z]+(\d+)\)$/.exec(fm.replace(/\$/g, '')); if (list) { const l = []; for (let i = +list[2]! - 1; i < +list[3]!; i++) l.push(words(i, no(list[1]!))); const k = Math.min(3, l.length), size = [k, 1];
      if (r + k > src.n) return { v: { e: '#SPILL!', q: ['room', r + k - src.n, 0], size }, t: '#SPILL!' }; const way = src.taken(r, r + k - 1, c, c); if (way) return { v: { e: '#SPILL!', q: ['cell', way[0], way[1]], size }, t: '#SPILL!', no: { e: '#SPILL!', q: ['lies', way[0], way[1], r, c] } };
      return { v: l[0], t: String(l[0]), l: l.slice(0, 3), box: size }; }
    const two = src.pair?.(r, c); if (two) return { v: two[0] * 100 + two[1], t: `${two[0]} by ${two[1]}` }; const passed = src.passes?.(r, c);
    if (/^=DICE\(\)$/.test(fm)) return { v: src.dice(), t: String(src.dice()) }; if (/#REF!/.test(fm)) return { v: { e: '#REF!', q: ['cell', r, 0] }, t: '#REF!' };
    for (const term of fm.slice(1).split('+')) {
      const x = /^(SUM|SUBTOTAL|COUNT|AVERAGE)\((?:(\d+),)?\$?([A-Z]+)\$?(\d*):\$?([A-Z]+)\$?(\d*)\)$/.exec(term), y = /^\$?([A-Z]+)\$?(\d+)$/.exec(term); if (y) { v += fig(words(+y[2]! - 1, no(y[1]!))) ?? 0; continue; }
      if (!x) { const k = Number(term); if (!isFinite(k) || term === '') return { v: { e: '#NAME?', q: ['hash', r, 0] }, t: '#NAME?' }; v += k; continue; }
      const B = src.body(), first = x[4] ? +x[4] - 1 : B[0], past = x[6] ? +x[6] : B[1]; let sum = 0, n = 0; for (let i = first; i < past; i++) for (let j = no(x[3]!); j <= no(x[5]!); j++) { if (x[1] === 'SUBTOTAL' && (src.left(i) || passed?.(i))) continue; const k = fig(words(i, j)); if (k !== null) { sum += k; n++; } } v += x[1] === 'COUNT' ? n : x[1] === 'AVERAGE' || x[2] === '1' ? (n ? sum / n : 0) : sum;
    } return { v, t: numSay(v) };
  };
  function at(r: number, c: number): Raw { const v = r < src.n && c < src.m ? src.at(r, c) : '', k = r + ' ' + c; if (typeof v === 'string' || typeof v.fm !== 'string') return null; if (kept.has(k)) return kept.get(k); if (busy.has(k)) return { v: { e: '#CYCLE!', q: null }, t: '#CYCLE!' }; busy.add(k); const x = v.ff ? { v: v.t, t: v.t } : work(v.sh ? shift(v.fm, v.sh[0], v.sh[1]) : v.fm, r, c); busy.delete(k); if (src.quiet?.(c) && x.v?.e) x.t = ''; kept.set(k, x); return x; }
  const lying = (near?: number[] | null, cols?: number[] | null): Raw[] => src.fills().map(([r, c]: number[]) => [r, c, at(r!, c!)?.l?.length ?? 1, 1]).filter((q: number[]) => q[2]! > 1 && (!near || (q[0]! <= near[1]! && q[0]! + q[2]! > near[0]!)) && (!cols || (q[1]! >= cols[0]! && q[1]! <= cols[1]!)));
  return {
    at, lying, over: (r: number, c: number) => { const q = lies(r, c); return q && q.at[0] === r ? null : q; }, mark: () => marks, size: () => kept.size, turn: () => 0, named: () => [], src: (to: Raw) => { if (!to.alike(src)) kept = new Map(); src = to; }, touch: () => { kept = new Map(); marks++; },
    read: (r0: number, r1: number, c0: number, c1: number) => Array.from({ length: r1 - r0 + 1 }, (_, i) => Array.from({ length: c1 - c0 + 1 }, (_x, j) => words(r0 + i, c0 + j))), trial: (fm: string, r: number, c: number) => work(fm, r, c), found: () => null,
  };
}
const shift = (text: string, dr: number, dc: number): string => anew(text, (a) => { const r = a.ar ? a.r : a.r + dr, c = a.ac ? a.c : a.c + dc; return r < 0 || c < 0 ? null : { ...a, r, c }; });
export const formula: Loose = {
  colAZ: az, colNo: no, addr: (r: number, c: number) => az(c) + (r + 1), numSay, went, stays, shift, moved, live,
  viewed: (text: string, P: Raw, _n: number, _m: number, more?: Raw) => anew(text, (a) => ({ ...a, c: went(P, a.c) }), (a, b) => { const l = []; for (let c = a.c; c <= b.c; c++) { l.push(went(P, c)); if (more) l.push(...more(c, a.c, b.c)); } return [{ ...a, c: Math.min(...l) }, { ...b, c: Math.max(...l) }]; })
    // columns that come apart stand side by side
    .replace(/^=([A-Z]+\$?\d+):([A-Z]+)(\$?\d+)$/, (all, a, c, r) => { const x = no(a.replace(/\W?\d+/, '')), y = no(c); return P && P.length > 2 && y - x > 1 ? `=HSTACK(${a}:${az(x)}${r},${az(y)}${a.slice(az(x).length)}:${c}${r})` : all; }),
  sorted: (text: string, was: number, now: number) => anew(text, (a) => (a.r === was && !a.ar ? { ...a, r: now } : a)), slid: (text: string, q: Raw, n: number, m: number) => (q.col ? moved(text, null, q.P) : moved(text, q.P, null)) + (n * m < 0 ? '!' : ''),
  carried: (text: string, box: Raw, dr: number, dc: number) => anew(text, (a) => (a.r >= box.r0 && a.r <= box.r1 && a.c >= box.c0 && a.c <= box.c1 ? { ...a, r: a.r + dr, c: a.c + dc } : a)),
  home: (t: string) => t.replace(/'Prices'/g, "'#p1'"), spoken: (t: string) => t.replace(/'#p1'/g, "'Prices'"), before: (t: string) => /LIST/.test(t), fills: (v: Raw) => typeof v.fm === 'string' && !v.ff && /^=LIST\(/.test(v.fm), counting: (t: string) => /ROW\(/.test(t),
  fars: (t: string) => [...t.matchAll(/'#(\w+)'\[(\w+)\]/g)].map((x) => [x[1], x[2]]), farAreas: (text: string, id: string, fn: Raw) => text.replace(/'#(\w+)'!([A-Z$]+\d+(?::[A-Z$]+\d+)?)/g, (all, to, a) => { const x = to === id ? fn(a) : false; return x === false ? all : `'#${to}'!${x}`; }),
  lex: (t: string) => [...t.matchAll(REF)].map((x) => ({ k: 'ref', r: +x[4]! - 1, c: no(x[2]!) })), farFig: (_id: string, key: string) => key === 'price', steps: (t: string, r: number) => t.includes(':') && t.includes(String(r + 1) + ')'), ranks: (t: string, r: number) => t.includes(':') && t.includes(String(r + 1) + ')'),
  grown: (t: string, r: number, by: number) => { const x = anew(t, (a) => a, (a, b) => (b.r === r ? [a, { ...b, r: r + by }] : [a, b])); return x === t ? null : x; }, columns: table.page.formula().columns, asWas: () => false,
};

// The canvas, whose cells are longer on a sheet and whose colours are more; a paste as a spreadsheet program gives it; the app's one order of rows.
const canvas: Loose = { ...small, LIMITS: { ...small.LIMITS, rows: 60, cols: 12, long: 200 }, fmt: (v: Raw) => { const o = small.fmt(v) as Loose | null; if (o && o.fill && !small.colour(o.fill) && !['none', 'white'].includes(o.fill)) delete o.fill; return o; }, order: (o: Raw) => small.orderOf(o),
  series: (o: Raw) => { const l: string[] = [], f = o.src.map(Number), by = o.copy || f.length < 2 || !f.every(isFinite) ? null : f[1] - f[0]; for (let i = 0; i < o.n; i++) l.push(by === null ? o.src[(o.back ? o.src.length * 1000 - 1 - i : i) % o.src.length] : String(o.back ? f[0] - by * (i + 1) : f.at(-1) + by * (i + 1))); return l; } };
canvas.order.rank = (t: string) => { const v = Number(t); return t.trim() === '' ? null : isFinite(v) ? [0, v] : [1, t]; }; canvas.order.apart = (a: Raw, b: Raw) => (a[0] !== b[0] ? a[0] - b[0] : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0);
const grid: Loose = {
  paste: (_c: Raw, _r: number, _d: number, text: string) => { const l = String(text ?? '').replace(/\n$/, '').split('\n').map((x) => x.split('\t')), w = Math.max(...l.map((x) => x.length)); return l.length * w < 2 ? null : { rows: l.length, cells: l.map((x) => Array.from({ length: w }, (_, i) => x[i] ?? '')) }; },
  askOf: (d: Raw, c: number) => ({ c, n: d.n, top: 'top', now: 'now' }), kept: (d: Raw, c: number) => d.n * 100 + c,
  order: (d: Raw, st: Raw) => { const l: number[] = []; for (let i = 0; i < d.n; i++) { if (st.only && !st.only.rows.includes(i)) continue; if (st.q && !d.cols.some((_: Raw, c: number) => String(d.at(i, c)).toLowerCase().includes(st.q))) continue; if (Object.keys(st.filters || {}).every((c) => { const f = d.cols[+c]?.keeps(st.filters[c]); return !f || f(d.at(i, +c)); })) l.push(i); } return l; },
};
const units = (list: number[]): number => list.reduce((a, b) => a + b, 0);
// What hangs on the page of the sheet: `home` is what the old script hung (`PORTAL.cells`), for the old lines ask some of it there.
export const page = (home: () => Loose): SheetAsk['page'] => ({
  shell: () => ({ pages: { fileSaid: (id: string, r: number, c: number) => (id === 'told' && r === 1 && c === 1 ? '41' : '') } }), grid: () => grid, plot: () => ({ less: (t: string) => /cost/i.test(t) }), names: () => ({ places: (had: string[], now: string[]) => had.map((x) => now.indexOf(x)) }),
  exact: () => ({ sum: units, add: (a: number, b: number) => a + b, of: Number, units: () => null, counts: () => 0, S: {} }), ingest: () => ({ totalWord: (t: string) => /^(sub ?|grand )?total$/i.test(t.trim()), page: { sameLine: (a: Raw, b: Raw) => String(a) === String(b) } }), cells: home,
});
const SAID: Record<string, string> = new Proxy({}, { get: (_, k) => String(k) + ' {a}' });
export const handed = (home: () => Loose, rules: () => ReturnType<typeof cellsTableRules>, chance = (): number => 0.25): SheetAsk => ({ canvas: () => canvas, formula: () => formula as never, rules, SAY: SAID, TIDIES: {}, chance, page: page(home) });
// The rules of the table beside it: what is averaged and what is added up is asked of the sheet.
export function tableOf(ask: Pick<ReturnType<typeof cellsSheet>, 'averagedIn' | 'averagesOf' | 'addedOf'>): ReturnType<typeof cellsTableRules> {
  const r = cellsTableRules({ ...table, averagedIn: ask.averagedIn, averagesOf: ask.averagesOf, addedOf: ask.addedOf, page: { ...table.page, formula: () => formula as never } }); r.reads(() => canvas as never); return r;
}
// A sheet's rules made as the old script makes them: the rules of its table beside it, each asking the other.
export function made(chance?: () => number, sheets = cellsSheet): ReturnType<typeof cellsSheet> {
  const home: Loose = {}, sheet = sheets(handed(() => home, () => rules, chance)), rules: ReturnType<typeof cellsTableRules> = tableOf(sheet);
  sheet.theirs(theirs(() => sheet)); Object.assign(home, sheet, { rules }); return sheet;
}
// What the rules a downloaded file leaves out hand in, in the smallest form: the rows that show, the total row's place, words with a unit.
export const theirs = (X: () => Raw): Loose => {
  const plans = new WeakMap<object, Raw>();
  return {
    plan: (s: Raw) => { if (plans.has(s)) return plans.get(s); const B = X().body(s), rows = []; for (let r = B[0]; r < B[1]; r++) if (!X().leftOut(s, r)) rows.push(r); const p = rows.length === B[1] - B[0] ? null : { rows }; plans.set(s, p); return p; },
    sumRow: (s: Raw) => (s.own && X().values(s).total ? s.n - 1 : -1), shutCols: () => ({}), stands: (s: Raw, r: number, c: number) => X().shows(s, r, c) !== '',
    united: (by: Raw, c: Raw) => { const u = String(c.t).slice(-1), e = by[u] || (by[u] = { n: 0 }); e.n++; }, meet: (by: Raw, more: Raw) => { for (const u of Object.keys(more || {})) (by[u] = by[u] || { n: 0 }).n += more[u].n; }, agreed: (by: Raw, w: number) => (by.h && by.h.n === w ? { n: w, u: 'h', lo: 0, hi: 1, d: 0, tot: w } : null), isOwn: () => false,
    // a sheet as it shows: each column of a band worked out as it is asked (here: at once)
    reading: (slots: number[], fn: Raw) => ({ slots, fn }), bandsOf0: (s: Raw, P: Raw) => s.bands.map((b: Raw, k: number) => ({ ...b, c: P.slots.map((slot: number) => P.fn({ was: b.c, from: s.at[k], many: b.n }, slot)) })),
    guarded: (fm: string) => (/^=[A-Z]\d+\+/.test(fm) ? `${fm}+0` : fm), whyless: () => null, plainly: () => false, taken: (s: Raw, l: number[]) => { let y = s; for (const r of [...l].reverse()) { y = X().remove(y.tv ? { ...y, tv: null } : y, { what: 'row', from: r, to: r }); } return y; },
  };
};
export { canvas, grid };

// A story: a sheet as a table has it, what it is of, acts, and what is asked at the end besides what is always asked.
// `wears`: what the old Studio's other rules put on a sheet (why its data is kept `lk`, columns that are figures `way`, worked out `ro` or the reader's own `mk` ...);
// `told`: the page of its data source says which columns are figures, averaged, or one total divided by another.
export interface Story { of: Loose; most?: number[]; wears?: Loose; told?: number; acts: Act[]; ask: [name: string, ...given: Raw[]][] }
export type Told = [why: string, sheet: string | null, seen: number];
// What a sheet says of itself, in few letters: a print over all of it.
export function print(v: unknown): string { const t = JSON.stringify(v, (_k, x) => (typeof x === 'function' ? 'fn' : typeof x === 'number' && !isFinite(x) ? String(x) : x instanceof Map || x instanceof Set || ArrayBuffer.isView(x) ? [...(x as unknown as Iterable<unknown>)] : x)) ?? 'undefined'; let h = 5381, k = 52711; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h = ((h * 33) ^ c) >>> 0; k = ((k * 31) ^ c) >>> 0; } return h.toString(36) + k.toString(36); }
const sure = (f: () => unknown): unknown => { try { return f(); } catch (e) { return { error: String((e as Error).message).replace(/^app\.(\w+) is not a function$/, '$1 is not defined').replace(/^([a-z]\w*?)\d+(?=[. ])/, '$1') }; } };
const told = (f: () => unknown): string => { const p = sure(() => print(sure(f))); return typeof p === 'string' ? p : JSON.stringify(p); };
const whole = (X: Raw, s: Raw): unknown[] => { const few = s.n < 60; return [few ? X.table(s) : X.said(s, 0, 9), X.more(s), X.said(s), X.merges(s), X.shifts(s), X.lying(s), X.heights ? X.heights(s) : X.heightsOf(s), few ? X.groups(s).map((g: Raw) => X.table(s).rows[0].map((_: Raw, c: number) => X.subtotal(s, g, c))) : null, few ? X.table(s).rows.map((l: Raw[], r: number) => l.map((_, c) => [X.shows(s, r, c), X.raw(s, r, c), X.tells(s, r, c), X.tone(s, r, c), X.edges(s, r, c)])) : null]; };
export function play(X: Raw, story: Story): Told[] {
  const visits = (): number => X.visits(), out: Told[] = [];
  if (story.told) { X.figuresOf('src', (_s: Raw, c: number) => c === 1); X.averages('src', (_s: Raw, c: number) => c === 2); X.divides('src', (y: Raw, c: number) => (y.m > 2 && c === y.m - 1 ? { a: 0, b: 1, n: story.told, m: 1 } : null)); }
  let s = sure(() => { const y = X.sheet(story.of, story.most); return story.wears ? { ...y, ...story.wears } : y; }) as Raw, at = visits();
  const end = (why: string): void => { out.push([why, told(() => whole(X, s)), visits() - at]); at = visits(); }; end('');
  for (const a of story.acts) { const why = sure(() => X.why(s, a)), to = sure(() => X.act(s, a)) as Raw; if (!to?.bands || to === s) { out.push([typeof why === 'string' ? why : JSON.stringify(why), to === s ? null : JSON.stringify(to) ?? 'undefined', visits() - at]); at = visits(); continue; } s = to; end(typeof why === 'string' ? why : JSON.stringify(why)); }
  for (const [name, ...given] of story.ask) { out.push([name, told(() => { const y = X[name](s, ...given.map((g) => (g === 'TIDY' ? (t: string) => t.trim() : g))); return y?.bands ? whole(X, y) : y; }), visits() - at]); at = visits(); }
  return out;
}
