// A link to a view of a dashboard: what shows (its filters, its tab, its saved view, where its controllers stand) goes along in the page's own address after the "#", which no server is ever sent:
// "#page-<id>?view=<code>". Values only, cleaned by the one rule here on the way out and on the way in. Catching such an address as the app opens, and what is said of it, are the page's own.
// THE FORM IS A PROMISE to whoever kept or sent a link: the names in the value, their order and the limits never change (`test/view-link-forms.test.ts`).
//
//   clean(v)               { f: filters as a saved view keeps them (none of them: that nothing is filtered), l: { a filter's column: its name }, t: the tab ("" Main), w: the saved view's id ("" Standard), n: its name,
//                          c: where the controllers stand, by name } with only what is set, in this order, or null
//   code(v), read(s)       the text of it, "" where it is longer than MOST; the value read back and cleaned again, or null
//   of(hash)               { key, code } where an address holds a view, else null
//   address(base, key, v)  the link, "" where there is none
//   base(o)                the address a link is built on, of { href, protocol, file, inClaude, own }: the page's own, at a web address or opened from disk; inside another app the company's own, else ""
//
// The code is the one of a tile's address (`anywhere-description-cleaned-written.ts`), and it is asked for, never brought in: a downloaded presentation does not carry that home, and writes no link.
// Nothing is remembered between two questions.
type Loose = Record<string, unknown>;
export type LinkedView = { f?: { months: never[]; F: Loose }; l?: Record<string, string>; t?: string; w?: unknown; n?: string; c?: Record<string, string | number> };
export type PageAddress = { href?: string; protocol?: string; file?: unknown; inClaude?: unknown; own?: string };

// What others know, each asked at the moment it is needed.
export interface ViewLinksAsk {
  // A filter cleaned by the one rule of filters.
  filter: (v: unknown) => unknown;
  // How a value becomes a code and comes back, and the company's own address read; or nothing where the page has not got that home.
  anywhere: () => { pack: (v: unknown) => string; unpack: (s: string) => unknown; baseOf: (o: { own?: string }) => string } | null | undefined;
}

export function viewLinks(ask: ViewLinksAsk) {
  var MOST = 6000, KEY = /^[A-Za-z][\w|-]{0,89}$/, ID = /^[a-z0-9]{4,12}$/;
  function isObj(v: unknown): v is Loose { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function word(v: unknown, n: number): string { return typeof v === 'string' || typeof v === 'number' ? String(v).replace(/[\u0000-\u001f]/g, ' ').slice(0, n) : ''; }
  function clean(v: unknown): LinkedView | null {
    if (!isObj(v)) return null; var out: LinkedView = {}, F: Loose = {}, L: Record<string, string> = {}, f: Loose = isObj(v.f) ? v.f : {}, put = function (k: string, x: unknown) { x = ask.filter(x); if (!KEY.test(k) || !x || (Array.isArray(x) && !x.length)) return; F[k] = x; };
    Object.keys(isObj(f.F) ? f.F : {}).slice(0, 40).forEach(function (k) { put(k, (f.F as Loose)[k]); }); if (Array.isArray(f.months) && f.months.length && !F.month) put('month', f.months);
    if (isObj(v.f)) { out.f = { months: [], F: F }; Object.keys(F).forEach(function (k) { var w = isObj(v.l) && Object.prototype.hasOwnProperty.call(v.l, k) ? word(v.l[k], 200) : ''; if (w) L[k] = w; }); if (Object.keys(L).length) out.l = L; }
    if (typeof v.t === 'string') out.t = word(v.t, 24); if (v.w === '' || ID.test(String(v.w || '-'))) out.w = v.w; if (out.w && word(v.n, 40)) out.n = word(v.n, 40);
    var c: Record<string, string | number> = {}, m = 0; if (isObj(v.c)) Object.keys(v.c).slice(0, 40).forEach(function (k) { var x = (v.c as Loose)[k]; if (!/^[A-Za-z][\w-]{0,60}$/.test(k)) return; if (typeof x === 'number' && isFinite(x)) { c[k] = x; m++; } else if (typeof x === 'string' && x) { c[k] = word(x, 80); m++; } }); if (m) out.c = c;
    return Object.keys(out).length ? out : null;
  }
  function code(v: unknown): string { v = clean(v); var A = ask.anywhere(); if (!v || !A || JSON.stringify(v).length > MOST) return ''; return A.pack(v); }
  function read(s: unknown): LinkedView | null { var A = ask.anywhere(); if (!A || typeof s !== 'string' || !s || s.length > MOST * 4) return null; return clean(A.unpack(s)); }
  function of(hash: unknown): { key: string; code: string } | null { var m = /^#(page-[a-z0-9]{4,12})\?view=([^&]*)$/.exec(String(hash || '')); return m ? { key: m[1]!, code: m[2]! } : null; }
  function address(base: string, key: string, v: unknown): string { var c = code(v); return base && c && /^page-[a-z0-9]{4,12}$/.test(key) ? base + '#' + key + '?view=' + c : ''; }
  function base(o?: PageAddress | null): string {
    o = o || {}; if (o.file) return ''; if (!o.inClaude && /^(https?|file):$/.test(o.protocol || '')) return String(o.href || '').replace(/[?#].*$/, '');
    var A = ask.anywhere(); return A ? A.baseOf({ own: o.own }) : '';
  }
  return { MOST: MOST, clean: clean, code: code, read: read, of: of, address: address, base: base };
}
