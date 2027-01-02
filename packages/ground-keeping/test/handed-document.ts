// How the rules of a person's whole work are asked in the tests: everything a person keeps as one document, documents put away, earlier versions, and their own work carried to another device. A question names a
// function and what it is handed; the answer holds what came back, what became of what was handed in, and what was asked of the store, in its order. The old lines answered the same questions (`old/whole-work.json`).
import { documentsPutAway, earlierVersions, ownWorkCarried, sourceParts, workspaceDocument } from '../src/index.ts';
import { Browser, quiet, sources, Window } from './browser.ts';

type Raw = any;
export type Question = [what: string, fn: string, ...handed: Raw[]];
export const NOW = 1_798_711_200_000;                                  // 31 December 2026, 10:00 in Greenwich
// A value JSON has no word for, written so that it can be kept.
const say = (v: Raw): Raw => v === undefined ? { $: 'nothing' } : typeof v === 'number' && !Number.isFinite(v) ? { $: String(v) } : typeof v === 'function' ? { $: 'a function' } : ArrayBuffer.isView(v) ? { $: 'bytes', of: [...v as Uint8Array] }
  : Array.isArray(v) ? v.map(say) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k === '__proto__' ? '$proto' : k, say(x)])) : v;
const hear = (v: Raw): Raw => Array.isArray(v) ? v.map(hear) : v && typeof v === 'object' ? v.$ === 'nothing' ? undefined : v.$ === 'bytes' ? new Uint8Array(v.of) : v.$ === 'a function' ? () => 1 : typeof v.$ === 'string' ? Number(v.$) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, hear(x)])) : v;
export const words = (v: Raw): string => JSON.stringify(say(v));
// A small store with what is in it; `mood`: "" it takes all, "full" it takes nothing new, "refused" it stops as it is named.
export function texts(first: Record<string, string>, mood: string, log: string[]): () => Raw {
  const m = new Map(Object.entries(first)); return () => { if (mood === 'refused') throw new Error('refused'); return { getItem: (k: string) => { log.push(`get ${k}`); return m.get(k) ?? null; }, setItem: (k: string, t: string) => { log.push(`set ${k} ${t}`); if (mood === 'full') throw new Error('full'); m.set(k, t); }, removeItem: (k: string) => { log.push(`remove ${k}`); m.delete(k); } }; };
}
const dice = (): (() => number) => { let s = 7; return () => (s = (s * 48271) % 2147483647) / 2147483647; };
// What every reader's own rule says here: one that leaves out, one that cuts, one that stops, two for one name.
export const RULES: Record<string, ((v: Raw, k: string) => Raw)[]> = { 'portal.notes': [() => undefined], 'portal.story': [(v, k) => ({ [k]: v })], 'portal.pages': [(v) => (Array.isArray(v) ? v.slice(0, 2) : undefined), (v) => (v.length ? v : undefined)], 'portal.lang': [(v) => (v === 5 ? undefined : v)],
  '@files': [(v, k) => (k === 'theme:cd34' ? undefined : v)], '@data': [(v, k) => { if (k === 'page:x1') throw new Error('x'); return v; }] };
// The part's own sets, as the tests ask them. Another set of makers can stand in their place: the old lines did.
export const MAKERS: Raw = {
  document: (ask: Raw) => { const D = workspaceDocument(ask) as Raw; return { ...D, piece: D.pieceOf, mark: (p: Raw, d: Raw, loc: Raw, recs: Raw) => { const a = d ? (d.local && d.kept ? d : D.apart(d)) : null; return D.markOf(D.parts(p, a, a ? a.local : loc), (p.recs || []).map((k: string) => D.said(a ? a.kept[k] : recs[k]))); } }; },
  shelf: (ask: Raw) => documentsPutAway(ask), versions: (ask: Raw) => earlierVersions(ask), own: (ask: Raw) => ownWorkCarried(ask),
};
const at = (t: Raw, back: number): Raw => { const d = new Date(t); if (back) d.setDate(d.getDate() - back); return Number.isNaN(+d) ? null : { year: d.getFullYear(), month: d.getMonth(), date: d.getDate(), hour: d.getHours(), minute: d.getMinutes() }; };
const TEXT = (v: unknown, n: number): string => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const PLACED = /^(slide-[a-z0-9]{1,40}|deck-[a-z0-9]{1,40}|page-[a-z0-9]{1,40}|data-[a-z0-9]{1,40})$/;
const SP = sourceParts(), SRC: Raw = { ...sources, SHEET_LISTS: SP.SHEET_LISTS, MAPS: SP.MAPS, rowsOf: (d: Raw) => (Array.isArray(d.rows) ? d.rows.length : d.rows && d.rows.n) || 0 };      // two rows a part, as `browser.ts` cuts a source

