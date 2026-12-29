  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: buttonGo, clean, defHandles, defOf, defParse, face, faceHas, faceKind, freeBoth, FTAGS, geom, HEADS, htmlDoc, htmlFrame, htmlRule,
    htmlStill, htmlStillEl, IC, newId, newStep, NUMS, obj, objs, onOf, onOval, pageFilt, PI, pin, preset, route, S4, SHADED, SHAPES, sites, spotClean,
    standIn, STARS, themeOf, wordsBox
  uses model.js: AV, bendOf, BENDS, colour, ENDS, enterClean, FACES, FITS, fmt, font, FOOT, FORMS, G, gradOf, HEAD_Z, headSize, IC_NAME, ID, int,
    isObj, joinOf, joins, KINDS, LIMITS, line, LINES, MO_K, MOVE, n, num, on, ON_DO, ON_GO, ON_K, ON_REL, ON_TAB, OUTS, PAGE, paras, PART_K, PLACES,
    PRESETS, r2, SITE_MAX, SIZES, SLIDE, SP, SPECIAL, SPOT_FS, SRC, STAMP, STEP, STEP_NT, STEP_PT, STEP_S, STEP_TMS, stepView, THEME, TILE, TILES, TO,
    WAYS, WEAR, webOf, whole, WORD_PT, words
  uses tables.js: table
  uses tabletools.js: chartPlain, LFORMS
  uses presetdefs.js: PDEFS
  uses slides.js: unfilled
  uses appears.js: appears, stepsHid
  uses guides.js: partClean
  uses window.js: WIN_K, winClean, winMove
  uses ownforms.js: ruleHas, ruleOf, tailOf
  */
  // ---- one object -------------------------------------------------------------------------------------------------------
  // id "" when its own cannot be read (the canvas gives it one); null when the object cannot be read where it stands
  // a free form's outline (round step R14): up to 256 closed runs of whole numbers, x then y, 0 to 100000 across its box, 4000
  // points in all; filled by the even-odd rule, so a run inside another is a hole
  // with its curves (round step R15): `fq` beside `fp`, one entry a run (0: closed, straight lines), else [open, then five numbers a
  // point: its kind (0 corner, 1 smooth, 2 straight), the handle that comes into it and the one that goes out, x then y, whole
  // numbers across the box from -1000000 to 1100000: a handle may reach well beyond the outline]; a segment whose two handles stand on its ends is a straight line. An entry that
  // does not fit its run is 0; no entry but 0: no `fq`
  // with its faces (plan step SH10, decision 2340): `fs` beside `fp`, one entry a run, "" or one of `FTAGS`, the format's own shades of a
  // path (lighten, lighten less, darken, darken less: SH1's tags); a run with a tag is a face of its own laid over the rest, never a hole;
  // no tag but "": no `fs`
  var FTAGS = ["lt", "ltl", "dk", "dkl"], SHADED = { lt: ["#FFFFFF", 0.4], ltl: ["#FFFFFF", 0.2], dk: ["#000000", 0.4], dkl: ["#000000", 0.2] };      // ONE rule of the shades: white or black laid over at the format's two strengths (plan step SH1)
  function freeBoth(v, w, s) {
    if (!Array.isArray(v)) return null;
    var out = [], oq = [], os = [], shaded = false, any = false, left = 4000, wq = Array.isArray(w) ? w : [], ws = Array.isArray(s) ? s : [];
    v.slice(0, 256).forEach(function (c, r) {
      if (!Array.isArray(c) || c.length < 6 || c.length % 2 || c.length / 2 > left) return;
      for (var i = 0; i < c.length; i++) if (typeof c[i] !== "number" || !isFinite(c[i])) return;
      out.push(c.map(function (v) { return Math.round(Math.max(0, Math.min(100000, v))); })); left -= c.length / 2;
      var q = wq[r], m = c.length / 2, ok = Array.isArray(q) && (q.length === 1 || q.length === 1 + 5 * m) && q.every(function (x) { return typeof x === "number" && isFinite(x); });
      if (ok && q.length === 1 && !q[0]) ok = false;
      if (ok) { any = true; oq.push(q.map(function (x, i) { return i === 0 ? (x ? 1 : 0) : (i - 1) % 5 === 0 ? (x === 1 || x === 2 ? x : 0) : Math.round(Math.max(-1000000, Math.min(1100000, x))); })); }
      else oq.push(0);
      var tg = FTAGS.indexOf(ws[r]) >= 0 && !(Array.isArray(q) && q[0]) ? ws[r] : ""; os.push(tg); if (tg) shaded = true;
    });
    return out.length ? { fp: out, fq: any ? oq : null, fs: shaded ? os : null } : null;
  }
  // a slide's own logo that is a drawing (step TH-E, observation 468): kept as it moves, only as the logo's one rule reads it again
  // (PORTAL.filelook.logoSrc; none in this copy: no drawing is kept)
  function logoOwn(src) { var F = G.PORTAL.filelook, s = F && F.logoSrc && /^data:image\/svg\+xml;base64,/.test(src) ? F.logoSrc(src) : ""; return s.length <= LIMITS.src ? s : ""; }
  function one(o, where, page, own) {
    if (!isObj(o) || typeof o.k !== "string" || !Object.prototype.hasOwnProperty.call(KINDS, o.k)) return null;
    var K = KINDS[o.k], k = o.k, sp = SPECIAL.indexOf(where) >= 0, slide = where === "slide";
    if (K.where.indexOf(where) < 0) return null;
    var q = { id: K.fixed ? k : typeof o.id === "string" && ID.test(o.id) ? o.id : "", k: k }, ok = true;
    var ln = k === "shape" && LINES.indexOf(o.p) >= 0, least = ln ? [0, 0] : K.least, j1 = ln ? joinOf(o.j1) : null, j2 = ln ? joinOf(o.j2) : null;
    ["x", "y", "w", "h"].forEach(function (f) { var v = o[f]; if (typeof v !== "number" || !isFinite(v)) { ok = false; return; } q[f] = r2(f === "x" || f === "y" ? Math.max(-30, Math.min(60, v)) : Math.max(least[f === "w" ? 0 : 1], Math.min(60, v))); });
    if (!ok || (ln && !j1 && !j2 && q.w + q.h < 0.05) || (k === "art" && q.w + q.h < 0.01)) return null;      // a line with a joined end is as long as its things stand apart: kept, however short
    if (typeof o.rot === "number" && isFinite(o.rot)) { var rt = Math.round((((o.rot % 360) + 360) % 360) * 10) / 10; if (rt && rt < 360) q.rot = rt; }
    ["fh", "fv", "lock", "hide"].forEach(function (f) { if (on(o[f])) q[f] = 1; });
    if (typeof o.g === "number" && isFinite(o.g) && o.g >= 1) q.g = Math.min(999, Math.floor(o.g));
    var nm = line(o.nm, LIMITS.nm); if (nm) q.nm = nm;                 // its own name (round step R16: the list of everything on a page renames it)
    var f = fmt(o.f, !!slide); if (f) q.f = f;
    if (q.f && q.f.pt === 96 && o.f.pt > 96 && (k === "text" || k === "shape")) q.f.pt = r2(Math.min(WORD_PT, o.f.pt));
    if (slide) {                                                      // a slide's own: where it leads, a note under it, a template's hint words
      if (typeof o.to === "string" && TO.test(o.to)) q.to = o.to;
      var memo = line(o.memo, LIMITS.memo); if (memo) q.memo = memo;
      if (on(o.ph)) q.ph = 1; if (k === "shape" && on(o.wb)) q.wb = 1;
      var l0 = isObj(o.l0) ? layFirst(o.l0) : null; if (l0) q.l0 = l0;      // where it stood before a layout moved it (step S17-Fb; PORTAL.layouts)
      // the steps of the slide's strip it shows in (step S14b): kept here as they come, the list it stands in keeps those its strip names (`objs`)
      if (k !== "steps" && Array.isArray(o.shows)) { var sh = o.shows.filter(function (x, i, a) { return typeof x === "string" && STEP.test(x) && a.indexOf(x) === i; }).slice(0, LIMITS.rowsteps); if (sh.length) q.shows = sh; }
      // how it comes in on its step and goes out after it (plan step ST1): kept only while it shows in a step (`objs`)
      if (k !== "steps" && q.shows) { var se = enterClean(o.se, k); if (se) q.se = se; }
      else if (k !== "steps" && isObj(o.se) && o.se.out) { var se9 = enterClean({ out: o.se.out, to: o.se.to, d: o.se.d, s: o.se.s }, k); if (se9) q.se = se9; }      // one that stands with the slide may go at a press (step PS1)
      if (k === "text" && on(o.hd)) q.hd = 1;      // the title of a slide opened from a file (F330): a layout gives it the title's place (PORTAL.layouts)
      if (q.shows && on(o.ap)) { q.ap = 1; if (k === "text" && on(o.pts)) q.pts = 1; }      // it waits for its step where its slide is presented, a text point by point (step PS1: `appears`)
      // the parts it points at on a step (plan step ST2): by their own words, only for a step it shows in (`objs` keeps the steps its strip names)
      if (PART_K[k] && q.shows) { var pk = partClean(o.pk, q.shows); if (pk) q.pk = pk; }
      // what a click on it does (step S14c): kept here as it comes; the list it stands in keeps the things and the step it names only
      // while they stand there (`objs`)
      if (ON_K[k]) { var oc = onOf(o.on); if (oc) q.on = oc; }
      if (ON_K[k] && !q.on && !q.to && o.web) { var wb = webOf(o.web); if (wb) q.web = wb; }      // or the address a click on it opens (step OP1)
      // what it follows (step L1): a driver, an easing and its followers as values, cleaned by the motion engine's own rule; the list
      // it stands in keeps it only while its controller stands there (`objs`). Never on a line, a place still empty or a page's layout
      var MO = G.PORTAL.motion;
      if (MO && MO_K[k] && !page && !q.ph && !ln && isObj(o.mo)) { var mo = MO.clean(o.mo, k); if (mo) q.mo = mo; }
      // its recipes, "When … then …" (step L2): values cleaned by the recipes' own rule (PORTAL.recipes); the list it stands in keeps
      // a recipe only while what it names stands there (`objs`)
      var RC = G.PORTAL.recipes;
      if (RC && MO_K[k] && !page && !q.ph && !ln && Array.isArray(o.rc)) { var rc = RC.clean(o.rc, k, { figure: 1, id: typeof o.id === "string" ? o.id : "" }); if (rc) q.rc = rc; }
    }
    if (sp) {                                                         // a cover's and a closing slide's: what the words are, which shape of an uploaded slide it is
      if (PLACES.indexOf(o.role) >= 0) q.role = o.role;
      if (typeof o.sp === "string" && SP.test(o.sp)) q.sp = o.sp;
    }
    var cap = slide ? LIMITS.chars : LIMITS.charsTheme;
    if (k === "title" || k === "subtitle") { if (sp && typeof o.t === "string") q.t = words(o.t, LIMITS.words); }
    else if (k === "num") {
      if (["n", "nof", "page"].indexOf(o.reads) >= 0) q.reads = o.reads;
      var st = whole(o.start, 1, 99); if (st !== undefined) q.start = st;
      if (on(o.onc)) q.onc = 1;                                       // the cover counted and numbered, chosen (step PS1); `cover` of before was the house's start value, no choice: not kept
    }
    else if (k === "logo") {
      var lg = whole(o.lg, -1, LIMITS.logos - 1); q.lg = lg === undefined ? -1 : lg;
      if ((slide || own) && typeof o.src === "string" && o.src.length <= LIMITS.src) { var ls = SRC.test(o.src) ? o.src : logoOwn(o.src); if (ls) { q.src = ls; q.lg = -1; } }      // a slide's own file for it (step N13): on a slide's own logo box, and on a part of its theme as this slide has it (`own`)
    }
    else if (k === "html") {                                         // a live object (step N13): only a self-contained design, never a page of a website
      ["rot", "fh", "fv", "f", "to", "memo", "ph", "on"].forEach(function (x) { delete q[x]; });
      if (typeof o.src !== "string" || !htmlRule(o.src).ok) return null;
      q.src = o.src; if (o.play === "hover" || o.play === "still") q.play = o.play;
    }
    else if (k === "shape") {
      if (o.p === "free") { var fp0 = freeBoth(o.fp, o.fq, o.fs); if (!fp0) return null; q.fp = fp0.fp; if (fp0.fq) q.fq = fp0.fq; if (fp0.fs) q.fs = fp0.fs; }      // a free form: its outline's own points (round step R14), its curves (round step R15)
      else if (PRESETS.indexOf(o.p) < 0 && FORMS.indexOf(o.p) < 0) return null;
      q.p = o.p;
      // a callout whose tail is joined to a thing (plan step SH7): its id and one of its dots, as a line's end (`joinOf`)
      if (!ln && isObj(o.tj) && tailOf(o.p)) { var tj = joinOf(o.tj); if (tj && tj.id !== q.id) q.tj = tj; }
      // a shape that fills to a figure (plan step SH7): its own values by the blocks' rule, where its figure comes from as a block's
      var BLF = G.PORTAL.blocks; if (!ln && !page && isObj(o.kf) && BLF && BLF.shapeFig && LINES.indexOf(o.p) < 0) { var kf = BLF.shapeFig(o.kf);
        if (kf) { if (typeof o.kf.from === "string" && TO.test(o.kf.from) && isObj(o.kf.kpi)) { var kfp = chartPlain(o.kf.kpi); if (JSON.stringify(kfp).length <= LIMITS.chart) { kf.from = o.kf.from; kf.kpi = kfp; delete kf.v; } } q.kf = kf; } }
      if (!ln && o.p !== "free" && isObj(o.av)) { var av = {}, nav = 0; Object.keys(o.av).sort().forEach(function (a) { var v = o.av[a]; if (nav < 8 && AV.test(a) && typeof v === "number" && isFinite(v)) { av[a] = Math.round(Math.max(-1000000, Math.min(1000000, v))); nav++; } }); if (nav) q.av = av; }
      if (ln) {
        ["a1", "a2"].forEach(function (e) { if (ENDS.indexOf(o[e]) >= 0) q[e] = o[e]; });
        ["z1", "z2"].forEach(function (e) { if (HEAD_Z.test(o[e] || "") && o[e] !== "mm") q[e] = o[e]; });      // an arrowhead's size at each end (round step R11)
        if (j1) q.j1 = j1; if (j2) q.j2 = j2;                           // what its ends are joined to (the list it stands in says whether those things are there: `objs`)
        if (BENDS.indexOf(o.p) >= 0 && WAYS.indexOf(o.way) >= 0) q.way = o.way;
        var bn = BENDS.indexOf(o.p) >= 0 ? bendOf(o.bend, q.way) : null; if (bn) { q.bend = bn; if (o.hb === 1 || o.hb === true) q.hb = 1; }      // where it bends (round step R9)
      }
      else { var pp = paras(o.paras, cap, q.to || q.web); if (pp && pp.length) q.paras = pp; else if (typeof o.t === "string") { var t = words(o.t, LIMITS.words); if (t.trim()) q.t = t; } }
    }
    else if (k === "text") { q.paras = paras(o.paras, cap, q.to || q.web) || []; var LV = G.PORTAL.living, lv = LV && o.lv ? LV.clean(o.lv) : null; if (lv) q.lv = lv; if (!slide && FOOT.test(o.ft || "")) q.ft = o.ft; }      // the footer of a theme's main page (step PS1): the date that stands after its words, the day it is shown, a day typed or none; a living sentence (plan step TD1): what may be moved, pressed and worked out, by its own rule
    else if (k === "pic") {
      if (slide) { if (typeof o.src === "string" && o.src.length <= LIMITS.src && SRC.test(o.src)) q.src = o.src; else if (!q.ph) return null; }      // a layout's place for a picture holds none yet (step S12c)
      else { var pi = whole(o.p, 0, LIMITS.pics - 1); if (pi !== undefined) q.p = pi; else if (!q.sp) return null; }      // a picture of an uploaded slide's own (`sp`, round step R6b) is its file's, until one of the theme's stands in its place
      if (["fill", "fit", "crop"].indexOf(o.fit) >= 0) q.fit = o.fit;
      if (Array.isArray(o.crop) && o.crop.length === 4) { var cr = o.crop.map(function (v) { return num(v, 0, 0.95); }); if (cr.every(function (v) { return v !== undefined; }) && cr[0] + cr[2] < 1 && cr[1] + cr[3] < 1) q.crop = cr; }
      var alt = line(o.alt, LIMITS.alt); if (alt) q.alt = alt;
    }
    else if (k === "icon") {                                         // an icon of the one picker (step S11c): its name, how it moves, its weight
      if (typeof o.ic !== "string" || o.ic.length > 48 || !IC_NAME.test(o.ic)) return null;
      var iw = num(o.iw, 0.5, 3), OLD = (G.PORTAL.icons || {}).OLD || {}, was = Object.prototype.hasOwnProperty.call(OLD, o.ic) ? OLD[o.ic] : undefined;
      if (iw === undefined && was) { q.ic = was; q.iw = 1.8; }          // one placed before kept no weight: its old name is its Lucide twin, at the weight it was drawn with
      else { q.ic = o.ic; if (iw !== undefined) q.iw = iw; }
      if (o.motion === "animated") { q.motion = "animated"; if (o.play === "hover") q.play = "hover"; }
    }
    else if (k === "table") { var tb = table(o); Object.keys(tb).forEach(function (x) { q[x] = tb[x]; }); }
    else if (k === "chart" && typeof o.tb === "string") {             // a chart linked to a table on the same slide (step N15e): the table's id, its form, its title
      if (!slide || !ID.test(o.tb)) return null; q.tb = o.tb;
      if (LFORMS.indexOf(o.lf) > 0) q.lf = o.lf;
      var lt = line(o.lt, 80); if (lt) q.lt = lt;
      var lc = colour(o.c1); if (lc) q.c1 = lc;
    }
    else if (k === "chart" && slide && q.ph && o.from == null) { if (on(o.fig)) q.fig = 1; }      // a layout's place for a chart or a figure holds none yet (step SL1)
    else if (k === "chart") {
      delete q.ph;
      if (typeof o.from !== "string" || !TO.test(o.from)) return null; q.from = o.from;
      if (typeof o.std === "string" && TO.test(o.std)) q.std = o.std;
      else if (isObj(o.kpi)) { var kp = chartPlain(o.kpi); if (JSON.stringify(kp).length <= LIMITS.chart) q.kpi = kp; }
      if (!q.std && !q.kpi) return null;
      var grName = line(o.name, 80); if (grName) q.name = grName;
      var CO = G.PORTAL.callouts, co = CO && o.co ? CO.clean(o.co) : null; if (co) q.co = co;      // its notes pinned to its points (plan step Y2), by the callouts' own rule
      var TNR = G.PORTAL.thenNow, tn = TNR && o.tn ? TNR.clean(o.tn) : null; if (tn) q.tn = tn;      // then and now (plan step Y5): its two periods, by its own rule
      var TPR = G.PORTAL.timePlay, tp = TPR && o.tp ? TPR.clean(o.tp) : null; if (tp) q.tp = tp;      // play through time (plan step Y4): its speed, by its own rule
      var MTR = G.PORTAL.matter, mt = MTR && o.mt ? MTR.clean(o.mt) : null; if (mt) q.mt = mt;      // a chart with matter (plan rows AL1, BL1, BL8): pieces with weight, liquid in tanks, a walk through the year
      // its colours (plan step S14) are values of its look, as a chart tile's on a dashboard (plan step OL2; observation 287: "one:
      // `acc`, `oth`, `oa` in the look on both surfaces"): its marks' colour `f.acc`, the others' where it lights some `f.oth`, their
      // transparency in per cent `f.oa` (none said: the theme's brand, the others at 45 per cent of it). A chart kept before with
      // `c1`, `c2` and `a2` on itself is converted once, here, as it is read
      if (o.c1 != null || o.c2 != null || o.a2 != null) {
        var cf = Object.assign({}, q.f || {}), c1 = colour(o.c1), c2 = colour(o.c2);
        if (c1 && !cf.acc) cf.acc = c1; if (c2 && !cf.oth) cf.oth = c2;
        if (o.a2 != null && isFinite(+o.a2) && cf.oa == null) cf.oa = Math.max(0, Math.min(95, Math.round(+o.a2)));
        cf = fmt(cf); if (cf) q.f = cf;
      }
      if (q.f && q.f.oa === 55) { delete q.f.oa; if (!Object.keys(q.f).length) delete q.f; }
    }
    else if (k === "ctl") {                                          // a controller (step L1): its own values, by the motion engine's rule
      var MC = G.PORTAL.motion, cc = MC && !page ? MC.ctl(o) : null; if (!cc) return null;
      ["rot", "fh", "fv", "lock", "f", "to", "memo", "ph", "on", "mo"].forEach(function (x) { delete q[x]; });
      Object.keys(cc).forEach(function (x) { q[x] = cc[x]; });
    }
    else if (k === "blk") {                                          // a living block (step L4): its own values by the blocks' rule, its figures as a live chart's
      var BL = G.PORTAL.blocks, bb = BL && !page ? BL.own(o) : null; if (!bb) return null;
      ["rot", "fh", "fv", "f", "to", "memo", "ph"].forEach(function (x) { delete q[x]; });
      Object.keys(bb).forEach(function (x) { q[x] = bb[x]; });
      if (typeof o.from === "string" && TO.test(o.from) && isObj(o.kpi)) { var bkp = chartPlain(o.kpi); if (JSON.stringify(bkp).length <= LIMITS.chart) { q.from = o.from; q.kpi = bkp; } }
      var bnm = line(o.name, 80); if (bnm) q.name = bnm;
    }
    else if (k === "art") {                                          // a drawing of an uploaded slide is drawn from its file by its shape's id
      if (!q.sp) return null;
      var ap = whole(o.p, 0, LIMITS.pics - 1); if (ap !== undefined) q.p = ap;      // the theme's picture that stands in the place of its own (round step R6)
    }
    else if (k === "steps") {                                        // the step strip (step S14b): its named steps in order, what the things outside the step chosen do, the flow
      ["rot", "fh", "fv", "lock", "f", "to", "memo", "ph"].forEach(function (x) { delete q[x]; });
      var seen = {}, sts = [];
      (Array.isArray(o.steps) ? o.steps : []).forEach(function (s) {
        if (sts.length >= (isObj(s) && on(s.ow) ? LIMITS.rowsteps : LIMITS.steps) || !isObj(s) || typeof s.id !== "string" || !STEP.test(s.id) || seen[s.id]) return;
        seen[s.id] = 1; var st = { id: s.id }, nm = line(s.name, LIMITS.step); if (nm) st.name = nm;
        if (typeof s.lk === "string" && /^k[1-9]$/.test(s.lk)) st.lk = s.lk;      // the look this step shows (step L3): kept only while the slide has that look (PORTAL.looks.held)
        if (on(s.ow)) st.ow = 1; if (on(s.au)) st.au = 1; if (on(s.ex)) st.ex = 1; if (on(s.un)) st.un = 1;      // made by a thing's row Appears, taken by itself after the one before, a press in which a thing goes (step PS1)
        var stc = colour(s.c); if (stc) st.c = stc;                     // a step's own colour (step N16): its circle and its glow; none said: the theme's
        var sts0 = num(s.s, STEP_S[0], STEP_S[1]); if (sts0 !== undefined) st.s = Math.round(sts0 * 10) / 10;      // its own seconds (plan step ST4); none said: the strip's
        var sl0 = spotClean(s.sl); if (sl0) st.sl = sl0;
        var cm0 = G.PORTAL.camera ? G.PORTAL.camera.clean(s.cm) : undefined; if (cm0) st.cm = cm0;      // the view this step shows (plan steps FX1, F1): the camera's own cleaning (PORTAL.camera)
        var vw0 = stepView(s.vw); if (vw0) st.vw = vw0;
        var wt0 = G.PORTAL.stepTime ? G.PORTAL.stepTime.wtClean(s.wt) : undefined; if (wt0) st.wt = wt0;      // a step that waits for a guess (plan step ST9): a controller of the place and the answer      // the view this step shows (plan step Y6)      // its spotlight's stop (plan step ST7): kept as values whatever the strip says, so turning the spotlight off and on keeps it
        var FK0 = G.PORTAL.forks, wh0 = FK0 && G.PORTAL.figs ? FK0.whClean(s.wh, G.PORTAL.figs.clean) : undefined; if (wh0) st.wh = wh0;      // a step in the story only while its rule holds (plan step FX4): a live figure and its condition
        if (typeof s.nt === "string") { var snt = s.nt.replace(/[\u0000-\u0009\u000b-\u001f\u007f<>]/g, " ").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, STEP_NT); if (snt) st.nt = snt; }      // a note for the presenter (plan step ST4): plain words, never markup
        sts.push(st);
      });
      q.steps = sts;
      // a story that forks (plan step FX3): a step's choices and where it goes after, kept only to steps the strip holds
      var FK1 = G.PORTAL.forks, sids = sts.map(function (x) { return x.id; });
      if (FK1) (Array.isArray(o.steps) ? o.steps : []).forEach(function (s) { var st = isObj(s) ? sts[sids.indexOf(s.id)] : null; if (!st) return; var fk = FK1.fkClean(s.fk, sids.filter(function (x) { return x !== st.id; })), nx = FK1.nxClean(s.nx, sids.filter(function (x) { return x !== st.id; })); if (fk) st.fk = fk; if (nx) st.nx = nx; });
      if (o.num === "abc") q.num = "abc";                            // its circles numbered A B C (step N16); none said: 1 2 3
      var stf = font(o.font); if (stf) q.font = stf;                    // the circles' font and size in points (step N16); none said: the slide's text font, as large as the strip's height says
      var stp = num(o.pt, STEP_PT[0], STEP_PT[1]); if (stp !== undefined) q.pt = Math.round(stp * 2) / 2;
      if (OUTS.indexOf(o.out) > 0) q.out = o.out;                    // none said: dimmed (Trail and Build up: plan step ST4)
      if (STEP_TMS.indexOf(o.tm) >= 0) q.tm = o.tm;      // how the things of one step follow each other (plan step ST1)
      if (on(o.play)) q.play = 1;
      if (on(o.sc)) q.sc = 1;                                          // told by scrolling where it is read (plan rows ST6, F10): the steps follow the scroll
      if (o.by === "say" || o.by === "arrows" || o.by === "rem") q.by = o.by;            // the steps made from the script or from the arrows (plan steps TD2, TD5), or from the remarkable (plan row AL4); none said: by hand
      if (q.by === "rem" && typeof o.rs === "string" && /^r[a-z0-9]{1,14}$/.test(o.rs)) q.rs = o.rs;      // the fingerprint of what the remarkable's steps were made from (PORTAL.remark.sig)
      if (o.by === "rows") q.by = "rows";                             // a slide with no strip of its own: the steps its things' rows wrote, kept out of sight (step PS1)
      if (o.by === "months" && typeof o.mc === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(o.mc)) { q.by = "months"; q.mc = o.mc; }      // the steps made from a chart's months (plan step ST5): the chart's id
      if (on(o.rp)) { q.rp = 1; var r0 = num(o.r0, 0, STEP_S[1]); if (r0 !== undefined) q.r0 = Math.round(r0 * 10) / 10; }      // a recorded pace (plan step ST8): the seconds before the first step
      var ss = num(o.s, STEP_S[0], STEP_S[1]); if (ss !== undefined) { ss = Math.round(ss * 10) / 10; if (ss !== STEP_S[2]) q.s = ss; }
    }
    // any shape as a window (plan step SH8): a picture, a chart, a live object or a block seen through a shape's outline (`wn`), and
    // what shows through moved and drawn larger (`wo`; a picture moves by its own crop), cleaned by the window's one rule
    if (WIN_K.indexOf(q.k) >= 0 && isObj(o.wn)) { var wn = winClean(o.wn); if (wn) { q.wn = wn; var wo = q.k !== "pic" ? winMove(o.wo) : undefined; if (wo) q.wo = wo; } }
    return q;
  }
  // a spotlight's stop (plan step ST7): its middle and size in inches (60 at most, 0.3 the least across), its shape; a circle as high as it is wide
  function spotClean(v) {
    if (!isObj(v)) return undefined; var f = SPOT_FS.indexOf(v.f) >= 0 ? v.f : "circle", x = num(v.x, 0, 60), y = num(v.y, 0, 60), w = num(v.w, 0.3, 60), h = f === "circle" ? w : num(v.h, 0.3, 60);
    if (x === undefined || y === undefined || w === undefined) return undefined; var q = { x: x, y: y, w: w, h: h === undefined ? w : h }; if (f !== "circle") q.f = f; return q;
  }
  // the objects of a canvas, in paint order: at most 80; one of each fixed area; an id that cannot be read, or one that stands
  // twice, is given the first free "o0000000", "o0000001"... (the same list always gets the same ids)
  function objs(list, where, page, wide) {
    var out = [], used = {}, fixedK = {};
    // a cover's or a closing page's things of its file's own (`sp`) stand beside the 80 a page holds, up to 600 in all (round step R6: a
    // file's groups come in opened, each shape a thing)
    var own = 0, ends = SPECIAL.indexOf(where) >= 0;
    (Array.isArray(list) ? list.slice(0, ends ? LIMITS.fobjs : page || wide ? LIMITS.pobjs : LIMITS.objs) : []).forEach(function (o) {      // a slide made of a delivered page holds what the page held (round step R8b), and so does what was kept of a page (`page`)
      var q = one(o, where, page); if (!q) return;
      if (ends && !q.sp && ++own > LIMITS.objs) return;
      if (KINDS[q.k].one) { if (fixedK[q.k]) return; fixedK[q.k] = 1; }      // one step strip to a slide
      if (KINDS[q.k].fixed) { if (fixedK[q.k]) return; fixedK[q.k] = 1; }
      else if (q.id && !used[q.id]) used[q.id] = 1; else q.id = "";
      out.push(q);
    });
    var i = 0;
    out.forEach(function (q) { if (q.id) return; var id; do { id = "o" + ("0000000" + (i++).toString(36)).slice(-7); } while (used[id]); used[id] = 1; q.id = id; });
    // a line's end stays joined only while the thing it names stands in the same list and may hold a line's end (step S6c); a line
    // that is joined to nothing any more is a free line again, left out when it is no longer than a free line may be short
    var by = {}; out.forEach(function (q) { by[q.id] = q; });
    out = out.filter(function (q) {
      if (!q.j1 && !q.j2) return true;
      ["j1", "j2"].forEach(function (e) { var t = q[e] && Object.prototype.hasOwnProperty.call(by, q[e].id) ? by[q[e].id] : null; if (q[e] && !joins(t)) delete q[e]; });
      return !!(q.j1 || q.j2) || q.w + q.h >= 0.05;
    });
    // what a thing's row Appears wrote (step PS1): as many steps as it has points, a press for what goes, none for nothing
    if (where === "slide" && out.some(function (q) { return q.ap || (q.se && q.se.out && !q.shows) || stepsHid(q); })) appears.tidy(out);
    // a thing shows in the steps its slide's one strip names, in the strip's order (step S14b); with no strip it is in none
    var strip = out.filter(function (q) { return q.k === "steps"; })[0], order = strip ? strip.steps.map(function (s) { return s.id; }) : [];
    out.forEach(function (q) { if (!q.shows) return; var sh = order.filter(function (id) { return q.shows.indexOf(id) >= 0; }); if (sh.length) { q.shows = sh; if (q.pk) { var pk = partClean(q.pk, sh); if (pk) q.pk = pk; else delete q.pk; } } else { delete q.shows; delete q.se; delete q.pk; delete q.ap; delete q.pts; } });
    // what a click acts on (step S14c) stands in the same list as a thing of the slide's own (never the step strip, never a
    // layout's empty place; a show or a toggle never names the thing itself: it would start hidden and never be
    // clicked); the step it goes to, only while the strip names it. A click left with nothing to act on does nothing, and goes
    var held = {}; out.forEach(function (q) { if (q.k !== "steps" && !unfilled(q)) held[q.id] = 1; });
    out.forEach(function (q) {
      if (!q.on) return;
      if (unfilled(q)) { delete q.on; return; }
      if (q.on.things) { var th = q.on.things.filter(function (id) { return Object.prototype.hasOwnProperty.call(held, id) && !((q.on.do === "show" || q.on.do === "toggle") && id === q.id); }); if (th.length) q.on.things = th; else delete q.on; }
      else if (q.on.go === "step" && order.indexOf(q.on.to) < 0) delete q.on;
    });
    // a thing follows a controller only while that controller stands in the same list; a controller reads a chart's months only while
    // that chart does (step L1): the motion engine's own rule
    if (G.PORTAL.motion) G.PORTAL.motion.held(out);
    if (G.PORTAL.recipes) G.PORTAL.recipes.held(out);              // a recipe keeps only what stands: its controller, the things it shows, the recipe it follows (step L2)
    return out;
  }
  // what a click on a thing does, as a slide keeps it (step S14c; decision 600): one action, `{ do, things }` (the things by their ids,
  // each once, at most as many as a slide holds) or `{ go, to }` (a step's id, or an address: a slide, a page, a saved view); null when
  // it is neither
  // On a dashboard's tile (plan step OL-3b; `o.tile`): the things are tiles, named by a tile's id (`o.id`: its rule), and a click may
  // also go to a tab of the dashboard (`go: "tab"`, `to` the tab's name); never along a presentation or to a slide's own step
  function onOf(v, o) {
    if (!isObj(v)) return null;
    var tile = isObj(o) && o.tile, idr = tile && o.id instanceof RegExp ? o.id : ID;
    if (ON_DO.indexOf(v.do) >= 0) {
      var th = (Array.isArray(v.things) ? v.things : []).filter(function (x, i, a) { return typeof x === "string" && idr.test(x) && a.indexOf(x) === i; }).slice(0, LIMITS.objs);
      return th.length ? { "do": v.do, things: th } : null;
    }
    if (tile && v.go === ON_TAB) { var tb = typeof v.to === "string" ? v.to.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) : ""; return tb ? { go: ON_TAB, to: tb } : null; }
    if (tile && v.go === "rel") return null;
    if (ON_GO.indexOf(v.go) >= 0 && typeof v.to === "string" && (v.go === "step" ? STEP.test(v.to) : v.go === "rel" ? ON_REL.indexOf(v.to) >= 0 : TO.test(v.to))) return { go: v.go, to: v.to };
    return null;
  }
  // what an action button of the gallery does when it is placed (plan step SH1; the owner's observation 180: "With their action"): the
  // click its mark shows, as `on` keeps it; null for a button whose mark names nothing a slide can do by itself (information, video,
  // document, sound, help, blank). One table, for the editing screen that places it; changed or removed on the panel's On click
  var BUTTON_GO = { actionButtonBackPrevious: "prev", actionButtonForwardNext: "next", actionButtonBeginning: "first", actionButtonEnd: "last", actionButtonHome: "first", actionButtonReturn: "back" };
  function buttonGo(kind) { return typeof kind === "string" && Object.prototype.hasOwnProperty.call(BUTTON_GO, kind) ? { go: "rel", to: BUTTON_GO[kind] } : null; }
  // a canvas of a theme: its objects, its ground (a colour, and how a picture fills it: the theme's ground picture, or one of its
  // pictures by its place, `p`), and for a cover or a closing slide whether it was designed or uploaded, the facts of the file it
  // came from, whether it was changed since, the transition it comes in with when it is designed here (`move`), and the other way
  // of making it, kept while this one is in force (`alt`)
  // the ovals the house once drew on its cover (two rings and a dot) and its closing (a ring), taken off wherever they still stand
  // exactly as the house drew them (step N12; the owner's observation 79: "remove all those oval designs for the cover and closing
  // page... Also remove where they are"): a carry of values by this one rule, on every theme's page and every presentation's own; one a
  // user changed in any way (its place, its size, its look) is no longer the house's and stays. The store keeps a strict copy (`CV_RINGS`)
  var RINGS = { cover: [{ id: "ocvring1", k: "shape", p: "ellipse", x: 6.01, y: -1.51, w: 6.61, h: 6.61, f: { fill: "none", ln: "brand", lw: 1, op: 55 } },
    { id: "ocvring2", k: "shape", p: "ellipse", x: 7.14, y: -0.38, w: 4.34, h: 4.34, f: { fill: "none", ln: "brand", lw: 1, op: 30 } },
    { id: "ocvdot01", k: "shape", p: "ellipse", x: 8.81, y: 3.83, w: 0.22, h: 0.22, f: { fill: "brand", ln: "none" } }],
    closing: [{ id: "oclring1", k: "shape", p: "ellipse", x: -2.01, y: 2.32, w: 5.31, h: 5.31, f: { fill: "none", ln: "brand", lw: 1, op: 55 } }] }, RINGS_AS = {};
  function unringed(list, where) {
    var r = RINGS[where]; if (!r || !list.length) return list;
    var as = RINGS_AS[where] || (RINGS_AS[where] = r.map(function (q) { return JSON.stringify(one(q, where)); }));
    return list.filter(function (q) { return !(q && q.k === "shape" && q.p === "ellipse" && as.indexOf(JSON.stringify(q)) >= 0); });
  }
  function canvasOf(c, where) {
    if (!isObj(c)) return null;
    var out = { objs: unringed(objs(c.objs, where), where) }, sp = SPECIAL.indexOf(where) >= 0, gd = groundOf(c.ground);
    if (gd) out.ground = gd;
    if (sp) {
      if (c.made === "scratch" || c.made === "upload") out.made = c.made;
      if (isObj(c.from)) {
        var fr = {}, nm = line(c.from.name, LIMITS.name); if (nm) fr.name = nm;
        if (typeof c.from.at === "string" && STAMP.test(c.from.at)) fr.at = c.from.at;
        var sz = whole(c.from.size, 0, 1e9); if (sz !== undefined) fr.size = sz;
        var an = whole(c.from.anim, 0, 999); if (an !== undefined) fr.anim = an;
        if (typeof c.from.trans === "string" && MOVE.test(c.from.trans)) fr.trans = c.from.trans;
        if (Array.isArray(c.from.fit) && c.from.fit.length === 2) { var fz = c.from.fit.map(function (v) { return num(v, 1, 100); }); if (fz[0] !== undefined && fz[1] !== undefined) fr.fit = fz.map(r2); }      // the slide its things were fitted to (round step R5: `fitted`)
        if (c.from.own === 2 || c.from.own === 3) fr.own = c.from.own; else if (on(c.from.own)) fr.own = 1;      // its file's things stand as the page's own kinds (round step R6b: `owned`; 2: as round step R6c makes them)
        if (Object.keys(fr).length) out.from = fr;
      }
      if (on(c.changed)) out.changed = 1;
      // the theme has no such page (round step R5; the owner's observation 40.1: "the flexibility to not include a cover page or a closing
      // page"): it is kept as it was, hidden; presenting and every file start at the first slide or end at the last
      if (on(c.off)) out.off = 1;
      // the transition it comes in with, when it is designed here (a file's own stays the file's): the show's name of one, a
      // direction, seconds
      var mv0 = moveOf(c.move); if (mv0) out.move = mv0;
      // the other way of making the page, kept while this one is in force (step S8): the slide of the theme's own file made editable,
      // or the page designed here; the switch over the slide puts it back as it was. Its objects, its ground and its transition
      if (isObj(c.alt)) {
        var al = { objs: unringed(objs(c.alt.objs, where), where) }, ag = groundOf(c.alt.ground), am = moveOf(c.alt.move); if (ag) al.ground = ag; if (am) al.move = am;
        out.alt = al;
      }
    }
    return out;
  }
  function groundOf(g0) {
    if (!isObj(g0)) return null;
    var gd = {}, gc = colour(g0.c), gg = isObj(g0.pic) ? gradOf(g0.pic.g) : null; if (gg) gd.c = gg.s[0].c; else if (gc) gd.c = gc;
    if (gg) gd.pic = { g: gg };                                      // a gradient in the picture's place (observation 471); the ground's colour is its first
    else if (isObj(g0.pic)) { var a = num(g0.pic.a, 0, 95), gp = whole(g0.pic.p, 0, LIMITS.pics - 1); gd.pic = { fit: FITS.indexOf(g0.pic.fit) >= 0 ? g0.pic.fit : "fill", a: a === undefined ? 0 : a }; if (gp !== undefined) gd.pic.p = gp; }
    return Object.keys(gd).length ? gd : null;
  }
  function moveOf(m) {
    if (!isObj(m) || typeof m.m !== "string" || !MOVE.test(m.m)) return null;
    var mv = { m: m.m }, ms = num(m.s, 0.2, 3); if (typeof m.d === "string" && /^[a-z]$/.test(m.d)) mv.d = m.d; if (ms !== undefined) mv.s = Math.round(ms * 10) / 10;
    return mv;
  }
  // the shared look of a theme's slides: their shape, the text sizes in points, the two typefaces, the slides' tiles (only those
  // changed), a band behind the title, and the mark of a theme that started on the house theme
  function look(l) {
    if (!isObj(l)) return null;
    var o = {};
    if (l.size === "16:9" || l.size === "4:3") o.size = l.size;
    if (isObj(l.sizes)) { var s = {}; SIZES.forEach(function (k) { var v = num(l.sizes[k], 6, 96); if (v !== undefined) s[k] = v; }); if (Object.keys(s).length) o.sizes = s; }
    if (isObj(l.fonts)) { var fn = {}; FACES.forEach(function (k) { var v = font(l.fonts[k]); if (v) fn[k] = v; }); if (Object.keys(fn).length) o.fonts = fn; }
    if (isObj(l.tiles)) {
      var t = {};
      TILES.forEach(function (k) { var v = l.tiles[k]; if (Object.prototype.hasOwnProperty.call(TILE, k)) { v = num(v, TILE[k][0], TILE[k][1]); if (v !== undefined) t[k] = v; } else if (k === "ends") { if (v === "round" || v === "box") t[k] = v; } else if (v === 0 || v === 1 || v === true || v === false) t[k] = v ? 1 : 0; });
      if (Object.keys(t).length) o.tiles = t;
    }
    if (on(l.band)) o.band = 1;
    if (on(l.house)) o.house = 1;
    return Object.keys(o).length ? o : null;
  }
  function themeOf(d) {
    if (!isObj(d)) return null;
    var out = { v: 2 }, lk = look(d.look); if (lk) out.look = lk;
    THEME.forEach(function (w) { var c = canvasOf(d[w], w); if (c) out[w] = c; });
    return out;
  }
  // a slide of one's own: its objects, its own ground, and what it changes of the parts of its theme's main page (observation 13c: "the
  // theme's parts on a slide are editable per slide"): `own` names a part by its id (the title, the subtitle, the page number, a logo box,
  // a shape, a text, a picture, an icon, a place for content with a look) and holds either { hide: 1 } (the part is not on this slide) or
  // the part as this slide has it, whole (its place, its size, its look; cleaned as a thing of a main page; never its words, which are
  // the slide's title and subtitle). A part changed on a slide is that slide's own: what the theme changes of it later does not reach it
  function ownOf(s) {
    if (!isObj(s)) return null;
    var o = {}, n = 0;
    Object.keys(s).forEach(function (id) {
      var a = s[id]; if (n >= LIMITS.objs || !isObj(a) || id === "main" || !(ID.test(id) || (Object.prototype.hasOwnProperty.call(KINDS, id) && KINDS[id].fixed))) return;
      if (typeof a.k !== "string") { if (on(a.hide)) { o[id] = { hide: 1 }; n++; } return; }
      var q = one(a, "main", "", true); if (!q || q.k === "main" || (KINDS[q.k].fixed && q.k !== id) || (!KINDS[q.k].fixed && !ID.test(id))) return;
      delete q.id; o[id] = q; n++;                                     // a part hidden on this slide (round step R16: its eye) stays hidden, as this slide has it
    });
    return n ? o : null;
  }
  // ---- an HTML design, animation or object on a slide (step N13; the owner's observation 83). One fixed rule says whether a file's
  // text is a self-contained design or a page of a website, in values and naming no site: `htmlRule(text)` -> { ok, why: [codes] }.
  // What refuses it (the owner: "anything loaded from the internet (scripts, styles, pictures, fonts of other sites), links to other
  // pages, a site menu, forms, or more than one screen of content"): "script", "style", "pic", "font" (loaded from another site),
  // "net" (its script sends or fetches), "frames" (other pages held inside it), "beside" (it needs files that are not inside it),
  // "links", "menu", "forms", "long" (more than 1,500 letters of words, more than five headings or more than three sections),
  // "large" (more letters than a slide keeps), "empty" (no design in it). The cleaner keeps a live object only while the rule lets
  // its text through; the page says the codes in words. The same text always gives the same answer.
  var HTML_OUT = /^\s*(?:https?:|ftp:|wss?:|\/\/)/i, HTML_IN = /^\s*(?:data:|blob:|#|javascript:|about:blank|$)/i, HTML_WORDS = 1500, HTML_HEADS = 5, HTML_SECS = 3, htmlMemo = [];
  function htmlAttr(tag, name) { var m = new RegExp("[\\s\"']" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i").exec(tag); return m ? (m[1] != null ? m[1] : m[2] != null ? m[2] : m[3]) : null; }
  function htmlRule(text) {
    if (typeof text !== "string" || !text.trim()) return { ok: false, why: ["empty"] };
    for (var mi = 0; mi < htmlMemo.length; mi++) if (htmlMemo[mi][0] === text) return htmlMemo[mi][1];
    var why = {}, scripts = [], styles = [], heads = 0, secs = 0;
    function where(v, out) { if (v == null) return; if (HTML_OUT.test(v)) why[out] = 1; else if (!HTML_IN.test(v)) why.beside = 1; }
    function css(t) {
      var face = /@font-face/i.test(t);
      t.replace(/@import\s+(?:url\(\s*)?["']?([^"');\s]+)/gi, function (m, u) { where(u, "style"); return m; });
      t.replace(/url\(\s*["']?([^"')]*)["']?\s*\)/gi, function (m, u) { where(u, face && /\.(?:woff2?|ttf|otf|eot)(?:[?#]|$)/i.test(u) ? "font" : "pic"); return m; });
    }
    if (text.length > LIMITS.src) why.large = 1;
    var t = text.replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, function (m, a, c) { scripts.push(["<script " + a + ">", c]); return " "; })
      .replace(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi, function (m, c) { styles.push(c); return " "; });
    var tags = t.match(/<[a-zA-Z][^>]*>/g) || [];
    if (!tags.length && !scripts.length && !styles.length) why.empty = 1;
    scripts.forEach(function (sc) {
      var src = htmlAttr(sc[0], "src"); if (src != null) { if (HTML_OUT.test(src)) why.script = 1; else if (!/^\s*data:/i.test(src)) why.beside = 1; }
      if (/\b(?:fetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts|serviceWorker)/.test(sc[1])) why.net = 1;
      if (/\blocation\s*(?:=[^=]|\.\s*(?:href\s*=[^=]|assign\s*\(|replace\s*\())|\bwindow\s*\.\s*open\s*\(|\.\s*submit\s*\(/.test(sc[1])) why.links = 1;
      if (/\bimport\s*(?:\(|[\w${},*\s]+from)\s*["'`]/.test(sc[1])) why.beside = 1;
    });
    styles.forEach(css);
    tags.forEach(function (tag) {
      var nm = /^<([a-zA-Z][\w:-]*)/.exec(tag)[1].toLowerCase(), st = htmlAttr(tag, "style");
      if (st) css(st);
      if (nm === "link") { var hr = htmlAttr(tag, "href"), rel = String(htmlAttr(tag, "rel") || "").toLowerCase(); where(hr, /font/i.test(hr || "") ? "font" : /icon|image/.test(rel) ? "pic" : "style"); }
      else if (nm === "iframe" || nm === "frame" || nm === "frameset" || nm === "embed" || nm === "object" || nm === "portal") why.frames = 1;
      else if (nm === "base" || (nm === "meta" && /refresh/i.test(htmlAttr(tag, "http-equiv") || ""))) why.links = 1;
      else if (nm === "a" || nm === "area") { var to = htmlAttr(tag, "href"); if (to != null && !HTML_IN.test(to)) why.links = 1; }
      else if (nm === "nav" || /^\s*navigation\s*$/i.test(htmlAttr(tag, "role") || "")) why.menu = 1;
      else if (nm === "form" || nm === "input" || nm === "textarea" || nm === "select") why.forms = 1;
      else if (/^h[1-6]$/.test(nm)) heads++;
      else if (nm === "section" || nm === "article") secs++;
      if (nm !== "a" && nm !== "area" && nm !== "link" && nm !== "base") ["src", "srcset", "poster", "href", "xlink:href", "data", "background"].forEach(function (a) {
        var v = htmlAttr(tag, a); if (v == null) return;
        if (a === "srcset") v.split(",").forEach(function (x) { where(x.trim().split(/\s+/)[0], "pic"); }); else where(v, "pic");
      });
    });
    var said = t.replace(/<[^>]*>/g, " ").replace(/&[a-zA-Z#0-9]+;/g, "x").replace(/\s+/g, " ").trim();
    if (said.length > HTML_WORDS || heads > HTML_HEADS || secs > HTML_SECS) why.long = 1;
    var order = ["empty", "large", "script", "style", "pic", "font", "net", "frames", "beside", "links", "menu", "forms", "long"].filter(function (k) { return why[k]; });
    var out = { ok: !order.length, why: order };
    htmlMemo.push([text, out]); if (htmlMemo.length > 24) htmlMemo.shift();
    return out;
  }
  // the text a locked frame shows (`srcdoc`): the file's own, after a first line that lets nothing in it load from anywhere, send
  // anywhere or leave (its own scripts and styles alone run; pictures, films and fonts only those written inside it), and a line that
  // keeps it inside its box
  var HTML_LOCK = "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'\"><style>html,body{overflow:hidden}</style>";
  function htmlDoc(src) { return HTML_LOCK + String(src == null ? "" : src); }
  // the live object in its locked frame (the one place an uploaded file's text is ever shown): a frame `sandbox`ed to scripts alone,
  // so it has an origin of its own that reaches nothing of the app (its storage, its page, its address), never the pointer or the
  // keyboard; drawn at 96 points to the inch of its box and scaled with the slide, so its design reads the same at every size. A
  // frame that loads a second time has left its file: it is taken off and its still picture stands
  function htmlFrame(q, px) {
    var D = G.document, fr = D.createElement("iframe"), W = Math.max(1, Math.round(q.w * 96)), H = Math.max(1, Math.round(q.h * 96)), loads = 0;
    fr.setAttribute("sandbox", "allow-scripts"); fr.setAttribute("referrerpolicy", "no-referrer"); fr.setAttribute("tabindex", "-1"); fr.setAttribute("aria-hidden", "true"); fr.setAttribute("scrolling", "no"); fr.setAttribute("loading", "lazy");
    fr.className = "cv-html"; fr.title = "";
    fr.style.cssText = "position:absolute;left:0;top:0;border:0;pointer-events:none;background:transparent;transform-origin:0 0;width:" + W + "px;height:" + H + "px;transform:scale(" + px / 96 + ")";
    fr.addEventListener("load", function () { if (++loads < 2 || !fr.parentNode) return; var st = fr.parentNode.querySelector(".cv-htmls"); if (st) st.style.visibility = ""; fr.remove(); });
    fr.srcdoc = htmlDoc(q.src);
    return fr;
  }
  // its still picture: the same file drawn once with no script (an SVG that holds the file's markup and styles as a picture: a
  // picture runs nothing and loads nothing), at the size of its box -> the picture's address, or "" where it cannot be made
  var htmlStills = [];
  function htmlStill(q) {
    var D = G.document; if (!D || !G.DOMParser || !G.XMLSerializer || typeof q.src !== "string") return "";
    var W = Math.max(1, Math.round(q.w * 96)), H = Math.max(1, Math.round(q.h * 96)), key = W + "x" + H;
    for (var i = 0; i < htmlStills.length; i++) if (htmlStills[i][0] === q.src && htmlStills[i][1] === key) return htmlStills[i][2];
    var out = "";
    try {
      var doc = new G.DOMParser().parseFromString(q.src, "text/html");
      Array.prototype.forEach.call(doc.querySelectorAll("script,iframe,frame,embed,object,link,base,meta,noscript,title"), function (x) { x.remove(); });
      Array.prototype.forEach.call(doc.querySelectorAll("*"), function (x) { Array.prototype.slice.call(x.attributes).forEach(function (a) { if (/^on/i.test(a.name)) x.removeAttribute(a.name); }); });
      var root = doc.documentElement, rs = root.getAttribute("style") || "";
      // the file's root stands for its window (its box, what is placed by the window's corner) and its body fills it, so a ground
      // said on either shows over the whole box, as in a window
      root.setAttribute("style", "display:block;position:relative;width:" + W + "px;height:" + H + "px;overflow:hidden;" + rs);
      var lock = doc.createElement("style"); lock.textContent = "body{display:block;margin:8px;min-height:" + H + "px;box-sizing:border-box;overflow:hidden}head{display:none}"; root.insertBefore(lock, root.firstChild);
      if (doc.body && !/margin/.test(doc.body.getAttribute("style") || "")) doc.body.style.minHeight = (H - 16) + "px"; else if (doc.body) doc.body.style.minHeight = H + "px";
      var xml = new G.XMLSerializer().serializeToString(root);
      out = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '"><foreignObject x="0" y="0" width="' + W + '" height="' + H + '">' + xml + "</foreignObject></svg>");
    } catch (e) { out = ""; }
    htmlStills.push([q.src, key, out]); if (htmlStills.length > 16) htmlStills.shift();
    return out;
  }
  function htmlStillEl(q) {
    var u = htmlStill(q); if (!u) return null;
    var im = G.document.createElement("img"); im.className = "cv-htmls"; im.alt = ""; im.draggable = false; im.src = u;
    im.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:fill"; return im;
  }
  // a slide's own ground picture (plan step S12c; the owner's observation 24e: "a slide should also have that capability to add a
  // background image"): kept inside the slide, as a slide's pictures are (an address of at most 700,000 letters), with how it fills the
  // slide (Fill, Fit, Stretch or Tile), its transparency and its size in pixels (Tile repeats it at its own size)
  function groundOwn(p) {
    var gg = isObj(p) ? gradOf(p.g) : null; if (gg) return { g: gg };      // its own gradient, in its picture's place (observation 471)
    if (!isObj(p) || typeof p.src !== "string" || p.src.length > LIMITS.src || !SRC.test(p.src)) return null;
    var a = num(p.a, 0, 95), o = { src: p.src, fit: FITS.indexOf(p.fit) >= 0 ? p.fit : "fill", a: a === undefined ? 0 : a }, w = whole(p.w, 1, 20000), h = whole(p.h, 1, 20000);
    if (w !== undefined && h !== undefined) { o.w = w; o.h = h; }
    return o;
  }
  // a slide's page filters (step OL-3c; the owner's observations 275 and 288): the filters it offers, each a page's grouping
  // (`d`: [[page, grouping]], at most 8), and what is chosen to start with, by the members' names, a month by its key (`f`: page ->
  // { months, F: { grouping: [names] } }, the shape a saved view keeps; only of a filter it offers). Values only; null when none
  var PFK = /^[\w-]{1,40}$/;
  function pfWord(t, n) { t = typeof t === "string" || typeof t === "number" ? String(t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim() : ""; return t && t.length <= n ? t : ""; }
  function pageFilt(p) {
    if (!isObj(p) || !Array.isArray(p.d)) return null;
    var d = [], has = {}, f = {}, src = isObj(p.f) ? p.f : {};
    p.d.forEach(function (x) {
      if (d.length >= 8 || !Array.isArray(x)) return; var pg = String(x[0]), k = pfWord(x[1], 80); if (!PFK.test(pg) || !k || has[pg + "|" + k]) return;
      has[pg + "|" + k] = 1; d.push([pg, k]);
      var one = isObj(src[pg]) ? src[pg] : null, list = !one ? null : k === "month" ? one.months : isObj(one.F) ? one.F[k] : null; if (!Array.isArray(list)) return;
      var names = []; list.forEach(function (nm) { nm = pfWord(nm, 200); if (nm && names.length < 200 && names.indexOf(nm) < 0) names.push(nm); }); if (!names.length) return;
      var o = f[pg] || (f[pg] = { months: [], F: {} }); if (k === "month") o.months = names; else o.F[k] = names;
    });
    if (!d.length) return null; var out = { d: d }; if (Object.keys(f).length) out.f = f; return out;
  }
  function slidesOf(d) {
    if (!isObj(d)) return null;
    var out = { v: 1, slides: {} }, count = 0;
    if (isObj(d.slides)) Object.keys(d.slides).forEach(function (id) {
      var s = d.slides[id], pm = PAGE.exec(id); if (count >= LIMITS.slides || !(SLIDE.test(id) || pm) || !isObj(s)) return;
      var wide = !pm && s.pg === 1;                                    // a slide of one's own made of a delivered page (round step R8b): it holds what the page held
      var q = { objs: objs(s.objs, "slide", pm ? pm[1] : "", wide) }, ow = ownOf(s.own), bg = colour(s.bg), gp = groundOwn(s.pic); if (gp && gp.g) bg = gp.g.s[0].c; if (ow) q.own = ow; if (bg) q.bg = bg; if (gp) q.pic = gp;
      // what was kept of a page of the portal laid out as a slide (step S11b, until step CL8: no screen opens it any more) is read
      // as it is: the theme it wore when that was not the default one, and `tk` (round step R8: 1 as delivered, 2 changed since).
      // Its live block and its live pieces are no kinds of thing any more, so they are left out as any unknown kind is
      if (pm) { if (typeof s.theme === "string" && WEAR.test(s.theme)) q.theme = s.theme; if (s.tk === 1 || s.tk === 2) q.tk = s.tk; }
      else { if (wide) q.pg = 1; if (typeof s.of === "string" && STAMP.test(s.of)) q.of = s.of; }
      // its looks (step L3): the same things arranged more than once, as values cleaned by the looks' own rule (PORTAL.looks); what
      // names a look (a step, a recipe, a controller) keeps it only while the slide has it
      var LK = G.PORTAL.looks;
      if (LK) { var lks = !pm && !wide ? LK.clean(s.looks, q.objs) : null; if (lks) q.looks = lks; LK.held(q.objs, lks); }     // the stamp of what it was carried from (a slide made before the canvas, step S10a)
      if (!pm) { var pf = pageFilt(s.pf); if (pf) q.pf = pf; }       // its page filters (step OL-3c)
      out.slides[id] = q; count++;
    });
    return out;
  }
  function clean(doc, which) { return which === "slide" ? slidesOf(doc) : themeOf(doc); }
  function newId() { var s = ""; while (s.length < 7) s += Math.floor(Math.random() * 36).toString(36); return "o" + s; }
  function newStep(had) { var s; do { s = "s"; while (s.length < 7) s += Math.floor(Math.random() * 36).toString(36); } while ((had || []).indexOf(s) >= 0); return s; }      // a new step's id, none of `had`
  // the first place of a thing a layout moved (`l0`, PORTAL.layouts `first`): numbers alone, else none
  function layFirst(l) {
    var N = function (v, a, b) { return typeof v === "number" && isFinite(v) && v >= a && v <= b; }, box = function (b) { return Array.isArray(b) && b.length === 4 && b.every(function (v, i) { return N(v, i < 2 ? -30 : 0, 60); }) ? b.map(r2) : null; }, b = box(l.b), to = box(l.to), out; if (!b || !to) return null;
    out = { b: b, to: to }; ["r", "t"].forEach(function (n) { if (N(l[n], 0.05, 359.95)) out[n] = Math.round(l[n] * 10) / 10; }); if (l.u === 1) out.u = 1; if (N(l.k, 0.05, 0.9999)) out.k = l.k; if (out.k && Array.isArray(l.p) && l.p.length === 2 && l.p.every(function (v) { return N(v, 0, 400); })) out.p = l.p.slice();
    if (out.k && l.d === 1) out.d = 1; if (l.i === 1) out.i = 1; if (l.s === 1 || l.s === 2) out.s = l.s; if (out.k && (l.c === 0 || (Array.isArray(l.c) && l.c.length === 4 && l.c.every(function (v) { return N(v, 0, 5); })))) out.c = l.c === 0 ? 0 : l.c.slice(); return out;
  }
  function obj(o, where, page, own) { var q = one(o, where, page, own); if (q && !q.id) q.id = newId(); return q; }      // `own`: as a part of its theme a slide has (a logo box with the slide's own file, step N13)

  // ---- the galleries (moved from the format ribbon, templates/ribbon.js, which reads them here): the buttons' drawings, the
  // icons a theme's slide may show, the shapes in the usual families, the limits of a value, a line's arrowheads
  var IC = {
    b: ["M7 5h6a3.5 3.5 0 0 1 0 7H7z", "M7 12h7a3.5 3.5 0 0 1 0 7H7z"], i: ["M10 5h8", "M6 19h8", "M14 5l-4 14"], u: ["M7 4v7a5 5 0 0 0 10 0V4", "M5 20h14"],
    s: ["M5 12h14", "M16 7.5c-.6-1.5-2.1-2.5-4-2.5-2.4 0-4 1.3-4 3 0 1.4 1 2.3 2.6 2.8", "M8 16.5c.6 1.5 2.1 2.5 4 2.5 2.4 0 4-1.3 4-3 0-.6-.2-1.1-.5-1.5"],
    sup: ["M4 8l7 10", "M11 8l-7 10", "M15 9.5c0-1.4 1-2 2-2s2 .6 2 1.6c0 1.6-4 2.2-4 4.4h4"], sub: ["M4 6l7 10", "M11 6l-7 10", "M15 15.5c0-1.4 1-2 2-2s2 .6 2 1.6c0 1.6-4 2.2-4 4.4h4"],
    grow: ["M3 19l5-13 5 13", "M5 15h6", "M18 6v7", "M14.5 9.5h7"], shrink: ["M3 19l5-13 5 13", "M5 15h6", "M14.5 9.5h7"],
    c: ["M6 15l6-12 6 12", "M8.5 10h7"], hl: ["M14 4l5 5-7.5 7.5H7v-4.5z", "M7 12l5 5"],
    left: ["M4 6h16", "M4 10h10", "M4 14h16", "M4 18h10"], center: ["M4 6h16", "M7 10h10", "M4 14h16", "M7 18h10"], right: ["M4 6h16", "M10 10h10", "M4 14h16", "M10 18h10"], justify: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h16"],
    t: ["M4 4h16", "M8 8h8", "M8 12h8"], m: ["M8 9h8", "M4 12h16", "M8 15h8"], bt: ["M8 12h8", "M8 16h8", "M4 20h16"],
    bullet: ["M10 6h10", "M10 12h10", "M10 18h10", "M5 6h.01", "M5 12h.01", "M5 18h.01"], number: ["M11 6h9", "M11 12h9", "M11 18h9", "M4.5 4.5l1.5-1v5", "M4 14.5a1.5 1.5 0 0 1 3 0c0 1.4-3 2-3 3.5h3"],
    indin: ["M4 5h16", "M11 10h9", "M11 14h9", "M4 19h16", "M4 9l3 3-3 3"], indout: ["M4 5h16", "M11 10h9", "M11 14h9", "M4 19h16", "M7 9l-3 3 3 3"],
    spacing: ["M11 6h9", "M11 12h9", "M11 18h9", "M5.5 4v16", "M3 6.5l2.5-2.5L8 6.5", "M3 17.5L5.5 20 8 17.5"],
    fill: ["M5 12.5l6.5-6.5 6.5 6.5L11.5 19z", "M11.5 6L8.5 3", "M5 12.5h13", "M20 15.5c0 1.4 1 2.4 1 3.3a1 1 0 0 1-2 0c0-.9 1-1.9 1-3.3z"],
    ln: ["M4 20l4-1 11-11-3-3L5 16z", "M14 7l3 3"], sh: ["M4 4h12v12H4z", "M8 20h12V8"], r: ["M4 20V11a7 7 0 0 1 7-7h9"], pad: ["M3 3h18v18H3z", "M8 8h8v8H8z"],
    fit: ["M4 4h16v16H4z", "M8 9h8", "M8 13h5", "M15.5 15.5l3 3", "M18.5 15.5v3h-3"], dir: ["M8 4v16", "M4.5 16.5L8 20l3.5-3.5", "M14 7h6", "M17 7v10"],
    shrinkt: ["M4 4h16v16H4z", "M8 12h8", "M10 9l-2 3 2 3", "M14 9l2 3-2 3"], growb: ["M4 4h16v10H4z", "M12 14v6", "M9 17l3 3 3-3"], none: ["M4 4h16v16H4z", "M8 8l8 8"],
    h: ["M4 8h16", "M4 12h12", "M4 16h14"], v90: ["M8 4v16", "M12 4v12", "M16 4v14"], v270: ["M16 20V4", "M12 20V8", "M8 20V6"],
    solid: ["M3 12h18"], dash: ["M3 12h4", "M10 12h4", "M17 12h4"], dot: ["M3.5 12h.01", "M8.5 12h.01", "M13.5 12h.01", "M18.5 12h.01"],
    painter: ["M4 4h12v5H4z", "M16 6.5h3v5h-8v3", "M11 14.5V20"],
    copy: ["M8 8h11v11H8z", "M5 16V5h11"], paste: ["M9 4h6v3H9z", "M7 5.5H5V21h14V5.5h-2"], dup: ["M8 8h11v11H8z", "M5 16V5h11", "M13.5 11v5", "M11 13.5h5"],
    remove: ["M4 7h16", "M10 11v6", "M14 11v6", "M6 7l1 13h10l1-13", "M9 7V4h6v3"],
    down: ["M6 9l6 6 6-6"], up: ["M7 14l5-5 5 5"], dn: ["M7 10l5 5 5-5"], none2: ["M5 5l14 14"],
    fwd: ["M4 9h11v11H4z", "M9 4h11v11", "M14 7.5l2-2 2 2"], bwd: ["M9 4h11v11H9z", "M4 9v11h11", "M6 16.5l2 2 2-2"],
    front: ["M7 7h10v10H7z", "M3 3h4", "M3 3v4", "M21 21h-4", "M21 21v-4"], back: ["M3 3h9v9H3z", "M12 12h9v9h-9z", "M7.5 7.5h.01"],
    aleft: ["M4 3v18", "M8 7h10v4H8z", "M8 14h6v4H8z"], acenter: ["M12 3v18", "M6 7h12v4H6z", "M8 14h8v4H8z"], aright: ["M20 3v18", "M6 7h10v4H6z", "M10 14h6v4h-6z"],
    atop: ["M3 4h18", "M7 8h4v10H7z", "M14 8h4v6h-4z"], amiddle: ["M3 12h18", "M7 6h4v12H7z", "M14 8h4v8h-4z"], abottom: ["M3 20h18", "M7 6h4v10H7z", "M14 10h4v6h-4z"],
    ah: ["M3 4v16", "M21 4v16", "M9 8h6v8H9z"], av: ["M4 3h16", "M4 21h16", "M8 9h8v6H8z"],
    group: ["M3 3h4v4H3z", "M17 3h4v4h-4z", "M3 17h4v4H3z", "M17 17h4v4h-4z", "M8 8h8v8H8z"], ungroup: ["M4 4h8v8H4z", "M12 12h8v8h-8z", "M15 4h5v5", "M4 15v5h5"],
  };
  // the shapes' gallery, in the usual families; each kind is a preset of a presentation program's (drawn by `geom`)
  var SHAPES = [["Basic shapes", [["rect", "Rectangle"], ["roundRect", "Rounded rectangle"], ["ellipse", "Oval"], ["triangle", "Triangle"], ["diamond", "Diamond"], ["pentagon", "Pentagon"], ["hexagon", "Hexagon"]]],
    ["Lines and arrows", [["line", "Line"], ["arrow", "Arrow"], ["elbow", "Elbow connector"], ["curve", "Curved connector"]]],
    ["Block arrows", [["rightArrow", "Right arrow"], ["leftArrow", "Left arrow"], ["upArrow", "Up arrow"], ["downArrow", "Down arrow"], ["leftRightArrow", "Left and right arrow"], ["chevron", "Chevron"], ["homePlate", "Pentagon arrow"]]],
    ["Stars", [["star4", "Star with 4 points"], ["star5", "Star with 5 points"], ["star6", "Star with 6 points"], ["star8", "Star with 8 points"]]],
    ["Callouts", [["wedgeRectCallout", "Rectangular callout"], ["wedgeRoundRectCallout", "Rounded callout"], ["wedgeEllipseCallout", "Oval callout"], ["cloudCallout", "Cloud callout"]]],
    ["Brackets", [["leftBracket", "Left bracket"], ["rightBracket", "Right bracket"], ["bracketPair", "Double bracket"], ["leftBrace", "Left brace"], ["rightBrace", "Right brace"]]],
    // the rest of a presentation program's gallery (plan step SH1; the owner's observation 172: "All of it"): eight families after today's
    // six, each kind the presentation format's own preset, drawn from the format's own table (`defOf`) where the canvas has no rule by hand
    ["Rectangles", [["snip1Rect", "Rectangle, one corner snipped"], ["snip2SameRect", "Rectangle, top corners snipped"], ["snip2DiagRect", "Rectangle, opposite corners snipped"], ["snipRoundRect", "Rectangle, one corner snipped, one rounded"], ["round1Rect", "Rectangle, one corner rounded"], ["round2SameRect", "Rectangle, top corners rounded"], ["round2DiagRect", "Rectangle, opposite corners rounded"]]],
    ["More basic shapes", [["rtTriangle", "Right triangle"], ["parallelogram", "Parallelogram"], ["trapezoid", "Trapezoid"], ["heptagon", "Heptagon"], ["octagon", "Octagon"], ["decagon", "Decagon"], ["dodecagon", "Dodecagon"], ["pie", "Pie shape"], ["pieWedge", "Quarter pie"], ["chord", "Chord"], ["teardrop", "Teardrop"], ["frame", "Frame shape"], ["halfFrame", "Half frame"], ["corner", "L-shape"], ["diagStripe", "Diagonal stripe"], ["plus", "Cross"], ["plaque", "Plaque"], ["can", "Can"], ["cube", "Cube"], ["bevel", "Bevel"], ["donut", "Ring shape"], ["noSmoking", "Prohibited sign"], ["blockArc", "Block arc"], ["foldedCorner", "Folded corner"], ["smileyFace", "Smiling face"], ["heart", "Heart"], ["lightningBolt", "Lightning bolt"], ["sun", "Sun shape"], ["moon", "Moon"], ["cloud", "Cloud shape"], ["arc", "Arc shape"], ["bracePair", "Double brace"], ["funnel", "Funnel shape"], ["gear6", "Gear with 6 teeth"], ["gear9", "Gear with 9 teeth"]]],
    ["More block arrows", [["upDownArrow", "Up and down arrow"], ["quadArrow", "Four-way arrow"], ["leftRightUpArrow", "Left, right and up arrow"], ["bentArrow", "Bent arrow"], ["uturnArrow", "U-turn arrow"], ["leftUpArrow", "Left and up arrow"], ["bentUpArrow", "Bent-up arrow"], ["curvedRightArrow", "Curved right arrow"], ["curvedLeftArrow", "Curved left arrow"], ["curvedUpArrow", "Curved up arrow"], ["curvedDownArrow", "Curved down arrow"], ["stripedRightArrow", "Striped right arrow"], ["notchedRightArrow", "Notched right arrow"], ["circularArrow", "Circular arrow"], ["leftCircularArrow", "Circular arrow, the other way"], ["swooshArrow", "Swoosh arrow"], ["rightArrowCallout", "Right arrow callout"], ["leftArrowCallout", "Left arrow callout"], ["upArrowCallout", "Up arrow callout"], ["downArrowCallout", "Down arrow callout"], ["leftRightArrowCallout", "Left and right arrow callout"], ["upDownArrowCallout", "Up and down arrow callout"], ["quadArrowCallout", "Four-way arrow callout"]]],
    ["Equation shapes", [["mathPlus", "Plus sign"], ["mathMinus", "Minus sign"], ["mathMultiply", "Multiplication sign"], ["mathDivide", "Division sign"], ["mathEqual", "Equal sign"], ["mathNotEqual", "Not-equal sign"]]],
    ["Flowchart", [["flowChartProcess", "Flowchart: process"], ["flowChartAlternateProcess", "Flowchart: alternate process"], ["flowChartDecision", "Flowchart: decision"], ["flowChartInputOutput", "Flowchart: data"], ["flowChartPredefinedProcess", "Flowchart: predefined process"], ["flowChartInternalStorage", "Flowchart: internal storage"], ["flowChartDocument", "Flowchart: document"], ["flowChartMultidocument", "Flowchart: several documents"], ["flowChartTerminator", "Flowchart: terminator"], ["flowChartPreparation", "Flowchart: preparation"], ["flowChartManualInput", "Flowchart: manual input"], ["flowChartManualOperation", "Flowchart: manual operation"], ["flowChartConnector", "Flowchart: connector"], ["flowChartOffpageConnector", "Flowchart: off-page connector"], ["flowChartPunchedCard", "Flowchart: card"], ["flowChartPunchedTape", "Flowchart: punched tape"], ["flowChartSummingJunction", "Flowchart: summing junction"], ["flowChartOr", "Flowchart: or"], ["flowChartCollate", "Flowchart: collate"], ["flowChartSort", "Flowchart: sort"], ["flowChartExtract", "Flowchart: extract"], ["flowChartMerge", "Flowchart: merge"], ["flowChartOnlineStorage", "Flowchart: stored data"], ["flowChartDelay", "Flowchart: delay"], ["flowChartMagneticTape", "Flowchart: sequential access storage"], ["flowChartMagneticDisk", "Flowchart: magnetic disk"], ["flowChartMagneticDrum", "Flowchart: direct access storage"], ["flowChartDisplay", "Flowchart: display"], ["flowChartOfflineStorage", "Flowchart: offline storage"]]],
    ["More stars and banners", [["star7", "Star with 7 points"], ["star10", "Star with 10 points"], ["star12", "Star with 12 points"], ["star16", "Star with 16 points"], ["star24", "Star with 24 points"], ["star32", "Star with 32 points"], ["irregularSeal1", "Explosion 1"], ["irregularSeal2", "Explosion 2"], ["ribbon2", "Up ribbon"], ["ribbon", "Down ribbon"], ["ellipseRibbon2", "Curved up ribbon"], ["ellipseRibbon", "Curved down ribbon"], ["leftRightRibbon", "Left and right ribbon"], ["verticalScroll", "Vertical scroll"], ["horizontalScroll", "Horizontal scroll"], ["wave", "Wave shape"], ["doubleWave", "Double wave"]]],
    ["More callouts", [["borderCallout1", "Line callout 1"], ["borderCallout2", "Line callout 2"], ["borderCallout3", "Line callout 3"], ["accentCallout1", "Line callout 1 with an accent bar"], ["accentCallout2", "Line callout 2 with an accent bar"], ["accentCallout3", "Line callout 3 with an accent bar"], ["callout1", "Line callout 1, no border"], ["callout2", "Line callout 2, no border"], ["callout3", "Line callout 3, no border"], ["accentBorderCallout1", "Line callout 1 with a border and an accent bar"], ["accentBorderCallout2", "Line callout 2 with a border and an accent bar"], ["accentBorderCallout3", "Line callout 3 with a border and an accent bar"]]],
    ["Action buttons", [["actionButtonBackPrevious", "Action button: back"], ["actionButtonForwardNext", "Action button: forward"], ["actionButtonBeginning", "Action button: beginning"], ["actionButtonEnd", "Action button: end"], ["actionButtonHome", "Action button: home"], ["actionButtonInformation", "Action button: information"], ["actionButtonReturn", "Action button: return"], ["actionButtonMovie", "Action button: video"], ["actionButtonDocument", "Action button: document"], ["actionButtonSound", "Action button: sound"], ["actionButtonHelp", "Action button: help"], ["actionButtonBlank", "Action button: blank"]]],
    // shapes by rule, with dials (plan step SH6; the owner's observation 172, ideas 1 and 2): each kind a rule of `OWN` (`canvas/ownforms.js`)
    ["Shapes with dials", [["polyStar", "Polygon or star"], ["blob", "Soft blob"], ["waveBand", "Wave band"]]],
    // Madav's own shapes, wave 1 (plan step SH3; the owner's observations 172 and 236): four families, each kind a line of `OWN1`
    ["Soft and organic", [["pebble", "Pebble"], ["squircle", "Squircle"], ["egg", "Egg"], ["bean", "Bean"], ["petal", "Petal"], ["leaf", "Leaf"], ["flame", "Flame"], ["flower", "Flower"], ["clover", "Clover"]]],
    ["Modern geometry", [["pillShape", "Pill shape"], ["roundTriangle", "Rounded triangle"], ["roundHexagon", "Rounded hexagon"], ["curvedTriangle", "Curved triangle"], ["lens", "Lens"], ["archShape", "Arch shape"], ["slantCard", "Slanted card"], ["cutCard", "Cut-corner card"], ["leafCard", "Leaf card"], ["sparkle", "Sparkle"], ["softStar", "Soft star"]]],
    ["Labels and badges", [["tag", "Tag"], ["bookmark", "Bookmark"], ["pennant", "Pennant"], ["ticket", "Ticket"], ["rosette", "Rosette"], ["burstSeal", "Burst seal"], ["wavySeal", "Wavy seal"], ["thoughtBubble", "Thought bubble"], ["medal", "Medal"], ["cornerSash", "Corner sash"], ["shieldShape", "Shield shape"], ["folderTab", "Folder tab"]]],
    ["Arrows and flows", [["taperArrow", "Tapered arrow"], ["ribbonArrow", "Ribbon arrow"], ["splitArrow", "Split arrow"], ["softChevron", "Soft chevron"], ["doubleChevron", "Double chevron"], ["dottedTrail", "Dotted trail"], ["spiral", "Spiral"]]],
    // Madav's own shapes, wave 2 (plan step SH4; the owner's observations 172 and 236): four families, each kind a line of `OWN1`
    ["Diagram pieces", [["ringPart", "Ring part"], ["pieSlice", "Pie slice"], ["pyramidLayer", "Pyramid layer"], ["funnelSlice", "Funnel slice"], ["puzzlePiece", "Puzzle piece"], ["honeycomb", "Honeycomb"], ["gearShape", "Gear shape"], ["overlapShape", "Overlap"], ["mapPin", "Map pin"], ["milestoneFlag", "Milestone flag"], ["targetShape", "Target shape"], ["stairsShape", "Stairs"], ["layersShape", "Layers"]]],
    ["Frames and windows", [["phoneFrame", "Phone frame"], ["browserWindow", "Browser window"], ["laptopFrame", "Laptop frame"], ["instantPhoto", "Instant photo"], ["archFrame", "Arch frame"], ["cornerMarks", "Corner marks"], ["tornPaper", "Torn paper"], ["tapeStrip", "Tape"]]],
    ["Annotations", [["markerStroke", "Marker"], ["circleIt", "Circle it"], ["squiggle", "Squiggle"], ["handArrow", "Hand arrow"], ["braceLabel", "Brace with a label"], ["measureMark", "Measure"], ["spotMark", "Spotlight mark"], ["tickStamp", "Tick stamp"], ["crossOut", "Cross out"]]],
    ["Living shapes", [["progressPill", "Progress pill"], ["progressRing", "Progress ring"], ["ratingStars", "Rating"], ["batteryShape", "Battery"], ["signalBars", "Signal bars"], ["levelDots", "Level dots"], ["countdownShape", "Countdown"], ["toggleShape", "Switch shape"], ["pulseShape", "Pulse"]]],
    // Madav's own shapes, wave 3 (plan step SH10; the owner's observations 172, 236 and 238): two families, each kind a line of `OWN1`,
    // shapes, never icons ("Just make sure you're not confusing shapes with icons")
    ["Shapes with depth", [["stackDiscs", "Stacked discs"], ["prism", "Prism"], ["pyramid", "Pyramid"], ["cone", "Cone"], ["ball", "Ball"], ["podium", "Podium"], ["liftCard", "Lifted card"], ["foldRibbon", "Folded ribbon"], ["solidArrow", "Solid arrow"]]],
    ["Symbols for work", [["server", "Server"], ["personShape", "Person shape"], ["teamShape", "Team shape"], ["screenShape", "Screen shape"], ["lockShape", "Lock shape"], ["queue", "Queue"], ["message", "Message"], ["timer", "Timer"], ["building", "Building"], ["globeShape", "Globe shape"]]],
    // shapes that multiply, the ready-made diagrams (plan steps SH9 and SH11; the owner's observation 172): one shape with a count, each part
    // holding a paragraph of its words; and the grounds, patterns and dividers (plan step SH11): Density and Size as dials, the theme's colours
    ["Ready-made diagrams", [["processChain", "Process chain"], ["cycle", "Cycle"], ["stepsGoal", "Steps to a goal"], ["roadMap", "Road with milestones"], ["quadrant", "Quadrant"], ["layerPyramid", "Pyramid of layers"], ["stageFunnel", "Funnel of stages"], ["hubSpokes", "Hub and spokes"], ["fishbone", "Fishbone"], ["timeline", "Timeline"], ["threeCircles", "Three circles"], ["treeChart", "Tree"], ["lanes", "Lanes"]]],
    ["Backgrounds, patterns and dividers", [["dotGrid", "Dot grid"], ["halftoneFade", "Halftone fade"], ["stripes", "Stripes"], ["gridLines", "Grid lines"], ["confetti", "Confetti"], ["cornerRings", "Corner rings"], ["waveHorizon", "Wave horizon"], ["mountainHorizon", "Mountain horizon"], ["scallopEdge", "Scallop edge"], ["dividerLine", "Divider"], ["sideBand", "Side band"], ["softMesh", "Soft mesh"], ["brushStroke", "Brush stroke"]]]];
  var NUMS = { rot: [0, 359.9, 1], pt: [6, 96, 1], lh: [0.7, 3, 0.1], ls: [-5, 20, 0.5], sb: [0, 72, 1], sa: [0, 72, 1], fa: [0, 95, 5], lw: [0, 12, 0.25], pad: [0, 1, 0.02], r: [0, 40, 1], x: [0, 60, 0.1], y: [0, 60, 0.1], w: [0.1, 60, 0.1], h: [0.1, 60, 0.1] };
  var HEADS = [["none", "No arrowhead"], ["tri", "Triangle"], ["arrow", "Open arrow"], ["stealth", "Stealth arrow"], ["oval", "Oval"], ["diamond", "Diamond"]];
  SHAPES.forEach(function (fam) { fam[1].forEach(function (x) { PRESETS.push(x[0]); }); });

  // ---- shapes' geometry (moved from templates/brand.js, whose template reader reads `preset` here) --------------------------
  // the presentation format's own forms (audit 2.3): the rule of `preset` in the build's former engine/build/draw.py, word for word (held to its frozen
  // drawings by tests/test_brand.py, tests/templates/golden/)
  var PI = Math.PI, STARS = { 4: 12500, 5: 19098, 6: 28868, 7: 34601, 8: 38250, 10: 42533, 12: 37500, 16: 37500, 24: 37500, 32: 37500 };
  function rad(d) { return d * (PI / 180); }                         // as Python's math.radians
  function pin(lo, v, hi) { return Math.max(lo, Math.min(v, hi)); }
  function poly(pts) { return "M" + pts.map(function (p) { return n(p[0]) + " " + n(p[1]); }).join(" L") + " Z"; }
  function oval(cx, cy, rx, ry) { return "M" + n(cx - rx) + " " + n(cy) + " A" + n(rx) + " " + n(ry) + " 0 1 1 " + n(cx + rx) + " " + n(cy) + " A" + n(rx) + " " + n(ry) + " 0 1 1 " + n(cx - rx) + " " + n(cy) + " Z"; }
  function ring(k, start, inner) {
    var out = [];
    for (var i = 0; i < k; i++) {
      var a = rad(start + 360 * i / k); out.push([Math.cos(a), Math.sin(a)]);
      if (inner !== undefined) { var b = rad(start + 360 * (i + 0.5) / k); out.push([inner * Math.cos(b), inner * Math.sin(b)]); }
    }
    return out;
  }
  function fit(pts, w, h) {
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    return pts.map(function (p) { return [(p[0] - x0) / (x1 - x0) * w, (p[1] - y0) / (y1 - y0) * h]; });
  }
  function onOval(w, h, deg) { var a = rad(deg), t = Math.atan2(w * Math.sin(a), h * Math.cos(a)); return [w / 2 + w / 2 * Math.cos(t), h / 2 + h / 2 * Math.sin(t)]; }
  function callBox(w, h, r, cut) {
    var side = cut ? cut[0] : "", arc = function (x, y) { return r > 0 ? "A" + n(r) + " " + n(r) + " 0 0 1 " + n(x) + " " + n(y) + " " : ""; };
    var tip = cut ? "L" + n(cut[3]) + " " + n(cut[4]) + " " : "", d = "M" + n(r) + " 0 ";
    if (side === "t") d += "H" + n(cut[1]) + " " + tip + "L" + n(cut[2]) + " 0 ";
    d += "H" + n(w - r) + " " + arc(w, r);
    if (side === "r") d += "V" + n(cut[1]) + " " + tip + "L" + n(w) + " " + n(cut[2]) + " ";
    d += "V" + n(h - r) + " " + arc(w - r, h);
    if (side === "b") d += "H" + n(cut[2]) + " " + tip + "L" + n(cut[1]) + " " + n(h) + " ";
    d += "H" + n(r) + " " + arc(0, h - r);
    if (side === "l") d += "V" + n(cut[2]) + " " + tip + "L0 " + n(cut[1]) + " ";
    d += "V" + n(r) + " " + arc(r, 0);
    return d + "Z";
  }
  function wedge(w, h, tx, ty) {
    var dx = tx - w / 2, dy = ty - h / 2, ab;
    if (Math.abs(dy) - Math.abs(dx * h / w) > 0) { ab = dx > 0 ? [w * 7 / 12, w * 10 / 12] : [w * 2 / 12, w * 5 / 12]; return [dy > 0 ? "b" : "t", ab[0], ab[1], tx, ty]; }
    ab = dy > 0 ? [h * 7 / 12, h * 10 / 12] : [h * 2 / 12, h * 5 / 12]; return [dx > 0 ? "r" : "l", ab[0], ab[1], tx, ty];
  }
  function cloud(w, h) {
    var pts = [], i; for (i = 0; i < 10; i++) pts.push([0.5 + 0.42 * Math.cos(rad(-90 + 36 * i)), 0.5 + 0.42 * Math.sin(rad(-90 + 36 * i))]);
    var rb = 0.6 * 2 * 0.42 * Math.sin(rad(18)), d = "M" + n(pts[0][0] * w) + " " + n(pts[0][1] * h);
    for (i = 0; i < 10; i++) { var q = pts[(i + 1) % 10]; d += " A" + n(rb * w) + " " + n(rb * h) + " 0 0 1 " + n(q[0] * w) + " " + n(q[1] * h); }
    return d + " Z";
  }
  function preset(kind, w, h, av) {
    if (w <= 0 || h <= 0) return null;
    var ss = Math.min(w, h), hc = w / 2, vc = h / 2, g = function (k, d) { return Object.prototype.hasOwnProperty.call(av, k) ? av[k] : d; }, x, dx, dy, x1, x2, y1, y2, pts, k, r;
    var one = function (d) { return [[d, true, true]]; };
    if (kind === "triangle") { x = w * pin(0, g("adj", 50000), 100000) / 100000; return one(poly([[0, h], [x, 0], [w, h]])); }
    if (kind === "rtTriangle") return one(poly([[0, h], [0, 0], [w, h]]));
    if (kind === "diamond" || kind === "flowChartDecision") return one(poly([[hc, 0], [w, vc], [hc, h], [0, vc]]));
    if (kind === "parallelogram") { x = ss * pin(0, g("adj", 25000), 100000 * w / ss) / 100000; return one(poly([[0, h], [x, 0], [w, 0], [w - x, h]])); }
    if (kind === "trapezoid") { x = ss * pin(0, g("adj", 25000), 50000 * w / ss) / 100000; return one(poly([[0, h], [x, 0], [w - x, 0], [w, h]])); }
    var reg = { pentagon: [5, -90], heptagon: [7, -90], decagon: [10, 0], dodecagon: [12, 15] }[kind];
    if (reg && Object.prototype.hasOwnProperty.call({ pentagon: 1, heptagon: 1, decagon: 1, dodecagon: 1 }, kind)) return one(poly(fit(ring(reg[0], reg[1]), w, h)));
    if (kind === "hexagon") { x = ss * pin(0, g("adj", 25000), 50000 * w / ss) / 100000; return one(poly([[0, vc], [x, 0], [w - x, 0], [w, vc], [w - x, h], [x, h]])); }
    if (kind === "octagon") { x = ss * pin(0, g("adj", 29289), 50000) / 100000; return one(poly([[0, x], [x, 0], [w - x, 0], [w, x], [w, h - x], [w - x, h], [x, h], [0, h - x]])); }
    if (kind === "chevron" || kind === "homePlate") {
      x = ss * pin(0, g("adj", 50000), 100000 * w / ss) / 100000;
      return one(poly([[0, 0], [w - x, 0], [w, vc], [w - x, h], [0, h]].concat(kind === "chevron" ? [[x, vc]] : [])));
    }
    if (kind === "rightArrow" || kind === "leftArrow" || kind === "notchedRightArrow") {
      dy = h * pin(0, g("adj1", 50000), 100000) / 200000; dx = ss * pin(0, g("adj2", 50000), 100000 * w / ss) / 100000; y1 = vc - dy; y2 = vc + dy;
      if (kind === "leftArrow") return one(poly([[w, y1], [dx, y1], [dx, 0], [0, vc], [dx, h], [dx, y2], [w, y2]]));
      pts = [[0, y1], [w - dx, y1], [w - dx, 0], [w, vc], [w - dx, h], [w - dx, y2], [0, y2]];
      return one(poly(pts.concat(kind === "notchedRightArrow" ? [[dy * dx / vc, vc]] : [])));
    }
    if (kind === "upArrow" || kind === "downArrow") {
      dx = w * pin(0, g("adj1", 50000), 100000) / 200000; dy = ss * pin(0, g("adj2", 50000), 100000 * h / ss) / 100000; x1 = hc - dx; x2 = hc + dx;
      if (kind === "upArrow") return one(poly([[x1, h], [x1, dy], [0, dy], [hc, 0], [w, dy], [x2, dy], [x2, h]]));
      return one(poly([[x1, 0], [x1, h - dy], [0, h - dy], [hc, h], [w, h - dy], [x2, h - dy], [x2, 0]]));
    }
    if (kind === "leftRightArrow") {
      dy = h * pin(0, g("adj1", 50000), 100000) / 200000; dx = ss * pin(0, g("adj2", 50000), 50000 * w / ss) / 100000; y1 = vc - dy; y2 = vc + dy;
      return one(poly([[0, vc], [dx, 0], [dx, y1], [w - dx, y1], [w - dx, 0], [w, vc], [w - dx, h], [w - dx, y2], [dx, y2], [dx, h]]));
    }
    if (kind === "upDownArrow") {
      dx = w * pin(0, g("adj1", 50000), 100000) / 200000; dy = ss * pin(0, g("adj2", 50000), 50000 * h / ss) / 100000; x1 = hc - dx; x2 = hc + dx;
      return one(poly([[hc, 0], [w, dy], [x2, dy], [x2, h - dy], [w, h - dy], [hc, h], [0, h - dy], [x1, h - dy], [x1, dy], [0, dy]]));
    }
    if (kind.indexOf("star") === 0 && /^\d+$/.test(kind.slice(4)) && Object.prototype.hasOwnProperty.call(STARS, String(int(kind.slice(4))))) {
      k = int(kind.slice(4)); return one(poly(fit(ring(k, -90, pin(0, g("adj", STARS[k]), 50000) / 50000), w, h)));
    }
    if (kind === "wedgeRectCallout" || kind === "wedgeRoundRectCallout" || kind === "wedgeEllipseCallout" || kind === "cloudCallout") {
      var tx = hc + w * g("adj1", -20833) / 100000, ty = vc + h * g("adj2", 62500) / 100000, nx, ny;
      if (kind === "wedgeEllipseCallout") {
        var t = Math.atan2((ty - vc) * w, (tx - hc) * h), p = [hc + hc * Math.cos(t + rad(11)), vc + vc * Math.sin(t + rad(11))], q = [hc + hc * Math.cos(t - rad(11)), vc + vc * Math.sin(t - rad(11))];
        return one("M" + n(p[0]) + " " + n(p[1]) + " A" + n(hc) + " " + n(vc) + " 0 1 1 " + n(q[0]) + " " + n(q[1]) + " L" + n(tx) + " " + n(ty) + " Z");
      }
      if (kind === "cloudCallout") {
        var out = [[cloud(w, h), true, true]];
        nx = (tx - hc) / hc; ny = (ty - vc) / vc;
        if (nx * nx + ny * ny > 1) [[0, 0.025], [0.2, 0.04], [0.4, 0.06]].forEach(function (fr) { out.push([oval(tx + (hc - tx) * fr[0], ty + (vc - ty) * fr[0], ss * fr[1], ss * fr[1]), true, true]); });
        return out;
      }
      r = kind === "wedgeRoundRectCallout" ? ss * pin(0, g("adj3", 16667), 50000) / 100000 : 0;
      return one(callBox(w, h, r, wedge(w, h, tx, ty)));
    }
    if (kind === "cloud") return one(cloud(w, h));
    if (kind === "plus") { x = ss * pin(0, g("adj", 25000), 50000) / 100000; return one(poly([[0, x], [x, x], [x, 0], [w - x, 0], [w - x, x], [w, x], [w, h - x], [w - x, h - x], [w - x, h], [x, h], [x, h - x], [0, h - x]])); }
    if (kind === "heart") return one("M" + n(hc) + " " + n(h / 4) + " C" + n(hc + w * 10 / 48) + " " + n(-h / 3) + " " + n(hc + w * 49 / 48) + " " + n(h / 4) + " " + n(hc) + " " + n(h) +
      " C" + n(hc - w * 49 / 48) + " " + n(h / 4) + " " + n(hc - w * 10 / 48) + " " + n(-h / 3) + " " + n(hc) + " " + n(h / 4) + " Z");
    if (kind === "donut") { var dr = ss * pin(0, g("adj", 25000), 50000) / 100000; return one(oval(hc, vc, hc, vc) + (hc > dr && vc > dr ? " " + oval(hc, vc, hc - dr, vc - dr) : "")); }
    if (kind === "arc" || kind === "pie" || kind === "chord") {
      var se = { arc: [16200000, 0], pie: [0, 16200000], chord: [2700000, 16200000] }[kind], st = g("adj1", se[0]) / 60000, en = g("adj2", se[1]) / 60000;
      var sw = ((en - st) % 360 + 360) % 360 || 360;
      if (sw >= 360) return one(oval(hc, vc, hc, vc));
      var p0 = onOval(w, h, st), q0 = onOval(w, h, st + sw), a = "A" + n(hc) + " " + n(vc) + " 0 " + (sw > 180 ? 1 : 0) + " 1 " + n(q0[0]) + " " + n(q0[1]);
      if (kind === "arc") return [["M" + n(p0[0]) + " " + n(p0[1]) + " " + a + " L" + n(hc) + " " + n(vc) + " Z", true, false], ["M" + n(p0[0]) + " " + n(p0[1]) + " " + a, false, true]];
      return one(kind === "pie" ? "M" + n(hc) + " " + n(vc) + " L" + n(p0[0]) + " " + n(p0[1]) + " " + a + " Z" : "M" + n(p0[0]) + " " + n(p0[1]) + " " + a + " Z");
    }
    // the half frame: a frame's top and left sides, their ends cut on the slant (the presentation format's own definition, round step R5: the owner's
    // observation 40.2f, a form a file used that was drawn as its box)
    if (kind === "halfFrame") {
      var a2h = pin(0, g("adj2", 33333), 100000 * w / ss), hx1 = ss * a2h / 100000, hg2 = h - h * hx1 / w, a1h = pin(0, g("adj1", 33333), 100000 * hg2 / ss), hy1 = ss * a1h / 100000;
      return one(poly([[0, 0], [w, 0], [w - hy1 * w / h, hy1], [hx1, hy1], [hx1, h - hx1 * h / w], [0, h]]));
    }
    if (kind === "frame") { x = ss * pin(0, g("adj1", 12500), 50000) / 100000; return one("M0 0 H" + n(w) + " V" + n(h) + " H0 Z M" + n(x) + " " + n(x) + " H" + n(w - x) + " V" + n(h - x) + " H" + n(x) + " Z"); }
    if (kind === "snip1Rect") { x = ss * pin(0, g("adj", 16667), 50000) / 100000; return one(poly([[0, 0], [w - x, 0], [w, x], [w, h], [0, h]])); }
    if (kind === "snip2SameRect") {
      x1 = ss * pin(0, g("adj1", 16667), 50000) / 100000; x2 = ss * pin(0, g("adj2", 0), 50000) / 100000;
      return one(poly([[x1, 0], [w - x1, 0], [w, x1], [w, h - x2], [w - x2, h], [x2, h], [0, h - x2], [0, x1]]));
    }
    if (kind === "round1Rect") { r = ss * pin(0, g("adj", 16667), 50000) / 100000; return one("M0 0 H" + n(w - r) + " A" + n(r) + " " + n(r) + " 0 0 1 " + n(w) + " " + n(r) + " V" + n(h) + " H0 Z"); }
    if (kind === "leftBracket" || kind === "rightBracket") {          // a bracket: its curve drawn, the space it holds filled
      var by = ss * pin(0, g("adj", 8333), 50000 * h / ss) / 100000, bd = kind === "leftBracket" ? "M" + n(w) + " " + n(h) + " A" + n(w) + " " + n(by) + " 0 0 1 0 " + n(h - by) + " V" + n(by) + " A" + n(w) + " " + n(by) + " 0 0 1 " + n(w) + " 0"
        : "M0 0 A" + n(w) + " " + n(by) + " 0 0 1 " + n(w) + " " + n(by) + " V" + n(h - by) + " A" + n(w) + " " + n(by) + " 0 0 1 0 " + n(h);
      return [[bd + " Z", true, false], [bd, false, true]];
    }
    if (kind === "bracketPair") {
      x = ss * pin(0, g("adj", 16667), 50000) / 100000;
      var lb = "M" + n(x) + " " + n(h) + " A" + n(x) + " " + n(x) + " 0 0 1 0 " + n(h - x) + " V" + n(x) + " A" + n(x) + " " + n(x) + " 0 0 1 " + n(x) + " 0";
      var rb2 = "M" + n(w - x) + " 0 A" + n(x) + " " + n(x) + " 0 0 1 " + n(w) + " " + n(x) + " V" + n(h - x) + " A" + n(x) + " " + n(x) + " 0 0 1 " + n(w - x) + " " + n(h);
      return [[callBox(w, h, x), true, false], [lb + " " + rb2, false, true]];
    }
    if (kind === "leftBrace" || kind === "rightBrace") {
      var a2 = pin(0, g("adj2", 50000), 100000), q3 = Math.min(100000 - a2, a2) / 2, cy1 = ss * pin(0, g("adj1", 8333), q3 * h / ss) / 100000, cy3 = h * a2 / 100000, R = " A" + n(hc) + " " + n(cy1) + " 0 0 ";
      var cd = kind === "leftBrace" ? "M" + n(w) + " " + n(h) + R + "1 " + n(hc) + " " + n(h - cy1) + " V" + n(cy3 + cy1) + R + "0 0 " + n(cy3) + R + "0 " + n(hc) + " " + n(cy3 - cy1) + " V" + n(cy1) + R + "1 " + n(w) + " 0"
        : "M0 0" + R + "1 " + n(hc) + " " + n(cy1) + " V" + n(cy3 - cy1) + R + "0 " + n(w) + " " + n(cy3) + R + "0 " + n(hc) + " " + n(cy3 + cy1) + " V" + n(h - cy1) + R + "1 0 " + n(h);
      return [[cd + " Z", true, false], [cd, false, true]];
    }
    if (kind === "teardrop") {
      var ta = pin(0, g("adj", 100000), 200000) / 100000, tdx = hc + hc * ta, tdy = vc - vc * ta;
      return one("M0 " + n(vc) + " A" + n(hc) + " " + n(vc) + " 0 0 1 " + n(hc) + " 0 L" + n(tdx) + " " + n(tdy) + " L" + n(w) + " " + n(vc) + " A" + n(hc) + " " + n(vc) + " 0 0 1 " + n(hc) + " " + n(h) +
        " A" + n(hc) + " " + n(vc) + " 0 0 1 0 " + n(vc) + " Z");
    }
    return null;
  }
  // ---- a preset shape read from the table (plan step SH1, decision 1900). The presentation format is an open standard, and the standard
  // itself says what each preset is, as data (`PDEFS`, presetdefs.js: its adjustments, its guides as formulas, its handles, its
  // connection sites, the box its words stand in, its paths). One rule reads it, for any shape of the table, in any unit:
  //   defOf(kind, w, h, av) -> { paths: [[d, filled, edged, tag?]], sites: [[x, y, degrees]] (parts of the box), box: [l, t, r, b]
  //     (where its words stand, parts of the box) }, or null where the table has no such shape; `tag`: "lt", "ltl", "dk", "dkl" where
  //     the format draws a part lighter or darker than the shape's fill (a cube's sides, a bevel's edges)
  //   defHandles(kind, w, h, av) -> [{ x, y, put(px, py) -> adjustments }]: where each handle stands and what the adjustments are with
  //     it brought to a point (the reverse of the format's own formula, found by one fixed rule: the handle's adjustment is tried
  //     between its own limits, ever closer, until the handle stands nearest the point)
  // The forms `preset` draws by hand keep their own rule (their drawings are frozen by tests/test_brand.py); tools/check-presets.mjs
  // holds that the two agree wherever both speak. A formula is data read by fixed rules, never run as a script.
  var PCACHE = {}, SHADES = { L: "lt", l: "ltl", D: "dk", d: "dkl" }, A6 = PI / 180 / 60000;
  function defParse(kind) {
    if (Object.prototype.hasOwnProperty.call(PCACHE, kind)) return PCACHE[kind];
    var row = typeof kind === "string" && Object.prototype.hasOwnProperty.call(PDEFS, kind) ? PDEFS[kind] : null, d = null, sp = function (s, by) { return s ? s.split(by) : []; };
    if (row) d = { av: sp(row[0], ",").map(function (x) { x = x.split(" "); return [x[0], +x[1]]; }), gd: sp(row[1], ";").map(function (x) { return x.split(" "); }),
      ah: sp(row[2], ";").map(function (x) { return x.split(" "); }), cx: sp(row[3], ";").map(function (x) { return x.split(" "); }), tr: row[4].split(" "),
      ps: sp(row[5], "|").map(function (x) { var i = x.indexOf(":"), fl = x.slice(0, i).split(","); return { w: +fl[0] || 0, h: +fl[1] || 0, f: fl[2], s: fl[3] !== "0", c: sp(x.slice(i + 1), " ") }; }) };
    return (PCACHE[kind] = d);
  }
  // the values a shape's formulas give in a box of w by h: the format's own names (w, h, hc, vc, ss, wd2, cd4...), its adjustments
  // (as given, else their defaults) and its guides in their order; angles in 60000ths of a degree. `$` reads a name or a number
  function defEnv(d, w, h, av) {
    var ss = Math.min(w, h), E = { w: w, h: h, l: 0, t: 0, r: w, b: h, hc: w / 2, vc: h / 2, ss: ss, ls: Math.max(w, h), cd2: 10800000, cd4: 5400000, cd8: 2700000, "3cd4": 16200000, "3cd8": 8100000, "5cd8": 13500000, "7cd8": 18900000 };
    var V = function (s) {
      if (Object.prototype.hasOwnProperty.call(E, s)) return E[s];
      var c = s.charCodeAt(0); if ((c >= 48 && c <= 57) || c === 45) { var v = +s; if (isFinite(v)) return v; }
      var m = /^(wd|hd|ssd)(\d+)$/.exec(s); return m ? (E[s] = (m[1] === "wd" ? w : m[1] === "hd" ? h : ss) / +m[2]) : 0;
    };
    d.av.forEach(function (a) { E[a[0]] = av && typeof av[a[0]] === "number" && isFinite(av[a[0]]) ? av[a[0]] : a[1]; });
    d.gd.forEach(function (g) {
      var o = g[1], x = V(g[2]), y = g.length > 3 ? V(g[3]) : 0, z = g.length > 4 ? V(g[4]) : 0, v;
      if (o === "val") v = x; else if (o === "*/") v = z ? x * y / z : 0; else if (o === "+-") v = x + y - z; else if (o === "+/") v = z ? (x + y) / z : 0;
      else if (o === "?:") v = x > 0 ? y : z; else if (o === "abs") v = Math.abs(x); else if (o === "at2") v = Math.atan2(y, x) / A6;
      else if (o === "cat2") v = x * Math.cos(Math.atan2(z, y)); else if (o === "sat2") v = x * Math.sin(Math.atan2(z, y));
      else if (o === "cos") v = x * Math.cos(y * A6); else if (o === "sin") v = x * Math.sin(y * A6); else if (o === "tan") v = x * Math.tan(y * A6);
      else if (o === "max") v = Math.max(x, y); else if (o === "min") v = Math.min(x, y); else if (o === "mod") v = Math.sqrt(x * x + y * y + z * z);
      else if (o === "pin") v = y < x ? x : y > z ? z : y; else if (o === "sqrt") v = Math.sqrt(Math.max(0, x)); else v = 0;
      E[g[0]] = isFinite(v) ? v : 0;
    });
    E.$ = V; return E;
  }
  function defPath(p, E, w, h) {
    var sx = p.w ? w / p.w : 1, sy = p.h ? h / p.h : 1, c = p.c, i = 0, out = "", cx = 0, cy = 0, V = E.$, k, j;
    var XY = function () { cx = V(c[i++]) * sx; cy = V(c[i++]) * sy; return n(cx) + " " + n(cy); };
    while (i < c.length) {
      k = c[i++];
      if (k === "M" || k === "L") out += (out ? " " : "") + k + XY();
      else if (k === "Q") { out += " Q" + XY(); out += " " + XY(); }
      else if (k === "C") { out += " C" + XY(); out += " " + XY(); out += " " + XY(); }
      else if (k === "A") {                                           // an arc from where the path stands: its radii, where it starts and how far it turns (the angles as they look, as the format says them)
        var rx = Math.abs(V(c[i++]) * sx), ry = Math.abs(V(c[i++]) * sy), st = V(c[i++]) * A6, sw = V(c[i++]) * A6;
        var conv = function (a) { var b = Math.atan2(rx * Math.sin(a), ry * Math.cos(a)); return b + 2 * PI * Math.round((a - b) / (2 * PI)); };
        var t1 = conv(st), t2 = conv(st + sw), ox = cx - rx * Math.cos(t1), oy = cy - ry * Math.sin(t1), parts = Math.max(1, Math.ceil(Math.abs(t2 - t1) / (PI / 2) - 1e-9));
        for (j = 1; j <= parts; j++) { var tt = t1 + (t2 - t1) * j / parts; cx = ox + rx * Math.cos(tt); cy = oy + ry * Math.sin(tt); out += (rx > 0 && ry > 0 ? " A" + n(rx) + " " + n(ry) + " 0 0 " + (sw > 0 ? 1 : 0) + " " : " L") + n(cx) + " " + n(cy); }
      }
      else if (k === "Z") out += " Z";
    }
    var tag = SHADES[p.f]; return tag ? [out, true, p.s, tag] : [out, p.f !== "n", p.s];
  }
  function defOf(kind, w, h, av) {
    var d = defParse(kind); if (!d || !(w > 0 && h > 0)) return null;
    var E = defEnv(d, w, h, isObj(av) ? av : {}), V = E.$;
    return { paths: d.ps.map(function (p) { return defPath(p, E, w, h); }).filter(function (x) { return x[0]; }),
      sites: d.cx.map(function (c) { return [V(c[1]) / w, V(c[2]) / h, ((Math.round(V(c[0]) / 5400000) * 90) % 360 + 360) % 360]; }),
      box: (function (l, t, r, b) { return [Math.min(l, r), Math.min(t, b), Math.max(l, r), Math.max(t, b)]; })(V(d.tr[0]) / w, V(d.tr[1]) / h, V(d.tr[2]) / w, V(d.tr[3]) / h) };
  }
  function defHandles(kind, w, h, av) {
    var d = defParse(kind); if (!d || !(w > 0 && h > 0)) return [];
    av = isObj(av) ? av : {};
    var E0 = defEnv(d, w, h, av), V0 = E0.$;
    // the adjustment `name`, between `lo` and `hi`, with which the handle stands nearest the point: tried at 24 places, then again
    // round the best, five times over; `set`: the adjustments already found for this handle
    var solve = function (a, name, lo, hi, px, py, set) {
      if (hi < lo) { var s0 = lo; lo = hi; hi = s0; }
      lo = Math.max(lo, -1000000); hi = Math.min(hi, 21600000);      // a handle the format lets go anywhere (a callout's pointer) is held within ten times its shape
      var p = lo, q = hi, best = lo, bd = Infinity, r, i, v, t, E, e;
      for (r = 0; r < 5; r++) {
        for (i = 0; i <= 24; i++) { v = p + (q - p) * i / 24; t = Object.assign({}, av, set); t[name] = v; E = defEnv(d, w, h, t); e = Math.pow(E.$(a[7]) - px, 2) + Math.pow(E.$(a[8]) - py, 2); if (e < bd - 1e-9) { bd = e; best = v; } }
        var st = (q - p) / 24; p = Math.max(lo, best - st); q = Math.min(hi, best + st);
      }
      return Math.round(best);
    };
    return d.ah.map(function (a) {
      return { x: V0(a[7]), y: V0(a[8]), put: function (px, py) {
        var o = {}, refs = [[a[1], a[2], a[3]], [a[4], a[5], a[6]]].filter(function (x) { return x[0] !== "-"; }), k;
        for (k = 0; k < (refs.length > 1 ? 4 : 1); k++) refs.forEach(function (x) { o[x[0]] = solve(a, x[0], V0(x[1]), V0(x[2]), px, py, o); });      // two adjustments on one handle: each found with the other as it stands, four times round
        return o;
      } };
    });
  }
  // where a shape's words stand in its box, as parts of it [left, top, right, foot], or null for the whole box: the format's own box
  // for the words of a preset that joined the gallery in plan step SH1 (the first six families keep the whole box, as they were drawn)
  var FIRST = 31;
  function wordsBox(q) {
    if (!q || q.k !== "shape" || typeof q.p !== "string") return null;
    var i = PRESETS.indexOf(q.p); if (i >= 0 && i < FIRST && !q.wb) return null;      // `wb` (step OP1): a shape brought in from a file has its words where the format puts them, whichever family it is of
    if (ruleHas(q.p)) { var ob = (ruleOf(q.p, +q.w || 0, +q.h || 0, q.av) || {}).box; return ob || null; }      // a shape by rule says its own room for words (plan step SH6)
    var d = defOf(q.p, +q.w || 0, +q.h || 0, q.av), b = d && d.box;
    return b && b[2] - b[0] > 0.05 && b[3] - b[1] > 0.05 ? [pin(0, b[0], 1), pin(0, b[1], 1), pin(0, b[2], 1), pin(0, b[3], 1)] : null;
  }
  // a shape's outline in its box of `w` by `h` (any unit), as [[path data, filled, edged]]: the presentation format's own definition of the form
  // (`preset`, the same rule the template's reader in templates/brand.js draws by), a line from corner to corner, an elbow connector
  // through the middle, a curved one bending through the middle (a presentation program's bentConnector3 and curvedConnector3).
  // `o` gives a line's arrowheads (`a1` at its start, `a2` at its end) and its width `lw` in the same unit: a head is drawn in the
  // line's colour (a fourth element "head": filled with the outline's colour), three times as long as the line is wide; and the way
  // an elbow or a curve takes (`way`, step S6c): none, across first and down in the middle; "v", down first and across in the
  // middle; "hv", across then down, and "vh", down then across: one bend (a presentation program's bentConnector2, curvedConnector2: a quarter
  // of an oval). A head points the way its end runs
  // Since round step R9 a head ends in a sharp point (the owner's observation 60: "The arrow is supposed to be sharp"): a filled head's
  // tip is the line's end and the line stops inside the head (`back`: how far before its end); an open head is two strokes that meet
  // in a point at the line's end (its fourth element "vee": drawn with a mitred join). `o.bend`: where a line that bends does so, in
  // the unit of `w` and `h` (see `route`)
  // `Wd`: how wide the head is (round step R11: an arrowhead's size, its width and its length each its own; none said: as long as wide)
  function head(type, tip, dir, L, lw, Wd) {
    var Hw = (Wd > 0 ? Wd : L) / 2, px = -dir[1], py = dir[0], bx = tip[0] - dir[0] * L, by = tip[1] - dir[1] * L, P = function (x, y) { return n(x) + " " + n(y); };
    if (type === "arrow") { var m = lw * 1.118, vx = tip[0] - dir[0] * m, vy = tip[1] - dir[1] * m; return ["M" + P(bx + px * Hw, by + py * Hw) + " L" + P(vx, vy) + " L" + P(bx - px * Hw, by - py * Hw), false, true, "vee"]; }
    if (type === "stealth") return ["M" + P(tip[0], tip[1]) + " L" + P(bx + px * Hw, by + py * Hw) + " L" + P(tip[0] - dir[0] * L * 0.6, tip[1] - dir[1] * L * 0.6) + " L" + P(bx - px * Hw, by - py * Hw) + " Z", true, false, "head"];
    if (type === "oval") { var rx = L * 0.4, ry = Hw * 0.8, an = n(Math.atan2(dir[1], dir[0]) * 180 / Math.PI), A = " A" + n(rx) + " " + n(ry) + " " + an + " 1 1 "; return ["M" + P(tip[0] - dir[0] * rx, tip[1] - dir[1] * rx) + A + P(tip[0] + dir[0] * rx, tip[1] + dir[1] * rx) + A + P(tip[0] - dir[0] * rx, tip[1] - dir[1] * rx) + " Z", true, false, "head"]; }
    if (type === "diamond") return ["M" + P(tip[0] + dir[0] * L / 2, tip[1] + dir[1] * L / 2) + " L" + P(tip[0] + px * Hw, tip[1] + py * Hw) + " L" + P(tip[0] - dir[0] * L / 2, tip[1] - dir[1] * L / 2) + " L" + P(tip[0] - px * Hw, tip[1] - py * Hw) + " Z", true, false, "head"];
    return ["M" + P(tip[0], tip[1]) + " L" + P(bx + px * Hw, by + py * Hw) + " L" + P(bx - px * Hw, by - py * Hw) + " Z", true, false, "head"];
  }
  var BACK = { tri: 0.6, stealth: 0.5 };                              // how far inside a filled head the line stops, in head lengths
  // the corners a line that bends runs through, in its own frame (its start at 0 0, its end at `w` `h`), by its way and its bends:
  // none, across, down at its first bend (half way unless said), across; "v" the same down first; "hv" and "vh" one corner; "h4",
  // "v4" three corners (its second bend the level its third part runs at); "h5", "v5" four. A bend may lie beyond the line's own
  // box: that is how a line swings out and round. One rule for whoever draws, measures or writes a line (round step R9)
  function route(w, h, way, bend) {
    var b = Array.isArray(bend) ? bend : [], f = function (i, d) { return typeof b[i] === "number" && isFinite(b[i]) ? b[i] : d; }, b1, b2, b3;
    if (way === "hv") return [[0, 0], [w, 0], [w, h]];
    if (way === "vh") return [[0, 0], [0, h], [w, h]];
    if (way === "v") { b1 = f(0, h / 2); return [[0, 0], [0, b1], [w, b1], [w, h]]; }
    if (way === "h4") { b1 = f(0, w / 2); b2 = f(1, h / 2); return [[0, 0], [b1, 0], [b1, b2], [w, b2], [w, h]]; }
    if (way === "v4") { b1 = f(0, h / 2); b2 = f(1, w / 2); return [[0, 0], [0, b1], [b2, b1], [b2, h], [w, h]]; }
    if (way === "h5") { b1 = f(0, w / 2); b2 = f(1, h / 2); b3 = f(2, w / 2); return [[0, 0], [b1, 0], [b1, b2], [b3, b2], [b3, h], [w, h]]; }
    if (way === "v5") { b1 = f(0, h / 2); b2 = f(1, w / 2); b3 = f(2, h / 2); return [[0, 0], [0, b1], [b2, b1], [b2, b3], [w, b3], [w, h]]; }
    b1 = f(0, w / 2); return [[0, 0], [b1, 0], [b1, h], [w, h]];
  }
  function geom(k, w, h, o) {
    w = Math.max(0, +w || 0); h = Math.max(0, +h || 0); o = o || {};
    if (LINES.indexOf(k) >= 0) {
      var bent = BENDS.indexOf(k) >= 0, wy = bent && WAYS.indexOf(o.way) >= 0 ? o.way : "", P = bent ? route(w, h, wy, o.bend) : [[0, 0], [w, h]], np = P.length;
      var lw = +o.lw || 1, Z1 = headSize(o.z1), Z2 = headSize(o.z2), L1 = Math.max(Z1.l * lw, Z1.l), L2 = Math.max(Z2.l * lw, Z2.l), L = L2, heads = [], len = 0, i;
      for (i = 1; i < np; i++) len += Math.abs(P[i][0] - P[i - 1][0]) + Math.abs(P[i][1] - P[i - 1][1]);
      // the way each end runs: along the first and the last part that has a length
      var dirOf = function (a, z) { var dx = z[0] - a[0], dy = z[1] - a[1], m = Math.sqrt(dx * dx + dy * dy); return m > 1e-9 ? [dx / m, dy / m] : null; }, d1 = null, d2 = null;
      for (i = 1; i < np && !d1; i++) d1 = dirOf(P[0], P[i]);
      for (i = np - 2; i >= 0 && !d2; i--) d2 = dirOf(P[i], P[np - 1]);
      var Q = P.map(function (p) { return [p[0], p[1]]; });
      // an end with a head: the line stops inside a filled head, at the point where an open head's strokes meet
      var pull = function (at, from, dir, type, L) {
        var by = type === "arrow" ? lw * 1.118 : (BACK[type] || 0) * L, st = at < from ? 1 : -1, j = from, far = function (a, z) { return Math.sqrt(Math.pow(Q[a][0] - Q[z][0], 2) + Math.pow(Q[a][1] - Q[z][1], 2)); };
        while (j + st >= 0 && j + st < np && far(at, j) < 1e-9) j += st;      // parts of no length at this end go back with it
        by = Math.min(by, far(at, j) * 0.9); if (by > 0) for (var k = at; k !== j; k += st) { Q[k][0] -= dir[0] * by; Q[k][1] -= dir[1] * by; }
      };
      if (len > 0 && d1 && d2) {
        if (ENDS.indexOf(o.a1) >= 0) { heads.push(head(o.a1, [0, 0], [-d1[0], -d1[1]], L1, lw, Math.max(Z1.w * lw, Z1.w))); pull(0, 1, [-d1[0], -d1[1]], o.a1, L1); }
        if (ENDS.indexOf(o.a2) >= 0) { heads.push(head(o.a2, [w, h], d2, L2, lw, Math.max(Z2.w * lw, Z2.w))); pull(np - 1, np - 2, d2, o.a2, L2); }
      }
      var pd = "M" + n(Q[0][0]) + " " + n(Q[0][1]), xy = function (p) { return n(p[0]) + " " + n(p[1]); }, mid = function (a, z) { return [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2]; };
      if (!bent) pd += " L" + xy(Q[1]);
      else if (k === "elbow") for (i = 1; i < np; i++) pd += Math.abs(Q[i][1] - Q[i - 1][1]) < 1e-9 ? " H" + n(Q[i][0]) : Math.abs(Q[i][0] - Q[i - 1][0]) < 1e-9 ? " V" + n(Q[i][1]) : " L" + xy(Q[i]);
      else {
        // a curve rounds each corner of the same way: from its start, through the middle of every part between two corners, to its end
        // (the presentation file's curved connectors of two to five parts)
        var S = Q[0];
        for (i = 1; i < np - 1; i++) { var E2 = i === np - 2 ? Q[np - 1] : mid(Q[i], Q[i + 1]); pd += " C" + xy(mid(S, Q[i])) + " " + xy(mid(Q[i], E2)) + " " + xy(E2); S = E2; }
      }
      return [[pd, false, true]].concat(heads);
    }
    if (k === "free") {                                               // a free form: its closed runs as one path, holes by the even-odd rule; an open run a line of its own (round step R15)
      var fq = Array.isArray(o.fq) ? o.fq : [], fs = Array.isArray(o.fs) ? o.fs : [], X = function (v) { return n(v * w / 100000); }, Y = function (v) { return n(v * h / 100000); }, shut = "", open = [], faces = [];
      (Array.isArray(o.fp) ? o.fp : []).forEach(function (c, r) {
        var q = Array.isArray(fq[r]) && fq[r].length === 1 + 5 * (c.length / 2) ? fq[r] : null, m = c.length / 2, d = "", op = !!(Array.isArray(fq[r]) && fq[r][0]);
        for (var i = 0; i < m; i++) {
          if (!i) { d = "M" + X(c[0]) + " " + Y(c[1]); continue; }
          d += seg(i - 1, i);
        }
        function seg(a, b) {
          if (q) { var o1 = 1 + 5 * a, i1 = 1 + 5 * b; if (q[o1 + 3] !== c[2 * a] || q[o1 + 4] !== c[2 * a + 1] || q[i1 + 1] !== c[2 * b] || q[i1 + 2] !== c[2 * b + 1]) return " C" + X(q[o1 + 3]) + " " + Y(q[o1 + 4]) + " " + X(q[i1 + 1]) + " " + Y(q[i1 + 2]) + " " + X(c[2 * b]) + " " + Y(c[2 * b + 1]); }
          return " L" + X(c[2 * b]) + " " + Y(c[2 * b + 1]);
        }
        if (op) { open.push(d); return; }
        if (FTAGS.indexOf(fs[r]) >= 0) { faces.push([d + (q ? seg(m - 1, 0) : "") + " Z", true, true, fs[r]]); return; }      // a face (plan step SH10): its own path over the rest, lighter or darker
        shut += (shut ? " " : "") + d + (q ? seg(m - 1, 0) : "") + " Z";
      });
      return (shut ? [[shut, true, true]] : []).concat(faces, open.map(function (d) { return [d, false, true]; }));
    }
    if (ruleHas(k)) { var of = ruleOf(k, w, h, o.av, o.ph); return of ? geom("free", w, h, { fp: of.fp, fq: of.fq, fs: of.fs }) : []; }      // a shape by rule answers a free form (plan step SH6)
    if (k === "ellipse") return w > 0 && h > 0 ? [[oval(w / 2, h / 2, w / 2, h / 2), true, true]] : [];
    var av = isObj(o.av) ? o.av : {};
    if (k === "roundRect") return w > 0 && h > 0 ? [[callBox(w, h, Math.min(w, h) * Math.max(0, Math.min(50000, typeof av.adj === "number" ? av.adj : 16667)) / 100000), true, true]] : [];
    if (k === "rect" || k === "text" || k === "pic" || k === "icon") return [["M0 0 H" + n(w) + " V" + n(h) + " H0 Z", true, true]];
    var own = preset(k, w, h, av), def = own ? null : defOf(k, w, h, av);      // a form drawn by hand keeps its rule; any other preset is read from the format's own table (plan step SH1)
    return own || (def && def.paths.length ? def.paths : [["M0 0 H" + n(w) + " V" + n(h) + " H0 Z", true, true]]);
  }

  // ---- each form's own connection sites (round step R9; the owner's observation 50: "each shape's own connection points... not the
  // middles of its box's four sides"). `sites(thing)` -> [{ x, y, out: [ux, uy] }]: where a line may join the thing, each a place in
  // its box as parts of its width and height (flipped with a flipped thing) and the way a line leaves there; the order is the form's
  // own list in a presentation file, so a site's place in it is what a written connector names. A form with no list of its own (and
  // every thing that is no shape) has the middles of its box's four sides: top, left, foot, right. One table for the editing screen's
  // dots, the rule that lays lines and the file writer
  var S4 = [[0.5, 0, 270], [0, 0.5, 180], [0.5, 1, 90], [1, 0.5, 0]], K45 = 0.5 - Math.SQRT1_2 / 2;
  var OVAL8 = [[0.5, 0, 270], [K45, K45, 270], [0, 0.5, 180], [K45, 1 - K45, 90], [0.5, 1, 90], [1 - K45, 1 - K45, 90], [1, 0.5, 0], [1 - K45, K45, 270]];
  var FIVE = [[0.5, 0, 270], [0, 0.382, 180], [0.191, 1, 90], [0.809, 1, 90], [1, 0.382, 0]];
  var SITE_OF = {
    ellipse: function () { return OVAL8; }, wedgeEllipseCallout: function () { return OVAL8; },
    triangle: function (w, h, g) { var a = Math.max(0, Math.min(100000, g("adj", 50000))) / 100000; return [[a, 0, 270], [a / 2, 0.5, 180], [0, 1, 90], [a, 1, 90], [1, 1, 90], [(1 + a) / 2, 0.5, 0]]; },
    rtTriangle: function () { return [[0, 0, 270], [0, 0.5, 180], [0, 1, 90], [0.5, 1, 90], [1, 1, 90], [0.5, 0.5, 0]]; },
    pentagon: function () { return FIVE; }, star5: function () { return FIVE; },
    hexagon: function (w, h, g) { var x = w > 0 ? Math.min(0.5, Math.min(w, h) * Math.max(0, Math.min(50000, g("adj", 25000))) / 100000 / w) : 0.25; return [[1, 0.5, 0], [1 - x, 1, 90], [x, 1, 90], [0, 0.5, 180], [x, 0, 270], [1 - x, 0, 270]]; },
    octagon: function (w, h, g) { var x = w > 0 ? Math.min(0.5, Math.min(w, h) * Math.max(0, Math.min(50000, g("adj", 29289))) / 100000 / w) : 0.29, y = h > 0 ? Math.min(0.5, x * w / h) : 0.29; return [[1, y, 0], [1, 1 - y, 0], [1 - x, 1, 90], [x, 1, 90], [0, 1 - y, 180], [0, y, 180], [x, 0, 270], [1 - x, 0, 270]]; },
    rightArrow: function (w, h, g) { var x = 1 - ax(w, h, g, w); return [[x, 0, 270], [0, 0.5, 180], [x, 1, 90], [1, 0.5, 0]]; },
    leftArrow: function (w, h, g) { var x = ax(w, h, g, w); return [[x, 0, 270], [0, 0.5, 180], [x, 1, 90], [1, 0.5, 0]]; },
    upArrow: function (w, h, g) { var y = ax(w, h, g, h); return [[0.5, 0, 270], [0, y, 180], [0.5, 1, 90], [1, y, 0]]; },
    downArrow: function (w, h, g) { var y = 1 - ax(w, h, g, h); return [[0.5, 0, 270], [0, y, 180], [0.5, 1, 90], [1, y, 0]]; },
    leftRightArrow: function (w, h, g) { var x = Math.min(0.5, ax(w, h, g, w)); return [[1, 0.5, 0], [1 - x, 1, 90], [x, 1, 90], [0, 0.5, 180], [x, 0, 270], [1 - x, 0, 270]]; },
    chevron: function (w, h, g) { var x = ax(w, h, g, w, "adj"); return [[1 - x, 0, 270], [x, 0.5, 180], [1 - x, 1, 90], [1, 0.5, 0]]; },
    homePlate: function (w, h, g) { var x = (1 - ax(w, h, g, w, "adj")) / 2; return [[x, 0, 270], [0, 0.5, 180], [x, 1, 90], [1, 0.5, 0]]; },
    star6: function () { return [[1, 0.25, 0], [1, 0.75, 0], [0.5, 1, 90], [0, 0.75, 180], [0, 0.25, 180], [0.5, 0, 270]]; },
    star8: function () { return [[1, 0.5, 0], [1 - K45, 1 - K45, 90], [0.5, 1, 90], [K45, 1 - K45, 90], [0, 0.5, 180], [K45, K45, 270], [0.5, 0, 270], [1 - K45, K45, 270]]; },
    wedgeRectCallout: tipped, wedgeRoundRectCallout: tipped,
    cloudCallout: function (w, h, g) { return [[0, 0.5, 180], [0.5, 1, 90], [1, 0.5, 0], [0.5, 0, 270], tip(g)]; },
    leftBracket: function () { return [[1, 0, 270], [0, 0.5, 180], [1, 1, 90]]; }, leftBrace: function () { return [[1, 0, 270], [0, 0.5, 180], [1, 1, 90]]; },
    rightBracket: function () { return [[0, 0, 270], [0, 1, 90], [1, 0.5, 0]]; }, rightBrace: function () { return [[0, 0, 270], [1, 0.5, 0], [0, 1, 90]]; }
  };
  function ax(w, h, g, of, name) { return of > 0 ? Math.max(0, Math.min(1, Math.min(w, h) * Math.max(0, g(name || "adj2", 50000)) / 100000 / of)) : 0.5; }      // a head's (or a notch's) length as a part of the side it lies along
  function tip(g) { var x = 0.5 + g("adj1", -20833) / 100000, y = 0.5 + g("adj2", 62500) / 100000, dx = x - 0.5, dy = y - 0.5; return [x, y, Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 180 : 0) : dy < 0 ? 270 : 90]; }      // a callout's pointer
  function tipped(w, h, g) { return S4.concat([tip(g)]); }
  function sites(q) {
    q = isObj(q) ? q : {};
    var av = isObj(q.av) ? q.av : {}, g = function (k, dflt) { return typeof av[k] === "number" && isFinite(av[k]) ? av[k] : dflt; };
    var def = q.k === "shape" && !ruleHas(q.p) && !Object.prototype.hasOwnProperty.call(SITE_OF, q.p) ? defOf(q.p, +q.w || 0, +q.h || 0, av) : null;      // a preset of the table has the format's own sites (plan step SH1)
    var ow = q.k === "shape" && ruleHas(q.p) ? ruleOf(q.p, +q.w || 0, +q.h || 0, av) : null;      // a shape by rule says its own sites (plan step SH6)
    var list = ow ? ow.sites : q.k === "shape" && Object.prototype.hasOwnProperty.call(SITE_OF, q.p) ? SITE_OF[q.p](+q.w || 0, +q.h || 0, g) : def && def.sites.length ? def.sites : S4;
    return list.slice(0, SITE_MAX).map(function (s) {
      var t = s[2] * Math.PI / 180, x = s[0], y = s[1], ux = Math.round(Math.cos(t)), uy = Math.round(Math.sin(t));
      if (q.fh) { x = 1 - x; ux = -ux; } if (q.fv) { y = 1 - y; uy = -uy; }
      return { x: x, y: y, out: [ux || 0, uy || 0] };
    });
  }

  // ---- a family a device may lack, and what stands in for it (round step R5; the owner's observation 40.2b: "the nearest of the same
  // kind (a sans for a sans), the panel saying which"). One fixed rule on the family's own name: its kind (a face with serifs, one without,
  // one of even width), never a family typed for one file. A family with "serif" in its name (not "sans serif"), or one of the common book
  // faces, has serifs; "mono", "code" or a common typewriter face is of even width; any other is without serifs (most faces a slide names
  // are). What stands in is the device's own face of that kind (the stylesheet's generic family): never the house's reading face, which has
  // serifs. `faceKind(fam)` -> "serif" | "sans" | "mono"; `face(fam)` -> the family and its stand-in, for a style; `faceHas(fam)` -> whether
  // this device draws the family itself (measured; unknown, true, where there is nothing to measure with)
  var SERIF = /(^|\b)(times|georgia|garamond|cambria|palatino|baskerville|bodoni|didot|caslon|minion|merriweather|playfair|lora|constantia|century schoolbook|century old style|rockwell|bookman|book antiqua|calisto|perpetua|sylfaen|charter|cochin|hoefler|sitka|crimson|libre baskerville|pt serif|noto serif|source serif|dejavu serif|liberation serif|caladea|fraunces|bembo|goudy|jenson|sabon|trajan|big caslon|cooper|clarendon)(\b|$)/i;
  var MONO = /(\bmono|mono\b|\bcode\b|courier|consolas|menlo|monaco|lucida console|typewriter|\bocr)/i;
  function faceKind(fam) { var f = String(fam || ""); return MONO.test(f) ? "mono" : /sans/i.test(f) ? "sans" : /serif/i.test(f) || SERIF.test(f) ? "serif" : "sans"; }
  // the stand-ins of each kind, as a stylesheet gives them (the common faces every device of that kind has, then its generic family)
  var KIND_STACK = { sans: "Arial, Helvetica, sans-serif", serif: '"Times New Roman", Times, serif', mono: '"Courier New", Courier, monospace' };
  function standIn(fam) { return KIND_STACK[faceKind(fam)]; }
  function face(fam) { var f = font(fam); return f ? '"' + f + '", ' + standIn(f) : ""; }
  var hasMemo = {}, hasCtx = null;
  function faceHas(fam) {
    var f = font(fam); if (!f) return true; if (hasMemo[f]) return true;      // only a family found is remembered: one not loaded yet is asked again
    var D = G.document; if (!D || !D.createElement) return true;
    try { var carried = false; if (D.fonts && D.fonts.forEach) D.fonts.forEach(function (x) { if (String(x.family || "").replace(/^["']|["']$/g, "") === f) carried = true; }); if (carried) return (hasMemo[f] = true); } catch (e) {}      // a family the page carries itself
    try { hasCtx = hasCtx || D.createElement("canvas").getContext("2d"); } catch (e) { hasCtx = null; } if (!hasCtx) return true;
    var t = "mmmmmmmmmmlliWW@#0wQ", q = '"' + f.replace(/["\\]/g, "") + '"';
    var got = ["monospace", "serif", "sans-serif"].some(function (b) { hasCtx.font = "72px " + b; var w0 = hasCtx.measureText(t).width; hasCtx.font = "72px " + q + ", " + b; return Math.abs(hasCtx.measureText(t).width - w0) > 0.01; });
    if (got) hasMemo[f] = true; return got;
  }
