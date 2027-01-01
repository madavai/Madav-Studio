// What this part is handed, without a page: two small stores that can be full or refused, and the questions the old lines hand in, each in a plain form of its own.
// Every asking of a store is written down in its order, so a test sees what was read and written and not only what came out.
import { basketKept, ideasLookedAt, oldBoardMoved, ownIcons, savedCopy, slidesKept, smallChoices, tabsJoined, talkKept, type Basket, type IdeaRules, type Looked, type Piece, type SavedCopyAsk, type SlidesDoc, type SlidesHeld, type SmallStore } from '../src/index.ts';

export type Mode = '' | 'full' | 'refused' | 'visit full' | 'visit refused' | 'deaf';
export class Page {
  log: string[] = []; mode: Mode = ''; stores = { small: new Map<string, string>(), visit: new Map<string, string>() };
  private store(which: 'small' | 'visit'): SmallStore {
    const at = which === 'small' ? '' : 'visit ', m = this.stores[which];
    if (this.mode === `${at}refused`) { this.log.push(`${which} refused`); throw new Error('The browser refuses it.'); }
    return {
      getItem: (k) => { this.log.push(`${which} get ${k}`); return m.get(k) ?? null; },
      setItem: (k, t) => { this.log.push(`${which} set ${k} ${t}`); if (this.mode === `${at}full`) throw new Error('No room.'); m.set(k, t); },
      removeItem: (k) => { this.log.push(`${which} remove ${k}`); m.delete(k); },
    };
  }
  small = (): SmallStore => this.store('small');
  visit = (): SmallStore => this.store('visit');
  told = (what: string) => (): void => { this.log.push(what); if (this.mode === 'deaf') throw new Error('Nobody hears it.'); };
}

// A piece, a basket and the ideas as plain as they can be: the real rules stand in other files and are not asked here.
const one = (p: unknown): Piece | null => { const q = p as Piece | null; return q && typeof q === 'object' && q.from ? { from: String(q.from), name: q.name } : null; };
const sig = (p: Piece): string => `of ${p.from}`;
const clean = (raw: unknown): Basket => { const b = raw as { list?: unknown; keep?: unknown } | null, l = b && Array.isArray(b.list) ? b.list : []; return { list: l.map(one).filter((x) => !!x).slice(0, 4), keep: b && b.keep ? 1 : 0 }; };
export const basketAsk = { clean, one, sig };
export const ideaRules: IdeaRules = {
  cleanKept: (raw) => (raw && typeof raw === 'object' && !Array.isArray(raw) ? { ...raw } : {}),
  meet: (kept, place, ids, why) => { const out: Looked = { ...kept }, was = out[place] ?? {}; out[place] = Object.fromEntries(ids.map((id) => [id, why ? 'new' : was[id] ?? 'seen'])); return out; },
  stateOf: (kept, place, id) => kept[place]?.[id] ?? '',
  mark: (kept, place, id, state) => ({ ...kept, [place]: { ...kept[place], [id]: state } }),
  shown: (kept, place, ids, o) => [kept[place] ?? null, ids, o ?? null],
};
// A day in the time of Greenwich, and a written time only where it names its own zone: what these tests say is the same wherever they run.
export const copyAsk: SavedCopyAsk = {
  text: (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n),
  given: (when) => (when instanceof Date ? when.getTime() : when),
  read: (written) => (/^\d{4}-\d\d-\d\d(T[\d:.]+Z)?$/.test(String(written)) ? Date.parse(String(written)) : NaN),
  day: (t) => { const d = new Date(t); return { year: d.getUTCFullYear(), month: d.getUTCMonth(), date: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() }; },
};
// A presentation as plain as it can be: the canvas's own cleaner stands in another file.
export const cleanSlides = (d: unknown): SlidesDoc | null => { const o = d as SlidesDoc | null; return o && typeof o === 'object' && o.v === 1 && o.slides && typeof o.slides === 'object' ? { v: 1, slides: { ...o.slides } } : null; };
const slides = (): Record<string, unknown> => {
  const set = slidesKept({ clean: cleanSlides });
  return { ...set, from: (held: SlidesHeld, journal: string | null) => { const known = { stored: {}, pics: {}, sure: {} }; return [set.from(held, journal, known), known]; } };      // what it writes into the records it is handed is told too
};

// Each piece as a page makes it, its functions by name.
export const pieces: Record<string, (p: Page) => Record<string, unknown>> = {
  talk: (p) => talkKept({ small: p.small }),
  basket: (p) => basketKept({ small: p.small, ...basketAsk, told: p.told('told') }),
  choices: (p) => smallChoices({ small: p.small }),
  icons: (p) => ownIcons({ small: p.small, longest: 12, again: p.told('again') }),
  ideas: (p) => ideasLookedAt({ small: p.small, visit: p.visit, rules: ideaRules }),
  copy: () => savedCopy(copyAsk),
  slides,
  tabs: (p) => tabsJoined({ said: p.told('said') }),
  board: () => ({ moveMine: oldBoardMoved({ copy: (v) => (v == null ? v : JSON.parse(JSON.stringify(v))) }) }),
};
