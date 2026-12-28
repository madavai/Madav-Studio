// Ideas offered without annoying (PORTAL.ideas; plan step RG2 of docs/plan-editor.md, section 17; the owner's observations 156 and
// 157: "A very user-friendly way of giving this option to the user without annoying him. At the moment the data is loaded, or the
// moment the dashboard is created, a tile is added. The user should get this in some kind of way where he can pick and choose, see the
// preview, and then cancel it out and continue the regular way"; chosen: "Marker on tile", "Top 3, 'more' for the rest", the preview
// "On the real tile"). The pure rules. Values in, values out: no page, no screen, no element, no store, no clock and no browser call;
// the same values with the same register always give the same ideas.
//
// Every idea is made from the register (templates/register.json, PORTAL.register: its suggestion rules, its library, its sentences):
// nothing here lists a chart form, a recipe or a motion. A capability described later appears among the ideas with no line changed
// here. What an idea changes is asked of the engines that own the values (the motion engine, the recipes, the page's own rule for a
// description, handed in as `o.ok`), never decided here; the preview and Apply ask the same rule (`tileTo`, `thingTo`), so what was
// previewed is what is applied, and Undo gives back the values as they stood.
//
// An idea (values): { id, kind: "data" | "motion" | "recipe", of: [capability ids], name, why, says (the reason in short, beside its name), w }
//   id: a capability's ("form:map", "dash:whatif") or a combination of the library ("when:over+then:grow")
// What a place knows of its data (values, handed in by the screen): about { measures: [[key, label]], dims: [[key, label]] (groupings,
//   never the months), months: how many, ctry: the key of its column of countries or "",
//   forms: [[key, label]] (the forms that can show the tile as it is; the sentence's short list) }
//
//   CAPS                          what RG2 itself adds, described in the register as kind "idea": the marker, the list, the sentence
//   STATES, cleanKept(raw)        what is kept per place and tile or thing: { <place>: { <id>: "new" | "seen" | "off" } }, cleaned
//   meet(kept, place, ids, why)   the tiles or things of a place as they stand now -> kept. why "made" (data was loaded, a dashboard
//                                 was made): every one is new but those dismissed; else: a place met for the first time is known
//                                 quietly (no marker), one added to a known place is new; one that is not there now stays known
//   mark(kept, place, id, state)  looked at ("seen"), dismissed ("off"), or offered again ("new")
//   shown(kept, place, ids, o)    which of them carry the marker (o.one: the newest alone, a slide's rule)
//   shape(d, about)               what a tile's data holds, as the register's suggestion rules read it
//   forTile(d, about, o)          a tile's ideas, ranked, each with its reason (o: { reg, lang, kinds, ok(wish) -> description | null })
//   tileTo(d, id, about, o)       the tile's description with that idea applied, or null
//   forThing(q, o)                a slide's thing's ideas, ranked (o: { reg, lang, objs: the slide's things, lib, about, ok, look })
//   thingTo(q, id, o)             -> { q: the thing changed, add: a controller to place with it | null } or null
//   top(list, n)                  -> { top: the first n (3), rest }
//   find(text, list, o)           the ideas searched by meaning: -> { list, not: [words that met nothing] }; the words folded and
//                                 stemmed by the phrase box's own rule (PORTAL.phrase.stem), names and synonyms in three languages
//   tileSentence(d, about, o), tileChoices(d, part, about, o), tileChoose(d, part, c, about, o)   a tile in one sentence, each word
//                                 one of a short list, and back (a thing's sentence is the register's own: sentence, choices, choose)
// tools/check-ideas.mjs checks them (a capability added to a test copy of the register appears among the ideas); run by tests/test_ideas.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var CAPS = ["marker", "list", "sentence"], STATES = ["new", "seen", "off"], LANGS = ["en", "fr", "es"];
  var LIM = { places: 80, ids: 240, top: 3 }, PLACE = /^[\w:.|-]{1,80}$/, ID = /^[\w-]{1,40}$/;
  var KEEP = 5;                                                        // an idea that keeps the tile's own groupings stands a little before one that changes them
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function J(v) { return JSON.stringify(v); }
  function up(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function REG(o) { return (o && o.reg) || (P.register && P.register.reg) || { caps: [], frames: {}, data: {} }; }
  function langOf(o) { return o && LANGS.indexOf(o.lang) >= 0 ? o.lang : "en"; }
  function fill(frame, map) { return String(frame || "").replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : ""; }).replace(/\s+/g, " ").replace(/ ([.,])/g, "$1").trim(); }
  function capOf(reg, id) { for (var i = 0; i < reg.caps.length; i++) if (reg.caps[i].id === id) return reg.caps[i]; return null; }
  function keysOf(pairs) { return (Array.isArray(pairs) ? pairs : []).map(function (p) { return Array.isArray(p) ? String(p[0]) : String(p); }); }
  function wordOf(pairs, k) { var x = (Array.isArray(pairs) ? pairs : []).filter(function (p) { return Array.isArray(p) && String(p[0]) === String(k); })[0]; return x ? String(x[1]) : ""; }

  // ---- what is kept: per place, per tile or thing
  function cleanKept(raw) {
    var out = {}, n = 0;
    Object.keys(isObj(raw) ? raw : {}).forEach(function (p) {
      if (!PLACE.test(p) || !isObj(raw[p]) || n >= LIM.places) return; var o = {}, m = 0;
      Object.keys(raw[p]).forEach(function (id) { if (ID.test(id) && STATES.indexOf(raw[p][id]) >= 0 && m < LIM.ids) { o[id] = raw[p][id]; m++; } });
      out[p] = o; n++;
    });
    return out;
  }
  function meet(kept, place, ids, why) {
    var out = cleanKept(kept); if (!PLACE.test(String(place))) return out;
    var was = out[place], now = {}, here = (Array.isArray(ids) ? ids : []).map(String).filter(function (id) { return ID.test(id); }).slice(0, LIM.ids);
    // what is not there now stays known (another saved view of the page, another tab, an Undo may show it again), the oldest dropped at the limit
    Object.keys(was || {}).filter(function (id) { return here.indexOf(id) < 0; }).slice(-(LIM.ids - here.length) || LIM.ids).forEach(function (id) { if (here.length < LIM.ids) now[id] = was[id]; });
    here.forEach(function (id) {
      var s = was ? was[id] : "";
      if (why === "made") now[id] = s === "off" ? "off" : "new";
      else now[id] = s || (was ? "new" : "seen");
    });
    if (!was && Object.keys(out).length >= LIM.places) delete out[Object.keys(out)[0]];
    out[place] = now; return out;
  }
  function mark(kept, place, id, state) {
    var out = cleanKept(kept); if (!PLACE.test(String(place)) || !ID.test(String(id)) || STATES.indexOf(state) < 0) return out;
    out[place] = out[place] || {}; out[place][id] = state; return out;
  }
  function stateOf(kept, place, id) { return (isObj(kept) && isObj(kept[place]) && kept[place][id]) || ""; }
  function shown(kept, place, ids, o) {
    var list = (Array.isArray(ids) ? ids : []).filter(function (id) { return stateOf(kept, place, id) === "new"; });
    return o && o.one ? list.slice(-1) : list;
  }

  // ---- a tile's ideas: the register's suggestion rules on what its data holds, each tried by the page's own rule
  function shape(d, about) {
    about = isObj(about) ? about : {}; d = isObj(d) ? d : {};
    return { measures: keysOf(about.measures).length, month: (+about.months || 0) > 1 ? 1 : 0, grouping: keysOf(about.dims).length ? 1 : 0, countries: about.ctry ? 1 : 0,
      target: d.target != null && d.target !== "" ? 1 : 0 };
  }
  // the descriptions an idea would give, in the order they are tried: its groupings as the tile has them where that meets what the
  // capability needs, else the data's own (the column of countries, the months, the first grouping)
  function wishes(d, cap, about) {
    var kind = cap.kind, key = cap.id.split(":")[1], out = [];
    // a living block (plan step LD1; the owner's observation 161): the tile's own measure by its own grouping, asked of the blocks' rule
    // (`wish`: the months where the block plays through them, the countries for the map); the tile becomes one holding the block
    if (kind === "living") {
      var BL = P.blocks; if (!BL || !BL.wish) return [];
      var m0 = String(d.m || ""), gs = (Array.isArray(d.dims) ? d.dims : []).map(String).concat(d.split ? [String(d.split)] : []).filter(function (k) { return k !== "month"; });
      var first = function (pairs, keys) { pairs = (Array.isArray(pairs) ? pairs : []).filter(Array.isArray); return pairs.filter(function (p) { return keys.indexOf(String(p[0])) >= 0; }).concat(pairs.filter(function (p) { return keys.indexOf(String(p[0])) < 0; })); };
      var dimsA = first(about.dims, gs).filter(function (p) { return p[0] !== "month"; }); if ((+about.months || 0) > 1) dimsA.push(["month", "Month"]);
      var w0 = BL.wish(key, { measures: first(about.measures, [m0]), dims: dimsA }); if (!w0) return [];
      if (isObj(d.f) && Object.keys(d.f).length) w0.f = copy(d.f);
      return [{ form: "text", kind: "block", title: d.title || "", bk: { bk: key, kpi: w0 } }];
    }
    if (kind !== "form") { if (!isObj(cap.set)) return []; var base = copy(d); Object.keys(cap.set).forEach(function (k) { base[k] = cap.set[k]; }); return [base]; }      // the copy made where it is used (plan step PF12)
    var n = cap.needs || {}, all = (n.data || []).slice(), any = n.any || [], ms = keysOf(about.measures), ds = keysOf(about.dims).filter(function (k) { return k !== "month" && k !== about.ctry; });
    var own = (Array.isArray(d.dims) ? d.dims : []).map(String), ownG = own.filter(function (k) { return k !== "month"; })[0] || (d.split && d.split !== "month" ? String(d.split) : ""), g = ownG || ds[0] || about.ctry || "";
    var hasM = (+about.months || 0) > 1;
    function make(dims, split) { var w = copy(d); w.form = key; w.dims = dims; if (split) w.split = split; else delete w.split; if (J(dims) !== J(own) || (split || "") !== (d.split || "")) delete w.title; if (all.indexOf("two") >= 0 && ms.length > 1 && !w.m2) w.m2 = ms.filter(function (k) { return k !== w.m; })[0]; return w; }
    var same = make(own.slice(), d.split || "");
    if (all.indexOf("countries") >= 0) { if (about.ctry) out.push(make([about.ctry], "")); return out; }
    var wantG = all.indexOf("grouping") >= 0, wantM = all.indexOf("month") >= 0;
    if (!wantG && !wantM && any.length) { out.push(same); if (any.indexOf("month") >= 0 && hasM) out.push(make(["month"], "")); if (any.indexOf("grouping") >= 0 && g) out.push(make([g], "")); return out; }
    if (wantG && wantM) { if (g && hasM) { out.push(make(["month"], g)); out.push(make([g], "month")); } return out; }
    if (wantM) { if (hasM) { if (own[0] === "month") out.push(same); out.push(make(["month"], "")); } return out; }
    if (wantG) { if (own.length && own[0] !== "month") out.push(same); if (g) out.push(make([g], "")); return out; }
    out.push(make([], "")); return out;
  }
  function tryOk(o, w) { var ok = o && typeof o.ok === "function" ? o.ok : null; if (!ok) return w; var r = null; try { r = ok(copy(w)); } catch (e) { r = null; } return isObj(r) ? r : null; }
  function tileTo(d, id, about, o) {
    var reg = REG(o), cap = capOf(reg, id); if (!isObj(d) || !cap) return null; about = isObj(about) ? about : {};
    var ws = wishes(d, cap, about), jd = ws.length ? J(d) : "";      // the tile's own text written once (plan step PF12)
    for (var i = 0; i < ws.length; i++) {
      var r = tryOk(o, ws[i]); if (!r || J(r) === jd) continue;
      if (cap.kind !== "form" && cap.kind !== "living" && isObj(cap.set) && !Object.keys(cap.set).every(function (k) { return J(r[k]) === J(cap.set[k]); })) continue;      // the page's rule dropped it
      if (cap.kind === "living") { if (r.kind === "block" && isObj(r.bk) && r.bk.bk === cap.id.split(":")[1]) return r; continue; }
      if (cap.kind === "form" && r.form !== cap.id.split(":")[1]) continue;
      return r;
    }
    return null;
  }
  function forTile(d, about, o) {
    o = o || {}; var reg = REG(o), l = langOf(o), kinds = Array.isArray(o.kinds) ? o.kinds : ["form", "dash"], out = []; if (!isObj(d) || !P.register) return out;
    about = isObj(about) ? about : {};
    var sh = shape(d, about), held = P.register.holds(sh), needs = {}, F = (reg.frames || {})[l] || {};
    P.register.rules(reg).forEach(function (r) { needs[r.id] = r.all.concat(r.any.filter(function (k) { return held[k]; }).slice(0, 1)); });
    P.register.suggest(sh, { reg: reg, lang: l }).forEach(function (s, i) {
      var cap = capOf(reg, s.id); if (!cap || kinds.indexOf(cap.kind) < 0 || s.id === "form:" + d.form) return;
      if (((cap.needs || {}).data || []).indexOf("measure") < 0) return;                                  // a chart of figures, never a filter
      var to = tileTo(d, s.id, about, o); if (!to) return;
      var kept = J(to.dims || []) === J(d.dims || []) && (to.split || "") === (d.split || "");
      // beside its name the reason in short ("Your data has countries."): what it needs beyond a measure, the most telling first
      var ds = (needs[s.id] || []).filter(function (k) { return (reg.data[k] || {}).w > 0; }).sort(function (a, b) { return reg.data[b].w - reg.data[a].w; }).map(function (k) { return reg.data[k][l]; });
      if (!ds.length && reg.data.measure) ds = [reg.data.measure[l]];
      var says = ds.length && F.whyData ? fill(F.whyData, { data: ds.length < 2 ? ds.join("") : ds.slice(0, -1).join(F.sep) + F.and + ds[ds.length - 1] }) : s.why;
      out.push({ id: s.id, kind: "data", of: [s.id], name: s.name, why: s.why, says: says, w: s.w + (kept ? KEEP : 0), i: i });
    });
    out.sort(function (a, b) { return b.w - a.w || a.i - b.i; });
    return out.map(function (x) { return { id: x.id, kind: x.kind, of: x.of, name: x.name, why: x.why, says: x.says, w: x.w }; });
  }

  // ---- a slide's thing: the library's combinations that stand on its kind, each tried by the engine that owns its values
  function ctlsOf(o) { return ((o && o.objs) || []).filter(function (x) { return isObj(x) && x.k === "ctl" && typeof x.id === "string"; }); }
  function figOf(q) { var M = P.motion; return !!M && M.figAt(q) >= 0; }
  function freeRc(q) { var has = (Array.isArray(q.rc) ? q.rc : []).map(function (r) { return r && r.id; }); for (var i = 1; i <= 9; i++) if (has.indexOf("r" + i) < 0) return "r" + i; return ""; }
  function thingTo(q, id, o) {
    o = o || {}; var reg = REG(o), M = P.motion, RC = P.recipes, parts = String(id || "").split("+"); if (!isObj(q)) return null;
    if (parts.length === 1) {                                         // a chart form: the live chart's own description, by its page's rule
      if (q.k !== "chart" || !isObj(q.kpi) || !isObj(o.about)) return null;
      var to = tileTo(q.kpi, id, o.about, o); if (!to) return null; var qc = copy(q); qc.kpi = to; return { q: qc, add: null };
    }
    var a = capOf(reg, parts[0]), b = capOf(reg, parts[1]); if (!a || !b || parts.length !== 2) return null;
    var ka = parts[0].split(":")[1], kb = parts[1].split(":")[1], r2 = copy(q), opt = { figure: figOf(q), chart: q.k === "chart" && isObj(q.kpi), breathe: q.k === "shape" && !!(P.canvas && P.canvas.own && P.canvas.own.breathes(q.p)) };
    if (b.kind === "follower") {
      if (!M) return null; var by = null, add = null;
      if (a.kind === "controller") {
        var c0 = ctlsOf(o).filter(function (x) { return x.ck === ka; })[0];
        if (c0) by = M.by("ctl", c0.id); else if (o.ctlId) { by = M.by("ctl", o.ctlId); add = { k: "ctl", ck: ka, id: o.ctlId }; } else return null;
      } else if (a.kind === "driver" && ka !== "ctl") by = M.by(ka);
      var f = M.dflt(kb, q, o); if (!by || !f) return null;
      if (isObj(q.mo) && q.mo.by && J(q.mo.by) === J(by) && (q.mo.f || []).some(function (x) { return x.p === kb; })) return null;      // it does so already
      var m = M.clean({ by: by, f: [f] }, q.k, opt); if (!m || m.f.length !== 1) return null;
      r2.mo = m; return { q: r2, add: add };
    }
    if (a.kind === "when" && b.kind === "then") {
      if (!RC) return null; var rid = freeRc(q), ctl0 = ctlsOf(o)[0], others = ((o.objs) || []).filter(function (x) { return isObj(x) && x.id && x.id !== q.id && x.k !== "ctl"; }).map(function (x) { return x.id; });
      if (!rid || (Array.isArray(q.rc) ? q.rc : []).some(function (r) { return isObj(r) && r.w === ka && r.t === kb; })) return null;
      var last = (Array.isArray(q.rc) ? q.rc : []).filter(isObj).slice(-1)[0];
      var nr = RC.first(ka, kb, q, { ctl: ctl0 && ctl0.id, of: last ? q.id : "", after: last ? last.id : "", things: others.slice(0, 1), look: o.look || "" }); if (!nr) return null;
      nr.id = rid; var rc = (Array.isArray(q.rc) ? copy(q.rc) : []).concat([nr]), cr = RC.clean(rc, q.k, { id: q.id, figure: figOf(q) });
      if (!cr || cr.length !== rc.length) return null;
      r2.rc = cr; return { q: r2, add: null };
    }
    return null;
  }
  function forThing(q, o) {
    o = o || {}; var reg = REG(o), l = langOf(o), R = P.register, out = []; if (!isObj(q) || !R) return out;
    var T = R.THING[q.k], tc = T ? capOf(reg, T) : null, F = (reg.frames || {})[l] || {}; if (!tc) return out;
    var lib = o.lib || R.library(reg), RC = P.recipes, M = P.motion, pre = {}, o2 = Object.assign({}, o, { ctlId: o.ctlId || "o0000000" });
    ((RC && RC.PRESETS) || []).forEach(function (p, i) { pre["when:" + p[0] + "+then:" + p[1]] = 20 - i; });
    var mp = M && M.preset ? (M.preset(q, o) || [])[0] : null; if (mp) pre["driver:time-in+follower:" + mp.p] = 12;      // the motion engine's own preset, as the slide comes in
    var holds = { figure: figOf(q), month: q.k === "chart" && isObj(o.about) && (+o.about.months || 0) > 1, grouping: q.k === "chart" && isObj(o.about) && keysOf(o.about.dims).length > 0, range: true };
    var says = tc.words[l].say;
    lib.forEach(function (e, i) {
      if ((e.kind !== "motion" && e.kind !== "recipe") || e.on.indexOf(T) < 0) return;
      var caps = e.of.map(function (id) { return capOf(reg, id); }), need = [], off = 0, ok = true;
      caps.forEach(function (c) { if (!c) { ok = false; return; } off += c.offer || 0; if (c.kind !== "controller") ((c.needs || {}).data || []).forEach(function (k) { if (!holds[k]) ok = false; else if (need.indexOf(k) < 0) need.push(k); }); });
      if (!ok || !thingTo(q, e.id, o2)) return;
      var dw = need.reduce(function (s, k) { return s + ((reg.data[k] || {}).w || 0); }, 0), data = need.filter(function (k) { return k !== "range"; }).map(function (k) { return reg.data[k] ? reg.data[k][l] : k; });
      out.push({ id: e.id, kind: e.kind, of: e.of.slice(), name: e.name[l], why: up(data.length ? fill(F.whyHas, { thing: says, data: data.join(F.and || ", ") }) : fill(F.whyOn, { thing: says })), w: 10 * dw + off + (pre[e.id] || 0), i: i });
    });
    if (q.k === "chart" && isObj(q.kpi) && isObj(o.about)) forTile(q.kpi, o.about, Object.assign({}, o, { kinds: Array.isArray(o.kinds) ? o.kinds : ["form"] }))      /* a tile hands its own kinds (step AF-I) */.forEach(function (x, i) { out.push(Object.assign({}, x, { i: 1000 + i })); });
    out.sort(function (a, b) { return b.w - a.w || a.i - b.i; });
    return out.map(function (x) { return { id: x.id, kind: x.kind, of: x.of, name: x.name, why: x.why, says: x.says || x.why, w: x.w }; });
  }
  function top(list, n) { list = Array.isArray(list) ? list : []; n = Math.max(1, Math.round(+n || LIM.top)); return { top: list.slice(0, n), rest: list.slice(n) }; }

  // ---- the ideas searched by meaning: the phrase box's own fold and stem, names and synonyms in three languages
  function find(text, list, o) {
    o = o || {}; var reg = REG(o), l = langOf(o), PH = P.phrase, out = [], not = []; list = Array.isArray(list) ? list : [];
    if (!PH) return { list: [], not: [] };
    var skip = {}; LANGS.forEach(function (x) { var g = (reg.phrase || {})[x] || {}; Object.keys(g).filter(function (k) { return ["num", "shape", "alias"].indexOf(k) < 0; }).forEach(function (k) {      /* a shape's words (plan step SH2) are no small words of a search */ (g[k] || []).forEach(function (w) { PH.words(w).forEach(function (y) { skip[y.s] = 1; }); }); }); });
    var ws = PH.words(text).filter(function (w) { return w.s.length > 1 && !skip[w.s]; }); if (!ws.length) return { list: list.slice(), not: [] };
    function low(t) { return String(t).toLowerCase(); }
    function stems(s) { return PH.words(s).map(function (w) { return { s: w.s, t: low(w.t) }; }); }
    // a word meets a name's word by its stem (or as its beginning); the very word as written counts one more
    function hit(hay, w) { var n = 0; hay.forEach(function (h) { if (h.t === low(w.t)) n = Math.max(n, 2); else if (h.s === w.s || (w.s.length >= 3 && h.s.indexOf(w.s) === 0) || (h.s.length >= 4 && w.s.indexOf(h.s) === 0)) n = Math.max(n, 1); }); return n; }
    // of two names met alike, the one whose word is nearer the word typed comes first ("the trees": Tree map before a trend; plan step OT1)
    function near(hay, w) { var c = 0; hay.forEach(function (h) { if (h.s === w.s || (w.s.length >= 3 && h.s.indexOf(w.s) === 0) || (h.s.length >= 4 && w.s.indexOf(h.s) === 0)) c = Math.max(c, Math.min(h.s.length, w.s.length) / Math.max(h.s.length, w.s.length)); }); return c; }
    var bags = list.map(function (e) {
      var name = stems(e.name), mine = [], far = [];
      (e.of || []).forEach(function (id) { var c = capOf(reg, id); if (!c) return; LANGS.forEach(function (x) { var w = c.words[x], s = stems([w.name, w.say].concat(w.syn).join(" ")); if (x === l) mine = mine.concat(s); else far = far.concat(s); }); });
      return { name: name, mine: mine, far: far };
    });
    var met = ws.map(function () { return false; });
    list.forEach(function (e, i) {
      var n = 0, cl = 0; ws.forEach(function (w, j) { cl += near(bags[i].name, w); var a = hit(bags[i].name, w), b = hit(bags[i].mine, w), c = hit(bags[i].far, w), v = Math.max(a ? 4 + a : 0, b ? 2 + b : 0, c ? c : 0); if (v) met[j] = true; n += v; });
      if (n) out.push({ e: e, n: n, c: cl, i: i });
    });
    out.sort(function (a, b) { return b.n - a.n || b.c - a.c || a.i - b.i; });
    ws.forEach(function (w, j) { if (!met[j] && not.indexOf(w.t) < 0) not.push(w.t); });
    return { list: out.map(function (x) { return x.e; }), not: not };
  }

  // ---- a tile in one sentence (idea 3), each word one of a short list, and back
  function tileSentence(d, about, o) {
    o = o || {}; var reg = REG(o), l = langOf(o), F = (reg.frames || {})[l] || {}; if (!isObj(d) || !d.form) return { lines: [], text: "" };
    about = isObj(about) ? about : {};
    var fc = capOf(reg, "form:" + d.form), ds = (Array.isArray(d.dims) ? d.dims : []).map(String), by = ds[0] || "";
    var map = { form: { part: "form", id: "form:" + d.form, t: fc ? fc.words[l].name : wordOf(about.forms, d.form) || String(d.form) }, m: { part: "m", id: String(d.m || ""), t: wordOf(about.measures, d.m) || String(d.m || "") },
      by: by ? { part: "by", id: by, t: wordOf(about.dims, by) || wordOf(about.all, by) || by } : null };
    var frame = by ? F.tile : F.tile0, line = [], re = /\{(\w+)\}/g, m, at = 0, s = String(frame || "");
    while ((m = re.exec(s))) { if (m.index > at) line.push({ t: s.slice(at, m.index) }); if (map[m[1]]) line.push(map[m[1]]); at = re.lastIndex; }
    if (at < s.length) line.push({ t: s.slice(at) });
    return { lines: line.length ? [line] : [], text: line.map(function (x) { return x.t; }).join("") };
  }
  function tileChoose(d, part, c, about, o) {
    if (!isObj(d)) return null; var id = typeof c === "string" ? c : isObj(c) ? c.id : "", w = copy(d); about = isObj(about) ? about : {};
    if (part === "form") { if (!/^form:/.test(id)) return null; return tileTo(d, id, Object.assign({}, about), o) || (function () { w.form = id.slice(5); var r = tryOk(o, w); return r && r.form === w.form && J(r) !== J(d) ? r : null; })(); }
    if (part === "m") { if (keysOf(about.measures).indexOf(id) < 0) return null; w.m = id; if (w.m2 === id) delete w.m2; }
    else if (part === "by") { if (keysOf(about.all || about.dims).indexOf(id) < 0 || !(w.dims || []).length) return null; w.dims = [id].concat(w.dims.slice(1).filter(function (k) { return k !== id; })); if (w.split === id) delete w.split; delete w.title; }
    else return null;
    var r = tryOk(o, w); return r && J(r) !== J(d) ? r : null;
  }
  function tileChoices(d, part, about, o) {
    o = o || {}; var reg = REG(o), l = langOf(o), out = []; about = isObj(about) ? about : {};
    var list = part === "form" ? (about.forms || []).map(function (f) { var c = capOf(reg, "form:" + f[0]); return ["form:" + f[0], c ? c.words[l].name : String(f[1])]; }) : part === "m" ? about.measures || [] : part === "by" ? about.all || about.dims || [] : [];
    var now = part === "form" ? "form:" + d.form : part === "m" ? String(d.m || "") : String((d.dims || [])[0] || "");
    list.forEach(function (p) { var id = String(p[0]); if (id === now) out.push({ id: id, t: String(p[1]), on: true }); else if (tileChoose(d, part, id, about, o)) out.push({ id: id, t: String(p[1]) }); });
    return out;
  }

  P.ideas = { CAPS: CAPS, STATES: STATES, LIM: LIM, cleanKept: cleanKept, meet: meet, mark: mark, stateOf: stateOf, shown: shown, shape: shape, forTile: forTile, tileTo: tileTo,
    forThing: forThing, thingTo: thingTo, top: top, find: find, tileSentence: tileSentence, tileChoices: tileChoices, tileChoose: tileChoose };
})();
