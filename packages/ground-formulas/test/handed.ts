// What the old lines were handed when their answers were recorded: small rules that stand in for a sheet, a data source and the formula engine, which have not moved here. The recorded answers hold for these.
// `byValues` puts a set of a piece's functions behind plain values, so that a question and its answer can be kept as they are.
import type { columnWorks, digits, formulaTyped, livingFigures, LivingAsk, SheetRules, SourceRules, typed, typedChanges, TypedAsk, TypedSaidAsk } from '../src/index.ts';

type Loose = Record<string, any>;

// ---- a living sentence: a figure is its signs, its number and what stands behind it
export const living: LivingAsk = {
  LIM: { n: 26, word: 30 },
  count: (t) => { const m = /^([^\d.]*)([\d,]+(?:\.(\d+))?)(.*)$/.exec(t); return m ? { pre: m[1]!, end: m[2]!.replaceAll(',', ''), dec: m[3]?.length ?? 0, suf: m[4]! } : null; },
  write: (c, v) => `${v < 0 ? '-' : ''}${c.pre}${typeof v === 'number' ? Math.abs(v).toFixed(c.dec ?? 0) : v}${c.suf ?? ''}`,
};
// A table worked out: "=A1*2" by its two figures; words, yes or no, and an error by a formula that says so.
const calc = ({ rows }: { rows: Loose[][] }) => rows.map((row) => row.map((x) => {
  if (!x.fm) return { v: x.t === '' ? null : +x.t, t: x.t };
  const m = /^=([A-Z])([12])([*+])([\d.]+)$/.exec(x.fm);
  if (m) { const y = +rows[+m[2]! - 1]![m[1]!.charCodeAt(0) - 65]!.t, v = m[3] === '*' ? y * +m[4]! : y + +m[4]!; return { v, t: String(v) }; }
  return x.fm === '=ERR' ? { v: { e: '#REF!' }, t: '#REF!' } : x.fm === '=NONE' ? { v: null, t: 'none' } : x.fm === '=HOLE' ? undefined : { v: x.fm.slice(1), t: x.fm.slice(1) };
}));
export const livingByValues = (f: ReturnType<typeof livingFigures>) => ({
  tokens: f.tokens, read: f.read, name: f.name, range: f.range,
  work: (lv: any, nums: any, words: any, how: string) => f.work(lv, nums, words, how === 'calc' ? calc : how === 'throws' ? () => { throw new Error('no'); } : how === 'nothing' ? () => null : undefined),
});

