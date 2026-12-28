// Templates (piece 8 of the studio, "Templates"; docs/history/studio-plan.md). A template is a description, never code: a look, a
// layout and an approach (a storyline), and it always wears the company's design (its design theme, its colours): a
// template names no colour, font or company. It is one of two things, as the owner chose ("one or the other"):
//   - a presentation: its slides in order, each with a title, an optional subtitle, what the slide is for (`say`, the
//     speaker's notes of the slide made from it) and its parts (a heading, a text, a list, steps, a statement, a figure, a
//     table, a picture, a link or a chart), each with its width on the twelve columns and its hint words; and its look, the
//     presentation's own transition. A template brings its layout and words only (the owner's observation 16c, which replaced
//     "ground and transition" for the ground): its slides wear the theme chosen when it is used, its whole look, its ground too.
//   - a dashboard: its tiles in order, each a chart's form over roles, never over columns: `m0` the figure that leads, `m1`
//     the next...; `g0` the first grouping, `gs` the first grouping of two to eight values, `id` a value of its own on most
//     rows, `month`; `rows` the table of every line. The engine fills the roles from whatever figures it is used with, by the
//     same fixed rules that build a dashboard at once (`fill` in views/lib/kpihost.js).
// Where they come from: the company's own folder (`"templates"` in its settings), the company's templates shared through the store, and
// the reader's own (`portal.templates`, up to 24), each brought in from a file (`fromPlan`: the layouts of a presentation file, never a
// figure). They are a presentation's alone (step NW1: Save as is out of the code); a dashboard made from one before keeps its description
// (`tpl` of its record), which `clean` still reads, as it reads the one an assistant describes.
// The rules below clean every template the same way wherever it comes from: `clean` here and `clean` in
// engine/build/gallery.py are the same rules: change the two together (tests/test_gallery.py compares them). No model: the
// same template always gives the same presentation or dashboard. Not part of a downloaded file.
(function () {
  "use strict";
  var G = window, PORTAL = G.PORTAL = G.PORTAL || {};
  var KINDS = ["head", "para", "list", "steps", "quote", "fig", "table", "pic", "link", "chart"];
  var FORMS = ["figure", "spark", "trend", "by", "columns", "bars", "line", "area", "pie", "ring", "treemap", "table", "heat", "funnel", "pareto", "waterfall", "bridge", "fcast", "pivot"];
  var ROLE = /^(month|id|gs|g[0-5])$/, TOPS = [3, 5, 10, 20], MAXS = 30, MAXP = 12, MAXT = 16, MAXO = 80;
  var DASH = "—";
  function bad(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""); }
  function one(v, n) { return typeof v === "string" || typeof v === "number" ? bad(v).replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function many(v, n) {
    if (typeof v !== "string") return "";
    return bad(v.replace(/\r\n?/g, "\n")).split("\n").map(function (l) { return l.replace(/[ \t\f\v]+/g, " ").trim(); }).join("\n").replace(/\n{3,}/g, "\n\n").trim().slice(0, n);
  }
  function slug(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48).replace(/-+$/, ""); }
  function width(v, d) { v = Math.round(+v); return isFinite(v) && v >= 2 && v <= 12 ? v : d; }
  // a designed slide's canvas as a template keeps it (round step R7): its shape only, here and in the build (the same rule); what each
  // thing holds is cleaned by the canvas's own rule (templates/canvas.js, `clean`) where a slide is made of it or it is drawn
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function canvas(c) {
    if (!isObj(c)) return null;
    var o = { objs: (Array.isArray(c.objs) ? c.objs : []).filter(isObj).slice(0, MAXO) };
    if (typeof c.bg === "string" && Array.from(c.bg).length <= 40) o.bg = c.bg;      // 40 letters as the build counts them
    if (isObj(c.pic) && Object.keys(c.pic).length) o.pic = c.pic;
    if (isObj(c.own)) o.own = c.own;
    return o.objs.length || o.bg || o.pic ? o : null;
  }
  // ---- one template as kept: whatever is not understood is left out; a template with nothing to make is no template
  function clean(t, from) {
    if (!t || typeof t !== "object" || (t.kind !== "portal.template" && t.kind !== "dtc-template")) return null;      // dtc-template: a file made before the names were neutral
    var name = one(t.name, 60); if (!name) return null;
    var id = slug(t.id) || slug(name); if (!id) return null;
    var as = t["for"] === "dashboard" ? "dashboard" : t["for"] === "deck" ? "deck" : "";
    if (!as) return null;
    var out = { kind: "portal.template", v: 1, id: id, name: name, "for": as, about: one(t.about, 240), group: one(t.group, 40), from: from === "company" ? "company" : "yours" };
    if (as === "deck") {
      var lk = t.look && typeof t.look === "object" ? t.look : {}, look = {};
      // no ground (a template kept with one is read without it: plan step S15)
      if (typeof lk.move === "string" && /^[a-z]{0,12}$/.test(lk.move)) look.move = lk.move;
      if (typeof lk.dir === "string" && /^[a-z]$/.test(lk.dir)) look.dir = lk.dir;
      if (typeof lk.secs === "number" && lk.secs >= 0.2 && lk.secs <= 3) look.secs = Math.round(lk.secs * 10) / 10;
      out.look = look; out.slides = [];
      if (t.design === 1 || t.design === true) out.design = 1;        // a slide file brought in as it is designed (round step R7): each slide's canvas
      (Array.isArray(t.slides) ? t.slides : []).forEach(function (s) {
        if (!s || typeof s !== "object" || out.slides.length >= MAXS) return;
        var o = { title: one(s.title, 120), lead: one(s.lead, 160), say: many(s.say, 600), parts: [] };
        if (out.design) { var cv = canvas(s.canvas); if (cv) o.canvas = cv; if (o.title || o.canvas) out.slides.push(o); return; }
        (Array.isArray(s.parts) ? s.parts : []).forEach(function (p) {
          if (!p || typeof p !== "object" || KINDS.indexOf(p.kind) < 0 || o.parts.length >= MAXP) return;
          var q = { kind: p.kind, w: width(p.w, 12) }, tt = one(p.title, 120), tx = many(p.text, 1200), va = one(p.value, 24).replace(/^.*\d.*$/, DASH);      // a figure's sample is a word or a dash, never a number
          if (tt) q.title = tt; if (tx) q.text = tx; if (va) q.value = va;
          o.parts.push(q);
        });
        if (o.title || o.parts.length) out.slides.push(o);
      });
      if (!out.slides.length) return null;
    } else {
      out.tiles = [];
      (Array.isArray(t.tiles) ? t.tiles : []).forEach(function (x) {
        if (!x || typeof x !== "object" || FORMS.indexOf(x.form) < 0 || out.tiles.length >= MAXT) return;
        var o = { form: x.form, m: typeof x.m === "string" && /^m[0-7]$/.test(x.m) ? x.m : "m0", w: width(x.w, 6) };
        if (x.dims === "rows") o.dims = "rows";
        else if (Array.isArray(x.dims)) { var ds = x.dims.filter(function (r) { return typeof r === "string" && ROLE.test(r); }).slice(0, 3); if (ds.length) o.dims = ds; }
        if (typeof x.split === "string" && ROLE.test(x.split)) o.split = x.split;
        if (TOPS.indexOf(x.top) >= 0) o.top = x.top;
        if (x.chg === 1 || x.chg === true) o.chg = 1;
        out.tiles.push(o);
      });
      if (!out.tiles.length) return null;
    }
    return out;
  }
  // a list of templates as kept: each cleaned, an id used twice is used once (the first), `n` at most
  function cleanAll(list, from, n) {
    var seen = {}, out = [];
    (Array.isArray(list) ? list : []).forEach(function (t) { var c = clean(t, from); if (c && !seen[c.id] && out.length < (n || 200)) { seen[c.id] = 1; out.push(c); } });
    return out;
  }

  // ---- a presentation template made into slides: each slide's components, with the template's words as hints (`ph`): drawn
  // softer, and the first thing typed into a component takes their place. A chart, a picture and a link wait for what they show.
  var n = 0;
  function nid() { return "k" + Date.now().toString(36) + "t" + (n++) + Math.random().toString(36).slice(2, 5); }
  function items(parts) {
    return (parts || []).map(function (p) {
      var it = { id: nid(), type: "kpi", form: "text", kind: p.kind, title: "", note: "", val: "", size: "w" + p.w, ph: 1 };
      if (p.kind === "head") { it.title = p.title || p.text || ""; it.note = p.title ? p.text || "" : ""; }
      else if (p.kind === "fig") { it.val = p.value || DASH; it.title = p.title || ""; it.note = p.text || ""; }
      else { it.title = p.title || ""; it.note = p.text || ""; }
      return it;
    });
  }
  function plan(t) {
    if (!t || t["for"] !== "deck") return [];
    if (t.design) return t.slides.map(function (s) { return { title: "", lead: "", say: s.say || "", items: [], canvas: s.canvas || null, design: 1 }; });      // its own design: the slide as its canvas holds it, named only by what is typed as its name (round step R2)
    return t.slides.map(function (s) { return { title: s.title || "A slide", lead: s.lead || "", say: s.say || "", items: items(s.parts) }; });
  }
  // the hint words of a kind, for a template kept without its words ("Layout only")
  var HINT = { head: "What this slide says", para: "Write the text here.", list: "A first point\nA second point", steps: "First step\nSecond step\nThird step",
    quote: "The sentence that should stay with them.", fig: "What the figure counts", table: "", pic: "A picture.", link: "A page to open.", chart: "A chart." };
  // a figure written in a text gives way to a dash: a template carries the approach, never the figures (the owner: "its
  // layout and approach, no figures")
  function nofig(s) { return String(s || "").replace(/[-+]?[€$£]?\d[\d.,  ]*(%|[kKmM]\b|bn\b)?/g, function (m) { var tail = /\s$/.test(m) ? " " : ""; return DASH + tail; }); }
  function tableShape(note, words) {
    var rows = String(note || "").split("\n").filter(function (l) { return l.trim(); }).map(function (l) { return l.split("|").map(function (c) { return c.trim(); }); });
    if (!rows.length) return "";
    var head = rows[0].map(function (c) { return words ? nofig(c) : ""; }), wide = head.length;
    if (!words) head = head.map(function (_, i) { return i ? "Column " + (i + 1) : "Name"; });
    var body = rows.slice(1, 13).map(function () { return new Array(wide).join(" | "); });
    return [head.join(" | ")].concat(body).join("\n");
  }
  // planned slides as a template: [{ title, lead, notes, items }] -> the template's slides. A chart of any kind
  // (a live chart of a page, a chart of the reader's own figures) becomes a chart to choose; a picture a picture to choose;
  // a link a link to choose. `words`: the texts kept (each figure in them a dash); otherwise each kind's hint words.
  function fromSlides(o) {
    var words = o.words !== false;
    var slides = (o.slides || []).slice(0, MAXS).map(function (s) {
      var parts = (s.items || []).slice(0, MAXP).map(function (it) {
        var w = Math.max(2, Math.min(12, +String(it.size || "w6").replace(/\D/g, "") || 6));
        if (it.type === "far" || (it.type === "kpi" && it.form !== "text") || it.kind === "chart") return { kind: "chart", w: w, title: words ? nofig(it.name || (it.kpi && it.kpi.title) || it.title || "") : "", text: HINT.chart };
        var k = KINDS.indexOf(it.kind) >= 0 && it.kind !== "chart" ? it.kind : "para", p = { kind: k, w: w };
        if (k === "table") { p.title = words ? nofig(it.title) : ""; p.text = tableShape(it.note, words); }
        else if (k === "fig") { p.value = DASH; p.title = words ? nofig(it.title) : HINT.fig; p.text = words ? nofig(it.note) : ""; }
        else if (k === "pic" || k === "link") { p.title = words ? nofig(it.title) : ""; p.text = HINT[k]; }
        else if (k === "head") { p.title = words ? nofig(it.title) : HINT.head; p.text = words ? nofig(it.note) : ""; }
        else if (k === "quote") { p.text = words ? nofig(it.note) : HINT.quote; p.title = words ? nofig(it.title) : ""; }
        else { p.title = words ? nofig(it.title) : ""; p.text = words ? nofig(it.note) : HINT[k]; }
        return p;
      });
      return { title: words ? nofig(s.title) : "A slide", lead: words ? nofig(s.lead) : "", say: words ? nofig(s.notes) : "", parts: parts };
    });
    return clean({ kind: "portal.template", v: 1, id: o.id || o.name, name: o.name, "for": "deck", about: o.about || "", group: o.group || "", look: o.look || {}, slides: slides }, o.from);
  }
  // a deck brought in from a file (deckin.js): its slides as planned, with their parts, as a template (its layouts: "Keep its
  // layouts as a template"). The same rules as above: words kept, every figure a dash; a table of figures a chart to choose.
  function fromPlan(o) {
    var slides = (o.plan || []).map(function (s) {
      return { title: s.title, lead: s.lead, notes: s.notes || "", items: (s.parts || []).map(function (p) {
        var it = { type: "kpi", form: "text", kind: p.kind, title: p.title || "", note: p.note || "", size: p.size };
        if (p.kind === "table" && p.rows) it.note = p.rows.map(function (r) { return r.join(" | "); }).join("\n");
        if (p.kind === "chart") return { type: "far", name: p.title || "", size: p.size };
        return it;
      }) };
    });
    return fromSlides({ id: o.id, name: o.name, about: o.about, group: o.group, look: o.look, slides: slides, words: o.words, from: o.from });
  }
  // what a template holds, in words, for its tile in the gallery
  function count(t) {
    if (!t) return "";
    if (t["for"] === "deck") return t.slides.length + (t.slides.length === 1 ? " slide" : " slides");
    return t.tiles.length + (t.tiles.length === 1 ? " tile" : " tiles");
  }
  PORTAL.gallery = { clean: clean, cleanAll: cleanAll, plan: plan, items: items, fromPlan: fromPlan, count: count, nofig: nofig, HINT: HINT, KINDS: KINDS, FORMS: FORMS, DASH: DASH };
})();
