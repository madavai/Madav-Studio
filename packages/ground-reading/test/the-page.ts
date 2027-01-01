// The reader as the app has it: the old script `ingest.js`, which still holds the rules of a record read before, made with the reader of this part; and beside it the two
// scripts whose rules the reader asks, how a name shows (`names.js`) and what a source shows of its cells (`sources.js`), each with its made script. When those rules have
// moved into a part, this one file changes; the kept questions and answers (`old/ingest.json`) stay as they are.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import type { ReaderAsk } from '../src/index.ts';

type Any = any;
export type Reader = (ask: ReaderAsk) => object;
const old = (f: string): string => fs.readFileSync(new URL(`../../../old-studio/templates/${f}`, import.meta.url), 'utf8');
const TERMS: Record<string, Record<string, [string, string]>> = { chr: { en: ['CHR', 'CHRs'], fr: ['demande', 'demandes'], es: ['solicitud', 'solicitudes'] }, coe: { en: ['CoE', 'CoEs'], fr: ['pôle', 'pôles'], es: ['centro', 'centros'] } };
// A clock that stands still: 31 December 2026.
export const Still = function (this: unknown, ...a: number[]): Date { return a.length ? new (Date as Any)(...a) : new Date(Date.UTC(2026, 11, 31, 12)); } as unknown as DateConstructor;
Object.assign(Still, { UTC: Date.UTC, parse: Date.parse, now: () => Date.UTC(2026, 11, 31, 12) });

// Beside the page, without a browser: a worker is the same script run once more where there is no page, and what it is sent and says goes round by the next turn of the clock.
// `beside`: how it goes there: `works`; `mute`, it never says it is ready; `refused`, it stops before it is; `breaks`, it stops at its first file; `throws`, none can be started. Left out: this page has no such thing.
// A clock longer than a moment stands still until a test winds it (`P.wind()`, or those of one length alone), and what the page counts of its work stands in `P.ledger.done`.
export function page(reader: Reader | null, ingest: string = old('ingest.js'), beside = ''): Any {
  const P: Any = {
    company: {}, currency: (s: Any) => (/^[A-Z]{3}$/.test((s && s.currency) || '') ? s.currency : 'EUR'), SIGNS: { EUR: '€', USD: '$', GBP: '£', JPY: '¥' },
    words: (s: Any, lang?: string) => String(s == null ? '' : s).replace(/\{(_?)([A-Za-z]+)(\+?)\}/g, (m, _mid, k: string, many: string) => { const t = TERMS[k]; return t ? t[lang || 'en']![many ? 1 : 0] : m; }),
  };
  if (reader) P.cutIngestFilePlainValues = { fileReader: reader, browserStore: () => ({}) };
  const window = { PORTAL: P }, clocks: { act: () => void; ms: number }[] = [], log: string[] = [];
  const later = (act: () => void, ms: number): Any => { if (!ms) return setTimeout(act, 0); const c = { act, ms }; clocks.push(c); return c; }, never = (c: Any) => { const i = clocks.indexOf(c); if (i >= 0) clocks.splice(i, 1); };
  P.wind = (ms?: number) => clocks.filter((c) => !ms || c.ms === ms).map((c) => { never(c); c.act(); return c.ms; }); P.log = log;
  P.ledger = { done: {}, did(k: string) { this.done[k] = (this.done[k] || 0) + 1; } };
  class Beside {
    onmessage: Any; onerror: Any; off = false; hears: Any;
    constructor() {
      if (beside === 'throws') throw new Error('no worker here'); if (beside === 'refused') { setTimeout(() => this.onerror({ message: 'refused' }), 0); return; }
      const W: Any = { company: P.company, words: P.words }; if (reader) W.cutIngestFilePlainValues = { fileReader: reader, browserStore: () => ({}) }; log.push('started');
      const says = (m: Any) => { setTimeout(() => { if (!this.off && !(beside === 'mute')) this.onmessage({ data: m }); }, 0); };
      this.hears = new Function('PORTAL', 'window', 'Date', 'document', 'importScripts', 'postMessage', 'onmessage', 'setTimeout', 'clearTimeout', `${ingest}\n;return onmessage;`)(W, undefined, Still, undefined, () => 0, says, null, later, never);
    }
    postMessage(m: Any) { log.push(`sent ${m.id} ${m.name} ${m.piece}`); setTimeout(() => { if (this.off) return; if (beside === 'breaks') this.onerror({ message: 'out of memory' }); else this.hears({ data: m }); }, 0); }
    terminate() { this.off = true; log.push('ended'); }
  }
  const made: Any = { createObjectURL: (b: Blob) => { log.push(`made ${b.type}`); return 'blob:1'; }, revokeObjectURL: (u: string) => { log.push(`dropped ${u}`); } };
  const world: Any = beside ? { document: { getElementById: (id: string) => (id === 'shell-ingest' ? { textContent: '' } : null) }, Worker: Beside, URL: made } : {};
  const run = (text: string) => { new Function('PORTAL', 'window', 'Date', 'document', 'Worker', 'URL', 'setTimeout', 'clearTimeout', text)(P, window, Still, world.document, world.Worker, world.URL, later, never); };
  for (const f of ['exact.js', 'exact.for-ground-counting.js', 'names-value-named-ordered.js', 'names.js', 'filters-filter-said-words.js', 'filters.js']) run(old(f));
  run(ingest);
  for (const f of ['sources-columns-changes-headings.js', 'sources.js']) run(old(f));
  return P;
}

