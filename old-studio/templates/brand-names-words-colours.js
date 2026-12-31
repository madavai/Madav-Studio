// Made by tools/bridge.mjs from apps/bridge/src/carried/brand-names-words-colours.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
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

  // packages/ground-figures/src/model-rounding.ts
  function fixed(x, nd) {
    if (!isFinite(x)) return String(x);
    var neg = x < 0, s = Math.abs(x).toFixed(Math.min(100, nd + 60)), dot = s.indexOf("."), whole = s.slice(0, dot), frac = s.slice(dot + 1);
    var keep = frac.slice(0, nd), rest = frac.slice(nd);
    var up;
    if (rest.charAt(0) > "5") up = true;
    else if (rest.charAt(0) < "5") up = false;
    else if (/[1-9]/.test(rest.slice(1))) up = true;
    else {
      var last = nd ? keep.charAt(nd - 1) : whole.charAt(whole.length - 1);
      up = +last % 2 === 1;
    }
    var digits = (whole + keep).split("").map(Number);
    if (up) {
      var i = digits.length - 1;
      while (i >= 0) {
        if (digits[i] === 9) {
          digits[i] = 0;
          i--;
        } else {
          digits[i]++;
          break;
        }
      }
      if (i < 0) digits.unshift(1);
    }
    var str = digits.join(""), w = str.slice(0, str.length - nd).replace(/^0+(?=\d)/, "") || "0", f = nd ? str.slice(str.length - nd) : "";
    var out = w + (nd ? "." + f : "");
    return neg && /[1-9]/.test(out) ? "-" + out : out;
  }

  // packages/ground-words/src/brand-names-words-colours.ts
  var round = function(x) {
    return Number(fixed(x, 0));
  };
  var HEX = /^#[0-9A-Fa-f]{6}$/;
  var COLOURS = ["brand", "strong", "ink", "deep", "title", "titleOnDark"];
  var rgbOf = function(h) {
    return [1, 3, 5].map(function(i) {
      return parseInt(h.slice(i, i + 2), 16);
    });
  };
  var hexOf = function(c) {
    return "#" + c.map(function(v) {
      var k = Math.max(0, Math.min(255, Math.trunc(round(v))));
      return (k < 16 ? "0" : "") + k.toString(16).toUpperCase();
    }).join("");
  };
  var mix = function(c, to, share) {
    return c.map(function(a, i) {
      return a + (to[i] - a) * share;
    });
  };
  function luminance(c) {
    var lin = function(v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  }
  function contrast(a, b) {
    var la = luminance(a), lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  function darken(c, least) {
    for (var step = 0; step <= 100; step++) {
      var d = mix(c, [0, 0, 0], step / 100);
      if (contrast(d, [255, 255, 255]) >= least) return d;
    }
    return [0, 0, 0];
  }
  function colours(given, accent, neutral) {
    var of = given && typeof given === "object" ? given : {};
    var ok = {};
    Object.keys(of).forEach(function(k) {
      var v = of[k];
      if (typeof v === "string" && HEX.test(v)) ok[k] = v.toUpperCase();
    });
    var brand = rgbOf(ok.brand || (typeof accent === "string" && HEX.test(accent) ? accent.toUpperCase() : neutral)), strong = darken(brand, 4);
    var rules = { brand: brand, strong: strong, ink: darken(brand, 4.5), deep: mix(brand, [0, 0, 0], 0.8), title: ok.strong ? rgbOf(ok.strong) : strong, titleOnDark: mix(brand, [255, 255, 255], 0.6) };
    if (!ok.brand) ok = {};
    var out = {};
    COLOURS.forEach(function(k) {
      out[k] = ok[k] || hexOf(rules[k]);
    });
    return out;
  }
  function coloursCss(c, on, lit, strongLit) {
    var t = function(h) {
      return rgbOf(h).join(",");
    };
    var key = hexOf(darken(rgbOf(c.brand), 3.2));
    return ":root,:host{--brand:" + c.brand + ";--brand-rgb:" + t(c.brand) + ";--brand-strong:" + c.strong + ";--brand-strong-rgb:" + t(c.strong) + ";--brand-ink:" + c.ink + ";--brand-deep:" + c.deep + ";--brand-deep-rgb:" + t(c.deep) + ";--brand-title:" + c.title + ";--brand-title-dark:" + c.titleOnDark + ";--brand-key:" + key + ";--brand-key-rgb:" + t(key) + ";--on-acc:" + on + ";--brand-lit:" + lit + ";--brand-lit-rgb:" + t(lit) + ";--brand-strong-lit:" + strongLit + "}";
  }
  var NUMBER = "(?:\\d+\\.\\d+|\\.\\d+|\\d+)";
  function rgbaOf(text) {
    var t = String(text).trim();
    if (t.charAt(0) === "#") {
      var h = t.slice(1);
      if (h.length === 3 || h.length === 4) h = h.split("").map(function(c) {
        return c + c;
      }).join("");
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
    }
    var p = (t.match(new RegExp(NUMBER, "g")) || []).map(Number);
    return [Math.trunc(round(p[0])), Math.trunc(round(p[1])), Math.trunc(round(p[2])), p.length > 3 ? p[3] : 1];
  }
  function emblem(svg) {
    var s = String(svg || "").replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/^\s*<\?xml[^>]*\?>/, "");
    s = s.replace(/<svg ([^>]*?)width="\d+" height="\d+"/, '<svg class="brand-mark" $1');
    if (!/class="brand-mark"/.test(s)) s = s.replace(/<svg\b/, '<svg class="brand-mark"');
    s = s.replace(/(<g>\s*<text fill="var\(--mark-title)/, '<circle class="core" r="407" fill="var(--mark-core, transparent)"/>$1');
    return s.replace(/>\s+</g, "><").trim();
  }
  function basics(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return null;
    var b = v;
    if (typeof b.brand !== "string" || !HEX.test(b.brand)) return null;
    var f = function(x) {
      return typeof x === "string" && /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/.test(x) ? x : "";
    }, lg = b.lg;
    return { brand: b.brand.toUpperCase(), heading: f(b.heading), body: f(b.body), lg: lg >= 0 && lg < 8 && lg === Math.floor(lg) ? lg : -1 };
  }
  var companyWord = function(v) {
    return typeof v === "string" && v.replace(/\s+/g, " ").trim() ? v.replace(/\s+/g, " ").trim().slice(0, 80) : "";
  };
  function plural(one, lang) {
    if (!one) return one;
    var last = one.charAt(one.length - 1), low = one.toLowerCase();
    if (last !== last.toLowerCase()) return lang === "en" ? one + "s" : one;
    if (lang === "fr") return /[sxz]$/.test(low) ? one : one + "s";
    if (lang === "es") return one + (/[aeiouáéó]$/.test(low) ? "s" : "es");
    if (/[^aeiou]y$/.test(low)) return one.slice(0, -1) + "ies";
    return one + (/(s|x|z|ch|sh)$/.test(low) ? "es" : "s");
  }
  var termWord = function(v) {
    return typeof v === "string" ? v.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) : "";
  };
  function forms(v, lang) {
    if (typeof v === "string") v = { one: v };
    if (!v || typeof v !== "object") return null;
    var w = v, one = termWord(w.one);
    return one ? { one: one, many: termWord(w.many) || plural(one, lang) } : null;
  }
  function terms(given, built) {
    var out = {}, mine = given && typeof given === "object" && !Array.isArray(given) ? given : {}, from = built || {};
    Object.keys(from).forEach(function(k) {
      var g = mine[k], own = forms(g, "en"), its = JSON.parse(JSON.stringify(from[k])), term = own || its;
      ["fr", "es"].forEach(function(l) {
        var f = g && typeof g === "object" ? forms(g[l], l) : null;
        if (f) term[l] = f;
      });
      out[k] = term;
    });
    return out;
  }
  var OPS = ["team", "projects", "chrs", "run"];
  function opsBlocks(given) {
    if (!Array.isArray(given)) return null;
    var out = [], used = {}, line2 = function(s) {
      return s.replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim();
    };
    var slug = function(s) {
      return s.replace(/^-+|-+$/g, "");
    };
    var own = 0;
    given.forEach(function(v) {
      if (typeof v === "string") {
        var k0 = v.trim().toLowerCase();
        if (OPS.indexOf(k0) >= 0 && !used[k0]) {
          used[k0] = 1;
          out.push(k0);
        }
        return;
      }
      if (!v || typeof v !== "object" || Array.isArray(v) || own >= 8) return;
      var g = v, name = typeof g.name === "string" ? line2(g.name).slice(0, 40).trim() : "";
      if (!name) return;
      var raw = typeof g.id === "string" && g.id.trim() ? g.id : name, base = slug(slug(raw.toLowerCase().replace(/[^a-z0-9]+/g, "-")).slice(0, 24)) || "block";
      var k = base, n2 = 2;
      while (used[k] || OPS.indexOf(k) >= 0 || k === "summary") {
        k = slug(base.slice(0, 20)) + "-" + n2;
        n2++;
      }
      used[k] = 1;
      own++;
      var b = { id: k, name: name };
      if (["workId", "personId"].indexOf(g.join) >= 0) {
        b.join = g.join;
        var col = typeof g.column === "string" ? line2(g.column).slice(0, 60) : "";
        if (col) b.column = col;
      }
      out.push(b);
    });
    return out;
  }

  // apps/bridge/src/carried/brand-names-words-colours.ts
  var names = {
    cutBrandNamesWordsColours: { rgbOf: rgbOf, contrast: contrast, darken: darken, colours: colours, coloursCss: coloursCss, rgbaOf: rgbaOf, emblem: emblem, basics: basics, companyWord: companyWord, plural: plural, terms: terms, opsBlocks: opsBlocks, OPS: OPS }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/brand-names-words-colours.ts", "carried": ["cutBrandNamesWordsColours"], "dropped": [], "where": [] });
})();
