// The company's names, words, colours and look: every shade that follows from its Brand colour, a colour as written, its emblem as the page shows it,
// a design theme's Basics, its words of trade with their plurals, and the blocks of Ops KPIs. Values in, values out: what the browser keeps and the
// page itself are not asked here (templates/brand.js does that).
import { fixed } from '@madav-studio/ground-figures';
import type { Lang } from './languages.ts';

export type Rgb = number[];      // red, green, blue
export interface Colours { brand: string; strong: string; ink: string; deep: string; title: string; titleOnDark: string }

const round = (x: number): number => Number(fixed(x, 0));

// ---- the company's colours (engine/company.py has the same rules) ----
const HEX = /^#[0-9A-Fa-f]{6}$/, COLOURS = ['brand', 'strong', 'ink', 'deep', 'title', 'titleOnDark'] as const;

export const rgbOf = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hexOf = (c: Rgb): string => '#' + c.map((v) => { const k = Math.max(0, Math.min(255, Math.trunc(round(v)))); return (k < 16 ? '0' : '') + k.toString(16).toUpperCase(); }).join('');
const mix = (c: Rgb, to: Rgb, share: number): Rgb => c.map((a, i) => a + (to[i]! - a) * share);
function luminance(c: Rgb): number {
  const lin = (v: number): number => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * lin(c[0]!) + 0.7152 * lin(c[1]!) + 0.0722 * lin(c[2]!);
}
export function contrast(a: Rgb, b: Rgb): number { const la = luminance(a), lb = luminance(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); }
// The colour deepened until white stands `least` to 1 on it.
export function darken(c: Rgb, least: number): Rgb {
  for (let step = 0; step <= 100; step++) { const d = mix(c, [0, 0, 0], step / 100); if (contrast(d, [255, 255, 255]) >= least) return d; }
  return [0, 0, 0];
}
// The six colours from those given. For a company that gives no Brand colour: `accent`, the theme's own, and `neutral` where the theme has none. Both are handed
// in: no colour stands here.
export function colours(given: unknown, accent: unknown, neutral: string): Colours {
  const of = (given && typeof given === 'object' ? given : {}) as Record<string, unknown>;
  let ok: Record<string, string> = {};
  Object.keys(of).forEach((k) => { const v = of[k]; if (typeof v === 'string' && HEX.test(v)) ok[k] = v.toUpperCase(); });
  const brand = rgbOf(ok.brand || (typeof accent === 'string' && HEX.test(accent) ? accent.toUpperCase() : neutral)), strong = darken(brand, 4.0);
  const rules: Record<keyof Colours, Rgb> = { brand, strong, ink: darken(brand, 4.5), deep: mix(brand, [0, 0, 0], 0.8), title: ok.strong ? rgbOf(ok.strong) : strong, titleOnDark: mix(brand, [255, 255, 255], 0.6) };
  if (!ok.brand) ok = {};      // no brand given: the theme's accent, and every shade follows from it
  const out = {} as Colours;
  COLOURS.forEach((k) => { out[k] = ok[k] || hexOf(rules[k]); });
  return out;
}
// The tokens every stylesheet starts with. The words on a fill of the brand (`on`), the brand as the dark face shows it (`lit`) and its strong shade there
// (`strongLit`) are handed in: they are the canvas's one rule, which a design theme's holder asks too, so a page is readable on every Brand colour.
export function coloursCss(c: Colours, on: string, lit: string, strongLit: string): string {
  const t = (h: string): string => rgbOf(h).join(',');
  const key = hexOf(darken(rgbOf(c.brand), 3.2));      // the brand deepened until a white icon stands 3.2 to 1 on it: the ground of the rail's tools; worked out, never kept
  return ':root,:host{--brand:' + c.brand + ';--brand-rgb:' + t(c.brand) + ';--brand-strong:' + c.strong + ';--brand-strong-rgb:' + t(c.strong) + ';--brand-ink:' + c.ink
    + ';--brand-deep:' + c.deep + ';--brand-deep-rgb:' + t(c.deep) + ';--brand-title:' + c.title + ';--brand-title-dark:' + c.titleOnDark
    + ';--brand-key:' + key + ';--brand-key-rgb:' + t(key) + ';--on-acc:' + on + ';--brand-lit:' + lit + ';--brand-lit-rgb:' + t(lit) + ';--brand-strong-lit:' + strongLit + '}';
}

// A colour as a stylesheet writes it (#rgb, #rrggbb, #rrggbbaa, or its three or four figures) as [red, green, blue, alpha]: the rule of `rgba` in engine/theme.py.
const NUMBER = '(?:\\d+\\.\\d+|\\.\\d+|\\d+)';
export function rgbaOf(text: unknown): number[] {
  const t = String(text).trim();
  if (t.charAt(0) === '#') {
    let h = t.slice(1);
    if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
  }
  const p = (t.match(new RegExp(NUMBER, 'g')) || []).map(Number);
  return [Math.trunc(round(p[0]!)), Math.trunc(round(p[1]!)), Math.trunc(round(p[2]!)), p.length > 3 ? p[3]! : 1];
}

