// Which member stands apart, where the middle of a scatter falls, and the days between dates.

export interface Reading { x: number; y: number }
export interface Scatter { list: Reading[] }

// Each reading on its own scale: less its mean, over its spread.
function zs(a: number[]): number[] {
  const m = a.reduce((s, x) => s + x, 0) / Math.max(1, a.length), sd = Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / Math.max(1, a.length));
  return a.map((x) => (sd ? (x - m) / sd : 0));
}

// The spotlight's outlier: the place of the member farthest from the middle, the first on a tie; -1 where there are fewer than three, or none is apart.
export function apart(P: Scatter | null | undefined): number {
  if (!P || P.list.length < 3) return -1;
  const zx = zs(P.list.map((p) => p.x)), zy = zs(P.list.map((p) => p.y));
  let best = -1, d0 = -1;
  P.list.forEach((_, i) => { const d = zx[i]! * zx[i]! + zy[i]! * zy[i]!; if (d > d0 + 1e-9) { d0 = d; best = i; } });
  return d0 > 0 ? best : -1;
}

function median(a: number[]): number {
  const b = a.slice().sort((x, y) => x - y), n = b.length;
  return n ? (n % 2 ? b[(n - 1) / 2]! : (b[n / 2 - 1]! + b[n / 2]!) / 2) : 0;
}

// Where the lines of the four corners fall: at the middle member of each reading, so half stand each side.
export function quads(P: Scatter): Reading { return { x: median(P.list.map((p) => p.x)), y: median(P.list.map((p) => p.y)) }; }

// The days from 1 March of year 0 to a date of the calendar, by arithmetic alone. A month past the twelfth is one of the next year.
export function civil(y: number, m: number, d: number): number {
  y += Math.floor((m - 1) / 12);
  m = ((m - 1) % 12 + 12) % 12 + 1;
  if (m <= 2) y--;
  const era = Math.floor(y / 400), yoe = y - era * 400, mp = (m + 9) % 12, doy = Math.floor((153 * mp + 2) / 5) + d - 1;
  return era * 146097 + yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
}
