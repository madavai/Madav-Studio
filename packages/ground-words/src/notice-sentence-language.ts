// A spike, a drop, a record or a broken trend of a chart, said in one sentence by its frame, in the reader's language where the frames are handed in.
export const NOTICE_FRAMES: Readonly<Record<string, string>> = {
  ntSpike: "{t}: {m} jumped to {v}, {p} above the average of {b}.",
  ntDip: "{t}: {m} dropped to {v}, {p} below the average of {b}.",
  ntHigh: "{t}: {m} is a record, {v}, the highest of {c}.",
  ntLow: "{t}: {m} is a record low, {v}, the lowest of {c}.",
  ntBreakUp: "{t}: a rise of {c} broke in {m}, down to {v}.",
  ntBreakDown: "{t}: a fall of {c} broke in {m}, up to {v}.",
  // how many periods, before the last ({b}) and in all ({c}), by the period they run by
  ntBd: "the {n} days before", ntBw: "the {n} weeks before", ntBm: "the {n} months before", ntBq: "the {n} quarters before", ntBy: "the {n} years before",
  ntCd: "{n} days", ntCw: "{n} weeks", ntCm: "{n} months", ntCq: "{n} quarters", ntCy: "{n} years", ntQ: "Q", ntW: "W"      // (and how a quarter's and a week's short name begins: "Q4 26", "W51 26")
};
const FRAME_OF: Readonly<Record<string, string>> = { spike: 'ntSpike', dip: 'ntDip', high: 'ntHigh', low: 'ntLow', breakUp: 'ntBreakUp', breakDown: 'ntBreakDown' };

// `m` the period's name, `v` its figure as the page writes it, `p` a share, `n` how many periods, `g` what they run by (none: months).
export interface Notice { kind?: string; k?: string; m?: unknown; key?: string; v?: unknown; p?: number | null; n?: unknown; g?: unknown }
export interface NoticeWays { lang?: string; frames?: Readonly<Record<string, unknown>> | null; month?: (key: string) => unknown; t?: (words: unknown) => unknown }

const isObj = (v: unknown): boolean => !!v && typeof v === 'object' && !Array.isArray(v);
const txt = (v: unknown, n: number): string => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
// (A kind such as "constructor" has no frame, and says nothing.)
const fill = (fr: string | undefined, map: Readonly<Record<string, unknown>>): string => String(fr || '').replace(/\{(\w+)\}/g, (_, k: string) => (map[k] != null ? String(map[k]) : ''));
function pct(x: number, lang?: string | null): string { const n = Math.round(Math.abs(x) * 100); return lang === 'fr' ? n + '\u00a0%' : n + '%'; }

export function noticeSay(x?: Notice | null, t?: unknown, o?: NoticeWays | null): string {
  if (!x || !isObj(x)) return '';
  const key = FRAME_OF[(x.kind || x.k) as string];
  if (!key) return '';
  const frame = (k: string): string => (o && o.frames && isObj(o.frames) && typeof o.frames[k] === 'string' && o.frames[k] ? o.frames[k] as string : NOTICE_FRAMES[k]!);
  const fr = frame(key), g = /^[dwqy]$/.test(x.g as string) ? x.g : 'm';
  let mn = x.m;
  if (x.key && o && typeof o.month === 'function') { try { mn = o.month(x.key) || mn; } catch (e) { /* the name it has */ } }
  if (o && typeof o.t === 'function') mn = o.t(mn);      // the month as the reader's language writes it
  if (x.g === 'q' || x.g === 'w') mn = String(mn).replace(x.g === 'q' ? /^Q(?=[1-4]( |$))/ : /^W(?=\d)/, frame(x.g === 'q' ? 'ntQ' : 'ntW'));
  return fill(fr, { t: txt(t, 80), m: txt(mn, 40), v: x.v, p: x.p != null ? pct(x.p, o && o.lang) : '', n: x.n, b: fill(frame('ntB' + g), { n: x.n }), c: fill(frame('ntC' + g), { n: x.n }) });
}