// An emblem as the page shows it: its own styles out (the page's stylesheet moves it), its size set by the page.
export function emblem(svg: unknown): string {
  let s = String(svg || '').replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*<\?xml[^>]*\?>/, '');
  s = s.replace(/<svg ([^>]*?)width="\d+" height="\d+"/, '<svg class="brand-mark" $1');
  if (!/class="brand-mark"/.test(s)) s = s.replace(/<svg\b/, '<svg class="brand-mark"');
  s = s.replace(/(<g>\s*<text fill="var\(--mark-title)/, '<circle class="core" r="407" fill="var(--mark-core, transparent)"/>$1');
  return s.replace(/>\s+</g, '><').trim();
}

// A design theme's Basics, kept beside its values only while its slides set their own, cleaned; null where they are none. `heading`, `body`: a font's name
// ("" the house's); `lg`: which of the theme's logos (-1 none). functions/api/store.js has the same rule: the two change together.
export interface Basics { brand: string; heading: string; body: string; lg: number }
export function basics(v: unknown): Basics | null {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
  const b = v as Record<string, unknown>;
  if (typeof b.brand !== 'string' || !HEX.test(b.brand)) return null;
  const f = (x: unknown): string => (typeof x === 'string' && /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/.test(x) ? x : ''), lg = b.lg as number;
  return { brand: b.brand.toUpperCase(), heading: f(b.heading), body: f(b.body), lg: lg >= 0 && lg < 8 && lg === Math.floor(lg) ? lg : -1 };
}

// A name of the company as it is kept: one line, 80 letters at most.
export const companyWord = (v: unknown): string => (typeof v === 'string' && v.replace(/\s+/g, ' ').trim() ? v.replace(/\s+/g, ' ').trim().slice(0, 80) : '');

// ---- the words of the company's trade (CoE, CHR, Work ID...: the keys of TERMS in engine/company.py), over the build's ----
// `terms` and `plural` have the same rules there: the two change together.
export interface Forms { one: string; many: string }
export type Term = Forms & { fr?: Forms; es?: Forms };

export function plural(one: string, lang?: string): string {
  if (!one) return one;
  const last = one.charAt(one.length - 1), low = one.toLowerCase();
  if (last !== last.toLowerCase()) return lang === 'en' ? one + 's' : one;
  if (lang === 'fr') return /[sxz]$/.test(low) ? one : one + 's';
  if (lang === 'es') return one + (/[aeiouáéó]$/.test(low) ? 's' : 'es');
  if (/[^aeiou]y$/.test(low)) return one.slice(0, -1) + 'ies';
  return one + (/(s|x|z|ch|sh)$/.test(low) ? 'es' : 's');
}
const termWord = (v: unknown): string => (typeof v === 'string' ? v.replace(/[<>{}]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) : '');      // no markup, no placeholder
function forms(v: unknown, lang: Lang): Forms | null {
  if (typeof v === 'string') v = { one: v };
  if (!v || typeof v !== 'object') return null;
  const w = v as Record<string, unknown>, one = termWord(w.one);
  return one ? { one, many: termWord(w.many) || plural(one, lang) } : null;
}
// A key the editor gives a word for takes that word, with its plural by the language's common rule when none is given, and its French and Spanish only
// where the editor gives them (else the word stays as written, as a name does); any other key is the build's.
export function terms(given: unknown, built?: Readonly<Record<string, unknown>> | null): Record<string, Term> {
  const out: Record<string, Term> = {}, mine = (given && typeof given === 'object' && !Array.isArray(given) ? given : {}) as Record<string, unknown>, from = built || {};
  Object.keys(from).forEach((k) => {
    const g = mine[k], own = forms(g, 'en'), its = JSON.parse(JSON.stringify(from[k])) as Term, term: Term = own || its;      // no English word: the build's, with the editor's French or Spanish over it
    (['fr', 'es'] as const).forEach((l) => { const f = g && typeof g === 'object' ? forms((g as Record<string, unknown>)[l], l) : null; if (f) term[l] = f; });
    out[k] = term;
  });
  return out;
}

// ---- the blocks of Ops KPIs and the order of their tabs (`ops` in engine/company.py has the same rules: the two change together) ----
export const OPS = ['team', 'projects', 'chrs', 'run'];
export interface OpsBlock { id: string; name: string; join?: string; column?: string }
// A key of OPS is the app's own block, an object a block of the company's own. Not a list: null (the app's four, in their order).
export function opsBlocks(given: unknown): (string | OpsBlock)[] | null {
  if (!Array.isArray(given)) return null;
  const out: (string | OpsBlock)[] = [], used: Record<string, number> = {}, line = (s: string): string => s.replace(/[<>{}]/g, ' ').replace(/\s+/g, ' ').trim();
  const slug = (s: string): string => s.replace(/^-+|-+$/g, '');
  let own = 0;
  given.forEach((v: unknown) => {
    if (typeof v === 'string') { const k0 = v.trim().toLowerCase(); if (OPS.indexOf(k0) >= 0 && !used[k0]) { used[k0] = 1; out.push(k0); } return; }
    if (!v || typeof v !== 'object' || Array.isArray(v) || own >= 8) return;
    const g = v as Record<string, unknown>, name = typeof g.name === 'string' ? line(g.name).slice(0, 40).trim() : '';
    if (!name) return;
    const raw = typeof g.id === 'string' && g.id.trim() ? g.id : name, base = slug(slug(raw.toLowerCase().replace(/[^a-z0-9]+/g, '-')).slice(0, 24)) || 'block';
    let k = base, n = 2;
    while (used[k] || OPS.indexOf(k) >= 0 || k === 'summary') { k = slug(base.slice(0, 20)) + '-' + n; n++; }
    used[k] = 1; own++;
    const b: OpsBlock = { id: k, name };
    if (['workId', 'personId'].indexOf(g.join as string) >= 0) { b.join = g.join as string; const col = typeof g.column === 'string' ? line(g.column).slice(0, 60) : ''; if (col) b.column = col; }
    out.push(b);
  });
  return out;
}
