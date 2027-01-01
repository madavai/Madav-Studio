// Stories of the store, as the old Studio's own lines were asked them before they were taken away (`old/store.json`): what a browser held, what its windows did one after the other, and what came of each.
import fs from 'node:fs';
import { Browser, quiet, Window } from './browser.ts';

type Raw = any;
export type Act = [number, string, ...Raw[]];                        // the window (-1: the browser itself), what it does, what it is handed
export interface Story { bases?: Record<string, Record<string, Raw>>; small?: Record<string, string>; visit?: Record<string, string>; artifact?: boolean; come?: '' | 'late' | 'there'; acts: Act[] }
export interface Made { store: Raw; did: string[]; touched: number; visit: Map<string, string>; close(): void }
export type Make = (b: Browser, at: { inArtifact: boolean; path: string }, visit: Map<string, string>) => Made;
export const plain: Make = (b, at, visit) => new Window(b, at, visit);

// What a promise came to: the value, the words it failed with, or nothing yet.
export async function told(given: Story, make: Make): Promise<Raw> {
  const story = structuredClone(given);      // what is kept may write into what it is handed
  const b = new Browser(), wins: Made[] = [], hand: Record<string, Raw>[] = [], came: Raw[] = [], logs: string[][] = []; b.come = story.come ?? '';
  for (const [n, rows] of Object.entries(story.bases ?? {})) { const d = b.base(n); for (const [k, v] of Object.entries(rows)) d.rows.set(k, v); }
  for (const [k, t] of Object.entries(story.small ?? {})) b.small.set(k, t);
  const at = { inArtifact: !!story.artifact, path: '/app' }, win = (i: number): Made => { if (!wins[i]) { wins[i] = make(b, at, new Map(Object.entries(story.visit ?? {}))); hand[i] = {}; } return wins[i]!; };
  for (const [n, [w, what, ...o]] of story.acts.entries()) {
    b.log = []; came[n] = 'waits'; const note = (v: Raw): void => { came[n] = v === undefined ? 'nothing' : JSON.parse(JSON.stringify(v)); };
    const acts: Record<string, () => Raw> = {
      set: () => { Object.assign(b, o[0]); }, let: () => { b.let(); }, other: () => { const d = b.base('portal.data'); if (o[1] === null) d.rows.delete(o[0]); else d.rows.set(o[0], o[1]); }, newer: () => { b.base('portal.data').onversionchange?.(); },
      again: () => { wins[o[0]]?.close(); const v = wins[o[0]]?.visit ?? new Map(); wins[o[0]] = make(b, at, v); hand[o[0]] = {}; }, shut: () => { wins[o[0]]?.close(); delete wins[o[0]]; },
    };
    try {
      if (w < 0) { acts[what]!(); note(undefined); } else {
        const { store } = win(w), h = hand[w]!, [kind] = o; let gave: Raw;
        if (what === 'keep') { const so = { ...(o[2] ?? {}) }; if (so.on) so.on = h[kind]?.data; if (so.join) { const j = so.join; so.join = (was: Raw) => (j === 'none' ? null : { ...(was ?? {}), ...o[1] }); } if (so.was) so.was = h[kind]; if (!so.join) h[kind] = o[1]; gave = store.keep(o[1], kind, o[2] ? so : undefined); }
        // the same rows under another name, and other rows
        else if (what === 'name') { const r = h[kind] ?? { when: '1', data: { rows: [[1]] } }; h[kind] = { ...r, when: `${r.when}+`, data: { ...r.data, title: o[1] } }; gave = store.keep(h[kind], kind, o[2] ? { ...o[2], on: o[2].on ? r.data : undefined } : undefined); }
        else if (what === 'kept') gave = store.kept(kind, o[1]).then((v: Raw) => { h[kind] = v; return v; });
        else if (what === 'behind') gave = store.behind(kind, h[kind]?.data); else if (what === 'marked') gave = store.marked(kind, o[1], o[2] ? h[kind]?.data : undefined); else if (what === 'mark') gave = store.mark(o[1] ? h[kind]?.data?.rows : o[2]);
        else if (what.startsWith('unsaved.')) gave = store.unsaved[what.slice(8)](...o.map((x) => (x && x.is === 'base' ? () => x.of : x)));
        else if (what === 'says') gave = { tail: store.versions.tail, key: store.versions.key(kind), mark: store.versions.mark(o[1]), held: store.versions.held(h[kind]?.data?.rows ?? {}), cut: store.versions.cut(kind, o[1]), words: [store.NOTREAD, store.BEHIND, store.unread(kind)] };
        else gave = store[what](...o);
        if (gave && typeof gave.then === 'function') gave.then(note, (e: Raw) => { came[n] = { stops: String((e && e.message) || e) }; }); else note(gave);
      }
    } catch (e) { came[n] = { throws: String((e as Error).message) }; }
    await quiet(); logs[n] = b.log;
  }
  b.let(); await quiet();
  return { came, logs, bases: Object.fromEntries([...b.bases].map(([n, d]) => [n, Object.fromEntries([...d.rows].sort(([a], [z]) => (a < z ? -1 : 1)))])), small: Object.fromEntries([...b.small].map(([k, t]) => [k, t.length > 400 ? `${t.length} letters` : t])), wins: wins.map((w) => w && [w.did, w.touched, Object.fromEntries(w.visit)]) };
}
export const kept = (): [Story, Raw][] => JSON.parse(fs.readFileSync(new URL('./old/store.json', import.meta.url), 'utf8'));
