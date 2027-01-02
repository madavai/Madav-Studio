// One made-up story of a page's name asked of `pageAnswersNamed`, or of whatever makes the same two functions: what it gives, what it asks and in which order. The ledger is the real one of "Counting", made anew for each story.
import { ledgerBook } from '@madav-studio/ground-counting';
import type { PageAnswersAsk, PageHeads } from '../src/index.ts';

export type Raw = any;
export interface Act { do: 'lines' | 'ahead'; id: Raw; d?: Raw }      // `d`: "der" or "base", the head as worked out or as it lies; else the value itself
export interface Story { pages: Record<string, Raw>; der: Raw; marks: Raw[]; part: Raw; ledger: 'yes' | 'none' | 'noPrint' | 'noOnce' | 'stops'; kept: 'yes' | 'none' | 'noLines' | 'stops'; has: 'yes' | 'none' | 'noData' | 'stops'; derive: 'same' | 'der' | 'nothing' | 'stops'; acts: Act[] }
export type Make = (ask: PageAnswersAsk) => { linesOf(id: Raw, base: Raw, d: Raw, P?: PageHeads | null): unknown; ahead(id: Raw, P?: PageHeads | null): unknown };

// A value JSON cannot hold stands as a text that begins with "@"; no story has another text that does.
const ODD: [string, unknown][] = [['@undefined', undefined], ['@NaN', NaN], ['@Infinity', Infinity], ['@minus nought', -0]];
export const packed = (v: unknown): Raw => { const odd = ODD.find((o) => Object.is(o[1], v)); return odd ? odd[0] : Array.isArray(v) ? v.map(packed) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, packed(x)])) : v; };
export const unpacked = (v: Raw): Raw => { const odd = ODD.find((o) => o[0] === v); return odd ? odd[1] : Array.isArray(v) ? v.map(unpacked) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unpacked(x)])) : v; };

export function told(kept: Raw, make: Make, frozen = false): unknown[] {
  const s = unpacked(kept) as Story, came: unknown[] = [], note = (...a: unknown[]): void => { came.push(packed(a)); }, L = ledgerBook(); let n = 0;
  const still = (v: Raw): Raw => { if (v && typeof v === 'object' && !Object.isFrozen(v)) { Object.freeze(v); Object.values(v).forEach(still); } return v; }; if (frozen) still(s);
  const who = (b: Raw): unknown => Object.keys(s.pages).find((k) => s.pages[k] === b) ?? b;
  const print = (v: unknown): string => { if (s.ledger === 'stops') throw new Error('the ledger stops'); const p = L.print(v); note('print', v, p); return p; };
  const once = (list: unknown[], key: string, work: () => string): string => { note('once', list, key); return L.once(list, key, work) as string; };
  const ask: PageAnswersAsk = {
    mark: (rows) => { const m = s.marks.length ? s.marks[n++ % s.marks.length] : ''; note('mark', rows, m); return m; },
    ledger: () => { note('ledger'); return s.ledger === 'none' ? undefined : s.ledger === 'noPrint' ? { once } : s.ledger === 'noOnce' ? { print } : { print, once }; },
    part: () => { note('part'); return s.part; },
    derive: (b) => { note('derive', who(b)); if (s.derive === 'stops') throw new TypeError('a column that is gone'); return s.derive === 'same' ? b : s.derive === 'nothing' ? null : s.der; },
    kept: () => { note('kept'); return s.kept === 'none' ? undefined : s.kept === 'noLines' ? {} : { lines: (id, made) => { note('ahead', id, made); if (s.kept === 'stops') throw new Error('the kept answers stop'); } }; },
  };
  const P: PageHeads | null = s.has === 'none' ? null : s.has === 'noData' ? {} : { data: (id) => { note('page', id); if (s.has === 'stops') throw new Error('the pages stop'); return Object.hasOwn(s.pages, String(id)) ? s.pages[String(id)] : null; } };
  const made = make(ask); if (came.length) came.push('asked as it was made');
  for (const a of s.acts) {
    const base = Object.hasOwn(s.pages, String(a.id)) ? s.pages[String(a.id)] : null;
    try { note('->', a.do === 'ahead' ? made.ahead(a.id, P) : made.linesOf(a.id, base, a.d === 'der' ? s.der : a.d === 'base' ? base : a.d, P)); } catch (e) { note('stops', e instanceof TypeError ? 'TypeError' : String(e)); }
  }
  return came;
}
