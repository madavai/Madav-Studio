// Questions to the formula engine's own rules, each a name and what it is given: ["table", [grid, formulas, how]] works formulas out over a grid, ["live", …] the same as a sheet asks it, cell by
// cell, with changes between; every other name is the engine's own. What a kept question cannot hold as a value is a sign that begins with "~" and is made here (a function, lines that moved).
type Any = any;
export type Question = [name: string, given: Any[]];

export const GRIDS: string[][][] = [
  [['Country', 'Product', 'Units', 'Day', 'Rate', 'Ok'], ['France', 'Pens', '40', '2 Mar 2026', '25%', 'TRUE'], ['Spain', 'Paper', '15', '3 Mar 2026', '12.5%', 'FALSE'], ['France', 'Ink', '25', '1 Jan 2026', '5%', 'TRUE'], ['Italy', 'pens', '0', '29 Feb 2024', '', 'yes'], ['Spain', 'Pens', '60', '31 Dec 2025', '100%', ''], ['France', 'Paper', '8', '2026-03', '0%', '#N/A']],
  [['x', 'y', 'w', 't', 'code', 'mix'], ['1', '2.5', '-3', '08:15', '1-2-26', 'a*b'], ['2', '4.1', '0', '1:30', '01-02-2026', '~?'], ['3', '6.2', '1e3', '26:30', 'A-7', ''], ['4', '7.9', '-0.5', '2:45 pm', '3-4', '12 kg'], ['5', '10.4', '1000000000000000', '0:00', 'Q1 2026', '3'], ['6', '11.8', '0.1', '23:59:59', 'FY26', '#DIV/0!']],
  [['-100', '30', '40', '50', '20', '10'], ['1 Jan 2026', '1 Apr 2026', '1 Jul 2026', '1 Jan 2027', '29 Feb 2028', '31 Dec 9999'], ['0.05', '0.1', '-0.5', '1', '12', '360'], ['1000', '-1000', '0', '5', '7', '3'], ['été', 'ÑANDÚ', 'Straße', '東京', 'tab\tin', 'line\nin'], ['', '', '', '', '', ''], ['TRUE', 'true', 'FALSE', 'x', '1', '0']],
  // days written in many ways, and the hours beside them
  [['2026-03-01', '1/3/2026', '1 March 2026', 'Mar 2026', '2026-03', '26:30'], ['2026-3-1', '01/03/2026', '12 March 2026', 'March 2026', '2026/03', '08:15:30'], ['2026/12/31', '31/12/26', 'Mar 1, 2026', 'Q3 2026', '2027-01', '8:05'], ['2026.12.31', '1.3.2026', 'March 12, 2026', 'Dec 2025', '2025-12', '12 kg'], ['2 Mar 2026', '1-3-2026', '1 mars 2026', 'T1 2026', '03/2026', '5 days'], ['1 Mar 2026 14:30', '3 Mar', 'Sun 1 Mar 2026', 'FY2026', '2026', '7 days']],
  // a long list: what a range of 64 cells or more is asked is kept with it
  [['Name', 'Figure', 'Day', 'Code', 'Share', 'Ok'], ...Array.from({ length: 90 }, (_, r) => [['France', 'Spain', 'Italy', 'pens', 'Pens', 'été', ''][(r * 5) % 7]!, r % 17 === 3 ? '' : r % 23 === 5 ? 'x' : String((r * 37) % 101 - 20), `${1 + (r * 7) % 28} ${['Jan', 'Feb', 'Mar', 'Apr'][r % 4]} 2026`, r % 9 ? `A-${(r * 11) % 30}` : String(r), `${(r * 13) % 100}%`, r % 3 ? 'TRUE' : 'FALSE'])],
];
// The other data sources, as the place that knows them hands them in: two with columns, one with none, and the tabs of one book.
const SOURCES: Any[] = [
  { id: 'abcd1234', name: 'Price list', cols: [{ key: 'm1', label: 'Price', kind: 'sum' }, { key: 'd1', label: 'Country', kind: 'dim' }] }, { id: 'ef567890', name: "O'Brien", cols: [{ key: 'd1', label: 'Product', kind: 'dim' }] }, { id: 'zz000000', name: 'Empty', cols: [] },
  ...['Rates', 'Jan', 'Feb', 'Mar'].map((tab, no) => ({ id: `${tab.toLowerCase()}0001`, name: `Book: ${tab}`, tab, book: 'book0001', no, cols: [] })),
];
// (Made anew for every question: the engine keeps what it has looked up in a column with the very column.)
export function sources(): Any {
  const columns: Record<string, Any> = { 'abcd1234|m1': { vals: [1, 2.5, null, 'x', 2.5, 1e6] }, 'abcd1234|d1': { vals: ['France', 'Spain', 'France', null] }, 'abcd1234|k9': { why: 'loop' }, 'ef567890|d1': { why: 'reading' } };
  const had = new Map<string, Any>(), high = (b: number[]): number => (b[1]! - b[0]! + 1 > 50 ? 4 : b[1]! - b[0]! + 1);
  const area = (id: string, b: number[]): Any => ({ g: Array.from({ length: high(b) }, (_, r) => Array.from({ length: b[3]! - b[2]! + 1 }, (__, c) => ((r + c) % 4 === 3 ? null : (r + c) % 4 === 2 ? `w${r}` : r * 10 + c + id.length))) });
  return {
    list: () => SOURCES, column: (id: string, k: string) => columns[`${id}|${k}`] ?? { why: 'gone' }, key: (_id: string, k: string) => k, past: () => [{ id: 'gone0001', key: 'k1', name: 'Old list', head: 'Cost' }], turn: () => 1,
    area: (id: string, b: number[], _own: unknown, mark: string) => { if (mark && mark !== 'k3x9') return { why: 'moved' }; const k = id + b; if (!had.has(k)) had.set(k, area(id, b)); return had.get(k); },
    shape: (id: string) => (id === 'abcd1234' ? 'k3x9' : ''), letters: () => null,
  };
}

