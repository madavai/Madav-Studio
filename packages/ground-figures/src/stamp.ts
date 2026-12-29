// When figures were last brought in: "23 December, 22:40". The time is the kept record's own; a source that says none is not named, and nothing is made
// up. No clock of its own: today is handed in.
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const two = (n: number): string => (n < 10 ? '0' : '') + n;

export interface Brought { at?: string | number | Date | null; name?: unknown }      // the record's time, and the source's name
export interface Stamp { t: string; name: string }

// Each source once, the newest first; the year is said where it is not this one.
function rows(list: unknown, now: Date): Stamp[] {
  const had: Record<string, number> = {};
  return (Array.isArray(list) ? list as (Brought | null | undefined)[] : [])
    .map((x) => ({ d: new Date(x && x.at ? x.at : NaN), name: String(x && x.name || '') }))
    .filter((x) => { const k = x.name + '|' + +x.d; if (isNaN(+x.d) || +x.d <= 0 || had[k]) return false; had[k] = 1; return true; })
    .sort((a, b) => +b.d - +a.d)
    .map((x) => { const d = x.d; return { t: d.getDate() + ' ' + MON[d.getMonth()] + (d.getFullYear() === now.getFullYear() ? '' : ' ' + d.getFullYear()) + ', ' + two(d.getHours()) + ':' + two(d.getMinutes()), name: x.name }; });
}

export const stamp = { rows };
