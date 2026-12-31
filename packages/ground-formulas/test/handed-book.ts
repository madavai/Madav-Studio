// What the lines of a workbook's formulas were handed when their answers were recorded: small rules that stand in for the formula engine, the sheet and the reader of a workbook.
// A formula says by its words which question it asks of the workbook round it: "T(Sales)" a table, "N(Rate)" a name, "S(Two)" another sheet, "R(One,Three)" a run of sheets, "X:reason" one the app does not take.
import type { Engine, SheetEngine, StoodAt, WorkbookAsk, workbookFormulas } from '../src/index.ts';

type Loose = Record<string, any>;
interface Given { born?: boolean; without?: string[]; none?: boolean; sheetless?: boolean; notes?: Loose[]; boxes?: Record<string, [number, number]> }

const come = (text: string, o: Loose): Loose => {
  const t = `=${text.replace(/^=/, '')}`, why = /X:(\S+)/.exec(t);
  if (why) return { fm: t, ff: 1, why: why[1] };
  if (/NAMES/.test(t)) o.names = true;
  for (const m of t.matchAll(/ASK\((\w+)\)/g)) o.asks.push(m[1]);
  let bad = '';
  const say = (f: RegExp, as: (w: string) => unknown) => (x: string) => x.replace(f, (_m, w) => { const v = as(w); if (v === null || v === undefined || (v as Loose).circle) bad = (v as Loose)?.circle ? 'circle' : `sheet:${w}${v === null ? '' : '?'}`; return JSON.stringify(v); });
  const fm = [
    say(/T\((\w*)\)/g, (w) => (o.table ? o.table(w.toUpperCase(), [o.at[0], o.at[1]])?.name : undefined)), say(/N\((\w+)\)/g, (w) => o.name?.(w)), say(/R\((\w+,\w+)\)/g, (w) => o.run?.(...w.split(','))),
    say(/S\((\w+)\)/g, (w) => { const s = o.sheet?.(w); return s?.id ? `'#${s.id}~${s.mark}'` : s; }), say(/D\((\d+)\)/g, (w) => `day ${o.days(+w)}`), say(/AT\((\d+)\)/g, (w) => `${o.row(+w)}:${o.col(+w)}`), say(/C\((\d+)\)/g, (w) => `text ${o.text(+w, 0)}`),
  ].reduce((x, f) => f(x), t);
  return bad ? { fm: t, ff: 1, why: bad } : { fm: fm.replaceAll('"', '') + (/WHERE/.test(t) ? `@${[...o.at, o.stands, o.arr, o.all, o.named].join()}` : '') };
};
const engine: Required<Engine> = {
  come, born: () => 0, ready: () => Promise.resolve(), later: (t) => /LATER/.test(t), shift: (t, r, c) => `${t}>${r},${c}`, before: (t) => /OLD/.test(t), dayNames: (t) => /TEXT/.test(String(t)),
  tongues: (l) => l.map((g) => { const w = JSON.stringify([g.list, g.rows]); return { id: /janvier/.test(w) ? 'fr' : /xx/.test(w) ? '?' : /lundi/.test(w) ? 'fr-CA' : 'en', still: /still/.test(w) ? [1] : undefined, why: /because/.test(w) ? 'said' : undefined, of: [g.id, g.at?.length, g.n, g.m, g.round && [g.round.all, g.round.named, ...['one', 'Two'].map(g.round.sheet), g.round.name('Rate'), g.round.name('none'), g.round.table('SALES', null), g.round.table('', [1, 0]), g.round.run('Two', 'one')]] }; }),
  fars: (t) => [...t.matchAll(/'#(\w+)/g)].map((m) => [m[1], '!']),
  // a formula of cells "r2c1": each goes where its row and its column went, and one that is there no more says so
  moved: (t, R, C) => t.replace(/r(\d+)c(\d+)/g, (_m, r, c) => { const to = (runs: any, x: number) => { const q = runs.find((y: any) => x >= y[0] && x <= y[1]); return q && q[2] === null ? null : x + (q ? q[2] : 0); }, a = to(R, +r), b = to(C, +c); return a === null || b === null ? '#REF!' : `r${a}c${b}`; }) + ((R as any).still && (C as any).still ? '' : '?'),
  lex: (t) => (/NULL/.test(t) ? null : [{ k: 'x', all: 'col' }, { k: 'ref', all: /B:B/.test(t) ? 'col' : undefined }]), here: (_was, now, at) => (/KEEP/.test(now) ? null : now.replace('ROW(', `ROWAT(${at.join('.')},`)),
};
// The sheet: what a formula answers is written in it, "V5" the figure 5, "W" words, "AW" not read yet; a figure that stands in the sheet it reads by "r2c1".
const answer = (t: string, sheet: Loose): any => {
  if (/NOTHING/.test(t)) return null;
  if (/AW/.test(t)) return { v: 1, t: '1', aw: 'reading' };
  if (/ERR/.test(t)) return { v: { e: '#N/A' }, t: '#N/A' };
  if (/TICK/.test(t)) return { v: { w: 'TRUE' }, t: 'TRUE' };
  const v = /V(-?[\d.e-]+)/.exec(t), r = /r(\d+)c(\d+)/.exec(t), day = /DAY([\d.]+)/.exec(t);
  if (day) return { v: +day[1]!, t: '1 Jan 2026' };
  if (/ROWAT/.test(t)) return { v: 7, t: '7' };
  if (v) return { v: +v[1]!, t: `about ${Math.round(+v[1]!)}` };
  if (r) { const w = sheet.o.rows[+r[1]!]?.[+r[2]!] ?? '', live = sheet.o.fm?.some((q: any) => q[0] === +r[1]! && q[1] === +r[2]!); return { v: w === '' || isNaN(+w) ? w : +w + (live && /LIVE/.test(t) ? 1 : 0), t: w }; }
  return { v: t.slice(1, 3), t: t.slice(1, 3) };
};
export const book = (g: Given, asked: unknown[] = []): WorkbookAsk => {      // `asked`: what was asked of the sheet, in its order
  const cells: SheetEngine = {
    sheet: (o) => { const { rows, ...more } = o; asked.push([rows ?? null, more]); return { o }; }, trial: (s, t, r, c, form) => { asked.push([t, r, c]); const x = answer(t, s); return x && /FORM/.test(t) ? { ...x, t: `${x.t}${JSON.stringify(form)}${r}${c}` } : x; },
    result: (s, r, c) => { const q = (s.o.fm ?? []).find((x: any) => x[0] === r && x[1] === c); return g.boxes ? { box: g.boxes[`${r},${c}`] } : q ? answer(q[2], s) : undefined; },
  };
  return {
    formula: () => (g.none ? null : (Object.fromEntries(Object.entries({ ...engine, born: () => g.born ?? true, ready: (now?: boolean) => { asked.push(['ready', now ?? false]); return Promise.resolve(); },
      tongues: (l: Loose[]) => { asked.push(l.map((x) => [x.list, x.at ?? null, x.n ?? null, x.m ?? null])); return engine.tongues(l); }, moved: (...a: Parameters<Engine['moved']>) => { asked.push([a[1], a[2], a[3], a[4]]); return engine.moved(...a); }, here: (...a: Parameters<Engine['here']>) => { asked.push(a); return engine.here(...a); } }).filter(([k]) => !g.without?.includes(k))) as unknown as Engine)), cells: () => (g.sheetless ? null : cells),
    numSay: (v) => `n${v}`, tnum: (t) => /^\d/.test(String(t)) && !/ /.test(String(t)), tdate: (t) => (/Jan/.test(String(t)) ? { v: 46000 } : null), sheets: () => Promise.resolve(g.notes ?? []),
    words: (d) => d.words.map((r: unknown[]) => [...r]), saidAt: (d, k) => (d.said ?? []).indexOf(k), shapeOf: (d) => d?.shape ?? '', edited: (d) => d.edited,
  };
};
const plain = (v: unknown) => JSON.parse(JSON.stringify(v ?? null));
export const bookByValues = (make: typeof workbookFormulas) => {
  const f = make(book({}));
  return {
    sheets: async (g: Given) => { const asked: unknown[] = [], all = await make(book(g, asked)).sheets('a.xlsx', 1, 2); return plain([all, asked]); },
    tongued: (sheet: Loose, tg: Loose | null) => plain(f.tongued(sheet, tg)),
    formulas: (g: Given, d: Loose | null, fm: Loose | null, whole?: Loose, bk?: boolean) => { const asked: unknown[] = [], back = make(book(g, asked)).formulas(d!, fm, whole, bk ? { name: (w: string) => w, table: (w: string) => ({ name: w }), sheet: (w: string) => ({ id: w, mark: 'm' }), run: () => ['a'], all: true, named: false } : null); return plain([back, d, asked]); },
    stoodFm: (g: Given, k: Loose, L: Loose) => {
      const at: StoodAt = { ...(L as StoodAt), words: (r, c) => L.sheet[r]?.[c] ?? '', was: (r, c) => (`${r},${c}` in L.said ? L.said[`${r},${c}`] : { v: L.sheet[r]?.[c], t: L.sheet[r]?.[c] }) }; if (L.form) at.nf = (r, c) => L.form[`${r},${c}`];
      const asked: unknown[] = [], out = make(book(g, asked)).stoodFm(k, at); return plain([out, out.fm === k.fm, asked]);
    },
    formulasAll: (tabs: (Loose | null)[]) => plain(f.formulasAll(tabs)),
    formulasWhy: f.formulasWhy, rowsOld: f.rowsOld, tongueSaid: f.tongueSaid, macros: f.macros, formulasSaid: f.formulasSaid, formulasOther: f.formulasOther,
    // asked once a record: the second answer is the first one, whatever became of the record
    namesOld: (g: Given, d: Loose | null) => { const asked: unknown[] = [], s = make(book(g, asked)), a = s.namesOld(d); if (d?.sheet) d.sheet.fm = []; return plain([a, s.namesOld(d), make(book(g)).namesOld(d), asked]); },
  };
};
