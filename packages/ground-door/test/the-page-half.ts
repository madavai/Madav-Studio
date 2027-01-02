// The lines of the page that write the trail (old-studio/templates/shell/shared.js, from "what was changed here" to the shared store), in a box with no page: everything they ask is handed in and written down in its order. So the lines as
// they stood before this part was cut out (old/shared-trail-changes.js) and as they stand now tell their story letter by letter: what is asked and when, what is kept, and which lines are one and the same object.
import fs from 'node:fs';
import { trailLines } from '../src/index.ts';
import { dice, OLD_TRAIL } from './old-lines.ts';

type Raw = any;
export const OLD = OLD_TRAIL;
export const NOW = (function () {
  const text = fs.readFileSync(new URL('../../../old-studio/templates/shell/shared.js', import.meta.url), 'utf8'), from = text.indexOf('  // ---- what was changed here ('), to = text.indexOf('  // ---- the shared store (');
  if (from < 0 || to < from) throw new Error('the lines that write the trail are not in shell/shared.js any more');
  return text.slice(from, to);
})();

// One story: what the page is and keeps, and what is done on it
export type Act = ['write', Raw?, Raw?] | ['wait', number] | ['at', string] | ['clear', number] | ['clear other'] | ['tab', Raw] | ['tab reads'] | ['store on', boolean] | ['store has', Raw[]] | ['unsent', boolean] | ['who', Raw] | ['room', Small];
export type Small = '' | 'no name' | 'no read' | 'full';
export interface Story { file?: boolean; hosted?: boolean; kept?: string | null; small?: Small; unsent?: boolean; acts: Act[] }

export function tell(text: string, s: Story, rules: unknown = trailLines): string[] {
  const log: string[] = [], say = (what: string): void => { log.push(what); }, J = JSON.stringify;
  let clock = Date.UTC(2027, 0, 2, 9, 0, 0), hash = '#deck-a', kept = s.kept === undefined ? null : s.kept, small: Small = s.small || '', on = false, name: Raw = '', unsent: Raw = s.unsent === false ? null : { a: {}, g: {}, t: [] }, way: Raw = null;
  const store = { getItem: (k: string) => { say(`read ${k}`); if (small === 'no read') throw new Error('refused'); return kept; }, setItem: (k: string, v: string) => { say(`keep ${k} ${v}`); if (small === 'full') throw new Error('full'); kept = v; } };
  const box = {
    PORTAL: { shell: {}, cutShellKeepingRules: { trailLines: rules } },
    get FILE() { say('FILE'); return !!s.file; }, get HOSTED() { say('HOSTED'); return !!s.hosted; }, location: { get hash() { say('hash'); return hash; } },
    Date: class { constructor() { say('clock'); } toISOString(): string { return new Date(clock).toISOString(); } },
    get localStorage() { say('small store'); if (small === 'no name') throw new Error('refused'); return store; },
    who: { get name() { say('who'); return name; } }, shared: { get on() { say('shared'); return on; } }, get shPend() { say('unsent'); return unsent; }, shSoon: () => { say('soon'); },
    tabWay: (key: string, o: Raw) => { say(`tabs: ${key} ${J(Object.keys(o))} ${o.whole}`); way = o; },
  };
  const P: Raw = new Function('box', `with (box) { return (function () {\n${text}\nreturn { wrote: wrote, trailDrop: trailDrop, trId: trId, trails: function () { return trails; }, set: function (v) { trails = v; } }; })(); }`)(box);
  const stands = (): void => { const t = P.trails(); say(`stands ${J(t)} unsent ${J(unsent && unsent.t)} the same ${unsent ? unsent.t.map((x: Raw) => t.indexOf(x)).join() : ''}`); };
  stands();
  for (const a of s.acts) {
    say(`- ${J(a)}`);
    try {
      if (a[0] === 'write') say(`gives ${P.wrote(...a.slice(1))}`); else if (a[0] === 'wait') clock += a[1]; else if (a[0] === 'at') hash = a[1]; else if (a[0] === 'who') name = a[1]; else if (a[0] === 'room') small = a[1]; else if (a[0] === 'store on') on = a[1];
      else if (a[0] === 'clear') { const t = P.trails()[a[1]]; if (t) P.trailDrop(t); } else if (a[0] === 'clear other') { const t = P.trails()[0]; if (t) P.trailDrop({ ...t }); }
      else if (a[0] === 'tab') { way.take(structuredClone(a[1])); } else if (a[0] === 'tab reads') say(`now ${J(way.now())} ${way.now() === P.trails()} clean ${J(way.clean(structuredClone(way.now())))}`);
      else if (a[0] === 'store has') P.set(structuredClone(a[1]).map(P.trId)); else if (a[0] === 'unsent') unsent = a[1] ? { a: {}, g: {}, t: [] } : null;
    } catch (e) { say(`stops: ${(e as Error).message}`); }
    stands();
  }
  return log;
}

