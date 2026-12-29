  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: animFor, carrySlide, design, fileKind, fitIn, fitted, flow, fresh, fromFile, groupIn, groupOut, lay, opened, owned, picDims, picTile,
    rehome, room, scaleObj, slFigure, slMain, tileLook, tileThing, toFlow
  uses model.js: BENDS, dashHas, dashKind, F_ONE, fmt, font, G, HEX, isObj, joins, KINDS, LIMITS, line, LINES, ON_K, r2, SP, SRC, TO, WARPS, WORD_PT
  uses tables.js: SIDES
  uses tabletools.js: plain
  uses objects.js: newId, obj, objs, wordsBox
  uses slides.js: canvasOfT, copy, hexOf, house, lookOf, lum, sizeOf, themeNow, unfilled
  uses guides.js: join
  */
  // ---- tiles laid out on a slide, and a slide of one's own made before the canvas (docs/plan-editor.md 3.10 and section 4; step S10a).
  // A tile is what the KPI engine (lib/widgets.js) keeps on a slide: a component of the reader's own (`{ type: "kpi", form: "text", kind,
  // title, note, val, img, to, ph, fx, runs, memo, size, at, tab }`: a heading, a text, a list, steps, a statement, a figure, a table, a
  // picture, a link, or a place a template keeps for a chart) or a live chart of another page (`{ type: "far", from, std | kpi, name }`).
  // Each becomes objects of the canvas by fixed rules: a component a text whose paragraphs keep their roles (a heading, bullets, numbered
  // steps, a statement and the line under it, a figure, a link's pill), a table or a picture (its title a heading over it, a picture's
  // words a line under it), its format and its words formatted one by one as they were (a size in proportion to the theme's Look, a colour
  // of the format ribbon's as the theme's own), words that would not fit their place made smaller (`fit`: shrink); a live chart a chart,
  // still drawn by its own page. A note under a tile is the object's note (`memo`), drawn under it. The same tiles always give the same
  // objects.
  //   flow(items, theme, o): tiles of twelve columns in rows, as the engine's grid laid them out: packed left to right by their width
  //     (w/12 of the Main's place for content, a gap of 0.12 in), a row as high as what it holds needs (a heading, a statement, a figure, a
  //     link their lines at the Look's sizes; a text, a list, steps, a table, a picture and a chart share what is left, a chart and a table
  //     at least 1.6 in), all of it made smaller where it would not fit; a Main with places for content gives them the last tiles, one each
  //     (as present.js `liftTiles` does with a page's tiles). -> objects, cleaned (`o`: { name(to): the words a link says, theme })
  //   carry.slide(record, o): what a slide kept (`portal.widgets["slide-<id>"]`: the view it opens with, the one starred, and what was sent
  //     to it since, its inbox) -> { objs, tabs: [{ name, items }], views: [names], left }: its tiles of the first tab as objects (in rows by
  //     `flow`, or on a free canvas each where it stood, in proportion: a column a twelfth of the Main, a row of 56 pixels as the page laid
  //     out 1200 pixels wide showed it, all of it made smaller into the Main where it overflows); the tiles of every other tab, handed back
  //     to become slides of their own; the names of the other saved views; how many tiles could not be carried (a KPI of the slide's own
  //     data: a slide has none). `o.at` ({ a tile's id: [x, y, w, h] }, parts of the Main's place for content): each tile where a page of
  //     its dashboard shows it (step HD1), `th`, `name` as elsewhere; a tile that holds a thing of the canvas (`ob`) comes as that thing
  var OLD_BASE = { head: 18, para: 10.5, list: 10.5, steps: 10.5, quote: 15.5, fig: 29, table: 10.5 };      // a component's main words on a page, in points (lib/widgets.js, FXBASE)
  var OLD_TOK = { brand: "brand", strong: "strong", title: "strong", tx: "dark", tx2: "grey" }, OLD_FACE = { s2: "second", s3: "third", warn: "warn", bad: "bad" };
  var OLD_W = { w3: 3, w4: 4, w5: 5, w6: 6, w7: 7, w8: 8, w12: 12 }, OLD_GAP = 0.12, OLD_ROWPX = 56, OLD_PAGE = 1200, OLD_LH = 1.25, OLD_MAX = 40;
  var OLD_KINDS = { head: 1, para: 1, list: 1, steps: 1, quote: 1, fig: 1, table: 1, pic: 1, link: 1, chart: 1, text: 1 };      // `text`: a tile of the one text (plan step OL2: its thing is `ob`)
  // a colour of the format ribbon on a tile (one of its nine names, or a #RRGGBB picked) as a colour of the canvas: the names the theme
  // has (brand, strong; the titles' colour is the strong shade; text and quiet text the house face's), the others the house face's own
  // colour of that name, read from the theme
  function slColour(c, th) {
    if (typeof c !== "string") return "";
    if (HEX.test(c)) return c.toUpperCase();
    if (OLD_TOK[c]) return OLD_TOK[c];
    return OLD_FACE[c] ? hexOf(((themeNow(th).faces || {}).light || {})[OLD_FACE[c]]) : "";
  }
  // the format a component kept, as the engine reads it (lib/widgets.js `clean`): what the format bar of 7 December kept, read into the
  // ribbon's values
  function slFx(it) {
    var fx = isObj(it.fx) ? copy(it.fx) : {}, base = OLD_BASE[it.kind], k0 = { s: 0.85, l: 1.25, xl: 1.6 }[it.tsz];
    if (k0 && fx.pt == null && base) fx.pt = Math.round(base * k0 * 2) / 2;
    if (it.tw === "b" && fx.b == null) fx.b = 1;
    if (typeof it.tc === "string" && !fx.c) fx.c = it.tc;
    if ((it.align === "l" || it.align === "c" || it.align === "r") && !fx.al) fx.al = { l: "left", c: "center", r: "right" }[it.align];
    return fx;
  }
  // its format as the canvas's (fmt cleans it): a size in proportion to the theme's Look (a component's main words at their size on the
  // page are the Look's body size), a colour as the theme's
  function slFmt(fx, kind, L, th) {
    var f = {}, base = OLD_BASE[kind];
    if (typeof fx.font === "string") f.font = fx.font;
    if (typeof fx.pt === "number" && base) f.pt = Math.round(L.sizes.body * fx.pt / base * 2) / 2;
    ["b", "i", "u", "s", "sh"].forEach(function (x) { if (fx[x] === 0 || fx[x] === 1) f[x] = fx[x]; });
    ["va", "al", "an", "ld"].forEach(function (x) { if (typeof fx[x] === "string") f[x] = fx[x]; });
    ["lh", "ls", "ind", "sb", "sa", "fa", "lw", "pad", "r"].forEach(function (x) { if (typeof fx[x] === "number") f[x] = fx[x]; });
    ["c", "hl", "fill", "fill2", "ln"].forEach(function (x) { var c = slColour(fx[x], th); if (c) f[x] = c; });
    return f;
  }
  // the words of a field, a character at a time with what it carries (its runs, as the engine kept them: only while they spell it)
  function slChars(R, t) {
    var s = String(t == null ? "" : t), out = [];
    if (Array.isArray(R)) R.forEach(function (r) { if (isObj(r) && typeof r.t === "string") for (var j = 0; j < r.t.length; j++) out.push([r.t.charAt(j), r]); });
    if (out.map(function (c) { return c[0]; }).join("") !== s) out = s.split("").map(function (ch) { return [ch, null]; });
    return out;
  }
  // a paragraph of characters: its words, its runs as the canvas keeps them (their colours the theme's, a size of their own in proportion)
  function slPara(L0, k, th, role) {
    var p = { t: L0.map(function (c) { return c[0]; }).join("") }, rs = [], key = null;
    L0.forEach(function (c) {
      var r = c[1], q = {};
      if (r) {
        ["b", "i"].forEach(function (x) { if (r[x] === 0 || r[x] === 1) q[x] = r[x]; });
        ["u", "s", "sup", "sub"].forEach(function (x) { if (r[x] === 1) q[x] = 1; });
        var cc = slColour(r.c, th), hl = slColour(r.hl, th); if (cc) q.c = cc; if (hl) q.hl = hl;
        if (typeof r.f === "string") q.f = r.f; if (typeof r.sz === "number" && r.sz > 0) q.sz = r2(r.sz * k);
      }
      var kk = JSON.stringify(Object.keys(q).sort().map(function (x) { return [x, q[x]]; }));
      if (rs.length && kk === key) rs[rs.length - 1].t += c[0]; else { q.t = c[0]; rs.push(q); key = kk; }
    });
    if (rs.some(function (r) { return Object.keys(r).length > 1; })) p.runs = rs;
    if (role) p.r = role;
    return p;
  }
  // a field as paragraphs: one a line, trimmed, the empty ones left out (`strip`: a bullet or a number written before it, taken off), or
  // the whole field as one (`whole`)
  function slParas(it, field, k, th, role, o) {
    var cs = slChars(it.runs && it.runs[field], it[field]), lines = [[]];
    if (o && o.whole) lines = [cs.filter(function (c) { return c[0] !== "\n"; })];
    else cs.forEach(function (c) { if (c[0] === "\n") lines.push([]); else lines[lines.length - 1].push(c); });
    return lines.map(function (L0) {
      while (L0.length && /\s/.test(L0[0][0])) L0.shift(); while (L0.length && /\s/.test(L0[L0.length - 1][0])) L0.pop();
      var m = o && o.strip ? o.strip.exec(L0.map(function (c) { return c[0]; }).join("")) : null; return m ? L0.slice(m[0].length) : L0;
    }).filter(function (L0) { return L0.length; }).map(function (L0) { return slPara(L0, k, th, role); });
  }
  // a cell of a table that is a figure (its column then stands right): digits with their separators, a sign, brackets, a per cent, k, M
  // or bn, a currency's sign of the portal's own table (PORTAL.SIGNS) or its three letters, before or after
  function slFigure(c) {
    var s = String(c || "").trim().replace(/^[-+(]\s*/, "").replace(/\s*\)$/, "");
    Object.keys(G.PORTAL.SIGNS || {}).map(function (x) { return String(G.PORTAL.SIGNS[x]).trim(); }).concat(["[A-Z]{3}"]).forEach(function (sg) {
      if (!sg) return; var e = sg === "[A-Z]{3}" ? sg : sg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      s = s.replace(new RegExp("^(" + e + ")\\s?"), "").replace(new RegExp("\\s?(" + e + ")$"), "");
    });
    return /^\d[\d.,\s  ]*(%|[kKmM]|bn)?$/.test(s.replace(/\s?(%|[kKmM]|bn)$/, function (x) { return x.trim(); }));
  }
  function slLine(pt) { return pt / 72 * OLD_LH; }
  function slLines(text, pt, w) { var per = Math.max(1, Math.floor(w * 72 / (pt * 0.52))); return String(text || "").split("\n").reduce(function (a, l) { return a + Math.max(1, Math.ceil(l.trim().length / per)); }, 0); }
  // what a tile needs of its row's height at a width (inches): { h } (its lines) or { min } (it shares what is left, at least this)
  function slNeed(it, w, L) {
    var S0 = L.sizes, memo = typeof it.memo === "string" && it.memo.trim() ? slLine(S0.small) : 0, k = it.kind;
    if (it.type === "far" || k === "chart") return { min: 1.6 + memo };
    if (isObj(it.ob)) return it.ob.k === "pic" ? { min: 1.2 + memo } : { min: 0.1 + slLine(S0.body) * Math.min(6, Math.max(1, (it.ob.paras || []).length)) + memo };      // a tile of the one text or picture (plan step OL2)
    var title = String(it.title || "").trim(), note = String(it.note || "").trim(), hl = title ? slLine(S0.heading) : 0;
    if (k === "head") return { h: (title ? slLine(S0.heading) * slLines(title, S0.heading, w) : 0) + (note ? slLine(S0.body) * slLines(note, S0.body, w) : 0) + 0.1 + memo };
    if (k === "quote") return { h: slLine(S0.heading * 1.3) * slLines(note, S0.heading * 1.3, w) + (title ? slLine(S0.small) + 0.05 : 0) + 0.1 + memo };
    if (k === "fig") return { h: slLine(S0.title * 1.2) + (title ? slLine(S0.body) : 0) + (note ? slLine(S0.small) * slLines(note, S0.small, w) : 0) + 0.1 + memo };
    if (k === "link") return { h: slLine(S0.body) * 1.8 + (note ? slLine(S0.small) * slLines(note, S0.small, w) : 0) + 0.1 + memo };
    if (k === "table") return { min: Math.max(1.6, hl + 0.2 * Math.min(8, note.split("\n").length)) + memo };
    if (k === "pic") return { min: 1.2 + hl + (note ? slLine(S0.small) : 0) + memo };
    return { min: hl + slLine(S0.body) * Math.min(3, Math.max(1, slLines(note, S0.body, w))) + 0.1 + memo };
  }
  // one tile at its place (inches): the objects it becomes
  function tileObs(it) { return isObj(it.ob) || Array.isArray(it.ob) ? [].concat(it.ob).filter(function (q) { return isObj(q) && { shape: 1, icon: 1, ctl: 1, table: 1, blk: 1, chart: 1 }[q.k]; }) : []; }
  function slObjs(it, b, o) {
    var L = o.look, th = o.th, S0 = L.sizes, out = [], memo = typeof it.memo === "string" ? line(it.memo, LIMITS.memo) : "", mh = memo ? slLine(S0.small) : 0, to = typeof it.to === "string" && TO.test(it.to) ? it.to : "";
    var box = { x: b.x, y: b.y, w: b.w, h: Math.max(0.1, b.h - mh) };
    function at(q, x, y, w, h) { q.x = r2(x); q.y = r2(y); q.w = r2(Math.max(0.05, w)); q.h = r2(Math.max(0.05, h)); return q; }
    if (it.type === "far") {
      var ch = at({ k: "chart", from: it.from }, box.x, box.y, box.w, box.h);
      if (typeof it.std === "string") ch.std = it.std; else if (isObj(it.kpi)) ch.kpi = slKpi(it.kpi);
      if (typeof it.name === "string") ch.name = it.name; if (memo) ch.memo = memo;
      var cf = isObj(it.fx) ? slFmt(it.fx, "", L, th) : null; if (cf && Object.keys(cf).length) ch.f = cf;
      return [ch];
    }
    // a tile that holds the one text or picture already (plan step OL2): that thing, at its place (a picture whole, in the middle of it)
    if (isObj(it.ob) && (it.ob.k === "text" || it.ob.k === "pic")) {
      var oq = copy(it.ob); oq.id = newId();
      if (oq.k === "pic" && oq.w > 0 && oq.h > 0) { var pk = Math.min(box.w / oq.w, box.h / oq.h); at(oq, box.x + (box.w - oq.w * pk) / 2, box.y + (box.h - oq.h * pk) / 2, oq.w * pk, oq.h * pk); }
      else { at(oq, box.x, box.y, box.w, box.h); oq.f = isObj(oq.f) ? oq.f : {}; if (!oq.f.fit) oq.f.fit = "shrink"; }
      if (to && !oq.to) oq.to = to; if (memo) oq.memo = memo; return [oq];
    }
    // any other thing of the canvas a tile holds (step HD1): a table, a shape, an icon, a controller, a living block, a linked chart (with the
    // table it reads, which does not show)
    var OBS = tileObs(it); if (OBS.length) return OBS.map(function (x) { var q = copy(x); if (q.hide) return q; at(q, box.x, box.y, box.w, box.h); delete q.z; if (q.k === "table") q.fit = "shrink"; if (memo) q.memo = memo; return q; });
    var k = it.kind, fx = slFx(it), f = slFmt(fx, k, L, th), main = k === "head" ? S0.heading : k === "quote" ? S0.heading * 1.3 : k === "fig" ? S0.title * 1.2 : S0.body;
    var rk = OLD_BASE[k] ? main / OLD_BASE[k] : 1, title = slParas(it, "title", rk, th, "", { whole: 1 })[0], ps = [];
    function text(list, x, y, w, h, own) { var q = at({ k: "text", paras: list }, x, y, w, h), ff = copy(own || f); if (!ff.fit) ff.fit = "shrink"; q.f = ff; if (it.ph) q.ph = 1; return q; }
    if (k === "head") { if (title) { title.r = "h"; ps.push(title); } ps = ps.concat(slParas(it, "note", rk, th, "")); }
    else if (k === "para" || k === "list" || k === "steps" || k === "chart") {
      if (title) { title.r = "h"; ps.push(title); }
      ps = ps.concat(slParas(it, "note", rk, th, k === "list" ? "b" : k === "steps" ? "n" : "", { strip: k === "list" ? /^[-•*]\s*/ : k === "steps" ? /^\d+[.)]\s*/ : null }));
    }
    else if (k === "quote") { ps = slParas(it, "note", rk, th, "q", { whole: 1 }); if (title) { title.r = "by"; ps.push(title); } }
    else if (k === "fig") { var v = slParas(it, "val", rk, th, "v", { whole: 1 })[0]; if (v) ps.push(v); if (title) ps.push(title); ps = ps.concat(slParas(it, "note", rk, th, "by", { whole: 1 })); }
    else if (k === "link") {
      var said = title || (to ? { t: line(o.name ? o.name(to) : "", 80) } : null); if (said && said.t) { said.r = "go"; ps.push(said); }
      ps = ps.concat(slParas(it, "note", rk, th, "by", { whole: 1 }));
    }
    var y = box.y, h = box.h, hd = slLine(S0.heading) + 0.06;
    if (k === "table" || k === "pic") {
      if (title && h > hd + 0.3) { title.r = "h"; var tf = copy(f); delete tf.fill; delete tf.fill2; delete tf.ln; out.push(text([title], box.x, y, box.w, hd, tf)); y += hd; h -= hd; }
      if (k === "table") {
        var rows = String(it.note || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return l.split("|").map(function (c) { return c.trim(); }); });
        var n = rows.reduce(function (a, r) { return Math.max(a, r.length); }, 0), figs = [];
        for (var c = 0; c < n; c++) figs[c] = rows.length > 1 && rows.slice(1).every(function (r) { return !r[c] || slFigure(r[c]); }) && rows.slice(1).some(function (r) { return r[c]; });
        if (rows.length) {
          var tb = at({ k: "table", head: 1, fit: "shrink", rows: rows.map(function (r, ri) { var cells = []; for (var i = 0; i < n; i++) { var t0 = r[i] || "", cell = { t: t0 }; if (ri > 0 && figs[i] && t0) cell.r = "v"; cells.push(cell); } return cells; }) }, box.x, y, box.w, h);
          if (Object.keys(f).length) tb.f = f; if (it.ph) tb.ph = 1; out.push(tb);
        }
      } else if (typeof it.img === "string" && SRC.test(it.img) && it.img.length <= LIMITS.src) {
        var nh = String(it.note || "").trim() && h > slLine(S0.small) + 0.3 ? slLine(S0.small) + 0.04 : 0;
        var pq = at({ k: "pic", src: it.img, fit: "fit" }, box.x, y, box.w, h - nh); if (title) pq.alt = line(title.t, LIMITS.alt);
        var pf = {}; ["r", "ln", "lw", "ld", "sh"].forEach(function (x) { if (f[x] != null) pf[x] = f[x]; }); if (Object.keys(pf).length) pq.f = pf;
        out.push(pq);
        if (nh) out.push(text(slParas(it, "note", rk, th, "by", { whole: 1 }), box.x, y + h - nh, box.w, nh, {}));
      } else if (k === "pic" && it.ph) out.push(at({ k: "pic", ph: 1 }, box.x, y, box.w, h));      // a template's picture to choose: a place for a picture (step S15)
    } else if (ps.length) out.push(text(ps, box.x, box.y, box.w, box.h));
    if (!out.length) return out;
    var last = out[out.length - 1];
    if (to) {                                                         // where it leads: the object, and the pill under a component's words ("Open <page>", as the page showed it)
      out.forEach(function (q) { q.to = to; });
      if (k !== "link" && last.k === "text" && o.name) { var nm = line(o.name(to), 80); if (nm) last.paras.push({ t: "Open " + nm, r: "go" }); }
    }
    if (memo) last.memo = memo;
    return out;
  }
  // ---- a dashboard's tile of words or a picture as THE ONE text or picture (plan step OL2; the owner's observation 253: "Converted
  // once, old code deleted": "opening an old dashboard converts its text and picture tiles once, looking the same"). The same carry
  // as a slide made before (`slObjs`: the fields' words as paragraphs with their roles, the runs, the format's values, a colour of the
  // ribbon as a colour of the canvas), for a tile: ONE thing, with no place of its own (its tile gives it its width; `thingTile`
  // draws it). What the page's stylesheet drew larger or smaller than a role's own size is kept on the words themselves (`TILE_PT`,
  // in points: a heading tile's heading and its line, a statement, a figure typed and its name), so a converted tile reads as it did.
  //   tileThing(it, o) -> { ob, title?, memo? } | null: `it` a tile as kept before (kind head, para, list, steps, quote, fig, link or
  //     pic); o.name(key): a page's name ("Open <page>"); `title`: what stays the tile's own title (a picture's), `memo`: a picture's
  //     caption as the tile's note
  //   picDims(src) -> { w, h } in pixels | null: a picture's own size, read from the first bytes of its file (PNG, JPEG, GIF, WebP)
  //   picTile(d) -> { w, h } in inches: a picture placed on a tile at its own size (96 pixels an inch, 0.2 to 12.5 wide), the one rule
  //     for a tile converted, a picture dropped on a dashboard and a place on a tile filled (step AF-G, the audit's row 12)
  var TILE_PT = { body: 10.5, title: 12, small: 9.38, head: 22.5, lead: 12, say: 12, val: 22.5, name: 12 }, TILE_KINDS = { head: 1, para: 1, list: 1, steps: 1, quote: 1, fig: 1, link: 1, pic: 1 };
  function picDims(src) {
    var m = typeof src === "string" ? /^data:image\/(png|jpeg|gif|webp);base64,/.exec(src) : null; if (!m || typeof G.atob !== "function") return null;
    var raw = ""; try { raw = G.atob(src.slice(m[0].length, m[0].length + 87380)); } catch (e) { try { raw = G.atob(src.slice(m[0].length, m[0].length + 1024)); } catch (x) { return null; } }
    function b(i) { return raw.charCodeAt(i) & 255; } function be16(i) { return b(i) << 8 | b(i + 1); } function le16(i) { return b(i) | b(i + 1) << 8; } function le24(i) { return b(i) | b(i + 1) << 8 | b(i + 2) << 16; }
    var w = 0, h = 0, k = m[1];
    if (k === "png" && raw.length >= 24) { w = be16(16) * 65536 + be16(18); h = be16(20) * 65536 + be16(22); }
    else if (k === "gif" && raw.length >= 10) { w = le16(6); h = le16(8); }
    else if (k === "webp" && raw.length >= 30) {
      var cc = raw.slice(12, 16);
      if (cc === "VP8X") { w = le24(24) + 1; h = le24(27) + 1; } else if (cc === "VP8 ") { w = le16(26) & 16383; h = le16(28) & 16383; }
      else if (cc === "VP8L") { var v = b(21) | b(22) << 8 | b(23) << 16 | b(24) << 24; w = (v & 16383) + 1; h = (v >> 14 & 16383) + 1; }
    }
    else if (k === "jpeg") { for (var i = 2; i + 9 < raw.length;) { if (b(i) !== 255) { i++; continue; } var mk = b(i + 1); if (mk >= 192 && mk <= 207 && mk !== 196 && mk !== 200 && mk !== 204) { h = be16(i + 5); w = be16(i + 7); break; } if (mk === 255 || (mk >= 208 && mk <= 217)) { i += mk === 255 ? 1 : 2; continue; } i += 2 + be16(i + 2); } }
    return w > 0 && h > 0 ? { w: w, h: h } : null;
  }
  function picTile(d) { d = d && d.w > 0 && d.h > 0 ? d : { w: 384, h: 288 }; var w = Math.max(0.2, Math.min(12.5, d.w / 96)); return { w: r2(w), h: r2(Math.max(0.1, w * d.h / d.w)) }; }
  // a tile's look (the names a chart's tile keeps: `fx`) as the canvas's own look, for Copy the look from a chart's tile to a tile of
  // the one text or picture: the same carry as `tileThing` gives a converted tile (a colour of the tile as a colour of the canvas)
  function tileLook(fx, th) { if (!isObj(fx)) return null; var f = slFmt(fx, "", lookOf(house()), th); if (typeof fx.pt === "number") f.pt = fx.pt; return fmt(f, true); }
  function tileThing(it, o) {
    o = o || {}; if (!isObj(it) || !TILE_KINDS[it.kind]) return null;
    var k = it.kind, th = o.th, L = lookOf(house()), fx = slFx(it), f = slFmt(fx, k, L, th), to = typeof it.to === "string" && TO.test(it.to) ? it.to : "";
    if (k === "pic") {
      if (typeof it.img !== "string" || !SRC.test(it.img) || it.img.length > LIMITS.src) return null;
      var d = picTile(picDims(it.img)), pq = { id: newId(), k: "pic", src: it.img, fit: "fit", x: 0, y: 0, w: d.w, h: d.h };
      var alt = line(it.title, LIMITS.alt); if (alt) pq.alt = alt;
      var pf = {}; ["r", "ln", "lw", "ld", "sh", "fill", "fill2", "fa", "pad"].forEach(function (x) { if (f[x] != null) pf[x] = f[x]; }); if (Object.keys(pf).length) pq.f = pf;
      if (to) pq.to = to;
      var po = obj(pq, "slide"); if (!po) return null;
      var out = { ob: po }, cap = line(it.note, LIMITS.memo); if (line(it.title, 80)) out.title = line(it.title, 80); if (cap) out.memo = cap; return out;
    }
    // what scales the page's own sizes: the size set on the tile over its kind's own (the format ribbon's proportion)
    var s = typeof fx.pt === "number" && OLD_BASE[k] ? fx.pt / OLD_BASE[k] : 1, title = slParas(it, "title", 1, th, "", { whole: 1 })[0], ps = [];
    function sized(p, pt, more) {                                     // a paragraph's words at a size of their own (what a run says itself stands)
      if (!p) return p; var rs = p.runs || [{ t: p.t }];
      p.runs = rs.map(function (r) { var q = copy(r); if (q.sz == null && pt) q.sz = r2(pt * s); Object.keys(more || {}).forEach(function (x) { if (q[x] == null) q[x] = more[x]; }); return q; });
      return p;
    }
    if (k === "head") { if (title) { title.r = "h"; ps.push(sized(title, TILE_PT.head, fx.c ? null : { c: "strong", b: 0 })); } ps = ps.concat(slParas(it, "note", 1, th, "").map(function (p) { return sized(p, TILE_PT.lead, fx.c ? null : { c: "grey" }); })); }
    else if (k === "para" || k === "list" || k === "steps") {
      if (title) { title.r = "h"; ps.push(sized(title, TILE_PT.title)); }
      ps = ps.concat(slParas(it, "note", 1, th, k === "list" ? "b" : k === "steps" ? "n" : "", { strip: k === "list" ? /^[-•*]\s*/ : k === "steps" ? /^\d+[.)]\s*/ : null }));
    }
    else if (k === "quote") { ps = slParas(it, "note", 1, th, "q", { whole: 1 }).map(function (p) { return sized(p, TILE_PT.say); }); if (title) { title.r = "by"; ps.push(sized(title, TILE_PT.small)); } }
    else if (k === "fig") { var v = slParas(it, "val", 1, th, "v", { whole: 1 })[0]; if (v) ps.push(sized(v, TILE_PT.val)); if (title) ps.push(sized(title, TILE_PT.name, { b: 1 })); ps = ps.concat(slParas(it, "note", 1, th, "by", { whole: 1 }).map(function (p) { return sized(p, TILE_PT.small); })); }
    else if (k === "link") {
      var said = title || (to ? { t: line(o.name ? o.name(to) : "", 80) } : null); if (said && said.t) { said.r = "go"; ps.push(said); }
      ps = ps.concat(slParas(it, "note", 1, th, "by", { whole: 1 }).map(function (p) { return sized(p, TILE_PT.small); }));
    }
    if (to && k !== "link" && o.name) { var nm = line(o.name(to), 80); if (nm) ps.push({ t: "Open " + nm, r: "go" }); }
    if (!ps.length) ps = [{ t: "" }];
    f.pt = r2(TILE_PT.body * s);                                     // the page's own size of a text: fourteen pixels
    if (f.lh == null && (k === "para" || k === "list" || k === "steps" || k === "head")) f.lh = 1.5;      // a text of the page stood at one and a half lines
    var q = { id: newId(), k: "text", x: 0, y: 0, w: 4, h: 1, paras: ps }; if (Object.keys(f).length) q.f = f; if (to) q.to = to; if (it.ph) q.ph = 1;
    var qo = obj(q, "slide"); return qo ? { ob: qo } : null;
  }
  // a live chart's description, plain values only and none of its defaults (the engine's own `clean` reads it again when it is drawn)
  function slKpi(d) {
    var o = {};
    Object.keys(d).forEach(function (x) { var v = d[x]; if (v === "" || v === null || v === false || (Array.isArray(v) && !v.length) || (isObj(v) && !Object.keys(v).length) || x === "id" || x === "type" || x === "tab" || x === "at" || x === "over" || x === "size") return; o[x] = v; });
    return plain(o, 0);
  }
  function slMain(theme) {                                            // the Main's place for content (else the whole slide) and its places for content, in the theme a slide wears
    var t = theme && theme.main ? theme : house(), L = lookOf(t), S = sizeOf(L), M = canvasOfT(t, "main").objs || [];
    var m = M.filter(function (q) { return q.k === "main"; })[0] || ((house().main || {}).objs || []).filter(function (q) { return q.k === "main"; })[0] || { x: 0, y: 0, w: S.w, h: S.h };
    return { m: { x: m.x, y: m.y, w: m.w, h: m.h }, boxes: M.filter(function (q) { return q.k === "box" && !q.hide; }).map(function (q) { return { x: q.x, y: q.y, w: q.w, h: q.h }; }), look: L };
  }
  function slCols(it) { return OLD_W[it.size] || 6; }
  // tiles in rows of twelve columns at a place: [[item, box], ...] (fill: a row shares what is left of the height)
  function slRows(items, A, L, fill) {
    var colW = (A.w - 11 * OLD_GAP) / 12, rows = [], cur = null, used = 0;
    items.forEach(function (it) { var c = slCols(it); if (!cur || used + c > 12) { cur = []; rows.push(cur); used = 0; } cur.push([it, used, c]); used += c; });
    var need = rows.map(function (r) {
      var fixed = 0, min = 0, flex = false;
      r.forEach(function (x) { var w = x[2] * colW + (x[2] - 1) * OLD_GAP, n = slNeed(x[0], w, L); if (n.h != null) fixed = Math.max(fixed, n.h); else { flex = true; min = Math.max(min, n.min); } });
      return flex ? { flex: true, min: Math.max(min, fixed) } : { h: fixed };
    });
    var gaps = Math.max(0, rows.length - 1) * OLD_GAP, room = A.h - gaps, sum = need.reduce(function (a, n) { return a + (n.flex ? n.min : n.h); }, 0), nf = need.filter(function (n) { return n.flex; }).length;
    var k = sum > room && sum > 0 ? room / sum : 1, extra = fill && nf && sum < room ? (room - sum) / nf : 0, y = A.y, out = [];
    rows.forEach(function (r, i) {
      var n = need[i], h = (n.flex ? n.min + extra : n.h) * k;
      r.forEach(function (x) { out.push([x[0], { x: A.x + x[1] * (colW + OLD_GAP), y: y, w: x[2] * colW + (x[2] - 1) * OLD_GAP, h: h }]); });
      y += h + OLD_GAP * k;
    });
    return out;
  }
  function flowAt(items, A, boxes, L, o) {
    var list = items.slice(), lift = [];
    if (boxes.length && list.length >= 2) { var first = Math.max(1, list.length - boxes.length); lift = list.slice(first).map(function (it, j) { return [it, boxes[j]]; }).filter(function (x) { return x[1]; }); list = list.slice(0, first).concat(list.slice(first + lift.length)); }
    var out = [];
    slRows(list, A, L, true).concat(lift).forEach(function (x) { out = out.concat(slObjs(x[0], x[1], o)); });
    return out;
  }
  function flow(items, theme, o) {
    o = o || {}; var A = slMain(theme), oo = { look: A.look, th: o.th, name: o.name };
    return objs(flowAt(slItems(items).items, A.m, A.boxes, A.look, oo), "slide");
  }
  // the tiles of a record that can be carried, cleaned as the engine reads them (a component of the reader's own, a live chart of another
  // page); what cannot be (a KPI of the slide's own data: a slide has none) counted
  function slItems(list) {
    var items = [], left = 0, seen = {};
    (Array.isArray(list) ? list : []).forEach(function (it) {
      if (!isObj(it) || items.length >= OLD_MAX) return;
      var id = typeof it.id === "string" ? it.id : ""; if (id && seen[id]) return; if (id) seen[id] = 1;
      if (it.type === "far" && typeof it.from === "string" && TO.test(it.from) && ((typeof it.std === "string" && TO.test(it.std)) || isObj(it.kpi))) { items.push(it); return; }
      if ((it.type === "kpi" || !it.type) && it.form === "text" && (OLD_KINDS[it.kind] || tileObs(it).length)) { items.push(it); return; }
      if (it.type === "kpi" || it.type === "far") left++;             // a standard KPI ({ id } alone) a slide never has: nothing to say
    });
    return { items: items, left: left };
  }
  function tabOf(it) { return typeof it.tab === "string" ? it.tab.replace(/\s+/g, " ").trim().slice(0, 24) : ""; }
  function carrySlide(rec, o) {
    o = o || {};
    var list = [], views = [], A = slMain(o.theme), oo = { look: A.look, th: o.th, name: o.name };
    if (isObj(o.area)) A = { m: o.area, boxes: [], look: A.look };      // laid out in a place of its own (what is put on a slide that holds things already: `room`)
    if (Array.isArray(rec)) list = rec;
    else if (isObj(rec)) {
      if (Array.isArray(rec.views)) {
        // as the engine reads them (lib/widgets.js, `init`): its first twelve views; a view is starred by an id of its own (four to twelve
        // letters and figures, once), one kept before the star by the name of the view that showed last
        var used = {}, vs = rec.views.slice(0, 12).filter(function (v) { return isObj(v) && Array.isArray(v.items); }), on = null;
        vs.forEach(function (v) { var ok = /^[a-z0-9]{4,12}$/.test(String(v.id)) && !used[v.id]; if (ok) used[v.id] = 1; if (!on && (rec.v >= 3 ? ok && v.id === rec.star : v.name === rec.cur)) on = v; });
        if (on) list = on.items;                                     // the view the slide opens with (the starred one); with none starred it opens on nothing
        vs.forEach(function (v) { if (v !== on && typeof v.name === "string" && v.name.trim()) views.push(v.name.replace(/\s+/g, " ").trim().slice(0, 40)); });
      } else if (Array.isArray(rec.items)) list = rec.items;           // a view kept before views had names, and a downloaded file's
      if (Array.isArray(rec.inbox)) { var ids = {}; list.forEach(function (it) { if (isObj(it) && it.id) ids[it.id] = 1; }); list = list.concat(rec.inbox.filter(function (it) { return !(isObj(it) && it.id && ids[it.id]); })); }
    }
    var got = slItems(list), tabs = [], by = {}, loose = false;
    if (isObj(o.at)) {
      var laid = [], B = A.m; got.items.forEach(function (it) { var p = o.at[it.id]; if (Array.isArray(p)) laid = laid.concat(slObjs(it, { x: B.x + p[0] * B.w, y: B.y + p[1] * B.h, w: p[2] * B.w, h: p[3] * B.h }, oo).map(function (q) { if (q.k === "chart" && !(q.f && q.f.pt)) q.f = Object.assign({ pt: 9 }, q.f); return q; })); else got.left++; });      // a chart's title as large as on its dashboard
      return { objs: objs(laid, "slide"), tabs: [], views: [], left: got.left };
    }
    got.items.forEach(function (it) { var t = tabOf(it); if (!t) loose = true; else if (!by[t]) { by[t] = []; tabs.push(t); } if (t) by[t].push(it); });
    var first = loose || !tabs.length ? "" : tabs.shift(), here = got.items.filter(function (it) { return tabOf(it) === first; });
    var free = here.some(function (it) { return Array.isArray(it.at) && it.at.length === 4; }), out;
    if (!free) out = flowAt(here, A.m, A.boxes, A.look, oo);
    else {
      // a free canvas: each tile where it stood (its column and row, in proportion), what had no place yet under them in rows; all of it
      // made smaller into the Main where it reaches beyond its foot
      var M = A.m, colW = (M.w - 11 * OLD_GAP) / 12, rowH = M.w * OLD_ROWPX / OLD_PAGE, placed = [], rest = [], low = M.y;
      here.forEach(function (it) {
        var a = Array.isArray(it.at) && it.at.length === 4 ? it.at.map(function (v) { return Math.round(+v); }) : null;
        if (!a || !(a[0] >= 1 && a[2] >= 1 && a[0] + a[2] <= 13 && a[1] >= 1 && a[3] >= 1)) { rest.push(it); return; }
        var b = { x: M.x + (a[0] - 1) * (colW + OLD_GAP), y: M.y + (a[1] - 1) * rowH, w: a[2] * colW + (a[2] - 1) * OLD_GAP, h: Math.max(0.2, a[3] * rowH - OLD_GAP) };
        placed.push([it, b]); low = Math.max(low, b.y + b.h + OLD_GAP);
      });
      if (rest.length) placed = placed.concat(slRows(rest, { x: M.x, y: low, w: M.w, h: 1e6 }, A.look, false));
      var bottom = placed.reduce(function (a, x) { return Math.max(a, x[1].y + x[1].h); }, M.y), k = bottom - M.y > M.h ? M.h / (bottom - M.y) : 1;
      out = [];
      placed.forEach(function (x) { var b = x[1]; out = out.concat(slObjs(x[0], k < 1 ? { x: M.x + (b.x - M.x) * k, y: M.y + (b.y - M.y) * k, w: b.w * k, h: b.h * k } : b, oo)); });
    }
    return { objs: objs(out, "slide"), tabs: tabs.map(function (t) { return { name: t, items: by[t].map(function (it) { var c = copy(it); delete c.tab; return c; }) }; }), views: views, left: got.left };
  }

  // ---- a slide made in the editing screen (plan step S11) ------------------------------------------------------------------
  //   rehome(objs, from, to, size): a slide given another theme keeps what stands on it (plan 3.9): when all of it lies in the old
  //     Main's place for content, the whole is made smaller where it must (never larger) and stands in the new one's; else each thing keeps
  //     its place, its middle on the slide. -> the objects, copied
  //   lay(objs, area, how): what stands on a slide laid out again in its place for content, in reading order (by row, then from the
  //     left): in one, two or three columns ("1", "2", "3"), or a large one and the rest beside it ("big"); a thing that keeps its
  //     shape (a picture) stands whole in the middle of its place. -> the objects in their own order
  //   room(objs, theme): where a thing put on a slide that holds things already goes: the Main's place for content under the lowest of
  //     them when 0.8 inches or more are left there ({ area }), else its lower third, over what is there ({ area, over: true })
  //   toFlow(objs, theme): what stands on a slide as tiles of twelve columns again (plan 3.10; the inverse of the carry), in reading
  //     order: a text by its paragraphs' roles (a heading, a list, steps, a statement, a figure, a link, else a text), a table, a
  //     picture, a live chart; its width the nearest of the engine's widths. A shape and an icon have no tile: counted in `left`.
  //     -> { items, left }
  function order(list) { return list.slice().sort(function (a, b) { return Math.abs(a.y - b.y) > 0.15 ? a.y - b.y : a.x - b.x; }); }
  function rehome(objs, from, to, S) {
    var list = (Array.isArray(objs) ? objs : []).filter(isObj).map(copy), e = 0.011;
    if (!list.length || !isObj(from) || !isObj(to)) return list;
    var inside = list.every(function (q) { return q.x >= from.x - e && q.y >= from.y - e && q.x + q.w <= from.x + from.w + e && q.y + q.h <= from.y + from.h + e; });
    if (inside) { var k = Math.min(1, to.w / from.w, to.h / from.h); list.forEach(function (q) { q.x = r2(to.x + (q.x - from.x) * k); q.y = r2(to.y + (q.y - from.y) * k); q.w = r2(q.w * k); q.h = r2(q.h * k); }); }
    else if (isObj(S)) list.forEach(function (q) { q.x = r2(Math.max(-q.w / 2, Math.min(q.x, S.w - q.w / 2))); q.y = r2(Math.max(-q.h / 2, Math.min(q.y, S.h - q.h / 2))); });
    return list;
  }
  // things copied together onto another slide (a slide made from a layout of one's own: step S15, decision 622), as a paste copies them
  // in the editing screen: each given a new id, a line's joined end and what a click acts on naming the copy of what they named (what
  // was not copied goes: a join, a thing a click acts on; the cleaner drops a click left with nothing), its groups numbered anew from one
  function fresh(list0) {
    var list = (Array.isArray(list0) ? list0 : []).filter(isObj).map(copy), map = {}, used = {}, gmap = {}, gn = 0;
    list.forEach(function (q) { var id; do { id = newId(); } while (used[id]); used[id] = 1; if (typeof q.id === "string") map[q.id] = id; q.id = id; if (q.g) { if (!gmap[q.g]) gmap[q.g] = ++gn; q.g = gmap[q.g]; } });
    list.forEach(function (q) {
      ["j1", "j2"].forEach(function (e) { if (!isObj(q[e])) return; if (map[q[e].id]) q[e] = q[e].s != null ? { id: map[q[e].id], s: q[e].s } : { id: map[q[e].id], d: q[e].d }; else delete q[e]; });
      if (isObj(q.on) && Array.isArray(q.on.things)) q.on.things = q.on.things.filter(function (id) { return !!map[id]; }).map(function (id) { return map[id]; });
      // what it follows and what a controller reads name the copies too (step L1); one whose controller was not copied follows nothing
      if (isObj(q.mo) && isObj(q.mo.by) && q.mo.by.d === "ctl") { if (map[q.mo.by.id]) q.mo.by.id = map[q.mo.by.id]; else delete q.mo; }
      if (q.k === "ctl" && typeof q.src === "string") { if (map[q.src]) q.src = map[q.src]; else delete q.src; }
    });
    return list;
  }
  function lay(objs, A, how) {
    var list = (Array.isArray(objs) ? objs : []).filter(isObj).map(copy), by = {}, g = OLD_GAP;
    // a slide's step strip (step S14b) stands across the top of the area at its own height; the rest is laid out under it
    var sp = isObj(A) ? list.filter(function (q) { return q.k === "steps"; })[0] : null;
    if (sp) { sp.x = r2(A.x); sp.y = r2(A.y); sp.w = r2(Math.max(1, A.w)); A = { x: A.x, y: r2(A.y + sp.h + g), w: A.w, h: r2(Math.max(0.2, A.h - sp.h - g)) }; }
    var rd = order(list.filter(function (q) { return !q.j1 && !q.j2 && q.k !== "steps"; })), n = rd.length;      // a line with a joined end takes no place of its own: it follows its things (step S6c)
    if (!n || !isObj(A)) return list;
    function put(q, x, y, w, h) {
      if (q.lock && q.w > 0 && q.h > 0) { var k = Math.min(w / q.w, h / q.h), nw = q.w * k, nh = q.h * k; x += (w - nw) / 2; y += (h - nh) / 2; w = nw; h = nh; }
      q.x = r2(x); q.y = r2(y); q.w = r2(Math.max(0.05, w)); q.h = r2(Math.max(0.05, h)); delete q.rot;
    }
    if (how === "big" && n > 1) {
      var bw = (A.w - g) * 2 / 3, sw = A.w - g - bw, rh = (A.h - g * (n - 2)) / (n - 1);
      rd.forEach(function (q, i) { if (!i) put(q, A.x, A.y, bw, A.h); else put(q, A.x + bw + g, A.y + (i - 1) * (rh + g), sw, rh); });
    } else {
      var cols = how === "2" ? 2 : how === "3" ? 3 : 1, rows = Math.ceil(n / cols), cw = (A.w - g * (cols - 1)) / cols, ch = (A.h - g * (rows - 1)) / rows;
      rd.forEach(function (q, i) { put(q, A.x + (i % cols) * (cw + g), A.y + Math.floor(i / cols) * (ch + g), cw, ch); });
    }
    rd.forEach(function (q) { by[q.id] = q; });
    return list.map(function (q) { return by[q.id] || q; });
  }
  function room(objs, theme) {
    var A = slMain(theme).m, low = A.y;
    (Array.isArray(objs) ? objs : []).forEach(function (q) { if (isObj(q) && !unfilled(q) && q.x < A.x + A.w && q.x + q.w > A.x) low = Math.max(low, Math.min(A.y + A.h, q.y + q.h + OLD_GAP)); });      // a layout's place that holds nothing yet takes no room
    var left = A.y + A.h - low;
    if (left >= 0.8 || low <= A.y) return { area: { x: A.x, y: r2(low), w: A.w, h: r2(left) } };
    return { area: { x: A.x, y: r2(A.y + A.h * 2 / 3), w: A.w, h: r2(A.h / 3) }, over: true };
  }
  function toFlow(objs, theme) {
    var A = slMain(theme).m, items = [], left = 0, WS = [3, 4, 5, 6, 7, 8, 12];
    function said(ps) { return ps.map(function (p) { return p.t || ""; }).join("\n"); }
    order((Array.isArray(objs) ? objs : []).filter(isObj)).forEach(function (q) {
      if (unfilled(q)) return;                                        // a layout's place that holds nothing yet is no tile (and nothing left out)
      var it = null, ps = Array.isArray(q.paras) ? q.paras.filter(function (p) { return isObj(p) && p.t; }) : [];
      if (q.k === "chart" && q.tb) return;                           // a chart linked to a table (step N15e) stands with its table on the slide alone
      if (q.k === "chart") { it = { type: "far", from: q.from }; if (q.std) it.std = q.std; else it.kpi = copy(q.kpi); if (q.name) it.name = q.name; }
      else if (q.k === "table" && Array.isArray(q.rows)) it = { type: "kpi", form: "text", kind: "table", title: "", note: q.rows.map(function (r) { return r.map(function (c) { return String(c.t || "").replace(/\s*\n\s*/g, " ").replace(/\|/g, "/"); }).join(" | "); }).join("\n") };      // a row is one line: a line break in a cell (step S13a) is a space there
      else if (q.k === "pic" && typeof q.src === "string") it = { type: "kpi", form: "text", kind: "pic", title: q.alt || "", note: "", img: q.src };
      else if (q.k === "text" && ps.length) {
        if (q.to && ps.length > 1 && ps[ps.length - 1].r === "go") ps = ps.slice(0, -1);      // the pill a component that leads somewhere says under its words
        var role = function (p) { return p.r || ""; }, head = role(ps[0]) === "h" ? ps[0].t : "", rest = head ? ps.slice(1) : ps, rr = rest.map(role);
        it = { type: "kpi", form: "text", kind: "para", title: head, note: said(rest) };
        if (!rest.length) it.kind = "head";
        else if (rr.every(function (x) { return x === "b"; })) it.kind = "list";
        else if (rr.every(function (x) { return x === "n"; })) it.kind = "steps";
        else if (!head && rr[0] === "q") { it.kind = "quote"; it.note = said(rest.filter(function (p) { return role(p) === "q"; })).replace(/\n/g, " "); it.title = said(rest.filter(function (p) { return role(p) === "by"; })).replace(/\n/g, " "); }
        else if (!head && rr[0] === "v") { it.kind = "fig"; it.val = rest[0].t; it.title = said(rest.slice(1).filter(function (p) { return role(p) !== "by"; })).replace(/\n/g, " "); it.note = said(rest.filter(function (p) { return role(p) === "by"; })).replace(/\n/g, " "); }
        else if (!head && rr[0] === "go") { it.kind = "link"; it.title = rest[0].t; it.note = said(rest.slice(1)).replace(/\n/g, " "); }
      }
      if (!it) { left++; return; }
      var c = q.w / A.w * 12, best = 12, d = 99; WS.forEach(function (v) { if (Math.abs(v - c) < d - 1e-9) { d = Math.abs(v - c); best = v; } });
      it.size = "w" + best; it.id = "kc" + items.length;
      if (q.to) it.to = q.to; if (q.memo) it.memo = q.memo; if (q.ph) it.ph = 1;
      items.push(it);
    });
    return { items: items, left: left };
  }

  // ---- an uploaded cover or closing slide made editable (plan step S8; observation 6, item cc: "An uploaded cover or closing becomes
  // editable on the canvas (its shapes, words and pictures become boxes to move and retype; its animations kept where the canvas can
  // carry them)"). Each shape of the slide's own, as templates/brand.js `one` reads it (its id `sp`, its box in points, its turn), is one
  // object: a shape with words a text (on a cover its title placeholder the title, the presenter's placeholder the line "by", whose words
  // the download gives), any other an `art`, drawn from its file by its id; what the slide's layout and master draw stays the file's own,
  // under them. The words keep the file's look where the canvas holds it: each run's family, size, colour, weight and slant, the first
  // paragraph's alignment, the box's anchor, line spacing and fitting; a spacing of letters, capitals, a shadow or a transparency every
  // run has is the text's own. A line break inside a paragraph begins a paragraph (`pmap` says where each of the file's paragraphs
  // begins, for its animations). Fixed rules, no model: the same file always gives the same objects, cleaned by the canvas's own rule.
  //   data: one()'s { screen } (or the drawing itself), which: "cover" | "closing" -> { objs, pmap: { sp: [first paragraph of each] }, more }
  function spId(sp) { return "o" + ("000000" + (+sp).toString(36)).slice(-6) + "f"; }
  function turnOf(it) { if (typeof it.rot === "number") return it.rot; var m = /^<g transform="translate\([^)]*\) rotate\((-?[\d.]+) /.exec(it.svg || ""); return m ? +m[1] : 0; }
  // ---- a slide of another size, scaled to fit, centred (round step R5; the owner's observation 40.2a: "Scale to fit, centred":
  // everything in proportion, the whole slide inside the page width; another shape leaves even bands at the sides, in the slide's own
  // ground). One rule, plain sizes in, plain numbers out; it names no slide, file or kind of thing, so any place that lays a drawing of
  // one size into a box of another can ask it:
  //   fitIn(fw, fh, w, h) -> { k, x, y }: the drawing fw by fh made k times as large and moved by x, y (in the same unit) to stand whole
  //   in the middle of w by h; { k: 1, x: 0, y: 0 } where the two are the same size to a hundredth (or a size is unknown)
  //   scaleObj(q, F) -> the object of a file's own (its box in inches, its words' sizes in points) as it stands in the box: its place and
  //   size, its words' size, letter spacing and shadow, each in proportion (changed in place)
  //   fitted(page, screen, size) -> a cover's or a closing page whose things of the file's own (`sp`) stand fitted to another size than
  //   `size` (its file's facts say the slide they were fitted to, `from.fit`: [w, h] in inches; none: kept before round step R5, at the
  //   file's own size): those things fitted to `size` instead, `from.fit` set to it; a page fitted to `size` already as it is (so a theme
  //   whose slide changes shape keeps its file's things on what the file draws under them)
  function fitIn(fw, fh, w, h) {
    if (!(fw > 0 && fh > 0 && w > 0 && h > 0) || (Math.abs(fw - w) < 0.011 && Math.abs(fh - h) < 0.011)) return { k: 1, x: 0, y: 0 };
    var k = Math.min(w / fw, h / fh); return { k: k, x: (w - fw * k) / 2, y: (h - fh * k) / 2 };
  }
  function scaleObj(q, F) {
    if (!isObj(q) || !F || (F.k === 1 && !F.x && !F.y)) return q;
    var k = F.k, s = function (v) { return Math.round(v * k * 100) / 100; };
    q.x = r2(F.x + q.x * k); q.y = r2(F.y + q.y * k); q.w = r2(q.w * k); q.h = r2(q.h * k);
    if (Array.isArray(q.bend)) q.bend = q.bend.map(s);               // where a line bends, in proportion (round step R9)
    var f = q.f;
    if (isObj(f)) {
      if (typeof f.pt === "number") f.pt = Math.max(1, s(f.pt)); if (typeof f.ls === "number") f.ls = s(f.ls); if (typeof f.lw === "number") f.lw = s(f.lw);
      [f.fx, f.tfx].forEach(function (l) { if (Array.isArray(l)) l.forEach(function (e) { if (isObj(e)) ["x", "y", "b", "d", "bw", "bh", "dz", "cw"].forEach(function (n0) { if (typeof e[n0] === "number") e[n0] = s(e[n0]); }); }); }); ["tlw", "cgap"].forEach(function (n1) { if (typeof f[n1] === "number") f[n1] = s(f[n1]); });
      if (Array.isArray(f.ins)) f.ins = f.ins.map(function (v) { return Math.round(v * k * 100) / 100; });
    }
    (Array.isArray(q.paras) ? q.paras : []).forEach(function (p) { (isObj(p) && Array.isArray(p.runs) ? p.runs : []).forEach(function (r) { if (isObj(r) && typeof r.sz === "number") r.sz = Math.max(1, s(r.sz)); }); if (isObj(p) && isObj(p.pf)) ["l", "i", "sb", "sa", "pt"].forEach(function (k0) { if (typeof p.pf[k0] === "number") p.pf[k0] = s(p.pf[k0]); }); });
    return q;
  }
  // A page kept while its file's groups each stood as one drawing (before round step R6), read with a file whose groups are opened: a
  // thing that names a group (no shape of the file's own any more) gives its place to the group's members, moved and sized as the
  // group's drawing was, kept as one group (`opened`: the same page where no thing names a group)
  function opened(page, d, size) {
    if (!isObj(page) || !isObj(d) || !Array.isArray(d.items)) return page;
    var have = {}, grp = {}; d.items.forEach(function (it) { if (!isObj(it) || !it.sp) return; have[it.sp] = 1; (Array.isArray(it.grp) ? it.grp : []).forEach(function (x) { grp[x] = 1; }); });
    function stale(list) { return (Array.isArray(list) ? list : []).some(function (q) { return isObj(q) && q.sp && !have[q.sp] && grp[q.sp]; }); }
    if (!stale(page.objs) && !(page.alt && stale(page.alt.objs))) return page;
    var out = copy(page), ff = fromFile(d, "cover", size), bySp = {}; ff.objs.forEach(function (q) { if (q.sp) bySp[q.sp] = q; });
    function redo(list) {
      var gmax = 0, res = []; (Array.isArray(list) ? list : []).forEach(function (q) { if (isObj(q) && q.g) gmax = Math.max(gmax, q.g); });
      (Array.isArray(list) ? list : []).forEach(function (q) {
        if (!isObj(q) || !q.sp || have[q.sp] || !grp[q.sp]) { res.push(q); return; }
        var mem = (ff.groups[q.sp] || []).map(function (sp) { return bySp[sp]; }).filter(Boolean); if (!mem.length) return;
        var x0 = Math.min.apply(null, mem.map(function (m) { return m.x; })), y0 = Math.min.apply(null, mem.map(function (m) { return m.y; })), x1 = Math.max.apply(null, mem.map(function (m) { return m.x + m.w; })), y1 = Math.max.apply(null, mem.map(function (m) { return m.y + m.h; }));
        // where the group's drawing stood as its file has it: its own box (the reading's `gboxes`, fitted as the things are), else the box round its members
        var gb = isObj(d.gboxes) && Array.isArray(d.gboxes[q.sp]) ? d.gboxes[q.sp] : null, B = gb ? scaleObj({ x: gb[0] / 72, y: gb[1] / 72, w: gb[2] / 72, h: gb[3] / 72 }, ff.fit) : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, turned = gb ? Math.abs((q.rot || 0) - (gb[4] || 0)) > 0.5 : !!q.rot;
        var side = !!gb && onSide(gb[4] || 0), kw = B.w > 0 && !turned ? q.w / B.w : 1, kh = B.h > 0 && !turned ? q.h / B.h : 1, g = q.g || Math.min(999, ++gmax), c0x = B.x + B.w / 2, c0y = B.y + B.h / 2, c1x = q.x + q.w / 2, c1y = q.y + q.h / 2;
        if (!(kw > 0.2 && kw < 5)) kw = 1; if (!(kh > 0.2 && kh < 5)) kh = 1;
        var kx = side ? kh : kw, ky = side ? kw : kh;                  // a group on its side: its width runs down the slide
        mem.forEach(function (m) { var c = copy(m), ms = onSide(m.rot || 0); c.w = r2(m.w * (ms ? ky : kx)); c.h = r2(m.h * (ms ? kx : ky)); c.x = r2(c1x + (m.x + m.w / 2 - c0x) * kx - c.w / 2); c.y = r2(c1y + (m.y + m.h / 2 - c0y) * ky - c.h / 2); c.g = g; if (q.hide) c.hide = 1; res.push(c); });
      });
      return res;
    }
    out.objs = redo(out.objs); if (out.alt && Array.isArray(out.alt.objs)) out.alt.objs = redo(out.alt.objs);
    return out;
  }
  // A page kept while its file's things were drawings of the file (before round step R6b), read with a file whose shapes are said as
  // the page's own kinds: each drawing the canvas now has a twin for becomes that kind where it stands (its place, size, turn, group
  // and whether it shows kept; a flip turned over from the file's own), in the look the page gave it (a fill, a border, an opacity, its
  // effects, another picture in its place) over the file's own; a text takes its box's look. Carried once: the page then says its things
  // are of the page's own kinds (`from.own`). `owned`: the same page where there is nothing to carry
  function owned(page, d, size) {
    if (!isObj(page) || !isObj(page.from) || page.from.own === 3 || !isObj(d) || !(d.v >= 3) || !Array.isArray(d.items) || (page.from.own === 1 && !(d.v >= 4)) || (page.from.own === 2 && !(d.v >= 5))) return page;
    var out = copy(page), ff = fromFile(d, "cover", size), bySp = {}, itOf = {}; ff.objs.forEach(function (q) { if (q.sp) bySp[q.sp] = q; });
    d.items.forEach(function (it) { if (isObj(it) && typeof it.sp === "string" && !itOf[it.sp] && Array.isArray(it.box) && it.box.length === 4) itOf[it.sp] = it; });
    function up(a, b) { return String(a || "").toUpperCase() === String(b || "").toUpperCase(); }
    function same(a, b) { return ["x", "y", "w", "h"].every(function (k) { return Math.abs((a[k] || 0) - (b[k] || 0)) < 0.011; }); }
    function redo(list) {
      return (Array.isArray(list) ? list : []).map(function (q) {
        var t = isObj(q) && q.sp ? bySp[q.sp] : null; if (!t) return q;
        var f = q.f || {}, tf = t.f || {};
        if (q.k === "text" && t.k === "text") {                         // its box's look: the file's own where the page says none
          var nf = copy(f);
          if (tf.gs && !f.fill) ["fill", "fill2", "grad", "gs", "ga"].forEach(function (k) { if (tf[k] != null) nf[k] = tf[k]; });
          if (tf.ld && !f.ld) nf.ld = tf.ld; if (tf.fx && !f.fx) nf.fx = copy(tf.fx);
          if (tf.ins && f.pad == null && !f.ins) { nf.ins = copy(tf.ins); if (tf.wrap) nf.wrap = tf.wrap; }      // its insets kept on it (round step R6c)
          if (tf.warp && !f.warp) nf.warp = tf.warp;                      // its words on a curve (round step R6d)
          var c2 = copy(q); if (Object.keys(nf).length) c2.f = nf; return c2;
        }
        if (q.k === "text" && t.k === "shape" && typeof t.t === "string") {      // words in a form that is no rectangle (round step R6d): the shape with its words, where the text stood, its words as the page left them
          var cs = copy(t); ["x", "y", "w", "h"].forEach(function (k) { cs[k] = q[k]; }); delete cs.rot; if (q.rot) cs.rot = q.rot;
          ["g", "hide", "lock", "nm", "on", "shows"].forEach(function (k) { delete cs[k]; if (q[k] != null) cs[k] = copy(q[k]); });
          var said = Array.isArray(q.paras) ? q.paras.map(function (p) { return p.runs ? p.runs.map(function (x) { return x.t; }).join("") : p.t || ""; }).join("\n") : "";
          if (said.trim()) cs.t = said.slice(0, 2000);
          var sf = cs.f = cs.f || {}; ["pt", "font", "c", "b", "i", "al", "an", "fit", "ls", "case", "op", "fx"].forEach(function (k) { if (f[k] != null) sf[k] = copy(f[k]); });
          return cs;
        }
        if (q.k === "shape" && t.k === "shape" && t.p === q.p && (t.j1 || t.j2) && !q.j1 && !q.j2 && same(q, t)) { var cj = copy(q); if (t.j1) cj.j1 = copy(t.j1); if (t.j2) cj.j2 = copy(t.j2); return cj; }      // a line where the file has it: joined as the file joins it (round step R6c)
        if (q.k !== "art" || t.k === "art" || t.k === "text" || t.k === "title") return q;
        var c = copy(t), it = itOf[q.sp], fr = it ? { x: (ff.fit.x || 0) + it.box[0] / 72 * ff.fit.k, y: (ff.fit.y || 0) + it.box[1] / 72 * ff.fit.k, w: (it.box[2] - it.box[0]) / 72 * ff.fit.k, h: (it.box[3] - it.box[1]) / 72 * ff.fit.k } : null;
        if (fr && fr.w > 0 && fr.h > 0 && !same(fr, t)) {                // a thing that stands inside its file's frame (a hairline, a picture fitted in it: round step R6c), placed there as the drawing was
          var kx = q.w / fr.w, ky = q.h / fr.h, ta = (q.rot || 0) * Math.PI / 180, ox = (t.x + t.w / 2 - fr.x - fr.w / 2) * kx * (q.fh ? -1 : 1), oy = (t.y + t.h / 2 - fr.y - fr.h / 2) * ky * (q.fv ? -1 : 1);
          c.w = r2(t.w * kx); c.h = r2(t.h * ky); c.x = r2(q.x + q.w / 2 + ox * Math.cos(ta) - oy * Math.sin(ta) - c.w / 2); c.y = r2(q.y + q.h / 2 + ox * Math.sin(ta) + oy * Math.cos(ta) - c.h / 2);      // its place inside the frame, turned and flipped as the drawing was
        } else ["x", "y", "w", "h"].forEach(function (k) { c[k] = q[k]; });
        delete c.rot; if (q.rot) c.rot = q.rot;
        delete c.j1; delete c.j2;
        ["g", "hide", "lock"].forEach(function (k) { delete c[k]; if (q[k]) c[k] = q[k]; });
        if (q.fh) { if (c.fh) delete c.fh; else c.fh = 1; } if (q.fv) { if (c.fv) delete c.fv; else c.fv = 1; }
        var cf = c.f = c.f || {};
        var was = (it && isObj(it.as)) ? it.as : {};
        if (c.k === "shape" && LINES.indexOf(c.p) >= 0 && was.k === "shape") { if (f.fill && !up(f.fill, was.fill)) cf.ln = f.fill; if (f.fa != null && f.fa !== (was.fa || 0)) cf.op = 100 - f.fa; f = Object.assign({}, f, { ln: undefined, lw: undefined }); }      // a hairline: the colour the page gave its fill is its line's
        if (f.fill && !up(f.fill, tf.fill) && c.k === "shape" && LINES.indexOf(c.p) < 0) { cf.fill = f.fill; ["fill2", "grad", "gs", "ga"].forEach(function (k) { delete cf[k]; }); }
        if (f.fa != null && c.k === "shape" && LINES.indexOf(c.p) < 0) cf.fa = f.fa;
        if (f.lw === 0) { delete cf.ln; delete cf.lw; } else { if (f.ln) cf.ln = f.ln; if (f.lw != null) cf.lw = f.lw; }
        if (f.op != null) cf.op = f.op; if (f.fx) cf.fx = copy(f.fx);
        if (c.k === "pic" && typeof q.p === "number") { c.p = q.p; c.fit = "fill"; delete c.crop; }      // the theme's picture in its place, covering it
        if (!Object.keys(cf).length) delete c.f;
        return c;
      });
    }
    out.objs = redo(out.objs); if (out.alt && Array.isArray(out.alt.objs)) out.alt.objs = redo(out.alt.objs);
    out.from.own = d.v >= 5 ? 3 : d.v >= 4 ? 2 : 1; return out;
  }
  function fitted(page, d, size) {
    if (isObj(page) && isObj(d) && isObj(size)) { var f0 = isObj(page.from) && Array.isArray(page.from.fit) ? { w: page.from.fit[0], h: page.from.fit[1] } : null; page = owned(opened(page, d, f0), d, f0); }      // at the size its things stand fitted to now
    if (!isObj(page) || !isObj(page.from) || !isObj(d) || !isObj(size)) return page;
    var fw = (+d.w || 0) / 72, fh = (+d.h || 0) / 72, was = Array.isArray(page.from.fit) ? page.from.fit : null, to = [r2(size.w), r2(size.h)];
    if (was && Math.abs(was[0] - to[0]) < 0.011 && Math.abs(was[1] - to[1]) < 0.011) return page;
    var Fo = was ? fitIn(fw, fh, was[0], was[1]) : { k: 1, x: 0, y: 0 }, Fn = fitIn(fw, fh, size.w, size.h), k = Fn.k / Fo.k, F = { k: k, x: Fn.x - Fo.x * k, y: Fn.y - Fo.y * k }, out = copy(page);
    [out.objs, out.alt && out.alt.objs].forEach(function (list) { (Array.isArray(list) ? list : []).forEach(function (q) { if (isObj(q) && q.sp) scaleObj(q, F); }); });
    out.from.fit = to; return out;
  }
  // ---- a box through a group's frame, and back (round step R6; the owner's observation 40.2d: a group "should open into its own things").
  // A group lays its members' own frame (cx, cy, cw, ch) onto its place (x, y, w, h), flipped and then turned round its middle. One rule,
  // plain numbers in any one unit, naming no slide, file or kind of thing; whoever opens a group or writes a member back asks it:
  //   groupIn(box, frame) -> the member's box { x, y, w, h, rot, fh, fv } as it stands outside the group (upright box, its turn in
  //   degrees, its flips), with kx, ky: how much wider and higher its own drawing is drawn there (a member lying on its side is
  //   stretched the other way round)
  //   groupOut(box, frame) -> the box of a thing standing outside as the member's own box inside the frame (its flips are the caller's)
  function turnN(r) { r = ((r % 360) + 360) % 360; return Math.round(r * 100) / 100; }
  function onSide(rot) { var q = ((rot % 180) + 180) % 180; return q > 45 && q < 135; }
  function groupIn(b, G) {
    var sx = G.cw ? G.w / G.cw : 1, sy = G.ch ? G.h / G.ch : 1, rot = b.rot || 0, side = onSide(rot), kx = side ? sy : sx, ky = side ? sx : sy;
    var w = b.w * kx, h = b.h * ky, mx = G.x + (b.x + b.w / 2 - (G.cx || 0)) * sx, my = G.y + (b.y + b.h / 2 - (G.cy || 0)) * sy, fh = !!b.fh, fv = !!b.fv, gx = G.x + G.w / 2, gy = G.y + G.h / 2;
    if (G.fh) { mx = 2 * gx - mx; fh = !fh; rot = -rot; }
    if (G.fv) { my = 2 * gy - my; fv = !fv; rot = -rot; }
    if (G.rot) { var a = G.rot * Math.PI / 180, c = Math.cos(a), s0 = Math.sin(a), dx = mx - gx, dy = my - gy; mx = gx + dx * c - dy * s0; my = gy + dx * s0 + dy * c; rot += G.rot; }
    return { x: mx - w / 2, y: my - h / 2, w: w, h: h, rot: turnN(rot), fh: fh, fv: fv, kx: kx, ky: ky };
  }
  function groupOut(b, G) {
    var sx = G.cw ? G.w / G.cw : 1, sy = G.ch ? G.h / G.ch : 1, rot = b.rot || 0, mx = b.x + b.w / 2, my = b.y + b.h / 2, gx = G.x + G.w / 2, gy = G.y + G.h / 2;
    if (G.rot) { var a = -G.rot * Math.PI / 180, c = Math.cos(a), s0 = Math.sin(a), dx = mx - gx, dy = my - gy; mx = gx + dx * c - dy * s0; my = gy + dx * s0 + dy * c; rot -= G.rot; }
    if (G.fv) { my = 2 * gy - my; rot = -rot; }
    if (G.fh) { mx = 2 * gx - mx; rot = -rot; }
    var side = onSide(rot), kx = (side ? sy : sx) || 1, ky = (side ? sx : sy) || 1, w = b.w / kx, h = b.h / ky;
    return { x: (G.cx || 0) + (mx - G.x) / (sx || 1) - w / 2, y: (G.cy || 0) + (my - G.y) / (sy || 1) - h / 2, w: w, h: h, rot: turnN(rot) };
  }
  // `size` (the theme's slide, { w, h } in inches): the file's things scaled to fit it, centred (round step R5); none: at the file's own size.
  // A group of the file comes in opened and kept as a group (round step R6): each member is a thing of its own (the reader gives each its
  // place on the slide and the groups it stands in, outermost first: `grp`), the members of one outermost group sharing the canvas's `g`,
  // so they are chosen and moved as one until ungrouped. `groups`: { <a group's id>: [its members' ids] }, for an effect that names a group
  // ---- a file's things as the canvas's own kinds (round step R6b; the owner's observation 40: "Everything from the file becomes
  // modifiable"). The reading says of each shape what it is in plain values (templates/brand.js, `as`: its form and adjustments, its
  // fill or its gradient's stops, its outline, its drop shadow, a picture's part and cuts) and whether the canvas draws all of it
  // (`own`). One rule says the kind it then is, for whoever makes it, draws it or carries a page kept before:
  //   fileKind(as, words) -> "shape" | "line" | "pic" | "text" (a rectangle that holds words: a text with its box) | "" (it stays drawn
  //   from its file: a free form, a pattern, a picture cut to a form, words in another form or on a curve, a table, a chart)
  // It reads what a shape is, never its name, its file or a company. Such a thing keeps the id of its shape (`sp`), so the file's
  // animations still play on it, and nothing of its file's drawing stands behind it
  function fileKind(as, words) {
    if (!isObj(as) || as.own !== 1) return "";
    if (as.k === "pic") return words ? "" : "pic";
    if (as.k === "line") return words ? "" : "line";
    if (as.k === "shape") {
      if (typeof as.p !== "string") return "";
      if (!words) return "shape";
      if (as.fk || as.lgs || as.lt) return as.one === 1 && !as.warp ? "shape" : "";      // a pattern, a picture or a line a text's box does not wear (step OP1)
      // words in a form that is no rectangle, or on a curve the page draws, in one look (round step R6d): a shape of the page with its
      // words, or a text whose words follow the curve; in more than one look they stay over the file's drawing
      if (as.warp && !(WARPS.indexOf(as.warp) >= 0 && as.one === 1)) return "";
      return as.p === "rect" ? "text" : as.one === 1 ? "shape" : "";
    }
    return "";
  }
  function fileF(as, f, box) {                                        // its look in the format's own names: fill or gradient, outline, drop shadow
    f = f || {};
    if (box !== false) {
      if (Array.isArray(as.gs) && as.gs.length >= 2) { f.fill = as.gs[0].c; f.fill2 = as.gs[as.gs.length - 1].c; f.grad = as.gk === "rad" ? "rad" : "lin"; f.gs = as.gs; if (typeof as.ga === "number") f.ga = as.ga; }
      else if (typeof as.fill === "string" && HEX.test(as.fill)) { f.fill = as.fill.toUpperCase(); if (typeof as.fa === "number" && as.fa > 0 && as.fa <= 100) f.fa = Math.round(as.fa); }
    }
    if (typeof as.ln === "string" && HEX.test(as.ln)) {
      f.ln = as.ln.toUpperCase(); if (typeof as.lw === "number" && as.lw > 0) f.lw = Math.round(as.lw * 100) / 100; if (as.ld === "dash" || as.ld === "dot") f.ld = as.ld;
      if (f.ld && dashHas(as.dp) && dashKind(as.dp) === f.ld) f.dp = as.dp;      // its exact dash pattern and its line's ends (round step R6c)
      if (as.cap === "rnd" || as.cap === "sq") f.cap = as.cap;
      if (F_ONE.cmpd.indexOf(as.cmpd) >= 0) f.cmpd = as.cmpd;      // a double or triple outline (round step R6d)
    }
    if (typeof as.la === "number" && as.la > 0 && as.la < 100 && f.ln) f.op = Math.round(as.la);
    // what the reading of a whole presentation says beside a cover's (step OP1): a pattern, a line's gradient, its transparency and its join, a picture's opacity
    if (as.fk === "pat" && box !== false) { f.fk = "pat"; f.pat = as.pat; f.fill = as.fill; f.fill2 = as.fill2; } if (as.lgs) { f.lgs = as.lgs; if (as.lga) f.lga = as.lga; } if (as.lt) f.lt = as.lt; if (as.jn) f.jn = as.jn; if (as.op < 100) f.op = as.op;
    var sh5 = function (v) { return Array.isArray(v) && v.length === 5 && HEX.test(v[3] || ""); };
    if (sh5(as.fx)) f.fx = (f.fx || []).concat([{ t: "drop", x: as.fx[0], y: as.fx[1], b: as.fx[2], c: as.fx[3].toUpperCase(), a: as.fx[4] }].map(function (e) { return isObj(as.fxs) ? Object.assign(e, as.fxs) : e; }));
    if (sh5(as.ix)) f.fx = (f.fx || []).concat([{ t: "inner", x: as.ix[0], y: as.ix[1], b: as.ix[2], c: as.ix[3].toUpperCase(), a: as.ix[4] }]);      // an inner shadow and soft edges (round step R6c)
    if (typeof as.soft === "number" && as.soft > 0) f.fx = (f.fx || []).concat([{ t: "blur", b: Math.round(as.soft * 100) / 100 }]);
    if (Array.isArray(as.gl) && as.gl.length === 3 && HEX.test(as.gl[1] || "")) f.fx = (f.fx || []).concat([{ t: "glow", b: as.gl[0], c: as.gl[1].toUpperCase(), a: as.gl[2] }]);      // a glow (round step R12)
    if (Array.isArray(as.more)) f.fx = (f.fx || []).concat(as.more.map(copy));      // a reflection, a bevel, a depth (step OP1)
    return f;
  }
  // a paragraph of a whole presentation's reading (step OP1) as the canvas keeps it: `x` its words and runs, `p` the piece (`of` the file's paragraph, `i` which
  // piece of it a line break left, `z` whether it is the last), `f` the text's own look: its level, its mark, its place and its room, only where they are its own
  function paraKept(x, p, f) {
    var a = p.of, g = {}, pf = a.pf || {}, big = p.runs.reduce(function (m, r) { return Math.max(m, r[1].pt || 0); }, 0);
    g.l = r2((pf.l || 0) / 72); if (pf.i && (!p.i || a.mk)) g.i = p.i ? 0 : r2(pf.i / 72); if (!g.i) delete g.i;
    if (pf.lh && pf.lh !== f.lh) g.lh = pf.lh; if (pf.sb && !p.i) g.sb = pf.sb; if (pf.sa && p.z && pf.sa !== f.sa) g.sa = pf.sa; if ((a.al || "left") !== (f.al || "left")) g.al = a.al; if (!big && a.look && a.look.pt && a.look.pt !== f.pt) g.pt = a.look.pt;
    x.pf = g;
    if (a.mk && !p.i) { var m = a.mk, k = { s: m.s, n: m.n, at: m.at }, z = Math.round((m.z || 100) * (m.k && big ? m.k / big : 1)); if (String(m.c || "").toUpperCase() !== f.c) k.c = m.c; if (z !== 100) k.z = z; x.r = a.r; x.mk = k; if (a.lv) x.lv = a.lv; }
    return x;
  }
  // a form that is no rectangle holding words in one look (round step R6d): a shape of the page with its words (`t`, one line a
  // paragraph) and their look on its format: face, size, colour, weight, slant, spacing, case, alignment, anchor, insets, wrap, fit and
  // the curve they follow
  function wordsOn(f, t, A0, q) {
    var P0 = Array.isArray(t.paras) ? t.paras : [], r0 = null, lines = P0.map(function (p) { return (Array.isArray(p.runs) ? p.runs : []).map(function (r) { if (!r0 && String(r.t || "").trim()) r0 = r; return String(r.t || ""); }).join(""); });
    q.t = lines.join("\n").replace(/\n+$/, "").slice(0, 2000); if (!q.t) { delete q.t; return; }
    r0 = r0 || {};
    if (typeof r0.pt === "number") f.pt = Math.max(3, Math.min(WORD_PT, r0.pt)); if (font(r0.f || "")) f.font = r0.f; if (typeof r0.c === "string" && HEX.test(r0.c)) f.c = r0.c.toUpperCase();
    if (r0.b === 1) f.b = 1; if (r0.i === 1) f.i = 1; if (typeof r0.sp === "number" && r0.sp) f.ls = Math.max(-5, Math.min(20, r0.sp)); if (r0.cap === 1) f["case"] = "upper";
    var al = (P0[0] || {}).al; if (al && al !== "left" && F_ONE.al.indexOf(al) >= 0) f.al = al; else if (!al || al === "left") f.al = "left";
    var an = { ctr: "m", b: "b" }[t.anchor] || "t"; f.an = an;
    var in0 = Array.isArray(t.ins) && t.ins.length === 4 ? t.ins : [7.2, 3.6, 7.2, 3.6]; f.ins = in0.map(function (v) { return r2(Math.max(0, Math.min(1, (+v || 0) / 72))); });
    if (t.wrap === false) f.wrap = "none"; if (t.fit === "shrink" || t.fit === "grow") f.fit = t.fit;
    if (WARPS.indexOf(A0.warp) >= 0) f.warp = A0.warp; if (P0[0] && isObj(P0[0].pf) && P0[0].pf.lh) f.lh = P0[0].pf.lh;
  }
  // what a file says of a thing beside its look (step OP1): its name, a picture's words for those who cannot see it, whether it shows, where a click on
  // it leads (`make.to`: the slide of the file it names, which the page knows once every slide is made)
  function saidOf(q, a) {
    if (a.nm) q.nm = a.nm; if (a.alt && q.k === "pic") q.alt = a.alt; if (a.hide) q.hide = 1; var l = a.link; if (!isObj(l) || !ON_K[q.k]) return q;
    if (l.web) q.web = l.web; else if (l.rel) q.on = { go: "rel", to: l.rel }; else if (l.slide) (q.make = q.make || {}).to = l.slide; return q;
  }
  // what every word of a text wears alike (step OP1): underlined, struck through, an outline, a gradient, a shadow and a glow of its letters; a line height, a
  // room after and a side all its paragraphs share
  function wordsWear(f, common, P0, ps) {
    ["u", "s"].forEach(function (k) { if (common(k) === 1) f[k] = 1; }); var same = function (k) { var v = JSON.stringify(common(k)), a = common(k); if (a) return a; var first = null, ok = ps.every(function (p) { return p.runs.every(function (r) { var x = JSON.stringify(r[1][k]); if (first === null) first = x; return x === first; }); }); void v; return ok && first ? JSON.parse(first) : null; };
    var tl = same("tl"), tg = same("tg"), tw = same("tw"), sh = same("sh"), tx = [];
    if (tl) { f.tln = tl[0]; f.tlw = tl[1]; } if (tg) { f.tfk = "grad"; f.tc2 = tg[0]; f.tga = ((tg[1] % 360) + 360) % 360; } else if (common("tn") === 1 && tl) f.tfk = "none";
    if (sh && HEX.test(sh[3] || "")) tx.push({ t: "drop", x: sh[0], y: sh[1], b: r2(sh[2] / 2), c: sh[3], a: Math.round(sh[4] * 100) }); if (tw) tx.push({ t: "glow", b: tw[0], c: tw[1], a: tw[2] }); if (tx.length) f.tfx = tx;
    var one = function (k) { var v = P0.length ? (P0[0].pf || {})[k] : 0; return v && P0.every(function (p) { return (p.pf || {})[k] === v; }) ? v : 0; }; if (one("lh")) f.lh = one("lh"); if (P0.length > 1 && one("sa")) f.sa = one("sa");
  }
  function fromFile(data, which, size) {
    which = which === "closing" ? "closing" : "cover";
    var d = isObj(data) && isObj(data.screen) ? data.screen : data, items = isObj(d) && Array.isArray(d.items) ? d.items : [], by = {}, order = [], list = [], pmap = {}, titled = false, gOf = {}, gN = 0, groups = {}, tied = [];
    items.forEach(function (it) {
      if (!isObj(it) || typeof it.sp !== "string" || !SP.test(it.sp)) return;
      var e = by[it.sp]; if (!e) { e = by[it.sp] = { sp: it.sp, box: null, rot: 0, text: null, role: "", grp: null }; order.push(e); }
      if (!e.grp && Array.isArray(it.grp) && it.grp.length && it.grp.every(function (x) { return typeof x === "string" && SP.test(x); })) e.grp = it.grp;
      if (!e.box && Array.isArray(it.box) && it.box.length === 4) e.box = it.box;
      if (it.svg && !e.rot) e.rot = turnOf(it);
      if (isObj(it.text) && !e.text) e.text = it.text;
      if (it.role && !e.role) e.role = it.role;
      if (isObj(it.as) && !e.as) e.as = it.as;
    });
    // how its file paints it (round step R6): its one fill colour and its outline are the look it starts with, so the panel says them
    // and a change is told from the file's own
    function paint(e, f) { var a = e.as; if (!a || a.k === "pic" || a.k === "table") return f; if (typeof a.fill === "string" && HEX.test(a.fill)) { f.fill = a.fill.toUpperCase(); if (typeof a.fa === "number" && a.fa > 0 && a.fa <= 100) f.fa = Math.round(a.fa); } if (typeof a.ln === "string" && HEX.test(a.ln)) { f.ln = a.ln.toUpperCase(); if (typeof a.lw === "number" && a.lw > 0) f.lw = Math.round(a.lw * 100) / 100; } return f; }
    order.forEach(function (e) {
      var t = e.text, b = e.box || (t ? [t.x, t.y, t.x + t.w, t.y + t.h] : null); if (!b || !b.every(function (v) { return typeof v === "number" && isFinite(v); })) return;
      var q = { id: spId(e.sp), sp: e.sp, x: r2(b[0] / 72), y: r2(b[1] / 72), w: r2((b[2] - b[0]) / 72), h: r2((b[3] - b[1]) / 72) }, rot = t && typeof t.rot === "number" ? t.rot : e.rot;
      if (rot) q.rot = rot;
      if (e.grp) { if (!gOf[e.grp[0]]) gOf[e.grp[0]] = ++gN; q.g = gOf[e.grp[0]]; e.grp.forEach(function (x) { (groups[x] = groups[x] || []).push(e.sp); }); }
      if (d.whole && isObj(e.as) && e.as.fk === "pic" && !t && !e.as.tile) e.as = Object.assign({}, e.as, { k: "pic", wn: { p: e.as.p, av: e.as.av, fp: e.as.fp, fq: e.as.fq } });      // a form filled with a picture is the picture seen through the form (step OP1)
      var own = fileKind(e.as, !!t), A0 = e.as || {};
      var LS = KINDS[own === "pic" ? "pic" : "shape"].least, thin = own === "line" ? q.w + q.h < 0.05 : q.w < LS[0] || q.h < LS[1];      // thinner than a thing of the page may be (a hairline drawn as a rectangle)
      // a hairline (round step R6c): a rectangle or a rounded one thinner than a shape of the page may be, filled with one colour and
      // outlined with none, is a line of the page along its middle, as thick as the rectangle and in its colour (a rounded one with round
      // ends, drawn short of its ends by half its thickness so it is as long as the file draws it)
      var hair = own === "shape" && thin && (A0.p === "rect" || A0.p === "roundRect") && typeof A0.fill === "string" && HEX.test(A0.fill) && !A0.ln && !A0.gs && Math.max(q.w, q.h) >= LS[0];
      if (hair) {
        var across = q.w >= q.h, th = across ? q.h : q.w, rnd = A0.p === "roundRect", cut = rnd ? th / 2 : 0, hf = { ln: A0.fill.toUpperCase(), lw: Math.max(0.25, Math.round(th * 72 * 100) / 100) };
        if (typeof A0.fa === "number" && A0.fa > 0 && A0.fa <= 100) hf.op = 100 - Math.round(A0.fa); if (rnd) hf.cap = "rnd";
        if (across) { q.y = r2(q.y + q.h / 2); q.h = 0; q.x = r2(q.x + cut); q.w = r2(Math.max(0.01, q.w - 2 * cut)); } else { q.x = r2(q.x + q.w / 2); q.w = 0; q.y = r2(q.y + cut); q.h = r2(Math.max(0.01, q.h - 2 * cut)); }
        q.k = "shape"; q.p = "line"; var hx = fileF({ fx: A0.fx, ix: A0.ix, soft: A0.soft, gl: A0.gl }, hf, false); q.f = hx; list.push(q); return;
      }
      // words in several looks, or as a list, on a form that is no rectangle (step OP1): the form as a shape of the page and the words over it, in one group
      var under = d.whole && t && !own && !thin && A0.own === 1 && A0.k === "shape" && !A0.warp;
      if (under) {
        if (!q.g) q.g = ++gN; var u = copy(q); u.id = q.id.replace(/f$/, "b"); u.k = "shape"; u.p = A0.p; if (A0.fh) u.fh = 1; if (A0.fv) u.fv = 1; if (isObj(A0.av)) u.av = A0.av; if (A0.fp) { u.fp = A0.fp; if (A0.fq) u.fq = A0.fq; if (A0.fs) u.fs = A0.fs; } u.wb = 1;
        var uf = fileF(A0, {}, true), rm = wordsBox(u); if (Object.keys(uf).length) u.f = uf; list.push(u);
        if (rm) { var rx = (rm[0] + rm[2]) / 2 - 0.5, ry = (rm[1] + rm[3]) / 2 - 0.5, ta0 = (q.rot || 0) * Math.PI / 180, dxr = rx * q.w * (A0.fh ? -1 : 1), dyr = ry * q.h * (A0.fv ? -1 : 1), wr = q.w * (rm[2] - rm[0]), hr = q.h * (rm[3] - rm[1]), mx = q.x + q.w / 2 + dxr * Math.cos(ta0) - dyr * Math.sin(ta0), my = q.y + q.h / 2 + dxr * Math.sin(ta0) + dyr * Math.cos(ta0); q.x = r2(mx - wr / 2); q.y = r2(my - hr / 2); q.w = r2(wr); q.h = r2(hr); }      // where the form has its words
      }
      if ((own === "shape" || own === "line" || own === "pic") && !thin) {      // one of the page's own kinds (round step R6b)
        if (A0.fh) q.fh = 1; if (A0.fv) q.fv = 1;
        if (own === "pic") {
          q.k = "pic"; q.fit = "crop"; var cr = Array.isArray(A0.crop) && A0.crop.length === 4 && A0.crop.every(function (v) { return typeof v === "number" && isFinite(v); }) ? A0.crop : [0, 0, 0, 0];
          if (cr.some(function (v) { return v < 0; })) {                 // a picture fitted inside its frame (round step R6c): it stands where it shows, its cuts the ones it has
            var fw0 = q.w / Math.max(0.05, 1 - cr[0] - cr[2]), fh0 = q.h / Math.max(0.05, 1 - cr[1] - cr[3]), L0 = Math.max(0, -cr[0]) * fw0, R0 = Math.max(0, -cr[2]) * fw0, T0 = Math.max(0, -cr[1]) * fh0, B0 = Math.max(0, -cr[3]) * fh0;
            var dx0 = (L0 - R0) / 2 * (A0.fh ? -1 : 1), dy0 = (T0 - B0) / 2 * (A0.fv ? -1 : 1), ra = (q.rot || 0) * Math.PI / 180, cx0 = q.x + q.w / 2 + dx0 * Math.cos(ra) - dy0 * Math.sin(ra), cy0 = q.y + q.h / 2 + dx0 * Math.sin(ra) + dy0 * Math.cos(ra);
            q.w = r2(Math.max(0.05, q.w - L0 - R0)); q.h = r2(Math.max(0.05, q.h - T0 - B0)); q.x = r2(cx0 - q.w / 2); q.y = r2(cy0 - q.h / 2);
            cr = cr.map(function (v) { return Math.max(0, v); });
          }
          q.crop = cr;
        }
        else { q.k = "shape"; q.p = A0.p; if (own === "line") { if (A0.a1) q.a1 = A0.a1; if (A0.a2) q.a2 = A0.a2; if (A0.way) q.way = A0.way; if (A0.bend) q.bend = A0.bend; if (A0.z1) q.z1 = A0.z1; if (A0.z2) q.z2 = A0.z2; if (A0.j1 || A0.j2) tied.push([q, A0.j1, A0.j2]); } else if (isObj(A0.av)) q.av = A0.av; if (A0.fp) { q.fp = A0.fp; if (A0.fq) q.fq = A0.fq; if (A0.fs) q.fs = A0.fs; } }
        if (own === "pic" && isObj(A0.wn)) q.wn = A0.wn;
        var fo = fileF(A0, {}, own === "shape");
        if (own === "shape" && t) { wordsOn(fo, t, A0, q); if (d.whole && q.t) q.wb = 1; }                 // its words, in their one look (round step R6d)
        if (Object.keys(fo).length) q.f = fo;
        list.push(q); return;
      }
      if (!t) { q.k = "art"; var fa0 = paint(e, {}); if (Object.keys(fa0).length) q.f = fa0; list.push(q); return; }
      // its words: paragraphs of runs, each run's own look (a line break inside a paragraph begins another)
      var ps = [], all = [], starts = [], P0 = Array.isArray(t.paras) ? t.paras : [];
      P0.forEach(function (p) {
        starts.push(ps.length); var cur = { runs: [], of: p, i: 0 }; ps.push(cur);
        (Array.isArray(p.runs) ? p.runs : []).forEach(function (r) {
          String(r.t || "").split("\n").forEach(function (bit, i) { if (i) { cur = { runs: [], of: p, i: cur.i + 1 }; ps.push(cur); } if (bit) { cur.runs.push([bit, r]); all.push(r); } });
        });
        cur.z = 1;
      });
      if (!ps.length) ps.push({ runs: [] });
      if (ps.length !== starts.length) pmap[e.sp] = starts;
      var p0 = P0[0] || {}, look0 = all[0] || p0.look || {}, f = {};
      function common(k) { if (!all.length) return look0[k]; var v = all[0][k]; return all.every(function (r) { return r[k] === v; }) ? v : undefined; }
      // of a whole presentation (step OP1) the text's own face and colour are those of most of its letters, and a run says only where it differs
      function mostly(k) { var n = {}, best; all.forEach(function (r) { var v = r[k]; if (!v) return; n[v] = (n[v] || 0) + String(r.t || "").length; if (best === undefined || n[v] > n[best]) best = v; }); return best; }
      var pt = typeof look0.pt === "number" ? look0.pt : undefined, fam = d.whole && all.length ? mostly("f") : common("f"), col = d.whole && all.length ? mostly("c") : common("c"), sp0 = common("sp"), cap = common("cap"), al = common("o");
      if (pt) f.pt = pt; if (fam) f.font = fam; if (typeof col === "string" && HEX.test(col)) f.c = col.toUpperCase();
      if (common("b") === 1) f.b = 1; if (common("i") === 1) f.i = 1;
      if (typeof sp0 === "number" && sp0) f.ls = sp0; if (cap === 1) f["case"] = "upper"; if (typeof al === "number" && al < 1) f.op = Math.round(al * 100);
      if (d.whole) wordsWear(f, common, P0, ps);
      var sh = d.whole ? null : look0.sh; if (Array.isArray(sh) && sh.length === 5 && HEX.test(sh[3] || "")) f.fx = [{ t: "drop", x: sh[0], y: sh[1], b: sh[2], c: sh[3].toUpperCase(), a: Math.round(sh[4] * 100) }];
      var head = e.role === "title" && which === "cover" && !titled;
      if (p0.al && p0.al !== "left") f.al = p0.al;
      var an = { ctr: "m", b: "b" }[t.anchor] || "t"; if (an !== "t" || head) f.an = an;
      if (typeof p0.ls === "number" || head) f.lh = r2(1.2 * (typeof p0.ls === "number" ? p0.ls : 1));
      f.fit = t.fit === "shrink" || t.fit === "grow" ? t.fit : "none";
      // its four insets (a paragraph's own left margin where all share one) and whether its words wrap, kept on the thing (round step R6c)
      var mls = P0.map(function (p1) { return +p1.ml || 0; }), ml0 = mls.length && mls.every(function (v) { return v === mls[0]; }) ? mls[0] : 0, in0 = Array.isArray(t.ins) && t.ins.length === 4 ? t.ins : [7.2, 3.6, 7.2, 3.6];
      f.ins = [(+in0[0] || 0) + ml0, +in0[1] || 0, +in0[2] || 0, +in0[3] || 0].map(function (v) { return r2(Math.max(0, Math.min(1, v / 72))); });
      if (t.wrap === false) f.wrap = "none"; if (t.dir) f.dir = t.dir; if (t.cols) { f.cols = t.cols; if (t.cgap) f.cgap = t.cgap; }
      if (head) { titled = true; q.id = "title"; q.k = "title"; q.role = "title"; q.t = ps.map(function (p) { return p.runs.map(function (r) { return r[0]; }).join(""); }).join(" ").replace(/\s+/g, " ").trim(); delete f.fit; }
      else {
        q.k = "text"; if (e.role === "by" && which === "cover") q.role = "by";
        q.paras = q.role ? [] : ps.map(function (p) {                    // the presenter's line is the download's: no words of its own
          var x = { t: p.runs.map(function (r) { return r[0]; }).join("") }, rs = p.runs.map(function (pr) {
            var r = pr[1], o = { t: pr[0] };
            if (typeof r.pt === "number" && r.pt !== f.pt) o.sz = r.pt; if (r.f && r.f !== f.font) o.f = r.f; if (r.c && HEX.test(r.c) && r.c.toUpperCase() !== f.c) o.c = r.c.toUpperCase();
            if (r.b && !f.b) o.b = 1; if (r.i && !f.i) o.i = 1;
            if (d.whole) { ["u", "s", "sup", "sub"].forEach(function (n1) { if (r[n1] && !(f[n1] === 1)) o[n1] = 1; }); if (r.hl) o.hl = r.hl; if (r.web) o.web = r.web; }
            return o;
          });
          if (rs.some(function (r) { return Object.keys(r).length > 1; })) x.runs = rs;
          return d.whole ? paraKept(x, p, f) : x;
        });
      }
      if (!head) {
        if (WARPS.indexOf(A0.warp) >= 0) f.warp = A0.warp;      // its words on a curve (round step R6d), also over a drawing that stays the file's
        if (under) { if (t.dir) f.dir = t.dir; }
        else if (own === "text") { var A1 = A0; if (typeof A0.ga === "number" && (A0.fh || A0.fv)) { var ga1 = A0.ga; if (A0.fv) ga1 = -ga1; if (A0.fh) ga1 = 180 - ga1; A1 = Object.assign({}, A0, { ga: ((ga1 % 360) + 360) % 360 }); } fileF(A1, f); }      // a text is not flipped with its shape: its gradient runs as the file shows it
        else paint(e, f);
      }      // a rectangle with words: its box is the text's own (round step R6b)
      q.f = f; list.push(q);
    });
    var F = isObj(size) && isObj(d) ? fitIn((+d.w || 0) / 72, (+d.h || 0) / 72, size.w, size.h) : { k: 1, x: 0, y: 0 };
    list.forEach(function (q) { scaleObj(q, F); });
    // a line the file joins to things (round step R6c): each end joined to the dot of that thing nearest to it, where that dot stands
    // where the file has the end (within a twentieth of an inch: the page then draws it as the file does); else the end stays free
    if (tied.length && typeof join === "function") {
      var bySp = {}; list.forEach(function (q) { if (q.sp && !bySp[q.sp]) bySp[q.sp] = q; });
      tied.forEach(function (tq) {
        var q = tq[0], E = join({ op: "ends", line: q });
        [tq[1], tq[2]].forEach(function (sp, i) {
          var to = typeof sp === "string" ? bySp[sp] : null; if (!to || to === q || !joins(to) || !E[i]) return;
          var best = null; join({ op: "dots", box: to }).forEach(function (dt) { var dd = Math.hypot(dt.x - E[i].x, dt.y - E[i].y); if (!best || dd < best[1]) best = [dt.d, dd]; });
          if (best && best[1] <= 0.05) q["j" + (i + 1)] = { id: to.id, d: best[0] };
        });
        // laid by the rule that keeps a joined line on its things (as the editing screen lays it: the same objects every time)
        var bx = [], l = { x: q.x, y: q.y, w: q.w, h: q.h, fh: q.fh, fv: q.fv, rot: q.rot || 0, bends: BENDS.indexOf(q.p) >= 0, way: q.way };
        [["j1", "from"], ["j2", "to"]].forEach(function (e) { var j = q[e[0]], t = j ? bySp[(list.filter(function (x) { return x.id === j.id; })[0] || {}).sp] : null; if (!t) return; bx.push({ x: t.x, y: t.y, w: t.w, h: t.h, rot: t.rot || 0 }); l[e[1]] = { i: bx.length - 1, d: j.d }; });
        var r = l.from || l.to ? join({ op: "follow", lines: [l], boxes: bx, step: 0.01 })[0] : null;
        if (r) { q.x = r2(r.x); q.y = r2(r.y); q.w = r2(r.w); q.h = r2(r.h); if (r.fh) q.fh = 1; else delete q.fh; if (r.fv) q.fv = 1; else delete q.fv; delete q.rot; if (BENDS.indexOf(q.p) >= 0 && r.way) q.way = r.way; else delete q.way; if (BENDS.indexOf(q.p) >= 0 && r.bend) q.bend = r.bend; else delete q.bend; delete q.hb; }
      });
    }
    return { objs: d.whole ? list : objs(list, which), pmap: pmap, more: Math.max(0, list.length - LIMITS.fobjs), fit: F, groups: groups };
  }
  // ---- a slide of a file as a slide of one's own, exactly as designed (round step R7; the owner's observation 41: "Inside the template,
  // I should be able to upload these slides, where the user can use these beautiful slides and create a presentation"; chosen "exactly as
  // designed"). One rule on a reading of a slide (templates/brand.js, `special` with its groups opened: version 3), plain values in and out;
  // it names no slide, file, company or kind of shape, and draws nothing:
  //   design(d, size) -> { objs, bg, pic, title, folded, left }: the slide's things as `fromFile` makes them (a shape, a line, a picture, a
  //   text of the page's own kinds) fitted to `size` (inches; scaled to fit, centred: fitIn), with what a slide of one's own keeps no file
  //   for settled by four general rules:
  //   (1) a picture of the file's own names its part (`make: { part }`): the page turns it into a picture kept inside the slide (`src`);
  //   (2) a text's insets are one padding, the smallest of its four (`f.pad`), its box moved and sized so its words stand where the file
  //       has them; a text the file draws in another form than a rectangle keeps that form as a drawing under it, its box left bare;
  //   (3) what the page has no twin for (a free form, a pattern, a picture cut to a form, a table, a chart: `art`) is a drawing of the
  //       file's own (`make: { svg, w, h }`: the drawing of its box, in points, the file's pictures named by `data-part`), which the page
  //       turns into a picture kept inside the slide; its turn stays the thing's own (`rot`);
  //   (4) what the slide's layout and master draw, and its ground's picture, is one drawing of the whole slide, the slide's own ground
  //       picture (`pic.make`, stretched; bands in the slide's ground colour, `bg`). Beyond the 80 things a slide holds, the lowest that
  //       are no text are folded into that drawing (`folded`); texts beyond it are left out and counted (`left`).
  //   `title`: what the slide's own title says (`d.title`, the reader's), "" where it has none: what the template's storyline calls the slide,
  //   never a word of its panel (step FX27; it was its largest text before). Its texts are made smaller where a face that stands in runs wider (`fit: "shrink"`), never cut at their box. Animations are not kept: a slide
  //   of one's own has steps and clicks of its own (said where the template is shown).
  var SVGNS = 'xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"';
  function design(d, size) {
    d = isObj(d) && isObj(d.screen) ? d.screen : d;
    var items = isObj(d) && Array.isArray(d.items) ? d.items : [], W = +d.w || 720, H = +d.h || 405, whole = isObj(d) && d.whole === 1, lost = {}, most = LIMITS.objs;
    size = isObj(size) && size.w > 0 && size.h > 0 ? size : { w: 10, h: 5.625 };
    var F = fitIn(W / 72, H / 72, size.w, size.h), defs = whole ? d.defs || "" : "", under = [], n0 = 0, mine = [], U = whole && isObj(d.under) ? d.under : null;
    if (U) (Array.isArray(U.texts) ? U.texts : []).forEach(function (t) { mine.push({ sp: String(900000000 + (n0++)), text: t }); });      // the words its layout and master show: texts of the slide, under its own
    // a text the slide's layout or master shows (no shape of the slide's own) is a text of the slide too: it is given an id beside the file's
    items.forEach(function (it) {
      if (!isObj(it)) return;
      if (it.sp && SP.test(String(it.sp))) { mine.push(it); return; }
      if (typeof it.svg === "string" && /^<defs>/.test(it.svg)) { defs += it.svg.replace(/^<defs>|<\/defs>$/g, ""); return; }
      if (isObj(it.text)) { var t = copy(it); t.sp = String(900000000 + (n0++)); mine.push(t); if (it.svg) under.push(it.svg); return; }
      if (it.svg) under.push(it.svg);
    });
    var by = {}; mine.forEach(function (it) { (by[it.sp] = by[it.sp] || []).push(it); });
    var ff = fromFile({ w: W, h: H, items: mine, whole: whole ? 1 : 0 }, "closing", size), out = [], title = typeof d.title === "string" ? d.title.slice(0, whole ? 200 : 80) : "";
    var deep = whole && lum(d.ground && HEX.test(d.ground.color || "") ? d.ground.color : "#FFFFFF") < 0.2;      // a dark ground: the file's words keep the colours the file gave them (`ck`)
    function keep(q, sp) { if (whole) saidOf(q, asOf(sp) || {}); if (deep && (q.k === "text" || (q.k === "shape" && q.t))) (q.f = q.f || {}).ck = 1; out.push(q); }
    function drawOf(sp, keepTurn) {                                    // a thing's own drawing, in points, its turn taken out where the thing keeps it
      var list = by[sp] || [], b = null, art = "";
      list.forEach(function (it) { if (!b && Array.isArray(it.box) && it.box.length === 4) b = it.box; if (it.svg) art += keepTurn ? it.svg : String(it.svg).replace(/^(<g transform="translate\([^)]*\)) rotate\([^)]*\)/, "$1"); if (!b && isObj(it.text)) b = [it.text.x, it.text.y, it.text.x + it.text.w, it.text.y + it.text.h]; });
      if (!art || !b) return null;
      var bw = b[2] - b[0], bh = b[3] - b[1], px0 = bw < 1 ? 3 : 0, py0 = bh < 1 ? 3 : 0;
      return { svg: "<svg " + SVGNS + ' viewBox="' + [b[0] - px0, b[1] - py0, Math.max(0.01, bw + 2 * px0), Math.max(0.01, bh + 2 * py0)].map(function (v) { return Math.round(v * 100) / 100; }).join(" ") + '" preserveAspectRatio="none">' + (defs ? "<defs>" + defs + "</defs>" : "") + art + "</svg>", room: [px0, py0] };
    }
    function asOf(sp) { var a = null; (by[sp] || []).forEach(function (it) { if (!a && isObj(it.as)) a = it.as; }); return a; }
    function textOf(sp) { var t = null; (by[sp] || []).forEach(function (it) { if (!t && isObj(it.text)) t = it.text; }); return t; }
    ff.objs.forEach(function (q) {
      var sp = q.sp; q = copy(q); delete q.sp;
      if (q.k === "pic") {                                             // (1) a picture of the file's own: its part
        var a = asOf(sp); if (!a || typeof a.part !== "string") return;
        q.make = { part: a.part }; keep(q, sp); return;
      }
      if (whole && q.k === "art" && (asOf(sp) || {}).k === "chart") {      // (6) a chart of the file: its place, and its figures for whoever makes it a live chart (PORTAL.deckOpen; step OP1); one with none stays out, and is named
        var pl = (G.PORTAL.deckCharts || { plan: function () { return null; } }).plan(asOf(sp).fig); if (!pl) return;
        var ch0 = { id: q.id, k: "chart", x: q.x, y: q.y, w: Math.max(1, q.w), h: Math.max(0.6, q.h), make: { fig: pl } }; if (q.g) ch0.g = q.g; if (q.hide) ch0.hide = 1; keep(ch0, sp); return;
      }
      var tv = q.k === "art" ? (asOf(sp) || {}).tv : null;
      if (isObj(tv) && Array.isArray(tv.rows) && tv.rows.length && tv.rows.length <= LIMITS.rows && tv.rows[0].length <= LIMITS.cols && !tv.odd && (!q.rot || whole) && tv.rows.every(function (r) { return Array.isArray(r) && r.every(function (x) { return !isObj(x) || String(x.t || "").length <= LIMITS.cell; }); })) {      // (5) a table of the file: the page's own table (round step R6c)
        var kt = F.k, sc = function (v) { return r2((+v || 0) * kt); }, T0 = { id: q.id, k: "table", x: q.x, y: q.y, w: q.w, h: q.h, head: 0, band: 0, total: 0, fcol: 0, lcol: 0, bcol: 0 };
        T0.rows = tv.rows.map(function (r) { return r.map(function (c) { var c2 = copy(c); if (isObj(c2.f) && typeof c2.f.pt === "number") c2.f.pt = Math.max(1, sc(c2.f.pt)); if (Array.isArray(c2.runs)) c2.runs.forEach(function (x) { if (typeof x.sz === "number") x.sz = Math.max(1, sc(x.sz)); }); if (isObj(c2.bd)) SIDES.forEach(function (sd) { if (isObj(c2.bd[sd]) && typeof c2.bd[sd].w === "number") c2.bd[sd].w = Math.max(0.25, sc(c2.bd[sd].w)); }); return c2; }); });
        if (Array.isArray(tv.cw)) T0.cw = tv.cw.map(sc); if (Array.isArray(tv.rh)) T0.rh = tv.rh.map(sc); if (Array.isArray(tv.cpad)) T0.cpad = tv.cpad.map(sc);
        if (q.g) T0.g = q.g; if (q.hide) T0.hide = 1; if (q.rot) T0.rot = q.rot; if (whole && (asOf(sp) || {}).head && T0.rows.length > 1) T0.head = 1; if (whole && T0.rh) T0.h = r2(T0.rh.reduce(function (a, v) { return a + v; }, 0)); keep(T0, sp); return;      // as high as its rows, whatever its frame says
      }
      if (q.k === "art") {                                             // (3) a drawing of the file's own, as a picture
        var dr = drawOf(sp); if (!dr) return;
        var k = F.k, x0 = dr.room[0] / 72 * k, y0 = dr.room[1] / 72 * k;
        var p = { id: q.id, k: "pic", x: r2(q.x - x0), y: r2(q.y - y0), w: r2(Math.max(0.05, q.w + 2 * x0)), h: r2(Math.max(0.05, q.h + 2 * y0)), fit: "stretch", alt: "A drawing", make: { svg: dr.svg } };
        if (q.rot) p.rot = q.rot; if (q.g) p.g = q.g; if (q.hide) p.hide = 1;
        p.make.w = p.w; p.make.h = p.h; if (whole) { lost[tv ? "table" : "form"] = (lost[tv ? "table" : "form"] || 0) + 1; delete p.alt; } keep(p, sp); return;
      }
      if (q.k === "text") {
        var t = textOf(sp), A = asOf(sp), f = q.f = isObj(q.f) ? q.f : {};
        var formed = whole && ff.objs.some(function (x) { return x.k === "shape" && x.id === q.id.replace(/f$/, "b"); });      // its form stands under it as a shape already (step OP1)
        if (!formed && (fileKind(A, true) !== "text" || (A && A.gs && !(f.gs && f.fill)))) {      // (2) words in a form the page has no twin for: the form as a drawing under them, their box bare
          var bk = drawOf(sp);
          if (bk) { var k2 = F.k, xb = bk.room[0] / 72 * k2, yb = bk.room[1] / 72 * k2, bp = { id: q.id.replace(/f$/, "b"), k: "pic", x: r2(q.x - xb), y: r2(q.y - yb), w: r2(Math.max(0.05, q.w + 2 * xb)), h: r2(Math.max(0.05, q.h + 2 * yb)), fit: "stretch", alt: "A drawing", make: { svg: bk.svg } }; if (q.rot) bp.rot = q.rot; if (q.g) bp.g = q.g; bp.make.w = bp.w; bp.make.h = bp.h; out.push(bp); }
          ["fill", "fill2", "fa", "grad", "gs", "ga", "ln", "lw", "ld"].forEach(function (n1) { delete f[n1]; });
        }
        if (t) {                                                       // (2) its insets: one padding, its box moved so its words stand where the file has them
          var ml = (t.paras || []).map(function (p0) { return +p0.ml || 0; }), m0 = ml.length && ml.every(function (v) { return v === ml[0]; }) ? ml[0] : 0, ins = Array.isArray(t.ins) ? t.ins : [7.2, 3.6, 7.2, 3.6];
          var I = [(+ins[0] || 0) + m0, +ins[1] || 0, +ins[2] || 0, +ins[3] || 0].map(function (v) { return v / 72 * F.k; }), pad = Math.min(I[0], I[1], I[2], I[3]);
          // its own four insets and its wrap, kept on it since round step R13 (decisions 776 and 788: R7 kept one padding and moved the box)
          if (I.every(function (v) { return v <= 1; })) { delete f.pad; f.ins = I.map(function (v) { return r2(Math.max(0, v)); }); if (t.wrap === false) f.wrap = "none"; else delete f.wrap; }
          else { pad = Math.max(0, Math.min(1, Math.round(pad * 100) / 100)); delete f.ins; delete f.wrap; q.x = r2(q.x + I[0] - pad); q.y = r2(q.y + I[1] - pad); q.w = r2(Math.max(0.1, q.w - I[0] - I[2] + 2 * pad)); q.h = r2(Math.max(0.1, q.h - I[1] - I[3] + 2 * pad)); f.pad = pad; }
          if (!whole) f.fit = "shrink";                                // its words stand inside their box: where a face stands in for the file's and runs wider, they are made smaller, never cut
        }
        keep(q, sp); return;
      }
      var af = whole && q.k === "shape" ? asOf(sp) || {} : {};
      if (af.fk === "pic") { q.f = isObj(q.f) ? q.f : {}; q.f.fk = "pic"; q.make = { part: af.part, fill: 1, crop: af.crop, w: q.w, h: q.h }; if (af.tile) q.make.tile = 1; }      // its words stand on a picture: the picture is the form's fill
      keep(q, sp);
    });
    if (whole && out.length > most) most = LIMITS.pobjs;               // a very full slide holds what a delivered page holds (its mark `pg`)
    // (4) beyond what a slide holds: the lowest things that are no text are folded into the slide's own ground drawing
    var folded = 0, left = 0, fold = [];
    while (out.length > most) {
      var at = -1; for (var i = 0; i < out.length; i++) if (out[i].k !== "text") { at = i; break; }
      if (at < 0) { left = out.length - most; out = out.slice(0, most); break; }
      var gone = out.splice(at, 1)[0], sp1 = /^o([0-9a-z]{6})[fb]$/.exec(gone.id || ""), sp2 = sp1 ? String(parseInt(sp1[1], 36)) : "";
      (by[sp2] || []).forEach(function (it) { if (it.svg) fold.push(it.svg); });
      folded++;
    }
    var bg = d.ground && typeof d.ground.color === "string" && HEX.test(d.ground.color) ? d.ground.color.toUpperCase() : "#FFFFFF", pic = null;
    var gp = d.ground && typeof d.ground.part === "string" ? d.ground.part : "";
    if (whole) {                                                       // the slide's own ground: a gradient stays one where nothing else is drawn there; else one drawing, the same words for every slide that has it
      if (U && U.svg) under.push(U.svg); if (U && U.defs) defs = U.defs + defs; if (folded) lost.ground = folded; var gr0 = d.ground || {}, pt0 = Array.isArray(gr0.paint) ? gr0.paint : null;
      if (gr0.grad && !under.length && !fold.length) return { objs: out, bg: bg, pic: { g: gr0.grad }, title: title, folded: 0, left: left, lost: lost, size: { w: size.w, h: size.h }, pg: out.length > LIMITS.objs ? 1 : 0 };
      if (pt0) { if (gr0.defs) defs = gr0.defs + defs; under.unshift('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="' + pt0[0] + '"/>'); }
    }
    if (gp || under.length || fold.length) {                           // the whole slide in its own points, the bands of another shape included
      var vx = -F.x * 72 / F.k, vy = -F.y * 72 / F.k, vw = size.w * 72 / F.k, vh = size.h * 72 / F.k;
      var g = gp ? '<image data-part="' + gp.replace(/"/g, "") + '" x="0" y="0" width="' + W + '" height="' + H + '" preserveAspectRatio="none"/>' : "";
      pic = { fit: "stretch", make: { svg: "<svg " + SVGNS + ' viewBox="' + [vx, vy, vw, vh].map(function (v) { return Math.round(v * 100) / 100; }).join(" ") + '" preserveAspectRatio="none">' + (defs ? "<defs>" + defs + "</defs>" : "") + '<rect x="' + r2(vx) + '" y="' + r2(vy) + '" width="' + r2(vw) + '" height="' + r2(vh) + '" fill="' + bg + '"/>' + g + under.join("") + fold.join("") + "</svg>", w: size.w, h: size.h } };
    }
    var res = { objs: out, bg: bg, pic: pic, title: title, folded: folded, left: left, size: { w: size.w, h: size.h } }; if (whole) { res.lost = lost; if (out.length > LIMITS.objs) res.pg = 1; } return res;
  }
  // the animations of an uploaded slide made editable, by what stands on it now (step S8): an effect whose shape was removed, or whose
  // paragraphs are no longer there, is left out and counted (`gone`); a paragraph's place follows `pmap` (fromFile); a step left empty
  // goes; a step that waited for a click still waits for one. -> { steps, odd, skip?, gone? } (null when the slide has none)
  // An effect that names a group of the file (round step R6: its members are things of their own, `groups` of fromFile) plays while
  // any of its members stands: whoever plays it moves the members that stand (present.js, `anPlay`)
  function animFor(A, list, pmap, groups) {
    if (!isObj(A) || !Array.isArray(A.steps)) return null;
    var have = {}, gone = 0, steps = [], names = {};
    (Array.isArray(list) ? list : []).forEach(function (q) { if (isObj(q) && q.sp && !q.hide && !have[q.sp]) have[q.sp] = q; });      // a shape switched off is gone too
    if (isObj(groups)) Object.keys(groups).forEach(function (g) { if (!have[g] && (groups[g] || []).some(function (sp) { return have[sp]; })) have[g] = { k: "art", sp: g }; });
    A.steps.forEach(function (st) {
      var fx = [];
      (isObj(st) && Array.isArray(st.fx) ? st.fx : []).forEach(function (f0) {
        var q = isObj(f0) ? have[f0.sp] : null; if (!q) { gone++; return; }
        var f = copy(f0);
        if (Array.isArray(f.p)) {
          var n = q.k === "text" ? Math.max(1, (q.paras || []).length) : 1, map = pmap && Array.isArray(pmap[f.sp]) ? pmap[f.sp] : null;
          var a = map ? map[f.p[0]] : f.p[0], b = map ? (f.p[1] + 1 < map.length ? map[f.p[1] + 1] - 1 : n - 1) : f.p[1];
          if (typeof a !== "number" || a >= n) { gone++; return; }
          f.p = [a, Math.max(a, Math.min(n - 1, b))];
        }
        fx.push(f); if (f.as) names[f.name] = f.as;
      });
      if (fx.length) steps.push({ on: st.on, fx: fx });
    });
    var out = { steps: steps, odd: Object.keys(names).sort().map(function (k) { return [k, names[k]]; }) };
    if (A.skip) out.skip = A.skip; if (gone) out.gone = gone;
    return out;
  }

