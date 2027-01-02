// What the old script hands to the links, as stand-ins that answer by plain values: small rules with the same meaning as the real ones, so that a kept answer depends on nothing outside this part.
// `heard` writes down every question, in its order.
import type { LinksAsk } from '../src/index.ts';

type Loose = Record<string, any>;
export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const UNREAD = 'Your slides have not been read yet.';
const holds = (o: unknown, k: string): boolean => !!o && Object.prototype.hasOwnProperty.call(o, k);
const text = (v: unknown, n: number): string => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const ownKey = (c: Loose): string => (c.kind === 'calc' || c.kind === 'fm' ? 'f' : 'g') + c.id;
const fmKeys = (t: unknown): string[] => [...new Set([...String(t).matchAll(/\{([^{}<:^]+)[<:^]?\}/g)].map((m) => m[1]!))];

// the columns of one's own laid after the file's: a group of a column's values, a figure of two columns; one whose column is gone is not made
function derive(d: Loose): Loose {
  const l = (d.calc || []).filter((c: Loose) => c && c.id && c.name); if (!l.length) return d;
  const o: Loose = { ...d, cols: d.cols.slice(), labels: { ...d.labels }, sums: (d.sums || []).slice(), dims: { ...d.dims }, own: {} }; let rows = Array.isArray(d.rows) ? d.rows.map((r: unknown[]) => r.slice(0, d.cols.length)) : d.rows;
  for (const c of l) {
    const k = ownKey(c), from = c.kind === 'calc' ? [c.a, c.b].filter(Boolean) : c.kind === 'fm' ? fmKeys(c.fm) : [c.of]; if (from.some((x) => o.cols.indexOf(x) < 0)) continue;
    const at = from.map((x) => o.cols.indexOf(x)); o.cols.push(k); o.labels[k] = c.name; o.own[k] = c.id;
    if (c.kind === 'group') { o.dims[k] = ['Group A', 'Group B']; if (Array.isArray(rows)) rows = rows.map((r: number[]) => r.concat((r[at[0]!] || 0) % 2)); }
    else { o.sums.push(k); if (Array.isArray(rows)) rows = rows.map((r: number[]) => r.concat(at.reduce((n, x) => n + (+r[x]! || 0), 0))); }
  }
  o.rows = rows; return o;
}

export function handed(heard?: string[], off?: { formula?: boolean; farTitle?: boolean; powered?: boolean; names?: boolean }): LinksAsk {
  const note = (t: string): void => { if (heard) heard.push(t); }, no = off || {};
  return {
    MON, holds, text, ownKey, fmKeys,
    perKept: (d, k) => !!(d.forms && d.forms[k] && d.forms[k].k === 'pct'), filed: (d, k) => (d.forms && d.forms[k]) || null, saidAt: (d, k) => { const i = (d.said || []).indexOf(k); return i < 0 ? -1 : d.cols.length + i; },
    figWords: (v, nf) => String(v) + (nf && nf.k === 'pct' ? '%' : ''), dayWords: (v) => (typeof v === 'number' ? `day ${v}` : String(v)),
    derive: (d) => { note('derive'); return derive(d); }, rowsOf: (d) => { note('rowsOf'); return Array.isArray(d.rows) ? d.rows.length : (d.rows && d.rows.n) || 0; },
    labelled: (head) => { note('labelled'); const had: Loose = {}; return head.map((h) => { const t = text(h, 120); had[t] = (had[t] || 0) + 1; return had[t] > 1 ? `${t} ${had[t]}` : t; }); },
    rowsAt: (d) => { note('rowsAt'); return (d.sheet && d.sheet.at) || null; }, headAt: (d) => { note('headAt'); return (d.source && d.source.head) || 0; }, unread: () => { note('unread'); return UNREAD; },
    formula: () => { note('formula'); return no.formula ? null : { fars: (t) => [...String(t).matchAll(/'#([a-z0-9]+)(?:~[a-z0-9]+)?'(?:\[([^\]]+)\]|!)/g)].map((m) => [m[1], m[2] || '!']) }; },
    farTitle: () => { note('farTitle'); return no.farTitle ? undefined : (q) => `Titled ${(q.kpi && q.kpi.title) || ''}`; },
    powered: () => { note('powered'); return no.powered ? undefined : (t) => (typeof t === 'string' && /^\d+e\d+$/i.test(t) ? Number(t) : t); },
    names: () => { note('names'); return no.names ? null : { bare: (t) => String(t).replace(/[%,]/g, '') }; },
    under: (d, k) => { note('under'); return (d.covered && d.covered[k]) || null; },
  };
}
