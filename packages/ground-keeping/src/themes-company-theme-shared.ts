// The company's settings shared through the store: names, colours, logos and the look of the theme in force, never a figure. What is sent, and what is taken from what the store gives back, field by field:
// values only, each cleaned by the rule of its own place. This is the browser's half of one fixed rule, the store has the other (functions/api/store.js: change the two together).
// A cover's and a closing slide's own file goes first, in parts under a stamp of its own, and the settings then name it. Nothing here sends, keeps the settings or opens the page afresh.
import type { SmallStore } from './small-store.ts';

type Loose = any;
type Given = Record<string, Loose>;
export interface FileMeta { at: string; name: string; parts: number; size: number }      // a file as the settings name it
export interface FilePart { what: string; body(): Loose }                                // where a part goes, and its bytes, cut as it is sent
export interface SharedThemeAsk {
  small(): SmallStore;                                               // the browser's small store
  visit(): SmallStore;                                               // the one that ends with the visit
  now(): number;                                                     // the time of now, in milliseconds
  chance(): number;                                                  // a number by chance, from 0 up to 1
  names(): string[];                                                 // the names a company has
  basics(v: unknown): Loose; dash(v: unknown): Loose; data(v: unknown): Loose; file(v: unknown): Loose; sects(v: unknown): Loose;      // each section of a theme, cleaned; nothing where it says nothing
  source(logo: Loose): string; logos(rec: Loose): Loose[];           // a logo's drawing, read by the logo's one rule; the logos a record holds
  picture(src: string): boolean;                                     // whether a text is a picture as one is kept
  svg(text: string): string;                                         // a drawing, cleaned
  canvas(v: unknown): Loose; carried(plan: Loose, files: Given): Loose;      // the theme's canvases, cleaned; those made of a slide plan kept before there were canvases
  admin(): unknown; site(): unknown;                                 // the switches and the web address this browser keeps
}

