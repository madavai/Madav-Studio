  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: headFit
  uses model.js: G, isObj, WARPS
  uses slides.js: lookOf, sizeOf, themeNow
  uses renderer.js: faceOf, ownFace
  */
  // ---- a title is never cut (step FX27, the deep dive's fault 4; decision 5885): how large a slide's title and subtitle are written, one
  // rule for the slide edited, read and presented, its small pictures and its presentation file. It is the show's own rule, asked by all:
  //   words that fit their line stand as the theme writes them, also where that line is taller than its box and nothing stands in the way;
  //   a title too long for its line, with no subtitle under it, takes a second line over both places (`TWO` of its size), then shrinks;
  //   with one, or with something else in the way, it is made smaller on its one line (down to `ONE` of its size), then on more, until it fits. Words in a box of their own that holds them stay.
  //   headFit(q, said, o) -> { k: how much of its size it is written at (1: all of it), h: the height it takes over both places (0: its own
  //     box's), lines }   q: the title or subtitle (its place in inches, its look `f`); said: its words
  //     o: { look, th, near: [the other things of the slide], slack (a file's: its reader's font may run wider), pt (its size, else the look's), fam }
  // A slide read has no subtitle in its list where it has no words: its title bears that place (`none`, `resolve`). On the editing screen an empty one
  // bears `hint`: what it shows is no words of the slide. Pure but for the measuring of words, which
  // asks the browser; with none (a check in Node) half a letter's height a letter stands for it
  var HEAD_TWO = 0.86, HEAD_ONE = 0.66, HEAD_LEAST = 0.3, HEAD_M = null;
  function headWide(t, font, em) {
    if (HEAD_M === null) { try { HEAD_M = G.document.createElement("canvas").getContext("2d") || false; } catch (e) { HEAD_M = false; } }
    if (!HEAD_M || !HEAD_M.measureText) return t.length * em * 0.5;
    if (HEAD_M.font0 !== font) { HEAD_M.font = font; HEAD_M.font0 = font; } return HEAD_M.measureText(t).width;
  }
  function headLines(words, room) {                                   // how many lines words of these widths take: [[width, the space after it]], as the page wraps them (a word wider than the line breaks)
    var n = 1, x = 0; words.forEach(function (w) { if (x > 0 && x + w[0] > room) { n++; x = 0; } if (w[0] > room) { n += Math.ceil(w[0] / room) - 1; x = w[0] % room; } else x += w[0]; x += w[1]; }); return n;
  }
  function headFit(q, said, o) {
    var out = { k: 1, h: 0, lines: 1 }, f = isObj(q) && q.f || {}, t = String(said || "").replace(/\s+/g, " ").trim(); o = o || {};
    if (!t || !(q.w > 0) || f.wrap === "none" || f.dir || WARPS.indexOf(f.warp) >= 0) return out;
    var L = o.look || lookOf(), HF = themeNow(o.th).fonts || {}, pt = o.pt || f.pt || L.sizes[q.k] || 11, lh = f.lh || 1.12, slack = o.slack || 1;
    var fam = o.fam || (f.font ? ownFace(f.font, HF.title) : faceOf(L.fonts && L.fonts.heading, HF.title)), face = (f.i ? "italic " : "") + (f.fw || (f.b ? 700 : 400)) + " ";
    if (f["case"] === "upper") t = t.toLocaleUpperCase();
    var ins = f.pad != null ? [f.pad, f.pad, f.pad, f.pad] : Array.isArray(f.ins) ? f.ins : [0, 0, 0, 0], w = q.w - ins[0] - ins[2], own = q.h - ins[1] - ins[3]; if (!(w > 0.05)) return out;
    // measured at the size they are drawn at (128 pixels to the inch, as every slide is): a face may run wider the smaller it is written
    function linesAt(k) {
      var em = pt * k / 72 * 128, font = face + Math.round(em * 100) / 100 + "px " + fam, ls = (f.ls || 0) / 72 * 128, sp = headWide(" ", font, em) + ls;
      return headLines(t.split(" ").map(function (x) { return [(headWide(x, font, em) + ls * x.length) * slack, sp * slack]; }), w * 128 + 0.5);
    }
    function high(k, n) { return n * lh * pt * k / 72; }
    // what stands beside it: as far as it may reach over its box before it meets the next thing over it or under it
    var foot = q.y + q.h, up = q.y, down = (o.look ? sizeOf(L).h : foot + 1) - foot, sub = null;
    (q.none ? [Object.assign({ k: "subtitle" }, q.none)] : []).concat(o.near || []).forEach(function (x) {
      if (!isObj(x) || x === q || x.id === q.id || x.hide || x.k === "main" || x.k === "steps" || !(x.x < q.x + q.w && x.x + x.w > q.x)) return;
      if (x.k === "subtitle" && q.k === "title" && (x.hint || !x.t)) { if (x.y >= foot - 0.02) sub = x; return; }
      if ((x.k === "title" || x.k === "subtitle") && !x.t) return;
      if (x.y >= foot - 0.02) down = Math.min(down, Math.max(0, x.y - foot)); else if (x.y + x.h <= q.y + 0.02) up = Math.min(up, Math.max(0, q.y - x.y - x.h));
    });
    var room = own + (f.an === "t" ? down : f.an === "b" ? up : 2 * Math.min(up, down)), n = linesAt(1), k;
    out.lines = n; if (n === 1 ? high(1, 1) <= room : high(1, n) <= own + 0.02) return out;
    function step(v) { return Math.round((v - 0.02) * 100) / 100; }
    var both = sub ? sub.y + sub.h - q.y : 0;
    if (n > 1 && both && foot + down >= sub.y + sub.h - 0.02) {      // no subtitle, and nothing else in its place: a second line over both, unless a little smaller it stands on its own
      for (k = HEAD_TWO; k > HEAD_LEAST && high(k, linesAt(k)) > both - ins[1] - ins[3]; k = step(k)) {}
      if (linesAt(k) > 1) return { k: k, h: Math.round(both * 1000) / 1000, lines: linesAt(k) };
      for (k = 1; linesAt(k) > 1; k = step(k)) {} return { k: k, h: 0, lines: 1 };
    }
    if (n > 1) { for (k = step(1); k >= HEAD_ONE && linesAt(k) > 1; k = step(k)) {} if (k >= HEAD_ONE && high(k, 1) <= room) return { k: k, h: 0, lines: 1 }; }      // words under it: on its one line while that is not too small
    for (k = step(1); k > HEAD_LEAST && high(k, linesAt(k)) > room; k = step(k)) {}
    return { k: k, h: 0, lines: linesAt(k) };
  }
