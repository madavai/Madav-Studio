// What the tests hand the part in place of the app: the company as it shows, a cleaner of a theme's section, the register's words. The old lines were handed the same.
import { descriptions, switchboard } from '../src/index.ts';
import type { Raw, Row, Section } from '../src/index.ts';

// Says what it was handed: a section, under which id, and what of its row was clean by then.
export function cleanSect(s: Raw, id: string, row: Row | null): Section | null {
  return s && typeof s === 'object' && s.at >= 1 ? { id, at: s.at, of: row ? `${row.id} ${row.caps.length} ${row.slides} ${row.offAt ?? ''}` : 'the theme' } : null;
}
export const WORDS = {
  REGISTER_FRAMES: { en: { mo: 'A frame of its own', sep: ', ' } }, REGISTER_DATA: { figure: { en: 'a figure', fr: 'un chiffre', es: 'una cifra', w: 1 } }, REGISTER_PHRASE: { en: { by: ['by'] } },
};

// One question: a table or a register taken in first (or none), the company as it shows, the function and what it is handed.
export interface Question { take?: Raw; co?: Raw; f: string; a?: Raw[] }

// The lists and names a made one holds, beside its functions: asked as the question "lists". The galleries' own table (GALLERY) was never of this part.
const lists = (made: Record<string, Raw>): Raw => Object.fromEntries(Object.entries(made).filter(([, v]) => typeof v !== 'function').sort(([a], [b]) => (a < b ? -1 : 1)));

// Makes the part anew for each question, asks it, and gives the answer with what the part holds afterwards.
export function answer(home: 'core' | 'register', q: Question): { r: Raw; held: Raw } {
  const core = switchboard({ company: () => q.co, cleanSect });
  const register = descriptions({ words: () => WORDS, core: () => core });
  const asked = (home === 'core' ? core : register) as Record<string, Raw>;
  let r: Raw;
  try {
    if (q.take !== undefined) asked['take'](q.take);
    r = q.f === 'lists' ? lists(asked) : asked[q.f](...(q.a ?? []));
  } catch { r = { stopped: true }; }
  return { r, held: q.f === 'take' ? [core.tab, register.reg] : null };
}

// Values a file of values cannot hold are written as { "$": "NaN" }.
export const write = (v: Raw): string => JSON.stringify(v, (_, x) => (x === undefined ? { $: 'undefined' }
  : typeof x === 'number' && (!Number.isFinite(x) || Object.is(x, -0)) ? { $: Object.is(x, -0) ? '-0' : String(x) } : x)) ?? '{"$":"undefined"}';
export const read = (text: string): Raw => {
  const back = (v: Raw): Raw => {
    if (!v || typeof v !== 'object') return v;
    if (Object.keys(v).length === 1 && typeof v.$ === 'string') return v.$ === 'undefined' ? undefined : v.$ === '-0' ? -0 : Number(v.$);
    if (Array.isArray(v)) return v.map(back);
    for (const k of Object.keys(v)) Object.defineProperty(v, k, { value: back(v[k]), enumerable: true, writable: true, configurable: true });
    return v;
  };
  return back(JSON.parse(text));
};
