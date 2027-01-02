// Made by tools/bridge.mjs from apps/bridge/src/carried/shell-keeping-rules.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-access/src/shared-who-reads.ts
  function byGroups(ro) {
    return ro.by === "groups";
  }
  function until(ro) {
    return byGroups(ro) || ro.others === "viewer" ? "viewer" : "editor";
  }
  function storeSaid(j) {
    var e = j && j.ok && typeof j.you === "string" ? j.you.trim().toLowerCase() : "";
    return { you: e, role: j && j.ok && (j.role === "editor" || j.role === "viewer") ? j.role : "" };
  }
  function signInSaid(j) {
    return j && typeof j.email === "string" ? j.email.trim().toLowerCase() : "";
  }
  function letters(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function(b) {
      return (b < 16 ? "0" : "") + b.toString(16);
    }).join("");
  }
  function byLists(ro, mark, was) {
    return (ro.editors || []).indexOf(mark) >= 0 ? "editor" : (ro.viewers || []).indexOf(mark) >= 0 ? "viewer" : was;
  }
  function another(was, mark) {
    return !!was && was !== mark;
  }
  function offline(name) {
    return name.indexOf("portal-") === 0;
  }
  function told(who, ro) {
    return { role: who.role, name: who.name, known: who.known, on: !!ro.on };
  }
  var whoReads = Object.freeze({ byGroups: byGroups, until: until, storeSaid: storeSaid, signInSaid: signInSaid, letters: letters, byLists: byLists, another: another, offline: offline, told: told });

  // packages/ground-door/src/shared-trail-changes.ts
  function trailLines(most) {
    function counts(t) {
      return t && typeof t.what === "string" && typeof t.at === "string";
    }
    function known(t) {
      var s = t.at + "|" + t.what + "|" + (t.page || ""), h = 5381, i;
      for (i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
      t.id = "t" + h.toString(36) + s.length.toString(36);
      return t;
    }
    function kept(list) {
      return list.filter(counts).slice(0, most).map(known);
    }
    function clean2(v) {
      var seen = {};
      return (Array.isArray(v) ? v : []).filter(counts).map(known).filter(function(t) {
        return !seen[t.id] && (seen[t.id] = 1);
      }).sort(function(a, b) {
        return a.at < b.at ? 1 : a.at > b.at ? -1 : 0;
      }).slice(0, most);
    }
    function without(trails, t) {
      return trails.filter(function(x) {
        return x.id !== t.id;
      });
    }
    return { known: known, kept: kept, clean: clean2, without: without };
  }

  // packages/ground-keeping/src/documents-backup.ts
  function workBackup(ask) {
    var OURS = /^(portal\.|portal-)/;
    function keys() {
      var out = [];
      try {
        for (var i = 0; i < ask.small().length; i++) {
          var k = ask.small().key(i);
          if (OURS.test(k) && k !== "portal-normal") out.push(k);
        }
      } catch (e) {
      }
      return out.sort();
    }
    function held() {
      var local = {};
      keys().forEach(function(k) {
        local[k] = ask.small().getItem(k);
      });
      return local;
    }
    function form(app, local, kept) {
      return { kind: "portal.backup", v: 1, when: ask.now(), app: app, local: local, kept: kept };
    }
    function fileName(stem) {
      return stem + "-backup-" + ask.now().slice(0, 10) + ".json";
    }
    function count(doc) {
      function arr(k) {
        try {
          var a = JSON.parse(doc.local[k] || "[]");
          return Array.isArray(a) ? a.length : 0;
        } catch (e) {
          return 0;
        }
      }
      function keysOf(k) {
        try {
          var a = JSON.parse(doc.local[k] || "{}");
          return a && typeof a === "object" ? Object.keys(a).length : 0;
        } catch (e) {
          return 0;
        }
      }
      function co(k) {
        return k.indexOf("company|") === 0 || k === "company";
      }
      var up = Object.keys(doc.kept).filter(function(k) {
        return k.indexOf("page:") !== 0 && !co(k);
      }).length;
      return [["Design themes", doc.local["portal.company"] || Object.keys(doc.kept).some(co) ? 1 : 0], ["Uploaded files", up], ["Pages from files", Object.keys(doc.kept).filter(function(k) {
        return k.indexOf("page:") === 0;
      }).length], ["Sections of your own", doc.head ? doc.head.sections.own.length : 0], ["Slides of your own", arr("portal.slides")], ["Pages with KPIs arranged", keysOf("portal.widgets")], ["Saved filters", keysOf("portal.saved-filters")], ["Actions and decisions", arr("portal.actions")]];
    }
    function read2(text) {
      var doc = null;
      try {
        doc = JSON.parse(text);
      } catch (e) {
      }
      var way = ask.apart(), parts = way ? way(doc) : null, ok;
      if (parts) {
        doc = { kind: doc.kind, when: parts.when, local: parts.local, kept: parts.kept, head: parts.head };
        ok = true;
      } else ok = !way && doc && (doc.kind === "portal.backup" || doc.kind === "dtc-backup") && doc.local && typeof doc.local === "object" && !Array.isArray(doc.local) && doc.kept && typeof doc.kept === "object" && !Array.isArray(doc.kept);
      if (ok) {
        var L = {};
        Object.keys(doc.local).forEach(function(k) {
          var n = ask.renamed(k);
          if (OURS.test(n) && typeof doc.local[k] === "string" && (!(n in L) || k === n)) L[n] = doc.local[k];
        });
        doc.local = L;
      }
      return { doc: doc, ok: !!ok };
    }
    return { keys: keys, held: held, form: form, fileName: fileName, count: count, read: read2 };
  }

  // packages/ground-keeping/src/drive-work-saved-continued.ts
  function driveWork(ask) {
    var KEY = "portal.drive-keep", MAIN = "workspace.json", FOLDER = "application/vnd.google-apps.folder";
    function kept() {
      var v = null;
      try {
        v = JSON.parse(ask.small().getItem(KEY) || "null");
      } catch (e) {
      }
      v = v && typeof v === "object" && !Array.isArray(v) ? v : {};
      if (!/^[a-z0-9]{8,16}$/.test(v.device || "")) v.device = (ask.chance().toString(36).slice(2) + ask.chance().toString(36).slice(2)).replace(/[^a-z0-9]/g, "").slice(0, 12);
      return v;
    }
    function keep(v) {
      try {
        ask.small().setItem(KEY, JSON.stringify(v));
      } catch (e) {
      }
    }
    function body(meta, text) {
      var b = "madav" + ask.chance().toString(36).slice(2);
      return { type: "multipart/related; boundary=" + b, text: "--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(meta) + "\r\n--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + text + "\r\n--" + b + "--" };
    }
    function refused(status, ok) {
      return status === 401 ? "again" : status === 404 ? "gone" : ok ? "" : "net";
    }
    function why(text) {
      return /storageQuotaExceeded|quotaExceeded/.test(text) ? "full" : /rateLimit|userRateLimit/.test(text) ? "net" : "again";
    }
    function lost(status, ok) {
      return status === 404 || status === 403 ? "gone" : status === 401 ? "again" : ok ? "" : "net";
    }
    function folderName(product) {
      return (product || "Madav") + " work";
    }
    function folderAsk(name) {
      return "name='" + name.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "' and mimeType='" + FOLDER + "' and trashed=false";
    }
    function listAsk(folder) {
      return "'" + folder + "' in parents and trashed=false";
    }
    function holds(folder, files) {
      var names2 = {};
      files.forEach(function(f) {
        if (f && f.name && !f.trashed && !names2[f.name]) names2[f.name] = f;
      });
      var m = names2[MAIN], p = m && m.appProperties || {};
      return { folder: folder, names: names2, main: m || null, there: m ? { device: p.device || "", label: p.label || "", when: ask.read(m.modifiedTime) || 0 } : null };
    }
    function needed(main) {
      var need = [];
      ["datasets", "files"].forEach(function(g) {
        Object.keys(main[g] || {}).forEach(function(k) {
          var r = main[g][k];
          if (r && r.part && need.indexOf(r.part) < 0) need.push(r.part);
        });
      });
      return need;
    }
    function signs(parts) {
      var sent = { main: "x" };
      parts.forEach(function(p) {
        sent[p.name] = p.hash;
      });
      return sent;
    }
    return { MAIN: MAIN, FOLDER: FOLDER, kept: kept, keep: keep, body: body, refused: refused, why: why, lost: lost, folderName: folderName, folderAsk: folderAsk, listAsk: listAsk, holds: holds, needed: needed, signs: signs };
  }

  // packages/ground-keeping/src/mine-own-work-carried.ts
  function ownWorkCarried(ask) {
    var REC = "portal.mine";
    function kept(k) {
      return {
        read: function() {
          try {
            var v = JSON.parse(ask.small().getItem(k) || "null");
            return v && typeof v === "object" ? v : null;
          } catch (e) {
            return null;
          }
        },
        write: function(v) {
          try {
            ask.small().setItem(k, JSON.stringify(v));
          } catch (e) {
            ask.say("This browser has no room left: your work is kept in your store only.");
          }
        }
      };
    }
    function sources() {
      var get = ask.kept(), KP = ask.keeps(), out = {}, l = [];
      try {
        l = ask.pages().filter(function(p) {
          return KP ? KP.typed(p) : !p.file || /^(Typed|Pasted) figures/.test(p.file);
        });
      } catch (e) {
        l = [];
      }
      if (!get || !l.length) return Promise.resolve(null);
      return Promise.all(l.map(function(p) {
        return get("page:" + p.id).then(function(r) {
          if (r && r.data) {
            out[p.id] = { at: String(p.when || ""), title: p.title, file: p.file || "", data: r.data };
            if (KP && KP.older(p)) out[p.id].aside = String(p.aside);
          }
        }, function() {
        });
      })).then(function() {
        return Object.keys(out).length ? out : null;
      });
    }
    function stampOk(t) {
      return /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(String(t || ""));
    }
    function sign(s) {
      var h = 5381;
      s = String(s || "");
      for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
      return s.length + "." + h.toString(36);
    }
    function rec() {
      try {
        var r = JSON.parse(ask.small().getItem(REC) || "null");
        return r && typeof r === "object" && r.you === ask.you() && r.k && typeof r.k === "object" ? r : { you: ask.you(), k: {} };
      } catch (e) {
        return { you: ask.you(), k: {} };
      }
    }
    function keep(r) {
      try {
        ask.small().setItem(REC, JSON.stringify(r));
      } catch (e) {
      }
    }
    function turn(was, text, at, takes) {
      var sig = sign(text), here2 = !was ? !!text : sig !== was.sig;
      if (here2) return { act: "send", sig: sig };
      return { act: !at || was && was.at === at || !takes ? "" : "take", sig: sig };
    }
    function sent(v, was) {
      return { v: v, base: was ? was.at : "" };
    }
    function refused(j) {
      return j && j.status === 413 ? "Some of your own work is too large for your store: it stays in this browser." : "";
    }
    function holds(j, txt, sig) {
      return { at: j.at, sig: sig == null ? sign(txt(j.v)) : sig };
    }
    return { REC: REC, kept: kept, sources: sources, stampOk: stampOk, sign: sign, rec: rec, keep: keep, turn: turn, sent: sent, refused: refused, holds: holds };
  }

  // packages/ground-keeping/src/shared-store.ts
  function sharedStore(ask) {
    var GONE = "portal.actions-gone", AT = "/api/store";
    function mark(a) {
      return JSON.stringify([a.kind, a.text, a.who, a.due, a.done]);
    }
    function marks(acts) {
      var was = {};
      acts.forEach(function(a) {
        was[a.id] = mark(a);
      });
      return was;
    }
    function gone() {
      try {
        var g = JSON.parse(ask.small().getItem(GONE) || "{}");
        return g && typeof g === "object" && !Array.isArray(g) ? g : {};
      } catch (e) {
        return {};
      }
    }
    function keepGone(g) {
      try {
        var ids = Object.keys(g).sort(function(x, y) {
          return g[x] < g[y] ? 1 : -1;
        }).slice(0, 600), g2 = {};
        ids.forEach(function(id) {
          g2[id] = g[id];
        });
        ask.small().setItem(GONE, JSON.stringify(g2));
      } catch (e) {
      }
    }
    function takeGone(g) {
      try {
        if (g && typeof g === "object") ask.small().setItem(GONE, JSON.stringify(g));
      } catch (e) {
      }
    }
    function stamp(acts, was, unsent, now) {
      var have = {}, g = gone(), any = false;
      acts.forEach(function(a) {
        have[a.id] = 1;
        if (was[a.id] !== mark(a)) {
          a.ch = now;
          unsent.a[a.id] = 1;
        }
      });
      Object.keys(was).forEach(function(id) {
        if (!have[id]) {
          g[id] = now;
          unsent.g[id] = 1;
          delete unsent.a[id];
          any = true;
        }
      });
      if (any) keepGone(g);
    }
    function join(j, acts, unsent, trails) {
      var by = {}, went = j.gone && typeof j.gone === "object" ? j.gone : {}, g = gone();
      acts.forEach(function(a, i) {
        by[a.id] = i;
      });
      ask.tidy(j.actions).forEach(function(a) {
        var i = by[a.id];
        if (i === void 0) {
          acts.unshift(a);
          return;
        }
        if (unsent.a[a.id] && (acts[i].ch || "") > (a.ch || "")) return;
        acts[i] = a;
      });
      Object.keys(went).forEach(function(id) {
        var t = String(went[id] || "");
        g[id] = t;
        acts = acts.filter(function(a) {
          return a.id !== id || unsent.a[id] && (a.ch || "") > t;
        });
      });
      return { acts: acts, gone: g, trail: (Array.isArray(j.trail) ? j.trail : []).concat(trails) };
    }
    function tidyTrail(list) {
      var seen = {};
      return list.filter(function(t) {
        if (!t || typeof t.what !== "string" || typeof t.at !== "string") return false;
        var k = t.at + "|" + t.what + "|" + (t.page || "");
        if (seen[k]) return false;
        seen[k] = 1;
        return true;
      }).sort(function(a, b) {
        return a.at < b.at ? 1 : a.at > b.at ? -1 : 0;
      }).slice(0, ask.most).map(ask.known);
    }
    function send(reads, objects, at, out, acts, trails) {
      var url = AT;
      if (reads || objects && at && !(out.t.length || Object.keys(out.a).length || Object.keys(out.g).length)) {
        if (objects && at) url += "?since=" + encodeURIComponent(at);
        return { url: url, how: { credentials: "same-origin" } };
      }
      var g = gone(), body;
      if (objects && at) {
        var gg = {};
        Object.keys(out.g).forEach(function(id) {
          if (g[id]) gg[id] = g[id];
        });
        body = { actions: acts.filter(function(a) {
          return out.a[a.id];
        }), gone: gg, trail: out.t, since: at };
      } else body = { actions: acts, gone: g, trail: trails };
      return { url: url, how: { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } };
    }
    function takeBack(out, unsent) {
      Object.keys(out.a).forEach(function(id) {
        unsent.a[id] = 1;
      });
      Object.keys(out.g).forEach(function(id) {
        unsent.g[id] = 1;
      });
      unsent.t = out.t.concat(unsent.t);
    }
    function olderAt(acts) {
      var last = acts.reduce(function(m, a) {
        var k = a.ch && a.ch + "|" + a.id;
        return k && (!m || k < m) ? k : m;
      }, "");
      return AT + (last ? "?before=" + encodeURIComponent(last) : "");
    }
    function older(list, acts) {
      var have = {};
      acts.forEach(function(a) {
        have[a.id] = 1;
      });
      ask.tidy(list).forEach(function(a) {
        if (!have[a.id]) acts.push(a);
      });
    }
    var NO = { 401: "Your sign-in has run out: sign in again to share your changes.", 403: "Only an editor changes what everyone sees: your change is kept in this browser only." }, NO_ELSE = "The shared store did not keep your change: it is kept in this browser only.";
    function refusal(status, on) {
      return !NO[status] && status !== 503 && status !== 413 && !on ? "" : NO[status] || NO_ELSE;
    }
    return { marks: marks, keepGone: keepGone, takeGone: takeGone, stamp: stamp, join: join, tidyTrail: tidyTrail, send: send, takeBack: takeBack, olderAt: olderAt, older: older, refusal: refusal };
  }

  // packages/ground-keeping/src/settings-kept-record-counts.ts
  function countsAsChange(f, ask) {
    return function() {
      var r = f.apply(ask.home(), arguments);
      if (r && r.then) r.then(ask.told(), function() {
      });
      return r;
    };
  }

  // packages/ground-keeping/src/slides-database-read-written.ts
  function slidesKept(ask) {
    var PIC = String.fromCharCode(1) + "pic:", keys = typeof Map === "function" ? /* @__PURE__ */ new Map() : null;
    function parse(raw) {
      var d = null;
      try {
        d = typeof raw === "string" ? JSON.parse(raw || "null") : raw;
      } catch (e) {
      }
      return ask.clean(d) || { v: 1, slides: {} };
    }
    function picKey(v) {
      var k = keys ? keys.get(v) : null;
      if (k) return k;
      var a = 2166136261, b = 2538058380 ^ v.length, i, c;
      for (i = 0; i < v.length; i++) {
        c = v.charCodeAt(i);
        a = Math.imul(a ^ c, 16777619);
        b = Math.imul(b ^ c, 1540483477);
        b ^= b >>> 15;
      }
      k = "p" + (a >>> 0).toString(36) + (b >>> 0).toString(36) + "x" + v.length.toString(36);
      if (keys) keys.set(v, k);
      return k;
    }
    function isPic(v) {
      return typeof v === "string" && v.length >= 256 && v.charCodeAt(0) === 100 && v.slice(0, 5) === "data:";
    }
    function back(t, pics) {
      return JSON.parse(t, function(k, v) {
        return typeof v === "string" && v.indexOf(PIC) === 0 ? pics[v.slice(PIC.length)] || "" : v;
      });
    }
    function all(db) {
      return new Promise(function(ok) {
        var out = { slides: {}, pics: {} }, tx;
        try {
          tx = db.transaction(["slides", "pics"], "readonly");
          [["slides", out.slides], ["pics", out.pics]].forEach(function(p) {
            var st = tx.objectStore(p[0]), ks = st.getAllKeys(), vs = st.getAll();
            vs.onsuccess = function() {
              var K = ks.result || [], V = vs.result || [];
              for (var i = 0; i < K.length; i++) p[1][K[i]] = V[i];
            };
          });
        } catch (e) {
          ok(null);
          return;
        }
        tx.oncomplete = function() {
          ok(out);
        };
        tx.onerror = tx.onabort = function() {
          ok(null);
        };
      });
    }
    function from(held, journal, known) {
      var slides = {}, pics = held.pics, J = null;
      Object.keys(pics).forEach(function(k) {
        known.pics[k] = 1;
        if (keys && typeof pics[k] === "string") keys.set(pics[k], k);
      });
      Object.keys(held.slides).forEach(function(id) {
        var t = held.slides[id];
        if (typeof t !== "string") return;
        try {
          slides[id] = back(t, pics);
          known.stored[id] = known.sure[id] = t;
        } catch (e) {
        }
      });
      try {
        J = journal ? JSON.parse(journal) : null;
      } catch (e) {
        J = null;
      }
      if (J && J.s && typeof J.s === "object") {
        var jp = J.p && typeof J.p === "object" ? J.p : {}, both = {};
        Object.keys(pics).forEach(function(k) {
          both[k] = pics[k];
        });
        Object.keys(jp).forEach(function(k) {
          if (typeof jp[k] === "string") both[k] = jp[k];
        });
        Object.keys(J.s).forEach(function(id) {
          var t = J.s[id];
          if (t == null) delete slides[id];
          else if (typeof t === "string") {
            try {
              slides[id] = back(t, both);
            } catch (e) {
            }
          }
        });
      }
      return parse({ v: 1, slides: slides });
    }
    function unused(stored, pics) {
      var used = {}, gone = [];
      Object.keys(stored).forEach(function(id) {
        var m, re = /\\u0001pic:([a-z0-9]+)/g;
        while (m = re.exec(stored[id])) used[m[1]] = 1;
      });
      Object.keys(pics).forEach(function(k) {
        if (!used[k]) gone.push(k);
      });
      return gone;
    }
    return { PIC: PIC, parse: parse, picKey: picKey, isPic: isPic, back: back, all: all, from: from, unused: unused };
  }

  // packages/ground-keeping/src/slides-two-tabs-joined.ts
  function tabsJoined(ask) {
    function tile(at) {
      return /^\/[^/]+\/(views|inbox)\/[^/]+\/(items\/[^/]+\/(?!fx$)[^/]+|f|vs|ct|th)$/.test(at) || /^\/[^/]+\/inbox\/[^/]+$/.test(at);
    }
    function hold(T, line, got, mine) {
      var has = function(l, id) {
        return l.some(function(x) {
          return x.id === id;
        });
      };
      if (!T || !T.changed) return got;
      if (T.end) {
        var end = T.end;
        if (line || !mine.some(function(d) {
          return d.id === end[2] && d[end[1]] && !d[end[1]].off;
        })) return got;
        var held = false;
        got = got.map(function(x) {
          var e = x.id === end[2] ? x[end[1]] : null;
          if (!e || !e.off) return x;
          var g = Object.assign({}, x);
          g[end[1]] = Object.assign({}, e);
          delete g[end[1]].off;
          held = true;
          return g;
        });
        if (held) ask.said();
        return got;
      }
      if (line) {
        var at = mine.map(function(x) {
          return x.id;
        }).indexOf(T.id);
        if (at < 0 || has(got, T.id)) return got;
        got = got.slice();
        got.splice(Math.min(at, got.length), 0, mine[at]);
        ask.said();
        return got;
      }
      if (got.some(function(g) {
        return g.slides.indexOf(T.id) >= 0;
      })) return got;
      mine.forEach(function(d) {
        var i = d.slides.indexOf(T.id);
        if (i < 0) return;
        got = got.map(function(x) {
          if (x.id !== d.id) return x;
          var l = x.slides.slice();
          l.splice(Math.min(i, l.length), 0, T.id);
          return Object.assign({}, x, { slides: l });
        });
      });
      return got;
    }
    return { tile: tile, hold: hold };
  }

  // packages/ground-keeping/src/themes-company-theme-shared.ts
  function sharedTheme(ask) {
    var KEY = "portal.company-shared", PART = 20 * 1048576, MOST = 8;
    var COLOUR = new RegExp("^" + String.fromCharCode(35) + "[0-9A-Fa-f]{6}$");
    function stamp() {
      try {
        return ask.small().getItem(KEY) || "";
      } catch (e) {
        return "";
      }
    }
    function tried(at) {
      try {
        return ask.visit().getItem(KEY) === at;
      } catch (e) {
        return false;
      }
    }
    function files(r) {
      var metas = {}, parts = [], bad = "";
      [["cover", "This cover slide's file is too large to share.", "cover slide"], ["closing", "This closing slide's file is too large to share.", "closing slide"]].forEach(function(w, at0) {
        var t = r[w[0]], meta = t ? t.tpl || null : null;
        if (t && !meta) {
          var raw = t.raw;
          if (!raw) {
            bad = bad || "Open this theme, choose its " + w[2] + "'s file once more and save: it is then shared with everyone.";
            return;
          }
          var n = Math.max(1, Math.ceil(raw.length / PART)), at = (ask.now().toString(36) + at0 + ask.chance().toString(36).slice(2, 8)).slice(0, 20);
          if (n > MOST) {
            bad = bad || w[1];
            return;
          }
          meta = { at: at, name: t.name, parts: n, size: raw.length };
          for (var i = 0; i < n; i++) (function(i2) {
            parts.push({ what: "template&at=" + at + "&part=" + i2, body: function() {
              return raw.subarray(i2 * PART, (i2 + 1) * PART);
            } });
          })(i);
        }
        metas[w[0]] = meta;
      });
      return { metas: metas, parts: parts, bad: bad };
    }
    function form(o, r, metas) {
      var names2 = {};
      ask.names().forEach(function(k) {
        if (o[k]) names2[k] = o[k];
      });
      var ll = ask.logos(r), main = Math.max(0, ll.map(function(x) {
        return x.src;
      }).indexOf(ask.source(r.logo)));
      return JSON.stringify({ names: names2, colours: o.colours || null, logos: ll.length ? ll : null, main: main, emblem: r.emblem ? { name: r.emblem.name, svg: r.emblem.svg } : null, gpic: r.gpic ? { name: r.gpic.name, src: r.gpic.src, w: r.gpic.w, h: r.gpic.h } : null, spics: Array.isArray(r.spics) && r.spics.some(Boolean) ? r.spics.map(function(x) {
        return x ? { name: x.name, src: x.src, w: x.w, h: x.h } : null;
      }) : null, cover: metas.cover, closing: metas.closing, canvas: o.canvas || null, basics: o.basics || null, dash: o.dash || null, data: o.data || null, file: o.file || null, sects: o.sects || null, app: o.app === 1 ? 1 : null, terms: o.terms || null, ops: o.ops || null, admin: ask.admin(), site: ask.site() });
    }
    function take(c) {
      var o = {}, r = {}, carried = false, nm = c.names && typeof c.names === "object" ? c.names : {};
      ask.names().forEach(function(k) {
        var v = String(nm[k] || "").replace(/\s+/g, " ").trim().slice(0, 80);
        if (v) o[k] = v;
      });
      if (c.colours && COLOUR.test(c.colours.brand || "")) o.colours = c.colours;
      var bs = ask.basics(c.basics);
      if (bs) o.basics = bs;
      if (c.app === 1) o.app = 1;
      var dh = ask.dash(c.dash), dt = ask.data(c.data);
      if (dh) o.dash = dh;
      if (dt) o.data = dt;
      var fk = ask.file(c.file);
      if (fk) o.file = fk;
      var sk = ask.sects(c.sects);
      if (sk) o.sects = sk;
      if (c.terms && typeof c.terms === "object" && !Array.isArray(c.terms)) o.terms = c.terms;
      if (Array.isArray(c.ops)) o.ops = c.ops;
      if (c.site && typeof c.site === "object" && !Array.isArray(c.site)) o.site = c.site;
      if (c.admin && typeof c.admin === "object" && !Array.isArray(c.admin)) o.admin = c.admin;
      if (ask.source(c.logo)) r.logo = { name: String(c.logo.name || "Logo"), src: ask.source(c.logo) };
      var ll = ask.logos({ logos: Array.isArray(c.logos) ? c.logos : [] });
      if (ll.length) {
        r.logos = ll;
        r.logo = ll[Math.min(ll.length - 1, Math.max(0, Math.floor(+c.main || 0)))];
      }
      if (c.gpic && ask.picture(c.gpic.src || "")) r.gpic = { name: String(c.gpic.name || "Picture").slice(0, 120), src: c.gpic.src, w: +c.gpic.w || 1600, h: +c.gpic.h || 900 };
      if (Array.isArray(c.spics)) {
        var sps = c.spics.slice(0, 8).map(function(x) {
          return x && ask.picture(x.src || "") ? { name: String(x.name || "Picture").slice(0, 120), src: x.src, w: +x.w || 800, h: +x.h || 600 } : null;
        });
        if (sps.some(Boolean)) r.spics = sps;
      }
      if (c.emblem && typeof c.emblem.svg === "string") {
        var sv = ask.svg(c.emblem.svg);
        if (/<svg[\s>]/i.test(sv)) r.emblem = { name: String(c.emblem.name || "Emblem"), svg: sv };
      }
      var cv = ask.canvas(c.canvas);
      if (cv && (cv.look || cv.cover || cv.main || cv.closing)) o.canvas = cv;
      else if (c.plan && typeof c.plan === "object" && !Array.isArray(c.plan)) {
        var pc = ask.carried(c.plan, r);
        if (pc) {
          o.canvas = pc;
          carried = true;
        }
      }
      return { o: o, r: r, carried: carried };
    }
    function named(c, mine) {
      var out = [];
      [["cover", c.cover], ["closing", c.closing]].forEach(function(w) {
        var t = w[1], have = mine && mine[w[0]];
        if (!t || typeof t !== "object" || !(t.parts >= 1 && t.parts <= MOST)) return;
        out.push({ which: w[0], t: t, have: have && have.tpl && have.tpl.at === t.at ? have : null });
      });
      return out;
    }
    function partAt(t, i) {
      return "/api/store?company=template&at=" + t.at + "&part=" + i;
    }
    function whole(parts) {
      var n = parts.reduce(function(a, b) {
        return a + b.length;
      }, 0), all = new Uint8Array(n), at = 0;
      parts.forEach(function(b) {
        all.set(b, at);
        at += b.length;
      });
      return all;
    }
    return { KEY: KEY, stamp: stamp, tried: tried, files: files, form: form, take: take, named: named, partAt: partAt, whole: whole };
  }

  // packages/ground-keeping/src/views-answers-kept-between.ts
  function printOf(t) {
    var h1 = 3735928559, h2 = 1103547991, i, c;
    for (i = 0; i < t.length; i++) {
      c = t.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
    h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + "-" + t.length.toString(36);
  }
  function answersKept(ask) {
    var CODEP = null;
    function codePrint() {
      if (CODEP == null) {
        var t = "";
        ["view-lib-kpi", "shell-exact"].forEach(function(id) {
          var e = ask.text(id);
          if (e != null) t += e + "";
        });
        CODEP = t ? printOf(t) : "0";
      }
      return CODEP;
    }
    var DBN = "portal.answers", ST = "a", recs = {}, dirty = {}, timer = null, MOST = 300;
    function db(mode, fn) {
      return ask.open(DBN, [ST]).then(function(o) {
        var d = o.d;
        return new Promise(function(ok, no) {
          var t = d.transaction(ST, mode), r = fn(t.objectStore(ST));
          t.oncomplete = function() {
            d.close();
            ok(r && r.result);
          };
          t.onerror = t.onabort = function() {
            d.close();
            no(t.error);
          };
        }).then(null, function(e) {
          try {
            d.close();
          } catch (x) {
          }
          throw e;
        });
      });
    }
    function big(v) {
      var n = 0;
      if (v && typeof v === "object") ["v1", "v2", "cell"].forEach(function(k) {
        if (v[k] && typeof v[k] === "object") n += Object.keys(v[k]).length;
      });
      return n > 6e3;
    }
    function rootOf(name) {
      var i = name.indexOf("|");
      return i < 0 ? name : name.slice(0, i);
    }
    function recOf(name) {
      var root = rootOf(name);
      for (var id in recs) if (recs[id].root === root) return recs[id];
      return null;
    }
    function save() {
      timer = null;
      Object.keys(dirty).forEach(function(id) {
        var r = recs[id];
        delete dirty[id];
        if (!r) return;
        var o = {};
        r.map.forEach(function(v, k) {
          o[k] = v;
        });
        db("readwrite", function(s) {
          return s.put({ root: r.root, a: o }, id);
        }).then(null, function() {
        });
      });
    }
    var K = {
      load: function(id, root) {
        var r = recs[id] = { root: root, map: /* @__PURE__ */ new Map(), ready: false };
        db("readonly", function(s) {
          return s.get(id);
        }).then(function(got) {
          if (recs[id] !== r) return;
          if (got && got.root === root && got.a && typeof got.a === "object") Object.keys(got.a).forEach(function(k) {
            if (!r.map.has(k)) r.map.set(k, got.a[k]);
          });
          r.ready = true;
        }, function() {
          r.ready = true;
        });
      },
      get: function(name, sig) {
        var r = recOf(name);
        if (!r || !r.ready) return void 0;
        var v = r.map.get(name + "" + sig);
        return v === void 0 ? void 0 : v;
      },
      put: function(name, sig, v) {
        var r = recOf(name);
        if (!r || r.map.size >= MOST || big(v)) return;
        var k = name + "" + sig;
        if (r.map.has(k)) return;
        r.map.set(k, v);
        for (var id in recs) if (recs[id] === r) dirty[id] = 1;
        if (!timer) timer = ask.later(save, 1500);
      },
      // for the check alone: whether the block's kept answers have been read, and how many it holds
      state: function(id) {
        var r = recs[id];
        return r ? { ready: r.ready, n: r.map.size } : null;
      },
      // ---- a file's lines named: a dashboard made from a file reads no block of the page whose text could be printed, so who makes its lines says what they were made of (`made`: the mark the store gave
      // the writing of its rows and a print of its columns and names), and its answers are kept by the rule above: one record under `id`, the name of its lines in it, replaced when the name is another
      // (a newer file, a row changed, a column added, a new version of the app). `list`: its list of every line, named; without one the record is only read ahead, while the rows themselves are still
      // being read. -> the name, or "" where there is none
      lines: function(id, made, list) {
        if (!/^[\w-]{1,60}$/.test(String(id)) || !/^[\w.-]{1,200}$/.test(String(made)) || !ask.named()) return "";
        var root = id + ":" + made + ":" + codePrint();
        if (Array.isArray(list)) ask.name(list, root);
        if (!recs[id] || recs[id].root !== root) K.load(id, root);
        if (!swept) {
          swept = true;
          ask.later(sweep, 8e3);
        }
        return root;
      }
    };
    var swept = false;
    function sweep() {
      var live = {};
      try {
        ask.pages().forEach(function(p) {
          live["page-" + p.id] = 1;
        });
      } catch (e) {
        return;
      }
      db("readwrite", function(s) {
        var q = s.getAllKeys();
        q.onsuccess = function() {
          (q.result || []).forEach(function(k) {
            if (k !== RDK && !live[k] && !recs[k]) s["delete"](k);
          });
        };
        return q;
      }).then(null, function() {
      });
    }
    var RDK = "last-readings", RD = { p: {}, ready: false, dirty: false, t: null }, RDMOST = 200;
    function rdOne(o) {
      if (!o || typeof o !== "object") return null;
      var rem = typeof o.rem === "string" && /^[\w-]{1,60}$/.test(o.rem) ? o.rem : "";
      return rem ? { rem: rem } : null;
    }
    function rdSave() {
      RD.t = null;
      if (!RD.dirty) return;
      RD.dirty = false;
      var p = RD.p;
      db("readwrite", function(s) {
        return s.put({ p: p }, RDK);
      }).then(null, function() {
      });
    }
    db("readonly", function(s) {
      return s.get(RDK);
    }).then(function(got) {
      var p = got && got.p && typeof got.p === "object" ? got.p : {};
      Object.keys(p).slice(-RDMOST).forEach(function(k) {
        var c = /^[\w-]{1,60}$/.test(k) ? rdOne(p[k]) : null;
        if (c && !RD.p[k]) RD.p[k] = c;
      });
      RD.ready = true;
      if (RD.dirty && !RD.t) RD.t = ask.later(rdSave, 1500);
    }, function() {
      RD.ready = true;
    });
    K.reading = function(view) {
      return RD.p[view] || null;
    };
    K.read = function(view, rec) {
      if (!/^[\w-]{1,60}$/.test(String(view))) return;
      var c = rdOne(rec), was = RD.p[view] || null;
      if (JSON.stringify(c) === JSON.stringify(was)) return;
      delete RD.p[view];
      if (c) RD.p[view] = c;
      var ks = Object.keys(RD.p);
      if (ks.length > RDMOST) ks.slice(0, ks.length - RDMOST).forEach(function(k) {
        delete RD.p[k];
      });
      RD.dirty = true;
      if (RD.ready && !RD.t) RD.t = ask.later(rdSave, 1500);
    };
    K.readState = function() {
      return { ready: RD.ready, n: Object.keys(RD.p).length };
    };
    return K;
  }

  // packages/ground-links/src/archive-saved-view.ts
  function savedViews() {
    var BM_ID = /^[a-z0-9]{4,12}$/;
    function counted(kept) {
      return kept.filter(function(b) {
        return b && BM_ID.test(String(b.id)) && typeof b.name === "string" && typeof b.at === "string" && b.at.charAt(0) === "#";
      }).slice(0, 60);
    }
    function waiting(view, address2) {
      if (view && (typeof view !== "object" || view.at !== address2)) view = null;
      return view;
    }
    function listed(out, pages) {
      Object.keys(pages).forEach(function(k) {
        var p = pages[k];
        if (!p || typeof p !== "object" || !Array.isArray(p.views) || typeof p.at !== "string" || p.at.charAt(0) !== "#") return;
        p.views.forEach(function(v) {
          if (v && BM_ID.test(String(v.id))) out.push({ id: v.id, vid: v.id, name: String(v.name || ""), at: p.at, key: String(p.key || ""), page: String(p.page || ""), eng: k, now: v.st ? v.f || null : null, tab: v.st ? v.tab || "" : "" });
        });
      });
    }
    function named(address2) {
      var m = /^[#]bm-([a-z0-9]{4,12})$/.exec(address2);
      return m ? m[1] : "";
    }
    function filters(view, key) {
      return view && (view.key === key || view.eng === key) ? view.now || { months: [], F: {} } : null;
    }
    function opens(view, eng) {
      return view && view.eng === eng ? { tab: view.tab || "", vid: view.vid || "" } : null;
    }
    return { counted: counted, filters: filters, listed: listed, named: named, opens: opens, waiting: waiting };
  }

  // packages/ground-links/src/documents-formulas-across-sources.ts
  function acrossSources() {
    function mark(d) {
      return !d || !Array.isArray(d.rows) ? null : [d.rows, d.typed, JSON.stringify([d.calc || 0, d.keys || 0, d.look && d.look.order || 0])];
    }
    function same(a, b) {
      return !!a && !!b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
    }
    function letters2(d, heads, S, col) {
      var own = d.calc || [], n = heads.length, by = {}, at = {};
      d.cols.forEach(function(k) {
        by[String((d.labels || {})[k] == null ? k : d.labels[k]).toLowerCase()] = k;
      });
      var N = S.labelled(heads).map(function(t, i) {
        return by[t.toLowerCase()] || "#" + col(i);
      }).concat(own.map(S.ownKey));
      N.forEach(function(k, i) {
        at[k] = i;
      });
      var K = (S.look.clean(d.look, N).order || N).map(function(k) {
        return at[k] < n ? at[k] : -1;
      });
      if (!own.length && K.every(function(x, i) {
        return x === i;
      })) return null;
      var W = N.map(function() {
        return -1;
      });
      K.forEach(function(x, i) {
        if (x >= 0) W[x] = i;
      });
      return { kept: K, shown: W };
    }
    function moved(source, now, w) {
      var tl = source && source.told;
      return { why: "moved", told: tl && tl.now === now && (tl.was === (w || "") || ((source || {}).past || []).some(function(x) {
        return x.w === (w || "");
      })) ? String(tl.why) : "" };
    }
    function over(B, rows) {
      return B[2] >= 16384 || (Math.min(B[1], rows) - B[0] + 1) * (B[3] - B[2] + 1) > 4e6;
    }
    function listed(pages, records, offered, tabs) {
      var n = {};
      return pages.map(function(p) {
        var o = offered(p.id, p.title, records[p.id]), k = o.name.toLowerCase();
        n[k] = (n[k] || 0) + 1;
        if (n[k] > 1) o.name += " (" + n[k] + ")";
        if (p.tab && p.tab.of) {
          o.book = String(p.tab.of);
          o.tab = String(p.tab.name || "");
          o.no = tabs(p.id).indexOf(p.id);
        }
        return o;
      });
    }
    function anew(fm, base, was, pasts, reread) {
      var any = false, all = fm.map(function(f) {
        if (typeof f[2] !== "string" || f[2].indexOf("'#" + base) < 0) return f;
        var t = pasts.reduce(function(s, x) {
          return reread(s, x.w, x.out);
        }, reread(f[2], was)), g;
        if (t === f[2]) return f;
        any = true;
        g = f.slice();
        g[2] = t;
        return g;
      });
      return any ? all : null;
    }
    function followed(id, f, pages) {
      var by = {}, me;
      pages.forEach(function(p) {
        by[p.id] = p;
      });
      me = by[id];
      var sib = function(k) {
        return !!(me && me.tab && by[k] && by[k].tab && by[k].tab.of === me.tab.of);
      }, name = function(k) {
        return sib(k) ? String(by[k].tab.name || "") : by[k] ? String(by[k].title) : "";
      };
      return { tabs: f.tabs.map(name).filter(Boolean), pages: f.pages.map(function(k) {
        return by[k] ? String(by[k].title) : "";
      }).filter(Boolean), apart: !f.tabs.every(sib) };
    }
    function readers(by, id, pages) {
      var of = {}, me;
      pages.forEach(function(p) {
        of[p.id] = p;
      });
      me = of[id];
      var line = function(x) {
        var p = of[x.id];
        return (p && p.tab && me && me.tab && p.tab.of === me.tab.of ? String(p.tab.name || "") : x.name) + (x.cols.length ? ": " + x.cols.join(", ") : "");
      };
      var cols = by.filter(function(x) {
        return !x.cells;
      }), cells = by.filter(function(x) {
        return x.cells;
      }), out = [];
      if (cols.length) out.push({ said: "These columns read it. They keep their last figures until they are changed:", lines: cols.map(line) });
      if (cells.length) out.push({ said: "These read its cells. Their formulas say #REF! until it is put back or they are changed:", lines: cells.map(line) });
      return out;
    }
    function within(words, base) {
      return /^[\[!]/.test(words.split("'#" + base).slice(1).map(function(t) {
        return (/^(?:~[a-z0-9]{1,12})?'([\[!])/.exec(t) || [])[1] || "";
      }).join(""));
    }
    return { anew: anew, followed: followed, letters: letters2, listed: listed, mark: mark, moved: moved, over: over, readers: readers, same: same, within: within };
  }

  // packages/ground-links/src/sources-who-reads-joins.ts
  var FIGURE = String.fromCharCode(1);
  var END = String.fromCharCode(2);

  // apps/bridge/src/carried/shell-keeping-rules.ts
  var names = { cutShellKeepingRules: { acrossSources: acrossSources, answersKept: answersKept, countsAsChange: countsAsChange, driveWork: driveWork, ownWorkCarried: ownWorkCarried, savedViews: savedViews, sharedStore: sharedStore, sharedTheme: sharedTheme, slidesKept: slidesKept, tabsJoined: tabsJoined, trailLines: trailLines, whoReads: whoReads, workBackup: workBackup } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/shell-keeping-rules.ts", "carried": ["cutShellKeepingRules"], "dropped": [], "where": [] });
})();
