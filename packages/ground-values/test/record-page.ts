// A page for the record's rules, without a browser: the old script `ingest.js` makes the set by its own line, with the reader of packages/ground-reading, and beside it stand the
// scripts the rules ask the page for (`names.js`, `sources.js`), each with its made script. The old answers (`old/ingest-record-newer-file.json`) were recorded on this very page, with the
// old lines in `ingest.js`. A question is the life of a source; what is answered is long, so its mark is kept (`mark`) and not its text.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { fileReader } from '../../ground-reading/src/index.ts';

type Any = any;
const old = (f: string): string => fs.readFileSync(new URL(`../../../old-studio/templates/${f}`, import.meta.url), 'utf8');
// A clock that stands still: 31 December 2026.
const Still = function (this: unknown, ...a: number[]): Date { return a.length ? new (Date as Any)(...a) : new Date(Date.UTC(2026, 11, 31, 12)); } as unknown as DateConstructor;
Object.assign(Still, { UTC: Date.UTC, parse: Date.parse, now: () => Date.UTC(2026, 11, 31, 12) });
const EUR = String.fromCharCode(8364), USD = String.fromCharCode(36), GBP = String.fromCharCode(163);

// `record`: the maker of the record's rules, or nothing for a page whose `ingest.js` still holds them; `ingest`: that script's text
export function page(record: unknown, ingest: string = old('ingest.js')): Any {
  const P: Any = { company: {}, currency: (s: Any) => (/^[A-Z]{3}$/.test((s && s.currency) || '') ? s.currency : 'EUR'), SIGNS: { EUR, USD, GBP }, words: (s: Any) => String(s == null ? '' : s) };
  P.cutIngestFilePlainValues = Object.assign({ fileReader, browserStore: () => ({}) }, record ? { recordNewerFile: record } : null);
  P.ledger = { done: {}, did(k: string) { this.done[k] = (this.done[k] || 0) + 1; } };
  const run = (text: string) => { new Function('PORTAL', 'window', 'Date', 'document', 'setTimeout', 'clearTimeout', text)(P, { PORTAL: P }, Still, undefined, (act: () => void) => setTimeout(act, 0), clearTimeout); };
  for (const f of ['exact.js', 'exact.for-ground-counting.js', 'names-value-named-ordered.js', 'names.js', 'filters-filter-said-words.js', 'filters.js']) run(old(f));
  run(ingest);
  for (const f of ['sources-columns-changes-headings.js', 'sources.js']) run(old(f));
  return P;
}

export const say = (v: unknown): string => JSON.stringify(v, (_k, x) => (x instanceof Map ? ['Map', [...x]] : x instanceof Set ? ['Set', [...x]] : x === undefined ? '__none' : typeof x === 'number' && !isFinite(x) ? String(x) : typeof x === 'function' ? '__rule' : x));
export const mark = (v: unknown): string => createHash('sha1').update(say(v)).digest('hex').slice(0, 16);

// One question: a file `t`, a newer one `t2`, and what is done with the source between: `kinds` [a column's place, a kind] one after the other, `per` the column made a per cent as a whole.
export interface Life { n: string; t: string; t2: string; kinds: [number, string][]; per: number; to: string }

