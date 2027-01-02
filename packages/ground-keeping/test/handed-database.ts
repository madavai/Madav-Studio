// A browser's database as it is opened, without a browser: there, made just now, missing, refused as its name is said (a private window of some browsers), refused as it is opened, held back by another
// tab for a while or for good, of a newer version than this app knows, stuck, or stopping as its stores are made. Every asking is written down with the turn of the chain of answers at which it came.
import type { DatabaseAsk, OpenedDatabase } from '../src/index.ts';

export const MOODS = ['there', 'made', 'made, no stores', 'missing', 'refused by name', 'refused as it opens', 'refused later', 'refused later, twice', 'held back, then there', 'held back for good', 'a newer version', 'stuck', 'a store cannot be made', 'an error with no event', 'there, then an error'] as const;
export type Mood = typeof MOODS[number];
export type Open = (name: any, stores: any) => Promise<OpenedDatabase>;
export async function told(mood: Mood, name: unknown, stores: unknown, make: (ask: DatabaseAsk) => Open): Promise<string[]> {
  const log: string[] = []; let turn = 0; const say = (t: string): void => { log.push(`@${turn} ${t}`); }, q: any = {}, db = { name: 'the database', createObjectStore: (s: unknown) => { say(`store ${String(s)}`); if (mood === 'a store cannot be made') throw new Error('It is there already.'); } };
  let set: [string, unknown][] = []; const request = new Proxy(q, { set: (o, k, v) => { set.push([String(k), v]); say(`hears ${String(k)}`); o[k] = v; return true; }, get: (o, k) => { if (k === 'result') { say('result'); return db; } if (k === 'error') { say('error'); return o.failed; } return o[k]; } });
  const ask: DatabaseAsk = {
    there: () => { say('there?'); if (mood === 'refused by name') throw new Error('The operation is insecure.'); return mood === 'missing' ? undefined : {}; },
    open: (...of: unknown[]) => { say(`open ${JSON.stringify(of)}`); if (mood === 'refused as it opens') throw new Error('Not in this window.'); return request as IDBOpenDBRequest; },
  };
  const event = { preventDefault: () => say('held back from the page') };
  const turns = async (): Promise<void> => { for (let i = 0; i < 6; i += 1) { await null; turn += 1; } }, does = (what: string, e?: unknown): void => { say(`> ${what}`); try { const f = q[what]; if (f) f(e); else say('nobody hears it'); } catch (x) { say(`! ${(x as Error).message}`); } };
  let p: Promise<OpenedDatabase> | undefined; try { p = make(ask)(name, stores); } catch (e) { say(`! ${(e as Error).message}`); }
  p?.then((o) => say(`came ${JSON.stringify(Object.keys(o))} ${o.d === (db as unknown) ? 'the database' : 'another'} ${o.made}`), (e) => say(`failed ${e && (e as Error).message}`)); await turns();
  if (/^made|store cannot/.test(mood)) { does('onupgradeneeded', {}); await turns(); }
  if (mood.startsWith('held back')) { does('onblocked', {}); await turns(); }
  if (/^made|^there|then there$/.test(mood)) { does('onsuccess', {}); await turns(); }
  if (/refused later|newer version|store cannot|then an error/.test(mood)) { q.failed = new Error(mood === 'a newer version' ? 'The requested version (1) is less than the existing version (2).' : 'It could not be opened.'); does('onerror', event); await turns(); }
  if (mood === 'refused later, twice') { q.failed = new Error('Once more.'); does('onerror', event); await turns(); }
  if (mood === 'an error with no event') { q.failed = null; does('onerror'); await turns(); does('onerror', {}); await turns(); }
  void set; set = []; return log;
}
