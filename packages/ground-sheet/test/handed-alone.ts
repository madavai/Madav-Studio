// What the rules of the app alone are handed, in the smallest form, and how each is asked: by a name and by values alone, so that a story can be kept (`handed-sheet.ts`).
// The old lines were told the same stories, with these very stand-ins, before they were taken away.
import type { Loose, Raw } from '@madav-studio/ground-figures';
import { cellsAppAlone, cellsSheet } from '../src/index.ts';
import type { AppAloneAsk, cellsTableRules, MadeSheet } from '../src/index.ts';
import { canvas as small, formula as sums, handed, tableOf } from './handed-sheet.ts';

const no = (t: string): number => [...t.toUpperCase()].reduce((k, x) => k * 26 + x.charCodeAt(0) - 64, 0) - 1;
// A formula read into its signs, each with the places it stands at: a text, a column of another source, a sheet's name, whole columns, a figure, a cell, a name, a sign.
const SIGNS = /\s+|"((?:[^"]|"")*)"|'#?[^']+'\[[^\]]+\]|'[^']*'|(\$?)([A-Z]{1,2})(:)(\$?)([A-Z]{1,2})(?![A-Z0-9(])|\d+(?:\.\d+)?|(\$?)([A-Z]{1,2})(\$?)([1-9]\d*)(?![A-Z0-9(])|[A-Z][A-Z0-9.]*|<=|>=|<>|[-+*/^&%=<>:(),]/gy;
function lex(t: string): Raw[] | null {
  const out: Raw[] = []; let i = 1; while (i < t.length) {
    SIGNS.lastIndex = i; const x = SIGNS.exec(t); if (!x) return null; const w = x[0], a = i, b = i + w.length; i = b; if (/^\s/.test(w)) continue;
    if (w[0] === '"') out.push({ k: 's', v: x[1], a, b }); else if (w[0] === "'") out.push({ k: w.endsWith(']') ? 'far' : 'sheet', a, b });
    else if (x[4]) { const m = a + x[2]!.length + x[3]!.length; out.push({ k: 'ref', all: 'col', ac: !!x[2], c: no(x[3]!), ar: true, r: 0, a, b: m }, { k: 'op', v: ':', a: m, b: m + 1 }, { k: 'ref', all: 'col', ac: !!x[5], c: no(x[6]!), ar: true, r: 1e9, a: m + 1, b }); }
    else if (x[10]) out.push({ k: 'ref', ac: !!x[7], c: no(x[8]!), ar: !!x[9], r: +x[10] - 1, a, b }); else if (/^\d/.test(w)) out.push({ k: 'n', v: Number(w), a, b }); else out.push({ k: /^[A-Z]/.test(w) ? 'id' : 'op', v: w, a, b });
  } return out;
}
// LIST fills several cells (`wide`). A formula turned with its range: rows for columns, from where it stood to where it goes; `box`: the range itself, whose cells go along.
const formula: Loose = { ...sums, lex, wide: (t: string) => /LIST\(/.test(t),
  turned: (t: string, r0: number, c0: number, r: number, c: number, box: Raw) => t.replace(/(\$?)([A-Z]{1,2})(\$?)([1-9]\d*)/g, (_all, ac, x, ar, y) => { const dr = +y - 1 - r0, dc = no(x) - c0, held = box && +y - 1 >= box.r0 && +y - 1 <= box.r1; const R = ar ? +y - 1 : r + dc, C = ac ? no(x) : c + dr; return R < 0 || C < 0 ? '#REF!' : (held ? '' : ac) + sums.colAZ(C) + ar + (R + 1); }) };
// The colours of a small theme; what can be read on what is told by the sum of a colour's three parts; words of a white ground brought over to a dark one.
export const THEME: Record<string, string> = { brand: '#1F5FBF', strong: '#0A2A5E', deep: '#061A3A', grey: '#808890', dark: '#111827', white: '#FFFFFF', ok: '#0A8F4D', bad: '#C62828', warn: '#B26A00' };
const lum = (hex: string): number => [1, 3, 5].reduce((n, i) => n + parseInt(hex.slice(i, i + 2), 16), 0) / 765;
const canvas: Loose = { ...small, lum, ink: (c: Raw, P: Raw) => (typeof c === 'string' ? (/^#[0-9a-f]{6}$/i.test(c) ? c.toUpperCase() : P[c] || '') : ''), legible: (hex: string, on: Raw) => Math.abs(lum(hex) - lum(on.a)) > 0.3 && (!on.b || Math.abs(lum(hex) - lum(on.b)) > 0.3),
  reface: (l: Raw[], _dark: boolean) => l.map((x) => ({ f: x.f.fill && x.f.fill !== 'none' ? { ...x.f, fill: '#333333' } : x.f })) };
// What the page holds: a figure with its unit ("7 kg"), words that say nothing, those the app wrote itself, names that look alike but for their letters' size and spaces.
const bare = (t: Raw): string => String(t ?? '').trim();
const page = (exact: boolean, units: boolean, sourced: boolean): AppAloneAsk['page'] => ({
  exact: () => (exact ? { add: (a: number, b: number) => Math.round((a + b) * 1e6) / 1e6 } : undefined),
  ingest: () => (units ? { units: { at: (t: string) => /^-?[\d.,]+ ?([a-z]+)$/.exec(t)?.[1] ?? (/^[\d.,]+ [^a-z\d]/.test(t) ? '?' : ''), bare: (t: string) => t.replace(/ ?[a-z]+$/, ''), one: (m: Raw, w: number, n: number) => { const l = Object.keys(m); return l.length === 1 && n + m[l[0]!] >= w ? l[0] : ''; } } } : undefined),
  empty: (t) => /^$|not given$/i.test(bare(t)), written: (t) => /not given$/i.test(bare(t)), alike: (l) => { const by = new Map<string, Raw[]>(); for (const x of l) { const k = bare(x.name).toLowerCase().replace(/[\s-]+/g, ' '); by.set(k, [...(by.get(k) ?? []), x]); } return [...by.values()].filter((g) => g.length > 1); },
  sourced: () => sourced, header: (t) => bare(t).toLowerCase().replace(/[^a-z0-9]/g, ''), mix: (l) => l.reduce((h: number, t: Raw) => (h * 7 + String(t).length) % 5, 0),
});
export const GROW: Record<string, string> = new Proxy({}, { get: (_, k) => `${String(k)} of a column` });
const WHITE = 'white';

// Both sets of rules made as the old script makes them: the sheet first, then the rules of the app alone of it, each asking the other. `less`: what the page has not.
export function whole(less: Raw = {}, alone: typeof cellsAppAlone = cellsAppAlone): Raw {
  const home: Loose = {}, TIDIES: Raw = {}, base = handed(() => home, () => rules), ask = { ...base, canvas: () => canvas, formula: () => formula as never, TIDIES }, sheet: MadeSheet = cellsSheet(ask), rules: ReturnType<typeof cellsTableRules> = tableOf(sheet);
  Object.assign(home, sheet, { rules, heights: sheet.heightsOf });
  const more = alone(sheet, { canvas: ask.canvas, formula: ask.formula, rules: ask.rules, SAY: ask.SAY, TIDIES, GROW, white: WHITE, page: page(!less.exact, !less.units, !less.sourced) });
  Object.assign(home, more.names); sheet.theirs(more.theirs); return asked(home, sheet);
}
// What is read in runs, read to its end: a little first, then all of it.
const run = (w: Raw): Raw => { if (!w?.more) return w; const o: Raw = { first: w.more(3), then: w.more(1e9) }; for (const k of ['rest', 'sum', 'now', 'count', 'hidden', 'cells']) if (typeof w[k] === 'function') o[k] = w[k](1e9); if (w.next) o.next = [w.next(0, 0, 1, true), w.next(1, 1, 1), w.next(1, 1, -1), w.next(0, 0, -1)]; if (w.sheet?.bands) o.of = w.sheet.n; return o; };
const planned = (p: Raw): Raw => p && [p.n, p.row, p.sub, p.groups, p.rows, p.open, [0, 1, 2, 3, 9].map((r) => [p.at(r), p.has(r), p.left(r)])];
// Every rule by its name, with values alone: a function it is given is said here.
function asked(X: Raw, sheet: MadeSheet): Raw {
  const slotOf = (k: string): number => +String(k).slice(1), short = (s: Raw): Raw => s && [s.n, s.m, X.said(s), X.more(s), X.values(s), s.og, s.own, s.lk, s.mk, s.mo, s.ro, s.gn, s.gt, s.nm, s.ko, s.co, s.rh, s.cw, s.wr, s.low, s.tg, s.tn, s.mv, s.way];
  return { ...X, get hit() { return sheet.hit; }, plan: (s: Raw) => planned(X.plan(s)), seek: (s: Raw, w: string, o: Raw) => run(X.seek(s, w, o)), ahead: (s: Raw, a: Raw) => run(X.ahead(s, a)), totals: (s: Raw, b: Raw) => run(X.totals(s, b)), worn: (s: Raw, b: Raw) => run(X.worn(s, b)),
    draws: (s: Raw, r: number, c: number, o: Raw) => { const p = o.plain ? undefined : X.plan(s), k = p && o.group && p.list.length ? p.list[r % p.list.length] : r; return X.draws(s, k, c, { P: THEME, ground: '#FFFFFF', ...o, plan: p }); },
    owed: (s: Raw, c: number) => { const p = X.plan(s); return [X.owed(s, c, p), X.warm(s, c, p, 2), X.owed(s, c, p), X.warm(s, c, p, 1e9), X.owed(s, c, p)]; }, inkOn: (K: Raw, col: string) => X.inkOn(K, col, THEME), kept: (s: Raw) => short(X.sheet({ ...X.more(s), rows: X.said(s) })),
    ties: (s: Raw) => [X.ties(s), X.outs(s), X.folded(s), X.tiesKept(s), [0, 1, 2, 3].map((i) => X.unfolds(s, i, i))], keyed: (s: Raw, t: string, r: number) => X.keyed(t, r, s.n - 1, (k: number) => (k < s.m ? 's' + s.co[k] : null)), unkeyed: (s: Raw, t: string) => X.unkeyed(t, s.n - 1, (k: string) => s.co.indexOf(slotOf(k))), keysOf: (_s: Raw, t: string) => X.keysOf(t), guarded: (_s: Raw, t: string) => X.guarded(t),
    rekeyed: (_s: Raw, t: string) => X.rekeyed(t, (k: string) => (k === 's9' ? null : 'x' + k)), freeName: (_s: Raw, t: string, had: string[], most: number) => X.freeName(t, (n: string) => had.includes(n), most), gained: (s: Raw, a: Raw) => { const no1 = X.grows(s, a); return no1 === '' ? short(X.gained(s, a)) : no1; }, turned: (s: Raw, c: number) => short(X.turned(s, s.co[c])),
    worns: (s: Raw) => X.worns(s, (x: number) => 'k' + x), wornKept: (s: Raw, no2?: string) => X.wornKept(X.worns(s, (x: number) => 'k' + x), no2 ? (k: string) => k !== no2 : undefined), wearing: (s: Raw, l: Raw, kind: string) => short(X.wearing(s, l, slotOf, () => kind)), laid: (s: Raw, o: Raw) => short(X.laid(s, o)), looks: (s: Raw, why: string) => short(X.looks(s, why)),
    lazy: (s: Raw, o: Raw) => { const t = X.said(s), n: number[] = [], y = X.lazy({ ...o, n: s.n, m: s.m, at: (slot: number, r: number) => { n.push(r); return t[r][slot]; }, ...(o.run ? { run: (slot: number, r: number, many: number) => t.slice(r, r + many).map((l: Raw) => l[slot]) } : {}) }), a = [X.shows(y, 1, 0), X.reads(y, 1, 0), n.length]; return [a, short(X.act(y, o.act ?? { k: 'put', at: [1, 0], t: '=A3' })), short(X.less(y)), short(X.plus(y, 2, (i: number, r: number) => `${i}:${r}`)), short(X.picked(y, [2, 1], o.all))]; },
    plus: (s: Raw, k: number) => short(X.plus(s, k, (i: number, r: number) => `${i}:${r}`)), picked: (s: Raw, l: number[], all?: boolean) => short(X.picked(s, l, all)), less: (s: Raw) => short(X.less(s)), lineup: (s: Raw, c: Raw, down?: boolean) => { const q = X.lineup(s, c, down); return typeof q === 'string' ? q : [q.why, q.s ? short(q.s) : q.bands ? short(q) : q]; }, saysAt: (s: Raw, r: number, c: number) => X.saysAt(s, r, c),
    stays: (s: Raw) => X.stays(s, s.co.slice(0, 2)).mv, tiesLaid: (s: Raw, a: Raw, c1: Raw) => short(X.tiesLaid(s, X.act(s, a), c1)), summed: (s: Raw, q: Raw, fn?: string) => { const x = X.summed(s, q, fn); return x.why ? x : [x, short(x.acts.reduce((y: Raw, a: Raw) => X.act(y, a), s))]; }, found: (s: Raw, c: number) => !!X.found(s, { c, r0: 1, r1: s.n - 1 }, { c, r0: 1, r1: s.n - 1 }),
    totalled: (s: Raw, kinds: Raw, divs: Raw) => X.totalled(s, (c: number) => kinds[c], true, divs), tried: (s: Raw, t: string, r: number, c: number, over?: Raw) => { const x = X.trial(s, t, r, c, undefined, over); return [x, X.tried(s, x)]; }, replaced: (s: Raw, a: Raw, cells: Raw) => X.replaced(s, X.act(s, a), cells), brings: (s: Raw, of: Raw, b: Raw, at: number[], flat?: number) => X.brings(s, X.sheet(of), b, at, flat).map((a: Raw) => ({ ...a, of: undefined })),
    between: (s: Raw, b: Raw, o: Raw) => { const y = X.between(s, b, o); return y.to ? [short(y.to), y.box, y.same, y.why] : y; }, same: (s: Raw, a: Raw, c: number) => { const y = X.act(s, a); return [X.sameRows(s, y), X.sameColumn(s, y, s.co[c]), X.addsAlike(s, y), X.footTyped(s, y)]; }, steps: (s: Raw, acts: Raw[]) => { const y = X.follow(s), z = acts.reduce((q: Raw, a: Raw) => X.act(q, a), y); X.asOne(y, z); return X.steps(z).map((q: Raw) => [q.n, q.a]); },
    carriedFrom: (s: Raw, of: Raw, a: Raw) => { const b = { ...a, of: X.sheet(of) }; return [X.why(s, b), X.lands(s, b), short(X.act(s, b))]; }, asFile: (s: Raw, way: Raw) => { const y = X.asFile(s, way); return [X.reads(y, 1, 0), y.way]; }, owned: (s: Raw, mo: Raw, gn?: string, gt?: number) => { const y = X.owned(s, mo, gn, gt); return [y.mo, y.gn, y.gt]; } };
}
