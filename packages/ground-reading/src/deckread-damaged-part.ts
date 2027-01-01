// What can be read of a damaged part of a packed file, and whether a part is whole. The browser's own unpacking gives nothing of a part that is cut off or damaged inside; this one
// gives every sign up to the first that cannot be read.
import type { Opened, Raw } from './brand-file-opened.ts';

export function damagedPart() {
  // what can be read of a part packed by the format's one way of packing (published: blocks of signs and of repeats, each block with its own table of codes) and cut off or
  // damaged inside: every sign up to the first that cannot be, or to where nothing but noughts stands (bytes a disk or a transfer never wrote)
  var REP = [[3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 1], [13, 1], [15, 1], [17, 1], [19, 2], [23, 2], [27, 2], [31, 2], [35, 3], [43, 3], [51, 3], [59, 3], [67, 4], [83, 4], [99, 4], [115, 4], [131, 5], [163, 5], [195, 5], [227, 5], [258, 0]];
  function rest(b: Uint8Array, full: number): Uint8Array {
    var out = new Uint8Array(Math.max(256, Math.min(full || 0, 1 << 26))), n = 0, at = 0, bit = 0, last = 0, STOP = {}, nil = 0;
    for (var e0 = 0; e0 < b.length; e0++) { nil = b[e0] ? 0 : nil + 1; if (nil === 12) { b = b.subarray(0, e0 - 11); break; } }
    function put(v: number) { if (n === out.length) { if (n >= 1 << 26) throw STOP; var o = new Uint8Array(n * 2); o.set(out); out = o; } out[n++] = v; }
    function bits(k: number): number { var v = 0; for (var i = 0; i < k; i++) { if (at >= b.length) throw STOP; v |= (b[at] >> bit & 1) << i; if (++bit === 8) { bit = 0; at++; } } return v; }
    function codes(lens: number[]): { many: number[]; signs: number[] } {                                            // the codes of a list of lengths: how many of each length, and the signs in their order
      var many: Raw = [], from = [0, 0], signs: Raw = [], i; for (i = 0; i < 16; i++) many.push(0); lens.forEach(function (l) { many[l]++; }); many[0] = 0; for (i = 1; i < 15; i++) from[i + 1] = from[i] + many[i]; lens.forEach(function (l, k) { if (l) signs[from[l]++] = k; }); return { many: many, signs: signs };
    }
    function sign(t: { many: number[]; signs: number[] }): number { var code = 0, first = 0, i0 = 0; for (var l = 1; l < 16; l++) { code |= bits(1); var m = t.many[l]; if (code - m < first) return t.signs[i0 + code - first]; i0 += m; first = first + m << 1; code <<= 1; } throw STOP; }
    function each(k: number, v: number): number[] { var a = []; while (k--) a.push(v); return a; }
    try {
      while (!last) {
        last = bits(1); var kind = bits(2), A0: Raw, B0: Raw, i;
        if (kind === 0) { if (bit) { bit = 0; at++; } var many = b[at] | b[at + 1] << 8; if (!((many ^ (b[at + 2] | b[at + 3] << 8)) === 0xFFFF)) throw STOP; at += 4; for (i = 0; i < many; i++) { if (at >= b.length) throw STOP; put(b[at++]); } continue; }
        if (kind === 3) throw STOP;
        if (kind === 1) { A0 = codes(each(144, 8).concat(each(112, 9), each(24, 7), each(8, 8))); B0 = codes(each(30, 5)); }
        else {
          var nl = bits(5) + 257, nd = bits(5) + 1, nc = bits(4) + 4, cl: Raw = each(19, 0), L: Raw = []; for (i = 0; i < nc; i++) cl[[16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15][i]] = bits(3); cl = codes(cl);
          while (L.length < nl + nd) { var s = sign(cl); if (s < 16) L.push(s); else if (s === 16) { if (!L.length) throw STOP; L = L.concat(each(3 + bits(2), L[L.length - 1])); } else L = L.concat(each(s === 17 ? 3 + bits(3) : 11 + bits(7), 0)); }
          A0 = codes(L.slice(0, nl)); B0 = codes(L.slice(nl, nl + nd));
        }
        for (;;) {
          var c = sign(A0); if (c < 256) { put(c); continue; } if (c === 256) break; var r = REP[c - 257]; if (!r) throw STOP; var len = r[0] + bits(r[1]), d = sign(B0); if (!(d < 30)) throw STOP;
          var x = d < 4 ? 0 : (d >> 1) - 1, back = (d < 4 ? d : 2 + (d & 1) << x) + 1 + bits(x); if (back > n) throw STOP; for (i = 0; i < len; i++) put(out[n - back]);
        }
      }
    } catch (e) { if (e !== STOP) throw e; }
    return out.slice(0, n);
  }
  function damaged(z: Opened, p: string): boolean { if (z.has(p) && !z.torn[p] && /\.(xml|rels)$/i.test(p)) { try { z.tree(p); } catch (e) { z.torn[p] = 1; } } return !!z.torn[p]; }      // whether a part of the file is not whole
  return { rest: rest, damaged: damaged };
}
