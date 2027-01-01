// Made by tools/bridge.mjs from apps/bridge/src/carried/anywhere-description-cleaned-written.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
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

  // packages/ground-links/src/anywhere-description-cleaned-written.ts
  var SIZES = [["s", "Small", 360, 240], ["m", "Medium", 560, 360], ["l", "Large", 800, 480]];
  var FROM = /^[a-z0-9][a-z0-9_-]{0,60}$/i;
  var STD = /^[A-Za-z0-9][\w.-]{0,80}$/;
  var MAXK = 6e3;
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }
  function text(v, n) {
    return typeof v === "string" || typeof v === "number" ? String(v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
  }
  function plain(v, d) {
    if (d > 8) return void 0;
    if (v == null || typeof v === "boolean") return v;
    if (typeof v === "number") return isFinite(v) ? v : void 0;
    if (typeof v === "string") return text(v, 400);
    if (Array.isArray(v)) return v.slice(0, 200).map(function(x) {
      return plain(x, d + 1);
    }).filter(function(x) {
      return x !== void 0;
    });
    if (isObj(v)) {
      var o = {};
      Object.keys(v).slice(0, 80).forEach(function(k) {
        if (!/^[A-Za-z_$][\w$-]{0,40}$/.test(k)) return;
        var x = plain(v[k], d + 1);
        if (x !== void 0) o[k] = x;
      });
      return o;
    }
    return void 0;
  }
  function clean(spec) {
    if (!isObj(spec) || typeof spec.from !== "string" || !FROM.test(spec.from)) return null;
    var out = { from: spec.from };
    if (isObj(spec.kpi)) {
      var k = plain(spec.kpi, 0);
      if (!k || JSON.stringify(k).length > MAXK) return null;
      out.kpi = k;
    } else if (typeof spec.std === "string" && STD.test(spec.std)) out.std = spec.std;
    else return null;
    var n = text(spec.name, 120);
    if (n) out.name = n;
    return out;
  }
  function utf8(s) {
    var b = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 55296 && c < 56320 && i + 1 < s.length) {
        var d = s.charCodeAt(i + 1);
        if (d >= 56320 && d < 57344) {
          c = 65536 + (c - 55296 << 10) + (d - 56320);
          i++;
        }
      }
      if (c < 128) b.push(c);
      else if (c < 2048) b.push(192 | c >> 6, 128 | c & 63);
      else if (c < 65536) b.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
      else b.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63);
    }
    return b;
  }
  function unutf8(b) {
    var s = "", i = 0;
    while (i < b.length) {
      var c = b[i++];
      if (c >= 240) {
        c = (c & 7) << 18 | (b[i++] & 63) << 12 | (b[i++] & 63) << 6 | b[i++] & 63;
        c -= 65536;
        s += String.fromCharCode(55296 + (c >> 10), 56320 + (c & 1023));
        continue;
      }
      if (c >= 224) c = (c & 15) << 12 | (b[i++] & 63) << 6 | b[i++] & 63;
      else if (c >= 192) c = (c & 31) << 6 | b[i++] & 63;
      s += String.fromCharCode(c);
    }
    return s;
  }
  function enc(b) {
    var s = "";
    for (var i = 0; i < b.length; i += 3) {
      var n = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0);
      s += B64[n >> 18 & 63] + B64[n >> 12 & 63] + (i + 1 < b.length ? B64[n >> 6 & 63] : "") + (i + 2 < b.length ? B64[n & 63] : "");
    }
    return s;
  }
  function dec(s) {
    var b = [], n = 0, k = 0;
    for (var i = 0; i < s.length; i++) {
      var v = B64.indexOf(s.charAt(i));
      if (v < 0) return null;
      n = n << 6 | v;
      k += 6;
      if (k >= 8) {
        k -= 8;
        b.push(n >> k & 255);
      }
    }
    return b;
  }
  function pack(v) {
    return enc(utf8(JSON.stringify(v)));
  }
  function unpack(s) {
    var b = dec(String(s));
    if (!b) return null;
    try {
      return JSON.parse(unutf8(b));
    } catch (e) {
      return null;
    }
  }
  function code(spec) {
    var c = clean(spec);
    return c ? pack(c) : "";
  }
  function read(s) {
    if (typeof s !== "string" || !s || s.length > MAXK * 2) return null;
    return clean(unpack(s));
  }
  function here(search) {
    var m = /[?&]tile=([A-Za-z0-9_-]+)/.exec(String(search || ""));
    return m ? m[1] : "";
  }
  function address(base, spec) {
    var c = code(spec);
    return c ? String(base || "").replace(/[?#].*$/, "") + "?tile=" + c : "";
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function snippet(base, spec, size) {
    var a = address(base, spec), z = SIZES.filter(function(x) {
      return x[0] === size;
    })[0] || SIZES[1], c = clean(spec);
    if (!a) return "";
    return '<iframe src="' + esc(a) + '" title="' + esc(c && c.name || "A live chart") + '" width="' + z[2] + '" height="' + z[3] + '" style="border:0;max-width:100%" loading="lazy"></iframe>';
  }
  function atWeb(o) {
    o = o || {};
    return o.protocol === "https:" && !o.file && !o.inClaude;
  }
  function baseOf(o) {
    o = o || {};
    var own = typeof o.own === "string" ? o.own.trim() : "";
    if (/^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(\/[^\s#?<>"'`\\]*)?$/.test(own)) return own;
    return atWeb(o) && typeof o.origin === "string" ? o.origin + (o.path || "/") : "";
  }

  // packages/ground-links/src/sources-who-reads-joins.ts
  var FIGURE = String.fromCharCode(1);
  var END = String.fromCharCode(2);

  // apps/bridge/src/carried/anywhere-description-cleaned-written.ts
  var names = { cutAnywhereDescriptionCleanedWritten: { SIZES: SIZES, address: address, atWeb: atWeb, baseOf: baseOf, clean: clean, code: code, here: here, pack: pack, read: read, snippet: snippet, unpack: unpack } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/anywhere-description-cleaned-written.ts", "carried": ["cutAnywhereDescriptionCleanedWritten"], "dropped": [], "where": [] });
})();
