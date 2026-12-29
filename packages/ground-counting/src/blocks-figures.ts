// The figures a living block is handed, and the small rules more than one of its countings asks. The block's own script has the same rules for its drawing,
// and it has not moved yet. Nothing here remembers anything.

export interface Row {
  n: string;                       // the member's name
  v: (number | null)[];            // its figure each month
  s: string[];                     // each as its page writes it
  w?: number;                      // its whole, where the page says it
  ws?: string;
}
export interface Written { v: number; s: string }
export interface Figures {
  m: string;                       // the measure's name
  months: string[];                // their keys, "2026-03"
  names: string[];                 // their short names
  rows: Row[];
  tot: { v: (number | null)[]; s: string[] };      // all members, each month
  all: Written;                    // the whole
}
// What a block was told: here only its target, none where it is not above zero.
export type Told = { tg?: number } | null | undefined;

const fin = (v: unknown): v is number => typeof v === 'number' && isFinite(v);

// To a thousandth.
export function r3(v: number): number { return Math.round(v * 1000) / 1000; }

// A round figure at or above v: 1, 1.2, 1.5, 2, 2.5 and so on, times a power of ten; 100 where v is not above zero.
export function nice(v: number): number {
  if (!(v > 0)) return 100;
  const p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), x = v / p, st = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (let i = 0; i < st.length; i++) if (st[i]! >= x - 1e-9) return r3(st[i]! * p);
  return 10 * p;
}

// A member's whole: what its page says, else its months added up.
export function whole(r: Row): number { return fin(r.w) ? r.w : r.v.reduce<number>((a, b) => a + (b as number), 0); }

// A month's key in its parts: [the key, the year, the month].
export function monthOf(key: string | undefined): RegExpExecArray | null { return /^(\d{4})-(\d{2})$/.exec(key as string); }