// What the engine finds on the page and asks of the canvas beside the figures and the days: where a table's body begins and ends, a total's own word, a figure's unit, which rows show.
export const PAGE = {
  cells: { rules: { tbody: (q: Any) => [q.head ? 1 : 0, q.rows.length - (q.total ? 1 : 0)], footOf: (fm: string, _c: number, first: number, last: number) => (fm.startsWith('=SUM(') ? `sum ${first} ${last}` : fm.startsWith('=AVERAGE(') ? 'avg' : '') } },
  ingest: { units: { at: (t: string) => /^-?[\d.]+ (kg|days)$/.exec(t)?.[1] ?? '', one: (by: Record<string, number>, words: number, figures: number) => { const [u, more] = Object.keys(by); return u && !more && by[u]! + figures > words / 2 ? u : ''; }, bare: (t: string) => t.replace(/ (kg|days)$/, '') } },
};
export const SHOWS = {
  thid: (q: Any) => ({ r: Object.fromEntries((q.hr ?? []).map((r: number) => [r, 1])), c: {} }),
  tshow: (q: Any) => ({ rows: q.rows.map((l: Any[], r: number) => !r || !q.fl || l[q.fl[0]]?.t === q.fl[1]) }),
};

const cell = (t: string, fm?: string, fa?: number, more?: Any): Any => ({ t, ...(fm === undefined ? {} : { fm }), ...(fa ? { fa: 1 } : {}), ...more });
// A grid with formulas in it, two empty columns and as many empty rows round it as are asked for: a formula is [row, column, its words, whether it was typed since answers fill, more of its cell].
// A formula with a sixth place stands in every row down to that one: {r} in its words is the row's own number, {p} that of the row above.
function rowsOf(grid: number, forms: Any[], high = 9): Any[][] {
  const G = GRIDS[grid]!, wide = Math.max(8, ...forms.map((f) => f[1] + 1)), rows = Array.from({ length: Math.max(high, G.length, ...forms.map((f) => (f[5] ?? 0) + 1)) }, (_, r) => Array.from({ length: wide }, (__, c) => cell(G[r]?.[c] ?? '')));
  for (const [r, c, words, fa, more, last = r] of forms) for (let i = r; i <= last; i++) { const fm = words.replaceAll('{r}', i + 1).replaceAll('{p}', i); rows[i]![c] = /^=/.test(fm) ? cell(more?.t ?? '', fm, fa, more ?? undefined) : cell(fm, undefined, 0, more ?? undefined); }
  return rows;
}
// A long list of answers is its first and last eight, how many there are, and one figure made of all.
const short = (l: Any[]): Any[] => (l.length <= 40 ? l : [...l.slice(0, 8), l.length, [...JSON.stringify(l)].reduce((h, x) => (Math.imul(h, 31) + x.codePointAt(0)!) | 0, 7), ...l.slice(-8)]);
// What a cell came to, short: its words, with ' before them where its value is words; its value where the words do not say it; a mistake with its reason; how many cells it fills, how its day is written, a link.
function came(x: Any): Any {
  if (!x) return x ?? null; const v = x.v, more = [x.box, x.day, x.web, x.aw].map((y) => y ?? 0), own = v && typeof v === 'object' ? (v.e ? [v.q ?? 0, v.why ?? 0, v.form ?? 0].some(Boolean) ? { ...v } : 0 : `${v}`) : typeof v === 'number' && String(v) !== x.t ? v : typeof v === 'boolean' ? v : 0;
  const words = (typeof v === 'string' ? "'" : '') + x.t; return own || more.some(Boolean) ? [words, own, ...(more.some(Boolean) ? more : [])] : words;
}
const lined = (P: Any): Any => { if (!P) return null; const l = P[0].map((x: Any[]) => x.slice()); if (P[1]) l.still = true; return l; };      // lines that moved, and whether those left keep their order

