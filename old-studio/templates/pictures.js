// A picture brought in (PORTAL.pictures). One rule for every place that takes a picture: which files, how large, what each place keeps, and one set of words when a file is
// refused. That rule is packages/ground-reading/src/pictures-brought-in.ts. What stands here needs the page: a file is read, drawn unseen and made smaller to what the place
// keeps. So a phone's photo is taken everywhere. No other script reads, checks or makes smaller a picture brought in: the guard fails (tests/test_core_engine.py).
//
// It owes nothing to a slide, a dashboard, a theme or the band: a place names what it keeps (KEEPS) and is handed the picture.
//
//   take(file, keep)        -> a promise of { name, src, w, h }: read, checked, made to fit; `keep` a name of KEEPS
//   fit(src, keep, o)       -> a promise of { src, w, h } for a picture in hand (an address or a Blob); `o` over the place's own rule
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  // a drawing is cleaned by the logo's one rule (PORTAL.filelook.htmlLogo), never by a second cleaner
  var RULE = P.cutPicturesBroughtIn.pictureRules({ logo: function () { var F = P.filelook; return F && F.htmlLogo ? function (t) { return F.htmlLogo(t); } : null; } });
  var KEEPS = RULE.KEEPS, BAD = RULE.BAD, LARGE = RULE.LARGE, OWN = RULE.OWN, kind = RULE.kind, why = RULE.why, no = RULE.no, text = RULE.text;
  function src0() { var L = P.canvas && P.canvas.LIMITS; return L ? L.src : 700000; }      // what a slide keeps of one picture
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
  P.pictures = { MB: RULE.MB, ACCEPT: RULE.ACCEPT, TAKES: RULE.TAKES, KEEPS: KEEPS, kind: kind, why: why, text: text, take: take, fit: fit };
})();