// One kept question: a file (its name, its text or its bytes; `t2` a newer one) or the words of a cell, and how it is asked. `piece`: the file is handed over as itself and read so many bytes at a time
// (-1: its bytes, whole). `more`: its last line stands there so many times more. `beside`: how it goes beside this page (`page`).
export interface Question { piece?: number; act?: string; beside?: string; more?: number; n?: string; t?: string; b?: string; t2?: string; how: string; map?: Any; at?: [number, number]; to?: string; v?: Any; w?: string; eu?: boolean; op?: string; x?: number }

export async function answer(P: Any, q: Question): Promise<unknown> {
  const IN = P.ingest, PG = IN.page, enc = (t: string) => new TextEncoder().encode(t), name = q.n || '';
  const bytes = () => (q.b !== undefined ? new Uint8Array(Buffer.from(q.b, 'base64')) : enc((q.t || '') + (q.more ? (q.t || '').slice((q.t || '').lastIndexOf('\n', (q.t || '').length - 2) + 1).repeat(q.more) : ''))), map = q.map && JSON.parse(JSON.stringify(q.map));
  if (q.piece !== undefined) return inPieces(P, q, name, bytes(), map);
  if (q.how === 'tables' || q.how === 'any' || q.how === 'sheets' || q.how === 'read' || q.how === 'retyped') return IN[q.how](name, bytes(), map);
  if (q.how === 'team' || q.how === 'plan' || q.how === 'chr' || q.how === 'inc') return IN.kinds[q.how].read(name, bytes(), map);
  if (q.how === 'form') return [IN.form.kind(q.v), IN.form.fig(q.v), IN.form.of(q.v)];
  if (q.how === 'cell') {
    const v = q.v;
    return [IN.units.at(v), IN.units.bare(v), IN.units.one([v, q.w], !!q.eu), IN.day(v, q.eu), PG.kindOf(q.w, [v, v, q.w], v, !!q.eu), IN.totalWord(v), PG.rated(String(v), { op: q.op, per: q.eu === true, typed: q.eu === false }), PG.namesAt([[v, 'b'], [q.w, v]]), PG.coined(v, { k: 'cur', c: 'EUR' }, 'USD')];
  }
  // the life of a source: read, laid as the app lays it, asked, one cell changed and saved, another table of its sheet counted, a newer file laid over it
  const g = (await IN.sheets(name, bytes(), map))[0], out: unknown[] = [];
  if (!g || !g.data) return g;
  const put = async (f: () => unknown) => { try { out.push(await f()); } catch (e) { out.push({ stopped: e && (e as Error).message }); } };
  const laid = (): Any => {
    const d = { ...g.data }, G = g.notes && g.notes.grid;
    if (G) Object.assign(d, { typed: G.rows, sheet: { v: 2, n: G.n, ...(G.at && G.at.some((r: number, k: number) => r !== k) ? { at: G.at } : {}), ...(G.wr ? { wr: G.wr } : {}), ...(G.nf ? { nf: G.nf } : {}), ...(G.mg ? { mg: G.mg } : {}) }, source: { ...d.source, whole: true } });
    return d;
  };
  const light = (d: Any) => Object.fromEntries(Object.entries(d).filter(([k]) => !['rows', 'typed', 'sheet'].includes(k))), csv = (l: Any[]) => l.map((r) => r.map((w: Any) => `"${String(w).replace(/"/g, '""')}"`).join(',')).join('\n');
  await put(() => PG.bides(laid())); await put(() => PG.bides(laid(), true)); await put(() => PG.tabled(laid().source.tables, (r: number) => (r > 3 ? r - 1 : r === 3 ? -1 : r), (c: number) => c)); await put(() => PG.faces(laid())); await put(() => PG.named(laid(), g.notes.grid));
  await put(() => g.data.cols.map((k: string) => PG.under(laid(), k))); await put(() => { const over: unknown[] = []; PG.over(laid(), (...a: unknown[]) => over.push(a)); return over; });
  await put(() => PG.left([g, { of: 'page', data: g.data, sheet: 'x' }], g));
  const t: Any[] | undefined = laid().typed;
  if (t) {
    await put(() => { const d = laid(); return PG.shown(d, d.typed, P.sources.headAt(d), d.sheet, g.data); });
    const next = t.map((r) => r.slice()); if (q.at && next[q.at[0]]) next[q.at[0]][q.at[1]] = q.to;
    await put(() => IN.retyped('s.csv', enc(csv(next)), { old: light(laid()), head: P.sources.headAt(laid()) }));
    await put(() => { const l = PG.rowsIn(name, t.map((r) => r.slice()), undefined, undefined, { typed: t, source: g.data.source, sheet: laid().sheet }); return l; });
    await put(() => IN.rowsOut(t.map((r) => r.slice()), 0)); await put(() => PG.twoHeads(t.map((r) => r.slice()), ','));
    if (laid().source.tables) for (const k of [0, 1, -1]) await put(() => IN.counted(laid(), k));
  }
  await put(async () => { const n = (await IN.sheets(name, q.t2 !== undefined ? enc(q.t2) : bytes(), { kinds: g.data.kinds, bides: PG.bides(laid()), line: g.data.source.line }))[0], d = PG.align(laid(), n.data, false, n.notes).data; return [n.notes, d, q.t2 !== undefined ? PG.add(laid(), d) : 0]; });
  return out;
}

