// The layouts of a slide (PORTAL.layouts; step SL1, observation 494: "Keep slide layouts"; the mock docs/briefs/mocks/slide-layouts.dc.html).
// ONE TABLE says what a layout is: a list of places, each a kind and its shares of the theme's Main area (x, y, w, h from 0 to 1). The
// theme decides the rest: where Main lies, how large the title, the subtitle and the text are written, their fonts and their colours. The
// place itself is the canvas's own (`ph`, PORTAL.canvas.unfilled): an ordinary thing of the slide that says what goes in it on the editing
// screen and is not there when the slide is read, presented, drawn small or written to a file.
//
//   LIST                     [{ id, name, line, head: "" | "side" | "mid", places: [[kind, x, y, w, h]] }]
//                            kinds: "text", "chart", "fig" (a chart in the form of a figure), "pic". `head`: where the title stands: where the
//                            theme has it, beside a picture at the slide's edge, or in the middle of the slide
//   of(id)                   a layout by its id, null for a word that is none
//   places(id, theme)        -> { title: box | null, sub: box | null, list: [{ kind, x, y, w, h }] }   in inches, in the theme's Main
//   make(id, theme)          -> { objs, own? }   a new slide's canvas: its places, all empty
//   change(list, id, theme, words)  -> { objs, gone, kept, aside, over, straight, band }   the things of a slide (its theme's parts among them, `of: "theme"`, as the
//                            editing screen holds them) in that layout; lists of things that had no place: `kept` stand where they stood, `aside`
//                            stand at the foot since they would have covered something, `over` cover something still, for want of room; `small`: whose words do not all fit at a size
//                            that can be read; `straight`: turned
//                            before, now upright in their places; `band`: how high the row at the foot is. `words`: { title, subtitle, name } the slide's own, for a head taken off it, and its name, by which a file's title is known. Blank only takes the empty places away. The rule of which thing takes which place is written at `change`
//   said(things)             -> "the chart Sales by shop, 2 shapes" in the reader's language: one by its name where it has one, else how many; "" for none
//   told(change)             -> the sentences on what had no place, "" when everything has one
//   offered()                -> the layouts a person can take now: PORTAL.core says whether what their places hold is on for slides
//   open(o)                  the card: see there
//
// The rules are pure but for `open` and the small drawings: values in, values out (tools/check-layouts.mjs reads them in Node). The app's
// alone: not in a downloaded file, which holds slides and never a layout.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var THIRD = 0.3067, GAP = 0.04, HALF = 0.48;
  var AIR = 0.15, LEAST = 0.4;                  // the row at the foot, in inches: between two things, the least it is high
  var READ = 6.5, EM = 0.57;                    // the smallest words a thing is made to hold, in points; how wide a letter is, of its size (a bold one's, so nothing is thought narrower than it is)
  var LIST = [
    { id: "text", name: "Title and text", line: "One text under the title", places: [["text", 0, 0, 1, 1]] },
    { id: "two", name: "Two columns", line: "Two texts beside each other", places: [["text", 0, 0, HALF, 1], ["text", 1 - HALF, 0, HALF, 1]] },
    { id: "chart", name: "Title and chart", line: "One chart as wide as the slide", places: [["chart", 0, 0, 1, 1]] },
    { id: "chtext", name: "Chart and text", line: "A chart, and beside it what it says", places: [["chart", 0, 0, 0.6, 1], ["text", 0.64, 0, 0.36, 1]] },
    { id: "figs", name: "Three figures", line: "Three figures in a row, a text under them", places: [["fig", 0, 0, THIRD, 0.62], ["fig", THIRD + GAP, 0, THIRD, 0.62], ["fig", 1 - THIRD, 0, THIRD, 0.62], ["text", 0, 0.7, 1, 0.3]] },
    { id: "pic", name: "Picture and text", line: "A picture at the slide’s edge, the words beside it", head: "side", places: [["pic", 0, 0, 1, 1], ["text", 0, 0, 1, 1]] },
    { id: "sect", name: "Section title", line: "A title in the middle, to start a part", head: "mid", places: [["text", 0, 0, 1, 1]] },
    { id: "blank", name: "Blank", line: "The title alone, everything else yours", places: [] }
  ];
  function C() { return P.canvas; }
  function T(s) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(s) : s; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function of(id) { return LIST.filter(function (l) { return l.id === id; })[0] || null; }
  function box(x, y, w, h) { return { x: r2(x), y: r2(y), w: r2(w), h: r2(h) }; }
  function meets(a, b) { return a.x < b.x + b.w - 0.01 && a.x + a.w > b.x + 0.01 && a.y < b.y + b.h - 0.01 && a.y + a.h > b.y + 0.01; }

  // ---- the theme's Main: its place for content, its title and subtitle, and what it draws beside them (its logo, its page number, its shapes)
  function partsOf(theme) { return (C().canvas(theme, "main") || {}).objs || []; }
  function part(theme, k) { return partsOf(theme).filter(function (q) { return q.k === k; })[0] || null; }
  function sizeOf(theme) { return C().size(C().look(theme)); }
  function drawnBy(theme) {
    var S = sizeOf(theme);
    return partsOf(theme).filter(function (q) { return !q.hide && ["title", "subtitle", "main", "box"].indexOf(q.k) < 0 && !(q.w > S.w * 0.9 && q.h > S.h * 0.9); });      // what lies under the whole slide is its ground
  }
  // whether the theme's title stands on a shape of the theme (a band behind it), whose colour its words are made for
  function banded(theme) { var t = part(theme, "title"); return !!t && drawnBy(theme).some(function (q) { return q.k !== "logo" && q.k !== "num" && q.k !== "text" && meets(q, t); }); }
  // a box kept clear of what the theme draws: it ends over what stands in the slide's lower half and starts under what stands in its upper half
  function clear(b, theme) {
    var S = sizeOf(theme), y0 = b.y, y1 = b.y + b.h, pad = 0.1;
    drawnBy(theme).forEach(function (q) { if (!meets(q, b)) return; if (q.y + q.h / 2 < S.h / 2) y0 = Math.max(y0, q.y + q.h + pad); else y1 = Math.min(y1, q.y - pad); });
    return box(b.x, y0, b.w, y1 - y0);
  }

  // ---- where a layout's places lie in a theme, in inches. `sub`: whether the slide has a subtitle with words, which then stands under its
  // title; `strip`: the slide's strip of steps, which the places keep clear of; `band`: how high a row is left free at the foot for
  // what has no place (`out.band` is that row, `out.most` the highest it may be, more with `block`: a card stands there)
  function offStrip(b, st) {
    if (!st || !meets(b, st)) return b; var up = st.y + st.h / 2 < b.y + b.h / 2, y0 = up ? st.y + st.h + AIR : b.y, y1 = up ? b.y + b.h : st.y - AIR; return y1 - y0 < b.h * 0.45 ? b : box(b.x, y0, b.w, y1 - y0);
  }
  function places(id, theme, o) {
    var L = of(id), K = C(), S = sizeOf(theme), A = K.mainOf(theme), out = { title: null, sub: null, list: [], band: null, most: 0 }; o = o || {};
    if (!L) return out; if (L.head !== "side") A = offStrip(A, o.strip);
    var right = A.x + A.w, foot = A.y + A.h, band = o.band || 0, keep = band ? band + AIR : 0, sh = o.sub ? (part(theme, "subtitle") || {}).h || 0.25 : 0;
    if (L.head === "side") { if (o.block) { var A1 = offStrip(A, o.strip); foot = A1.y + A1.h; }      // the picture at the slide's edge, the title and its text in the other half
      var pic = clear(box(0, 0, S.w * 0.44, S.h), theme); if (pic.h < S.h * 0.5) pic = box(A.x, A.y, S.w * 0.44 - A.x, A.h); pic = offStrip(pic, o.strip); if (o.block && band) pic = box(pic.x, pic.y, pic.w, Math.min(pic.y + pic.h, foot - keep) - pic.y);
      var col = clear(box(S.w / 2, S.h * 0.12, right - S.w / 2, foot - S.h * 0.12), theme), th = r2(S.h * 0.22); col = offStrip(col, o.strip);
      out.title = box(col.x, col.y, col.w, th); out.sub = box(col.x, col.y + th + 0.06, col.w, sh || 0.25);
      var ty = col.y + th + (sh ? sh + 0.12 : 0) + S.h * 0.05; out.most = o.block ? Math.max(LEAST, Math.min(A.h * 0.4, foot - AIR - 0.5 - ty)) : col.h * 0.35; out.band = o.block ? box(A.x, foot - band, A.w, band) : box(col.x, col.y + col.h - band, col.w, band);      // cards take the whole foot, the picture ends over them
      out.list = [Object.assign({ kind: "pic" }, pic), Object.assign({ kind: "text" }, box(col.x, ty, col.w, (o.block ? Math.min(col.y + col.h, foot - keep) : col.y + col.h - keep) - ty))]; return out;
    }
    if (L.head === "mid") {                                           // the title ends at the middle of the slide, its text starts under it
      var x = A.x + A.w * 0.045, w = A.w * 0.91, up = Math.max(0, S.h * 0.74 - (foot - keep)), mid = S.h * 0.56 - up - (sh ? sh + 0.06 : 0); out.most = A.h * 0.5; out.band = box(A.x, foot - band, A.w, band);      // a row at the foot moves them up
      out.title = Object.assign(box(x, mid - S.h * 0.22, w, S.h * 0.22), { an: "b" }); out.sub = box(x, mid + 0.06, w, sh || 0.25);
      out.list = [Object.assign({ kind: "text" }, box(x, S.h * 0.58 - up, w, S.h * 0.16))]; return out;
    }
    out.most = A.h * (o.block ? 0.52 : 0.4); out.band = box(A.x, foot - band, A.w, band); A = box(A.x, A.y, A.w, A.h - keep);
    out.list = L.places.map(function (p) { return Object.assign({ kind: p[0] }, box(A.x + p[1] * A.w, A.y + p[2] * A.h, p[3] * A.w, p[4] * A.h)); });
    return out;
  }
  // an empty place as the canvas keeps it: a text with no words, a picture with no file, a chart with no figures (`fig`: made for a figure)
  function placeOf(p) {
    var q = { id: C().id(), k: p.kind === "fig" ? "chart" : p.kind, x: p.x, y: p.y, w: p.w, h: p.h, ph: 1 };
    if (p.kind === "fig") q.fig = 1; if (p.kind === "text") { q.paras = []; q.f = { fit: "shrink", pad: 0 }; } if (p.kind === "pic") q.fit = "fill";
    return q;
  }
  // a title or a subtitle at the place its layout gives it: its words and its look stay; its colour is the theme's own on the ground where
  // it has left the band it was written for
  function headAt(q, b, base, off) {
    q.x = b.x; q.y = b.y; q.w = b.w; q.h = b.h; delete q.rot; var f = Object.assign({}, q.f || {}), bf = (base && base.f) || {}, an = b.an || (b === base ? bf.an : undefined);
    if (an) f.an = an; else delete f.an;
    if (off) { if (f.c === bf.c) delete f.c; } else if (f.c == null && bf.c != null) f.c = bf.c;
    if (Object.keys(f).length) q.f = f; else delete q.f; return q;
  }

  // ---- a new slide in a layout: its places, and the title moved where the layout moves it (kept as the slide's own part of its theme)
  function make(id, theme) {
    var at = places(id, theme), out = { objs: at.list.map(placeOf) }, t = part(theme, "title"), s = part(theme, "subtitle"), own = {};
    if (at.title && t && !t.hide) own[t.id] = headAt(copy(t), at.title, t, banded(theme));
    if (at.title && s && !s.hide) own[s.id] = { hide: 1 };
    if (Object.keys(own).length) out.own = own; return out;
  }

  // ---- a slide that stands, in another layout. THE RULE OF WHICH THING TAKES WHICH PLACE (decision 5993), the same slide always giving
  // the same result:
  //   1. the title takes the title's place, a title that came as a text of a file too (`titled`); a subtitle with words stands under it (where the theme has it, unless the layout moves it);
  //   2. the empty places of the layout before go;
  //   3. figures take the figures' places, charts the chart's; what is left over of the two takes what is left of the other's; a table takes a
  //      chart's place still free;
  //   4. pictures take the pictures' places, texts the texts'; a text's place still free takes a table, a chart, a figure or a picture left over,
  //      where it is large enough for one;
  //   5. where a kind has more things than places the largest are taken; those taken stand in the order they were read in;
  //   6. shapes, lines, icons, controllers, living blocks, live objects, the strip of steps and grouped things take no place, nor does a card (a shape and what
  //      stands on it, `blocks`), which goes as one: a line joined
  //      to a thing goes along with it (the editing screen's own rule);
  //   7. what has no place stays where it was as long as it covers nothing there: not the title, not a thing that moved, not an empty place (step
  //      SL1, F223). What would cover one, or lie under one, stands in a row at the foot, in the order read, smaller where it must be: the
  //      layout leaves that row free. A shape, an icon, a block or a slide's backdrop goes there only where it would newly hide words or a thing
  //      from the front. Nothing is made smaller there than it can be read (`least`, F254): what
  //      finds no such room stays, and is said to cover something; a group goes whole;
  //   8. what stayed and what stands at the foot is said; a place nothing took stands empty.
  // Only a thing's place and size change, its turn with them: its words, figures, format, steps, clicks and links are its own
  var FIGS = ["figure", "spark"];
  function isFig(q) { return q.k === "chart" && !!q.kpi && FIGS.indexOf(q.kpi.form) >= 0; }
  function isLine(q) { return q.k === "shape" && C().LINES.indexOf(q.p) >= 0; }
  function put(q, p) {
    q.x = p.x; q.y = p.y; q.w = p.w; q.h = p.h; delete q.rot;
    if (q.k === "pic" && p.kind === "pic") { delete q.fit; delete q.crop; delete q.wn; }      // a picture's place is filled to its edges: no cut, frame or outline of before leaves a part of it empty (F227)
    else if (q.k === "pic" && q.fit === "crop" && q.crop) { delete q.fit; delete q.crop; }      // cut anew by its place
    if (q.k === "text" && (!(q.f && q.f.fit) || q.f.fit === "grow")) q.f = Object.assign({}, q.f || {}, { fit: "shrink" });      // its words stay inside its place
  }
  // what stands in the way: the things with no place, a group as one. `at`: the box it is drawn in, a turned thing's too
  function drawnBox(q) {
    var a = (q.rot || 0) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), w = q.w * c + q.h * s, h = q.w * s + q.h * c; return { x: q.x + (q.w - w) / 2, y: q.y + (q.h - h) / 2, w: w, h: h };
  }
  // A TABLE IN A BOX (F252, F254). How wide its columns are in `w` inches, and what its words take at `k` of their size: `high` the rows' height
  // in inches, `split` how many words are wider than their column (they would be broken), `one` whether every cell is one line
  function colsOf(q, w) { var n = Math.max.apply(null, q.rows.map(function (r) { return r.length; }).concat([1])), cw = Array.isArray(q.cw) && q.cw.length >= n && q.cw.every(function (v) { return v > 0; }) ? q.cw : null, all = cw ? cw.reduce(function (a, b) { return a + b; }, 0) : n; return Array.from({ length: n }, function (x, i) { return w * (cw ? cw[i] : 1) / all; }); }
  function laid(q, base, w, k) {
    var pad = (q.cpad || C().TPAD).map(function (v) { return v * k; }), cw = colsOf(q, w), out = { high: 0, split: 0, one: true };
    q.rows.forEach(function (r) {
      out.high += pad[0] + pad[2] + Math.max.apply(null, r.map(function (c, i) {
        var pt = ((c.f || {}).pt || base) * k, room = 0; for (var j = 0; j < (c.cs || 1); j++) room += cw[i + j] || 0; room -= pad[1] + pad[3];
        var most = Math.max(0.01, room) / (pt * EM / 72), n = String(c.t || "").split("\n").reduce(function (m, line) {
          var used = 0, lines = 1; line.split(/\s+/).forEach(function (x) { var l = x.length; if (l > most) { out.split++; lines += Math.ceil(l / most) - (used ? 0 : 1); used = l % most; } else if (used && used + 1 + l > most) { lines++; used = l; } else used += (used ? 1 : 0) + l; }); return m + lines;
        }, 0);
        if (n > 1) out.one = false; return pt * n * 1.5 / 72;
      }).concat([0]));
    });
    return out;
  }
  function ptOf(q, look) { return (q.f || {}).pt || look.sizes.body; }
  // every size of a thing's words, handed to `fn` and kept as it answers: its own, a line's piece's, a cell's
  function sizes(q, fn) {
    if (q.f && q.f.pt) q.f.pt = fn(q.f.pt); function piece(l) { (Array.isArray(l) ? l : []).forEach(function (x) { if (x && x.sz) x.sz = fn(x.sz); }); }
    (Array.isArray(q.paras) ? q.paras : []).forEach(function (p) { piece(p.runs); }); (Array.isArray(q.rows) ? q.rows : []).forEach(function (r) { r.forEach(function (c) { if (c.f && c.f.pt) c.f.pt = fn(c.f.pt); piece(c.runs); }); });
  }
  // how much smaller a thing's words may be made: until the smallest of them stand at `READ` points, never where they are smaller already
  function readable(q, look) { var m = ptOf(q, look); sizes(q, function (v) { m = Math.min(m, v); return v; }); return Math.min(1, READ / m); }
  function smaller(q, look, k) { q.f = Object.assign({}, q.f || {}, { pt: ptOf(q, look) }); sizes(q, function (v) { return Math.max(1, Math.floor(v * k * 100 + 0.001) / 100); }); }
  // the least box a table can be read in: its smallest words at `READ` points, no word broken that is whole at that size in its own width, on
  // about as few lines as in its own width; as high as that takes, also where that is more than it has now
  function tableLeast(q, look) {
    var base = ptOf(q, look), k = readable(q, look), full = laid(q, base, q.w, k), now = full.split, high = full.high, w = Math.min(q.w, 0.6), l = laid(q, base, w, k); while (w < q.w && (l.split > now || l.high > high * 1.15)) { w = Math.min(q.w, w + 0.05); l = laid(q, base, w, k); }
    return { w: w, h: Math.max(l.high, 0.2) };
  }
  // its words and its cells' margins made smaller by one measure until every row stands in the box and no word is broken that can be whole, never
  // smaller than they can be read (F254). `had`: the box it stood in first. -> { k: that measure, ok: whether it fits then }; its rows are then as high as their words (their kept heights gone)
  function tight(q, look, had) {
    if (q.k !== "table" || !Array.isArray(q.rows)) return { k: 1, ok: true }; var base = ptOf(q, look), low = readable(q, look), split = laid(q, base, had ? had.w : q.w, 1).split, k = 1, r = laid(q, base, q.w, 1), pad = q.cpad || C().TPAD;
    if (had && (q.w < had.w - 0.01 || q.h < had.h - 0.01)) split = Math.min(split, laid(q, base, q.w, low).split);      // smaller than it was: words broken already are made whole where their size allows it
    function off() { return r.high > q.h + 0.005 || r.split > split; }
    while (off() && k > low) { k = Math.max(low, k - 0.02); r = laid(q, base, q.w, k); }
    if (k === 1) return { k: 1, ok: !off() }; delete q.rh; if (r.one) q.fit = "shrink"; else delete q.fit;
    smaller(q, look, k); q.cpad = pad.map(function (v) { return Math.floor(v * k * 100) / 100; }); return { k: k, ok: !off() };
  }
  // how high a text's words stand in `w` inches at `k` of their size, and how wide its longest word is there
  function textAt(q, look, w, k) {
    var own = ptOf(q, look), out = { high: 0.1, long: 0 };
    (Array.isArray(q.paras) ? q.paras : []).forEach(function (p) {
      var pt = own; (p.runs || []).forEach(function (x) { if (x.sz) pt = Math.max(pt === own ? 0 : pt, x.sz); }); pt = (pt || own) * k; var em = pt * 0.6 / 72, room = Math.max(1, (w - 0.2) / em), lines = 1, used = 0;
      String(p.t || "").split(/\s+/).forEach(function (x) { var l = x.length; out.long = Math.max(out.long, l * em); if (used && used + 1 + l > room) { lines++; used = l; } else used += (used ? 1 : 0) + l; }); out.high += lines * pt * 1.25 / 72;
    });
    return out;
  }
  // WHERE A THING STOOD FIRST (F254). A change of layout begins at the place, the size and the letters a thing had before any layout moved it, never at
  // what the last layout left of it: so nothing gets smaller from one change to the next, and a layout looks the same whichever came before it. What a
  // layout moves keeps that as `l0`: { b: [x, y, w, h] first, to: the same as the layout gave it, r: its turn first, t: its turn as the layout left it (a picture and a shape keep theirs at the foot), u: moved as one with others, k: how much smaller its words were
  // made, d: made smaller whole, as a drawing (else its words alone), p: [its own size of words first (0: none of its own), as given], i, s: margins or "shrink" it did not have, c: a table's cell margins (0: none) }.
  // Moved, sized or turned by hand since, it is where the person put it, and that is then its first place
  function four(q) { return [q.x, q.y, q.w, q.h]; }
  // whether a thing stands, and is turned, as the last layout left it; a table's height follows its rows by itself
  function still(q) { var l = q.l0; return !!l && Math.abs((q.rot || 0) - (l.t || 0)) < 0.06 && four(q).every(function (v, i) { return Math.abs(v - l.to[i]) <= 0.015 || (q.k === "table" && i === 3); }); }
  // things a layout moved as one (a group, a card: `u`) go back as one, or stay as one: with one of them moved by hand, or a new thing put on them, none goes back
  function firsts(objs, S) {
    var l = objs.filter(function (q) { return q.of !== "theme" && !q.hide && q.k !== "steps" && !(isLine(q) && (q.j1 || q.j2)); }), key = blocks(l, S), by = {};
    l.forEach(function (q) { (by[key[q.id]] = by[key[q.id]] || []).push(q); });
    Object.keys(by).forEach(function (k) { var m = by[k], one = m.filter(function (q) { return q.l0 && q.l0.u; }); if (one.length && m.some(function (q) { return q.l0 ? !still(q) : true; })) one.forEach(function (q) { delete q.l0; }); });
    objs.forEach(function (q) { if (q.of !== "theme") first(q); });
  }
  function first(q) {
    var l = q.l0, ok = still(q); delete q.l0; if (!ok) return q;
    if (l.k < 1) {
      var given = (q.f || {}).pt; if (!l.d) sizes(q, function (v) { return v / l.k; }); else C().scaleObj(q, { k: 1 / l.k, x: 0, y: 0 });
      sizes(q, function (v) { return Math.round(v * 10) / 10; });
      if (l.p && q.f && Math.abs(given - l.p[1]) < 0.02) { if (l.p[0]) q.f.pt = l.p[0]; else delete q.f.pt; }
      if (l.c) q.cpad = l.c.slice(); else if (l.c === 0) delete q.cpad;
    }
    if (l.i && q.f) delete q.f.ins; if (l.s === 1 && q.f && q.f.fit === "shrink") delete q.f.fit; if (l.s === 2) delete q.fit; if (q.f && !Object.keys(q.f).length) delete q.f;
    q.x = l.b[0]; q.y = l.b[1]; q.w = l.b[2]; q.h = l.b[3]; if (l.r) q.rot = l.r; else delete q.rot; return q;
  }
  function keepFirst(q, a, k, drawing) {
    if (JSON.stringify([four(q), q.rot || 0]) === JSON.stringify([four(a), a.rot || 0])) return; var l = { b: four(a), to: four(q) }, f = q.f || {}, g = a.f || {};
    if (a.rot) l.r = a.rot; if (q.rot) l.t = q.rot; if (drawing > 1) l.u = 1; if (k < 1) { l.k = Math.round(k * 10000) / 10000; if (drawing) l.d = 1; if (f.pt) l.p = [g.pt || 0, f.pt]; if (q.k === "table") l.c = a.cpad ? a.cpad.slice() : 0; }
    if (f.ins && !g.ins) l.i = 1; if (f.fit === "shrink" && !g.fit) l.s = 1; if (q.k === "table" && q.fit && !a.fit) l.s = 2; q.l0 = l;
  }
  // A CARD made of a shape and what stands on it, never grouped (F253), is one block, as a group is: a thing with half of itself or more on a
  // shape goes with it. A shape over half the slide is a ground, not a card. -> { id of a thing: the key of its block }
  function blocks(things, S) {
    var key = {}, at = {}; function root(k) { while (at[k] !== k) k = at[k]; return k; } function join(a, b) { a = root(a); b = root(b); if (a !== b) at[b] = a; }
    things.forEach(function (q) { var k = q.g != null ? "g" + q.g : q.id; key[q.id] = k; at[k] = k; });
    things.forEach(function (s) {
      if (s.k !== "shape" || isLine(s) || s.w * s.h > S.w * S.h / 2) return; var a = drawnBox(s);
      things.forEach(function (q) { if (q === s) return; var b = drawnBox(q), w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); if (w >= b.w / 2 && h >= b.h / 2 && (b.w > 0.02 || b.h > 0.02)) join(key[s.id], key[q.id]); });
    });
    things.forEach(function (q) { key[q.id] = root(key[q.id]); }); return key;
  }
  function units(things, of) {
    var by = {}, out = [];
    things.forEach(function (q) { var u = by[of[q.id]]; if (!u) { u = by[of[q.id]] = { id: q.id, qs: [] }; out.push(u); } u.qs.push(q); });
    out.forEach(function (u) {
      var B = u.qs.map(drawnBox), x0 = Math.min.apply(null, B.map(function (b) { return b.x; })), y0 = Math.min.apply(null, B.map(function (b) { return b.y; }));
      u.x = x0; u.y = y0; u.w = Math.max.apply(null, B.map(function (b) { return b.x + b.w; })) - x0; u.h = Math.max.apply(null, B.map(function (b) { return b.y + b.h; })) - y0;
    });
    return out;
  }
  var SOLID = ["text", "pic", "chart", "table"];
  function wordy(q) { return (q.k === "shape" && /\S/.test(q.t || "")) || (Array.isArray(q.paras) ? q.paras : []).some(function (p) { return /\S/.test(p.t || ""); }); }
  function solid(q) { return SOLID.indexOf(q.k) >= 0 || (q.k === "shape" && wordy(q)); }
  function clearOf(q) { return isLine(q) || (q.k === "shape" && !wordy(q) && !!q.f && q.f.fill === "none"); }      // a line, a frame: nothing is hidden by it
  // THE LEAST A THING CAN BE READ AT, in inches (F254), never more than it is now: a chart with its bars and its names, a table with its words whole, a
  // text at `READ` points on a few lines, anything else as a drawing made smaller (one with words by its words, a picture and a shape less so)
  function least(u, look) {
    var q = u.qs[0], w = u.w, h = u.h, k = 1, any = false; function of(a, b) { return { w: Math.min(w, a), h: Math.min(h, b) }; }
    if (u.qs.length === 1 && q.k === "chart") return isFig(q) ? of(1.2, 0.6) : of(1.4, 1);
    if (u.qs.length === 1 && q.k === "table" && Array.isArray(q.rows)) return tableLeast(q, look);
    if (u.qs.length === 1 && q.k === "text") {
      k = Math.max(0.5, readable(q, look)); var tw = Math.max(textAt(q, look, 9, k).long + 0.22, Math.min(w, Math.max(1.2, 24 * ptOf(q, look) * k * 0.6 / 72 + 0.2)));      // the canvas makes a text's words half as large at the least
      return { w: tw, h: Math.max(0.3, textAt(q, look, tw, k).high) };
    }
    u.qs.forEach(function (m) { if (wordy(m)) { k = any ? Math.max(k, readable(m, look)) : readable(m, look); any = true; } });
    k = any ? Math.max(0.45, k) : q.k === "shape" || q.k === "icon" || q.k === "pic" ? 0.35 : 0.6; return { w: w * k, h: h * k };
  }
  // the row at the foot for `list`: its things in the order read, each at least as large as it can be read, as near its own size as the room lets
  // it; how high, and which of them it holds (`at`: each one's cell, from the row's corner)
  function rowOf(list, w, most, look) {
    var rows = [], used = 0; most = Math.max(most, LEAST);
    list.forEach(function (u) {
      var l = least(u, look), r = rows[rows.length - 1], grow = r ? Math.max(0, l.h - r.h) : 0; if (l.w > w + 0.01) return;
      if (r && r.w + AIR + l.w <= w + 0.01 && used + grow <= most + 0.01) { r.w += AIR + l.w; r.h += grow; used += grow; r.l.push([u, l]); return; }
      var h = l.h + (rows.length ? AIR : 0); if (used + h <= most + 0.01) { rows.push({ w: l.w, h: l.h, l: [[u, l]] }); used += h; }
    });
    var hold = [], at = [], y = 0, free = most - used;
    rows.forEach(function (r) { r.over = 0; r.want = r.h; r.l.forEach(function (x) { r.over += Math.max(0, x[0].w - x[1].w); }); r.k = r.over ? Math.min(1, (w - r.w) / r.over) : 0; r.l.forEach(function (x) { x[2] = x[1].w + Math.max(0, x[0].w - x[1].w) * r.k; r.want = Math.max(r.want, x[0].qs[0].k === "text" ? x[0].h * Math.max(1, x[0].w / x[2]) : x[0].h); }); });
    var wants = rows.reduce(function (n, r) { return n + r.want - r.h; }, 0), kh = wants > 0 ? Math.min(1, Math.max(0, free) / wants) : 0;
    rows.forEach(function (r) { var x0 = 0, h = r.h + (r.want - r.h) * kh; r.l.forEach(function (x) { hold.push(x[0]); at.push(box(x0, y, x[2], h)); x0 += x[2] + AIR; }); y += h + AIR; });
    return { hold: hold, at: at, h: r2(Math.max(0, y - AIR)) };
  }
  // -> { id of a thing: how much smaller its words were made }
  function atFoot(u, x, y, w, h, look) {
    var q = u.qs[0], fits = u.w <= w + 0.01 && u.h <= h + 0.01, flows = u.qs.length === 1 && ["text", "chart", "table"].indexOf(q.k) >= 0, k = fits ? 1 : Math.min(w / u.w, h / u.h), out = {};
    if (!flows) { u.qs.forEach(function (m) {
      if (k < 1 && wordy(m)) { var f = m.f = Object.assign({}, m.f || {}); f.pt = ptOf(m, look); if (f.pad == null && !f.ins && !m.sp) f.ins = [0.1, 0.05, 0.1, 0.05]; }      // its words and its margins as large a part of it as before
      C().scaleObj(m, { k: k, x: x - u.x * k, y: y - u.y * k }); if (k < 1 && wordy(m)) m.f.fit = "shrink"; out[m.id] = k; m.l0 = u.qs.length > 1 ? 2 : 1; }); return out; }
    if (q.k === "table") { put(q, box(x, y, Math.min(q.w, w), Math.min(h, fits ? q.h : Math.max(q.h, tableLeast(q, look).h)))); return out; }      // its rows are laid anew in what it has
    put(q, fits && !q.rot ? box(x, y, q.w, q.h) : box(x, y, q.k === "text" && q.h > h ? w : Math.min(q.w, w), q.k === "text" ? h : Math.min(q.h, h))); return out;      // its words, its marks are laid anew in what it has
  }
  // a text whose longest word is wider than its box: smaller, as far as it can be read, so the word stays whole. -> how much smaller
  function whole(q, look) { if (q.k !== "text") return 1; var need = textAt(q, look, q.w, 1).long; if (need <= q.w - 0.2) return 1; var k = Math.max(readable(q, look), (q.w - 0.2) / need); if (k < 1) smaller(q, look, k); return k; }
  // whether a text's words find room in its box at a size that can be read (the canvas makes them half as large at the least)
  function roomFor(q, look) { var k = Math.max(0.5, readable(q, look)), t = textAt(q, look, q.w, k); return t.high <= q.h * 1.1 + 0.05; }
  // THE TITLE OF A SLIDE OPENED FROM A FILE (F330) is a text of the slide, marked so as it is opened (`hd`); it takes the title's place of a layout, its words and its look its own, and no
  // empty title of the theme comes over it. One opened before that mark is known by the slide's own name (`words.name`), which is its title's words. Two that could be it, or none, and
  // nothing is taken for a title; nor where the theme's title is there and says something
  function titled(objs, words) {
    var th = objs.filter(function (q) { return q.of === "theme" && q.k === "title" && !q.hide; })[0]; if (th && /\S/.test(th.t || "")) return null;
    var l = objs.filter(function (q) { return q.of !== "theme" && q.k === "text" && !q.hide && q.g == null && Array.isArray(q.paras); }), m = l.filter(function (q) { return q.hd; }), n = flat(words.name); if (!m.length && n) m = l.filter(function (q) { var t = flat(q.paras.map(function (p) { return p.t || ""; }).join(" ")); return t === n || (n.length > 77 && t.indexOf(n) === 0); });      // (a name holds 80 letters)
    return m.length === 1 ? m[0] : null;
  }
  function flat(t) { return String(t || "").replace(/\s+/g, " ").trim(); }
  // that title in its place: its words fill the place, so its box is the place and its own margins round it; its words smaller where they are higher than the place, as far as they can be
  // read. -> how much smaller
  function rim(q) { var f = q.f || {}, p = f.pad || 0; return Array.isArray(f.ins) && f.ins.length === 4 ? f.ins : [p, p, p, p]; }
  function roundIt(q, b) { var m = rim(q); return box(b.x - m[0], b.y - m[1], b.w + m[0] + m[2], b.h + m[1] + m[3]); }
  function inPlace(q, look) {
    var m = rim(q), h = q.h - m[1] - m[3], low = Math.max(0.5, readable(q, look)), k = 1; function high() { return (textAt(q, look, q.w - m[0] - m[2] + 0.2, k).high - 0.1) * ((q.f || {}).lh || 1.2) / 1.25; }
    while (k > low && high() > h + 0.02) k = Math.max(low, k - 0.02); if (k < 1) smaller(q, look, k); return k;
  }
  // a table that cannot be read in the place it took gives the place up and is laid with what is left over
  function change(list, id, theme, words) { var no = [], r = lay1(list, id, theme, words, no); while (r.short.length) { no = no.concat(r.short); r = lay1(list, id, theme, words, no); } return r; }
  function lay1(list, id, theme, words, no) {
    var K = C(), L = of(id), S = sizeOf(theme), had = [], was = {}, objs = (Array.isArray(list) ? list : []).filter(function (q) { return q.of === "theme" || !K.unfilled(q); }).map(copy), out = { objs: objs, gone: [], back: [], kept: [], aside: [], over: [], straight: [], small: [], tight: [], short: [], band: 0 }, look = C().look(theme); words = words || {};
    if (!L || !L.places.length) return out;
    var start = {}, less = {}; firsts(objs, S); objs.forEach(function (q) { start[q.id] = copy(q); });      // every change begins where the things stood first
    var strip = objs.filter(function (q) { return q.k === "steps" && !q.hide; })[0];
    objs.forEach(function (q) { was[q.id] = Object.assign({ b: drawnBox(q), rot: q.rot || 0 }, box(q.x, q.y, q.w, q.h)); });
    // a title or a subtitle taken off the slide comes back with the words it had (F227), but where a text of the slide says them already (a file's own title)
    function lost(k) { var t = String(words[k] || "").trim(); return t && !objs.some(function (q) { return (q.of === "theme" && q.k === k) || (q.of !== "theme" && Array.isArray(q.paras) && q.paras.map(function (p) { return p.t || ""; }).join(" ").replace(/\s+/g, " ").trim() === t); }) ? t : ""; }
    var heard = { title: lost("title"), subtitle: lost("subtitle") }, sub = objs.filter(function (q) { return q.of === "theme" && q.k === "subtitle"; })[0], said = !!(sub ? /\S/.test(sub.t || "") : heard.subtitle), off = banded(theme), own = titled(objs, words);
    function lay(band, block) { return places(id, theme, { sub: said, strip: strip, band: band, block: block }); }
    var at = lay(0), heads = [];
    ["title", "subtitle"].forEach(function (k) {
      var b = part(theme, k), q = objs.filter(function (x) { return x.of === "theme" && x.k === k; })[0], to = k === "title" ? at.title : at.sub; if (!b || b.hide) return;
      if (own && (k === "title" || !said)) { if (q) objs.splice(objs.indexOf(q), 1); out.gone.push(b.id); return; }      // the file's own title stands there: no empty one, nor a subtitle that says nothing, beside it
      if (k === "subtitle" && at.title && !said) { if (q) objs.splice(objs.indexOf(q), 1); out.gone.push(b.id); return; }      // the layout has no place for one, and it says nothing
      if (!q) { q = Object.assign(copy(b), { of: "theme" }); if (heard[k]) q.t = heard[k]; var n = objs.filter(function (x) { return x.of === "theme"; }).length; objs.splice(n, 0, q); }
      headAt(q, to || b, b, !!to && off); delete q.hide; out.back.push(b.id); if (k === "title" || said) heads.push(q);
    });
    if (own) heads.push(own);
    var loose = objs.filter(function (q) { return q !== own && q.of !== "theme" && !q.hide && q.k !== "steps" && !(isLine(q) && (q.j1 || q.j2)); }), key = blocks(loose, S), many = {}; loose.forEach(function (q) { many[key[q.id]] = (many[key[q.id]] || 0) + 1; });
    var to = {}, free = at.list.slice(), mine = objs.filter(function (q) { return q !== own && q.of !== "theme" && !q.hide && !q.sp && !(many[key[q.id]] > 1); });
    function open(kind) { return free.filter(function (p) { return p.kind === kind; }); }
    function holds(p, q) { var l = least({ w: q.w, h: q.h, qs: [q] }, look); return l.w <= p.w + 0.01 && l.h <= p.h + 0.01; }      // read there as well (F254)
    // things into the places of a kind still free: the largest, in the order they were read in
    function take(kind, things) {
      var ps = open(kind), l = things.filter(function (q) { return had.indexOf(q) < 0 && (q.k !== "table" || (no.indexOf(q.id) < 0 && ps.some(function (p) { return holds(p, q); }))); }); if (!ps.length || !l.length) return;
      l = l.map(function (q, i) { return [q, i]; }).sort(function (a, b) { return b[0].w * b[0].h - a[0].w * a[0].h || a[1] - b[1]; }).slice(0, ps.length).map(function (x) { return x[0]; });
      K.readOrder(l).forEach(function (qid, i) { var q = l.filter(function (x) { return x.id === qid; })[0]; had.push(q); free.splice(free.indexOf(ps[i]), 1); to[q.id] = at.list.indexOf(ps[i]); });
    }
    function kind(k, f) { return mine.filter(function (q) { return q.k === k && (!f || f(q)); }); }
    var figs = kind("chart", isFig), charts = kind("chart", function (q) { return !isFig(q); });
    take("fig", figs); take("chart", charts); take("chart", figs); take("fig", charts); take("chart", kind("table"));
    take("pic", kind("pic"));
    // a text's places are shared out in one go, so what stands there beside the texts stands before or after them as it was read
    var tx = kind("text"), roomy = open("text").filter(function (p) { return p.w >= 1.2 && p.h >= 1.1; }).length, nT = Math.min(roomy, Math.max(0, open("text").length - tx.length));
    var more = mine.filter(function (q) { return ["table", "chart", "pic"].indexOf(q.k) >= 0 && had.indexOf(q) < 0; }).sort(function (a, b) { return b.w * b.h - a.w * a.h; }).slice(0, nT); take("text", tx.concat(more));
    var empty = free.map(function (p) { var q = placeOf(p); to[q.id] = at.list.indexOf(p); return q; });
    // what is left, and whether it would cover something (rule 7): the row at the foot grows until nothing that stays does
    var left = units(loose.filter(function (q) { return had.indexOf(q) < 0; }), key), foot = [], row = null;
    had.concat(empty).forEach(function (q) { objs.indexOf(q) < 0 && objs.push(q); });
    function moved(q) { var w = was[q.id]; return !w || w.x !== q.x || w.y !== q.y || w.w !== q.w || w.h !== q.h; }
    function covers(u) {
      if (u.qs.every(clearOf)) return false; var deep = !u.qs.some(solid) || (u.w > S.w * 0.9 && u.h > S.h * 0.9);
      return heads.concat(had, empty, row ? row.things : []).some(function (q) {
        // a title that did not move: what stands over it stood so before
        if ((heads.indexOf(q) >= 0 && !moved(q)) || !meets(u, drawnBox(q))) return false; if (!deep) return true;
        return empty.indexOf(q) < 0 && u.qs.some(function (m) { return !clearOf(m) && meets(drawnBox(m), drawnBox(q)) && objs.indexOf(m) > objs.indexOf(q) && !(was[q.id] && !moved(q) && meets(was[m.id].b, was[q.id].b)); });      // what lay on it lay on it where it stood: once it moved, that is another part of it (F254: a star on a table)
      });
    }
    function settle() {
      if (row) at = lay(row.h, row.block);
      heads.forEach(function (q) { var b = q === own ? roundIt(q, at.title || part(theme, "title")) : q.k === "title" ? at.title : at.sub; if (q === own) delete q.rot; if (b) { q.x = b.x; q.y = b.y; q.w = b.w; q.h = b.h; } });
      had.concat(empty).forEach(function (q) { put(q, at.list[to[q.id]]); });
    }
    settle();
    for (;;) {
      var next = left.filter(function (u) { return foot.indexOf(u) < 0 && covers(u); }); if (!next.length) break;
      foot = foot.concat(next); var order = K.readOrder(foot); foot.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
      var block = foot.some(function (u) { return u.qs.length > 1; }), room = lay(0, block); row = rowOf(foot, room.band.w, room.most, look);
      if (!block && row.hold.length < foot.length) { var wide = lay(0, true), more1 = rowOf(foot, wide.band.w, wide.most, look); if (more1.hold.length > row.hold.length) { row = more1; block = true; } }      // the higher row, over the whole width, where the first does not hold them
      row.block = block; if (!row.hold.length) { row = null; settle(); break; } settle();
      row.things = row.at.map(function (c) { return Object.assign({ id: "" }, box(at.band.x + c.x, at.band.y + c.y, c.w, c.h)); });
    }
    if (row) row.hold.forEach(function (u, i) { var b = row.things[i]; Object.assign(less, atFoot(u, b.x, b.y, b.w, b.h, look)); });
    if (own) less[own.id] = inPlace(own, look);
    (row ? row.hold : []).reduce(function (l, u) { return l.concat(u.qs); }, had.concat(own || [])).forEach(function (q) {
      var drawing = q.l0 || 0, t = tight(q, look, was[q.id]), a = start[q.id]; delete q.l0; if (t.k < 1) { out.tight.push(q.id); less[q.id] = t.k; } if (q.k === "text" && !(less[q.id] < 1)) less[q.id] = whole(q, look);
      if (!t.ok && had.indexOf(q) >= 0) out.short.push(q.id); else if (!t.ok || (q.k === "text" && !roomFor(q, look) && roomFor(a, look))) out.small.push(q);
      keepFirst(q, a, less[q.id] || 1, drawing); if (was[q.id] && was[q.id].rot && !q.rot) out.straight.push(q); });
    left.forEach(function (u) { var l = foot.indexOf(u) < 0 ? out.kept : row && row.hold.indexOf(u) >= 0 ? out.aside : out.over; l.push.apply(l, u.qs); });
    if (row) { out.band = row.h; out.block = row.block; }
    return out;
  }
  var NAMES = { text: ["text", "texts"], pic: ["picture", "pictures"], chart: ["chart", "charts"], fig: ["figure", "figures"], table: ["table", "tables"], shape: ["shape", "shapes"], line: ["line", "lines"], icon: ["icon", "icons"], ctl: ["controller", "controllers"], blk: ["block", "blocks"], html: ["live object", "live objects"], logo: ["logo", "logos"], art: ["drawing", "drawings"] };      // every kind a slide holds by its own name (F255); one not known yet is a shape
  // a thing's own name: the one it was given, a chart's title, what a picture shows
  function nameOf(q) { var t = String(q.nm || (q.k === "chart" ? (q.kpi && (P.farTitle ? P.farTitle(q) : q.kpi.title)) || q.name || q.lt : q.k === "pic" ? q.alt : "") || "").replace(/\s+/g, " ").trim(); return t.length > 48 ? t.slice(0, 47).trim() + "\u2026" : t; }
  function said(kept) {
    var n = {}; (kept || []).forEach(function (q) { var k = isLine(q) ? "line" : isFig(q) ? "fig" : NAMES[q.k] ? q.k : "shape"; (n[k] = n[k] || []).push(q); });
    return Object.keys(NAMES).filter(function (k) { return n[k]; }).map(function (k) { var one = n[k].length === 1 ? nameOf(n[k][0]) : ""; return one ? T("the " + NAMES[k][0]) + " " + one : T(n[k].length + " " + NAMES[k][n[k].length === 1 ? 0 : 1]); }).join(", ");
  }
  function told(r) {
    return [["Kept where it was:", r.kept], ["Set at the foot:", r.aside], ["No room to stand clear:", r.over], ["Set straight:", r.straight], ["Too little room for its words:", r.small]].filter(function (x) { return x[1] && x[1].length; }).map(function (x) { return T(x[0]) + " " + said(x[1]) + "."; }).join(" ");
  }
  // the layouts offered now: one with a place for a thing switched off on slides (Settings > Admin Control) is not, until it is on again
  var ROW = { text: "text", chart: "chart", fig: "chart", pic: "pic" };
  function offered() { var K = P.core; return LIST.filter(function (l) { return !K || !K.allowed || l.places.every(function (p) { return K.allowed(ROW[p[0]], "slides"); }); }); }

  // ---- the drawings, by the canvas's one small drawing (PORTAL.canvas.mini). `bars`: a card, the places as plain shapes; else the slide
  // as the editing screen shows it, each empty place saying what goes in it
  var HOLD = { text: "Add a text", chart: "Add a chart", fig: "Add a figure", pic: "Add a picture" };
  function kindOf(q) { return q.k === "chart" ? (q.fig ? "fig" : "chart") : q.k; }
  function shape(b, f, t) { return Object.assign({ id: C().id(), k: "shape", p: "rect", f: f }, box(b.x, b.y, b.w, b.h), t ? { t: t } : {}); }
  function hinted(objs, wear) {
    var c = hintOf(null, wear);
    return objs.map(function (q) { return C().unfilled(q) ? shape(q, { fill: "grey", fa: 92, ln: "grey", lw: 0.75, ld: "dash", c: c, pt: 13, al: "center", an: "m" }, T(HOLD[kindOf(q)])) : q; });
  }
  // the ink a hint is written in, on this theme's ground or on what stands behind its title (PORTAL.canvas.hintInk, the editing screen's too)
  function hintOf(q, wear) { var K = C(), P0 = K.palette(wear.colours), m = K.canvas(wear.doc, "main") || {}; return K.hintInk(q, m.objs || [], K.ink((m.ground || {}).c, P0) || "#FFFFFF", P0); }
  function barred(id, theme) {
    var at = places(id, theme), t = at.title || part(theme, "title"), out = [];
    if (t) out.push(shape(box(t.x, at.title && at.title.an ? t.y + t.h * 0.45 : t.y, t.w * (at.title ? 1 : 0.7), Math.max(0.3, at.title ? t.h * 0.55 : t.h)), { fill: "strong", lw: 0 }));
    at.list.forEach(function (p) {
      if (p.kind !== "chart") { out.push(shape(p, { fill: p.kind === "text" ? "grey" : "brand", fa: p.kind === "text" ? 72 : p.kind === "fig" ? 70 : 55, lw: 0 })); return; }
      [0.45, 0.62, 0.76, 1].forEach(function (h, i) { var w = p.w / 4.6; out.push(shape(box(p.x + i * w * 1.2, p.y + p.h * (1 - h), w, p.h * h), { fill: "brand", fa: 25, lw: 0 })); });
    });
    return out;
  }
  // drawn as the slide stands, in the dark app too: its own ground, never a dark one (step SL1, F225)
  function drawn(view, wear, o, at) { return C().mini(Object.assign({ theme: wear.doc, slide: view, colours: wear.colours, files: wear.files }, at ? { page: at.page, pages: at.pages, count: 1 } : {}), 320, Object.assign({ fluid: true, own: true }, o || {})); }
  function art(id, wear) { return drawn({ title: "", lead: "", objs: barred(id, wear.doc), own: { num: { hide: 1 } } }, wear); }
  function fresh(id, wear, at) {
    var m = make(id, wear.doc), t = part(wear.doc, "title"), own = m.own || {};
    if (t && !t.hide) { own[t.id] = own[t.id] || copy(t); own[t.id].f = Object.assign({}, own[t.id].f || {}, { c: hintOf(m.own && m.own[t.id] ? null : t, wear) }); }
    return drawn({ title: T("Add a title"), lead: "", objs: hinted(m.objs, wear), own: own }, wear, null, at);
  }

  // ---- THE CARD (observation 494): eight layouts by the one chooser, the chosen one large at the right, a switch between a new slide and
  // the slide that stands. `o`:
  //   { drop (the app's dropdown of themes, for a new slide: its `wear()` is the theme drawn), left (a sentence said once over the cards: that layouts saved before have left, or ""), white() (no theme), add(id, parts), full() (why no
  //     slide can be added now, or ""), tpl() (the slides of a template brought in; none: no way to them), mode: "new" | "now",
  //     place(now) -> { page, pages, words }: the number the slide has there as the presentation counts it (0: none), and for a new one where it goes, said at the foot,
  //     now: null, or the slide that stands: { wear(), view(id) -> { view, kept }, chart (its live charts, for the drawing), go(id) } }
  // `parts`: false for Blank with the theme's parts off, which is a plain white slide. The layout last used stands chosen as it opens
  var LAST = "chtext";
  function open(o) {
    var st = { mode: o.mode === "now" && o.now ? "now" : "new", id: offered().some(function (l) { return l.id === LAST; }) ? LAST : offered()[0].id, parts: true }, win = null, shown = null;
    function now() { return st.mode === "now"; }
    function wear() { return now() ? o.now.wear() : o.drop.wear(); }
    function chosen() { return of(st.id); }
    function look() { var n = !now() ? null : shown && shown.id === st.id ? shown : (shown = Object.assign({ id: st.id }, o.now.view(st.id))); return n; }
    function plain() { return !now() && st.id === "blank" && !st.parts; }
    function keptWords() {
      if (st.id === "blank") return T("Everything stays where it stands; only the empty places go.");
      return told(look()) || T("Everything on the slide has its place.");
    }
    win = P.chooser.open({ id: "lay-win", title: T("A new slide"), lede: " ", stateId: "lay-said", wide: true, sideLabel: T("The layout chosen"),
      groups: [{ id: "lay-cards", title: "", note: o.left || "", link: o.tpl ? { id: "lay-tpl", words: T("From a template"), act: o.tpl } : null, sig: function () { return st.mode + "|" + (now() ? "" : o.drop.key()); },
        items: function () { var wr = wear(); return offered().map(function (l) { return { key: l.id, name: T(l.name), hint: T(l.line), attrs: { "data-lay": l.id }, draw: function () { return art(l.id, wr); } }; }); } }],
      chosen: function () { return st.id; }, pick: function (g, k) { st.id = k; heads(); },
      side: function () {
        var l = chosen(), wr = plain() ? o.white() : wear();
        return { title: T(l.name), line: now() ? keptWords() : plain() ? T("Nothing at all: no theme, no title.") : l.places.length ? T("Each place says what goes in it until you fill it. One left empty is never shown.") : T("An empty slide with a title to type."),
          draw: function () { var at = o.place ? o.place(now()) : null; return now() ? drawn(viewed(look().view, wr), wr, { chart: o.now.chart }, at) : plain() ? drawn({ title: "", lead: "", objs: [] }, wr) : fresh(l.id, wr, at); },
          rows: now() ? [] : [{ ctl: "custom", label: "Theme", wide: true, make: function () { return o.drop.el; } },
            st.id === "blank" ? { ctl: "seg", key: "parts", id: "lay-parts", label: "The slide", wide: true, opts: [["on", "In the theme"], ["off", "Empty white"]], get: function () { return st.parts ? "on" : "off"; }, set: function (v) { st.parts = v === "on"; } } : null] };
      },
      state: function () { var full = !now() && o.full ? o.full() : ""; return full ? { text: T(full), ok: false } : { text: !now() && o.place ? o.place(false).words : "", ok: true }; }, go: { id: "lay-go" }, goWords: function () { return T(now() ? "Change the layout" : "Add the slide"); },
      make: function () { LAST = st.id; if (now()) o.now.go(st.id); else o.add(st.id, !plain()); } });
    if (!win) return null;
    function viewed(v, wr) { return Object.assign({}, v, { objs: hinted(v.objs, wr) }); }
    // the head: what the card does now, and the switch between a new slide and this one
    var top = win.el.querySelector(".pz-top"), h2 = win.el.querySelector(".pz-top h2"), line = win.el.querySelector(".hd-l"), seg = o.now ? document.createElement("div") : null;
    function heads() {
      var w = now() ? "Change the layout" : "A new slide"; if (h2) h2.textContent = T(w); win.el.setAttribute("aria-label", T(w));
      if (line) line.textContent = T(now() ? "What stands on this slide moves into the layout you pick." : "Layouts drawn in your theme. Pick one and the slide starts with its places ready.");
    }
    if (seg && top) {
      seg.className = "seg br-seg"; seg.id = "lay-mode"; seg.setAttribute("role", "radiogroup"); seg.setAttribute("aria-label", T("What the card is for"));
      [["new", "New slide"], ["now", "Change this slide"]].forEach(function (m) {
        var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("data-v", m[0]); var s = document.createElement("span"); s.textContent = T(m[1]); b.appendChild(s);
        b.addEventListener("click", function () { if (st.mode === m[0]) return; st.mode = m[0]; segs(); heads(); win.paint(); win.side(); }); seg.appendChild(b);
      });
      top.insertBefore(seg, top.querySelector(":scope > .ib"));
    }
    function segs() { if (seg) Array.prototype.forEach.call(seg.children, function (b) { var on = b.getAttribute("data-v") === st.mode; b.className = "seg-b br-sg" + (on ? " on" : ""); b.setAttribute("aria-checked", on ? "true" : "false"); }); }
    segs(); heads();
    return { close: win.close, told: function () { win.paint(); win.side(); } };
  }

  P.layouts = { LIST: LIST, of: of, places: places, make: make, change: change, said: said, told: told, offered: offered, art: art, open: open };
})();
