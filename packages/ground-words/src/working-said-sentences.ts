// A figure's working said in sentences: how it is counted and over how many rows, from which file and which months, and the filters in force.
// The sentences are the register's (`work…`), in the language in use, and handed in. The same values always give the same words.

// The ways a figure is counted that have a sentence of their own. Any other is said as a sum.
export const WORK_HOW: readonly string[] = ['sum', 'avg', 'count', 'ratio', 'is'];

// What a figure says of itself. All of it may be missing.
export interface Working {
  readonly v?: unknown;       // the figure as the page writes it
  readonly how?: unknown;     // one of WORK_HOW
  readonly m?: unknown;       // the measure's name
  readonly n?: unknown;       // the lines counted
  readonly file?: unknown;
  readonly when?: unknown;
  readonly f?: unknown;       // the filters, each in words
  readonly own?: unknown;     // its own filters, whatever the page says
}
export interface WorkWays {
  readonly frames?: unknown;      // the register's sentences of the language in use
  readonly lang?: string;
}
export interface WorkSaid { head: string; lines: string[]; text: string }
type Values = Readonly<Record<string, unknown>>;

function isObj(v: unknown): v is Record<string, unknown> { return !!v && typeof v === 'object' && !Array.isArray(v); }
function clean(s: unknown, n?: number): string { return String(s == null ? '' : s).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 120); }
function fill(fr: unknown, vals: Values): string { return String(fr || '').replace(/\{(\w+)\}/g, (_, k: string) => (vals[k] != null ? String(vals[k]) : '')); }

// A count of rows in the language's own way: "1,284", "1.284" in Spanish, a narrow space in French.
export function workRows(count: unknown, lang?: string): string {
  const n = Math.max(0, Math.round(+(count as number) || 0)), sep = lang === 'fr' ? '\u202f' : lang === 'es' ? '.' : ',';
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}

export function workSay(working?: unknown, ways?: WorkWays | null): WorkSaid {
  const w: Working = isObj(working) ? working : {}, o = ways || {};
  const F = isObj(o.frames) ? o.frames : {}, lang = o.lang || 'en';
  const how = WORK_HOW.indexOf(w.how as string) >= 0 ? (w.how as string) : 'sum', n = Math.max(0, Math.round(+(w.n as number) || 0));
  const vals = {
    v: clean(w.v, 40), m: clean(w.m, 80), rows: n === 1 ? fill(F.workRow, {}) : fill(F.workRows, { n: workRows(n, lang) }), file: clean(w.file, 80), when: clean(w.when, 60),
  };
  let lines = [fill(F['work' + how.charAt(0).toUpperCase() + how.slice(1)], vals)];
  if (vals.file) lines.push(fill(vals.when ? F.workFrom : F.workFrom0, vals));
  const fs = (Array.isArray(w.f) ? (w.f as unknown[]) : []).map((x) => clean(x, 80)).filter(Boolean).slice(0, 6);
  lines.push(fs.length ? fill(w.own ? F.workOwn : F.workF, { f: fs.join(' · ') }) : fill(F.workF0, {}));
  lines = lines.filter(Boolean);
  return { head: vals.m || vals.v, lines, text: lines.join(' ') };
}