// The life of a source, act by act: what each rule of the record gives, and what it leaves in what it was handed. An act that stops is written as its sentence.
// `frozen`: every record a rule is handed may not be written into.
export async function life(P: Any, q: Life, frozen = false): Promise<Record<string, unknown>> {
  const IN = P.ingest, PG = IN.page, S = P.sources, enc = (t: string) => new TextEncoder().encode(t), out: Record<string, unknown> = {};
  const put = async (name: string, f: () => unknown) => { try { out[name] = await f(); } catch (e) { out[name] = { stopped: String(e && (e as Error).message) }; } };
  var g: Any; try { g = (await IN.sheets(q.n, enc(q.t)))[0]; } catch (e) { return { none: String(e && (e as Error).message) }; } if (!g || !g.data || !g.data.cols.length) return { none: 1 };
  const laid = (x: Any): Any => { const d = { ...x.data }, G = x.notes && x.notes.grid; if (G) Object.assign(d, { typed: G.rows, sheet: { v: 2, n: G.n, ...(G.at && G.at.some((r: number, k: number) => r !== k) ? { at: G.at } : {}), ...(G.wr ? { wr: G.wr } : {}), ...(G.nf ? { nf: G.nf } : {}), ...(G.mg ? { mg: G.mg } : {}) }, source: { ...d.source, whole: true } }); return d; };
  const deep = (v: Any): Any => { if (v && typeof v === 'object' && !Object.isFrozen(v)) { Object.freeze(v); Object.values(v).forEach(deep); } return v; }, copy = (v: Any): Any => (frozen ? deep(structuredClone(v)) : structuredClone(v));
  const base = (): Any => structuredClone(laid(g)), fresh = (): Any => copy(laid(g)), d0 = fresh(), key = (i: number): string => d0.cols[i % d0.cols.length], sum: string | undefined = d0.sums[q.per % (d0.sums.length || 1)];
  // a column averaged by an act on its form, laid on and taken off
  const acted = (): Any => { const d = base(); if (sum) { d.look = { per: { [sum]: 1 + 2 * (q.per % 2) }, wear: { [sum]: { k: 'pct', d: 1 } }, tot: { [sum]: 'avg' } }; if (q.per % 3) d.avg = (d.avg || []).concat([sum]); } return frozen ? deep(d) : d; };
  await put('bare', () => { const d = acted(); return [PG.bare(d), d]; }); await put('noted', () => PG.noted(acted()));
  await put('lookOf', () => { const l = acted().look; return [PG.lookOf(l, { per: { x: 1 }, tot: { x: 'sum' }, wear: { x: 1 } }), PG.lookOf(null, l), PG.lookOf(l, null), PG.lookOf({ wear: { a: 1 } }, l)]; });
  await put('given', () => PG.given(acted()));
  await put('went', () => { const d = fresh(), H = d.cols.map((k: string) => String(d.labels[k]).toLowerCase()), H1 = H.slice(); H1[q.per % H1.length] = q.to; return [PG.went(d, H, H1, (j: number) => j), PG.went(d, H, H.slice().reverse(), (j: number) => H.length - 1 - j)]; });
  // a kind changed, one column after another, and each changed back
  var d = fresh(); for (const [i, kind] of q.kinds) { const k = key(i), was = k === 'month' ? 'month' : d.sums.indexOf(k) >= 0 ? ((d.avg || []).indexOf(k) >= 0 ? 'avg' : 'sum') : 'dim';
    await put(`rekind ${i} ${kind}`, () => { const a = copy(d), r = PG.rekind(a, { [k]: kind }); return [r, a]; });
    await put(`rekind ${i} ${kind} and back`, () => { const r = PG.rekind(copy(d), { [k]: kind }), k2 = r.cols.filter((c: string) => r.labels[c] === d.labels[k])[0]; return k2 ? PG.rekind(r, { [k2]: was }) : null; });
    try { d = PG.rekind(d, { [k]: kind }); } catch (e) { break; } }
  await put('typed', () => { const x = fresh(); return x.typed ? PG.typed(x, x.typed.map((r: Any[]) => r.slice()), x) : null; });
  await put('coins', () => { const x = fresh(), G = x.typed ? x.typed.map((r: Any[]) => r.slice()) : null; if (!G) return null; const C = PG.coins(x, x.cols, G); return [C, G.slice(1, 4).map((r: Any[]) => r.map((t: string, c: number) => PG.coined(t, (x.forms || {})[x.cols[c]], (C && C[c]) || {})))]; });
  // another table of its sheet counted, and the first again
  if (d0.typed && d0.source.tables) for (const k of [0, 1, -1]) await put(`counted ${k}`, async () => { const a = fresh(), r = await IN.counted(a, k); const b = r.data.source.tables ? await IN.counted(copy(r.data), 0) : null; return [r, a, b]; });
  // what a person chose belongs to the reading it was chosen on: a kind chosen on the second table, the first counted, the second again, then the sheet as one
  if (d0.typed && d0.source.tables) await put('turns', async () => {
    const r1 = (await IN.counted(fresh(), 1)).data, k1 = r1.sums[0] || r1.cols[0], r1k = PG.rekind(copy(r1), { [k1]: r1.sums[0] ? 'avg' : 'sum' }), r2 = (await IN.counted(copy(r1k), 0)).data, k2 = r2.cols[r2.cols.length - 1], r2k = PG.rekind(copy(r2), { [k2]: 'dim' });
    const r3 = (await IN.counted(copy(r2k), 1)).data, r4 = (await IN.counted(copy(r3), -1)).data, r5 = (await IN.counted(copy(r4), 0)).data; return [r1k, r2k, r3, r4, r5, PG.bides(r3), PG.bides(r5, true)]; });
  // a newer file under the source's keys, then its rows added: on the source as it was read, and on the one whose kinds were changed
  for (const [name, at] of [['read', fresh()], ['changed', d]] as [string, Any][]) await put(`newer ${name}`, async () => {
    const n = (await IN.sheets(q.n, enc(q.t2), { kinds: at.kinds, bides: PG.bides(at), line: at.source.line, count: at.counted === 1 }))[0]; if (!n || !n.data) return null;
    const a = copy(at), al = PG.align(a, n.data, false, n.notes).data, m = PG.meet(a, al);
    return [al, { data: m.data, turned: m.turned }, PG.unread(a, al), PG.swapped(a, al), PG.add(a, copy(al)), PG.align(a, copy(n.data), true).data, a]; });
  return out;
}