function given(v: Any): Any {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
  if ('~P' in v) return 'col' in v ? { col: v.col, P: lined(v['~P']), x0: v.x0, x1: v.x1 } : lined(v['~P']);
  if ('~more' in v) return (c: number) => (c === v['~more'] ? [9, 10] : []); if ('~name' in v) return (c: number) => ['Country', 'A]b', '', 'Units'][c] || ''; if ('~up' in v) return (w: string) => String(w).toUpperCase();
  if ('~one' in v) return (x: Any, own: Any) => (v['~one'] === 0 ? null : v['~one'] === 1 ? `<${x.r},${x.c},${!!own}>` : x.ar ? 'Z9' : null);
  if ('~two' in v) return (a: Any, b: Any) => (v['~two'] === 0 ? null : v['~two'] === 1 ? `<${a.r},${b.c}>` : '#REF!'); if ('~far' in v) return () => (v['~far'] === 0 ? null : 'FAR');
  if ('~rows' in v) { const [grid, forms] = v['~rows'], { '~rows': _, ...more } = v; return { rows: rowsOf(grid, forms), days: 1, ...more }; }
  return v;
}
// What stands, as JSON says it: a figure it cannot hold by its name.
const plain = (v: Any): Any => JSON.parse(JSON.stringify(v === undefined ? '~undefined' : v, (_k, x) => (typeof x === 'number' && !Number.isFinite(x) ? `~${x}` : Object.is(x, -0) ? '~-0' : typeof x === 'function' ? '~fn' : x)));

