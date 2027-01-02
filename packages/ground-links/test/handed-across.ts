// What the rules of saved views and of formulas across sources are handed in the tests: plain values, and small stand-ins for the rules of a source they ask by name.
import { acrossSources, savedViews, type SourceRules } from '../src/index.ts';

type Any = any;
// How a source names its headings (two of one name are told apart), the key of a column of the reader's own, and an order of columns cleaned.
export const rules: SourceRules = {
  labelled: (head) => { const n: Record<string, number> = {}; return head.map((h) => { const t = String(h) || 'Column', k = t.toLowerCase(); n[`~${k}`] = (n[`~${k}`] || 0) + 1; return n[`~${k}`]! > 1 ? `${t} ${n[`~${k}`]}` : t; }); },
  ownKey: (c) => (c.kind === 'calc' ? 'f' : 'g') + c.id,
  look: { clean: (look: Any, keys) => { const o = look && Array.isArray(look.order) ? look.order.filter((k: string) => keys.includes(k)) : []; return o.length ? { order: o.concat(keys.filter((k) => !o.includes(k))) } : {}; } },
};
export const A = acrossSources(), V = savedViews();
// Each rule as a kept question asks it: plain values in, plain values out.
export const ask: Record<string, (...a: Any[]) => Any> = {
  mark: (d) => A.mark(d),
  letters: (d, heads) => A.letters(d, heads, rules, (i) => `k${i}`),
  moved: (source, now, w) => A.moved(source, now, w),
  over: (B, rows) => A.over(B, rows),
  listed: (pages, records) => A.listed(pages, records, (id, title, d) => ({ id, name: String(title), cols: (d && d.cols) || [] }), () => pages.map((p: Any) => p.id)),
  anew: (fm, base, was, pasts) => A.anew(fm, base, was, pasts, (t, w, out) => (/~q/.test(t) ? t : t.replace(`'#${base}`, `'#${base}~${w}${out ? out.length : ''}n`))),
  followed: (id, f, pages) => A.followed(id, f, pages),
  readers: (by, id, pages) => A.readers(by, id, pages),
  within: (words, base) => A.within(words, base),
  counted: (kept) => V.counted(kept), waiting: (view, address) => V.waiting(view, address),
  listedViews: (pages) => { const out: Any[] = []; try { V.listed(out, pages); } catch { return { stopped: out }; } return out; },      // what stood before one that cannot be read stands
  named: (address) => V.named(address), filters: (view, key) => V.filters(view, key), opens: (view, eng) => V.opens(view, eng),
};
export function said(rule: string, handed: Any[]): string { try { return JSON.stringify(ask[rule]!(...handed), (_k, v) => (v === undefined ? { '~': 'nothing' } : v)) ?? '~nothing'; } catch { return 'stops'; } }
