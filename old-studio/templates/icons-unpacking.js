// Made by tools/bridge.mjs from apps/bridge/src/carried/icons-unpacking.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
    for (var i3 = 0; i3 < order.length; i3 += 1) hang(shared, offered, list, order[i3]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-door/src/icons-unpacking.ts
  function bytes(b64) {
    var s = atob(b64), u = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u;
  }
  function unzip(b64) {
    var u = bytes(b64);
    if (typeof DecompressionStream !== "undefined" && typeof Response !== "undefined") return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    return new Promise(function(ok) {
      ok(new TextDecoder().decode(gunzip(u)));
    });
  }
  var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  var LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  var DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  function gunzip(src) {
    if (src[0] !== 31 || src[1] !== 139 || src[2] !== 8) throw new Error("not gzip");
    var fl = src[3], pos = 10;
    if (fl & 4) pos += 2 + (src[pos] | src[pos + 1] << 8);
    if (fl & 8) {
      while (src[pos++]) ;
    }
    if (fl & 16) {
      while (src[pos++]) ;
    }
    if (fl & 2) pos += 2;
    var out = new Uint8Array(src.length * 8 + 1024), op = 0, bit = 0;
    function room(n2) {
      if (op + n2 <= out.length) return;
      var b = new Uint8Array(Math.max(out.length * 2, op + n2));
      b.set(out);
      out = b;
    }
    function bits(n2) {
      var v2 = 0;
      for (var i2 = 0; i2 < n2; i2++) {
        v2 |= (src[pos] >> bit & 1) << i2;
        if (++bit === 8) {
          bit = 0;
          pos++;
        }
      }
      return v2;
    }
    function table(lens2) {
      var count = new Uint16Array(16), offs = new Uint16Array(16), sym = new Uint16Array(lens2.length), i2;
      for (i2 = 0; i2 < lens2.length; i2++) count[lens2[i2]]++;
      count[0] = 0;
      for (i2 = 1; i2 < 16; i2++) offs[i2] = offs[i2 - 1] + count[i2 - 1];
      for (i2 = 0; i2 < lens2.length; i2++) if (lens2[i2]) sym[offs[lens2[i2]]++] = i2;
      return { count: count, sym: sym };
    }
    function decode(t) {
      var code = 0, first = 0, index = 0;
      for (var len = 1; len < 16; len++) {
        code |= bits(1);
        var c = t.count[len];
        if (code - c < first) return t.sym[index + (code - first)];
        index += c;
        first += c;
        first <<= 1;
        code <<= 1;
      }
      throw new Error("bad code");
    }
    var last = 0;
    while (!last) {
      last = bits(1);
      var type = bits(2), lit, dist, i;
      if (type === 0) {
        if (bit) {
          bit = 0;
          pos++;
        }
        var n = src[pos] | src[pos + 1] << 8;
        pos += 4;
        room(n);
        out.set(src.subarray(pos, pos + n), op);
        op += n;
        pos += n;
        continue;
      }
      if (type === 1) {
        var fl2 = [];
        for (i = 0; i < 288; i++) fl2.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
        var fd = [];
        for (i = 0; i < 30; i++) fd.push(5);
        lit = table(fl2);
        dist = table(fd);
      } else if (type === 2) {
        var hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = [];
        for (i = 0; i < 19; i++) cl.push(0);
        for (i = 0; i < hc; i++) cl[ORD[i]] = bits(3);
        var ct = table(cl), lens = [];
        while (lens.length < hl + hd) {
          var s = decode(ct);
          if (s < 16) lens.push(s);
          else {
            var rep = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7), v = s === 16 ? lens[lens.length - 1] : 0;
            while (rep--) lens.push(v);
          }
        }
        lit = table(lens.slice(0, hl));
        dist = table(lens.slice(hl, hl + hd));
      } else throw new Error("bad block");
      for (; ; ) {
        var sy = decode(lit);
        if (sy < 256) {
          room(1);
          out[op++] = sy;
          continue;
        }
        if (sy === 256) break;
        sy -= 257;
        var len2 = LB[sy] + bits(LX[sy]), ds = decode(dist), d = DB[ds] + bits(DX[ds]);
        room(len2);
        for (i = 0; i < len2; i++) {
          out[op] = out[op - d];
          op++;
        }
      }
    }
    return out.subarray(0, op);
  }

  // apps/bridge/src/carried/icons-unpacking.ts
  var names = { cutIconsUnpacking: { gunzip: gunzip, unzip: unzip } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/icons-unpacking.ts", "carried": ["cutIconsUnpacking"], "dropped": [], "where": [] });
})();
