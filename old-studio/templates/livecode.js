// A code to the live version on every still (PORTAL.livecode; group FR-G: plan row F11 of docs/plan-editor.md, section 22; the owner's
// observation 163: "A code to the live version" on every still of a file or printout; decisions 4066 to 4068). Pure: values in, values out;
// no page, no screen, no store, no clock, no chance and no model. A printed page, a PDF and a presentation file are stills: each carries a
// small square code that a phone's camera reads, leading to the same page live, where its figures move and its steps play.
//
// The code is the open two-dimensional code every phone camera reads, made here by the standard's own fixed rules (no library, nothing
// fetched): the words as bytes, error correction level M (about 15 per cent of the code may be covered or soiled), the smallest of the
// versions 1 to 10 that holds them (21 to 57 modules a side, up to 213 bytes), the eight masks each scored by the standard's four penalties
// and the lowest kept (the first of equals), the format and version words by their own codes. The same words always give the same code.
//
//   VMAX                         the largest version made (10)
//   make(text) -> { v, n, mask, m } | null      the code: its version, its size in modules a side, the mask chosen, and `m` the rows of
//                                               modules (1 dark, 0 light), the quiet zone left out; null: no words, or too many
//   svg(code, o) -> markup       the code as a picture of plain paths, with its quiet zone of four modules (o.px: its size; o.ink, o.bg)
//   png(code, o) -> bytes        the code as a picture file of grey levels (o.scale: pixels a module, 4 by default), written stored (no
//                                packing), its checks the format's own (the CRC and the Adler sum), for a presentation file
//   b64(bytes) -> words          bytes as the web's base 64
//   where(view, at) -> address   the live version of the page `view`: the address the app is served from (`at.href`: https only, its
//                                own place and path, no question and no fragment; never inside another page's frame, `at.framed`, nor
//                                a downloaded file, `at.file`), then "#" and the page; "" where there is none (a file opened from a disk,
//                                a copy inside another page: no live version to lead to). `at.own`: the app's own web address set in
//                                the company's settings (step DM2: PORTAL.company.address, https, no question, no fragment), which
//                                comes first, also inside a frame and in a file
//   corner(boxes, W, H, z, m) -> [x, y] | null   where the code, `z` a side with `m` round it, stands on a slide of W by H and covers nothing
//                                (step FX27): the first free corner of the foot's right and left, the top's right and left. `boxes`: the things
//                                of the slide, [x, y, w, h] each, all in one unit; one as large as the slide is its ground, no thing. null: none is free
// tools/check-livecode.mjs checks it (the code read back by a reader of its own, written from the standard); run by tests/test_livecode.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var VMAX = 10;
  // level M, versions 1 to 10: the codewords of error correction a block, and the blocks as [count, data codewords]
  var EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var BL = [null, [[1, 16]], [[1, 28]], [[1, 44]], [[2, 32]], [[2, 43]], [[4, 27]], [[4, 31]], [[2, 38], [2, 39]], [[3, 36], [2, 37]], [[4, 43], [1, 44]]];
  var AL = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  // the field of 256 the error correction counts in (x^8 + x^4 + x^3 + x^2 + 1)
  var EXP = [], LOG = [];
  (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255]; })();
  function mul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  function gen(n) { var g = [1]; for (var i = 0; i < n; i++) { var r = []; for (var j = 0; j <= g.length; j++) r[j] = (j < g.length ? g[j] : 0) ^ (j > 0 ? mul(g[j - 1], EXP[i]) : 0); g = r; } return g; }
  function ecOf(data, n) {
    var g = gen(n), r = data.concat(new Array(n).fill(0));
    for (var i = 0; i < data.length; i++) { var c = r[i]; if (c) for (var j = 0; j < g.length; j++) r[i + j] ^= mul(g[j], c); }
    return r.slice(data.length);
  }
  function utf8(t) {
    var out = []; t = String(t);
    for (var i = 0; i < t.length; i++) {
      var c = t.charCodeAt(i);
      if (c >= 0xd800 && c < 0xdc00 && i + 1 < t.length) { var d = t.charCodeAt(i + 1); if (d >= 0xdc00 && d < 0xe000) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); i++; } }
      if (c < 0x80) out.push(c); else if (c < 0x800) out.push(0xc0 | c >> 6, 0x80 | c & 63);
      else if (c < 0x10000) out.push(0xe0 | c >> 12, 0x80 | c >> 6 & 63, 0x80 | c & 63);
      else out.push(0xf0 | c >> 18, 0x80 | c >> 12 & 63, 0x80 | c >> 6 & 63, 0x80 | c & 63);
    }
    return out;
  }
  function dataOf(v) { return BL[v].reduce(function (s, b) { return s + b[0] * b[1]; }, 0); }
  function size(v) { return 17 + 4 * v; }
  // the words as the codewords of version v: mode (byte), count, the bytes, the end, then the standard's two fillers in turn
  function words(bytes, v) {
    var cap = dataOf(v), bits = [], cb = v < 10 ? 8 : 16;
    function put(x, n) { for (var i = n - 1; i >= 0; i--) bits.push(x >> i & 1); }
    put(4, 4); put(bytes.length, cb); bytes.forEach(function (b) { put(b, 8); });
    if (bits.length > cap * 8) return null;
    put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    var cw = []; for (var i = 0; i < bits.length; i += 8) { var x = 0; for (var j = 0; j < 8; j++) x = x << 1 | bits[i + j]; cw.push(x); }
    for (var k = 0; cw.length < cap; k++) cw.push(k % 2 ? 0x11 : 0xec);
    return cw;
  }
  // the blocks, each with its correction, then laid in turn as the standard interleaves them
  function stream(cw, v) {
    var blocks = [], at = 0, n = EC[v];
    BL[v].forEach(function (b) { for (var i = 0; i < b[0]; i++) { var d = cw.slice(at, at + b[1]); at += b[1]; blocks.push({ d: d, e: ecOf(d, n) }); } });
    var out = [], most = Math.max.apply(null, blocks.map(function (b) { return b.d.length; }));
    for (var i = 0; i < most; i++) blocks.forEach(function (b) { if (i < b.d.length) out.push(b.d[i]); });
    for (var j = 0; j < n; j++) blocks.forEach(function (b) { out.push(b.e[j]); });
    return out;
  }
  function fmtBits(mask) { var d = mask, r = d; for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); return (d << 10 | r) ^ 0x5412; }      // level M is 00: the five bits are the mask alone
  function verBits(v) { var r = v; for (var i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); return v << 12 | r; }
  // the fixed parts: finders, separators, timing, alignment, the dark module; `fn` marks what is not data
  function base(v) {
    var n = size(v), m = [], fn = [];
    for (var i = 0; i < n; i++) { m.push(new Array(n).fill(0)); fn.push(new Array(n).fill(false)); }
    function set(r, c, d) { if (r < 0 || c < 0 || r >= n || c >= n) return; m[r][c] = d ? 1 : 0; fn[r][c] = true; }
    function finder(r, c) { for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) { var a = Math.max(Math.abs(dr - 3), Math.abs(dc - 3)); set(r + dr, c + dc, dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && a !== 2); } }
    finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
    for (var t = 8; t < n - 8; t++) { set(6, t, t % 2 === 0); set(t, 6, t % 2 === 0); }
    // the alignment patterns: all but the three under the finders
    var A = AL[v], L = A.length - 1; A.forEach(function (r, i) { A.forEach(function (c, j) { if ((i === 0 && j === 0) || (i === 0 && j === L) || (i === L && j === 0)) return; for (var dr = -2; dr <= 2; dr++) for (var dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1); }); });
    set(n - 8, 8, 1);
    for (var k = 0; k < 9; k++) { if (!fn[8][k]) set(8, k, 0); if (!fn[k][8]) set(k, 8, 0); } for (var k2 = 0; k2 < 8; k2++) { set(8, n - 1 - k2, 0); set(n - 1 - k2, 8, 0); }
    if (v >= 7) for (var q = 0; q < 18; q++) { set(Math.floor(q / 3), n - 11 + q % 3, 0); set(n - 11 + q % 3, Math.floor(q / 3), 0); }
    return { n: n, m: m, fn: fn };
  }
  function place(B, cws) {
    var n = B.n, bits = []; cws.forEach(function (b) { for (var i = 7; i >= 0; i--) bits.push(b >> i & 1); });
    var k = 0;
    for (var right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < n; vert++) for (var j = 0; j < 2; j++) {
        var c = right - j, up = ((right + 1) & 2) === 0, r = up ? n - 1 - vert : vert;
        if (B.fn[r][c]) continue; B.m[r][c] = k < bits.length ? bits[k] : 0; k++;
      }
    }
  }
  var MASKS = [
    function (r, c) { return (r + c) % 2 === 0; }, function (r) { return r % 2 === 0; }, function (r, c) { return c % 3 === 0; }, function (r, c) { return (r + c) % 3 === 0; },
    function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; }, function (r, c) { return r * c % 2 + r * c % 3 === 0; },
    function (r, c) { return (r * c % 2 + r * c % 3) % 2 === 0; }, function (r, c) { return ((r + c) % 2 + r * c % 3) % 2 === 0; }];
  function info(m, n, v, mask) {
    var f = fmtBits(mask), bit = function (i) { return f >> i & 1; };
    for (var i = 0; i <= 5; i++) m[i][8] = bit(i); m[7][8] = bit(6); m[8][8] = bit(7); m[8][7] = bit(8);
    for (var j = 9; j < 15; j++) m[8][14 - j] = bit(j);
    for (var a = 0; a < 8; a++) m[8][n - 1 - a] = bit(a);
    for (var b = 8; b < 15; b++) m[n - 15 + b][8] = bit(b);
    m[n - 8][8] = 1;
    if (v >= 7) { var vb = verBits(v); for (var q = 0; q < 18; q++) { var x = vb >> q & 1, r = Math.floor(q / 3), c = n - 11 + q % 3; m[r][c] = x; m[c][r] = x; } }
  }
  // the standard's four penalties: runs of five or more, blocks of two by two, the finder's look in a row or a column, the balance of dark
  function score(m) {
    var n = m.length, s = 0, i, j;
    for (var d = 0; d < 2; d++) for (i = 0; i < n; i++) {
      var run = 1, line = [];
      for (j = 0; j < n; j++) line.push(d ? m[j][i] : m[i][j]);
      for (j = 1; j <= n; j++) { if (j < n && line[j] === line[j - 1]) run++; else { if (run >= 5) s += run - 2; run = 1; } }
      for (j = 0; j + 11 <= n; j++) {
        var a = line.slice(j, j + 11).join("");
        if (a === "10111010000" || a === "00001011101") s += 40;
      }
    }
    for (i = 0; i < n - 1; i++) for (j = 0; j < n - 1; j++) { var x = m[i][j]; if (x === m[i][j + 1] && x === m[i + 1][j] && x === m[i + 1][j + 1]) s += 3; }
    var dark = 0; m.forEach(function (r) { r.forEach(function (x) { dark += x; }); });
    s += Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
    return s;
  }
  function make(text) {
    if (typeof text !== "string" || !text) return null;
    var bytes = utf8(text), v = 1, cw = null;
    for (; v <= VMAX; v++) { cw = words(bytes, v); if (cw) break; }
    if (!cw) return null;
    var all = stream(cw, v), best = null;
    for (var k = 0; k < 8; k++) {
      var B = base(v); place(B, all);
      for (var r = 0; r < B.n; r++) for (var c = 0; c < B.n; c++) if (!B.fn[r][c] && MASKS[k](r, c)) B.m[r][c] ^= 1;
      info(B.m, B.n, v, k); var s = score(B.m);
      if (!best || s < best.s) best = { s: s, k: k, m: B.m };
    }
    return { v: v, n: size(v), mask: best.k, m: best.m };
  }
  function hex(c, d) { return typeof c === "string" && /^#[0-9A-Fa-f]{6}$/.test(c) ? c : d; }
  function svg(code, o) {
    if (!code || !Array.isArray(code.m)) return ""; o = o || {};
    var q = 4, w = code.n + 2 * q, px = Math.max(16, Math.min(2000, +o.px || w * 4)), d = "";
    code.m.forEach(function (row, r) { var c = 0; while (c < code.n) { if (!row[c]) { c++; continue; } var s = c; while (c < code.n && row[c]) c++; d += "M" + (s + q) + " " + (r + q) + "h" + (c - s) + "v1h" + (s - c) + "z"; } });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + w + '" width="' + px + '" height="' + px + '" shape-rendering="crispEdges" role="img" aria-label="' + (typeof o.label === "string" ? o.label.replace(/[<>&"]/g, "") : "") + '">' +
      '<rect width="' + w + '" height="' + w + '" fill="' + hex(o.bg, "#FFFFFF") + '"/><path d="' + d + '" fill="' + hex(o.ink, "#000000") + '"/></svg>';
  }
  var CRC = (function () { var t = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(bytes, from, to) { var c = 0xffffffff; for (var i = from; i < to; i++) c = CRC[(c ^ bytes[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
  function png(code, o) {
    if (!code || !Array.isArray(code.m)) return null; o = o || {};
    var q = 4, sc = Math.max(1, Math.min(16, Math.round(+o.scale || 4))), w = (code.n + 2 * q) * sc, raw = [];
    for (var y = 0; y < w; y++) { raw.push(0); var r = Math.floor(y / sc) - q; for (var x = 0; x < w; x++) { var c = Math.floor(x / sc) - q, dark = r >= 0 && c >= 0 && r < code.n && c < code.n && code.m[r][c]; raw.push(dark ? 0 : 255); } }
    var z = [0x78, 0x01], a = 1, b = 0;
    for (var i = 0; i < raw.length; i += 65535) { var part = raw.slice(i, i + 65535), last = i + 65535 >= raw.length ? 1 : 0; z.push(last, part.length & 255, part.length >> 8, ~part.length & 255, (~part.length >> 8) & 255); for (var j = 0; j < part.length; j++) z.push(part[j]); }
    for (var k = 0; k < raw.length; k++) { a = (a + raw[k]) % 65521; b = (b + a) % 65521; }
    z.push(b >> 8 & 255, b & 255, a >> 8 & 255, a & 255);
    var out = [137, 80, 78, 71, 13, 10, 26, 10];
    function u32(v) { out.push(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255); }
    function chunk(type, data) { u32(data.length); var s = out.length; for (var t = 0; t < 4; t++) out.push(type.charCodeAt(t)); for (var d = 0; d < data.length; d++) out.push(data[d]); u32(crc(out, s, out.length)); }
    chunk("IHDR", [w >>> 24 & 255, w >>> 16 & 255, w >>> 8 & 255, w & 255, w >>> 24 & 255, w >>> 16 & 255, w >>> 8 & 255, w & 255, 8, 0, 0, 0, 0]);
    chunk("IDAT", z); chunk("IEND", []);
    return typeof Uint8Array === "function" ? new Uint8Array(out) : out;
  }
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function b64(bytes) {
    var s = ""; if (!bytes) return s;
    for (var i = 0; i < bytes.length; i += 3) {
      var a = bytes[i], b = i + 1 < bytes.length ? bytes[i + 1] : 0, c = i + 2 < bytes.length ? bytes[i + 2] : 0, n = a << 16 | b << 8 | c;
      s += B64[n >> 18 & 63] + B64[n >> 12 & 63] + (i + 1 < bytes.length ? B64[n >> 6 & 63] : "=") + (i + 2 < bytes.length ? B64[n & 63] : "=");
    }
    return s;
  }
  function where(view, at) {
    at = at && typeof at === "object" ? at : {}; var v = typeof view === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(view) ? view : "";
    var own = typeof at.own === "string" ? at.own.trim().match(/^(https:\/\/[A-Za-z0-9.-]+(?::\d+)?)(\/[^\s#?<>"'`\\]*)?$/) : null;      // the app's own web address (step DM2)
    if (own) return own[1] + (own[2] || "/") + (v ? "#" + v : "");
    if (at.framed || at.file || typeof at.href !== "string") return "";
    var m = at.href.match(/^(https:\/\/[A-Za-z0-9.-]+(?::\d+)?)(\/[^\s#?<>"]*)?/); if (!m) return "";
    return m[1] + (m[2] || "/") + (v ? "#" + v : "");
  }
  function corner(boxes, W, H, z, m) {
    var things = (Array.isArray(boxes) ? boxes : []).filter(function (b) { return Array.isArray(b) && b.every(isFinite) && !(b[0] <= W * 0.02 && b[1] <= H * 0.02 && b[0] + b[2] >= W * 0.98 && b[1] + b[3] >= H * 0.98); });
    return [[W - z - m, H - z - m], [m, H - z - m], [W - z - m, m], [m, m]].filter(function (c) { return !things.some(function (b) { return b[0] < c[0] + z && b[0] + b[2] > c[0] && b[1] < c[1] + z && b[1] + b[3] > c[1]; }); })[0] || null;
  }
  P.livecode = { corner: corner, VMAX: VMAX, make: make, svg: svg, png: png, b64: b64, where: where, utf8: utf8 };
})();