// One question put to an engine; `still` holds its chance. Where a rule stops, with what words.
export function answer(F: Any, still: () => void, [name, told]: Question): Any {
  still(); F.away(sources());
  try {
    if (name === 'table') { const [grid, forms, how] = told, R = F.tcalc({ rows: rowsOf(grid, forms), days: 1, ...how }), o: Any[] = []; R.forEach((l: Any[], r: number) => l.forEach((x, c) => { if (x) o.push([r, c, came(x)]); })); return plain(short(o)); }
    if (name === 'live') {
      const [grid, forms, changes, how = {}] = told, rows = rowsOf(grid, forms), at = (r: number, c: number): Any => rows[r]?.[c] ?? '', src = (left: Any): Any => ({ n: rows.length, m: rows[0]!.length, days: 1, at, ...(how.own ? { own: how.own } : {}), ...(how.body ? { body: () => how.body } : {}), ...(how.fills ? { fills: () => fills, merged: () => how.merged ?? [], dice: () => 5 } : {}), ...(how.quiet === undefined ? {} : { quiet: (c: number) => c === how.quiet }), ...(how.passes === undefined ? {} : { passes: (r: number) => (r === how.passes ? (row: number) => row === 2 : null) }), ...(how.pair ? { pair: (r: number, c: number) => (r === how.pair[0] && c === how.pair[1] ? how.pair.slice(2) : null) } : {}), ...(how.tg ? { tg: how.tg } : {}), ...(left ? { left: (r: number) => left[r] ?? 0, alike: () => false } : {}) });
      let fills: number[][] = []; const wide = (): void => { fills = rows.flatMap((l, r) => l.flatMap((x, c) => (F.fills(x) && x.fa ? [[r, c]] : []))); }; wide();
      const K = F.live(src(how.left)), all = (): Any => { const was = F.looked(), o: Any[] = []; rows.forEach((l, r) => l.forEach((_, c) => { const x = K.at(r, c); if (x) o.push([r, c, came(x)]); })); return [short(o), F.looked() - was, K.size()]; };
      const said = [all()]; for (const [r, c, t, fa, left] of changes) { rows[r]![c] = /^=/.test(t) ? cell('', t, fa) : cell(t); wide(); K.src(src(left ?? how.left)); said.push([K.touch([{ r0: r, r1: r, c0: c, c1: c }]), ...all(), K.turn(c)]); }
      // what else a sheet asks its calculator, after the changes: a formula tried before it is put, an area read, which answers lie over others, what lies over one cell, how many of a column are found
      for (const [what, ...v] of how.ask ?? []) { const was = F.looked(); let x: Any; if (what === 'found') { x = K.found(...v); let k = 0; while (!x.more(7) && k < 99) k++; x = [x.sum(), k]; } else x = K[what](...v); said.push([what === 'read' ? short(x) : x ?? null, F.looked() - was, K.size()]); }
      return plain(said);
    }
    const g = told.map(given);
    if (name === 'follow') { const q = g[0], was = F.snap(q), [kind, a, b] = told[1], R = q.rows as Any[][];
      if (kind === 0) R.splice(a, 0, R[0]!.map(() => cell(''))); else if (kind === 1) R.splice(a, 1); else if (kind === 2) R.forEach((l) => l.splice(b, 1)); else if (kind === 3) R.forEach((l) => l.splice(b, 0, cell(''))); else { const [x] = R.splice(a, 1); R.splice(b, 0, x!); }
      return plain([F.follow(q, was, told[2] && kind === 4), R.map((l) => l.map((x) => x.fm).filter(Boolean)).filter((l) => l.length)]); }
    if (name === 'tput') { const did = F.tput(g[0]); return plain([did, g[0].rows.map((l: Any[]) => l.map((x) => x.t))]); } if (name === 'tres') return plain(F.tres(g[0]).rows.map((l: Any[]) => l.map((x) => x.t)));
    if (name === 'worn') return plain(F.tres(g[0]).rows.flatMap((l: Any[], r: number) => l.flatMap((x, c) => (x.calc ? [[r, c, x]] : []))));      // `tres` again: each cell worked out, with all it carries
    if (name === 'tcalc') return plain(F.tcalc(g[0])); return plain(F[name](...g));
  } catch (e) { return `stops: ${(e as Error)?.message}`; }
}
