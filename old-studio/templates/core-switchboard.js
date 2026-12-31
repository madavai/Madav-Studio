// Made by tools/bridge.mjs from apps/bridge/src/carried/core-switchboard.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-switchboard/src/core.ts
  function switchboard(ask) {
    var SURFACES = ["slides", "dashboards", "data"], PAGES = ["slide", "theme", "end", "dash", "data"], LANGS = ["en", "fr", "es"], NEW_DAYS = 60;
    var ID = /^[a-z][a-z0-9-]{0,29}$/, CAP = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STATE = /^(on|none|later|later:[A-Za-z0-9-]{1,12})$/, DAY = /^\d{4}-\d{2}-\d{2}$/, PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]{1,400}$/;
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function text(t, n) {
      return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
    }
    function copy(v) {
      return JSON.parse(JSON.stringify(v));
    }
    function cleanRow(r) {
      if (!isObj(r) || typeof r.id !== "string" || !ID.test(r.id)) return null;
      var out = { id: r.id, group: typeof r.group === "string" && ID.test(r.group) ? r.group : "", icon: [], words: {}, caps: [] }, ok = true, w = isObj(r.words) ? r.words : {};
      (Array.isArray(r.icon) ? r.icon : []).slice(0, 8).forEach(function(d) {
        if (typeof d === "string" && PATH.test(d)) out.icon.push(d);
      });
      LANGS.forEach(function(l) {
        var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 40);
        if (!name) {
          ok = false;
          return;
        }
        out.words[l] = { name: name, line: text(x.line, 100) };
      });
      if (!ok || !out.group) return null;
      (Array.isArray(r.caps) ? r.caps : []).forEach(function(c) {
        if (typeof c === "string" && CAP.test(c) && out.caps.indexOf(c) < 0) out.caps.push(c);
      });
      SURFACES.forEach(function(s) {
        out[s] = typeof r[s] === "string" && STATE.test(r[s]) ? r[s] : "none";
      });
      var n = Math.round(+r.rail);
      if (n >= 1 && n <= 40 && typeof r.tool === "string" && ID.test(r.tool)) {
        out.tool = r.tool;
        out.rail = n;
        out.at = (Array.isArray(r.at) ? r.at : []).filter(function(k, i, a) {
          return PAGES.indexOf(k) >= 0 && a.indexOf(k) === i;
        });
      }
      if (typeof r.since === "string" && DAY.test(r.since)) out.since = r.since;
      var oa = SURFACES.filter(function(x) {
        return Array.isArray(r.offAt) && r.offAt.indexOf(x) >= 0;
      });
      if (oa.length) out.offAt = oa;
      var sc = ask.cleanSect(r.sect, r.id, out);
      if (sc) out.sect = sc;
      return out;
    }
    function cleanAll(raw) {
      raw = isObj(raw) ? raw : {};
      var groups2 = [], rows2 = [], sects = [], seen = {}, gs = {}, ss = {};
      (Array.isArray(raw.groups) ? raw.groups : []).forEach(function(g) {
        if (!isObj(g) || typeof g.id !== "string" || !ID.test(g.id) || gs[g.id]) return;
        var w = {}, x = isObj(g.words) ? g.words : {};
        LANGS.forEach(function(l) {
          w[l] = text(x[l], 60) || text(x.en, 60) || g.id;
        });
        gs[g.id] = 1;
        groups2.push({ id: g.id, words: w });
      });
      (Array.isArray(raw.sects) ? raw.sects : []).forEach(function(s) {
        var c = ask.cleanSect(s, isObj(s) ? s.id : "", null);
        if (c && !ss[c.id]) {
          ss[c.id] = 1;
          sects.push(c);
        }
      });
      (Array.isArray(raw.rows) ? raw.rows : []).forEach(function(r) {
        var c = cleanRow(r);
        if (c && !seen[c.id] && gs[c.group]) {
          seen[c.id] = 1;
          if (c.sect && ss[c.id]) delete c.sect;
          rows2.push(c);
        }
      });
      return { groups: groups2, rows: rows2, sects: sects };
    }
    function take(raw) {
      made.tab = cleanAll(raw);
      return made.tab;
    }
    function T(tab) {
      return tab || made.tab || cleanAll({});
    }
    function rows(tab) {
      return T(tab).rows;
    }
    function groups(tab) {
      return T(tab).groups;
    }
    var IX = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function row(id, tab) {
      var l = rows(tab), ix = IX ? IX.get(l) : null;
      if (ix && ix.n === l.length) return Object.prototype.hasOwnProperty.call(ix.m, id) ? ix.m[id] : null;
      if (IX) {
        var m = /* @__PURE__ */ Object.create(null);
        for (var j = l.length - 1; j >= 0; j--) m[l[j].id] = l[j];
        IX.set(l, { m: m, n: l.length });
        return id in m ? m[id] : null;
      }
      for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
      return null;
    }
    function surface(where) {
      return where === "data" ? "data" : where === "dash" || where === "dashboards" ? "dashboards" : "slides";
    }
    function state(id, where, tab) {
      var r = row(id, tab), v = r ? r[surface(where)] : "none", i = v.indexOf(":");
      return { is: i < 0 ? v : v.slice(0, i), step: i < 0 ? "" : v.slice(i + 1) };
    }
    function built(id, where, tab) {
      var r = row(id, tab);
      if (!r) return false;
      if (state(id, where, tab).is !== "on") return false;
      return !(r.at && PAGES.indexOf(where) >= 0 && r.at.indexOf(where) < 0);
    }
    function can(id, s, tab) {
      return state(id, s, tab).is === "on";
    }
    function clean(given) {
      var out = {}, n = 0;
      if (!isObj(given)) return out;
      Object.keys(given).sort().forEach(function(k) {
        if (!ID.test(k) || n >= 80) return;
        var v = given[k], l = SURFACES.filter(function(s) {
          return Array.isArray(v) && v.indexOf(s) >= 0;
        });
        if (l.length) {
          out[k] = l;
          n++;
        }
      });
      return out;
    }
    function now() {
      var c = ask.company(), a = c && c.admin;
      return !!a && typeof a === "object" && !Array.isArray(a) ? a : {};
    }
    function startsOff(id, s, tab) {
      var r = row(id, tab);
      return !!(r && r.offAt && r.offAt.indexOf(s) >= 0);
    }
    function off(id, s, sw, tab) {
      s = surface(s);
      var l = (sw || now())[id];
      return (Array.isArray(l) && l.indexOf(s) >= 0) !== startsOff(id, s, tab);
    }
    function set(sw, id, s, on, tab) {
      var out = clean(sw), l;
      s = surface(s);
      if (!ID.test(String(id))) return out;
      l = (out[id] || []).filter(function(x) {
        return x !== s;
      });
      if (!on !== startsOff(id, s, tab)) l.push(s);
      l = SURFACES.filter(function(x) {
        return l.indexOf(x) >= 0;
      });
      if (l.length) out[id] = l;
      else delete out[id];
      return clean(out);
    }
    function allowed(id, where, sw, tab) {
      return built(id, where, tab) && !off(id, where, sw, tab);
    }
    function rail(kind, sw, tab) {
      kind = PAGES.indexOf(kind) >= 0 ? kind : "slide";
      return rows(tab).filter(function(r) {
        return r.rail;
      }).sort(function(a, b) {
        return a.rail - b.rail;
      }).map(function(r) {
        return { id: r.id, k: r.tool, on: allowed(r.id, kind, sw, tab) };
      });
    }
    function of(capId, tab) {
      var l = rows(tab), kind = String(capId).split(":")[0], i, hit = "";
      for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(capId) >= 0) return l[i].id;
      for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(kind + ":*") >= 0) {
        hit = l[i].id;
        break;
      }
      return hit;
    }
    function guard(reg, tab) {
      var l = rows(tab), ids = (reg && reg.caps || []).map(function(c) {
        return c.id;
      }), none = [], twice = [], stray = [];
      ids.forEach(function(id) {
        var kind = id.split(":")[0], exact = l.filter(function(r) {
          return r.caps.indexOf(id) >= 0;
        }), wild = l.filter(function(r) {
          return r.caps.indexOf(kind + ":*") >= 0;
        });
        if (exact.length > 1 || !exact.length && wild.length > 1) twice.push(id);
        else if (!exact.length && !wild.length) none.push(id);
      });
      l.forEach(function(r) {
        r.caps.forEach(function(c) {
          var k = c.split(":"), hit = k[1] === "*" ? ids.some(function(id) {
            return id.split(":")[0] === k[0];
          }) : ids.indexOf(c) >= 0;
          if (!hit) stray.push(r.id + " " + c);
        });
      });
      return { none: none, twice: twice, stray: stray };
    }
    function shows(id, s, sw, tab) {
      return built(id, s, tab) && !(can(id, s, tab) && off(id, s, sw, tab));
    }
    function differs(id, sw, tab) {
      var a = shows(id, "slides", sw, tab), b = shows(id, "dashboards", sw, tab);
      return a !== b || state(id, "data", tab).is !== "none" && shows(id, "data", sw, tab) !== a;
    }
    function days(d) {
      var m = DAY.test(String(d)) ? String(d).split("-") : null;
      if (!m) return NaN;
      var y = +m[0], mo = +m[1], dd = +m[2];
      if (mo < 1 || mo > 12 || dd < 1 || dd > 31) return NaN;
      y -= mo <= 2 ? 1 : 0;
      var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (mo + (mo > 2 ? -3 : 9)) + 2) / 5) + dd - 1, doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
      return era * 146097 + doe;
    }
    function isNew(r, today) {
      var a = days(r && r.since), b = days(today);
      return a === a && b === b && b >= a && b - a <= NEW_DAYS;
    }
    function find(q, lang, tab) {
      var words = text(String(q == null ? "" : q), 60).toLowerCase().split(" ").filter(Boolean), L = LANGS.indexOf(lang) >= 0 ? lang : "en";
      return rows(tab).filter(function(r) {
        var hay = (r.words[L].name + " " + r.words[L].line + " " + r.words.en.name).toLowerCase();
        return words.every(function(w) {
          return hay.indexOf(w) >= 0;
        });
      });
    }
    var made = {
      SURFACES: SURFACES,
      PAGES: PAGES,
      NEW_DAYS: NEW_DAYS,
      tab: null,
      cleanRow: cleanRow,
      cleanAll: cleanAll,
      take: take,
      rows: rows,
      row: row,
      groups: groups,
      surface: surface,
      state: state,
      built: built,
      can: can,
      clean: clean,
      now: now,
      off: off,
      set: set,
      allowed: allowed,
      rail: rail,
      of: of,
      guard: guard,
      differs: differs,
      isNew: isNew,
      find: find,
      copy: copy
    };
    return made;
  }

  // apps/bridge/src/carried/core-switchboard.ts
  var names = { cutCoreSwitchboard: { switchboard: switchboard } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/core-switchboard.ts", "carried": ["cutCoreSwitchboard"], "dropped": [], "where": [] });
})();
