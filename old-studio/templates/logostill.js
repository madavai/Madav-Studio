// A logo that moves, and its still picture (step TH-E, observation 468: "It plays in the app and when presenting there; in a downloaded
// presentation file it is a still picture"): the still shows the finished logo, never an empty first moment.
//
//   moves(src)     does a picture (a data address) move by itself: a drawing's CSS or SVG animation, a GIF, WebP or PNG of several frames
//   still(src)     -> a promise of the finished logo as a PNG's address ("" when it cannot be drawn): the end of one that plays once, the
//                  last of the fullest moments of one that repeats; the same promise for the same file
//   stand(text)    -> a promise of a page's text with every picture in it that moves as its still (the PDF report)
//
// The logo's own rule, what may be kept of one, is PORTAL.filelook (`htmlLogo`, `logoSrc`).
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  function b64(src) { try { return atob(src.slice(src.indexOf(",") + 1)); } catch (e) { return ""; } }
  function moves(src) {                                               // does this picture move by itself: a drawing's animation, a GIF, WebP or PNG of several frames
    var m = /^data:image\/(png|apng|webp|gif|svg\+xml);base64,/.exec(src || ""); if (!m) return false;
    if (m[1] === "svg+xml") return /@(?:-webkit-)?keyframes|<(?:animate|set)\b/i.test(b64(src));
    if (m[1] === "webp") { var w = b64(src.slice(0, m[0].length + 40)); return w.substr(12, 4) === "VP8X" && !!(w.charCodeAt(20) & 2); }
    var u = b64(src), at, n = 0, c = function (i) { return u.charCodeAt(i); };
    if (m[1] !== "gif") {                                             // a PNG says it is animated before its first picture data
      for (at = 8; at + 8 < u.length;) { var k = u.substr(at + 4, 4); if (k === "acTL") return true; if (k === "IDAT") return false; at += 12 + c(at) * 16777216 + (c(at + 1) << 16) + (c(at + 2) << 8) + c(at + 3); }
      return false;
    }
    at = 13 + (c(10) & 128 ? 3 << ((c(10) & 7) + 1) : 0);
    while (at < u.length) {
      if (c(at) === 33) at += 2; else if (c(at) === 44) { if (++n > 1) return true; at += 10 + (c(at + 9) & 128 ? 3 << ((c(at + 9) & 7) + 1) : 0) + 1; } else break;
      while (at < u.length && c(at)) at += c(at) + 1; at++;
    }
    return false;
  }
  // a drawing as it stands `t` seconds in, for good: its CSS animations paused there, its own (SMIL) begun that long ago
  function standAt(svg, t) {
    return svg.replace(/^<svg\b[^>]*>/, function (x) { return x + "<style>*:not(#_s):not(#_t):not(#_u){animation-delay:-" + t + "s!important;animation-play-state:paused!important}</style>"; })
      .replace(/<(?:animate(?:Transform|Motion)?|set)\b[^>]*>/g, function (x) { return ownAt(x, t); });
  }
  // one animation of the drawing's own as it stands `t` seconds in. One that has ended by then holds its last value (or is let go, as it
  // says itself), since an animation that ended before a drawing opens is never run
  function ownAt(x, t) {
    function at(k) { var m = new RegExp(" " + k + '="([^"]*)"').exec(x); return m ? m[1].trim() : ""; }
    function put(set) { var y = x; Object.keys(set).forEach(function (k) { y = y.replace(new RegExp(" " + k + '="[^"]*"'), ""); }); return y.replace(/^<\w+/, function (z) { return z + Object.keys(set).map(function (k) { return set[k] ? " " + k + '="' + set[k] + '"' : ""; }).join(""); }); }
    var b = at("begin") || "0s", C = b.split(";").map(function (v) { return secs(v.trim()); }).filter(function (v) { return v != null; }), chain = /\.(?:begin|end)\b/.test(b);
    if (!C.length && !chain) return x;                               // waits for a click: it never runs in a picture
    var from = C.length ? Math.min.apply(null, C) : 0, d = secs(at("dur")), ever = at("repeatCount") === "indefinite" || at("repeatDur") === "indefinite", len = secs(at("repeatDur")) || (d || 0) * (+at("repeatCount") || 1);
    if (d == null || ever || t < from + len) return put({ begin: (from - t) + "s" });
    if (at("fill") !== "freeze") return put({ begin: "indefinite" });
    var v = at("values") ? at("values").split(";").filter(function (q) { return q.trim(); }).pop() : at("to"), way = /^<animateMotion/.test(x) && !v;
    return put({ values: "", by: "", keySplines: "", calcMode: "", repeatDur: "", end: "", begin: "0s", dur: "1s", repeatCount: "indefinite", from: v, to: v, keyPoints: way ? "1;1" : "", keyTimes: way ? "0;1" : "" });
  }
  function secs(v) {                                                  // a clock value in seconds, or null (an event, another animation's end)
    var m = /^([+-]?\d*\.?\d+)(ms|s|min|h)?$/.exec(v), c = /^(?:(\d+):)?(\d+):(\d*\.?\d+)$/.exec(v);
    return m ? +m[1] * ({ ms: 0.001, min: 60, h: 3600 }[m[2]] || 1) : c ? (+c[1] || 0) * 3600 + +c[2] * 60 + +c[3] : null;
  }
  function span(svg) {                                                // how long its longest animation takes, once
    var most = 0, m, re = /animation(?:-duration)?\s*:([^;}]*)/gi, rd = / dur="([^"]*)"/g;
    while ((m = re.exec(svg))) m[1].split(/,(?![^(]*\))/).forEach(function (x) { var t = /(?:^|\s)(\d*\.?\d+m?s)\b/.exec(x); if (t) most = Math.max(most, secs(t[1])); });
    while ((m = rd.exec(svg))) most = Math.max(most, secs(m[1]) || 0);
    return (most || 1) * (/\balternate/.test(svg) ? 2 : 1);
  }
  function picIn(src) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { no(new Error("picture")); }; im.src = src; }); }
  function drawn(im, w, h, most) {
    var k = most / Math.max(w, h), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c;
  }
  // how much stands on a moment: every point that is there, and how far its colour is from the ground (the corner of the first moment,
  // `bg`); `flat`: one colour or nothing at all
  function look(c, bg) {
    var d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data, n = 0, flat = true, i, j, z = [d[0], d[1], d[2], d[3]]; bg = bg || z;
    for (i = 0; i < d.length; i += 4) {
      var far = 0, own = Math.abs(d[i + 3] - z[3]); for (j = 0; j < 3; j++) { far += Math.abs(d[i + j] - bg[j]); if (z[3] > 8) own += Math.abs(d[i + j] - z[j]); }
      n += d[i + 3] / 255 * (255 + far * bg[3] / 255); if (own > 24) flat = false;
    }
    return { ink: n, flat: flat, bg: z };
  }
  // of moments [{ ink, flat, at }] in their order: the end of one that plays once (unless it is blank), else the last that is as full as the fullest
  function finished(L, loops) {
    var K = L.map(function (x) { return x.ink; }), top = Math.max.apply(null, K), low = Math.min.apply(null, K), end = L[L.length - 1];
    if ((!loops && !end.flat) || top - low < top * 0.01) return end;
    return L.filter(function (x) { return x.ink - low >= (top - low) * 0.98; }).pop();
  }
  function each(n, f) { var L = [], go = function (i) { return i >= n ? Promise.resolve(L) : f(i).then(function (x) { L.push(x); return go(i + 1); }); }; return go(0); }
  function svgStill(src) {
    var svg = b64(src); try { svg = decodeURIComponent(escape(svg)); } catch (e) {}
    var loops = /\binfinite\b|repeat(?:Count|Dur)="indefinite"/.test(svg), T = span(svg), base = Math.ceil(36000 / T) * T, N = 12;
    function im(t) { return picIn("data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(standAt(svg, Math.round(t * 1000) / 1000))))); }
    function see(t, bg) { return im(t).then(function (x) { var k = look(drawn(x, x.naturalWidth || 300, x.naturalHeight || 150, 160), bg); k.at = t; return k; }); }
    function all(from, len) { return see(from).then(function (z) { return each(N, function (i) { return see(from + len * (i + 1) / N, z.bg); }); }); }
    return (loops ? all(base, T) : see(base).then(function (e) { return e.flat ? see(0).then(function (z) { return each(N, function (i) { return see(i < N - 1 ? 2 * T * (i + 1) / N : base, z.bg); }); }) : [e]; }))
      .then(function (L) { return im(finished(L, loops).at); }).then(function (x) { return drawn(x, x.naturalWidth || 300, x.naturalHeight || 150, 1600).toDataURL("image/png"); });
  }
  function rasterStill(src) {
    var D = typeof ImageDecoder === "function" ? ImageDecoder : null; if (!D) return Promise.reject(new Error("no decoder"));
    var t = b64(src), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i);
    var d = new D({ data: u, type: /^data:(image\/[a-z]+)/.exec(src)[1] });
    function frame(i, f) { return d.decode({ frameIndex: i }).then(function (r) { var v = r.image, o = f(v, v.displayWidth, v.displayHeight); v.close(); return o; }); }
    return Promise.all([d.completed, d.tracks.ready]).then(function () {
      var tr = d.tracks.selectedTrack, n = tr.frameCount, s = Math.max(1, Math.ceil(n / 24)), at = []; for (var j = n - 1; j >= 0; j -= s) at.unshift(j);
      return frame(0, function (v, w, h) { return look(drawn(v, w, h, 160)).bg; }).then(function (bg) { return each(at.length, function (k) { return frame(at[k], function (v, w, h) { var x = look(drawn(v, w, h, 160), bg); x.at = at[k]; return x; }); }); })
        .then(function (L) { return frame(finished(L, tr.repetitionCount === Infinity).at, function (v, w, h) { return drawn(v, w, h, Math.max(w, h)).toDataURL("image/png"); }); });
    }).then(function (o) { d.close(); return o; }, function (e) { try { d.close(); } catch (x) {} throw e; });
  }
  var STILLS = [];
  function still(src) {                                               // -> a promise of the finished logo as a PNG ("" when it cannot be drawn), the same for the same file
    for (var i = 0; i < STILLS.length; i++) if (STILLS[i][0] === src) return STILLS[i][1];
    var p = (/^data:image\/svg/.test(src) ? svgStill(src) : rasterStill(src)).then(null, function () { return picIn(src).then(function (x) { return drawn(x, x.naturalWidth || 300, x.naturalHeight || 150, Math.max(x.naturalWidth || 300, x.naturalHeight || 150)).toDataURL("image/png"); }); }).then(null, function () { return ""; });
    STILLS.push([src, p]); if (STILLS.length > 12) STILLS.shift(); return p;
  }
  function stand(text) {                                              // a page about to be printed: every logo in it that moves as its still picture
    var had = {}, L = (String(text).match(/data:image\/(?:svg\+xml|png|webp|gif);base64,[A-Za-z0-9+\/=]+/g) || []).filter(function (s) { if (had[s]) return false; had[s] = 1; return moves(s); });
    return each(L.length, function (i) { return still(L[i]).then(function (u) { if (u) text = text.split(L[i]).join(u); }); }).then(function () { return text; });
  }
  P.logoStill = { moves: moves, still: still, stand: stand, standAt: standAt, finished: finished };
})();