export async function asked(q: Question, M: Raw = MAKERS): Promise<string> {
  const [what, fn, ...rest] = q, h = hear(rest) as Raw[], log: string[] = []; let out: Raw;
  if (what === 'document') {
    const D = M.document({ chance: dice(), written: () => new Date(NOW).toISOString(), product: () => 'Madav Studio', rules: () => RULES, renamed: fn.startsWith('renamed ') ? (k: string) => `portal.new-${k}` : undefined }), f = D[fn.replace('renamed ', '')];
    out = typeof f === 'function' ? await f(...h) : f;
  } else if (what === 'shelf') {
    const [first, mood, file, ...to] = h, S = M.shelf({ small: texts(first, mood, log), file, now: () => NOW, read: Date.parse, written: (ms: number) => new Date(ms).toISOString(), text: TEXT, placed: PLACED }); out = typeof S[fn] === 'function' ? S[fn](...to) : S[fn];
    return words([out, to, log]);
  } else if (what === 'own') {
    const [o, ...to] = h, W = M.own({ small: texts(o.first ?? {}, o.mood ?? '', log), you: () => o.you, say: (t: string) => { log.push(`say ${t}`); }, pages: () => { log.push('pages'); if (o.stop) throw new Error('not yet'); return o.pages; }, keeps: () => (o.keeps ? { typed: (p: Raw) => p.typed === 1, older: (p: Raw) => !!p.aside } : undefined),
      kept: () => (o.recs ? (k: string) => { log.push(`kept ${k}`); return o.recs[k] === 'stops' ? Promise.reject(new Error('x')) : Promise.resolve(o.recs[k] ?? null); } : null) });
    if (fn === 'write' || fn === 'read') out = W.kept('portal.boards')[fn](...to); else if (fn === 'holds') out = W.holds(to[0], (v: Raw) => `text of ${words(v)}`, to[1]); else out = typeof W[fn] === 'function' ? await W[fn](...to) : W[fn];
    return words([out, log]);
  } else if (what === 'versions') {
    const V = M.versions({ store: () => null, sources: () => SRC, small: texts({}, '', log), between: () => null, now: () => NOW, written: () => new Date(NOW).toISOString(), chance: dice(), read: Date.parse, time: (t: Raw) => +new Date(t), day: at }); let n = 0;
    out = fn === 'plan' ? V.plan(h[0], h[1], () => `new${n++}`) : typeof V[fn] === 'function' ? V[fn](...h) : V[fn];
  } else return saves(q as Raw, M);
  return words([out, h]);
}
// A story of saves, over the part's own store and a database: [what it does, ...]. `w`: which of two windows. What came out, what the database holds and everything asked of it.
async function saves(q: Question, M: Raw): Promise<string> {
  const b = new Browser(), said: Raw[] = [], acts = q.slice(2) as Raw[][]; b.come = 'there'; b.clock = NOW;
  const wins = [0, 1].map(() => { let V: Raw = null; const W = new Window(b, { sources: () => SRC, versions: () => V }); V = M.versions({ store: () => W.store.versions, sources: () => SRC, small: () => b.texts('small', b.small), between: b.between, now: () => (b.clock += 1), written: () => new Date(b.clock += 1).toISOString(), chance: b.chance, read: Date.parse, time: (t: Raw) => +new Date(t), day: at }); return { W, V, held: null as Raw }; });
  for (const a of acts) {
    const [act, w, ...o] = hear(a) as [string, number, ...Raw[]], win = wins[w]!; let v: Raw; const no = (e: Raw): string => `no: ${e.message}`;
    if (act === 'save') { const was = o[1] === undefined ? win.held : o[1], next = { ...o[0], when: new Date(b.clock).toISOString() }; v = await win.W.store.keep(next, 'page:a', { was, made: o[2], since: o[3] } as Raw).then(() => { win.held = next; return 'kept'; }, no); }
    else if (act === 'day') b.clock += o[0] * 864e5; else if (act === 'room') { b.room = o[0] ?? Infinity; } else if (act === 'fails') b.fails = o[0]; else if (act === 'lay') b.base('portal.data').rows.set(`${o[0]}|/app`, o[1]);
    else if (act === 'load') { const l = await win.V.list('page:a').catch(() => null), x = l && l.was[o[0]]; v = await win.V.load('page:a', x ? x.id : 'none').catch(no); } else if (act === 'read') v = await win.W.store.kept('page:a').then((x: Raw) => { win.held = x; return x; }, no);
    else if (act === 'full') b.most = o[0]; else v = await Promise.resolve(win.V[act === 'go' ? 'room' : act](...(act === 'list' ? ['page:a'] : []))).catch(no);
    await quiet(); said.push([act, v]);
  }
  return words([said, [...b.base('portal.data').rows], wins.map((x) => x.W.did.join(' ')), b.log]);
}