// ---- a sheet of a few cells: each act makes another one and is noted as a step
interface Small { rows: string[][]; steps: { a: Loose; j?: 1; of?: Loose }[] }
const small = (rows: string[][], steps: Small['steps'] = []): Small => ({ rows, steps });
const width = (rows: string[][]) => Math.max(0, ...rows.map((r) => r.length));
export const sheet = (tick: { now: number; by: number }): TypedAsk => ({
  rows: (s) => s.big ?? s.rows.length, cols: (s) => width(s.rows), raw: (s, r, c) => s.rows[r]?.[c], steps: (s) => s.steps, table: (s) => ({ rows: s.rows }), sheet: (t) => small(t.rows),
  act: (s, a) => {
    if (a.k === 'nothing') return s;
    const rows = s.rows.map((r: string[]) => [...r]), of = a.of;
    if (a.k === 'paste' && of) of.rows.forEach((r: string[], i: number) => { rows[a.at[0] + i] = [...r]; }); else if (a.at) (rows[a.at[0]] ??= [])[a.at[1]] = a.t; else rows.push([a.t ?? '']);
    const last = of?.steps.at(-1), { j, ...said } = a;      // a step joined to the one before says so itself, not its act
    return small(rows, [...s.steps, { a: said, ...(j ? { j: 1 as const } : {}), ...(of ? { of: last ?? { n: of.start ? 0 : -1 } } : {}) }]);
  },
  now: () => { const n = tick.now; tick.now += tick.by; return n; },
});
// A story of a sheet: acts done, taken back, and written as parts on the way; then the written parts done again on the sheet as it was opened, one act more, and written once more.
type Told = { k: string; at?: number[]; t?: string; box?: unknown; was?: number; j?: 1; of?: number | 'other' | 'start' | 'gone' | [rows: number, columns: number]; back?: number };      // `of`: a sheet of the story by its place, the last one taken back, or one of a size
export const typedByValues = (words: typeof typed, make: typeof typedChanges) => ({
  typed: words,
  story: (rows: string[][], acts: Told[], ms: number, by: number) => {
    const tick = { now: 0, by }, X = sheet(tick), set = make(X), said: unknown[] = [], line: Small[] = [Object.assign(small(rows), { start: true })];
    let parts: any[] = [], gone: Small | undefined;
    const write = (s: Loose) => {
      const p = set.part(parts, s.steps);
      said.push(p && { ...p, end: s.steps.indexOf(p.end), own: !p.acts.some((a) => s.steps.some((q: Loose) => q.a.box && q.a.box === a.box)) });      // `own`: what is written is nobody else's
      if (p) { parts = parts.slice(0, p.keep); if (p.acts.length) parts.push(p); }
    };
    const act = (a: Told) => {
      if (a.k === 'write') { write(line.at(-1)!); return; }
      if (a.k === 'back') { gone = line.at(-1); line.splice(line.length - a.back!); return; }
      const { of, was, back: _, ...q } = a, table = of === 'other' ? small([['o', '1']]) : Array.isArray(of) ? Object.assign(small([Array(of[1]).fill('b')]), { big: of[0] }) : of === 'gone' ? gone : of === 'start' ? line[0] : of === undefined ? undefined : line[of];
      line.push(X.act(line.at(-1)!, { ...q, ...(was === undefined ? {} : { was: line[was] }), ...(table ? { of: table } : {}) }) as Small);
    };
    acts.forEach(act); write(line.at(-1)!);
    said.push(set.mark(line[0]!), set.mark(line.at(-1)!));
    const given = JSON.parse(JSON.stringify(parts.map((p) => p.acts))), was = JSON.stringify(given), again = set.replay(given, line[0]!);
    let turns = 0; while (!again.more(ms) && turns < 500) turns++;
    const s = again.sheet();
    said.push(turns, s.rows, again.ends === again.parts, again.ends.map((e) => [e && s.steps.indexOf(e.end), e?.n]), again.trail.map((x) => [x.s.steps.length, x.at]), again.more(0), steps(s), JSON.stringify(given) === was);
    parts = again.ends.map((e) => ({ ...e }));
    line.push(s as Small); act({ k: 'paste', at: [0, 0], of: line.length - 1 }); write(line.at(-1)!);
    return JSON.parse(JSON.stringify(said));
  },
  // kept parts as they lie in the store, done again: an act that changes nothing, one that reads a sheet of before
  again: (rows: string[][], parts: Loose[][], ms: number) => {
    const X = sheet({ now: 0, by: 1 }), set = make(X), again = set.replay(parts, small(rows)); let turns = 0; while (!again.more(ms) && turns < 100) turns++;
    return JSON.parse(JSON.stringify([again.sheet().rows, steps(again.sheet()), again.ends.map((e) => e?.n), again.trail.map((x) => [x.s.rows, x.at])]));
  },
});
// a sheet's steps: each act, whether it is joined to the one before, and the size of the sheet it read
const steps = (s: Loose) => s.steps.map((q: Loose) => { const { of, was, ...a } = q.a; return [a, q.j ?? 0, of?.rows ?? null, was ? 1 : 0]; });

