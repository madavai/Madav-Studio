// Made by tools/bridge.mjs from apps/bridge/src/carried/shell-speak-rules.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/speak.ts
  var LANGUAGES = [["en", "English"], ["fr", "Fran\xE7ais"], ["es", "Espa\xF1ol"]];
  var LANGUAGE_AT = { fr: 1, es: 2 };
  function longDay(day, lang) {
    return day.toLocaleDateString({ fr: "fr-FR", es: "es-ES" }[lang] || "en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  function speaker(ways) {
    var LX = LANGUAGE_AT, now = ways.now;
    var MONS = { Jan: ["janv.", "ene"], Feb: ["f\xE9vr.", "feb"], Mar: ["mars", "mar"], Apr: ["avr.", "abr"], May: ["mai", "may"], Jun: ["juin", "jun"], Jul: ["juil.", "jul"], Aug: ["ao\xFBt", "ago"], Sep: ["sept.", "sep"], Oct: ["oct.", "oct"], Nov: ["nov.", "nov"], Dec: ["d\xE9c.", "dic"] };
    ["janvier enero", "f\xE9vrier febrero", "mars marzo", "avril abril", "mai mayo", "juin junio", "juillet julio", "ao\xFBt agosto", "septembre septiembre", "octobre octubre", "novembre noviembre", "d\xE9cembre diciembre"].forEach(function(x, i) {
      MONS["January February March April May June July August September October November December".split(" ")[i]] = x.split(" ");
    });
    var DICT = {}, SPOKEN = /* @__PURE__ */ Object.create(null);
    var WORDS = [], PATS = [], NT = 0;
    var TO = { fr: "\xE0", es: "a" };
    function TW(t, l) {
      return t && t.indexOf("{") >= 0 ? ways.words(t, l) : t;
    }
    var SAID = /\. (?=[A-Z\uE000-\uE0FF]|\d+ values? (?:of its filter|it leaves out) )/g;
    function tSaid(s) {
      if (s.length > 900 || s.search(SAID) < 0) return null;
      var out = [];
      return s.replace(SAID, ".\n").split("\n").every(function(x) {
        var t = tOne(x, 1);
        out.push(t);
        return t != null;
      }) ? out.join(" ") : null;
    }
    var MONTH1 = /^(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:uary|ruary|ch|il|e|y|ust|tember|ober|ember)?\b/;
    function tEnd(s, out) {
      out = out.replace(/([^.])\.\.(?!\.)/g, "$1.");
      return /^[A-Z]/.test(s) && /^[a-zà-ÿ]/.test(out) && (/\.$/.test(s) || !MONTH1.test(s)) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
    }
    var WHOSE = null;
    function inOwn(w, fn) {
      var was = WHOSE;
      WHOSE = w ? w() : null;
      try {
        return fn();
      } finally {
        WHOSE = was;
      }
    }
    var GIVEN = /^(?:Main|Standard|Your documents|(?:New|Blank|Untitled|My) (?:slide|slides|presentation|dashboard|folder|section|theme|data source|figures|view|shape)|Slide)(?: \d+)?$/;
    var ONLY = /^Only ([^:]+: .+?)(, whatever the page's filters say)?(\.?)$/, ONLYS = { fr: ["Seulement ", " : ", ", quels que soient les filtres de la page"], es: ["Solo ", ": ", ", digan lo que digan los filtros de la p\xE1gina"] };
    function mine2(v) {
      return !!WHOSE && (hers(v) || v.split(", ").some(function(_x, i, l) {
        return i > 0 && hers(l.slice(0, i).join(", ")) && hers(l.slice(i).join(", "));
      }));
    }
    function tOnly(s, depth) {
      var m = ONLY.exec(s), w = ONLYS[now()];
      if (!m || !w) return null;
      var parts = m[1].split(" \xB7 ").map(function(b) {
        var i = b.indexOf(": ");
        return i < 0 ? null : [b.slice(0, i), b.slice(i + 2)];
      });
      if (parts.some(function(p) {
        return !p;
      })) return null;
      if (s.search(SAID) >= 0 && !parts.every(function(p) {
        return p[1].search(SAID) < 0 || mine2(p[1]);
      })) return null;
      var say2 = function(x) {
        var t = tOne(x, depth + 1);
        return t == null ? x : t;
      };
      var val = function(v) {
        var n2 = /^([\d,]+) (months|chosen|(?:.+ )?values)$/.exec(v), l = v.split(", ").map(function(x) {
          return tOne(x, depth + 1);
        }), t;
        if (n2) return n2[1] + " " + { fr: ["mois", "choisis", "valeurs"], es: ["meses", "elegidos", "valores"] }[now()][n2[2] === "months" ? 0 : n2[2] === "chosen" ? 1 : 2];
        if (l.every(function(x) {
          return x != null;
        })) return l.join(", ");
        t = tOne(v, depth + 1);
        return t != null ? t : v.split(", ").map(say2).join(", ");
      };
      return w[0] + parts.map(function(p) {
        return say2(p[0]) + w[1] + (mine2(p[1]) ? p[1] : val(p[1]));
      }).join(" \xB7 ") + (m[2] ? w[2] : "") + m[3];
    }
    var PLACED = [], PLACES = "", AT = null;
    function inPlace(n2, fn) {
      var was = AT;
      AT = n2 && PLACES && n2.matches && n2.matches(PLACES) ? n2 : null;
      try {
        return fn();
      } finally {
        AT = was;
      }
    }
    function tPlaced(s, depth) {
      for (var i = 0, p, m; i < PLACED.length; i++) {
        p = PLACED[i];
        m = p[0].exec(s);
        if (!m || !AT.matches(p[2])) continue;
        return tEnd(s, inPlace(null, function() {
          return p[1][LX[now()] - 1].replace(/\$(\d)/g, function(_, n2) {
            var t = tOne(m[+n2], depth + 1);
            return t != null ? t : m[+n2];
          });
        }));
      }
      return null;
    }
    var HELD = /[\uE000-\uE0FF]/g, HOLDS = /^[\uE000-\uE0FF]$/, HEDGE = /^[“‘«("']+|[”’»)"'.,;:!?…]+$/g;
    function hers(x) {
      return !!WHOSE && (HOLDS.test(x) || WHOSE.has(x));
    }
    function named(x) {
      return WHOSE.has(x) && !(/ values$/.test(x) && WHOSE.has(x.slice(0, -7)));
    }
    function names2(s) {
      if (s.length > 900 || s.search(HELD) >= 0) return null;
      var w = s.split(" "), n2 = w.length, out = [], held = [], i = 0, j, x, y;
      if (n2 < 2) return null;
      for (; i < n2; i++) {
        for (j = Math.min(n2, i + 24); j > i + 1; j--) {
          x = w.slice(i, j).join(" ");
          y = named(x) ? x : x.replace(HEDGE, "");
          if (y.indexOf(" ") > 0 && named(y)) break;
        }
        if (j > i + 1 && held.length < 200) {
          out.push(x.replace(y, function() {
            return String.fromCharCode(57344 + held.push(y) - 1);
          }));
          i = j - 1;
        } else out.push(w[i]);
      }
      return held.length ? { s: out.join(" "), of: held } : null;
    }
    function tHeld(h) {
      var t = tOne(h.s);
      return t == null ? null : t.replace(HELD, function(c) {
        return h.of[c.charCodeAt(0) - 57344];
      });
    }
    function tOne(s, depth) {
      var here = AT ? tPlaced(s, depth || 0) : null;
      if (here != null) return here;
      if (hers(s)) return s;
      if (WHOSE) {
        var of = /^(.+) [^\sA-Za-z]*\d[^\sA-Za-z]*$/.exec(s);
        if (of && hers(of[1])) return s;
      }
      if (WHOSE) {
        var un = /^[^\sA-Za-z]*\d[^\sA-Za-z]* (.+)$/.exec(s);
        if (un && (HOLDS.test(un[1]) || named(un[1]))) return s;
      }
      if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
      if (WHOSE && !depth && s.indexOf(" ") > 0) {
        var held = names2(s);
        if (held) return tHeld(held);
      }
      if (!depth && SPOKEN[s] === 1) return null;
      depth = depth || 0;
      var only = s.charCodeAt(0) === 79 ? tOnly(s, depth) : null;
      if (only != null) return only;
      if (s.length > 170 && !long(s) || depth > 6) return depth ? null : tSaid(s);
      if (s.indexOf(" \xB7 ") > 0) {
        var any0 = false, bits = s.split(" \xB7 ").map(function(b) {
          var t = tOne(b, depth + 1);
          if (t != null) any0 = true;
          return t != null ? t : b;
        });
        if (any0 || !/\.$/.test(s)) return any0 ? bits.join(" \xB7 ") : null;
      }
      for (var i = 0; i < PATS.length; i++) {
        if (i === NT && s.search(SAID) >= 0) return depth ? null : tSaid(s);
        var m = PATS[i][0].exec(s);
        if (!m) continue;
        var f = PATS[i][1], ix = LX[now()] - 1, need = PATS[i][2];
        if (typeof f === "string" || need === "m") {
          var tpl = TW(typeof f === "string" ? f : f[ix], now()), one = tpl.replace(/m(\d)/g, function(_, n2) {
            return MONS[m[+n2]][ix];
          }).replace(/\$(\d)/g, function(_, n2) {
            return m[+n2];
          });
          return typeof f === "string" ? one.replace(" to ", " " + TO[now()] + " ") : /\.$/.test(s) ? tEnd(s, one) : one;
        }
        var any = false, all = true, out = TW(f[ix], now()).replace(/\$(\d)/g, function(_, n2, at2, fr9) {
          var c = m[+n2] == null ? "" : m[+n2], nm = need === "name", mine = need === "own" || need === +n2 || /«\s?$/.test(fr9.slice(0, at2)) && !/the template \S*$/.test(s.slice(0, s.indexOf(c))), inner = hers(c) ? c : mine && !GIVEN.test(c) ? null : nm || mine ? given(c) : depth >= 6 ? null : tOne(c, depth + 1);
          if (inner != null) any = true;
          else if (/[A-Za-z]{2}/.test(c)) all = false;
          return inner != null ? inner : c;
        });
        if (need === true && !any || need === "all" && !all) continue;
        return tEnd(s, out);
      }
      return /\.$/.test(s) && Object.prototype.hasOwnProperty.call(DICT, s.slice(0, -1)) ? DICT[s.slice(0, -1)] + "." : null;
    }
    function given(c) {
      var h = Object.prototype.hasOwnProperty, m = h.call(DICT, c) ? null : /^(My view)( \d+)$/.exec(c);
      return h.call(DICT, c) ? DICT[c] : m && h.call(DICT, m[1]) ? DICT[m[1]] + m[2] : null;
    }
    function long(s) {
      return !!AT && s.length <= 900 && s.indexOf(" \xB7 ") > 0;
    }
    function tFull(s) {
      var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), t = m[2] ? tOne(m[2]) : null;
      return t == null ? null : m[1] + t + m[3];
    }
    function speak1(w) {
      var t = TW(w[LX[now()]], now());
      DICT[TW(w[0], "en")] = t;
      SPOKEN[t] = 1;
    }
    function dictNow() {
      DICT = {};
      SPOKEN = /* @__PURE__ */ Object.create(null);
      SPN = 0;
      if (LX[now()]) WORDS.forEach(speak1);
    }
    var SPN = 0;
    function said(text) {
      var s = String(text);
      if (now() === "en" || SPOKEN[s] === 1) return s;
      if (++SPN > 6e3) {
        var l = {};
        Object.keys(DICT).forEach(function(k) {
          l[DICT[k]] = 1;
        });
        SPOKEN = Object.assign(/* @__PURE__ */ Object.create(null), l);
        SPN = 1;
      }
      SPOKEN[s] = 1;
      return s;
    }
    var BYL = {};
    function wordIn(text, l) {
      var s = String(text);
      if (!LX[l]) return s;
      if (!BYL[l]) {
        BYL[l] = {};
        WORDS.forEach(function(w) {
          BYL[l][TW(w[0], "en")] = TW(w[LX[l]], l);
        });
      }
      return Object.prototype.hasOwnProperty.call(BYL[l], s) ? BYL[l][s] : s;
    }
    function take(words, frames, nt, placed) {
      PLACED = placed || [];
      PLACES = PLACED.map(function(p) {
        return p[2];
      }).join(",");
      WORDS = words.concat(WORDS);
      PATS = frames.concat(PATS);
      NT = nt;
      BYL = {};
    }
    function more(l, frames) {
      l.forEach(function(w) {
        WORDS.push(w);
        if (LX[now()]) speak1(w);
      });
      if (frames) PATS = PATS.concat(frames);
      BYL = {};
    }
    function hover(s) {
      return s.length > 170 && s.search(SAID) < 0 && !Object.prototype.hasOwnProperty.call(DICT, s) ? null : tOne(s);
    }
    function skips(cur) {
      return cur.length > 170 && !long(cur) && cur.search(SAID) < 0 && !Object.prototype.hasOwnProperty.call(DICT, cur.trim());
    }
    return { take: take, more: more, again: dictNow, say: tFull, hover: hover, skips: skips, said: said, word: wordIn, given: function(x) {
      return GIVEN.test(x);
    }, own: inOwn, at: inPlace };
  }

  // apps/bridge/src/carried/shell-speak-rules.ts
  var names = { cutShellSpeakRules: { LANGUAGE_AT: LANGUAGE_AT, LANGUAGES: LANGUAGES, longDay: longDay, speaker: speaker } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/shell-speak-rules.ts", "carried": ["cutShellSpeakRules"], "dropped": [], "where": [] });
})();
