// What every capability says of itself, once and as values: a controller, a driver, a follower, a block, a chart's form, a dashboard's capability and so on,
// in three languages. This cleans the descriptions, holds them, and says whether the code's own lists and the descriptions name the same things.
// Values in, values out. The words of its sentences and the switchboard it hands its table to are handed in and asked when it takes a register in.
import TABLE from './register-table.json' with { type: 'json' };
import type { Lang, Loose, Raw, Switchboard } from './core.ts';

// `say`: the words a sentence uses; `sayd`: the same where the thing is a dashboard's tile; `line`: the line under its name on a gallery's card; `syn`: words that find it.
export interface Said { name: string; syn: string[]; say: string; sayd?: string; line?: string }
export interface Beat { t: number; a: string; v?: number | string }
// One capability. `id`: "<kind>:<key>". `needs`: the kinds of data it needs, all of `data` and one of `any`, and the things it acts on. `acts`: what it can drive.
// `offer` (1 to 3): how readily it is suggested. `set`: what taking it as an idea sets on a tile. `gal`: a gallery that has a card of it besides those its kind gives.
export interface Description {
  id: string; kind: string; words: Record<Lang, Said>;
  needs?: { data?: string[]; any?: string[]; thing?: string[] }; acts?: string[]; offer?: number;
  preview: { on: string; beats: Beat[] }; step?: string; set?: Loose; gal?: string;
}
// The register: the frames of its sentences, the kinds of data a capability may need (`w`: how telling each is), its descriptions, and the words a typed sentence is read by.
export interface Register {
  frames: Record<Lang, Record<string, string>>;
  data: Record<string, { w: number } & Record<Lang, string>>;
  caps: Description[];
  phrase: Record<Lang, Record<string, string[]>>;
}

export interface DescriptionsAsk {
  words(): { REGISTER_FRAMES: Raw; REGISTER_DATA: Raw; REGISTER_PHRASE: Raw };    // the register's own words
  core(): Pick<Switchboard, 'take'> | null | undefined;                           // the switchboard as it stands now; none where there is none
}