// ---- a data source's columns and a sheet laid from them; what is asked of the sheet is noted
const source: SourceRules = {
  ownKey: (c) => `f${c.id}`, fmStands: (_d, c) => !/BAD/.test(c.fm), fmKeys: (t) => [...new Set([...String(t).matchAll(/\{(\w+)\}/g)].map((m) => m[1]!))],
  readAs: (_d, c) => (/HIDE/.test(c.fm) ? null : c.fm), columnOf: (d, k) => ({ vals: d.made[k.slice(1)] ?? d.data[k] ?? [] }), keyNow: (_d, k) => (k === 'was' ? 'a' : null),
};
export const worksByValues = (figure: typeof digits, works: typeof columnWorks) => ({
  digits: figure,
  works: async (d: Loose, all?: unknown) => {
    const said: unknown[] = []; let waits = 0;
    const X: SheetRules = {
      rekeyed: (t, as) => String(t).replace(/\{(\w+)\}/g, (_m, k) => `<${as(k)}>`), unkeyed: (t, n, at) => `${String(t).replace(/\{(\w+)\}/g, (_m, k) => `[${at(k)}]`)}|${n}`, guarded: (t) => `!${t}`,
      lazy: (o) => { said.push({ n: o.n, m: o.m, way: o.way, tg: o.tg, first: [o.at(0, 0), o.at(0, 1), o.at(o.m, 1)] }); return { o }; },
      act: (s, a) => { said.push(a); return { ...s, a }; }, looks: (s, on) => { said.push(on); return { ...s, on }; }, owned: (s, mo) => { said.push(mo); return { ...s, mo }; },
      result: (s, r) => {
        const t = s.a.t as string, x = [...t.matchAll(/\[(\d+)\]/g)].reduce((n, m) => n + Number(s.o.at(+m[1]!, r) || 0), 0);
        if (/NONE/.test(t)) return r % 2 ? null : { v: undefined, t: '' };
        if (/DAY/.test(t)) return { v: 46000 + r, t: `2026-01-0${r}` };
        if (/YES/.test(t)) return { v: x > 2, t: x > 2 ? 'TRUE' : 'FALSE' };
        if (/ERR/.test(t)) return { v: { e: '#N/A' }, t: '#N/A' };
        if (/WORD/.test(t)) return r % 2 ? { v: `w${x}`, t: `w${x}` } : { v: r === 2 ? '' : x, t: String(x) };
        return { v: x, t: /BARE/.test(t) ? '' : String(x) };
      },
    };
    const out = await works(source, X, d, (go) => { waits += 1; go(); }, all);
    return JSON.parse(JSON.stringify([out, d.calc, waits, said]));
  },
});

// ---- a cell of a page's table
export const cellRules: TypedSaidAsk = {
  limits: () => ({ fm: 12, cell: 8 }), read: (c) => { if (/^=./.test(c.t)) c.fm = c.t.toUpperCase(); else delete c.fm; }, per: (c) => { if (c.nf?.k === 'pct') c.t += '%'; },
  dated: (_t, r, c) => (r === 1 ? (c ? 'dt' : 'd') : 0), spoken: (t) => (typeof t === 'string' ? t.replace("'#a'", 'Prices') : ''), why: (v) => `Why ${v.e}.`, mend: () => ' Mend it.', whyAway: (w) => (w === 'none' ? '' : `Away: ${w}.`),
  addr: (r, c) => String.fromCharCode(65 + c) + (r + 1),
};
export const formulaTypedByValues = (f: ReturnType<typeof formulaTyped>) => ({
  says: f.says, words: f.words, into: (t: Loose, a: number[], v: string, nf?: Loose) => { f.into(t, a, v, nf); return JSON.parse(JSON.stringify([t, nf ?? null, t.rows[a[0]!][a[1]!].nf === nf])); },
  told: (c: Loose, res: Loose | null, fl: Loose | null) => { let asked = 0; return [f.told(c, res, fl, () => { asked += 1; return 'It belongs to A1.'; }), asked]; },
});
