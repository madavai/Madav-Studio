// The self-updating register (PORTAL.register; plan step RG1 of docs/plan-editor.md, section 17; the owner's observations 156 and 157):
// every capability of sections 17 and 19 (a controller, a motion driver, follower and easing, a recipe's When and Then, a block of the
// insert bar, a living block, a chart form, a dashboard capability, a presentation's capability) describes itself ONCE, as values, in
// templates/register.json; these pure rules make from the descriptions the library of recipes (every valid combination), the sentence
// that explains any thing (both ways) and the suggestion rules from a file's data. Values in, values out: no page, no screen, no
// element, no clock and no browser call; the same register always gives the same answer. It asks the motion engine (PORTAL.motion) and
// the recipes (PORTAL.recipes) whether a combination is valid, never a rule of its own. tools/check-register.mjs checks it, with the
// guard that fails when a capability has no description or a description names no capability; run by tests/test_register.py.
//
// The owner (observation 157): "Every time an option is added, these libraries need to be updated with all possible combinations. It
// should be self-updated, even the library, rather than me remembering and doing it."
//
// A description (values; unknown fields dropped by `clean`):
//   { id: "<kind>:<key>", kind, words: { en|fr|es: { name, syn: [words], say, line? (a gallery card's line, plan step SG1) } }, needs?: { data?: [data kinds, all needed],
//     any?: [data kinds, one of them], thing?: ["*" | "block:<key>"] }, acts?: ["<kind>:<key>" | "<kind>:*"] (what it can drive or act on),
//     offer?: 0..3 (how readily it is suggested), preview: { on: "slide" | "dashboard" | "slides", beats: [{ t: ms, a: BEATS, v? }] },
//     step: the step it belongs to (never shown), gal?: "steps" | "controllers" (a card of that gallery, plan step SG1), set?: { key: value } (plan step RG2: what taking it as an idea sets on a tile's
//     description, for a capability that is no chart form: "What if: two sliders" sets what to true) }
//   `say` is the words the sentence and the library use: a verb for a follower or a Then ("grows"), a clause for a driver or a When
//   ("the slide comes in"), "this …" for a block, "the …" for a controller, an adverb for an easing.
// The register (templates/register.json): { frames: { en|fr|es: the fixed frames of the sentences }, data: { kind: { en, fr, es, w } }
// (the data kinds a capability may need, `w` how telling each is), phrase: { en|fr|es: { by, of, in, last, target, top, mo, skip: [the
// small words the phrase box reads a sentence by] } (plan step L6; PORTAL.phrase), caps: [descriptions] }.
//
//   KINDS, BEATS, SRC          the kinds of capability; a preview's beats; where each kind's list stands in the code (for the guard)
//   clean(d, data), take(raw) -> the register cleaned (held as PORTAL.register.reg), cleanAll(raw)
//   expected(src) -> [ids]     the ids the code's lists name: src { controllers, drivers, followers, eases, whens, thens, blocks, forms, dash, deck, looks, livings, phrases, ideas, enters, follows, outs, paces }
//   gallery(reg, which, lang) -> the cards of the Steps window ("steps") or the Controllers window ("controllers") (plan step SG1)
//   guard(reg, src) -> { none: [ids with no description], stray: [descriptions that name no capability] }
//   words(id, lang, reg)       a capability's { name, syn, say }
//   library(reg) -> [{ id, kind: "motion" | "recipe" | "data", of: [ids], on: [block ids], name, words, preview, preset? }]
//   sentence(q, o) -> { lines: [[{ t } | { part, id, ref?, t }]], text }   one thing in words (o: { lang, objs: the slide's things, reg })
//   choices(q, part, o) -> [{ id, ref?, t }]   the short list a word of the sentence may become;  choose(q, part, c, o) -> the thing changed
//   rules(reg) -> [{ id, all, any, w }]   the suggestion rules;  suggest(shape, o) -> [{ id, name, why, w }] (shape: what a file's data holds)
//   find(text, o) -> [library entries]   the library searched by its words (idea 4's search by meaning, the synonyms included; a word of
//                         the combination's name counts twice a synonym)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var KINDS = ["controller", "driver", "follower", "ease", "when", "then", "block", "form", "dash", "deck", "look", "living", "phrase", "idea", "enter", "follow", "option", "out", "pace", "sticker"], LANGS = ["en", "fr", "es"];
  var BEATS = ["show", "hover", "press", "drag", "move", "set", "play", "wait"], ONS = ["slide", "dashboard", "slides"];
  var PHRASE_KEYS = ["by", "of", "in", "last", "target", "top", "mo", "skip", "num", "shape", "alias"];      // num, shape, alias: the words a shape is described by (plan step SH2; PORTAL.phrase.shape)
  var FRAME_KEYS = ["mo", "rc", "ctl", "ctl0", "and", "sep", "libMo", "libRc", "libData", "why", "whyOn", "whyHas", "whyData", "tile", "tile0", "blkLead", "blkLead1", "blkFig", "blkFigT", "workSum", "workAvg", "workCount", "workRatio", "workIs", "workRows", "workRow", "workFrom", "workFrom0", "workF", "workF0", "workOwn", "remHalf", "remBig", "remRise", "remFall", "ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown", "ntBd", "ntBw", "ntBm", "ntBq", "ntBy", "ntCd", "ntCw", "ntCm", "ntCq", "ntCy", "ntQ", "ntW"];      // nt…: what a chart notices, said (plan row F21)      // rem…: the remarkable, said (plan row AL4)      // blk…: what a living block says of itself (plan step LO2)
  var SRC = { controller: "controllers", driver: "drivers", follower: "followers", ease: "eases", when: "whens", then: "thens", block: "blocks", form: "forms", dash: "dash", deck: "deck", look: "looks", living: "livings", phrase: "phrases", idea: "ideas", enter: "enters", follow: "follows", option: "options", out: "outs", pace: "paces", sticker: "stickers" };      // enter, follow: how a thing comes in on its step, how the things of a step follow each other (plan step ST1)
  // sticker: an operation held and dropped on a chart (plan step TD4; PORTAL.stickers.IDS)
  // out: what the things outside the step chosen do (plan step ST4: Trail, Build up); pace: a strip's pace (a step's seconds, its note, Play by itself)
  var ID = /^[a-z]+:[a-z0-9-]{1,30}$/, ACT = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STEP = /^[A-Za-z0-9-]{1,12}$/;
  var THING = { shape: "block:shape", text: "block:text", pic: "block:pic", icon: "block:icon", table: "block:table", chart: "block:chart", ctl: "block:ctl", logo: "block:logo", blk: "block:blk" };
  var DATA_KINDS = ["controller", "form", "dash", "living"];           // the kinds the library pairs with the data they need, and the suggestions offer (a living block: step L4)
  var SAMPLE_ID = "o0000001", CTL_ID = "o0000002", OTHER_ID = "o0000003";
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function text(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function up(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  // ---- the cleaner
  function clean(d, data) {
    if (!isObj(d) || typeof d.id !== "string" || !ID.test(d.id)) return null;
    var kind = d.id.split(":")[0]; if (KINDS.indexOf(kind) < 0 || (d.kind != null && d.kind !== kind)) return null;
    var out = { id: d.id, kind: kind, words: {} }, w = isObj(d.words) ? d.words : {}, ok = true;
    LANGS.forEach(function (l) {
      var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 80); if (!name) { ok = false; return; }
      out.words[l] = { name: name, syn: (Array.isArray(x.syn) ? x.syn : []).map(function (s) { return text(s, 40); }).filter(Boolean).slice(0, 12), say: text(x.say, 120) || name.toLowerCase() };
      if (text(x.sayd, 120)) out.words[l].sayd = text(x.sayd, 120);    // the same clause where the thing is a dashboard's tile (plan step OL-3d: a dashboard opens, a slide comes in)
      if (text(x.line, 140)) out.words[l].line = text(x.line, 140);    // the line under its name on a gallery's card (plan step SG1)
    });
    if (!ok) return null;
    var dk = isObj(data) ? data : null, isData = function (k) { return typeof k === "string" && (!dk || Object.prototype.hasOwnProperty.call(dk, k)); };
    if (isObj(d.needs)) {
      var n = {}, a = (Array.isArray(d.needs.data) ? d.needs.data : []).filter(isData), b = (Array.isArray(d.needs.any) ? d.needs.any : []).filter(isData);
      var th = (Array.isArray(d.needs.thing) ? d.needs.thing : []).filter(function (t) { return t === "*" || (typeof t === "string" && /^block:[a-z0-9-]+$/.test(t)); });
      if (a.length) n.data = a.slice(0, 6); if (b.length) n.any = b.slice(0, 6); if (th.length) n.thing = th.slice(0, 12);
      if (n.data || n.any || n.thing) out.needs = n;
    }
    var acts = (Array.isArray(d.acts) ? d.acts : []).filter(function (x) { return typeof x === "string" && ACT.test(x); }).slice(0, 12); if (acts.length) out.acts = acts;
    var of = Math.round(+d.offer); if (of > 0) out.offer = Math.min(3, of);
    var pv = isObj(d.preview) ? d.preview : {}, beats = (Array.isArray(pv.beats) ? pv.beats : []).filter(function (x) { return isObj(x) && BEATS.indexOf(x.a) >= 0; }).slice(0, 12).map(function (x) {
      var o = { t: Math.max(0, Math.min(20000, Math.round(+x.t || 0))), a: x.a };
      if (typeof x.v === "number" && isFinite(x.v)) o.v = x.v; else if (typeof x.v === "string" && text(x.v, 30)) o.v = text(x.v, 30);
      return o;
    });
    out.preview = { on: ONS.indexOf(pv.on) >= 0 ? pv.on : "slide", beats: beats.length ? beats : [{ t: 0, a: "show" }] };
    if (typeof d.step === "string" && STEP.test(d.step)) out.step = d.step;
    if (isObj(d.set)) {                                               // what taking it as an idea sets on a tile's description (plan step RG2): a few plain values
      var st = {}; Object.keys(d.set).slice(0, 6).forEach(function (k) { var v = d.set[k]; if (!/^[a-z][a-z0-9]{0,11}$/.test(k)) return; if (typeof v === "boolean" || (typeof v === "number" && isFinite(v))) st[k] = v; else if (text(v, 40)) st[k] = text(v, 40); });
      if (Object.keys(st).length) out.set = st;
    }
    if (GALS.indexOf(d.gal) >= 0) out.gal = d.gal;                    // a card of that gallery besides those its kind gives (plan step SG1)
    return out;
  }
  // ---- the galleries' cards (plan step SG1; the owner's observation 175: "like Living blocks with the preview, and then you select
  // that"): the Steps window and the Controllers window list their cards from the descriptions alone, so a capability described later
  // is a card with no code changed. A gallery takes the kinds GALLERY names, in that order (a kind's cards in the register's order), then
  // any description that says `gal`.
  //   gallery(reg, which, lang) -> [{ id, kind, key, name, line, syn, preview, step }]
  var GALS = ["steps", "controllers"], GALLERY = { steps: ["block:steps", "enter", "follow", "out", "pace"], controllers: ["controller"] };
  function gallery(reg, which, lang) {
    var caps = R(reg).caps, want = GALLERY[which] || [], out = [], seen = {}, l = LANGS.indexOf(lang) >= 0 ? lang : "en";
    function put(c) { if (seen[c.id]) return; seen[c.id] = 1; var w = c.words[l] || c.words.en; out.push({ id: c.id, kind: c.kind, key: c.id.slice(c.id.indexOf(":") + 1), name: w.name, line: w.line || up(w.say), syn: w.syn.slice(), preview: copy(c.preview), step: c.step || "" }); }
    want.forEach(function (k) { caps.forEach(function (c) { if (k.indexOf(":") > 0 ? c.id === k : c.kind === k) put(c); }); });
    caps.forEach(function (c) { if (c.gal === which) put(c); });
    return out;
  }
  function cleanAll(raw) {
    raw = isObj(raw) ? raw : {};
    var frames = {}, data = {}, caps = [], seen = {};
    LANGS.forEach(function (l) { var f = isObj(raw.frames) && isObj(raw.frames[l]) ? raw.frames[l] : {}; frames[l] = {}; FRAME_KEYS.forEach(function (k) { frames[l][k] = typeof f[k] === "string" ? f[k].replace(/[\u0000-\u001f<>]/g, "").slice(0, 120) : ""; }); });
    Object.keys(isObj(raw.data) ? raw.data : {}).forEach(function (k) {
      var x = raw.data[k]; if (!/^[a-z]{1,20}$/.test(k) || !isObj(x)) return;
      var o = { w: Math.max(0, Math.min(9, Math.round(+x.w || 0))) }; LANGS.forEach(function (l) { o[l] = text(x[l], 60) || k; }); data[k] = o;
    });
    (Array.isArray(raw.caps) ? raw.caps : []).forEach(function (d) { var c = clean(d, data); if (c && !seen[c.id]) { seen[c.id] = 1; caps.push(c); } });
    var phrase = {};                                                  // the phrase box's small words (plan step L6): lists of plain words per language and role
    LANGS.forEach(function (l) { var f = isObj(raw.phrase) && isObj(raw.phrase[l]) ? raw.phrase[l] : {}; phrase[l] = {}; PHRASE_KEYS.forEach(function (k) { phrase[l][k] = (Array.isArray(f[k]) ? f[k] : []).map(function (x) { return text(x, 30); }).filter(Boolean).slice(0, 40); }); });
    return { frames: frames, data: data, caps: caps, phrase: phrase };
  }
  // the register's words stand in register-json-sentence-patterns-names.js: the frames of its sentences, the kinds of data, the phrase box's small words. The register is whole again before it is cleaned
  function whole(raw) { var W = P.cutRegisterJsonSentencePatternsNames; return isObj(raw) ? Object.assign({ frames: W.REGISTER_FRAMES, data: W.REGISTER_DATA, phrase: W.REGISTER_PHRASE }, raw) : raw; }
  function take(raw) { P.register.reg = cleanAll(whole(raw)); if (P.core && P.core.take) P.core.take(isObj(raw) ? raw.core : null);      // the core engine's one table stands beside the descriptions (plan step OL0)
    return P.register.reg; }
  function R(reg) { return reg || P.register.reg || cleanAll({}); }
  function byId(reg) { var m = {}; R(reg).caps.forEach(function (c) { m[c.id] = c; }); return m; }

  // ---- the guard: the code's lists against the descriptions
  function expected(src) {
    src = isObj(src) ? src : {}; var out = [];
    KINDS.forEach(function (k) { (Array.isArray(src[SRC[k]]) ? src[SRC[k]] : []).forEach(function (x) { var id = k + ":" + x; if (out.indexOf(id) < 0) out.push(id); }); });
    return out;
  }
  function guard(reg, src) {
    var want = expected(src), have = R(reg).caps.map(function (c) { return c.id; });
    return { none: want.filter(function (id) { return have.indexOf(id) < 0; }), stray: have.filter(function (id) { return want.indexOf(id) < 0; }) };
  }
  function words(id, lang, reg) { var c = byId(reg)[id]; return c ? c.words[LANGS.indexOf(lang) >= 0 ? lang : "en"] : null; }

  // ---- what the engines accept (never a rule of the register's own)
  function sample(kind) {
    var q = { k: kind, id: SAMPLE_ID, x: 1, y: 1, w: 2, h: 1 };
    if (kind === "text") q.paras = [{ t: "120 clients" }];
    if (kind === "chart") q.kpi = { m: "x" };
    if (kind === "blk") q.bk = "race";                                 // a living block (step L4)
    return q;
  }
  var CANVAS = ["shape", "text", "pic", "icon", "table", "chart", "blk"];
  function moOk(by, p, kind) {
    var M = P.motion; if (!M) return false;
    var q = sample(kind), f = M.dflt(p, q, {}); if (!f || !by) return false;
    var m = M.clean({ by: by, f: [f] }, kind, { figure: true, chart: kind === "chart", breathe: kind === "shape" });
    return !!m && m.f.length === 1;
  }
  function rcOk(w, t, kind) {
    var RC = P.recipes; if (!RC) return false;
    var q = sample(kind), r = RC.first(w, t, q, { ctl: CTL_ID, of: OTHER_ID, after: "r1", things: [OTHER_ID], look: "k2" }); if (!r) return false;      // "Goes to look" names a look (step L3)
    r.id = "r2"; var c = RC.clean([r], kind, { id: SAMPLE_ID, figure: kind === "text" });
    return !!c && c.length === 1;
  }
  function acts(a, b) { return !!a && (a.acts || []).some(function (x) { return x === b.id || x === b.kind + ":*"; }); }
  function moverBy(c) { var M = P.motion; return !M ? null : c.kind === "controller" ? M.by("ctl", CTL_ID) : M.by(c.id.split(":")[1]); }

  // ---- the library: every valid combination, made from the descriptions
  function join(list, f) { return list.length < 2 ? list.join("") : list.slice(0, -1).join(f.sep) + f.and + list[list.length - 1]; }
  function fill(frame, map) { return String(frame || "").replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : ""; }).replace(/\s+/g, " ").replace(/ ([.,])/g, "$1").trim(); }
  function mix(a, b, f) { var o = {}; LANGS.forEach(function (l) { o[l] = f(l); }); return o; }
  function bag(cs) { return mix(null, null, function (l) { var w = []; cs.forEach(function (c) { [c.words[l].name].concat(c.words[l].syn).forEach(function (x) { if (w.indexOf(x) < 0) w.push(x); }); }); return w; }); }
  function beats(a, b) {
    var A = a.preview.beats, end = A.length ? A[A.length - 1].t + 300 : 0;
    return { on: a.preview.on === "dashboard" || b.preview.on === "dashboard" ? "dashboard" : a.preview.on, beats: A.concat(b.preview.beats.map(function (x) { var y = copy(x); y.t += end; return y; })).slice(0, 12) };
  }
  function ctlSay(c, l, f, nm) { return nm ? fill(f.ctl, { ctl: c.words[l].say, nm: nm }) : fill(f.ctl0, { ctl: c.words[l].say }); }
  // made once per register (plan step PF12): every combination is read from the descriptions and the engines' fixed rules alone, so
  // the same register (and the same list of its capabilities) gives the same library; nothing changes a library once made
  var LIBS = typeof WeakMap === "function" ? new WeakMap() : null;
  function library(reg) {
    reg = R(reg); var k = LIBS && reg && typeof reg === "object" ? LIBS.get(reg) : null; if (k && k.caps === reg.caps && k.n === (reg.caps || []).length) return k.lib;
    var lib = library0(reg); if (LIBS && reg && typeof reg === "object") LIBS.set(reg, { caps: reg.caps, n: (reg.caps || []).length, lib: lib }); return lib;
  }
  function library0(reg) {
    var out = [], F = reg.frames, caps = reg.caps, RC = P.recipes, pre = {};
    ((RC && RC.PRESETS) || []).forEach(function (p) { pre["when:" + p[0] + "+then:" + p[1]] = 1; });
    var movers = caps.filter(function (c) { return (c.kind === "driver" && c.id !== "driver:ctl") || c.kind === "controller"; });
    var followers = caps.filter(function (c) { return c.kind === "follower"; });
    movers.forEach(function (a) { followers.forEach(function (b) {
      if (!acts(a, b)) return; var by = moverBy(a), p = b.id.split(":")[1];
      var on = CANVAS.filter(function (k) { return moOk(by, p, k); }).map(function (k) { return THING[k]; }); if (!on.length) return;
      out.push({ id: a.id + "+" + b.id, kind: "motion", of: [a.id, b.id], on: on,
        name: mix(a, b, function (l) { return up(fill(F[l].libMo, { does: b.words[l].say, by: a.kind === "controller" ? ctlSay(a, l, F[l]) : a.words[l].say })); }), words: bag([a, b]), preview: beats(a, b) });
    }); });
    var whens = caps.filter(function (c) { return c.kind === "when"; }), thens = caps.filter(function (c) { return c.kind === "then"; });
    whens.forEach(function (a) { thens.forEach(function (b) {
      if (!acts(a, b)) return; var w = a.id.split(":")[1], t = b.id.split(":")[1];
      var on = CANVAS.filter(function (k) { return rcOk(w, t, k); }).map(function (k) { return THING[k]; }); if (!on.length) return;
      var e = { id: a.id + "+" + b.id, kind: "recipe", of: [a.id, b.id], on: on,
        name: mix(a, b, function (l) { return up(fill(F[l].libRc, { when: a.words[l].say, then: b.words[l].say })); }), words: bag([a, b]), preview: beats(a, b) };
      if (pre[e.id]) e.preset = 1; out.push(e);
    }); });
    caps.forEach(function (c) {
      if (DATA_KINDS.indexOf(c.kind) < 0 || !c.needs || !(c.needs.data || c.needs.any)) return;
      var all = c.needs.data || [], alts = c.needs.any ? c.needs.any.map(function (x) { return all.concat([x]); }) : [all];
      alts.forEach(function (ds) {
        out.push({ id: c.id + "+" + ds.join("+"), kind: "data", of: [c.id], needs: ds.slice(), on: [], name: mix(c, null, function (l) { return up(fill(F[l].libData, { block: c.words[l].name, data: join(ds.map(function (d) { return reg.data[d] ? reg.data[d][l] : d; }), F[l]) })); }),
          words: bag([c]), preview: copy(c.preview) });
      });
    });
    return out;
  }

  // ---- the sentence (idea 3): a thing in words, each word one of a short list, and back
  function figOf(q) { var M = P.motion; return !!M && M.figAt(q) >= 0; }
  function ctlsOf(o) { return ((o && o.objs) || []).filter(function (x) { return isObj(x) && x.k === "ctl" && typeof x.id === "string"; }); }
  // a clause as the place says it (`o.dash`: the thing is a dashboard's tile, which opens and is scrolled, where a slide comes in)
  function sayOf(c, l, o) { var w = c.words[l]; return (o && o.dash && w.sayd) || w.say; }
  function sentence(q, o) {
    o = o || {}; var reg = R(o.reg), l = LANGS.indexOf(o.lang) >= 0 ? o.lang : "en", F = reg.frames[l], C = byId(reg), lines = [];
    var tc = C[THING[q && q.k]]; if (!isObj(q) || !tc) return { lines: [], text: "" };
    var thing = { part: "thing", id: tc.id, t: tc.words[l].say };
    function seg(frame, map) {
      var out = [], re = /\{(\w+)\}/g, m, at = 0, s = String(frame || "");
      function lit(x) { if (x) out.push({ t: x }); }
      while ((m = re.exec(s))) { lit(s.slice(at, m.index)); var v = map[m[1]]; (Array.isArray(v) ? v : v ? [v] : []).forEach(function (x) { out.push(x); }); at = re.lastIndex; }
      lit(s.slice(at));
      for (var i = 0; i < out.length; i++) if (out[i].t) { out[i] = Object.assign({}, out[i], { t: up(out[i].t) }); break; }
      return out;
    }
    if (isObj(q.mo) && q.mo.by && Array.isArray(q.mo.f) && q.mo.f.length) {
      var m = q.mo, by;
      if (m.by.d === "ctl") {
        var cq = ctlsOf(o).filter(function (x) { return x.id === m.by.id; })[0], cc = cq && C["controller:" + cq.ck];
        by = cc ? { part: "by", id: cc.id, ref: cq.id, t: ctlSay(cc, l, F, cq.nm) } : C["driver:ctl"] ? { part: "by", id: "driver:ctl", t: C["driver:ctl"].words[l].say } : null;
      } else { var key = m.by.d === "ptr" ? "ptr-" + m.by.on : m.by.d === "clock" ? "clock-" + m.by.at : m.by.d === "scroll" ? "scroll" : "time-" + m.by.how, dc = C["driver:" + key]; by = dc ? { part: "by", id: dc.id, t: sayOf(dc, l, o) } : null; }
      var fs = []; m.f.forEach(function (f, i) { var fc = C["follower:" + f.p]; if (!fc) return; if (fs.length) fs.push({ t: i === m.f.length - 1 ? F.and : F.sep }); fs.push({ part: "f:" + i, id: fc.id, t: fc.words[l].say }); });
      var ec = C["ease:" + (m.ease || "soft")];
      if (by && fs.length) lines.push(seg(F.mo, { thing: thing, does: fs, ease: ec ? { part: "ease", id: ec.id, t: ec.words[l].say } : null, by: by }));
    }
    (Array.isArray(q.rc) ? q.rc : []).forEach(function (r) {
      if (!isObj(r)) return; var wc = C["when:" + r.w], tc2 = C["then:" + r.t]; if (!wc || !tc2) return;
      lines.push(seg(F.rc, { when: { part: "when:" + r.id, id: wc.id, t: sayOf(wc, l, o) }, thing: thing, then: { part: "then:" + r.id, id: tc2.id, t: tc2.words[l].say } }));
    });
    return { lines: lines, text: lines.map(function (ln) { return ln.map(function (x) { return x.t; }).join(""); }).join(" ") };
  }
  function choose(q, part, c, o) {
    o = o || {}; if (!isObj(q) || typeof part !== "string") return null;
    var id = typeof c === "string" ? c : isObj(c) ? c.id : "", ref = isObj(c) ? c.ref : null, M = P.motion, RC = P.recipes, key = String(id).split(":")[1] || "";
    var opt = { figure: figOf(q), chart: q.k === "chart" && isObj(q.kpi), breathe: q.k === "shape" && !!(P.canvas && P.canvas.own && P.canvas.own.breathes(q.p)) }, r2 = copy(q);
    if (part === "by" || part === "ease" || /^f:\d+$/.test(part)) {
      if (!M || !isObj(q.mo)) return null; var m = copy(q.mo);
      if (part === "by") {
        var by = null;
        if (/^controller:/.test(id)) { var cq = ctlsOf(o).filter(function (x) { return (ref ? x.id === ref : true) && x.ck === key; })[0]; if (cq) by = M.by("ctl", cq.id); }
        else if (/^driver:/.test(id) && key !== "ctl") by = M.by(key);
        if (!by) return null; m.by = by;
      } else if (part === "ease") { if (!/^ease:/.test(id) || M.EASES.indexOf(key) < 0) return null; if (key === "soft") delete m.ease; else m.ease = key; }
      else { var i = +part.slice(2); if (!/^follower:/.test(id) || !m.f[i]) return null; var f = M.dflt(key, q, o); if (!f) return null; m.f[i] = f; }
      var cm = M.clean(m, q.k, opt); if (!cm || cm.f.length !== m.f.length) return null;
      r2.mo = cm; return r2;
    }
    var mm = /^(when|then):(r[1-9])$/.exec(part); if (!mm || !RC || !Array.isArray(q.rc)) return null;
    var at = -1; q.rc.forEach(function (x, i) { if (isObj(x) && x.id === mm[2]) at = i; }); if (at < 0 || id.split(":")[0] !== mm[1]) return null;
    var old = q.rc[at], w = mm[1] === "when" ? key : old.w, t = mm[1] === "then" ? key : old.t, ctl0 = ctlsOf(o)[0];
    var nr = RC.first(w, t, q, { ctl: old.ctl || (ctl0 && ctl0.id), of: old.of || o.of, after: old.after || o.after, things: old.things || o.things, "do": old["do"], look: old.lk || o.look });
    if (!nr) return null; nr.id = old.id;
    var rc = q.rc.slice(); rc[at] = nr; var cr = RC.clean(rc, q.k, { id: q.id, figure: figOf(q) }); if (!cr || cr.length !== rc.length) return null;
    r2.rc = cr; return r2;
  }
  function choices(q, part, o) {
    o = o || {}; var reg = R(o.reg), l = LANGS.indexOf(o.lang) >= 0 ? o.lang : "en", F = reg.frames[l], out = [];
    var kind = part === "by" ? null : part === "ease" ? "ease" : /^f:/.test(part) ? "follower" : /^when:/.test(part) ? "when" : /^then:/.test(part) ? "then" : "";
    reg.caps.forEach(function (c) {
      if (part === "by") {
        if (c.kind === "driver" && c.id !== "driver:ctl" && choose(q, part, c.id, o)) out.push({ id: c.id, t: sayOf(c, l, o) });
        if (c.kind === "controller") ctlsOf(o).filter(function (x) { return x.ck === c.id.split(":")[1]; }).forEach(function (x) { if (choose(q, part, { id: c.id, ref: x.id }, o)) out.push({ id: c.id, ref: x.id, t: ctlSay(c, l, F, x.nm) }); });
        return;
      }
      if (c.kind === kind && choose(q, part, c.id, o)) out.push({ id: c.id, t: sayOf(c, l, o) });
    });
    return out;
  }

  // ---- the suggestion rules (idea 5): from what a file's data holds, by fixed rules from the descriptions' needs
  function rules(reg) {
    reg = R(reg); var W = function (d) { return reg.data[d] ? reg.data[d].w : 0; };
    return reg.caps.filter(function (c) { return DATA_KINDS.indexOf(c.kind) >= 0 && c.needs && (c.needs.data || c.needs.any); }).map(function (c) {
      var all = c.needs.data || [], any = c.needs.any || [];
      return { id: c.id, all: all.slice(), any: any.slice(), w: 10 * (all.reduce(function (s, d) { return s + W(d); }, 0) + any.reduce(function (s, d) { return Math.max(s, W(d)); }, 0)) + (c.offer || 0) };
    });
  }
  function holds(shape) {
    shape = isObj(shape) ? shape : {}; var h = {}, n = +shape.measures || 0;
    if (n >= 1) h.measure = 1; if (n >= 2) h.two = 1;
    ["month", "grouping", "countries", "target", "range", "figure", "stages", "levels"].forEach(function (k) { var v = shape[k] != null ? shape[k] : shape[k + "s"]; if (v && +v !== 0) h[k] = 1; });
    return h;
  }
  function suggest(shape, o) {
    o = o || {}; var reg = R(o.reg), l = LANGS.indexOf(o.lang) >= 0 ? o.lang : "en", F = reg.frames[l], h = holds(shape), C = byId(reg), out = [];
    rules(reg).forEach(function (r, i) {
      if (!r.all.every(function (d) { return h[d]; })) return;
      var got = r.any.filter(function (d) { return h[d]; }); if (r.any.length && !got.length) return;
      var ds = r.all.concat(got.slice(0, 1)).sort(function (a, b) { return ((reg.data[b] || {}).w || 0) - ((reg.data[a] || {}).w || 0); }), c = C[r.id];
      out.push({ id: r.id, name: c.words[l].name, why: fill(F.why, { data: join(ds.map(function (d) { return reg.data[d] ? reg.data[d][l] : d; }), F), name: c.words[l].name }), w: r.w, i: i });
    });
    out.sort(function (a, b) { return b.w - a.w || a.i - b.i; });
    return out.map(function (x) { return { id: x.id, name: x.name, why: x.why, w: x.w }; });
  }

  // ---- the library searched by its words (each word of the text that meets a name or a synonym counts once)
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " "); }
  function find(q, o) {
    o = o || {}; var l = LANGS.indexOf(o.lang) >= 0 ? o.lang : "en", ws = fold(q).split(" ").filter(function (w) { return w.length > 2; }), lib = o.lib || library(o.reg), out = [];
    if (!ws.length) return [];
    lib.forEach(function (e, i) {
      var nm = " " + fold(e.name[l]) + " ", hay = " " + fold(e.words[l].join(" ")) + " ", n = 0;
      ws.forEach(function (w) { if (nm.indexOf(" " + w) >= 0) n += 2; else if (hay.indexOf(" " + w) >= 0) n++; });      // a word of its name counts twice a synonym
      if (n) out.push({ e: e, n: n, i: i });
    });
    out.sort(function (a, b) { return b.n - a.n || a.i - b.i; });
    return out.map(function (x) { return x.e; });
  }

  P.register = { GALS: GALS, GALLERY: GALLERY, gallery: gallery, KINDS: KINDS, DATA: DATA_KINDS, BEATS: BEATS, SRC: SRC, LANGS: LANGS, THING: THING, reg: null, clean: clean, cleanAll: cleanAll, take: take, expected: expected, guard: guard,
    words: words, library: library, sentence: sentence, choices: choices, choose: choose, rules: rules, holds: holds, suggest: suggest, find: find };
})();
