// What the keeping of typed words is handed, without a page: a store that answers at once, late, never, with a no or with an error, a clock that stands until it is moved on, and a place where words are typed.
// Every asking is written down with the time and the turn of the chain of answers at which it came (`@`): as a page goes away nothing is waited for, so one turn more or two askings changed round is work lost.
// The same story is told to any keeping that is made here: the part's own, and the old lines as they stood (the proof of step 53).
import type { Keeper, KeeperOf, TypedStore, UnsavedAsk } from '../src/index.ts';

export type Act = [what: string, ...of: any[]];
export interface Story { seed: number; acts: Act[] }
export interface Made { keeper(o: KeeperOf): Keeper; leaving(fn: (going: boolean) => void): () => void; left(going: boolean): void; since(head: any): string }
export interface Page {                                              // what the page is, for whoever makes the keeping
  store(): TypedStore | null | undefined; later(run: () => void, ms: number): number; forget(t: number): void; now(): number; chance(): number;
}
const plain = (v: unknown): string => JSON.stringify(v, (_k, x) => (x === undefined ? '(nothing)' : typeof x === 'number' && !Number.isFinite(x) ? String(x) : x)) ?? '(nothing)';
export function dice(seed: number): () => number { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// What the store says to an asking: an answer, how many turns later, or how much later by the clock; an error; nothing ever; or it stops at once.
type Says = (ok: unknown) => unknown;
export async function told(story: Story, make: (page: Page) => Made): Promise<string[]> {
  const log: string[] = [], d = dice(story.seed); let now = Date.UTC(2026, 2, 3, 12, 0, 0), turn = 0, timers: { t: number; at: number; run: () => void }[] = [], n = 0, there = true, mood = 'good', live = true;
  const say = (...w: unknown[]): void => { if (live) log.push(`@${now % 1e7}.${turn} ${w.map((x) => (typeof x === 'string' ? x : plain(x))).join(' ')}`); };
  const wait = (ms: number): Promise<void> => new Promise((ok) => { n += 1; timers.push({ t: n, at: now + ms, run: ok }); });
  const answer: Says = (ok) => {
    if (!live) return new Promise(() => {});                         // the story is over: a store that says no for good would be asked for ever
    const x = d();
    if (mood === 'stops') throw new Error('It stops at once.');
    if (mood === 'never') return new Promise(() => {});
    if (mood === 'bad' || (mood === 'mixed' && x < 0.15)) return Promise.reject(new Error('No room.'));
    if (mood === 'late' || (mood === 'mixed' && x < 0.5)) return wait(Math.floor(d() * 1200)).then(() => ok);
    if (x < 0.7) return Promise.resolve().then(() => ok);
    return Promise.resolve(ok);
  };
  const kept: Record<string, any> = {}, no = { put: false, room: true, bare: false };
  const store: TypedStore = {
    put: (id, head, keep, acts, going, was) => { say('put', id, head, keep, acts, going, was); const on = no.put ? false : d() < 0.5 ? true : undefined; return answer(on) as Promise<unknown>; },
    get: (id, base) => { say('get', id, base); return answer(kept[id] === undefined ? null : JSON.parse(JSON.stringify(kept[id]))) as Promise<any>; },
    aside: (id) => { say('aside', id); return answer(undefined) as Promise<unknown>; },
    drop: (id) => { say('drop', id); return answer(undefined); },
    room: () => { say('room'); return no.room; },
  };
  const page: Page = {
    store: () => { say('store'); if (!there) return undefined; if (no.bare) { const { room, ...rest } = store; void room; return rest; } return store; },
    later: (run, ms) => { n += 1; say('later', ms, `t${n}`); timers.push({ t: n, at: now + (ms || 0), run }); return n; },
    forget: (t) => { say('forget', `t${t}`); timers = timers.filter((x) => x.t !== t); },
    now: () => now, chance: () => { say('chance'); return d(); },
  };
  const turns = async (): Promise<void> => { for (turn = 1; turn < 24; turn += 1) await null; turn = 0; };
  const M = make(page), K: (Keeper | undefined)[] = [], P: { words: string[]; name: string; bar: unknown; held: boolean; slow: number }[] = [], off: ((() => void) | undefined)[] = [];
  const place = (id: string, base: unknown, has: string): KeeperOf => {
    const p = { words: [] as string[], name: '', bar: undefined as unknown, held: false, slow: 0 }; P.push(p); const i = P.length - 1;
    const o: KeeperOf = {
      id, base,
      take: (parts) => { const had = parts.reduce((a: number, x: any) => a + x.n, 0); say('take', i, parts.length, had); if (p.words.length === had) return null; let keep = parts.length, sum = had; while (sum > p.words.length) { keep -= 1; sum -= parts[keep].n; } return { keep, acts: p.words.slice(sum), n: p.words.length - sum }; },
      redo: (parts) => { say('redo', i, parts); let left = p.slow; return { more: (ms) => { say('more', i, ms); left -= 1; if (left >= 0) return false; p.words = parts.flat().concat(p.words); return true; }, parts: parts.map((x: any) => ({ n: x.length, acts: x })) }; },
    };
    if (has.includes('m')) o.more = () => { say('head', i); const m: Record<string, unknown> = {}; if (p.name) m.name = p.name; if (p.bar !== undefined) m.bar = p.bar; return m; };
    if (has.includes('h')) o.held = () => { say('held', i); return p.held; };
    if (has.includes('f')) o.full = (on) => say('full', i, on);
    return o;
  };
  log.length = 0;                                                    // what the old file asked as it was read is no part of a story
  const does: Record<string, (...of: any[]) => unknown> = {
    open: (id: string, base: unknown, has: string) => { const k = M.keeper(place(id, base, has)); K.push(k); return k.id; },
    type: (i: number, w: string) => { P[i]?.words.push(w); K[i]?.soon(); }, word: (i: number, w: string) => { P[i]?.words.push(w); }, undo: (i: number, by: number) => { const p = P[i]; if (p) p.words.length = Math.max(0, p.words.length - by); K[i]?.soon(); },
    name: (i: number, w: string) => { if (P[i]) P[i]!.name = w; }, bar: (i: number, w: unknown) => { if (P[i]) P[i]!.bar = w; }, held: (i: number, on: boolean) => { if (P[i]) P[i]!.held = on; }, slow: (i: number, by: number) => { if (P[i]) P[i]!.slow = by; },
    now: (i: number, going: any) => K[i]?.now(going), soon: (i: number) => K[i]?.soon(), busy: (i: number) => K[i]?.busy(), over: (i: number, drop: any) => K[i]?.over(drop),
    back: (i: number, tells: boolean) => { const p = tells ? K[i]?.back((on, head) => say('going', i, on, head)) : K[i]?.back(); if (p) p.then((r) => say('came', i, r), (e) => say('failed', i, String(e))); },
    left: (going: boolean) => M.left(going), since: (when: unknown) => M.since({ when }),
    ear: (i: number, stops: boolean) => { off[i] = M.leaving((going) => { say('ear', i, going); if (stops) throw new Error('It stops.'); }); }, deaf: (i: number) => off[i]?.(),
    kept: (id: string, v: unknown) => { kept[id] = v; }, mood: (m: string) => { mood = m; }, there: (on: boolean) => { there = on; }, no: (what: 'put' | 'room' | 'bare', on: boolean) => { no[what] = on; },
    wait: async (ms: number) => { const until = now + ms; for (let i = 0; i < 300; i += 1) { const next = timers.filter((x) => x.at <= until).sort((a, b) => a.at - b.at || a.t - b.t)[0]; if (!next) break; timers = timers.filter((x) => x !== next); now = Math.max(now, next.at); next.run(); await turns(); } now = until; },
  };
  for (const [what, ...of] of story.acts) { try { const r = does[what]!(...of); say('>', what, of, r instanceof Promise ? '' : r); await r; } catch (e) { say('!', what, e instanceof Error ? `${e.name}: ${e.message}` : e); } await turns(); }
  live = false; return log;
}
// The reader's own day, in the time of Greenwich: what these tests say is the same wherever they run.
const dayOf = (d: Date) => ({ year: d.getUTCFullYear(), month: d.getUTCMonth(), date: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() });
export const askOf = (page: Page): UnsavedAsk => ({
  store: page.store, later: page.later, forget: page.forget, written: () => new Date(page.now()).toISOString(), chance: page.chance, at: (when) => dayOf(new Date(when)), today: () => dayOf(new Date(page.now())),
  day: (when) => `the day ${String(when).slice(0, 10)}`,
});

// A made-up story, the same each time for the same number: one to three places kept at once, what stands in the store already, words typed, a page hidden and gone, a store that changes its mood.
export function story(seed: number): Story {
  const d=dice(seed^0x5bd1e995), pick = <T>(l: readonly T[]): T => l[Math.floor(d() * l.length)]!, acts: Act[] = [], at = (): number => Math.floor(d()*3);
  const head = (): object => ({ base:pick(['1','1','1','2']), by:pick(['mine','x',undefined]), when:'2026-03-03T11:00:00.000Z', ...(d()<0.3?{lost:1}:{}), ...(d()<0.3?{name:'N'}:{}), ...(d()<0.2?{bar:2}:{}) });
  if (d()<0.5) for (const id of ['a','b']) if (d()<0.7) acts.push(['kept',id,{ head:head(), parts:pick([[],[['k1']],[['k1','k2'],['k3']]]) }]);
  if (d()<0.1) acts.push(['there',false]); if (d()<0.1) acts.push(['no','room',false]); if (d()<0.1) acts.push(['no','bare',true]); acts.push(['mood',pick(['good','good','mixed','mixed','late','bad','never','stops'])]);
  const opens=1+Math.floor(d()*3); for (let i=0;i<opens;i++) { acts.push(['open',pick(['a','b','c']),'1',pick(['mhf','mhf','m','','mf','h'])]); if (d()<0.55) { if (d()<0.3) acts.push(['slow',i,Math.floor(d()*4)]); acts.push(['back',i,d()<0.7]); } }
  const n=4+Math.floor(d()*22); for (let j=0;j<n;j++) { const x=d();
    acts.push(x<0.24?['type',at(),pick(['p','q','r'])]:x<0.3?['word',at(),'w']:x<0.35?['undo',at(),1+Math.floor(d()*3)]:x<0.5?['wait',pick([0,10,300,499,500,501,700,1500])]:x<0.57?['left',d()<0.6]:x<0.63?['now',at(),pick([undefined,true,false])]:x<0.66?['soon',at()]:x<0.68?['busy',at()]:x<0.72?['over',at(),d()<0.5]:x<0.76?['name',at(),pick(['','A','B'])]:x<0.78?['bar',at(),pick([0,1,undefined])]:x<0.81?['held',at(),d()<0.5]:x<0.84?['back',at(),d()<0.5]:x<0.87?['mood',pick(['good','mixed','late','bad','never','stops'])]:x<0.89?['no','put',d()<0.5]:x<0.91?['no','room',d()<0.5]:x<0.93?['there',d()<0.6]:x<0.96?['ear',at(),d()<0.3]:x<0.97?['deaf',at()]:['since',pick(['2026-03-03T12:00:00.000Z','2026-03-03T09:05:00Z','2026-03-02T12:00:00Z','2025-03-03T12:00:00Z',undefined,null,0,'x',''])]); }
  return { seed, acts }; }
