  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: WIN_K, winClean, winInner, winMove, winPath
  uses model.js: AV, FORMS, G, isObj, LINES, PRESETS
  uses objects.js: freeBoth, geom
  */
  /*>app*/
  // (step SH4's fix) a downloaded file needs the window too: this part stands outside the app-only part that guides.js opens and apart.js
  // closes, as ownforms.js does (objects.js cleans a window with WIN_K and winClean)
  // ---- any shape as a window (plan step SH8; the owner's observation 172, idea 8: "Put a picture, a chart or a live object inside any
  // shape, a blob or a star as well as a circle, and move it behind the window to frame it"; "In a file: a picture cropped to a shape is
  // the format's own: exact. A chart or a live object in a window is a still picture, and the download says so"). One rule on plain
  // values, beside `geom`: a picture, a chart, a live object or a living block may keep a window (`wn`: the form of any shape of the
  // gallery, a shape by rule with its dials, or a free form: `p`, `av`, `fp`, `fq`), and a chart, a live object or a block what shows
  // through it (`wo`: [across, down, zoom]: how far what is inside is moved, in parts of the box's width and height, and how large it
  // is drawn). A picture moves behind its window by its own crop (`crop`, as it always has), so a file holds it exactly. The window is
  // the form's outline in the box, its filled paths only (never a line, never a face of a depth shape: the silhouette). It keeps
  // nothing, draws nothing and names no slide or theme; the renderer, the presentation writer and the editing screen ask it.
  //   win.KINDS                         -> the kinds that may keep a window
  //   win.clean(v)                      -> a window cleaned, or undefined (a line, the plain rectangle and an unknown form are none)
  //   win.move(v)                       -> [across, down, zoom] cleaned (across and down -1 to 1, zoom 1 to 4), or undefined where it is none
  //   win.path(q, w, h)                 -> the window's outline in a box of w by h (any unit) as one path, filled by the even-odd rule; ""
  //   win.of(shape)                     -> the window a shape makes (its form, its dials, its points), or undefined (a line, a rectangle)
  //   win.inner(q)                      -> the transform of what shows through, "" when it stands as it is
  //   win.still(q)                      -> true where a presentation file holds it as a still picture inside the window (a chart, a
  //                                        live object, a block); a picture is the format's own picture cropped to the form
  var WIN_K = ["pic", "chart", "html", "blk"], WIN_Z = [1, 4];
  function winClean(v) {
    if (!isObj(v) || typeof v.p !== "string") return undefined;
    if (v.p === "free") { var fb = freeBoth(v.fp, v.fq); if (!fb) return undefined; var wf = { p: "free", fp: fb.fp }; if (fb.fq) wf.fq = fb.fq; return wf; }
    if ((PRESETS.indexOf(v.p) < 0 && FORMS.indexOf(v.p) < 0) || LINES.indexOf(v.p) >= 0 || v.p === "rect") return undefined;
    var w = { p: v.p };
    if (isObj(v.av)) { var av = {}, nav = 0; Object.keys(v.av).sort().forEach(function (a) { var x = v.av[a]; if (nav < 8 && AV.test(a) && typeof x === "number" && isFinite(x)) { av[a] = Math.round(Math.max(-1000000, Math.min(1000000, x))); nav++; } }); if (nav) w.av = av; }
    return w;
  }
  function winMove(v) {
    if (!Array.isArray(v) || v.length !== 3 || !v.every(function (x) { return typeof x === "number" && isFinite(x); })) return undefined;
    var r3 = function (x) { return Math.round(x * 1000) / 1000; }, m = [r3(Math.max(-1, Math.min(1, v[0]))), r3(Math.max(-1, Math.min(1, v[1]))), Math.round(Math.max(WIN_Z[0], Math.min(WIN_Z[1], v[2])) * 100) / 100];
    return m[0] === 0 && m[1] === 0 && m[2] === 1 ? undefined : m;
  }
  function winPath(q, w, h) {
    var wn = q && isObj(q.wn) ? q.wn : null; if (!wn || !(w > 0) || !(h > 0)) return "";
    var d = ""; try { geom(wn.p, w, h, { av: wn.av, fp: wn.fp, fq: wn.fq }).forEach(function (x) { if (x[1] && !x[3]) d += (d ? " " : "") + x[0]; }); } catch (e) { return ""; }
    return d;
  }
  function winOf(s) {
    if (!isObj(s) || s.k !== "shape" || LINES.indexOf(s.p) >= 0) return undefined;
    return winClean({ p: s.p, av: s.av, fp: s.fp, fq: s.fq });
  }
  function winInner(q) {
    var m = q && q.wn && WIN_K.indexOf(q.k) > 0 ? winMove(q.wo) : undefined; if (!m) return "";
    return "translate(" + m[0] * 100 + "%, " + m[1] * 100 + "%) scale(" + m[2] + ")";
  }
  function winStill(q) { return !!(q && q.wn && WIN_K.indexOf(q.k) > 0); }
  // a dashboard's chart tile or block tile seen through its window (plan step SH4; observation 274): its body is masked by the window's
  // outline drawn in a box of 100 by 100 stretched over it (so it follows the tile's size with nothing redrawn), what shows through moved
  // and drawn larger by its `wo`; the tile's card, head and words stay as they are (observation 323)
  //   win.tile(node, d)                 the body `node` of a tile whose description `d` keeps `wn` (and `wo`) seen through it
  function winTile(n, d) {
    if (!n || !n.style || !d || !isObj(d.wn)) return; var p = winPath(d, 100, 100); if (!p) return;
    var u = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path fill-rule="evenodd" d="' + p + '"/></svg>') + '")', s = n.style;
    s.webkitMaskImage = s.maskImage = u; s.webkitMaskSize = s.maskSize = "100% 100%"; s.webkitMaskRepeat = s.maskRepeat = "no-repeat"; n.setAttribute("data-wn", d.wn.p);
    var m = winMove(d.wo); if (m) Array.prototype.forEach.call(n.children, function (c) { c.style.transform = "translate(" + m[0] * 100 + "%, " + m[1] * 100 + "%) scale(" + m[2] + ")"; c.style.transformOrigin = "50% 50%"; });
  }
  G.PORTAL.canvas.win = { KINDS: WIN_K, ZOOM: WIN_Z, clean: winClean, move: winMove, path: winPath, of: winOf, inner: winInner, still: winStill, tile: winTile };
  /*app<*/