// Made-up stories: most of them write, and the same words come again within a minute and after it
export function made(seed: number): Story {
  const d = dice(seed), at = (m: number, sec = 0): string => new Date(Date.UTC(2027, 0, 2, 8, 58 + m, sec)).toISOString();
  const words: Raw[] = ['Slide changed: Slide 2', 'Slide changed: Slide 2', 'The front page arranged', 'x'.repeat(159) + 'é', 'x'.repeat(161), 'x'.repeat(160) + 'end', '漢字 🙂', '', undefined, null, 0, 5, ['a list'], { toString: () => 'said' }], pages: Raw[] = [undefined, undefined, 'home', 'slide-1', '', null, 5];
  const line = (): Raw => d.often(0.12) ? d.one<Raw>([null, 5, 'x', [], {}, { what: 'no time' }, { at: at(0) }, { at: 5, what: 'x' }]) : { at: at(d.upto(4), d.upto(3)), what: d.one(words.slice(0, 7)), page: d.one(['home', 'slide-1', 'deck-a', '', undefined]), who: '', ...(d.often(0.5) ? { id: 'twas' } : {}) };
  const list = (): Raw[] => Array.from({ length: d.often(0.06) ? 196 + d.upto(12) : d.upto(6) }, line), twice = (l: Raw[]): Raw[] => (d.often(0.4) ? l.concat(structuredClone(l)) : l);
  const act = (): Act => { const r = d.roll();
    if (r < 0.5) return d.often(0.5) ? ['write', d.one(words)] : ['write', d.one(words), d.one(pages)]; if (r < 0.66) return ['wait', d.one([1000, 20000, 60000, 59999])]; if (r < 0.7) return ['at', d.one(['#home', '', '#slide-1', '#deck-a'])];
    if (r < 0.77) return ['clear', d.upto(4)]; if (r < 0.79) return ['clear other']; if (r < 0.85) return ['tab', d.often(0.15) ? d.one<Raw>([null, 'x', {}, 5]) : twice(list())]; if (r < 0.88) return ['tab reads']; if (r < 0.9) return ['store on', d.often(0.5)];
    if (r < 0.93) return ['store has', list().filter((t) => t && typeof t.what === 'string' && typeof t.at === 'string')]; if (r < 0.95) return ['unsent', d.often(0.6)]; if (r < 0.97) return ['who', d.one(['a@example.com', '', null])]; return ['room', d.one<Small>(['', '', 'full', 'no name', 'no read'])]; };
  const kept = d.one<() => string | null>([() => null, () => '', () => '{broken', () => 'null', () => '{"at":"x","what":"y"}', () => '5', () => JSON.stringify(twice(list())), () => JSON.stringify(twice(list())), () => JSON.stringify(twice(list()))])();
  return { file: d.often(0.06), hosted: d.often(0.12), kept, small: d.often(0.15) ? d.one<Small>(['full', 'no name', 'no read']) : '', unsent: !d.often(0.1), acts: Array.from({ length: 1 + d.upto(14) }, act) };
}