// Makes the holder of the descriptions. What is made holds the register in `reg`, null until `take` is handed one.
// `SRC` says under which name each kind's list stands in what `expected` and `guard` are handed.
export function descriptions(ask: DescriptionsAsk) {
  var KINDS = ["controller", "driver", "follower", "ease", "when", "then", "block", "form", "dash", "deck", "look", "living", "phrase", "idea", "enter", "follow", "option", "out", "pace", "sticker"], LANGS: Lang[] = ["en", "fr", "es"];
  var BEATS = ["show", "hover", "press", "drag", "move", "set", "play", "wait"], ONS = ["slide", "dashboard", "slides"];
  var PHRASE_KEYS = ["by", "of", "in", "last", "target", "top", "mo", "skip", "num", "shape", "alias"];      // num, shape, alias: the words a shape is described by
  var FRAME_KEYS = ["mo", "rc", "ctl", "ctl0", "and", "sep", "libMo", "libRc", "libData", "why", "whyOn", "whyHas", "whyData", "tile", "tile0", "blkLead", "blkLead1", "blkFig", "blkFigT", "workSum", "workAvg", "workCount", "workRatio", "workIs", "workRows", "workRow", "workFrom", "workFrom0", "workF", "workF0", "workOwn", "remHalf", "remBig", "remRise", "remFall", "ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown", "ntBd", "ntBw", "ntBm", "ntBq", "ntBy", "ntCd", "ntCw", "ntCm", "ntCq", "ntCy", "ntQ", "ntW"];      // nt…: what a chart notices, said      // rem…: the remarkable, said      // blk…: what a living block says of itself
  var SRC: Record<string, string> = { controller: "controllers", driver: "drivers", follower: "followers", ease: "eases", when: "whens", then: "thens", block: "blocks", form: "forms", dash: "dash", deck: "deck", look: "looks", living: "livings", phrase: "phrases", idea: "ideas", enter: "enters", follow: "follows", option: "options", out: "outs", pace: "paces", sticker: "stickers" };      // enter, follow: how a thing comes in on its step, how the things of a step follow each other
  var ID = /^[a-z]+:[a-z0-9-]{1,30}$/, ACT = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STEP = /^[A-Za-z0-9-]{1,12}$/;
  var THING: Record<string, string> = { shape: "block:shape", text: "block:text", pic: "block:pic", icon: "block:icon", table: "block:table", chart: "block:chart", ctl: "block:ctl", logo: "block:logo", blk: "block:blk" };
  var DATA_KINDS = ["controller", "form", "dash", "living"];           // the kinds the library pairs with the data they need, and the suggestions offer
  function isObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t: unknown, n: number): string { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }

  // ---- the cleaner
  var GALS = ["steps", "controllers"];                                // the galleries a description may name a card of
  function clean(d: Raw, data?: Raw): Description | null {
    if (!isObj(d) || typeof d.id !== "string" || !ID.test(d.id)) return null;
    var kind = d.id.split(":")[0]; if (KINDS.indexOf(kind) < 0 || (d.kind != null && d.kind !== kind)) return null;
    var out = { id: d.id, kind: kind, words: {} } as unknown as Description, w = isObj(d.words) ? d.words : {}, ok = true;
    LANGS.forEach(function (l) {
      var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 80); if (!name) { ok = false; return; }
      out.words[l] = { name: name, syn: (Array.isArray(x.syn) ? x.syn : []).map(function (s: unknown) { return text(s, 40); }).filter(Boolean).slice(0, 12), say: text(x.say, 120) || name.toLowerCase() };
      if (text(x.sayd, 120)) out.words[l].sayd = text(x.sayd, 120);    // the same clause where the thing is a dashboard's tile: a dashboard opens, a slide comes in
      if (text(x.line, 140)) out.words[l].line = text(x.line, 140);    // the line under its name on a gallery's card
    });
    if (!ok) return null;
    var dk = isObj(data) ? data : null, isData = function (k: unknown) { return typeof k === "string" && (!dk || Object.prototype.hasOwnProperty.call(dk, k)); };
    if (isObj(d.needs)) {
      var n: NonNullable<Description["needs"]> = {}, a = (Array.isArray(d.needs.data) ? d.needs.data : []).filter(isData), b = (Array.isArray(d.needs.any) ? d.needs.any : []).filter(isData);
      var th = (Array.isArray(d.needs.thing) ? d.needs.thing : []).filter(function (t: unknown) { return t === "*" || (typeof t === "string" && /^block:[a-z0-9-]+$/.test(t)); });
      if (a.length) n.data = a.slice(0, 6); if (b.length) n.any = b.slice(0, 6); if (th.length) n.thing = th.slice(0, 12);
      if (n.data || n.any || n.thing) out.needs = n;
    }
    var acts = (Array.isArray(d.acts) ? d.acts : []).filter(function (x: unknown) { return typeof x === "string" && ACT.test(x); }).slice(0, 12); if (acts.length) out.acts = acts;
    var of = Math.round(+d.offer); if (of > 0) out.offer = Math.min(3, of);
    var pv = isObj(d.preview) ? d.preview : {}, beats = (Array.isArray(pv.beats) ? pv.beats : []).filter(function (x: unknown) { return isObj(x) && BEATS.indexOf(x.a) >= 0; }).slice(0, 12).map(function (x: Raw) {
      var o: Beat = { t: Math.max(0, Math.min(20000, Math.round(+x.t || 0))), a: x.a };
      if (typeof x.v === "number" && isFinite(x.v)) o.v = x.v; else if (typeof x.v === "string" && text(x.v, 30)) o.v = text(x.v, 30);
      return o;
    });
    out.preview = { on: ONS.indexOf(pv.on) >= 0 ? pv.on : "slide", beats: beats.length ? beats : [{ t: 0, a: "show" }] };
    if (typeof d.step === "string" && STEP.test(d.step)) out.step = d.step;
    if (isObj(d.set)) {                                               // what taking it as an idea sets on a tile's description: a few plain values
      var st: Loose = {}; Object.keys(d.set).slice(0, 6).forEach(function (k) { var v = d.set[k]; if (!/^[a-z][a-z0-9]{0,11}$/.test(k)) return; if (typeof v === "boolean" || (typeof v === "number" && isFinite(v))) st[k] = v; else if (text(v, 40)) st[k] = text(v, 40); });
      if (Object.keys(st).length) out.set = st;
    }
    if (GALS.indexOf(d.gal) >= 0) out.gal = d.gal;                    // a card of that gallery besides those its kind gives
    return out;
  }
  function cleanAll(raw?: Raw): Register {
    raw = isObj(raw) ? raw : {};
    var frames = {} as Register["frames"], data: Register["data"] = {}, caps: Description[] = [], seen: Record<string, 1> = {};
    LANGS.forEach(function (l) { var f = isObj(raw.frames) && isObj(raw.frames[l]) ? raw.frames[l] : {}; frames[l] = {}; FRAME_KEYS.forEach(function (k) { frames[l][k] = typeof f[k] === "string" ? f[k].replace(/[\u0000-\u001f<>]/g, "").slice(0, 120) : ""; }); });
    Object.keys(isObj(raw.data) ? raw.data : {}).forEach(function (k) {
      var x = raw.data[k]; if (!/^[a-z]{1,20}$/.test(k) || !isObj(x)) return;
      var o = { w: Math.max(0, Math.min(9, Math.round(+x.w || 0))) } as Register["data"][string]; LANGS.forEach(function (l) { o[l] = text(x[l], 60) || k; }); data[k] = o;
    });
    (Array.isArray(raw.caps) ? raw.caps : []).forEach(function (d: Raw) { var c = clean(d, data); if (c && !seen[c.id]) { seen[c.id] = 1; caps.push(c); } });
    var phrase = {} as Register["phrase"];                                                  // the phrase box's small words: lists of plain words per language and role
    LANGS.forEach(function (l) { var f = isObj(raw.phrase) && isObj(raw.phrase[l]) ? raw.phrase[l] : {}; phrase[l] = {}; PHRASE_KEYS.forEach(function (k) { phrase[l][k] = (Array.isArray(f[k]) ? f[k] : []).map(function (x: unknown) { return text(x, 30); }).filter(Boolean).slice(0, 40); }); });
    return { frames: frames, data: data, caps: caps, phrase: phrase };
  }
  // The register is whole again before it is cleaned: the frames of its sentences, its kinds of data and the phrase box's small words stand with the words of the app,
  // and its rows and groups in this part's own table. What is handed in goes before them.
  function whole(raw?: Raw): Raw { var W = ask.words(); if (!isObj(raw)) return raw; var all = Object.assign({ frames: W.REGISTER_FRAMES, data: W.REGISTER_DATA, phrase: W.REGISTER_PHRASE }, raw) as Loose; if (isObj(raw.core)) all.core = Object.assign({ groups: TABLE.core.groups, rows: TABLE.core.rows }, raw.core); return all; }
  function take(raw?: Raw): Register { raw = whole(raw); made.reg = cleanAll(raw); var core = ask.core(); if (core && core.take) core.take(isObj(raw) ? raw.core : null);      // the one table of capabilities is taken in beside the descriptions
    return made.reg; }
  function R(reg?: Register | null): Register { return reg || made.reg || cleanAll({}); }
  function byId(reg?: Register | null): Record<string, Description> { var m: Record<string, Description> = {}; R(reg).caps.forEach(function (c) { m[c.id] = c; }); return m; }

  // ---- the guard: the code's lists against the descriptions
  function expected(src?: Raw): string[] {
    src = isObj(src) ? src : {}; var out: string[] = [];
    KINDS.forEach(function (k) { (Array.isArray(src[SRC[k]]) ? src[SRC[k]] : []).forEach(function (x: Raw) { var id = k + ":" + x; if (out.indexOf(id) < 0) out.push(id); }); });
    return out;
  }
  function guard(reg?: Register | null, src?: Raw): { none: string[]; stray: string[] } {
    var want = expected(src), have = R(reg).caps.map(function (c) { return c.id; });
    return { none: want.filter(function (id) { return have.indexOf(id) < 0; }), stray: have.filter(function (id) { return want.indexOf(id) < 0; }) };
  }
  function words(id: string, lang?: string, reg?: Register | null): Said | null { var c = byId(reg)[id]; return c ? c.words[LANGS.indexOf(lang as Lang) >= 0 ? lang as Lang : "en"] : null; }

  var made = { GALS: GALS, KINDS: KINDS, DATA: DATA_KINDS, BEATS: BEATS, SRC: SRC, LANGS: LANGS, THING: THING, reg: null as Register | null, clean: clean, cleanAll: cleanAll, take: take, expected: expected, guard: guard, words: words };
  return made;
}
