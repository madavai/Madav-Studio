// What the lines of a formula's card were handed when their answers were recorded: small rules that stand in for the formula engine, the sheet and the place that holds the table.
// A column is written "$B$2:$B$9", this row's cell "B4", a column down to this row "B$2:B4", another data source's column "far:<name>:<key>".
import type { cardFirstRows, cardHeadings, HeadingFormula, HeadingCells, Heading, InHand, Place, TableAt, TryingCells, TryingFormula } from '../src/index.ts';

type Loose = Record<string, any>;
const AZ = (c: number) => String.fromCharCode(65 + c), addr = (r: number, c: number) => AZ(c) + (r + 1);
const box = (t: string) => { const m = /^\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?$/.exec(t); if (!m) return null; const c = m[1]!.charCodeAt(0) - 65, r = +m[2]! - 1; return { r0: r, c0: c, r1: m[4] ? +m[4] - 1 : r, c1: m[3] ? m[3].charCodeAt(0) - 65 : c }; };
const refs = (t: unknown) => [...String(t).matchAll(/\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?/g)].flatMap((m) => { const b = box(m[0]); return b ? [{ box: b }] : []; });
export interface CardGiven {
  sheet: string[][]; tables: TableAt[]; far?: TableAt[]; cur: { r: number; c: number; text: string } | null; card: Loose | null; vals: any[]; room?: 1; head?: 1; sheetless?: 1; every?: 1; said?: 1;
  typing?: { shut: string; short?: 1 }; rows?: number[]; takes?: 1; found?: [number, number, number]; rise?: Loose; french?: 1;
}
export function handed(g: CardGiven) {
  const sheet = { rows: g.sheet, own: 'me' }, asked: unknown[] = [], raw = (r: number, c: number) => g.sheet[r]?.[c] ?? '';
  const place: Place = { cur: () => g.cur, shows: (r, c) => g.sheet[r]?.[c] ?? null, room: g.room, head: g.head, ...(g.sheetless ? {} : { sheet: () => sheet }) };
  const hand: InHand = { card: g.card?.k ?? '', vals: g.vals, every: !!g.every, said: !!g.said };
  const headings: HeadingFormula = {
    refs, others: (own, heads) => { asked.push([own, heads ?? null]); return g.far ?? []; }, colAZ: AZ, addr, nameOf: (b) => (b.all ? `all ${b.all} ${b.c0}` : `${addr(b.r0, b.c0)}:${addr(b.r1, b.c1)}`), fixed: (t) => (/^\$/.test(t) ? t : `$${t.replace(':', ':$')}`),
    letter: (k, all, c, r, first) => (k === 'mine' || k === 'run' ? [k, all, c, r, first].join() : undefined), lit: (w) => JSON.stringify(w), farListed: (far, key) => [[`${far} ${key}`, 2], ['', 1]],
    column: (t, c, kind, r) => ((t as TableAt).far ? `far:${(t as TableAt).name}:${(t as TableAt).keys[c]}${kind === 'col' ? '' : `:${kind}?`}` : kind === 'mine' ? addr(r!, c) : kind === 'run' ? `${AZ(c)}$${t.a + 1}:${addr(r!, c)}` : `${kind === 'col' ? '' : `${kind}?`}$${AZ(c)}$${t.a + 1}:$${AZ(c)}$${t.b + 1}`),
    heading: (term, T, r) => {
      const f = /^far:(\w+):(\w+)$/.exec(String(term)); if (f) { const tab = T.findIndex((t) => t.name === f[1]); return tab < 0 ? null : { tab, c: T[tab]!.keys.indexOf(f[2]!) }; }
      const b = box(String(term)), tab = b ? T.findIndex((t) => !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && b.r0 >= t.a && b.r1 <= t.b) : -1; if (tab < 0) return null;
      const t = T[tab]!, one = b!.r0 === b!.r1; return { tab, c: b!.c0, ...(one && b!.r0 === r ? { mine: 1 } : {}), ...(!one && (b!.r0 > t.a || b!.r1 < t.b) ? { part: [b!.r0 + 1, b!.r1 + 1] } : {}) } as Heading;
    },
  };
  const tnum = (w: unknown) => w !== '' && !isNaN(Number(w));
  const onSheet: HeadingCells = { tables: (_s, head) => { asked.push(['head', head]); return g.tables; }, listed: (_s, c, a, b) => { const n = new Map<string, number>(); for (let r = a; r <= b; r++) n.set(raw(r, c), (n.get(raw(r, c)) ?? 0) + 1); return [...n]; }, tnum };
  const trying: TryingFormula = {
    home: (t) => t.replace('Prices!', ''), farAt: (t) => { const m = /^far:(\w+):/.exec(String(t)); return !m ? null : m[1] === 'gone' ? 'gone' : { vals: { length: m[1] === 'Long' ? 20000 : m[1] === 'Nearly' ? 19999 : 3 } }; }, fixed: headings.fixed, refs, addr, shown: (t) => `<${t}>`, day: (w) => /^\d{4}-/.test(w), wide: (t) => /FILL/.test(t),
    shift: (t, r, c) => t.replace(/(\$?[A-Z])(\d+)/g, (_m, l, n) => l + (+n + r)) + (c ? `>${c}` : ''), write: (p) => `=${p.k}(${p.vals.join(';')})`,
    rise: (t, row, from, to, first, o) => { asked.push(['rise', t, row, from, to, first, o.own, [0, 1, 2].map((r) => [0, 1, 2, 9].map((c) => o.words(r, c))), o.next(from), ['5', 'x', '2026-01', 'true', ' FALSE ', 'x true', 'false x', 'TRUEFALSE'].map(o.figure), o.ask('=T1', from, 'cells')]); return g.rise as never; },
  };
  const tried: TryingCells = {
    trial: (_s, t, r, c, form, cells) => { asked.push([t, r, c, form ?? null, cells ?? null]); return /BIG/.test(t) ? { box: [3, 1], t: 'b' } : /ONE/.test(t) ? { box: [1, 3], t: 'o' } : /NO/.test(t) ? { no: { size: [2, 1] }, t: '' } : /BAD/.test(t) ? { t: '#N/A', v: { e: '#N/A' } } : { t: `${t}@${r},${c}`, v: r }; },
    raw: (_s, r, c) => raw(r, c), letters: (_s, c, a, b) => { let n = 0; for (let r = a; r <= b; r++) n += raw(r, c).length; return n; }, cell: (_s, r, c) => (raw(r, c) === 'form' ? { nf: 'own' } : {}), shows: (_s, r, c) => raw(r, c), cols: () => Math.max(...g.sheet.map((r) => r.length)), tnum,
    ...(g.rows ? { runs: () => ({ next: (r) => g.rows!.find((x) => x >= r) ?? -1, many: () => g.rows!.length }) } : {}), ...(g.takes ? { takes: (_s, c) => c === g.cur?.c } : {}),
    found: (_s, key, where) => { asked.push(['found', key, where]); let left = g.found?.[2] ?? 0; return { more: (n) => { asked.push(n); return --left < 0; }, sum: () => ({ yes: g.found?.[0] ?? 0, no: g.found?.[1] ?? 0 }) }; },
  };
  const say = (w: string) => (g.french ? `fr ${w}` : w), big = (n: number) => n.toLocaleString('en-US'), waits: (() => void)[] = [];
  return {
    sheet, asked, hand, waits,
    heads: { place, hand, card: () => g.card, say, big, formula: () => headings, cells: () => onSheet, header: (t: unknown) => String(t).toLowerCase().trim() },
    rows: { place, hand, card: () => g.card, say, big, typing: () => g.typing ?? null, text: () => (hand.vals.includes('') ? '' : `=${g.card?.k}(${hand.vals.join(';')})`), form: (t: string) => (/share/.test(t) ? 'pct' : null), box: (t: unknown) => box(String(t)), formula: () => trying, cells: () => tried, later: (go: () => void) => { waits.push(go); }, again: () => { asked.push('again'); } },
  };
}
const plain = (v: unknown) => JSON.parse(JSON.stringify(v ?? null));
export const cardByValues = (heads: typeof cardHeadings, first: typeof cardFirstRows) => {
  const set = (g: CardGiven) => { const h = handed(g), H = heads(h.heads); return { h, H }; };
  return {
    at: (g: CardGiven) => { const { h, H } = set(g), A = H.at(); return plain([A && { ...A, s: A.s === h.sheet }, h.asked]); },
    whole: (g: CardGiven) => { const { H } = set(g); return plain([H.whole(g.card), (g.card?.parts ?? []).map((_q: unknown, i: number) => H.has(g.card, i)), (g.card?.parts ?? []).map((_q: unknown, i: number) => H.head(H.at(), i))]); },
    names: (g: CardGiven) => { const { H } = set(g); return plain([...g.tables, ...(g.far ?? [])].map((t) => [t.c0, t.c1, t.c1 + 1].map((c) => [H.name(t, c), H.headName(t, c), H.figures(t, c), H.like(H.name(t, c))]))); },
    box: (g: CardGiven, k: string, b: any) => { const { H } = set(g); return H.box({ k }, b); },
    give: (g: CardGiven, i: number) => { const { h, H } = set(g); H.give(i); return plain([h.hand.vals, h.hand.said]); },
    lines: (g: CardGiven, i: number) => { const { H } = set(g); return plain(H.lines(i)); },
    prev: (g: CardGiven) => {
      const { h, H } = set(g), R = first({ ...h.rows, headings: H }), o = R.prev(), same = o === R.prev(), said = o && { ...o, s: 0, A: { ...o.A, s: 0, T: 0, own: 0 } }, once = h.asked.length, found = o ? R.found() : ''; h.hand.vals = [...h.hand.vals, 'more'];
      let n = 0; while (h.waits.length && n++ < 9) h.waits.shift()!(); h.hand.vals.pop();
      const later = o ? R.found() : '', A = H.at(); return plain([said, same, once, found, later, n, A?.own ? [R.title(A), R.bare(A), R.runs(A) && 1] : 0, h.asked]);
    },
  };
};
