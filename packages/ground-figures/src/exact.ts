// A figure, a share or an amount, written the way it is shown everywhere: a comma for the thousands, a point for the decimals.
// (The adding, "exact" by its name, belongs to counting: it has not moved, and hangs itself beside these until it does.)

// Each whole unit is a ten-thousandth: a figure is kept to at most four places.
const S = 10000, MAX = 9007199254740991;
// x as whole ten-thousandths, or null where it is no decimal of at most four places. The adding has the same rule in its own file.
function units(x: number): number | null {
  if (typeof x !== 'number' || !isFinite(x)) return null;
  const n = Math.round(x * S);
  return n / S === x && Math.abs(n) <= MAX ? n : null;
}

// v in whole units: an exact half goes away from zero, and there is no -0.
function whole(v: number): number {
  const n = Math.round(Math.abs(v));
  return v < 0 && n ? -n : n;
}

// v as a figure nobody told how it is written: as many of its decimals as four figures hold and no noughts after them, so never wider than "1,235": two
// below a hundred (1.6, 12.35, 2), one below a thousand (100.4), none from there ("1,235", "1,970,651"), a half away from zero. A figure whose size is
// below one keeps its decimals, to four places (0.6, 0.75, -0.4, never 1 or 0), and one smaller still is written to its first digit, never as 0.
function plain(v: number): string {
  let a = Math.abs(v), t: number | string;
  if (a >= 1 && a < 1000) {
    t = a < 100 ? 100 : 10;
    const n = units(a);
    a = Math.round(n === null ? a * t : n * t / S) / t;
    if (a % 1) return (v < 0 ? '-' : '') + a;
  }
  if (!(a > 0 && a < 1)) return (v < 0 ? '-' : '') + String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  t = a.toFixed(4);
  if (!+t) t = a.toFixed(Math.min(20, Math.ceil(-Math.log(a) / Math.LN10)));      // smaller than the fourth place: to its first digit
  t = t.replace(/\.?0+$/, '') || '0';
  return (v < 0 && t !== '0' ? '-' : '') + t;
}

// A share in per cent, with its own sign (a part below zero: -12%, so the shares add to 100%), a tiny one to its first digit.
function pct(v: number): string {
  const a = Math.abs(v);
  let t = a >= 10 || !a ? String(Math.round(a)) : a.toFixed(1);
  if (a && !+t) t = plain(+a.toPrecision(1));
  return (v < 0 && +t ? '-' : '') + t + '%';
}

// v as a cell of a workbook holds it: two decimals, a figure below one as `plain` writes it (0.004, never 0), no figure an empty cell.
function cell(v: number | null | undefined): number | '' {
  return v == null ? '' : Math.abs(v) < 1 ? +plain(v) : Math.round(v * 100) / 100;
}

function parts(a: number, dec: number): string {
  const t = a.toFixed(dec).split('.');
  t[0] = t[0]!.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return t.join('.');
}

// How a tile was told to write its figures.
export interface Shape {
  nf?: '' | 'num' | 'k' | 'mil' | 'cur' | 'acc';      // "" as the measure is
  dec?: number | string | null;      // its decimals, "" the form's own
  cur?: string;                      // the currency's sign
  money?: unknown;                   // the measure is money
  tail?: string;                     // what stands after it
}
function shape(v: number | null | undefined, o: Shape): string {
  if (v == null || isNaN(v)) return '\u2013';
  const nf = o.nf || '', dec = o.dec === '' || o.dec == null ? null : +o.dec, a = Math.abs(v);
  if (nf === 'acc' && !a) return '\u2013';
  const cur = nf === 'cur' || nf === 'acc' || (nf !== 'num' && o.money) ? o.cur || '' : '', tail = nf === 'cur' || nf === 'acc' ? '' : o.tail || '';
  const t = nf === 'k' ? parts(a / 1e3, dec == null ? 1 : dec) + 'K' : nf === 'mil' ? parts(a / 1e6, dec == null ? 2 : dec) + 'M' : dec == null ? plain(a) : parts(a, dec);
  return nf === 'acc' ? (v < 0 ? '(' + cur + t + ')' : cur + t) : (v < 0 ? '-' : '') + cur + t + tail;
}

// A measure's or a grouping's name as it stands after its figure or inside a sentence: "Hours" is "hours"; a name with capitals of its own keeps them
// ("Sales (EUR)", "CoE").
function word(given: unknown): string {
  const name = String(given == null ? '' : given);
  return /^[A-Z][^A-Z]*$/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}

export const exact = { shape, plain, cell, pct, word, whole };
