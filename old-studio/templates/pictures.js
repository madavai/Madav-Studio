// A picture brought in (PORTAL.pictures; step EN11 of section 17, row 20 of the engines' audit, observation 459; the owner, 21 December
// 2026: "Make it one"). One rule for every place that takes a picture: PNG, JPEG, WebP, GIF and SVG, up to 20 MB, made smaller here to
// what the place keeps, and one set of words when a file is refused. So a phone's photo is taken everywhere. No other script reads,
// checks or makes smaller a picture brought in: the guard fails (tests/test_core_engine.py).
//
// It owes nothing to a slide, a dashboard, a theme or the band: a place names what it keeps (KEEPS) and is handed the picture.
//
//   MB, ACCEPT, TAKES       the most a file may be, what a picker offers, the kinds in words
//   kind(file)              "png" | "jpeg" | "webp" | "gif" | "svg" | "" (by its ending, else by its type)
//   why(file)               "" where the file may be read, else the words that refuse it (none chosen, no picture, larger than 20 MB)
//   text(file)              -> a promise of a drawing's or a web page's own text, a drawing cleaned by the logo's one rule
//                              (PORTAL.filelook.htmlLogo, step TH-E): its address, never a second cleaner
//   take(file, keep)        -> a promise of { name, src, w, h }: read, checked, made to fit; `keep` a name of KEEPS
//   fit(src, keep, o)       -> a promise of { src, w, h } for a picture in hand (an address or a Blob); `o` over the place's own rule
//   KEEPS                   what each place keeps:
//     most      the longest side it is drawn at, in points, when it is drawn again (a drawing is drawn at just that)
//     letters   the longest address the place keeps: one within it stays as it is, one beyond it is drawn again, smaller until it fits
//     svg       a drawing stays a drawing where it fits (else it is drawn once, as a picture)
//     moves     a moving picture stays whole and moves; elsewhere it stands still as its first picture
//     big       what is said of a moving one the place cannot keep whole (never made still in silence, observation 468)
//     square    [side, how far down the cut is taken: 0.5 the middle]: cut to a square of that many points
//     as, q     the form it is written in ("jpeg", "webp") and how finely; none: PNG, and JPEG where that is too long and nothing shows
//               through (what shows through never gets a ground of its own)
//     w, h      a drawing's size on its slide, in points (a slide file's); ground: a colour laid under it
//     cut       [left, top, right, bottom], the parts of it that are cut away before it is kept (a slide file's picture in a shape, step OP1)
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {}), MB = 20, MEG = 1048576;
  var ENDS = { png: "png", apng: "png", jpg: "jpeg", jpeg: "jpeg", webp: "webp", gif: "gif", svg: "svg" };
  var TAKES = "PNG, JPEG, WebP, GIF or SVG", ACCEPT = ".png,.apng,.jpg,.jpeg,.webp,.gif,.svg,image/png,image/jpeg,image/webp,image/gif,image/svg+xml";
  var BAD = "This picture could not be shown: the file may be damaged.", LARGE = "This picture is too large to keep here. Choose a lighter one.";
  var OWN = /^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,/;
  function src0() { var L = P.canvas && P.canvas.LIMITS; return L ? L.src : 700000; }      // what a slide keeps of one picture
  var KEEPS = {
    slide: { most: 1600 },                                            // inside a slide, a dashboard's tile, a shape's fill
    slidelogo: { most: 1600, moves: 1, big: "This animated logo is too large to keep on one slide (500 KB at most). Put it in the theme's Basics, which takes up to 3 MB." },
    theme: { most: 2400, letters: 4200000, svg: 1 },                  // a theme's pictures
    ground: { most: 2400, letters: 7000000, svg: 1 },                 // a theme's background
    band: { most: 2400, letters: 4200000, svg: 1, moves: 1, big: "This moving picture is larger than 3 MB: it is kept whole so that it moves. Choose a lighter one." },      // the band's, and a theme's logos
    icon: { most: 512, letters: 300000 },
    block: { square: [96, 0.5], letters: 60000 },                     // a member of a living block
    file: { most: 2400, moves: 1 },                                   // a slide file's own, as the file has it
    deck: { most: 1280, as: "webp", q: 0.82 }                         // a presentation read into plain slides
  };
  function kind(f) {
    var n = String(f && f.name || ""), e = /\.([a-z0-9]+)$/i.exec(n), t = String(f && f.type || "").toLowerCase();
    return (e && ENDS[e[1].toLowerCase()]) || { "image/png": "png", "image/apng": "png", "image/jpeg": "jpeg", "image/jpg": "jpeg", "image/webp": "webp", "image/gif": "gif", "image/svg+xml": "svg" }[t] || "";
  }
  function heavy(f) { return f.size > MB * MEG ? "This file is larger than " + MB + " MB. Choose a lighter one." : ""; }
  function why(f) { return !f ? "Choose a picture." : !kind(f) ? "This file does not fit here. This place takes: " + TAKES + "." : heavy(f); }
  function no(words) { return Promise.reject(new Error(words)); }
  // a drawing or a web page that holds a logo -> its picture's address, cleaned
  function text(f) {
    var page = /\.html?$/i.test(f && f.name || ""), w = f ? heavy(f) : "Choose a picture."; if (w) return no(w);
    return f.text().then(function (t) {
      var F = P.filelook, r = F && F.htmlLogo ? F.htmlLogo(t) : { why: "This page could not be read." };
      if (r.why) throw new Error(page || !/holds no drawing/.test(r.why) ? r.why : "This file is not an SVG drawing.");
      var src = r.src || "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r.svg)));
      if (!OWN.test(src)) throw new Error("This page could not be read as a logo.");
      return src;
    });
  }
  function read(f, k) {
    return new Promise(function (ok, bad) {
      var rd = new FileReader(); rd.onerror = function () { bad(new Error("This file could not be read.")); };
      rd.onload = function () { ok("data:image/" + k + ";base64," + String(rd.result).replace(/^[^,]*,/, "")); }; rd.readAsDataURL(f);
    });
  }
  function image(src) { return new Promise(function (ok, bad) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { bad(new Error(BAD)); }; im.src = src; }); }
  function through(cx, w, h) { var d = cx.getImageData(0, 0, w, h).data; for (var i = 3; i < d.length; i += 4) if (d[i] < 250) return true; return false; }      // does what is behind show through
  function drawn(im, at, k, keep) {                                   // the picture drawn again, `k` of its size -> its address
    var c = document.createElement("canvas"), sq = keep.square, w = c.width = sq ? sq[0] : Math.max(1, Math.round(at.w * k)), h = c.height = sq ? sq[0] : Math.max(1, Math.round(at.h * k)), cx = c.getContext("2d"), s = Math.min(at.w, at.h);
    if (keep.ground || keep.as === "jpeg") { cx.fillStyle = keep.ground || "#fff"; cx.fillRect(0, 0, w, h); }
    if (sq) cx.drawImage(im, (at.w - s) / 2, (at.h - s) * sq[1], s, s, 0, 0, w, h); else if (keep.cut) cx.drawImage(im, keep.cut[0] * im.naturalWidth, keep.cut[1] * im.naturalHeight, at.w, at.h, 0, 0, w, h); else cx.drawImage(im, 0, 0, w, h);
    var form = function (t, q) { var u = c.toDataURL("image/" + t, q); return u.indexOf("data:image/" + t) === 0 ? u : ""; }, out = keep.as ? form(keep.as, keep.q) : at.jpeg ? "" : form("png");
    if (out && out.length <= keep.letters) return out;
    return !at.jpeg && through(cx, w, h) ? form("png") : form("jpeg", 0.85);
  }
  function fit(src, keep, o) {
    keep = Object.assign({ letters: src0() }, KEEPS[keep], o);
    var url = typeof src === "string" ? "" : URL.createObjectURL(src), type = url ? src.type : (OWN.exec(src) || [])[1] || "", svg = /svg\+xml$/.test(type);
    var stirs = !url && !svg && !!P.logoStill && P.logoStill.moves(src), plays = keep.moves && (stirs || (svg && !url && P.logoStill && P.logoStill.moves(src)));
    if (plays && src.length > keep.letters) { if (keep.big) return no(keep.big); plays = false; }
    return image(url || src).then(function (im) {
      var W = im.naturalWidth || 300, H = im.naturalHeight || 150, out = "";
      if (plays || (!url && !keep.square && !keep.cut && !keep.as && type && src.length <= keep.letters && (svg ? keep.svg : !stirs && (type !== "gif" || keep.moves)))) return { src: src, w: W, h: H };
      var at = svg && keep.w && !keep.cut ? { w: keep.w, h: keep.h } : keep.cut ? { w: Math.max(1, W * (1 - keep.cut[0] - keep.cut[2])), h: Math.max(1, H * (1 - keep.cut[1] - keep.cut[3])) } : { w: W, h: H }, k = keep.most / Math.max(at.w, at.h); at.jpeg = /jpe?g$/.test(type); if (!svg || keep.w) k = Math.min(1, k);
      for (var i = 0; i < 9; i++) { out = drawn(im, at, k, keep); if (out && out.length <= keep.letters) return { src: out, w: W, h: H }; k *= 0.7; }
      throw new Error(LARGE);
    }).then(function (r) { if (url) URL.revokeObjectURL(url); return r; }, function (e) { if (url) URL.revokeObjectURL(url); throw e; });
  }
  function take(f, keep) {
    var w = why(f), k = kind(f); if (w) return no(w);
    return (k === "svg" ? text(f) : read(f, k)).then(function (src) { return fit(src, keep); }).then(function (r) { return { name: f.name, src: r.src, w: r.w, h: r.h }; });
  }
  P.pictures = { MB: MB, ACCEPT: ACCEPT, TAKES: TAKES, KEEPS: KEEPS, kind: kind, why: why, text: text, take: take, fit: fit };
})();