export function sharedTheme(ask: SharedThemeAsk) {
  var KEY = "portal.company-shared", PART = 20 * 1048576, MOST = 8;
  var COLOUR = new RegExp("^" + String.fromCharCode(35) + "[0-9A-Fa-f]{6}$");      // the sign of a colour is made from its number, for no colour stands in this part
  function stamp(): string { try { return ask.small().getItem(KEY) || ""; } catch (e) { return ""; } }      // the stamp of the settings taken or sent last
  function tried(at: string): boolean { try { return ask.visit().getItem(KEY) === at; } catch (e) { return false; } }      // one tried in this visit already
  // the files of a cover and a closing slide that are not at the store yet, in parts of 20 MB, eight at most; how the settings name each; and why it cannot be sent, where it cannot
  function files(r: Given): { metas: Record<string, FileMeta | null>; parts: FilePart[]; bad: string } {
    var metas: Record<string, FileMeta | null> = {}, parts: FilePart[] = [], bad = "";
    [["cover", "This cover slide's file is too large to share.", "cover slide"], ["closing", "This closing slide's file is too large to share.", "closing slide"]].forEach(function (w, at0) {
      var t = r[w[0]!], meta: FileMeta | null = t ? t.tpl || null : null;
      if (t && !meta) {
        var raw = t.raw; if (!raw) { bad = bad || "Open this theme, choose its " + w[2] + "'s file once more and save: it is then shared with everyone."; return; }
        var n = Math.max(1, Math.ceil(raw.length / PART)), at = (ask.now().toString(36) + at0 + ask.chance().toString(36).slice(2, 8)).slice(0, 20);
        if (n > MOST) { bad = bad || w[1]!; return; }
        meta = { at: at, name: t.name, parts: n, size: raw.length };
        for (var i = 0; i < n; i++) (function (i) { parts.push({ what: "template&at=" + at + "&part=" + i, body: function () { return raw.subarray(i * PART, (i + 1) * PART); } }); })(i);
      }
      metas[w[0]!] = meta;
    });
    return { metas: metas, parts: parts, bad: bad };
  }
  // the settings as they are sent: the logos go with them, the list and which one is the main one; a cover and a closing slide by their names alone
  function form(o: Given, r: Given, metas: Record<string, FileMeta | null>): string {
    var names: Given = {}; ask.names().forEach(function (k) { if (o[k]) names[k] = o[k]; });
    var ll = ask.logos(r), main = Math.max(0, ll.map(function (x) { return x.src; }).indexOf(ask.source(r.logo)));
    return JSON.stringify({ names: names, colours: o.colours || null, logos: ll.length ? ll : null, main: main, emblem: r.emblem ? { name: r.emblem.name, svg: r.emblem.svg } : null, gpic: r.gpic ? { name: r.gpic.name, src: r.gpic.src, w: r.gpic.w, h: r.gpic.h } : null, spics: Array.isArray(r.spics) && r.spics.some(Boolean) ? r.spics.map(function (x: Loose) { return x ? { name: x.name, src: x.src, w: x.w, h: x.h } : null; }) : null, cover: metas.cover, closing: metas.closing, canvas: o.canvas || null, basics: o.basics || null, dash: o.dash || null, data: o.data || null, file: o.file || null, sects: o.sects || null, app: o.app === 1 ? 1 : null, terms: o.terms || null, ops: o.ops || null, admin: ask.admin(), site: ask.site() });
  }
  // what is taken of the store's settings: the values (`o`), and what stands in the files' record (`r`), but for the two files; `carried`: a slide plan became canvases
  function take(c: Loose): { o: Given; r: Given; carried: boolean } {
    var o: Given = {}, r: Given = {}, carried = false, nm = c.names && typeof c.names === "object" ? c.names : {};
    ask.names().forEach(function (k) { var v = String(nm[k] || "").replace(/\s+/g, " ").trim().slice(0, 80); if (v) o[k] = v; });
    if (c.colours && COLOUR.test(c.colours.brand || "")) o.colours = c.colours;
    var bs = ask.basics(c.basics); if (bs) o.basics = bs;            // Basics, while the theme's slides set their own
    if (c.app === 1) o.app = 1;                                      // it was chosen in Settings, so it dresses the app here too
    var dh = ask.dash(c.dash), dt = ask.data(c.data); if (dh) o.dash = dh; if (dt) o.data = dt;      // its sections Dashboards and Data, while each sets its own
    var fk = ask.file(c.file); if (fk) o.file = fk;                  // its section Downloaded file, while it sets its own
    var sk = ask.sects(c.sects); if (sk) o.sects = sk;               // the sections the core engine's table adds, while each sets its own
    // words, the blocks of Ops KPIs, the app's web address and the switches of Admin Control: values the page cleans where it reads them
    if (c.terms && typeof c.terms === "object" && !Array.isArray(c.terms)) o.terms = c.terms;
    if (Array.isArray(c.ops)) o.ops = c.ops;
    if (c.site && typeof c.site === "object" && !Array.isArray(c.site)) o.site = c.site;
    if (c.admin && typeof c.admin === "object" && !Array.isArray(c.admin)) o.admin = c.admin;
    if (ask.source(c.logo)) r.logo = { name: String(c.logo.name || "Logo"), src: ask.source(c.logo) };
    var ll = ask.logos({ logos: Array.isArray(c.logos) ? c.logos : [] });      // the theme's logos, the main one the logo
    if (ll.length) { r.logos = ll; r.logo = ll[Math.min(ll.length - 1, Math.max(0, Math.floor(+c.main || 0)))]; }
    if (c.gpic && ask.picture(c.gpic.src || "")) r.gpic = { name: String(c.gpic.name || "Picture").slice(0, 120), src: c.gpic.src, w: +c.gpic.w || 1600, h: +c.gpic.h || 900 };      // the picture behind the slides
    if (Array.isArray(c.spics)) { var sps = c.spics.slice(0, 8).map(function (x: Loose) { return x && ask.picture(x.src || "") ? { name: String(x.name || "Picture").slice(0, 120), src: x.src, w: +x.w || 800, h: +x.h || 600 } : null; }); if (sps.some(Boolean)) r.spics = sps; }      // the pictures shapes show
    if (c.emblem && typeof c.emblem.svg === "string") { var sv = ask.svg(c.emblem.svg); if (/<svg[\s>]/i.test(sv)) r.emblem = { name: String(c.emblem.name || "Emblem"), svg: sv }; }
    // the theme's look and its three canvases; a slide plan kept from a page of before there were canvases is carried into them as it is taken
    var cv = ask.canvas(c.canvas); if (cv && (cv.look || cv.cover || cv.main || cv.closing)) o.canvas = cv;
    else if (c.plan && typeof c.plan === "object" && !Array.isArray(c.plan)) { var pc = ask.carried(c.plan, r); if (pc) { o.canvas = pc; carried = true; } }
    return { o: o, r: r, carried: carried };
  }
  // the files the settings name: one this browser has already (`have`) is not asked for again
  function named(c: Loose, mine: Loose): { which: string; t: Loose; have: Loose }[] {
    var out: { which: string; t: Loose; have: Loose }[] = [];
    [["cover", c.cover], ["closing", c.closing]].forEach(function (w) {
      var t = w[1], have = mine && mine[w[0]];
      if (!t || typeof t !== "object" || !(t.parts >= 1 && t.parts <= MOST)) return;
      out.push({ which: w[0], t: t, have: have && have.tpl && have.tpl.at === t.at ? have : null });
    });
    return out;
  }
  function partAt(t: FileMeta, i: number): string { return "/api/store?company=template&at=" + t.at + "&part=" + i; }
  function whole(parts: Uint8Array[]): Uint8Array { var n = parts.reduce(function (a, b) { return a + b.length; }, 0), all = new Uint8Array(n), at = 0; parts.forEach(function (b) { all.set(b, at); at += b.length; }); return all; }
  return { KEY: KEY, stamp: stamp, tried: tried, files: files, form: form, take: take, named: named, partAt: partAt, whole: whole };
}
