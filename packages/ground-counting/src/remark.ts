// What is remarkable in the figures of a page's charts, each said in a sentence. Values in, values out: the same figures always give the same facts.
// Four fixed rules, in this order, a thing at a time:
//   half   a member whose whole is more than half of the thing's whole (then "big" is not said: it is the same member, said more strongly)
//   big    else the largest member by its whole (two members at least)
//   rise   the member that rose the most, in per cent, from the month before the last to the last (two months at least; a rise above 0)
//   fall   the member that fell the most so (a fall below 0); neither of a member with no row in one of the two months
// The sentences are the register's frames, handed in in the language of the page; their figures as the page writes them, a share and a change in whole per cent.

export interface RemarkRow { n?: unknown; v?: unknown; s?: unknown; w?: unknown; ws?: unknown; no?: unknown }      // a member: its name, a figure a month and as written, its whole and as written, the places of the months it has no row in
export interface RemarkThing { id?: unknown; name?: unknown; F?: unknown }      // a thing in reading order; F: its measure `m`, `months`, their `names`, `rows`, and `all`, the whole
export interface RemarkFact { id: string; part: string; kind: string; said: string }
export interface RemarkWords { lang?: unknown; frames?: unknown }
// A chart's title as its tile says it, where the page has such a rule: asked each time, for it comes later.
export interface RemarkAsk { farTitle(): ((q: any) => unknown) | undefined }

export function remarkRules(ask: RemarkAsk) {
  var KINDS = ["half", "big", "rise", "fall"];
  // the frames as the register has them in English: the rule's own words where the register is not at hand
  var F0: Record<string, string> = { remHalf: "{n} alone is more than half of {t}: {p}.", remBig: "{n} is the largest of {t}: {v}, {p} of the whole.",
    remRise: "{n} rose fastest in {t}: up {p} in {m}, from {a} to {b}.", remFall: "{n} fell the most in {t}: down {p} in {m}, from {a} to {b}." };
  function isObj(v: any): v is Record<string, any> { return !!v && typeof v === "object" && !Array.isArray(v); }
  function num(v: unknown): number | null { return typeof v === "number" && isFinite(v) ? v : null; }
  function txt(v: any, n?: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120); }
  function fill(fr: string, map: Record<string, unknown>): string { return String(fr || "").replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? String(map[k]) : ""; }); }
  function pct(x: number, lang: unknown): string { var n = Math.round(Math.abs(x) * 100); return lang === "fr" ? n + "\u00a0%" : n + "%"; }
  function frame(o: any, k: string): string { var f = o && isObj(o.frames) ? o.frames[k] : ""; return typeof f === "string" && f ? f : F0[k]; }
  // a member's whole and how the page writes it: over the months where there are months, else its one figure
  function whole(r: any, nm: number): [number | null, string] { if (nm) { var w = num(r.w); if (w != null) return [w, txt(r.ws != null ? r.ws : r.w, 40)]; } var v = Array.isArray(r.v) ? num(r.v[r.v.length - 1]) : null; return v == null ? [null, ""] : [v, txt(Array.isArray(r.s) ? r.s[r.s.length - 1] : v, 40)]; }
  function one(t: any, o: any): RemarkFact[] {
    var F = t && isObj(t.F) ? t.F : null, out: RemarkFact[] = []; if (!F || !Array.isArray(F.rows)) return out;
    var lang = o && o.lang, months = Array.isArray(F.months) ? F.months : [], nm = months.length, name = txt(t.name, 80) || txt(F.m, 80);
    var rows = F.rows.filter(function (r: any) { return isObj(r) && txt(r.n, 80); });
    if (rows.length < 2) return out;
    var ws = rows.map(function (r: any) { return whole(r, nm); }), tot = 0;
    ws.forEach(function (w: any) { if (w[0] != null && w[0] > 0) tot += w[0]; });
    var all = F.all && num(F.all.v); if (all != null && all > tot) tot = all;
    var bi = -1; ws.forEach(function (w: any, i: number) { if (w[0] != null && (bi < 0 || w[0] > ws[bi][0])) bi = i; });
    if (bi >= 0 && tot > 0 && ws[bi][0] > 0) {
      var sh = ws[bi][0] / tot, n0 = txt(rows[bi].n, 80);
      if (sh > 0.5) out.push({ id: t.id, part: n0, kind: "half", said: fill(frame(o, "remHalf"), { n: n0, t: name, p: pct(sh, lang), v: ws[bi][1] }) });
      else out.push({ id: t.id, part: n0, kind: "big", said: fill(frame(o, "remBig"), { n: n0, t: name, p: pct(sh, lang), v: ws[bi][1] }) });
    }
    if (nm >= 2) {
      var L = nm - 1, mn = txt(Array.isArray(F.names) ? F.names[L] : months[L], 40), up: any = null, dn: any = null;
      rows.forEach(function (r: any) {
        var a = Array.isArray(r.v) ? num(r.v[L - 1]) : null, b = Array.isArray(r.v) ? num(r.v[L]) : null; if (a == null || b == null || a === 0 || (Array.isArray(r.no) && (r.no.indexOf(L) >= 0 || r.no.indexOf(L - 1) >= 0))) return;      // a month it has no row in is not one with 0: no rise and no fall is said of it
        var ch = (b - a) / Math.abs(a), x = { r: r, ch: ch };
        if (ch > 0 && (!up || ch > up.ch)) up = x; if (ch < 0 && (!dn || ch < dn.ch)) dn = x;
      });
      [[up, "rise", "remRise"], [dn, "fall", "remFall"]].forEach(function (k: any) {
        var x = k[0]; if (!x) return; var r = x.r, n1 = txt(r.n, 80), s = Array.isArray(r.s) ? r.s : [];
        out.push({ id: t.id, part: n1, kind: k[1], said: fill(frame(o, k[2]), { n: n1, t: name, p: pct(x.ch, lang), m: mn, a: txt(s[L - 1] != null ? s[L - 1] : r.v[L - 1], 40), b: txt(s[L] != null ? s[L] : r.v[L], 40) }) });
      });
    }
    return out;
  }
  function facts(things: unknown, o?: RemarkWords): RemarkFact[] {
    var out: RemarkFact[] = []; (Array.isArray(things) ? things : []).forEach(function (t) { if (isObj(t) && typeof t.id === "string" && t.id) one(t, o).forEach(function (f) { out.push(f); }); });
    return out;
  }
  // a short fingerprint of what was found (an ordinary string hash): the same sentences, the same fingerprint
  function sig(list: unknown): string {
    var s = (Array.isArray(list) ? list : []).map(function (f: any) { return [f.id, f.kind, f.part, f.said].join("\u0001"); }).join("\u0002"), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return "r" + h.toString(36);
  }
  // a slide's chart or block by its name: its own name, else its description's title (one rule for the editing screen and a slide read)
  function name(q: any): string { var far; return isObj(q) ? txt(q.nm || (isObj(q.kpi) && (q.k === "chart" && (far = ask.farTitle()) ? far(q) : q.kpi.title)) || "", 80) : ""; }
  return { KINDS: KINDS, F0: F0, facts: facts, sig: sig, name: name };
}
