// Made by tools/bridge.mjs from apps/bridge/src/carried/register-descriptions.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(() => {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
    for (const name of Object.keys(offered)) {
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
      }
    }
    const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
    hang: for (const name of order) {
      if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
        throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
      }
      const steps = name.split(".");
      const last = steps.pop();
      let holder = shared;
      for (const [i, step] of steps.entries()) {
        const next = holder[step];
        if (!isHolder(next) && list.where.includes(name)) continue hang;
        if (!isHolder(next)) {
          throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
        }
        holder = next;
      }
      holder[last] = offered[name];
    }
  }

  // packages/ground-switchboard/src/register.ts
  function descriptions(ask) {
    var KINDS = ["controller", "driver", "follower", "ease", "when", "then", "block", "form", "dash", "deck", "look", "living", "phrase", "idea", "enter", "follow", "option", "out", "pace", "sticker"], LANGS = ["en", "fr", "es"];
    var BEATS = ["show", "hover", "press", "drag", "move", "set", "play", "wait"], ONS = ["slide", "dashboard", "slides"];
    var PHRASE_KEYS = ["by", "of", "in", "last", "target", "top", "mo", "skip", "num", "shape", "alias"];
    var FRAME_KEYS = ["mo", "rc", "ctl", "ctl0", "and", "sep", "libMo", "libRc", "libData", "why", "whyOn", "whyHas", "whyData", "tile", "tile0", "blkLead", "blkLead1", "blkFig", "blkFigT", "workSum", "workAvg", "workCount", "workRatio", "workIs", "workRows", "workRow", "workFrom", "workFrom0", "workF", "workF0", "workOwn", "remHalf", "remBig", "remRise", "remFall", "ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown", "ntBd", "ntBw", "ntBm", "ntBq", "ntBy", "ntCd", "ntCw", "ntCm", "ntCq", "ntCy", "ntQ", "ntW"];
    var SRC = { controller: "controllers", driver: "drivers", follower: "followers", ease: "eases", when: "whens", then: "thens", block: "blocks", form: "forms", dash: "dash", deck: "deck", look: "looks", living: "livings", phrase: "phrases", idea: "ideas", enter: "enters", follow: "follows", option: "options", out: "outs", pace: "paces", sticker: "stickers" };
    var ID = /^[a-z]+:[a-z0-9-]{1,30}$/, ACT = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STEP = /^[A-Za-z0-9-]{1,12}$/;
    var THING = { shape: "block:shape", text: "block:text", pic: "block:pic", icon: "block:icon", table: "block:table", chart: "block:chart", ctl: "block:ctl", logo: "block:logo", blk: "block:blk" };
    var DATA_KINDS = ["controller", "form", "dash", "living"];
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function text(t, n) {
      return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
    }
    var GALS = ["steps", "controllers"];
    function clean(d, data) {
      if (!isObj(d) || typeof d.id !== "string" || !ID.test(d.id)) return null;
      var kind = d.id.split(":")[0];
      if (KINDS.indexOf(kind) < 0 || d.kind != null && d.kind !== kind) return null;
      var out = { id: d.id, kind, words: {} }, w = isObj(d.words) ? d.words : {}, ok = true;
      LANGS.forEach(function(l) {
        var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 80);
        if (!name) {
          ok = false;
          return;
        }
        out.words[l] = { name, syn: (Array.isArray(x.syn) ? x.syn : []).map(function(s) {
          return text(s, 40);
        }).filter(Boolean).slice(0, 12), say: text(x.say, 120) || name.toLowerCase() };
        if (text(x.sayd, 120)) out.words[l].sayd = text(x.sayd, 120);
        if (text(x.line, 140)) out.words[l].line = text(x.line, 140);
      });
      if (!ok) return null;
      var dk = isObj(data) ? data : null, isData = function(k) {
        return typeof k === "string" && (!dk || Object.prototype.hasOwnProperty.call(dk, k));
      };
      if (isObj(d.needs)) {
        var n = {}, a = (Array.isArray(d.needs.data) ? d.needs.data : []).filter(isData), b = (Array.isArray(d.needs.any) ? d.needs.any : []).filter(isData);
        var th = (Array.isArray(d.needs.thing) ? d.needs.thing : []).filter(function(t) {
          return t === "*" || typeof t === "string" && /^block:[a-z0-9-]+$/.test(t);
        });
        if (a.length) n.data = a.slice(0, 6);
        if (b.length) n.any = b.slice(0, 6);
        if (th.length) n.thing = th.slice(0, 12);
        if (n.data || n.any || n.thing) out.needs = n;
      }
      var acts = (Array.isArray(d.acts) ? d.acts : []).filter(function(x) {
        return typeof x === "string" && ACT.test(x);
      }).slice(0, 12);
      if (acts.length) out.acts = acts;
      var of = Math.round(+d.offer);
      if (of > 0) out.offer = Math.min(3, of);
      var pv = isObj(d.preview) ? d.preview : {}, beats = (Array.isArray(pv.beats) ? pv.beats : []).filter(function(x) {
        return isObj(x) && BEATS.indexOf(x.a) >= 0;
      }).slice(0, 12).map(function(x) {
        var o = { t: Math.max(0, Math.min(2e4, Math.round(+x.t || 0))), a: x.a };
        if (typeof x.v === "number" && isFinite(x.v)) o.v = x.v;
        else if (typeof x.v === "string" && text(x.v, 30)) o.v = text(x.v, 30);
        return o;
      });
      out.preview = { on: ONS.indexOf(pv.on) >= 0 ? pv.on : "slide", beats: beats.length ? beats : [{ t: 0, a: "show" }] };
      if (typeof d.step === "string" && STEP.test(d.step)) out.step = d.step;
      if (isObj(d.set)) {
        var st = {};
        Object.keys(d.set).slice(0, 6).forEach(function(k) {
          var v = d.set[k];
          if (!/^[a-z][a-z0-9]{0,11}$/.test(k)) return;
          if (typeof v === "boolean" || typeof v === "number" && isFinite(v)) st[k] = v;
          else if (text(v, 40)) st[k] = text(v, 40);
        });
        if (Object.keys(st).length) out.set = st;
      }
      if (GALS.indexOf(d.gal) >= 0) out.gal = d.gal;
      return out;
    }
    function cleanAll(raw) {
      raw = isObj(raw) ? raw : {};
      var frames = {}, data = {}, caps = [], seen = {};
      LANGS.forEach(function(l) {
        var f = isObj(raw.frames) && isObj(raw.frames[l]) ? raw.frames[l] : {};
        frames[l] = {};
        FRAME_KEYS.forEach(function(k) {
          frames[l][k] = typeof f[k] === "string" ? f[k].replace(/[\u0000-\u001f<>]/g, "").slice(0, 120) : "";
        });
      });
      Object.keys(isObj(raw.data) ? raw.data : {}).forEach(function(k) {
        var x = raw.data[k];
        if (!/^[a-z]{1,20}$/.test(k) || !isObj(x)) return;
        var o = { w: Math.max(0, Math.min(9, Math.round(+x.w || 0))) };
        LANGS.forEach(function(l) {
          o[l] = text(x[l], 60) || k;
        });
        data[k] = o;
      });
      (Array.isArray(raw.caps) ? raw.caps : []).forEach(function(d) {
        var c = clean(d, data);
        if (c && !seen[c.id]) {
          seen[c.id] = 1;
          caps.push(c);
        }
      });
      var phrase = {};
      LANGS.forEach(function(l) {
        var f = isObj(raw.phrase) && isObj(raw.phrase[l]) ? raw.phrase[l] : {};
        phrase[l] = {};
        PHRASE_KEYS.forEach(function(k) {
          phrase[l][k] = (Array.isArray(f[k]) ? f[k] : []).map(function(x) {
            return text(x, 30);
          }).filter(Boolean).slice(0, 40);
        });
      });
      return { frames, data, caps, phrase };
    }
    function whole(raw) {
      var W = ask.words();
      return isObj(raw) ? Object.assign({ frames: W.REGISTER_FRAMES, data: W.REGISTER_DATA, phrase: W.REGISTER_PHRASE }, raw) : raw;
    }
    function take(raw) {
      made.reg = cleanAll(whole(raw));
      var core = ask.core();
      if (core && core.take) core.take(isObj(raw) ? raw.core : null);
      return made.reg;
    }
    function R(reg) {
      return reg || made.reg || cleanAll({});
    }
    function byId(reg) {
      var m = {};
      R(reg).caps.forEach(function(c) {
        m[c.id] = c;
      });
      return m;
    }
    function expected(src) {
      src = isObj(src) ? src : {};
      var out = [];
      KINDS.forEach(function(k) {
        (Array.isArray(src[SRC[k]]) ? src[SRC[k]] : []).forEach(function(x) {
          var id = k + ":" + x;
          if (out.indexOf(id) < 0) out.push(id);
        });
      });
      return out;
    }
    function guard(reg, src) {
      var want = expected(src), have = R(reg).caps.map(function(c) {
        return c.id;
      });
      return { none: want.filter(function(id) {
        return have.indexOf(id) < 0;
      }), stray: have.filter(function(id) {
        return want.indexOf(id) < 0;
      }) };
    }
    function words(id, lang, reg) {
      var c = byId(reg)[id];
      return c ? c.words[LANGS.indexOf(lang) >= 0 ? lang : "en"] : null;
    }
    var made = { GALS, KINDS, DATA: DATA_KINDS, BEATS, SRC, LANGS, THING, reg: null, clean, cleanAll, take, expected, guard, words };
    return made;
  }

  // apps/bridge/src/carried/register-descriptions.ts
  var names = { cutRegisterDescriptions: { descriptions } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/register-descriptions.ts", "carried": ["cutRegisterDescriptions"], "dropped": [], "where": [] });
})();