// A file handed over as itself, and what is told of it meanwhile. `act`: what the one who waits does: `mine` stops this reading at its step `x`, `any` whichever is read then, `others` one that is not there,
// `waits` one that waits in the line; with each, two more are in the line behind it. Without `act`: the tables, every sheet, and the file once more, which is not read anew.
async function inPieces(P: Any, q: Question, name: string, bytes: Uint8Array, map: Any): Promise<unknown> {
  const IN = P.ingest, blob: Any = q.piece === -1 ? bytes : new Blob([bytes as Any]), out: unknown[] = [], tell = (to: unknown[]) => (s: Any) => { to.push(s.done === undefined ? s.phase : [s.phase, s.done, s.total]); }; IN.piece = q.piece === -1 ? 0 : q.piece; P.log.length = 0; P.ledger.done = {};
  const put = (k: string, f: Promise<unknown>) => f.then((v) => { out.push([k, v]); }, (e: Any) => { out.push([k, e.message, e.name, !!e.unreadable, !!e.cancelled, e.match]); });
  if (!q.act) {
    for (const how of q.how === 'tables' ? ['tables', 'sheets', 'any'] : [q.how]) { const steps: unknown[] = []; IN.progress = tell(steps); await put(how, how === 'team' ? IN.kinds.team.read(name, blob, map) : IN[how === 'chargeback' ? 'read' : how](name, blob, map)); out.push(steps); }
  } else {
    let n = 0; const steps: unknown[] = [], wait = () => 0, note = tell(steps), one = (s: Any) => { note(s); if (++n === (q.x || 1)) IN.cancel(q.act === 'mine' ? one : q.act === 'any' ? undefined : q.act === 'waits' ? wait : () => 0); };
    IN.progress = one; const a = put('first', IN.any(name, blob, map)); IN.progress = wait; const b = put('second', IN.any('b.csv', new Blob(['Town,Cost\nOslo,5\nRome,7\n']))); IN.progress = null; const c = put('third', IN.any(name, blob, map));
    let all = false; const end = Promise.all([a, b, c]).then(() => { all = true; }); while (!all && q.act === 'mute') { P.wind(5000); await new Promise((ok) => { setTimeout(ok, 0); }); }      // five seconds without a word: the page reads by itself
    await end; out.push(steps);
  }
  IN.progress = null; out.push([IN.where(), P.ledger.done, P.log.slice(), P.wind(), P.log.slice()]); return out;
}

// An answer as a text, with what JSON cannot say said: a hole of a list, what a list wears beside its cells, a set, a map, a value that is not there.
export function said(x: unknown): string {
  const w = (v: Any): Any => {
    if (v === undefined) return { is: 'undefined' }; if (typeof v === 'number' && (!Number.isFinite(v) || Object.is(v, -0))) return { is: Object.is(v, -0) ? '-0' : String(v) }; if (typeof v === 'function') return { is: 'function' };
    if (typeof v !== 'object' || v === null) return v; if (v instanceof Map) return { is: 'map', of: [...v].map(w) }; if (v instanceof Set) return { is: 'set', of: [...v].map(w) }; if (v instanceof RegExp) return { is: String(v) };
    if (Array.isArray(v)) { const l = Array.from({ length: v.length }, (_, i) => (i in v ? w(v[i]) : { is: 'hole' })), more = Object.keys(v).filter((k) => !/^\d+$/.test(k)); return more.length ? { is: 'list', of: l, more: Object.fromEntries(more.map((k) => [k, w((v as Any)[k])])) } : l; }
    const o: Any = Object.fromEntries(Object.keys(v).map((k) => [k, w(v[k])])); if ('match' in v && !Object.keys(v).includes('match')) o['(match)'] = w(v.match); return o;
  };
  return JSON.stringify(w(x));
}
export async function asked(P: Any, q: Question): Promise<string> {
  try { return said(await answer(P, q)); } catch (x) { const e = x as Any; return `stopped: ${e && e.message}${e && e.unreadable ? ' (refused)' : ''}${e && e.match ? said(e.match) : ''}`; }
}
// An answer as it is kept: a short one whole, a long one by its length and a print.
export const print = (a: string): string => (a.length <= 160 ? a : `${a.length} signs, ${createHash('sha256').update(a).digest('hex').slice(0, 20)}`);
