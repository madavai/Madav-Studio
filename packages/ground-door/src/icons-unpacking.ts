// Unpacking: gzip to bytes and to text. The page's block of icons (`ic-data`) comes packed (engine/build/icons.py), and templates/icons.js asks this to read it. Values in, values out: which block is read, and when, stay there.
// The letters of base64 as bytes
function bytes(b64: string): Uint8Array<ArrayBuffer> { var s = atob(b64), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
// What was packed (gzip, as base64), as its text: by the browser's own reader where it has one, else by the one below. Which of the two is asked at each call
export function unzip(b64: string): Promise<string> {
  var u = bytes(b64);
  if (typeof DecompressionStream !== "undefined" && typeof Response !== "undefined") return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  return new Promise(function (ok: (t: string) => void) { ok(new TextDecoder().decode(gunzip(u))); });
}
// A small reader of gzip where the browser has none of its own (DecompressionStream): the header passed, the deflate blocks read (stored, fixed and dynamic codes), as the format describes them
var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
var DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
var ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
interface Codes { count: Uint16Array; sym: Uint16Array }
export function gunzip(src: Uint8Array): Uint8Array {
  if (src[0] !== 31 || src[1] !== 139 || src[2] !== 8) throw new Error("not gzip");
  var fl = src[3], pos = 10;
  if (fl & 4) pos += 2 + (src[pos] | src[pos + 1] << 8);
  if (fl & 8) { while (src[pos++]); } if (fl & 16) { while (src[pos++]); } if (fl & 2) pos += 2;
  var out = new Uint8Array(src.length * 8 + 1024), op = 0, bit = 0;
  function room(n: number): void { if (op + n <= out.length) return; var b = new Uint8Array(Math.max(out.length * 2, op + n)); b.set(out); out = b; }
  function bits(n: number): number { var v = 0; for (var i = 0; i < n; i++) { v |= ((src[pos] >> bit) & 1) << i; if (++bit === 8) { bit = 0; pos++; } } return v; }
  function table(lens: number[]): Codes {
    var count = new Uint16Array(16), offs = new Uint16Array(16), sym = new Uint16Array(lens.length), i;
    for (i = 0; i < lens.length; i++) count[lens[i]]++;
    count[0] = 0; for (i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
    for (i = 0; i < lens.length; i++) if (lens[i]) sym[offs[lens[i]]++] = i;
    return { count: count, sym: sym };
  }
  function decode(t: Codes): number {
    var code = 0, first = 0, index = 0;
    for (var len = 1; len < 16; len++) { code |= bits(1); var c = t.count[len]; if (code - c < first) return t.sym[index + (code - first)]; index += c; first += c; first <<= 1; code <<= 1; }
    throw new Error("bad code");
  }
  var last = 0;
  while (!last) {
    last = bits(1); var type = bits(2), lit, dist, i;
    if (type === 0) {
      if (bit) { bit = 0; pos++; } var n = src[pos] | src[pos + 1] << 8; pos += 4; room(n);
      out.set(src.subarray(pos, pos + n), op); op += n; pos += n; continue;
    }
    if (type === 1) {
      var fl2 = []; for (i = 0; i < 288; i++) fl2.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
      var fd = []; for (i = 0; i < 30; i++) fd.push(5);
      lit = table(fl2); dist = table(fd);
    } else if (type === 2) {
      var hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = []; for (i = 0; i < 19; i++) cl.push(0);
      for (i = 0; i < hc; i++) cl[ORD[i]] = bits(3);
      var ct = table(cl), lens = [];
      while (lens.length < hl + hd) {
        var s = decode(ct);
        if (s < 16) lens.push(s);
        else { var rep = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7), v: number = s === 16 ? lens[lens.length - 1] : 0; while (rep--) lens.push(v); }
      }
      lit = table(lens.slice(0, hl)); dist = table(lens.slice(hl, hl + hd));
    } else throw new Error("bad block");
    for (;;) {
      var sy = decode(lit);
      if (sy < 256) { room(1); out[op++] = sy; continue; }
      if (sy === 256) break;
      sy -= 257; var len2 = LB[sy] + bits(LX[sy]), ds = decode(dist), d = DB[ds] + bits(DX[ds]);
      room(len2); for (i = 0; i < len2; i++) { out[op] = out[op - d]; op++; }
    }
  }
  return out.subarray(0, op);
}