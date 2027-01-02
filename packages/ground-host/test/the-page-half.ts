// The lines of the page that hear a holding page and answer it (old-studio/templates/assist.js, "the page that holds the app"), in a box with no page: everything they ask is handed in and written down in its
// order, with the turn of the chain of answers at which it came. So the lines as they stood before this part was cut out (old/assist-messages-page-holds.js) and as they stand now tell their story letter by letter:
// what is asked and when, what is set, what is sent, by whom and to whom.
import fs from 'node:fs';
import { descriptionCleaner } from '@madav-studio/ground-values';
import { hostMessages } from '../src/index.ts';

type Raw = any;
const read = (f: string): string => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
export const one: (v: unknown, n: number) => string = descriptionCleaner().one;
export const OLD = read('./old/assist-messages-page-holds.js');
// the one line that makes the piece, wherever it stands in the old file, and the lines that hear and send
export const NOW = (function () {
  const text = read('../../../old-studio/templates/assist.js'), made = text.split('\n').filter((l) => /\.hostMessages\(/.test(l)), from = text.indexOf('  // ---- the page that holds the app:'), to = text.indexOf('  // ---- From a description (the third way in)');
  if (made.length !== 1 || from < 0 || to < from) throw new Error('the lines that hear a holding page are not in assist.js any more');
  const lines = text.slice(from, to); return lines.includes(made[0]!) ? lines : `${made[0]}\n${lines}`;
})();

export type From = 'page' | 'second' | 'gone' | 'none';
export type Act = ['hear', Raw, Raw, From?] | ['mount', boolean] | ['panel', boolean] | ['ready'] | ['framed', boolean] | ['waits for', string] | ['ask it', Raw] | ['gives', 'read' | 'sources' | 'source' | 'draw', Raw] | ['fails', 'read' | 'sources' | 'source' | 'draw'];
export interface Story { hosts?: Raw[]; framed?: boolean; acts: Act[] }

// a value as it is, its names in their order
export function show(v: Raw): string {
  if (typeof v === 'bigint') return `${v}n`; if (typeof v === 'string') return v.length > 300 ? `a text of ${v.length}: ${v.slice(0, 50)}` : JSON.stringify(v); if (v === null || typeof v !== 'object') return typeof v === 'function' ? 'a function' : Object.is(v, -0) ? '-0' : String(v);
  const n = Object.keys(v).map((k) => (Array.isArray(v) && /^\d+$/.test(k) ? '' : `${k}:`) + show(v[k])).join(); return Array.isArray(v) ? `[${n}]` : `${Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null ? '' : Object.prototype.toString.call(v)}{${n}}`;
}

export async function tell(text: string, s: Story, rules: unknown = hostMessages): Promise<string[]> {
  const log: string[] = []; let turn = 0; const say = (what: string): void => { const l = (turn ? `[${turn}] ` : '') + what; if (!(/asks (origin|data|source)$/.test(l) && log.at(-1) === l)) log.push(l); };
  let heard: Raw = null, mounted = true, panel = false, host: Raw = null, probed: Raw = 'asked before', who: Raw = { kind: 'web' }; const gives: Raw = { read: { kind: 'home' }, sources: { yours: [] }, source: { id: 'abcd', rows: 3 }, draw: { made: true, what: 'deck' } }, fails: Raw = {};
  const at = (name: From): Raw => name === 'none' ? null : { postMessage(this: Raw, o: Raw, ...to: Raw[]) { if (name === 'gone') { say('the window is gone'); throw new Error('gone'); } const c = structuredClone(o); say(`to ${name}${this === win[name] ? '' : ', of another'}: ${show(c)} at ${to.map(show).join(' and ')}`); } };
  const win: Raw = { page: at('page'), second: at('second'), gone: at('gone'), none: null }, asked = (name: string, ...a: Raw[]): Raw => { say(`asks ${name}(${a.map(show).join()})`); return fails[name] ? Promise.reject(new Error(`${name} failed`)) : gives[name]; };
  const G: Raw = { addEventListener: (...a: Raw[]) => { say(`hears "${a[0]}"${a.length > 2 ? ' with more' : ''}`); heard = a[1]; }, postMessage: (...a: Raw[]) => { say(`to itself: ${a.map(show).join(' at ')}`); } }; G.parent = s.framed === false ? G : win.page;
  const K = { read: () => asked('read'), sources: () => asked('sources'), source: (...a: Raw[]) => asked('source', ...a) };
  // a promise of the page; one that fails and is heard by nobody is written down
  const watched = (v: Raw): Raw => { const p = Promise.resolve(v); return { then: (...f: Raw[]) => { const q = p.then(...f); q.catch((e: Raw) => { say(`lost: ${e && e.message}`); }); return q; } }; };
  const box: Raw = {
    PORTAL: { cutAssistCleanerDescription: { hostMessages: rules } }, G, HOSTS: s.hosts || ['https://host.example', 'https://second.example'], one,
    can: () => { say('asks can'); return mounted; }, get K() { return K; }, open: () => { say('opens the panel'); panel = true; }, probe: () => { say('asks who answers'); },
    offer: (...a: Raw[]) => watched(asked('draw', ...a)), Promise: { resolve: watched }, get isOpen() { say('asks isOpen'); return panel; },
    get host() { return host; }, set host(v: Raw) { say(`host is ${show(v)}`); host = v; }, set probed(v: Raw) { say(`probed is ${show(v)}`); probed = v; }, get probed() { return probed; }, set who(v: Raw) { say(`who is ${show(v)}`); who = v; }, get who() { return who; },
  };
  const P: Raw = new Function('box', `with (box) { return (function () {\n"use strict";\n${text}\nreturn { waits: waits, hello0: hello0 }; })(); }`)(box);
  const settle = async (): Promise<void> => { for (turn = 1; turn < 9; turn++) await null; turn = 0; };
  for (const a of s.acts) {
    say(`- ${a[0] === 'hear' ? `hear ${show(a[1])} from ${a[3] || 'page'}` : show(a)}`);
    try {
      if (a[0] === 'hear') { const from = win[a[3] || 'page'], data = a[2]; heard({ get origin() { say('asks origin'); return a[1]; }, get data() { say('asks data'); return data; }, get source() { say('asks source'); return from; } }); }
      else if (a[0] === 'mount') mounted = a[1]; else if (a[0] === 'panel') panel = a[1]; else if (a[0] === 'ready') P.hello0(); else if (a[0] === 'framed') G.parent = a[1] ? win.page : G;
      else if (a[0] === 'waits for') { const id = a[1]; P.waits[id] = (...m: Raw[]) => { say(`${id} is answered: ${m.map(show).join(' and ')}`); delete P.waits[id]; }; }
      else if (a[0] === 'ask it') { if (host) { const o = structuredClone(a[1]), g = host.post(o); say(`posted, gives ${g}, it is ${show(o)} now`); } } else if (a[0] === 'gives') { gives[a[1]] = a[2]; fails[a[1]] = false; } else if (a[0] === 'fails') fails[a[1]] = true;
    } catch (e) { say(`stops: ${(e as Error).message}`); }
    await settle(); await new Promise((ok) => setImmediate(ok));
  }
  say(`at the end: waits for ${Object.keys(P.waits).join()}; its own ${Object.getPrototypeOf(P.waits) === Object.prototype}`);
  return log;
}

export function dice(seed: number) {
  let s = seed >>> 0; const roll = (): number => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  return { roll, one: <T>(list: readonly T[]): T => list[Math.floor(roll() * list.length)]!, often: (p: number): boolean => roll() < p };
}
const ODD: readonly Raw[] = [undefined, null, 0, -0, 1, 5, 2.5, 2.4, 49.5, 199.5, 200, 201, -1, NaN, Infinity, -Infinity, 1e300, true, false, '', ' ', '7', ' 12 ', '0x10', '1e2', 'many', '200', 'x'.repeat(39), 'x'.repeat(40), 'x'.repeat(41), 'x'.repeat(39) + ' y', 'a\nb\tc', 'a\u0000b\u007f', '\u00a0', 'constructor', '__proto__', 'toString', 'valueOf', '__defineGetter__', 'hasOwnProperty',
  10n, [], [3], [3, 4], ['a'], {}, { a: 1 }, { valueOf: 1, toString: 2 }, new Date(5), [[[9]]], '🙂'.repeat(25), '<b>x</b>', 'Madav.ai'];
const OPS: readonly Raw[] = ['hello', 'hello', 'hello', 'read', 'sources', 'source', 'source', 'source', 'draw', 'open', 'answer', 'answer', 'answer'];
// Made-up stories: most of what comes is of a listed page and meant for the app, and everything in it may be odd
export function made(seed: number): Story {
  const d = dice(seed), odd = (): Raw => structuredClone(d.one(ODD)), ids = ['a1', 'b2', 'x'.repeat(40)];
  const origins: Raw[] = ['https://host.example', 'https://host.example', 'https://host.example', 'https://host.example', 'https://second.example', 'https://second.example', 'https://HOST.example', 'https://host.example/', 'http://host.example', 'https://host.example:8443', 'https://host.example.test', 'null', '', '*', undefined, null];
  const message = (): Raw => {
    if (d.often(0.06)) return odd(); const m: Raw = {}; if (!d.often(0.05)) m.type = d.often(0.06) ? d.one<Raw>(['Portal.Assist', 'portal.assist ', ['portal.assist'], 1, null, 'portal.draw']) : 'portal.assist'; if (!d.often(0.04)) m.op = d.often(0.1) ? d.one<Raw>([odd(), 'Hello', 'ready', 'ask', 'constructor', 'read ']) : d.one(OPS);
    if (d.often(0.7)) m.id = d.often(0.5) ? d.one(ids) : odd(); if (d.often(0.5)) m.name = odd(); if (d.often(0.5)) m.answers = odd(); if (d.often(0.5)) m.source = d.often(0.3) ? 'x'.repeat(11 + Math.floor(d.roll() * 3)) : odd(); if (d.often(0.6)) m.rows = odd(); if (d.often(0.3)) m.description = odd(); if (d.often(0.2)) m.text = odd(); if (d.often(0.05)) m.ok = odd();
    return d.often(0.03) ? Object.assign(['a list'], m) : m;
  };
  const back: Raw[] = [undefined, null, 0, '', { kind: 'home' }, { made: true }, { made: false, why: 'x' }, { made: 0 }, { type: 'x', id: 'y' }, { f: () => 1 }, [1], 'a text', Promise.resolve({ late: 1 })], kinds = ['read', 'sources', 'source', 'draw'] as const;
  const act = (): Act => { const r = d.roll(); if (r < 0.72) return ['hear', d.one(origins), message(), d.often(0.12) ? d.one<From>(['second', 'gone', 'none']) : 'page']; if (r < 0.77) return ['mount', !d.often(0.5)]; if (r < 0.81) return ['panel', d.often(0.6)]; if (r < 0.84) return ['ready']; if (r < 0.85) return ['framed', d.often(0.5)];
    if (r < 0.91) return ['waits for', d.one(ids)]; if (r < 0.95) return ['ask it', d.one<Raw>([{ op: 'ask', id: 'a1', text: 'x', history: [] }, { op: 'ask' }, { type: 'other', id: '' }])]; if (r < 0.985) return ['gives', d.one(kinds), d.one(back)]; return ['fails', d.one(kinds)]; };
  return { hosts: d.often(0.1) ? d.one<Raw[]>([[], ['null'], ['*'], ['https://HOST.example'], ['https://second.example']]) : undefined, framed: !d.often(0.08), acts: Array.from({ length: 2 + Math.floor(d.roll() * 12) }, act) };
}
