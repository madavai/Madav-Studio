// Made by tools/bridge.mjs from apps/bridge/src/carried/ingest-file-plain-values.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-keeping/src/ingest-browser-store-unsaved.ts
  function browserStore(ask) {
    var DB = "portal.data", OLD_DB = "dtc-portal-data", STORE = "uploads", DBP = null;
    var IN_ART = ask.inArtifact, TAIL = "|" + (IN_ART ? "artifact" : ask.path);
    function keyOf(kind) {
      return (kind || "chargeback") + TAIL;
    }
    var PARTED = /^page:/, PART_KEY = /^(page:[^#|]+)#(\d+)$/;
    function cutFor(kind, record) {
      var S = ask.sources();
      if (!(S && S.parts && PARTED.test(kind || ""))) return { head: record, parts: [] };
      var whole = record && record.data && Array.isArray(record.data.rows), t = S.brief && whole ? S.brief(record.data) : null;
      var hl = S.health && whole ? S.health(record.data) : null;
      if (t || hl || whole && record.health) {
        var r2 = {};
        Object.keys(record).forEach(function(k) {
          if (k !== "health" && (k !== "tile" || !t)) r2[k] = record[k];
        });
        if (t) r2.tile = t;
        if (hl) r2.health = hl;
        record = r2;
      }
      return S.parts(record);
    }
    function piecesOf(kind, head) {
      var S = ask.sources();
      return S && S.pieces && PARTED.test(kind || "") ? S.pieces(head) : 0;
    }
    var HELD = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null;
    function heldAs(kind, of, v) {
      if (HELD && v && of.length) HELD.set(of[0], { kind: kind, of: of, v: v });
    }
    function cutsOf(head) {
      var d = head && head.data || {}, m = function(c) {
        return c && typeof c === "object" && !Array.isArray(c) ? [c.n, c.parts] : null;
      }, dm = d.dims && typeof d.dims === "object" ? d.dims : {};
      return JSON.stringify([m(d.rows), Object.keys(dm).map(function(g) {
        return m(dm[g]) && [g].concat(m(dm[g]));
      }).filter(Boolean), m(d.typed)].concat(["rows"].concat(ask.sources().SHEET_LISTS).map(function(k) {
        return m(d.sheet && d.sheet[k]);
      })).concat(ask.sources().MAPS.map(function(x) {
        var o = d[x] && typeof d[x] === "object" ? d[x] : {};
        return Object.keys(o).map(function(g) {
          return m(o[g]) && [g].concat(m(o[g]));
        }).filter(Boolean);
      })));
    }
    function markOf(head) {
      var r = head && head.data && head.data.rows;
      return r && typeof r.v === "string" && r.v || "";
    }
    function putParted(st, kind, record, then, o) {
      if (!PARTED.test(kind || "")) {
        putPlain(st, kind, record, then);
        return;
      }
      if (o.made && ask.versions()) {
        ask.versions().put(st, VT, kind, record, o, then);
        return;
      }
      var q = st.get(keyOf(kind));
      q.onsuccess = function() {
        var h = q.result, r = h && h.data && h.data.rows;
        if (!(h && h.made) && !(r && r.names)) putPlain(st, kind, record, then);
        else if (ask.versions()) ask.versions().put(st, VT, kind, record, o, then);
        else o.wait = true;
      };
    }
    var VT = { get tail() {
      return TAIL;
    }, key: keyOf, cut: cutFor, mark: markOf, held: function(rows) {
      var h = HELD && HELD.get(rows);
      return h ? h.v : "";
    }, did: ask.did, drop: dropParts, tx: function(mode, fn, once) {
      return tx(mode, fn, once);
    } };
    var WHENS = typeof WeakMap === "function" ? /* @__PURE__ */ new WeakMap() : null, WROTE = {}, BEHIND = "behind";
    var LOST = {}, NOTREAD = "This has not been read yet. It is still kept, and nothing was changed.";
    function unreadOf(kind) {
      return !LOST[kind] || PARTED.test(kind || "") ? null : new Error(LOST[kind] === "none" ? "This browser does not let the page keep files here (a private window, or storage switched off or full)." : NOTREAD);
    }
    function whenHeld(v) {
      if (WHENS && v && v.data && typeof v.data === "object") WHENS.set(v.data, String(v.when || ""));
      return v;
    }
    function isBehind(kind, h, data) {
      var w = WHENS && data ? WHENS.get(data) : void 0;
      return !!h && w !== void 0 && String(h.when || "") !== w && String(h.when || "") !== WROTE[kind];
    }
    function tellAll(kind) {
      try {
        ask.small().setItem("portal.records-by", kind + " " + ask.chance().toString(36).slice(2, 10));
      } catch (e) {
      }
    }
    function versed() {
      return ask.versions() ? Promise.resolve() : ask.late();
    }
    function putPlain(st, kind, record, then) {
      var c = cutFor(kind, record), parted = PARTED.test(kind || ""), S = ask.sources(), of = parted && S && S.bulk ? S.bulk(record) : [], h = HELD && of.length ? HELD.get(of[0]) : null;
      var all = function() {
        var v = c.parts.length ? ask.now().toString(36) + ask.chance().toString(36).slice(2, 8) : "";
        if (v) c.head.data.rows.v = v;
        st.put(c.head, keyOf(kind));
        c.parts.forEach(function(p, i) {
          st.put(p, kind + "#" + i + TAIL);
          ask.did("partPut");
        });
        if (parted) dropParts(st, kind, c.parts.length);
        if (then) then(of, v);
      };
      if (!(h && h.kind === kind && of.length === h.of.length && of.every(function(l, i) {
        return l === h.of[i];
      }))) return all();
      var q = st.get(keyOf(kind));
      q.onsuccess = function() {
        var was = q.result;
        if (markOf(was) !== h.v || cutsOf(was) !== cutsOf(c.head)) return all();
        c.head.data.rows.v = h.v;
        st.put(c.head, keyOf(kind));
        ask.did("headPut");
      };
    }
    function dropParts(st, kind, from) {
      var q = st.getAllKeys(ask.between(kind + "#", kind + "#\uFFFF"));
      q.onsuccess = function() {
        (q.result || []).forEach(function(k) {
          var s = splitKey(k), m = s && PART_KEY.exec(s.kind);
          if (m && s.tail === TAIL && m[1] === kind && +m[2] >= from) st["delete"](k);
        });
      };
    }
    function opened(name) {
      return ask.open(name, [STORE]);
    }
    function carry2(d) {
      return opened(OLD_DB).then(function(o) {
        var old = o.d;
        if (o.made) {
          old.close();
          try {
            ask.unmake(OLD_DB);
          } catch (e) {
          }
          return;
        }
        return new Promise(function(ok) {
          var all = [], t = old.transaction(STORE, "readonly"), c = t.objectStore(STORE).openCursor();
          c.onsuccess = function() {
            var r = c.result;
            if (r) {
              all.push([r.key, r.value]);
              r["continue"]();
            }
          };
          t.oncomplete = function() {
            old.close();
            if (!all.length) {
              try {
                ask.unmake(OLD_DB);
              } catch (e) {
              }
              ok();
              return;
            }
            var w = d.transaction(STORE, "readwrite"), ws = w.objectStore(STORE);
            all.forEach(function(x) {
              ws.put(x[1], x[0]);
            });
            w.oncomplete = function() {
              try {
                ask.unmake(OLD_DB);
              } catch (e) {
              }
              ok();
            };
            w.onerror = w.onabort = function() {
              ok();
            };
          };
          t.onerror = t.onabort = function() {
            try {
              old.close();
            } catch (e) {
            }
            ok();
          };
        });
      }, function() {
      });
    }
    function splitKey(k) {
      k = String(k);
      var i = k.lastIndexOf("|");
      return i < 0 ? null : { key: k, kind: k.slice(0, i), tail: k.slice(i) };
    }
    function follow(d) {
      if (!IN_ART) return Promise.resolve();
      return new Promise(function(ok) {
        var t, any = false;
        try {
          t = d.transaction(STORE, "readwrite");
        } catch (e) {
          ok();
          return;
        }
        var st = t.objectStore(STORE), q = st.getAllKeys();
        q.onsuccess = function() {
          var at = {}, away = {};
          (q.result || []).map(splitKey).forEach(function(s) {
            if (!s || PART_KEY.test(s.kind)) return;
            (at[s.kind] = at[s.kind] || []).push(s.tail);
            if (s.tail !== TAIL) away[s.kind] = 1;
          });
          Object.keys(away).forEach(function(kind) {
            var tails = at[kind].sort(function(a, b) {
              return (b === TAIL) - (a === TAIL);
            }), best = null, from = "", when = -1, n = 0;
            tails.forEach(function(tail) {
              var g = st.get(kind + tail);
              g.onsuccess = function() {
                var v = g.result, s = v && typeof v === "object" ? ask.read(v.when) || 0 : 0;
                if (v != null && s > when) {
                  when = s;
                  best = v;
                  from = tail;
                }
                if (++n < tails.length || best == null || from === TAIL) return;
                any = true;
                st.put(best, kind + TAIL);
                st["delete"](kind + from);
                dropParts(st, kind, piecesOf(kind, best));
                for (var i = 0; i < piecesOf(kind, best); i++) (function(i2) {
                  var pg = st.get(kind + "#" + i2 + from);
                  pg.onsuccess = function() {
                    if (pg.result != null) {
                      st.put(pg.result, kind + "#" + i2 + TAIL);
                      st["delete"](kind + "#" + i2 + from);
                    }
                  };
                })(i);
              };
            });
          });
        };
        t.oncomplete = function() {
          if (any) moved();
          ok();
        };
        t.onerror = t.onabort = function() {
          ok();
        };
      });
    }
    function mineKey(s) {
      return !!s && (IN_ART || s.tail === TAIL);
    }
    function db() {
      if (DBP) return DBP;
      DBP = opened(DB).then(function(o) {
        return o.made ? carry2(o.d).then(function() {
          return o.d;
        }) : o.d;
      }).then(function(d) {
        return follow(d).then(function() {
          return d;
        }, function() {
          return d;
        });
      }).then(null, function(e) {
        try {
          e.none = true;
        } catch (x) {
        }
        throw e;
      });
      DBP.then(function(d) {
        d.onversionchange = function() {
          d.close();
          DBP = null;
        };
      }, function() {
        DBP = null;
      });
      return DBP;
    }
    function moved() {
      try {
        ask.touch();
      } catch (e) {
      }
    }
    function tx(mode, fn, once) {
      return tx1(mode, fn).then(null, function(e) {
        if (once || mode !== "readwrite" || !e || e.name !== "QuotaExceededError") throw e;
        return versed().then(function() {
          return ask.versions() ? ask.versions().room() : 0;
        }).then(null, function() {
          return 0;
        }).then(function(n) {
          if (!n) throw e;
          return tx(mode, fn);
        });
      });
    }
    function tx1(mode, fn) {
      return db().then(function(d) {
        return new Promise(function(ok, no) {
          var t = d.transaction(STORE, mode), q = fn(t.objectStore(STORE));
          t.oncomplete = function() {
            ok(q && q.result);
          };
          t.onerror = t.onabort = function() {
            no(t.error);
          };
        });
      });
    }
    return {
      // What was typed and not saved yet, beside the records and none of them: no backup, no list and no other device has it. A head, and the acts in parts after each other.
      // Each window keeps its own: the head's `by` is its mark, which it holds in the browser's list of locks as long as it is open. What an open window keeps is never given to another one nor written over.
      // What a page writes as it goes away stands in the small store too, at once, for the browser may not finish the rest; it is put in its place before anything is read again
      unsaved: (function() {
        var OLD = "portal.unsaved", SLOT = "unsaved.last.", ROOM = "unsaved.room", TAB = "unsaved.window", WIN = ask.chance().toString(36).slice(2, 10), MINE = [], AT = {}, BY = {}, held = false, more = 0, all = function(k) {
          return ask.between(k + "#", k + "#\uFFFF");
        };
        try {
          MINE = String(ask.visit().getItem(TAB) || "").split(",").filter(Boolean);
        } catch (e) {
        }
        function locks() {
          try {
            var L = ask.locks();
            return L && L.query ? L : null;
          } catch (e) {
            return null;
          }
        }
        function hold() {
          if (held) return;
          held = true;
          var L = locks();
          if (L) L.request(SLOT + WIN, function() {
            return new Promise(function() {
            });
          })["catch"](function() {
          });
          try {
            ask.visit().setItem(TAB, MINE.concat(WIN).slice(-8).join(","));
          } catch (e) {
          }
          spare();
        }
        function spare() {
          try {
            if (ask.small().getItem(ROOM) == null) ask.small().setItem(ROOM, new Array(65537).join(" "));
            return true;
          } catch (e) {
            return false;
          }
        }
        function open() {
          var L = locks();
          return L ? L.query().then(function(q) {
            var o = {};
            q.held.forEach(function(x) {
              if (x.name.indexOf(SLOT) === 0) o[x.name.slice(SLOT.length)] = 1;
            });
            delete o[WIN];
            return o;
          }, function() {
            return {};
          }) : Promise.resolve({});
        }
        function atOnce(id, v) {
          var k = SLOT + WIN + "." + id, set = function(x) {
            try {
              ask.small().setItem(k, JSON.stringify(x));
              return true;
            } catch (e) {
              return false;
            }
          };
          try {
            if (!v) {
              if (ask.small().getItem(k) != null) ask.small().removeItem(k);
              return;
            }
            if (set(v)) return;
            ask.small().removeItem(ROOM);
            if (!set(v)) set(Object.assign({}, v, { lost: 1, acts: [], keep: v.keep, head: Object.assign({}, v.head, { lost: 1, bar: void 0 }) }));
          } catch (e) {
          }
        }
        function slots() {
          var out = [];
          try {
            for (var i = 0; i < ask.small().length; i++) {
              var k = ask.small().key(i);
              if (k !== OLD && k.indexOf(SLOT) !== 0) continue;
              var v = JSON.parse(ask.small().getItem(k) || "null");
              out.push({ k: k, t: v && v.id && v.head && Array.isArray(v.acts) ? v : null });
            }
          } catch (e) {
          }
          return out;
        }
        function every() {
          var out = [];
          return tx("readonly", function(s) {
            var c = s.openCursor(ask.between("unsaved:", "unsaved:\uFFFF"));
            c.onsuccess = function() {
              var r = c.result, k = r && String(r.key);
              if (!r) return;
              if (k.slice(-TAIL.length) === TAIL && k.indexOf("#") < 0) out.push({ id: k.slice(8, -TAIL.length), head: r.value });
              r["continue"]();
            };
            return null;
          }).then(function() {
            return open();
          }).then(function(o) {
            out.forEach(function(x) {
              x.live = !!o[x.head.by];
            });
            return out.sort(function(a, b) {
              return a.head.when < b.head.when ? 1 : -1;
            });
          });
        }
        function pick(l, id, base, mine) {
          l = l.filter(function(x) {
            return !x.live && (x.id === id || x.id.indexOf(id + "~") === 0);
          });
          if (!l.length) return null;
          var b = typeof base === "function" ? base() : base, rank = function(x) {
            return mine.lastIndexOf(x.head.by);
          };
          return l.filter(function(x) {
            return b == null || x.head.base === b;
          }).sort(function(x, y) {
            return rank(y) - rank(x);
          })[0] || l.filter(function(x) {
            return x.id === id;
          })[0] || null;
        }
        function find(id, base) {
          return first().then(every).then(function(l) {
            var x = pick(l, id, base, MINE.concat(WIN));
            if (x) {
              AT[id] = x.id;
              BY[id] = x.head.by;
            } else delete AT[id];
            return x;
          });
        }
        function write(rid, head, keep, acts, was, token) {
          var ok = true;
          return tx("readwrite", function(s) {
            var k = "unsaved:" + rid, on = !!(acts && acts.length), q = s.get(k + TAIL);
            q.onsuccess = function() {
              var r = q.result, theirs = r && r.by !== head.by && !(was && (r.by || "-") === was);
              if (keep < 0) {
                if (r && r.token === token) return;
                var c0 = s.count(all(k));
                c0.onsuccess = function() {
                  if (on) s.put(acts, k + "#" + ask.pad(r ? c0.result : 0, 6) + TAIL);
                  s.put(Object.assign({}, head, { token: token }), k + TAIL);
                };
                return;
              }
              if (theirs || keep && !r) {
                ok = false;
                return;
              }
              if (on) {
                s.put(acts, k + "#" + ask.pad(keep, 6) + TAIL);
                ask.did("unsavedPut");
              }
              s.put(head, k + TAIL);
              s["delete"](ask.between(k + "#" + ask.pad(keep + (on ? 1 : 0), 6), k + "#\uFFFF"));
            };
            return null;
          }).then(function() {
            return ok;
          });
        }
        function nextTo(id, by) {
          return id + "~" + by + (more++ ? "." + more : "");
        }
        function apart(rid) {
          return tx("readwrite", function(s) {
            var k = "unsaved:" + rid, q = s.get(k + TAIL);
            if (rid.indexOf("~") > 0) return null;
            q.onsuccess = function() {
              if (!q.result) return;
              var to = k + "~" + String(q.result.when).replace(/[^0-9]/g, ""), c = s.openCursor(all(k));
              s.put(q.result, to + TAIL);
              s["delete"](k + TAIL);
              c.onsuccess = function() {
                var r = c.result, key = r && String(r.key);
                if (!r) return;
                if (key.slice(-TAIL.length) === TAIL) {
                  s.put(r.value, to + key.slice(k.length));
                  r["delete"]();
                }
                r["continue"]();
              };
            };
            return null;
          });
        }
        function settle(x) {
          var t = x.t, id = t && String(t.id), rid = t && String(t.at || t.id), gone = function() {
            try {
              ask.small().removeItem(x.k);
            } catch (e) {
            }
          };
          if (!t) {
            gone();
            return Promise.resolve();
          }
          return (t.keep < 0 ? every().then(function(l) {
            var p = pick(l, id, t.head.base, t.mine || []);
            if (p && p.head.base === t.head.base) return write(p.id, t.head, -1, t.acts, "", x.k + t.head.when);
            return write(l.some(function(y) {
              return y.id === id;
            }) ? ask.beside(id, t.head.by || "0") : id, t.head, 0, t.acts);
          }) : write(rid, t.head, t.keep | 0, t.acts, t.was).then(function(on) {
            return on || t.keep ? on : write(nextTo(id, t.head.by || "0"), t.head, 0, t.acts);
          })).then(gone, function() {
          });
        }
        function first() {
          var go = function() {
            return slots().reduce(function(p, x) {
              return p.then(function() {
                return settle(x);
              });
            }, Promise.resolve());
          }, L = locks();
          if (!slots().length) return Promise.resolve();
          return L ? L.request(SLOT + "put", go).then(null, function() {
          }) : go();
        }
        return {
          settle: first,
          room: function() {
            hold();
            return spare();
          },
          heads: function() {
            return first().then(every).then(null, function() {
              return [];
            });
          },
          // What was kept of a thing that is another one since, put away under a name of its own, so nothing typed later is written over it
          aside: function(id) {
            var rid = AT[id] || id;
            delete AT[id];
            return first().then(function() {
              return apart(rid);
            }).then(null, function() {
            });
          },
          // The head and at most one part, and those past it go. `keep`: how many parts stand before it, -1 after all that are there. `going`: the page goes away. `was`: whose parts it took over.
          // False where another window's stands there: the next one goes beside it, whole
          put: function(id, head, keep, acts, going, was) {
            hold();
            head = Object.assign({}, head, { by: WIN });
            atOnce(id, going ? { id: id, at: AT[id], head: head, keep: keep, acts: acts || [], was: was, mine: MINE } : null);
            if (keep < 0) return Promise.resolve(true);
            return write(AT[id] || id, head, keep, acts, was).then(function(on) {
              if (!on) AT[id] = nextTo(id, WIN);
              return on;
            });
          },
          head: function(id, base) {
            return find(id, base).then(function(x) {
              return x && x.head;
            }, function() {
              return null;
            });
          },
          get: function(id, base) {
            var parts = [], x;
            hold();
            return find(id, base).then(function(y) {
              x = y;
              return x && tx("readonly", function(s) {
                var c = s.openCursor(all("unsaved:" + x.id));
                c.onsuccess = function() {
                  var r = c.result;
                  if (!r) return;
                  if (String(r.key).slice(-TAIL.length) === TAIL) parts.push(r.value);
                  r["continue"]();
                };
                return null;
              });
            }).then(function() {
              return x ? { head: x.head, parts: parts } : null;
            }, function() {
              return null;
            });
          },
          // Let go: what this window keeps, or with `all1` everything of that thing. Never what another window keeps there
          drop: function(id, all1) {
            var rid = AT[id] || id, by = AT[id] ? BY[id] : WIN;
            delete AT[id];
            atOnce(id);
            return tx("readwrite", function(s) {
              var k = "unsaved:" + rid, q = s.get(k + TAIL), away = function(x) {
                s["delete"](all(x));
                s["delete"](x + TAIL);
              };
              if (all1) {
                s["delete"](ask.between("unsaved:" + id + "~", "unsaved:" + id + "~\uFFFF"));
                away("unsaved:" + id);
                return null;
              }
              q.onsuccess = function() {
                if (q.result && (q.result.by === WIN || q.result.by === by)) away(k);
              };
              return null;
            }).then(null, function() {
            });
          }
        };
      })(),
      // Everything kept for this copy of the page by its kind, each once and whole, for a backup; and all of it put back in the place of what stands
      everything: function() {
        return db().then(function(d) {
          return new Promise(function(ok, no) {
            var out = {}, tail = TAIL, t = d.transaction(STORE, "readonly"), q = t.objectStore(STORE).openCursor();
            var parts = {};
            q.onsuccess = function() {
              var c = q.result;
              if (!c) return;
              var k = String(c.key);
              if (k.slice(-tail.length) === tail) {
                k = k.slice(0, -tail.length);
                var m = PART_KEY.exec(k);
                if (m) (parts[m[1]] = parts[m[1]] || [])[+m[2]] = c.value;
                else if (!/^(unsaved|was):/.test(k)) out[k] = c.value;
              }
              c.continue();
            };
            t.oncomplete = function() {
              Object.keys(out).forEach(function(k) {
                if (piecesOf(k, out[k])) out[k] = ask.sources().whole(out[k], parts[k] || []);
              });
              ok(out);
            };
            t.onerror = t.onabort = function() {
              no(t.error);
            };
          });
        });
      },
      restore: function(all) {
        return tx("readwrite", function(st) {
          var q = st.getAllKeys();
          q.onsuccess = function() {
            (q.result || []).forEach(function(k) {
              if (mineKey(splitKey(k))) st["delete"](k);
            });
            Object.keys(all).forEach(function(k) {
              var c = cutFor(k, all[k]);
              st.put(c.head, keyOf(k));
              c.parts.forEach(function(p, i) {
                st.put(p, k + "#" + i + TAIL);
                ask.did("partPut");
              });
            });
          };
          return null;
        });
      },
      // What the rule of the earlier versions keeps with
      versions: VT,
      // `sure`: it fails where the record could not be read, instead of the nothing that says none is kept
      kept: function(kind, sure) {
        var parts = [];
        return tx("readonly", function(s) {
          var q = s.get(keyOf(kind));
          q.onsuccess = function() {
            for (var n = piecesOf(kind, q.result), i = 0; i < n; i++) (function(i2) {
              var g = s.get(kind + "#" + i2 + TAIL);
              g.onsuccess = function() {
                parts[i2] = g.result;
                ask.did("partGet");
              };
            })(i);
          };
          return q;
        }).then(function(v) {
          if (!v) return null;
          if (!piecesOf(kind, v)) return whenHeld(v);
          var w = ask.sources().whole(v, parts);
          heldAs(kind, ask.sources().bulk ? ask.sources().bulk(w) : [], markOf(v));
          return whenHeld(w);
        }).then(function(v) {
          delete LOST[kind];
          return v;
        }, function(e) {
          LOST[kind] = e && e.none ? "none" : 1;
          if (sure) throw e || new Error(NOTREAD);
          return null;
        });
      },
      NOTREAD: NOTREAD,
      unread: function(kind) {
        return !!unreadOf(kind);
      },
      // The mark of the writing a list of rows was read from or written by
      mark: function(rows) {
        var h = HELD && rows && typeof rows === "object" ? HELD.get(rows) : null;
        return h ? h.v : "";
      },
      // A record's head alone: a source's rows stay where they are until its page is opened
      head: function(kind) {
        return tx("readonly", function(s) {
          ask.did("headGet");
          return s.get(keyOf(kind));
        }).then(function(v) {
          return v == null ? null : whenHeld(v);
        }, function() {
          return null;
        });
      },
      // Whether another window kept this kind since the record in hand was read or written
      behind: function(kind, data) {
        return tx("readonly", function(s) {
          ask.did("headGet");
          return s.get(keyOf(kind));
        }).then(function(h) {
          return isBehind(kind, h, data);
        }, function() {
          return false;
        });
      },
      BEHIND: BEHIND,
      // A source kept before it had a summary, or a count of its checks: these beside its head, and nothing else
      tile: function(kind, t, hl) {
        if (!PARTED.test(kind || "") || !(t || hl)) return Promise.resolve(null);
        return tx("readwrite", function(s) {
          var q = s.get(keyOf(kind));
          q.onsuccess = function() {
            var h = q.result, ch = false;
            if (h && typeof h === "object" && h.data) {
              if (t && !(ask.sources() && ask.sources().briefOf(h.tile))) {
                h.tile = t;
                ch = true;
              }
              if (hl && !h.health) {
                h.health = hl;
                ch = true;
              }
              if (ch) s.put(h, keyOf(kind));
            }
          };
          return null;
        }).then(null, function() {
          return null;
        });
      },
      // The rules its formulas are worked out by now, in its head and nothing else
      marked: function(kind, mark, data) {
        return tx("readwrite", function(s) {
          var q = s.get(keyOf(kind));
          q.onsuccess = function() {
            var h = q.result;
            if (h && h.data && h.data.source && !isBehind(kind, h, data)) {
              h.data = Object.assign({}, h.data, { source: Object.assign({}, h.data.source, { ruled: mark }) });
              s.put(h, keyOf(kind));
            }
          };
          return null;
        }).then(null, function() {
          return null;
        });
      },
      // `o.made` what the save did, so what stood before it joins the earlier versions; `o.on` the data the record was made from: where another window wrote since, nothing is written and it fails with `BEHIND`;
      // `o.join` what is to stand in the place of what stands, asked in the very transaction that writes, so no other window comes between
      keep: function(record, kind, o) {
        if (piecesOf(kind, record)) return Promise.reject(new Error("A data source's rows are not read yet: nothing was kept."));
        var no = unreadOf(kind);
        if (no) return Promise.reject(no);
        var held = null;
        o = o || {};
        if (o.join) return tx("readwrite", function(s) {
          var q = s.get(keyOf(kind));
          q.onsuccess = function() {
            record = o.join(q.result || null);
            if (record) s.put(record, keyOf(kind));
            else s["delete"](keyOf(kind));
          };
          return null;
        }).then(function() {
          moved();
          tellAll(kind);
          return record;
        });
        var go = function() {
          return tx("readwrite", function(s) {
            var put = function() {
              putParted(s, kind, record, function(of, v) {
                held = [of, v];
              }, o);
            };
            o.wait = o.late = false;
            if (!o.on) {
              put();
              return null;
            }
            var q = s.get(keyOf(kind));
            q.onsuccess = function() {
              if (isBehind(kind, q.result, o.on)) o.late = true;
              else put();
            };
            return null;
          }).then(function(v) {
            if (o.late) throw new Error(BEHIND);
            if (!o.wait) {
              whenHeld(record);
              if (PARTED.test(kind || "")) WROTE[kind] = String(record && record.when || "");
            }
            if (o.wait) return versed().then(function() {
              if (!ask.versions()) throw new Error("kept");
              return go();
            });
            if (held) heldAs(kind, held[0], held[1]);
            moved();
            return v;
          });
        };
        return o.made ? versed().then(go) : go();
      },
      // Taken away: its parts and its earlier versions with it
      forget: function(kind) {
        var no = unreadOf(kind);
        if (no) return Promise.reject(no);
        return tx("readwrite", function(s) {
          if (PARTED.test(kind || "")) {
            dropParts(s, kind, 0);
            var w = "was:" + kind, qw = s.getAllKeys(ask.between(w, w + "\uFFFF"));
            qw.onsuccess = function() {
              (qw.result || []).forEach(function(k) {
                var x = splitKey(k);
                if (mineKey(x) && x.kind.split(/[~#]/)[0] === w) s["delete"](k);
              });
            };
          }
          if (IN_ART) {
            var q = s.getAllKeys(), own = keyOf(kind).slice(0, -TAIL.length);
            q.onsuccess = function() {
              (q.result || []).forEach(function(k) {
                var x = splitKey(k), m = x && PART_KEY.exec(x.kind);
                if (x && (m ? m[1] : x.kind) === own) s["delete"](k);
              });
            };
          }
          return s["delete"](keyOf(kind));
        }).then(function(v) {
          moved();
          return v;
        });
      }
    };
  }

  // packages/ground-reading/src/ingest-cells.ts
  function fileCells(later) {
    function entire(x) {
      return x === Math.floor(x) ? x : +x.toPrecision(15);
    }
    function round(x, d) {
      if (!isFinite(x)) return x;
      var neg = x < 0, a = Math.abs(x), long = a.toFixed(d + 60), cut = long.length - 60, rest = long.slice(cut);
      var out;
      if (/^50*$/.test(rest)) {
        var head = long.slice(0, cut).replace(".", ""), last = +head.charAt(head.length - 1), n = Number(long.slice(0, cut));
        out = last % 2 === 0 ? n : Number((n + Math.pow(10, -d)).toFixed(d));
      } else out = Number(a.toFixed(d));
      return neg ? -out : out;
    }
    var DIRTY = /[\ufeff\u200b\u00a0\u202f\u2007\u2009\r]|^[ \t\n]|[ \t\n]$/;
    function clean(s) {
      return DIRTY.test(s) ? s.replace(/[\ufeff\u200b]/g, "").replace(/[\u00a0\u202f\u2007\u2009]/g, " ").replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, "").replace(/\r\n?/g, "\n") : s;
    }
    var FACT_K = null, FACT_R = null, FACT_N = 0, FACT_IN = 0, FACT_MOST = 262144, FACT_LAST = null, FACT_REC = null, RUN = null, RUN_R = null, RUN_AT = 0, RULED = { worked: 0, asked: 0, looked: 0 };
    var FACT_WORDS = { pa: null, ne: null, nu: null, un: "", sz: null, md: null, mm: null, st: null }, DIGIT = /[0-9]/, LETTER = /[A-Za-z\u00c0-\u024f]/;
    function factRoom(n) {
      FACT_N = n;
      FACT_K = new Array(n * 2);
      FACT_R = new Array(n * 2);
      FACT_IN = 0;
    }
    function factRun(vals) {
      var i, v, last;
      RUN = vals ? [] : null;
      if (vals) for (i = 0; i < vals.length; i++) {
        v = vals[i];
        if (typeof v === "string" && v !== last) {
          RUN.push(v);
          last = v;
        }
      }
      RUN_R = vals ? new Array(RUN.length) : null;
      RUN_AT = 0;
    }
    function fact(s) {
      RULED.asked++;
      if (s === FACT_LAST) return FACT_REC;
      var r, i;
      if (RUN) {
        i = RUN_AT;
        RULED.looked++;
        if (RUN[i] !== s) {
          RULED.looked += 3;
          i = RUN[0] === s ? 0 : i > 0 && RUN[i - 1] === s ? i - 1 : RUN[i + 1] === s ? i + 1 : -1;
        }
        if (i >= 0) {
          r = RUN_R[i];
          if (r === void 0) r = RUN_R[i] = factOf(s);
          RUN_AT = i + 1;
          FACT_LAST = s;
          FACT_REC = r;
          return r;
        }
      }
      r = factOf(s);
      FACT_LAST = s;
      FACT_REC = r;
      return r;
    }
    function factOf(s) {
      if (!DIGIT.test(s)) return FACT_WORDS;
      if (!FACT_K) factRoom(4096);
      else if (FACT_IN > FACT_N && FACT_N < FACT_MOST) factRoom(FACT_N * 8);
      var h = 2166136261 ^ s.length, n = s.length, i, a, r;
      if (n <= 40) for (i = 0; i < n; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
      else {
        for (i = 0; i < 24; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
        for (i = n - 16; i < n; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
      }
      a = ((h ^ h >>> 15) & FACT_N - 1) * 2;
      if (FACT_K[a] === s) return FACT_R[a];
      if (FACT_K[a + 1] === s) {
        r = FACT_R[a + 1];
        FACT_K[a + 1] = FACT_K[a];
        FACT_R[a + 1] = FACT_R[a];
        FACT_K[a] = s;
        FACT_R[a] = r;
        return r;
      }
      r = { pa: void 0, ne: void 0, nu: void 0, un: void 0, sz: void 0, md: void 0, mm: void 0, st: void 0 };
      if (!LETTER.test(s)) {
        r.un = "";
        r.sz = null;
      }
      FACT_K[a + 1] = FACT_K[a];
      FACT_R[a + 1] = FACT_R[a];
      FACT_K[a] = s;
      FACT_R[a] = r;
      FACT_IN++;
      return r;
    }
    function forgetCells() {
      FACT_K = FACT_R = FACT_LAST = FACT_REC = RUN = RUN_R = null;
      FACT_N = FACT_IN = RUN_AT = 0;
    }
    var EMPTY = ["", "null", "none", "n/a", "nan", "-", "#n/a", "#null!", "#div/0!", "#value!", "#ref!", "#name?", "#num!", "#getting_data", "#spill!", "#calc!", "#error!", "#cycle!"];
    var EMPTY_LEN = 0, EMPTY_AT = [];
    EMPTY.forEach(function(w) {
      EMPTY_LEN = Math.max(EMPTY_LEN, w.length);
      if (w) EMPTY_AT[w.charCodeAt(0)] = EMPTY_AT[w.toUpperCase().charCodeAt(0)] = 1;
    });
    function isNum(v) {
      return typeof v === "number";
    }
    function saysIn(v) {
      return typeof v === "string" ? clean(v) : v == null ? "" : text(v) || "";
    }
    function text(v) {
      if (v == null) return null;
      if (v === true || v === false) return v ? "TRUE" : "FALSE";
      if (isNum(v)) return isFinite(v) ? String(v) : null;
      if (typeof v !== "string") return null;
      var s = clean(v), c;
      if (s.length > EMPTY_LEN) return s;
      c = s.charCodeAt(0);
      if (c === c && !EMPTY_AT[c]) return s;
      return EMPTY.indexOf(s.toLowerCase()) >= 0 ? null : s;
    }
    function decode(b) {
      if (b[0] === 239 && b[1] === 187 && b[2] === 191) return new TextDecoder("utf-8").decode(b.subarray(3));
      if (b[0] === 255 && b[1] === 254) return new TextDecoder("utf-16le").decode(b.subarray(2));
      if (b[0] === 254 && b[1] === 255) return new TextDecoder("utf-16be").decode(b.subarray(2));
      var n = Math.min(b.length, 2e3), odd = 0, even = 0, i;
      if (n >= 4) {
        for (i = 0; i < n; i++) if (b[i] === 0) {
          if (i % 2) odd++;
          else even++;
        }
        if (odd * 10 > n * 3 && even * 10 < n) return new TextDecoder("utf-16le").decode(b);
        if (even * 10 > n * 3 && odd * 10 < n) return new TextDecoder("utf-16be").decode(b);
      }
      try {
        return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(b);
      } catch (e) {
        return new TextDecoder("windows-1252").decode(b);
      }
    }
    var NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
    function entities(s) {
      if (s.indexOf("&") < 0) return s;
      return s.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, function(all2, e) {
        if (e.charAt(0) !== "#") return Object.prototype.hasOwnProperty.call(NAMED, e) ? NAMED[e] : all2;
        var n = /[xX]/.test(e.charAt(1)) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return n > 0 && n <= 1114111 && !(n >= 55296 && n <= 57343) ? String.fromCodePoint(n) : all2;
      });
    }
    function delimiter(source) {
      var lines = [], all2 = source.slice(0, 2e4).split(/\r\n|\r|\n/), i, j, best = ",", top = 0;
      for (i = 0; i < all2.length && lines.length < 20; i++) if (clean(all2[i]) !== "") lines.push(all2[i]);
      [",", ";", "	", "|"].forEach(function(d) {
        var n = 0;
        lines.forEach(function(line) {
          var q = false;
          for (j = 0; j < line.length; j++) {
            var c = line.charAt(j);
            if (c === '"') q = !q;
            else if (c === d && !q) n++;
          }
        });
        if (n > top) {
          best = d;
          top = n;
        }
      });
      return best;
    }
    function delimited(source, d) {
      var rows = [], row = [], cell = "", q = false, i, c, n = source.length;
      function endRow() {
        row.push(cell);
        cell = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        else (rows.gap || (rows.gap = [])).push(rows.length);
        row = [];
      }
      rows.sep = d;
      for (i = 0; i < n; i++) {
        c = source.charAt(i);
        if (q) {
          if (c === '"') {
            if (source.charAt(i + 1) === '"') {
              cell += '"';
              i++;
            } else q = false;
          } else {
            cell += c;
            if (c === "\n") (rows.gap || (rows.gap = [])).push(rows.length + 1);
          }
        } else if (c === '"') q = true;
        else if (c === d) {
          row.push(cell);
          cell = "";
        } else if (c === "\n" || c === "\r") {
          if (c === "\r" && source.charAt(i + 1) === "\n") i++;
          endRow();
        } else cell += c;
      }
      endRow();
      return rows;
    }
    function all(re, s, fn) {
      var m;
      re.lastIndex = 0;
      while (m = re.exec(s)) fn(m);
    }
    function htmlTable(source) {
      var rows = [];
      all(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, source, function(r) {
        var row = [];
        rows.push(row);
        all(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi, r[1], function(c) {
          row.push(entities(c[1].replace(/<[^>]*>/g, "")));
        });
      });
      if (/<t[dh]\b[^>]*\b(?:row|col)span\s*=/i.test(source)) rows.laid = htmlLaid(source);
      return rows;
    }
    function htmlLaid(source) {
      var rows = [], cov = /* @__PURE__ */ new Map(), over = [];
      all(/<tr\b[^>]*>([\s\S]*?)<\/tr>|<\/table\b/gi, source, function(r) {
        if (r[1] === void 0) {
          over = [];
          return;
        }
        var row = [], at = 0, on = {}, next = [], free = function() {
          while (over[at]) row[at++] = "";
        };
        rows.push(row);
        all(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/gi, r[1], function(c) {
          var v = entities(c[2].replace(/<[^>]*>/g, "")), n = function(k) {
            var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*[\"']?\\s*([0-9]+)", "i").exec(c[1]);
            return m ? Math.max(1, Math.min(+m[1], k === "colspan" ? 1e3 : 65534)) : 1;
          }, w = n("colspan"), h = n("rowspan"), i;
          free();
          for (i = 0; i < w; i++) {
            row[at] = i ? "" : v;
            if (h > 1) next[at] = { n: h - 1, v: i ? "" : v, r: row };
            at++;
          }
        });
        for (at = 0; at < over.length || at < row.length; at++) {
          if (over[at]) {
            if (row[at] === void 0) row[at] = "";
            if (text(over[at].v) !== null) on[at] = [over[at].v, over[at].r];
            if (over[at].n > 1 && !next[at]) next[at] = { n: over[at].n - 1, v: over[at].v, r: over[at].r };
          } else if (row[at] === void 0) row[at] = "";
        }
        if (Object.keys(on).length) cov.set(row, on);
        over = next;
      });
      if (cov.size) rows.cov = cov;
      return rows;
    }
    function coveredIn(rows, no, mg, fn) {
      var n = rows.length, find = function(r) {
        var a = 0, b = n, m;
        if (!no) return r;
        while (a < b) {
          m = a + b >> 1;
          if (no[m] < r) a = m + 1;
          else b = m;
        }
        return a;
      };
      (mg || []).forEach(function(q) {
        if (!Array.isArray(q) || !(q[2] > 1)) return;
        var i0 = find(q[0]), i, v;
        if (!(i0 >= 0 && i0 < n) || no && no[i0] !== q[0]) return;
        v = (rows[i0] || [])[q[1]];
        if (v == null || v === "") return;
        for (i = i0 + 1; i < n && (no ? no[i] : i) < q[0] + q[2]; i++) fn(i, q[1], i0);
      });
    }
    function mergesOf(t) {
      if (!t || !t.mg || !t.mg.length) return null;
      if (t.mgs) return t.mgs;
      var no = t.no || null, own = /* @__PURE__ */ new Set(), n = t.length, key = function(r, c) {
        return r * 16384 + c;
      };
      (t.fx || []).forEach(function(q) {
        own.add(key(no ? no[q[0]] : q[0], q[1]));
      });
      (t.aside || []).forEach(function(q) {
        own.add(key(q[0], q[1]));
      });
      return t.mgs = t.mg.filter(function(q) {
        var a = 0, b = n, i, c, r, sr;
        while (a < b) {
          i = a + b >> 1;
          if ((no ? no[i] : i) < q[0]) a = i + 1;
          else b = i;
        }
        for (i = a; i < n && (sr = no ? no[i] : i) < q[0] + q[2]; i++) {
          r = t[i] || [];
          for (c = q[1]; c < q[1] + q[3] && (c < r.length || own.size) && c < 16384; c++) {
            if (sr === q[0] && c === q[1]) continue;
            if (r[c] != null && r[c] !== "" || own.has(key(sr, c))) return false;
          }
        }
        return true;
      });
    }
    function coversOf(t, mg) {
      if (t && t.cov) return t.cov;
      var M = /* @__PURE__ */ new Map(), l = mg ? mg.l : mergesOf(t);
      if (!t || !l) return null;
      coveredIn(t, mg ? mg.at || null : t.no || null, l, function(i, c, i0) {
        var o = M.get(t[i]);
        if (!o) M.set(t[i], o = {});
        if (!o[c]) o[c] = [t[i0][c], t[i0]];
      });
      return M.size ? M : null;
    }
    function coversIn(rows, hi, cov) {
      if (!cov) return null;
      var top = new Set(rows.slice(0, hi + 1)), M = /* @__PURE__ */ new Map();
      cov.forEach(function(o, r) {
        var k = Object.keys(o), l = k.filter(function(c) {
          return !top.has(o[c][1]);
        }), x;
        if (!l.length) return;
        if (l.length < k.length) {
          x = {};
          l.forEach(function(c) {
            x[c] = o[c];
          });
          o = x;
        }
        M.set(r, o);
      });
      return M.size ? M : null;
    }
    function htmlTables(source) {
      var S = source.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, ""), open = [], found = [], heads = [], words = function(t) {
        return clean(entities(t.replace(/<[^>]*>/g, " "))).replace(/\s+/g, " ").slice(0, 60);
      };
      all(/<(\/?)table\b[^>]*>|<(h[1-6])\b[^>]*>([\s\S]*?)<\/\2\s*>/gi, S, function(m) {
        if (m[2]) {
          if (words(m[3])) heads.push({ at: m.index, t: words(m[3]) });
          return;
        }
        if (!m[1]) {
          var t = { a: m.index, b: S.length, kids: [], up: open[open.length - 1] || null };
          if (t.up) t.up.kids.push(t);
          open.push(t);
          found.push(t);
        } else if (open.length) open.pop().b = m.index;
      });
      if (found.length < 2) return null;
      var full = function(r) {
        return r.filter(function(c) {
          return text(c) !== null;
        }).length;
      }, wide = function(l2) {
        return l2.reduce(function(n, r) {
          return Math.max(n, later.wideOf(r));
        }, 0);
      }, last = {}, out = [], names2 = [];
      found.forEach(function(t) {
        var own = "", at = t.a, cap;
        t.kids.forEach(function(k) {
          own += S.slice(at, k.a);
          at = k.b;
        });
        own += S.slice(at, t.b);
        cap = /<caption\b[^>]*>([\s\S]*?)<\/caption/i.exec(own);
        var l0 = htmlTable(own), l2 = (l0.laid || l0).filter(full), cov = (l0.laid || l0).cov, h = heads.filter(function(x2) {
          return x2.at < t.a;
        }).pop(), id = t.up ? t.up.a : -1, p = last[id], first = /<tr\b[^>]*>([\s\S]*?)<\/tr>/i.exec(own), th = !!first && /<th\b/i.test(first[1]) && !/<td\b/i.test(first[1]);
        if (!l2.length) return;
        if (cov) l2.cov = cov;
        var x = { rows: l2, name: cap && words(cap[1]) || "", h: h && (!p || h.at > p.a) ? h.t : "", a: t.a, joined: [] }, said = !!x.name || p && !!x.h;
        var W = wide(l2), figs = later.figCols(l2.slice(1), W, ""), told = th || figs.length > 0 && figs.every(function(c) {
          return later.wordAt(l2[0], c);
        }), low = function(r) {
          return r.map(function(c) {
            return clean(c).toLowerCase();
          }).join("\n");
        };
        if (p && !t.kids.length && wide(p.rows) === W) {
          var again = low(p.rows[0]) === low(l2[0]), over = p.rows.length > 1 ? later.figCols(p.rows.slice(1), W, "") : [];
          if (again && !said || !told && over.every(function(c) {
            return !later.wordAt(l2[0], c);
          })) {
            var more = again ? l2.slice(1) : l2;
            more.forEach(function(r) {
              p.rows.push(r);
            });
            if (cov) {
              if (p.rows.cov) cov.forEach(function(o, r) {
                p.rows.cov.set(r, o);
              });
              else p.rows.cov = cov;
            }
            if (said) p.joined.push([x.name || x.h, more.length]);
            p.a = t.a;
            return;
          }
        }
        if (out.length && !told && l2.length > 1) {
          x.bare = true;
          x.rows = [Array.from({ length: W }, function(n, c) {
            return "Column " + (c + 1);
          })].concat(l2);
          if (cov) x.rows.cov = cov;
        }
        last[id] = x;
        out.push(x);
      });
      var small = out.filter(function(x) {
        return x.rows.length < 2;
      }).map(function(x) {
        return x.rows[0].filter(function(c) {
          return text(c) !== null;
        }).map(clean).join(" ").slice(0, 60);
      });
      out = out.filter(function(x) {
        return x.rows.length > 1;
      });
      if (!out.length) return null;
      out.forEach(function(x) {
        if (x.joined.length) x.rows.joined = x.joined;
        if (x.bare) x.rows.bare = 1;
      });
      var l = out.map(function(x) {
        return x.rows;
      });
      l.beside = small;
      l.names = out.map(function(x, i) {
        var t = x.name || x.h || "Table " + (i + 1), n = 1, b = t;
        while (names2.indexOf(t.toLowerCase()) >= 0) t = b.slice(0, 56) + " " + ++n;
        names2.push(t.toLowerCase());
        return t;
      });
      return l;
    }
    var NS = "(?:[a-zA-Z0-9]+:)?", PLAIN = /^-?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?$/, HID = /\bhidden="(1|true)"/;
    function inner(xml) {
      var out = "";
      all(new RegExp("<" + NS + "t\\b[^>]*>([\\s\\S]*?)</" + NS + "t>", "g"), xml.replace(new RegExp("<" + NS + "rPh\\b[\\s\\S]*?</" + NS + "rPh>", "g"), ""), function(m) {
        out += m[1];
      });
      return entities(out);
    }
    function formatKind(code) {
      var c = String(code).replace(/"[^"]*"|\\.|_.|\*./g, "").split(";")[0].toLowerCase();
      if (/\[(h+|m+|s+)\]/.test(c)) return "dur";
      c = c.replace(/\[[^\]]*\]/g, "").trim();
      if (/^0{2,}$/.test(c)) return "zero " + c.length;
      c = c.replace(/am\/pm|a\/p/g, "h").replace(/a{3,}/g, "d").replace(/(s)\.0+/g, "$1").replace(/(d)t(h)/g, "$1 $2");
      if (/[0#?@]/.test(c) || /[a-z]/.test(c.replace(/[ymdhsgeb]/g, ""))) return "";
      c = c.replace(/(h[^a-z]*)m+/g, "$1").replace(/m+([^a-z]*s)/g, "$1");
      var hour = /[hs]/.test(c), day = /d/.test(c), mon = /m/.test(c), year = /[yegb]/.test(c);
      return day ? hour ? "day time" : "day" : mon ? "month" : year ? "year" : hour ? "time" : "";
    }
    function formatOf(id) {
      return id === 17 ? "month" : id === 22 ? "day time" : id >= 14 && id <= 16 || id >= 27 && id <= 31 || id >= 34 && id <= 36 || id >= 50 && id <= 58 ? "day" : id >= 18 && id <= 21 || id === 32 || id === 33 || id === 45 || id === 47 ? "time" : id === 46 ? "dur" : "";
    }
    function figureKind(code) {
      var c = String(code), bare = c.replace(/"[^"]*"|\\.|\[[^\]]*\]|_.|\*./g, "").split(";")[0], d = (/\.([0#?]+)/.exec(bare) || ["", ""])[1].length, sign = (c.split(";")[0].match(/\[\$[^\]-]*|"[^"]*"|\\?[$\u20ac\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1]/g) || []).join(" ").replace(/\[\$(?=[^ ])/g, ""), cur;
      if (!/[0#?]/.test(bare)) return "";
      if (bare.indexOf("%") >= 0) return "pct " + d;
      cur = sign ? later.currencyOf(sign) : null;
      if (cur) return "cur " + cur + " " + d;
      return /[eE?\/]/.test(bare) || /^\s*0{2,}\s*$/.test(bare) || /"[^"]*[^\s"][^"]*"|\\[A-Za-z]/.test(c.split(";")[0]) ? "" : "num " + d + (/,[0#]/.test(bare) ? " 1" : " 0");
    }
    function figureOf(id) {
      return id === 5 || id === 6 || id === 42 ? "cur USD 0" : id === 7 || id === 8 || id === 44 ? "cur USD 2" : id === 9 ? "pct 0" : id === 10 ? "pct 2" : id === 1 ? "num 0 0" : id === 2 ? "num 2 0" : id === 3 || id === 37 || id === 38 || id === 41 ? "num 0 1" : id === 4 || id === 39 || id === 40 || id === 43 ? "num 2 1" : "";
    }
    function formats(styles, wb) {
      var own = {}, figs = {}, of = [], fig = [], any = false, at = function(tag, k) {
        var q = new RegExp("[ \\t\\r\\n]" + k + '="([^"]*)"').exec(tag);
        return q ? entities(q[1]) : "";
      };
      var part = function(tag) {
        var m = new RegExp("<" + NS + tag + "\\b[^>]*>([\\s\\S]*?)</" + NS + tag + ">").exec(styles || "");
        return m ? m[1] : "";
      };
      all(new RegExp("<" + NS + "numFmt\\b[^>]*>", "g"), part("numFmts"), function(m) {
        own[at(m[0], "numFmtId")] = formatKind(at(m[0], "formatCode"));
        figs[at(m[0], "numFmtId")] = figureKind(at(m[0], "formatCode"));
      });
      all(new RegExp("<" + NS + "xf\\b[^>]*>", "g"), part("cellXfs"), function(m) {
        var id = at(m[0], "numFmtId"), k = has(own, id) ? own[id] : formatOf(+id);
        if (k) any = true;
        of.push(k);
        k = has(figs, id) ? figs[id] : figureOf(+id);
        if (k) any = true;
        fig.push(k);
      });
      return { of: of, fig: fig, late: /<(?:[a-zA-Z0-9]+:)?workbookPr\b[^>]*[ \t\r\n]date1904="(1|true)"/.test(wb || ""), any: any };
    }
    function bookForms(files, open) {
      var part = function(n) {
        return files[n] ? Promise.resolve().then(function() {
          return open(n);
        }).then(null, function(e) {
          if (e && e.unreadable) throw e;
          return "";
        }) : "";
      };
      return Promise.all([part("xl/styles.xml"), part("xl/workbook.xml")]).then(function(x) {
        return formats(x[0], x[1]);
      });
    }
    function formatted(v, kind, late) {
      if (!kind || kind === "time" || kind === "dur") return v;
      if (kind.slice(0, 4) === "zero") {
        if (v < 0 || v !== Math.floor(v) || v > 1e15) return v;
        var t = String(v);
        while (t.length < +kind.slice(5)) t = "0" + t;
        return t;
      }
      var secs = kind === "day time" ? Math.round((v - Math.floor(v)) * 86400) : 0, n = Math.floor(v) + (late ? 1462 : 0) + (secs === 86400 ? 1 : 0);
      if (secs === 86400) secs = 0;
      if (v < (late ? 0 : 1) || n > 73415) return v;
      if (n < 60) n++;
      var d = new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 864e5).toISOString().slice(0, 10), two = function(x) {
        return (x < 10 ? "0" : "") + x;
      };
      if (kind === "year") return +d.slice(0, 4);
      if (kind === "month") return d.slice(0, 7);
      return kind === "day" ? d : d + " " + two(Math.floor(secs / 3600)) + ":" + two(Math.floor(secs / 60) % 60) + (secs % 60 ? ":" + two(secs % 60) : "");
    }
    function dayText(v, late) {
      var d = formatted(v, v !== Math.floor(v) ? "day time" : "day", late);
      if (typeof d !== "string") return "";
      return +d.slice(8, 10) + " " + I_MON3[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) + d.slice(10).replace(/ 00:00$/, "");
    }
    function strings(xml) {
      var out = [];
      all(new RegExp("<" + NS + "si\\b[^>]*?(?:/>|>([\\s\\S]*?)</" + NS + "si>)", "g"), xml, function(m) {
        out.push(inner(m[1] || ""));
      });
      return out;
    }
    function sheet(xml, shared, num, fm, into, after) {
      var rows = [], CELL = new RegExp("<" + NS + "c\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "c>)", "g"), V = new RegExp("<" + NS + "v\\b[^>]*>([\\s\\S]*?)</" + NS + "v>");
      var FX = new RegExp("<" + NS + "f\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "f>)"), fms = xml.indexOf("f>") >= 0 || /<(?:[a-zA-Z0-9]+:)?f[\s\/]/.test(xml);
      rows.fx = [];
      rows.mg = [];
      rows.dy = [];
      rows.hidR = 0;
      rows.hidC = [];
      rows.tm = {};
      rows.nf = into || {};
      rows.wk = {};
      var sd = xml.search(new RegExp("<" + NS + "sheetData\\b"));
      if (sd > 0) all(new RegExp("<" + NS + "col\\b([^>]*?)/?>", "g"), xml.slice(0, sd), function(c) {
        var a = /\bmin="([0-9]+)"/.exec(c[1]), b = /\bmax="([0-9]+)"/.exec(c[1]);
        if (a && b && HID.test(c[1])) rows.hidC.push([+a[1] - 1, +b[1] - 1]);
      });
      all(new RegExp("<" + NS + "row\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "row>)", "g"), xml, function(r) {
        var row = [], at = 0;
        rows.push(row);
        if (r[2] && HID.test(r[1])) rows.hidR++;
        {
          var rn = /\br="([0-9]+)"/.exec(r[1]);
          if (!rows.no) rows.no = [];
          rows.no.push(rn ? +rn[1] - 1 : rows.no.length ? rows.no[rows.no.length - 1] + 1 : after >= 0 ? after + 1 : 0);
        }
        all(CELL, r[2] || "", function(c) {
          var attrs = c[1], body = c[2] || "", ref = /\br="([A-Z]+)[0-9]+"/.exec(attrs), kind = /\bt="([a-zA-Z]+)"/.exec(attrs), v = V.exec(body), raw = v ? v[1] : null, value, i;
          if (ref) {
            at = 0;
            for (i = 0; i < ref[1].length; i++) at = at * 26 + ref[1].charCodeAt(i) - 64;
            at -= 1;
          }
          kind = kind ? kind[1] : "n";
          if (kind === "inlineStr") value = inner(body);
          else if (raw === null) value = null;
          else if (kind === "e") value = entities(raw);
          else if (kind === "s") value = /^[0-9]+$/.test(raw) && +raw < shared.length ? shared[+raw] : null;
          else if (kind === "b") value = raw === "1";
          else if (kind === "str" || kind === "d") value = entities(raw);
          else {
            value = PLAIN.test(raw) ? Number(raw) : null;
            if (fm && fm.any && value !== null) {
              i = /\bs="([0-9]+)"/.exec(attrs);
              wears1(rows, row, at, fm.fig[i ? +i[1] : 0] || (/^(time|dur)$/.test(fm.of[i ? +i[1] : 0]) ? "dur" : ""));
              i = fm.of[i ? +i[1] : 0];
              if (i === "time" || i === "dur") rows.tm[at] = (rows.tm[at] || 0) + 1;
              else if (i) {
                kind = i.slice(0, 4) === "zero" ? "" : dayText(value, fm.late);
                if (kind && at < 16384) rows.dy.push([rows.length - 1, at, kind]);
                value = formatted(value, i, fm.late);
              }
            }
          }
          if (at < 16384) {
            while (row.length < at) row.push(null);
            row.push(value);
          }
          if (fms && at < 16384 && body.indexOf("f") >= 0) {
            var fx = FX.exec(body);
            if (fx) {
              var fk = /\bt="([a-zA-Z]+)"/.exec(fx[1]), si = /\bsi="([0-9]+)"/.exec(fx[1]), fr = /\bref="([^"]*)"/.exec(fx[1]), ft = fx[2] ? entities(fx[2]) : null;
              if (ft || si) rows.fx.push([rows.length - 1, at, ft, fk && fk[1] === "shared" && si ? +si[1] : null, fk && fk[1] === "array" ? fr && /:/.test(fr[1]) && fr[1].split(":")[0] !== fr[1].split(":")[1] ? later.sizeOf(fr[1]) : 2 : null].concat(kind === "e" && raw ? [entities(raw)] : []));
            }
          }
          at += 1;
        });
      });
      if (xml.indexOf("mergeCell ") >= 0) all(new RegExp("<" + NS + 'mergeCell\\b[^>]*?\\bref="\\$?([A-Z]{1,3})\\$?([0-9]+):\\$?([A-Z]{1,3})\\$?([0-9]+)"', "g"), xml, function(m) {
        var col = function(w) {
          for (var n = 0, i = 0; i < w.length; i++) n = n * 26 + w.charCodeAt(i) - 64;
          return n - 1;
        }, a = col(m[1]), b = col(m[3]), q = [Math.min(+m[2], +m[4]) - 1, Math.min(a, b), Math.abs(+m[4] - +m[2]) + 1, Math.abs(b - a) + 1];
        if (q[0] >= 0 && q[1] < 16384 && q[2] * q[3] > 1) rows.mg.push(q);
      });
      return rows;
    }
    function wears1(rows, row, at, kind) {
      worn(rows.wk, at, rows.length - 1, kind);
      if (kind === "dur") kind = "";
      if (!kind && !(rows.nf[at] && rows.nf[at].k.charAt(0) === "p")) return;
      if (!rows.nf[at]) {
        rows.nf[at] = { k: kind, x: /* @__PURE__ */ new Map() };
        if (kind.charAt(0) === "p") rows.forEach(function(o) {
          if (isNum(o[at])) rows.nf[at].x.set(o, "");
        });
      } else if (rows.nf[at].k !== kind) rows.nf[at].x.set(row, kind);
    }
    function worn(wk, c, i, kind) {
      var l = wk[c] || (wk[c] = []);
      if (!l.length || l[l.length - 1] !== kind) l.push(i, kind);
    }
    function sheetNames(wb, rels) {
      var rel = {}, by = {}, m, n = 0, R = /<Relationship\b[^>]*>/g, S2 = /<sheet\b[^>]*>/g, at = function(tag, k) {
        var q = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag);
        return q ? q[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'") : "";
      };
      while (m = R.exec(rels)) rel[at(m[0], "Id")] = at(m[0], "Target").replace(/^\/?(xl\/)?/, "xl/");
      while (m = S2.exec(wb)) {
        var f = rel[at(m[0], "r:id")];
        if (f) by[f] = { name: at(m[0], "name"), hidden: /^(hidden|veryHidden)$/.test(at(m[0], "state")), at: n++ };
      }
      Object.defineProperty(by, "defined", { value: bookNames(wb) });
      return by;
    }
    function bookNames(wb) {
      var out = { all: {}, at: {} }, D = /<definedName\b([^>]*)>([^<]*)<\/definedName>/g, m, k = 0;
      while ((m = D.exec(wb)) && k++ < 2e3) {
        var nm = /(?:^|\s)name="([^"]*)"/.exec(m[1]), loc = /(?:^|\s)localSheetId="([0-9]+)"/.exec(m[1]), t = entities(m[2]).trim();
        if (!nm || /^_xlnm\./i.test(nm[1]) || /(?:^|\s)hidden="(?:1|true)"/.test(m[1]) || !t || /#REF!/.test(t) || t.length > 500 || !/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(nm[1])) continue;
        var to = loc ? out.at[loc[1]] || (out.at[loc[1]] = {}) : out.all;
        to[nm[1].toUpperCase()] = t;
      }
      return out;
    }
    function beside(names2, has2, text2) {
      var out = {}, at = function(tag, k) {
        var q = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag);
        return q ? entities(q[1]) : "";
      };
      var path = function(from, to) {
        if (to.charAt(0) === "/") return to.slice(1);
        var p = from.split("/").slice(0, -1);
        to.split("/").forEach(function(x) {
          if (x === "..") p.pop();
          else if (x !== ".") p.push(x);
        });
        return p.join("/");
      };
      var rels = function(part) {
        var p = part.replace(/([^\/]+)$/, "_rels/$1.rels");
        if (!has2(p)) return Promise.resolve([]);
        return text2(p).then(function(x) {
          var l = [], m, R = /<Relationship\b[^>]*>/g;
          while (m = R.exec(x)) l.push({ type: at(m[0], "Type"), to: path(part, at(m[0], "Target")) });
          return l;
        });
      };
      var cell = function(a) {
        var m = /^\$?([A-Z]+)\$?([0-9]+)$/.exec(a), c = 0, i;
        if (!m) return null;
        for (i = 0; i < m[1].length; i++) c = c * 26 + m[1].charCodeAt(i) - 64;
        return [+m[2] - 1, c - 1];
      };
      var pivot = function(part) {
        return text2(part).then(function(x) {
          var loc = new RegExp("<" + NS + "location\\b[^>]*>").exec(x), ref = loc ? at(loc[0], "ref").split(":") : [], a = cell(ref[0] || ""), b = cell(ref[1] || ref[0] || "");
          if (!a || !b) return null;
          var over = +at(loc[0], "rowPageCount") || 0, p = { ref: [Math.max(0, a[0] - (over ? over + 1 : 0)), a[1], b[0], Math.max(b[1], a[1] + (over ? 1 : 0))], from: "", inside: false, body: a[0] };
          return rels(part).then(function(l) {
            var c = l.filter(function(r) {
              return /\/pivotCacheDefinition$/.test(r.type);
            })[0];
            return c && has2(c.to) ? text2(c.to) : "";
          }).then(function(d) {
            var src = new RegExp("<" + NS + "cacheSource\\b[^>]*>").exec(d), ws = new RegExp("<" + NS + "worksheetSource\\b[^>]*>").exec(d);
            if (src && at(src[0], "type") === "worksheet" && ws && !at(ws[0], "r:id")) {
              p.inside = true;
              p.from = at(ws[0], "sheet");
            }
            return p;
          });
        }).then(null, function() {
          return null;
        });
      };
      var named = function(part) {
        return text2(part).then(function(x) {
          var tg = new RegExp("<" + NS + "table\\b[^>]*>").exec(x), ref = tg ? at(tg[0], "ref").split(":") : [], a = cell(ref[0] || ""), b = cell(ref[1] || ref[0] || ""), nm = tg ? at(tg[0], "displayName") || at(tg[0], "name") : "", cols = [], m, C = new RegExp("<" + NS + "tableColumn\\b[^>]*>", "g");
          if (!a || !b || !nm) return null;
          while ((m = C.exec(x)) && cols.length < 2e3) cols.push(at(m[0], "name").replace(/_x000a_/gi, "\n"));
          if (cols.length !== b[1] - a[1] + 1) return null;
          var hd = at(tg[0], "headerRowCount"), ft = at(tg[0], "totalsRowCount");
          return { name: nm, r0: a[0], r1: b[0], c0: a[1], cols: cols, head: hd === "" ? 1 : +hd || 0, foot: +ft || 0, filtered: new RegExp("<" + NS + "filterColumn\\b").test(x) };
        }).then(null, function() {
          return null;
        });
      };
      return Promise.all(names2.map(function(n) {
        return rels(n).then(function(l) {
          var pv = l.filter(function(r) {
            return /\/pivotTable$/.test(r.type) && has2(r.to);
          }), dr = l.filter(function(r) {
            return /\/drawing$/.test(r.type) && has2(r.to);
          }), tb = l.filter(function(r) {
            return /\/table$/.test(r.type) && has2(r.to);
          });
          return Promise.all([Promise.all(pv.map(function(r) {
            return pivot(r.to);
          })), Promise.all(dr.map(function(r) {
            return rels(r.to).then(function(k) {
              return k.filter(function(c) {
                return /\/chart(Ex)?$/.test(c.type);
              }).length;
            });
          })), Promise.all(tb.map(function(r) {
            return named(r.to);
          }))]);
        }).then(function(x) {
          var pivots = x[0].filter(Boolean), charts = x[1].reduce(function(q, v) {
            return q + v;
          }, 0), tabled = x[2].filter(Boolean);
          if (pivots.length || charts) out[n] = { pivots: pivots, charts: charts };
          if (tabled.length) Object.defineProperty(out, "tabled", { value: (out.tabled || []).concat(tabled.map(function(t) {
            t.part = n;
            return t;
          })), configurable: true });
        }, function() {
        });
      })).then(function() {
        return out;
      });
    }
    function listed(names2, tables, by, bs) {
      var ix = names2.map(function(n, i) {
        return i;
      }), place = function(i) {
        var b = by[names2[i]];
        return b && b.at >= 0 ? b.at : 1e6 + i;
      };
      ix.sort(function(x, y) {
        return place(x) - place(y);
      });
      var out = ix.map(function(i) {
        return tables[i];
      });
      out.names = ix.map(function(i) {
        return by[names2[i]] && by[names2[i]].name || "Sheet " + (i + 1);
      });
      out.hidden = ix.map(function(i) {
        return !!(by[names2[i]] && by[names2[i]].hidden);
      });
      var df = by && by.defined, nameOf = function(part) {
        return by[part] && by[part].name || "Sheet " + (names2.indexOf(part) + 1);
      };
      out.defined = ix.map(function(i) {
        var at = by[names2[i]] ? by[names2[i]].at : -1, l = df && df.at[String(at)];
        return df && (l || Object.keys(df.all).length) ? Object.assign({}, df.all, l || null) : null;
      });
      out.tabled = (bs && bs.tabled || []).map(function(t) {
        return { name: t.name, sheet: nameOf(t.part), r0: t.r0, r1: t.r1, c0: t.c0, cols: t.cols, head: t.head, foot: t.foot, filtered: !!t.filtered };
      });
      out.hid = out.map(function(t) {
        var w = 0, c = 0;
        (t || []).forEach(function(r) {
          if (r.length > w) w = r.length;
        });
        ((t || []).hidC || []).forEach(function(x) {
          c += Math.max(0, Math.min(x[1], w - 1) - x[0] + 1);
        });
        return { rows: (t || []).hidR || 0, cols: c };
      });
      bs = bs || {};
      out.drawn = ix.map(function(i) {
        return bs[names2[i]] ? bs[names2[i]].charts : 0;
      });
      out.pivot = ix.map(function(i, k) {
        var b = bs[names2[i]], t = out[k] || [], no = t.no || null, r, c, n, far = false;
        if (!b || !b.pivots.length) return null;
        var hit = function(r2, c2) {
          return b.pivots.some(function(p) {
            return r2 >= p.ref[0] && r2 <= p.ref[2] && c2 >= p.ref[1] && c2 <= p.ref[3];
          });
        };
        var top = Math.min.apply(null, b.pivots.map(function(p) {
          return p.ref[0];
        })), k1;
        for (r = 0; r < t.length && !far; r++) for (c = 0, k1 = 0, n = no ? no[r] : r; c < t[r].length; c++) if (t[r][c] != null && t[r][c] !== "" && !hit(n, c) && (n >= top || ++k1 > 2)) {
          far = true;
          break;
        }
        if (!far) {
          for (r = 0; r < t.length; r++) for (c = 0, n = no ? no[r] : r; c < t[r].length; c++) if (b.pivots.some(function(p) {
            return n >= p.ref[0] && n < p.body && c >= p.ref[1] && c <= p.ref[3];
          })) {
            if (t[r][c] != null && t[r][c] !== "") (t.aside = t.aside || []).push([n, c, t[r][c]]);
            t[r][c] = null;
          }
          t.set = b.pivots.filter(function(p) {
            return p.body > p.ref[0];
          }).map(function(p) {
            return [p.ref[0], p.ref[1], p.body - 1, p.ref[3]];
          });
          return { alone: true, from: b.pivots[0].from, inside: b.pivots[0].inside };
        }
        for (r = 0; r < t.length; r++) for (c = 0, n = no ? no[r] : r; c < t[r].length; c++) if (hit(n, c)) {
          if (t[r][c] != null && t[r][c] !== "") (t.aside = t.aside || []).push([n, c, t[r][c]]);
          t[r][c] = null;
        }
        if (t.fx && t.fx.length) t.fx = t.fx.filter(function(q) {
          return !hit(no ? no[q[0]] : q[0], q[1]);
        });
        t.set = b.pivots.map(function(p) {
          return p.ref.slice(0, 4);
        });
        return { beside: b.pivots.length };
      });
      out.charts = Object.keys(by).filter(function(f) {
        return /^xl\/chartsheets\//.test(f);
      }).sort(function(x, y) {
        return by[x].at - by[y].at;
      }).map(function(f) {
        return { name: by[f].name, hidden: by[f].hidden, at: ix.filter(function(i) {
          return place(i) < by[f].at;
        }).length };
      });
      return out;
    }
    function Unreadable(message) {
      var e = new Error(message);
      e.unreadable = true;
      return e;
    }
    var NOT_BOOK = "This Excel file could not be opened. If it is protected with a password, save a copy without one.";
    function workbook(b) {
      if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
      var files = {}, v = new DataView(b.buffer, b.byteOffset, b.byteLength), end = -1, i;
      try {
        for (i = b.length - 22; i >= 0 && i >= b.length - 66e3; i--) if (v.getUint32(i, true) === 101010256) {
          end = i;
          break;
        }
        if (end < 0) throw 0;
        var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
        for (i = 0; i < count; i++) {
          if (v.getUint32(at, true) !== 33639248) throw 0;
          var nameLen = v.getUint16(at + 28, true), name = new TextDecoder("utf-8").decode(b.subarray(at + 46, at + 46 + nameLen));
          files[name] = { method: v.getUint16(at + 10, true), size: v.getUint32(at + 20, true), local: v.getUint32(at + 42, true) };
          at += 46 + nameLen + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
        }
      } catch (e) {
        return Promise.reject(Unreadable(NOT_BOOK));
      }
      function open(name2) {
        var f = files[name2], start = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true), raw = b.subarray(start, start + f.size);
        if (f.method === 0) return Promise.resolve(new TextDecoder("utf-8").decode(raw));
        if (f.method !== 8) return Promise.reject(0);
        return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function(a) {
          return new TextDecoder("utf-8").decode(a);
        });
      }
      var SHEET = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names2 = Object.keys(files).filter(function(n) {
        return SHEET.test(n);
      }).sort(function(x, y) {
        return SHEET.exec(x)[1] - SHEET.exec(y)[1];
      });
      if (!names2.length) return Promise.reject(Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it."));
      function titles() {
        if (!files["xl/workbook.xml"]) return Promise.resolve({});
        return Promise.all([open("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? open("xl/_rels/workbook.xml.rels") : ""]).then(function(x) {
          return sheetNames(x[0], x[1]);
        }).then(null, function() {
          return {};
        });
      }
      return Promise.resolve().then(function() {
        return Promise.all([files["xl/sharedStrings.xml"] ? open("xl/sharedStrings.xml").then(strings) : [], bookForms(files, open)]);
      }).then(function(x) {
        var shared = x[0], fm = x[1];
        return beside(names2, function(n) {
          return !!files[n];
        }, open).then(function(bs) {
          return Promise.all([Promise.all(names2.map(function(n) {
            return open(n).then(function(xml) {
              return sheet(xml, shared, !!bs[n], fm);
            });
          })), titles(), bs]);
        });
      }).then(function(x) {
        return listed(names2, x[0], x[1], x[2]);
      }).then(null, function(e) {
        throw e && e.unreadable ? e : Unreadable(NOT_BOOK);
      });
    }
    var LISTS = ["rows", "data", "records", "items", "lines"], BAD_JSON = "This JSON file could not be read: it is not complete or not valid.";
    function isRecord(r) {
      return !!r && typeof r === "object" && !Array.isArray(r);
    }
    function records(doc) {
      var rows = null, i;
      if (isRecord(doc) && Array.isArray(doc.cols) && Array.isArray(doc.rows)) return [doc.cols.slice()].concat(doc.rows.filter(Array.isArray));
      if (Array.isArray(doc)) rows = doc;
      else if (isRecord(doc)) {
        for (i = 0; i < LISTS.length; i++) if (Array.isArray(doc[LISTS[i]])) {
          rows = doc[LISTS[i]];
          break;
        }
      }
      if (rows === null) throw Unreadable("This file does not have the shape of an export: its columns and rows were not found.");
      if (rows.length && rows.every(Array.isArray)) return rows;
      var keys = [], seen = /* @__PURE__ */ new Set();
      rows.forEach(function(r) {
        if (isRecord(r)) Object.keys(r).forEach(function(k) {
          if (!seen.has(k)) {
            seen.add(k);
            keys.push(k);
          }
        });
      });
      return [keys].concat(rows.filter(isRecord).map(function(r) {
        return keys.map(function(k) {
          return r[k] === void 0 ? null : r[k];
        });
      }));
    }
    function jsonTables(doc) {
      var out = [], names2 = [], beside2 = [], word = function(v) {
        return String(typeof v === "object" ? JSON.stringify(v) : v).slice(0, 40);
      }, held = function(v) {
        return !!v && typeof v === "object" && (Array.isArray(v) ? v.length : Object.keys(v).length) > 0;
      };
      function table(name, list, all2) {
        if (!list.length) return;
        var T, own = list.filter(isRecord), says = [], many = {};
        if (all2 || own.length || list.every(Array.isArray)) T = records(all2 || list);
        else T = [[name.split(".").pop() || "Value"]].concat(list.map(function(v) {
          return [v];
        }));
        if (own.length && !all2) {
          own.forEach(function(r) {
            Object.keys(r).forEach(function(k) {
              if (held(r[k])) many[k] = (many[k] || 0) + (Array.isArray(r[k]) ? r[k].filter(isRecord).length : 0);
            });
          });
          says = Object.keys(many).map(function(k) {
            return many[k] ? k + " (" + many[k] + ")" : k;
          }).concat(list.filter(function(v) {
            return !isRecord(v) && v !== null;
          }).map(word));
        }
        T = T.slice();
        T.inside = says;
        out.push(T);
        names2.push(name);
      }
      function walk(o, pre) {
        var whole = !pre && Array.isArray(o.cols) && Array.isArray(o.rows);
        Object.keys(o).forEach(function(k) {
          var v = o[k];
          if (whole && k === "cols") return;
          if (Array.isArray(v)) table(pre + k, v, whole && k === "rows" ? o : null);
          else if (isRecord(v)) walk(v, pre + k + ".");
          else beside2.push(pre + k);
        });
      }
      if (Array.isArray(doc)) table("", doc);
      else if (isRecord(doc)) walk(doc, "");
      var ix = out.map(function(t, i) {
        return i;
      }), L, pick = Array.isArray(doc) ? void 0 : ix.filter(function(i) {
        return LISTS.indexOf(names2[i]) >= 0;
      }).sort(function(a, b) {
        return LISTS.indexOf(names2[a]) - LISTS.indexOf(names2[b]);
      })[0];
      if (pick !== void 0) ix = [pick].concat(ix.filter(function(i) {
        return i !== pick;
      }));
      L = ix.map(function(i) {
        return out[i];
      });
      if (!L.length || L.length === 1 && !L[0].inside.length && !beside2.length && (Array.isArray(doc) || LISTS.indexOf(names2[ix[0]]) >= 0)) return null;
      L.names = ix.map(function(i) {
        return names2[i] || "List";
      });
      L.beside = beside2;
      return L;
    }
    function withApart(tables, apart) {
      if (apart) Object.defineProperty(tables, "apart", { value: apart });
      return tables;
    }
    function starts(b, sig) {
      for (var i = 0; i < sig.length; i++) if (b[i] !== sig[i]) return false;
      return b.length >= sig.length;
    }
    var OLD = [208, 207, 17, 224, 161, 177, 26, 225];
    function locked(b) {
      var w = "EncryptedPackage", i = 0, k;
      while ((i = b.indexOf(69, i)) >= 0) {
        for (k = 0; k < w.length && b[i + 2 * k] === w.charCodeAt(k) && b[i + 2 * k + 1] === 0; ) k++;
        if (k === w.length) return true;
        i++;
      }
      return false;
    }
    var OTHER = "This kind of workbook cannot be read here. Save it as .xlsx and bring it in again.";
    function openDoc(b) {
      return starts(b, [80, 75]) && String.fromCharCode.apply(null, Array.prototype.slice.call(b, 30, 90)).indexOf("opendocument") >= 0;
    }
    function readFile(name, b) {
      if (b.length === 0) throw Unreadable("This file is empty.");
      if (openDoc(b)) throw Unreadable(OTHER);
      if (starts(b, [80, 75])) return workbook(b).then(function(tables) {
        return ["xlsx", tables, {}];
      });
      if (starts(b, OLD) && locked(b)) throw Unreadable("This file is locked with a password. Open it, save it without one, and bring it in again.");
      if (starts(b, OLD)) throw Unreadable(OTHER);
      if (starts(b, [37, 80, 68, 70])) throw Unreadable("This is a PDF. Choose the export as Excel, CSV, HTML or JSON.");
      var source = decode(b), m = /<script type="application\/json" id="sed-data">([\s\S]*?)<\/script>/.exec(source), doc, isJson = /\.json$/.test(name.toLowerCase());
      if (m) {
        try {
          doc = JSON.parse(m[1]);
        } catch (e) {
          throw Unreadable("The data inside this HTML file could not be read: it is not complete.");
        }
        return Promise.resolve(["page", [records(doc)], isRecord(doc) ? doc : {}]);
      }
      var start = clean(source.slice(0, 200)).slice(0, 1);
      if (start === "{" || start === "[") {
        doc = void 0;
        try {
          doc = JSON.parse(source);
        } catch (e) {
          if (isJson) throw Unreadable(BAD_JSON);
        }
        if (doc !== void 0 && doc !== null) {
          var J = jsonTables(doc), one;
          try {
            one = [records(doc)];
          } catch (e) {
            if (!J) throw e;
            one = [J[0]];
          }
          return Promise.resolve(["json", withApart(one, J), isRecord(doc) ? doc : {}]);
        }
      } else if (isJson) throw Unreadable(BAD_JSON);
      if (/<table\b/i.test(source)) return Promise.resolve(["table", withApart([htmlTable(source)], htmlTables(source)), {}]);
      if (/<html\b|<!doctype/i.test(source.slice(0, 2e3))) throw Unreadable("No data was found inside this HTML file. It should be the page as exported, or hold a table.");
      return Promise.resolve(["text", [delimited(source, delimiter(source))], {}]);
    }
    function has(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k);
    }
    function pgLow(t) {
      return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim();
    }
    var I_MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return {
      entire: entire,
      round: round,
      clean: clean,
      RULED: RULED,
      factRun: factRun,
      fact: fact,
      forgetCells: forgetCells,
      isNum: isNum,
      saysIn: saysIn,
      text: text,
      delimiter: delimiter,
      coveredIn: coveredIn,
      mergesOf: mergesOf,
      coversOf: coversOf,
      coversIn: coversIn,
      NS: NS,
      PLAIN: PLAIN,
      formatKind: formatKind,
      formatOf: formatOf,
      figureKind: figureKind,
      formats: formats,
      bookForms: bookForms,
      formatted: formatted,
      strings: strings,
      sheet: sheet,
      wears1: wears1,
      worn: worn,
      sheetNames: sheetNames,
      beside: beside,
      listed: listed,
      Unreadable: Unreadable,
      NOT_BOOK: NOT_BOOK,
      isRecord: isRecord,
      starts: starts,
      OLD: OLD,
      OTHER: OTHER,
      openDoc: openDoc,
      readFile: readFile,
      has: has,
      pgLow: pgLow,
      I_MON3: I_MON3
    };
  }

  // packages/ground-reading/src/ingest-figures.ts
  function fileFigures(ask, cells, later) {
    var clean = cells.clean,
      Unreadable = cells.Unreadable,
      has = cells.has,
      fact = cells.fact,
      RULED = cells.RULED,
      isNum = cells.isNum,
      PLAIN = cells.PLAIN,
      entire = cells.entire,
      round = cells.round,
      saysIn = cells.saysIn,
      I_MON3 = cells.I_MON3,
      coveredIn = cells.coveredIn;
    function squeeze(s) {
      return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
    }
    var MATCH = { told: null, seen: null };
    function seenOf(table, ri, row, col) {
      var labels = [], sample = {}, at = {}, k, ci, r;
      for (ci = 0; ci < row.length; ci++) {
        if (typeof row[ci] !== "string" || clean(row[ci]) === "") continue;
        var lb = clean(row[ci]);
        if (labels.indexOf(lb) >= 0) continue;
        labels.push(lb);
        sample[lb] = [];
        for (r = ri + 1; r < table.length && r < ri + 400 && sample[lb].length < 3; r++) {
          var v = table[r] ? table[r][ci] : null;
          if (v === null || v === void 0) continue;
          v = clean(String(v));
          if (v !== "" && sample[lb].indexOf(v) < 0) sample[lb].push(v.length > 28 ? v.slice(0, 27) + "\u2026" : v);
        }
      }
      for (k in col) if (typeof row[col[k]] === "string") at[k] = clean(row[col[k]]);
      return { header: labels.slice(0, 200), sample: sample, col: at };
    }
    function TW(s) {
      var W = ask.words();
      return W ? W(s) : s;
    }
    function termed(fields) {
      return fields.map(function(f) {
        var more = [];
        f[2].forEach(function(n) {
          if (n.indexOf("{") < 0 || !ask.words()) {
            more.push(n);
            return;
          }
          var alone = /^\{_?[A-Za-z]+\}$/.test(n);
          ["en", "fr", "es"].forEach(function(l) {
            (alone ? [n, n.replace(/\{(_?)([A-Za-z]+)\}/, "{$1$2+}")] : [n]).forEach(function(x) {
              var w = ask.words()(x, l).toLowerCase();
              if (more.indexOf(w) < 0) more.push(w);
            });
          });
        });
        return [f[0], TW(f[1]), more];
      });
    }
    function findHeader(tables, fields, need) {
      fields = termed(fields);
      var exact = {}, other = {}, best = null, wide = null, map = MATCH.told || {}, held = {}, known = {}, ti, ri;
      fields.forEach(function(f) {
        known[f[0]] = 1;
      });
      Object.keys(map).forEach(function(k) {
        if (map[k] && known[map[k]]) held[map[k]] = 1;
      });
      fields.forEach(function(f) {
        exact[squeeze(f[0])] = f[0];
      });
      fields.forEach(function(f) {
        f[2].forEach(function(nm, n) {
          if (!(squeeze(nm) in other)) other[squeeze(nm)] = [f[0], n];
        });
      });
      for (ti = 0; ti < tables.length; ti++) for (ri = 0; ri < tables[ti].length && ri < 50; ri++) {
        var row = tables[ti][ri], col = {}, sure = {}, shown = [], count = 0, rank = {}, ci;
        for (ci = 0; ci < row.length; ci++) {
          if (typeof row[ci] !== "string") continue;
          var label = clean(row[ci]), tries = [squeeze(label), squeeze(label.replace(/\([^)]*\)|\[[^\]]*\]/g, ""))], t, s;
          if (label !== "") shown.push(label);
          if (Object.prototype.hasOwnProperty.call(map, tries[0])) {
            var mk = map[tries[0]];
            if (mk && known[mk] && !sure[mk]) {
              if (!(mk in col)) count++;
              col[mk] = ci;
              sure[mk] = true;
            }
            continue;
          }
          for (t = 0; t < 2; t++) {
            s = tries[t];
            if (Object.prototype.hasOwnProperty.call(exact, s) && held[exact[s]]) break;
            if (Object.prototype.hasOwnProperty.call(other, s) && !Object.prototype.hasOwnProperty.call(exact, s) && held[other[s][0]]) break;
            if (Object.prototype.hasOwnProperty.call(exact, s)) {
              if (!sure[exact[s]]) {
                if (!(exact[s] in col)) count++;
                col[exact[s]] = ci;
                sure[exact[s]] = true;
              }
              break;
            }
            if (Object.prototype.hasOwnProperty.call(other, s)) {
              var ok = other[s][0], on = other[s][1];
              if (!sure[ok] && (!(ok in col) || on < rank[ok])) {
                if (!(ok in col)) count++;
                col[ok] = ci;
                rank[ok] = on;
              }
              break;
            }
          }
        }
        if (need.every(function(k) {
          return k in col;
        })) {
          MATCH.seen = seenOf(tables[ti], ri, row, col);
          return [ti, ri, col, row];
        }
        if (shown.length && (best === null || count > best[0])) best = [count, shown, col];
        if (shown.length > 1 && (wide === null || count > wide[0] || count === wide[0] && shown.length > wide[1])) wide = [count, shown.length, ti, ri, row, col];
      }
      if (best === null) throw Unreadable("This file has no lines.");
      fields.forEach(function(f) {
        if (need.indexOf(f[0]) >= 0 && !(f[0] in best[2])) {
          var e = Unreadable("The column with " + f[1] + " was not found. It can be called: " + [f[0]].concat(f[2]).join(", ") + ". The columns of this file are: " + best[1].slice(0, 40).join(", ") + ".");
          if (wide) e.match = seenOf(tables[wide[2]], wide[3], wide[4], wide[5]);
          throw e;
        }
      });
      throw Unreadable("This file has no lines.");
    }
    var EXPONENT = /^[-+]?[0-9]*\.?[0-9]+[eE][-+]?[0-9]+$/;
    var BROKEN = /[0-9][^0-9A-Za-z]*[A-Za-z][^0-9]*[0-9]/;
    var APART = /[0-9][.,]? +(?!(?:[0-9]{2} )*[0-9]{3}(?![0-9]))[0-9]/;
    var NAMES = "(jan|janv|january|janvier|januar|feb|fev|f\xE9v|fevr|f\xE9vr|february|fevrier|f\xE9vrier|februar|mar|m\xE4r|march|mars|m\xE4rz|apr|avr|april|avril|may|mai|jun|june|juin|juni|jul|july|juil|juillet|juli|aug|august|aou|ao\xFB|aout|ao\xFBt|sep|sept|september|septembre|oct|okt|october|octobre|oktober|nov|november|novembre|dec|d\xE9c|dez|december|decembre|d\xE9cembre|dezember)";
    var DAYED = new RegExp("^(?:(?:[0-9]{1,2}(?:st|nd|rd|th|er|\\.)?|[0-9]{4})[ \\-]*" + NAMES + "\\.?|" + NAMES + "\\.?[ \\-]*(?:[0-9]{1,2}(?:st|nd|rd|th)?|[0-9]{4}))$", "i"), SHORT = new RegExp("^" + NAMES + "\\.?[ \\-]*[0-9]{1,2}(?:st|nd|rd|th)?$", "i");
    var DOTTED = /^(?:[0-9]{1,2}\.[0-9]{1,2}\.(?:[0-9]{4}|[0-9]{2})|[0-9]{4}\.[0-9]{1,2}\.[0-9]{1,2})(?:[ T].*)?$/;
    function padded(v) {
      return typeof v === "string" && /^0[0-9]/.test(clean(v));
    }
    function packedDay(v) {
      var m = /^((?:19|20)[0-9]{2})([0-9]{2})([0-9]{2})$/.exec(typeof v === "number" ? String(v) : typeof v === "string" ? clean(v) : "");
      return !!m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31;
    }
    var WORDED = /^[-+' ]*([A-Za-z\u00c0-\u024f][^0-9]*)[0-9]/, TAILED = /([0-9])[.,]?( ?)([A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f .]*)$/, COINS = {};
    function coin(w) {
      if (!has(COINS, w)) COINS[w] = new RegExp("^(?:" + CODES.join("|") + "|EUROS?|RS\\.?|[A-Z]{1,3}[$\xA3\xA5])[ .:]*[-+(]?[ .]*$", "i").test(w.trim());
      return COINS[w];
    }
    function parts(s) {
      var f = fact(s), v = f.pa;
      if (v === void 0) {
        v = f.pa = parts0(s);
        RULED.worked++;
      }
      return v;
    }
    function parts0(s) {
      s = clean(s).replace(/\u2212/g, "-");
      if (EXPONENT.test(s) || BROKEN.test(s) || DAYED.test(s) || DOTTED.test(s) || APART.test(s) || s.charAt(0) === "+" && s.replace(/[^0-9]/g, "").length >= 10 && !/[.,]/.test(s) || /^[-+]?[0-9]{16,}$/.test(s)) return null;
      var neg = false;
      if (s.charAt(0) === "(" && s.slice(-1) === ")") {
        neg = true;
        s = s.slice(1, -1);
      }
      var nm = WORDED.exec(s);
      if (nm) {
        if (!coin(nm[1])) return null;
        s = s.replace(nm[1], nm[1].replace(/[A-Za-z. :]/g, ""));
      }
      s = s.replace(/[A-Za-z\u00c0-\u024f\u20ac$\u00a3\u00a5\u20b9' ]/g, "");
      if (s.charAt(0) === "-") {
        neg = !neg;
        s = s.slice(1);
      } else if (s.charAt(0) === "+") s = s.slice(1);
      else if (s.slice(-1) === "-") {
        neg = true;
        s = s.slice(0, -1);
      }
      return /^[0-9.,]*[0-9][0-9.,]*$/.test(s) && inThrees(s) ? [neg, s] : null;
    }
    function inThrees(b) {
      var d = b.split(".").length - 1, c = b.split(",").length - 1;
      if (d < 2 && c < 2) return true;
      var k = Math.max(b.lastIndexOf("."), b.lastIndexOf(",")), w = d && c ? b.slice(0, k) : b;
      return /^[0-9]{1,3}(?:\.[0-9]{3})+$/.test(w) || /^[0-9]{1,3}(?:,[0-9]{2,3})*,[0-9]{3}$/.test(w);
    }
    function style(body) {
      var dots = body.split(".").length - 1, commas = body.split(",").length - 1;
      if (dots && commas) return body.lastIndexOf(",") > body.lastIndexOf(".") ? "eu" : "en";
      if (!dots && !commas) return null;
      var sep = commas ? "," : ".", many = commas || dots, mine = commas ? "eu" : "en", theirs = commas ? "en" : "eu";
      if (many > 1) return theirs;
      var two = body.split(sep);
      if (two[1].length !== 3 || two[0] === "" || two[0] === "0" || two[0].length > 3) return mine;
      return null;
    }
    function styled(v) {
      var f = fact(v), st = f.st, p;
      if (st === void 0) {
        p = parts(v);
        st = f.st = p ? style(p[1]) : null;
        RULED.worked++;
      }
      return st;
    }
    function european(values) {
      var eu = false, en = false;
      values.forEach(function(v) {
        if (typeof v !== "string") return;
        var st = styled(v);
        eu = eu || st === "eu";
        en = en || st === "en";
      });
      return eu && !en;
    }
    var CODES = [
      "EUR",
      "USD",
      "GBP",
      "JPY",
      "CNY",
      "INR",
      "KRW",
      "BRL",
      "CAD",
      "AUD",
      "MXN",
      "NZD",
      "HKD",
      "ILS",
      "VND",
      "PHP",
      "TWD",
      "CHF",
      "SEK",
      "NOK",
      "DKK",
      "PLN",
      "CZK",
      "HUF",
      "ZAR",
      "SGD",
      "TRY",
      "AED",
      "SAR",
      "IDR",
      "THB",
      "MYR",
      "EGP",
      "NGN"
    ];
    var SIGNED = [["\u20AC", "EUR"], ["\xA3", "GBP"], ["\u20B9", "INR"], ["\xA5", "JPY"], ["\u20A9", "KRW"], ["\u20AA", "ILS"], ["\u20AB", "VND"], ["\u20B1", "PHP"], ["$", "USD"]];
    function currencyOf(h) {
      if (typeof h !== "string") return null;
      var t = h.toUpperCase(), i;
      if (/(^|[^A-Z])EUROS?(?![A-Z])/.test(t)) return "EUR";
      for (i = 0; i < CODES.length; i++) if (new RegExp("(^|[^A-Z])" + CODES[i] + "(?![A-Z])").test(t)) return CODES[i];
      for (i = 0; i < SIGNED.length; i++) if (h.indexOf(SIGNED[i][0]) >= 0) return SIGNED[i][1];
      return null;
    }
    function codeOf(d) {
      var P = ask.currency();
      return P ? P(d && d.source) : d && d.source && d.source.currency || "EUR";
    }
    function number(v, eu) {
      if (typeof v !== "string") return number0(v, eu);
      var f = fact(v), x = eu ? f.nu : f.ne;
      if (x === void 0) {
        x = number0(v, eu);
        if (eu) f.nu = x;
        else f.ne = x;
        RULED.worked++;
      }
      return x;
    }
    function number0(v, eu) {
      if (v == null || v === true || v === false) return null;
      if (isNum(v)) return isFinite(v) ? v : null;
      if (typeof v !== "string") return null;
      var s = clean(v);
      if (EXPONENT.test(s)) {
        var pw = Number(s);
        return isFinite(pw) ? pw : null;
      }
      var p = parts(s);
      if (!p) return null;
      var st = (p[1] === s ? styled(s) : style(p[1])) || (eu ? "eu" : "en"), body = st === "eu" ? p[1].replace(/\./g, "").replace(/,/g, ".") : p[1].replace(/,/g, "");
      if (!PLAIN.test(body)) return null;
      return p[0] ? -Number(body) : Number(body);
    }
    var SIZED = /^(.*?[0-9][.,]?)( ?)(k|K|m|M|bn) ?([A-Z]{3}|[\u20ac$\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1])?$/, SIZE = { k: 1e3, K: 1e3, m: 1e6, M: 1e6, bn: 1e9 };
    var NEAR = /^(?:[munkcd]?m|[mk]?g|t|[mcd]?l|L|m?s|min|h|hrs?|d|[kMG]?Wh?|[kKMGT]B|px|pts?|pcs?|ha|lbs?|oz|ft|yd|[kMG]?Hz|bar|x)$/;
    var WAY = /^(?:[a-z]*way|street|st|road|rd|avenue|ave|lane|square|place|rue|boulevard|bd|calle|plaza|avenida|[a-z]*stra(?:ss|\u00df)e|[a-z]*weg|[a-z]*platz)$/i;
    function money(w) {
      return /^[\u20ac$\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1]$/.test(w) || coin(w);
    }
    function sizeIn(s) {
      var f = fact(s), v = f.sz;
      if (v === void 0) {
        v = f.sz = sizeIn0(s);
        RULED.worked++;
      }
      return v;
    }
    function sizeIn0(s) {
      var m = SIZED.exec(s), w;
      if (!m) return null;
      w = /^[-+(' ]*([^0-9.,]*)/.exec(m[1])[1].trim();
      return w && money(w) || m[4] && money(m[4]) || !m[2] && !m[4] && m[3] !== "m" ? [m[1], SIZE[m[3]]] : null;
    }
    var MANY1 = { people: "person", persons: "person", men: "man", women: "woman", children: "child", feet: "foot", teeth: "tooth", mice: "mouse", geese: "goose", halves: "half", shelves: "shelf", loaves: "loaf", knives: "knife", leaves: "leaf", yeux: "oeil" };
    function oneOf(w) {
      w = w.toLowerCase();
      if (w.length < 3) return w;
      if (w.normalize) w = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (has(MANY1, w)) return MANY1[w];
      w = w.replace(/ies?$/, "y").replace(/(eau|eu)x$/, "$1").replace(/aux$/, "al").replace(/z$/, "c").replace(/(..)s+$/, "$1").replace(/(...)en$/, "$1").replace(/(..)e$/, "$1").replace(/(..)s+$/, "$1");
      return w;
    }
    function unitAt(v) {
      if (typeof v !== "string") return "";
      var f = fact(v), u = f.un;
      if (u === void 0) {
        u = f.un = unitAt0(v);
        RULED.worked++;
      }
      return u;
    }
    function unitAt0(v) {
      if (typeof v !== "string") return "";
      var s = clean(v), m = TAILED.exec(s), w;
      if (!m || coin(m[3]) || sizeIn(s)) return "";
      w = m[3].replace(/\.$/, "").trim();
      return /[ .]/.test(w) || /^[ap]m$/i.test(w) || !m[2] && !NEAR.test(w) ? "?" : oneOf(w);
    }
    function unitFor(by, w, n) {
      var l = Object.keys(by), k = l.reduce(function(a, u) {
        return a + by[u];
      }, 0);
      return l.length === 1 && (k * 2 > w || k + n === w) ? l[0] : "";
    }
    function unitsOf(vals) {
      var by = {}, n = 0, k = 0, m = 0, said = {};
      vals.forEach(function(v) {
        var u = unitAt(v);
        if (!u) {
          if (typeof v !== "string" || number(v) !== null) n++;
          return;
        }
        if (u === "?") return;
        k++;
        by[u] = (by[u] || 0) + 1;
        if (!said[u]) said[u] = TAILED.exec(clean(v))[3].replace(/\.$/, "").trim();
      });
      m = Object.keys(by).length;
      return { unit: unitFor(by, vals.length, n), two: m > 1 && k * 2 > vals.length && !Object.keys(said).some(function(u) {
        return WAY.test(said[u]);
      }), said: Object.keys(said).map(function(u) {
        return said[u];
      }) };
    }
    function sized(v, eu) {
      if (typeof v !== "string") return isNum(v) ? String(v) : null;
      var u = unitAt(v), x = number(v, eu);
      return x === null || u === "?" ? null : x + (u ? " " + TAILED.exec(clean(v))[3].replace(/\.$/, "").trim() : "");
    }
    function bareOf(v) {
      var s = clean(v), m = TAILED.exec(s);
      return m ? s.slice(0, m.index + 1) : s;
    }
    function figure(v, eu, unit) {
      if (typeof v !== "string") return number(v, eu);
      var s = clean(v), b = s.charCodeAt(0) === 40 ? /^\((.*)\)$/.exec(s) : null, z = sizeIn(b ? b[1] : s), u, x;
      if (z) {
        x = number(z[0], eu);
        return x === null ? null : entire((b ? -x : x) * z[1]);
      }
      u = unitAt(v);
      return !u || u === unit ? number(v, eu) : null;
    }
    var MONTHS = {
      jan: 1,
      janv: 1,
      feb: 2,
      fev: 2,
      "f\xE9v": 2,
      mar: 3,
      "m\xE4r": 3,
      apr: 4,
      avr: 4,
      may: 5,
      mai: 5,
      jun: 6,
      juin: 6,
      juni: 6,
      jul: 7,
      juil: 7,
      juli: 7,
      aug: 8,
      aou: 8,
      "ao\xFB": 8,
      sep: 9,
      oct: 10,
      okt: 10,
      nov: 11,
      dec: 12,
      "d\xE9c": 12,
      dez: 12
    };
    var WORD = "([^0-9 \\-/.,']+)";
    var P_YM = new RegExp("^([0-9]{4})[-/._ ]([0-9]{1,2})$"), P_YMD = new RegExp("^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})(?:[ T].*)?$"), P_MY = new RegExp("^([0-9]{1,2})[-/._ ]([0-9]{4})$"), P_DMY = new RegExp("^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})(?:[ T].*)?$"), P_NAME_Y = new RegExp("^" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})$"), P_Y_NAME = new RegExp("^([0-9]{4})[ \\-/.,]*" + WORD + "\\.?$"), P_D_NAME_Y = new RegExp("^([0-9]{1,2})[ \\-/.,]*" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})(?:[ T].*)?$"), P_NAME = new RegExp("^" + WORD + "\\.?$"), P_NAME_D_Y = new RegExp("^" + NAMES + "\\.? *([0-9]{1,2})(?:st|nd|rd|th)?,? +([0-9]{4})(?:[ T].*)?$", "i"), P_INT = /^[0-9]+$/;
    function named(word) {
      var w = word.toLowerCase();
      function at(k) {
        return Object.prototype.hasOwnProperty.call(MONTHS, k) ? MONTHS[k] : 0;
      }
      return at(w) || at(w.slice(0, 4)) || at(w.slice(0, 3));
    }
    function pad(n, w) {
      n = String(n);
      while (n.length < w) n = "0" + n;
      return n;
    }
    function ym(y, m) {
      y = parseInt(y, 10);
      if (y < 100) y += 2e3;
      return m && y >= 1900 && y <= 2100 && m >= 1 && m <= 12 ? pad(y, 4) + "-" + pad(m, 2) : null;
    }
    function yearOf(v) {
      if (typeof v === "string") {
        v = clean(v).replace(/\.0+$/, "");
        v = P_INT.test(v) && v.length <= 4 ? parseInt(v, 10) : null;
      }
      if (v == null || v === true || v === false || !isNum(v) || v !== Math.floor(v)) return null;
      return v >= 1900 && v <= 2100 ? v : v >= 0 && v < 100 ? v + 2e3 : null;
    }
    function serial(n) {
      var D = Math.floor, z = n - 25569 + 719468, era = D(z / 146097), doe = z - era * 146097, yoe = D((doe - D(doe / 1460) + D(doe / 36524) - D(doe / 146096)) / 365), doy = doe - (365 * yoe + D(yoe / 4) - D(yoe / 100)), mp = D((5 * doy + 2) / 153), m = mp < 10 ? mp + 3 : mp - 9;
      return [yoe + era * 400 + (m <= 2 ? 1 : 0), m];
    }
    function counted(n, whole, year) {
      if (whole && n >= 190001 && n <= 210012) return ym(Math.floor(n / 100), n % 100);
      if (whole && n >= 19000101 && n <= 21001231) return ym(Math.floor(n / 1e4), Math.floor(n / 100) % 100);
      if (n >= 2e4 && n <= 8e4) {
        var s = serial(n);
        return ym(s[0], s[1]);
      }
      if (whole && n >= 1 && n <= 12 && year !== null) return ym(year, n);
      return null;
    }
    function dayFirst(values) {
      var first = /* @__PURE__ */ new Set(), second = /* @__PURE__ */ new Set(), top1 = 0, top2 = 0, stops = false;
      values.forEach(function(v) {
        var m = typeof v === "string" ? P_DMY.exec(clean(v)) : null;
        if (m) {
          stops = stops || clean(v).charAt(m[1].length) === ".";
          first.add(+m[1]);
          second.add(+m[2]);
          top1 = Math.max(top1, +m[1]);
          top2 = Math.max(top2, +m[2]);
        }
      });
      if (!first.size) return null;
      if (top1 > 12) return true;
      if (top2 > 12) return false;
      if (stops) return true;
      if (second.size === 1 && first.size > 1) return false;
      return true;
    }
    function month(v, year, dayfirst) {
      if (typeof v !== "string" || year != null) return month0(v, year, dayfirst);
      var f = fact(v), m = dayfirst !== false ? f.md : f.mm;
      if (m === void 0) {
        m = month0(v, null, dayfirst);
        if (dayfirst !== false) f.md = m;
        else f.mm = m;
        RULED.worked++;
      }
      return m;
    }
    function month0(v, year, dayfirst) {
      if (v == null || v === true || v === false) return null;
      year = yearOf(year);
      if (isNum(v)) return isFinite(v) ? counted(Math.floor(v), v === Math.floor(v), year) : null;
      if (typeof v !== "string") return null;
      var s = clean(v), m;
      if (P_INT.test(s)) return s.length <= 8 ? counted(parseInt(s, 10), true, year) : null;
      if (m = P_YM.exec(s) || P_YMD.exec(s)) return ym(m[1], parseInt(m[2], 10));
      if (m = P_MY.exec(s)) return ym(m[2], parseInt(m[1], 10));
      if (m = P_DMY.exec(s)) return ym(m[3], parseInt(m[dayfirst !== false ? 2 : 1], 10));
      if (m = P_NAME_Y.exec(s)) return ym(m[2], named(m[1]));
      if (m = P_Y_NAME.exec(s)) return ym(m[1], named(m[2]));
      if (m = P_D_NAME_Y.exec(s)) return ym(m[3], named(m[2]));
      if (m = P_NAME_D_Y.exec(s)) return ym(m[3], named(m[1]));
      if ((m = P_NAME.exec(s)) && year !== null) return ym(year, named(m[1]));
      return null;
    }
    function dayOf(v, dayfirst) {
      var s, m, y, mo, d, h, x;
      if (isNum(v)) {
        if (!isFinite(v)) return null;
        s = String(Math.floor(v));
      } else if (typeof v === "string") s = clean(v);
      else return null;
      if (P_INT.test(s)) {
        if (s.length === 8) {
          y = +s.slice(0, 4);
          mo = +s.slice(4, 6);
          d = +s.slice(6);
        } else return +s >= 2e4 && +s <= 8e4 ? +s : null;
      } else if (m = P_YMD.exec(s)) {
        y = m[1];
        mo = +m[2];
        d = +m[3];
      } else if (m = P_DMY.exec(s)) {
        y = m[3];
        mo = +m[dayfirst !== false ? 2 : 1];
        d = +m[dayfirst !== false ? 1 : 2];
      } else if (m = P_D_NAME_Y.exec(s)) {
        y = m[3];
        mo = named(m[2]);
        d = +m[1];
      } else if (m = P_NAME_D_Y.exec(s)) {
        y = m[3];
        mo = named(m[1]);
        d = +m[2];
      } else return null;
      if (!ym(y, mo)) return null;
      y = +y < 100 ? +y + 2e3 : +y;
      x = new Date(Date.UTC(y, mo - 1, d));
      if (x.getUTCMonth() !== mo - 1 || x.getUTCDate() !== d) return null;
      m = /[ T]([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?(?:\.[0-9]+)? *([ap]m)?/i.exec(s);
      h = m ? +m[1] : 0;
      if (m && m[4]) h = h % 12 + (/p/i.test(m[4]) ? 12 : 0);
      return Math.round(x.getTime() / 864e5) + 25569 + (m && h < 24 && +m[2] < 60 && +(m[3] || 0) < 60 ? round((h * 3600 + m[2] * 60 + +(m[3] || 0)) / 86400, 5) : 0);
    }
    function slot(v, df, _key) {
      var x = dayOf(v, df);
      return x === null && month(v, null, df) === null ? saysIn(v) || null : x;
    }
    function ownSlot(v, df) {
      var x = slot(v, df), w = typeof v === "string" ? clean(v) : "", m;
      if (x !== null || !w) return x;
      m = month(v, null, df);
      return m && I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4) === w ? null : w;
    }
    var SIGNS_IN = {};
    function signIn(t) {
      if (PLAIN.test(t)) return "";
      var r = t.replace(/[0-9.,' ()+\-\u2212\u00a0\u202f\u2009]/g, "");
      if (!r || r.length > 6) return "";
      if (!has(SIGNS_IN, r)) {
        var c = r === "%" ? "" : currencyOf(r);
        SIGNS_IN[r] = r === "%" ? "pct" : c ? "cur " + c : "";
      }
      return SIGNS_IN[r];
    }
    var DOLLARS = { US: "USD", C: "CAD", CA: "CAD", A: "AUD", AU: "AUD", NZ: "NZD", HK: "HKD", S: "SGD", R: "BRL", MX: "MXN", NT: "TWD", CN: "CNY", JP: "JPY", UK: "GBP", GB: "GBP" };
    function coinOf(w) {
      w = w.toUpperCase();
      return CODES.indexOf(w) >= 0 ? w : has(DOLLARS, w) ? DOLLARS[w] : /^[KMBT]./.test(w) ? coinOf(w.slice(1)) : "";
    }
    function coinIn(t) {
      var k = signIn(t), m = /^cur /.test(k) ? /([A-Za-z]{1,3})[$\u00a3\u00a5]/.exec(t) || /[$\u00a3\u00a5] *([A-Za-z]{2,3})(?![A-Za-z])/.exec(t) : null;
      return !/^cur /.test(k) ? /^[-+( ]*rs\b/i.test(t) ? "INR" : "" : m && coinOf(m[1]) || k.slice(4);
    }
    function bare1(v) {
      var a = v.charCodeAt(0), z = v.charCodeAt(v.length - 1);
      return (a === 45 || a === 46 || a >= 48 && a <= 57) && z >= 48 && z <= 57;
    }
    function coinsOf(vals, signs) {
      var by = {}, n = 0;
      vals.forEach(function(v, i) {
        var c = isNum(v) ? signs && /^cur /.test(signs[i] || "") ? signs[i].split(" ")[1] : "" : typeof v === "string" && !bare1(v) ? coinIn(v) : "";
        if (c) {
          by[c] = 1;
          n++;
        }
      });
      return { n: n, codes: Object.keys(by) };
    }
    function coinWord(v, k) {
      if (!isNum(v)) return typeof v === "string" ? clean(v) || null : null;
      k = String(k || "").split(" ");
      return k[0] !== "cur" ? String(entire(v)) : later.signOf(k[1]) + (+k[2] > 0 ? v.toFixed(+k[2]) : String(entire(v)));
    }
    function coinSaid(l) {
      return l.slice(0, 4).map(function(c) {
        return later.signOf(c).trim();
      });
    }
    function unitIn(v) {
      return !!unitAt(v) || !!sizeIn(clean(v));
    }
    function decs(t, eu) {
      var p = parts(String(t).replace(/%\s*$/, "")), s = p ? p[1] : "", st = style(s) || (eu ? "eu" : "en"), i = s.lastIndexOf(st === "eu" ? "," : ".");
      return i < 0 ? 0 : Math.min(6, s.length - i - 1);
    }
    function figSaid(v, k, c) {
      if (c.own && isNum(v)) return c.form && c.form.k !== "num" ? String(entire(v)) : null;
      if (c.own && typeof v === "string") {
        var x0 = figure(v, c.eu, c.unit);
        if (x0 === null && /%\s*$/.test(v)) x0 = number(v.replace(/%\s*$/, ""), c.eu);
        return ownFig(clean(v), x0 === null ? null : entire(x0), unitIn(v) || c.fig > 1 && signIn(v) ? { k: "cur" } : c.form);
      }
      if (typeof v === "string" ? !clean(v) : !isNum(v)) return null;
      if (isNum(v)) {
        k = k.split(" ");
        if (c.fig > 1 && k[0] === "pct") return String(+(v * 100).toPrecision(15)) + "%";
        return c.fig < 2 || k[0] !== "cur" ? null : later.signOf(k[1]) + (+k[2] > 0 ? v.toFixed(+k[2]) : String(v));
      }
      var x = figure(v, c.eu, c.unit);
      if (x === null && /%\s*$/.test(v)) x = number(v.replace(/%\s*$/, ""), c.eu);
      return x === null || unitIn(v) || c.fig > 1 && signIn(v) ? clean(v) : null;
    }
    function ownFig(w, x, form, write) {
      return w === "" || x !== null && (write ? write(x, form) : form && form.k !== "num" ? null : String(x)) === w ? null : w;
    }
    function appDay(w) {
      var m = /^[1-9][0-9]? ([A-Z][a-z]{2}) [0-9]{4}(?: [0-9]{2}:[0-9]{2}(?::(?!00)[0-9]{2})?)?$/.exec(w);
      return !!m && I_MON3.indexOf(m[1]) >= 0 && !/ 00:00$/.test(w);
    }
    function ownDays(list) {
      var how = {}, two = {}, rows = {}, many = 0;
      list.forEach(function(q) {
        var id = String(q[1]);
        if (!has(how, id)) {
          how[id] = q[2];
          if (!appDay(q[2])) many++;
        } else if (how[id] !== q[2]) two[id] = 1;
      });
      list.forEach(function(q) {
        if ((many > 5e3 || two[String(q[1])]) && !appDay(q[2])) rows[q[0]] = 1;
      });
      Object.keys(how).forEach(function(id) {
        if (many > 5e3 || two[id] || appDay(how[id])) delete how[id];
      });
      return { days: Object.keys(how).length ? how : null, rows: rows };
    }
    function showsAs(t, f) {
      var S = ask.sources(), x;
      if (!t) return null;
      if (/%$/.test(t)) return !PLAIN.test(t.slice(0, -1)) && number(t.slice(0, -1), false) === null ? null : t;
      if (!f || !/^(cur|dur|pct)$/.test(f.k)) return null;
      x = number(t, false);
      if (x === null || !PLAIN.test(t)) return null;
      return f.k === "pct" ? String(+(x * 100).toPrecision(15)) + "%" : S && S.figWords ? S.figWords(x, f) : null;
    }
    function kept0(d) {
      return Array.isArray(d.typed) && d.typed.length > 1 && ask.headAt() ? { rows: d.typed, at: d.sheet && d.sheet.at, mg: d.sheet && d.sheet.mg, head: ask.headAt()(d), wr: d.sheet && d.sheet.wr, nf: d.sheet && d.sheet.nf } : null;
    }
    function faces(d, g) {
      var S = ask.sources(), ln, H;
      if (!S || !g || !(g.head >= 0) || !Array.isArray(d.rows)) return function() {
        return null;
      };
      ln = g.head === 0 && g.rows.length - 1 === d.rows.length && !d.counted ? { at: null } : later.linesOf(d.source && d.source.file || "Typed figures.csv", g.rows, d.counted === 1, g.head, { typed: g.rows, sheet: g.mg ? g : null, source: Object.assign({ adds: (d.source || {}).adds, again: (d.source || {}).again, rows: d.rows.length }, (d.source || {}).table ? { table: d.source.table, under: d.source.under } : null) });
      if (ln.at && (ln.across || ln.at.length !== d.rows.length)) return function() {
        return null;
      };
      H = S.labelled(g.rows[g.head]);
      return function(k) {
        var c = H.indexOf(d.labels[k]), own = /* @__PURE__ */ new Map(), wr = null;
        if (c < 0) return null;
        (g.nf || []).forEach(function(q) {
          if (q[1] === c) own.set(q[0], q[2] || null);
        });
        (g.wr || []).forEach(function(q) {
          if (q[0] === c) wr = q[1] && q[1].nf || null;
        });
        var under = null, inv = null, names2 = (d.sums || []).indexOf(k) < 0, line = function(i) {
          return ln.at ? ln.at[i] : i + 1;
        };
        coveredIn(g.rows, g.at || null, g.mg, function(l, j, l0) {
          if (j !== c || l0 <= g.head) return;
          if (ln.at && !inv) {
            inv = /* @__PURE__ */ new Map();
            ln.at.forEach(function(x, i) {
              inv.set(x, i);
            });
          }
          var a = ln.at ? inv.get(l) : l - 1, b = ln.at ? inv.get(l0) : l0 - 1;
          if (a !== void 0 && b !== void 0) (under = under || /* @__PURE__ */ new Map()).set(a, b);
        });
        var up = function(i) {
          return names2 && under && under.has(i) ? under.get(i) : i;
        }, seen = /* @__PURE__ */ new Map(), word = function(i) {
          var t = (g.rows[line(up(i))] || [])[c], w;
          if (t == null || t === "") return "";
          if (PLAIN.test(t)) return String(t);
          w = seen.get(t);
          if (w === void 0) seen.set(t, w = clean(String(t)));
          return w;
        };
        var F = {
          c: c,
          wr: wr,
          line: line,
          under: under,
          word: word,
          form: function(i) {
            var r = line(up(i));
            if (g.at) r = g.at[r];
            return own.size && own.has(r) ? own.get(r) : wr;
          },
          name: function(i) {
            return showsAs(word(i), F.form(i));
          },
          figure: function(i) {
            var t = word(i);
            return PLAIN.test(t) ? number(t, false) : null;
          },
          called: function(i) {
            var N = ask.names();
            return N ? N.show(word(i), F.form(i)) : null;
          }
        };
        return F;
      };
    }
    function pgUnder(d, key) {
      var g = d && d.sheet && d.sheet.mg ? kept0(d) : null, F = g ? faces(d, g)(key) : null;
      return F ? F.under : null;
    }
    function pgOver(d, fn) {
      var g = d && d.sheet && d.sheet.mg ? kept0(d) : null, H;
      if (!g) return;
      H = ask.sources().labelled(g.rows[g.head] || []).map(function(t) {
        var k = (d.cols || []).filter(function(x) {
          return d.labels[x] === t;
        })[0];
        return !!k && (d.sums || []).indexOf(k) < 0;
      });
      coveredIn(g.rows, g.at || null, g.mg, function(l, c, l0) {
        if (l0 > g.head && H[c]) fn(l, c, l0);
      });
    }
    function pgNamed(d, g) {
      var N = ask.names();
      if (d && N && d.dims && Array.isArray(d.rows)) pgFaced(d, g, N);
      if (!d || !g || !d.said || !Array.isArray(d.rows) || !Array.isArray(g.rows)) return d;
      var S = ask.sources(), all = null, R = d.rows, put = function(i, j, v) {
        if (R === d.rows) R = d.rows.slice();
        if (R[i] === d.rows[i]) R[i] = R[i].slice();
        R[i][j] = v;
      };
      if (!S) return d;
      var H = S.labelled(g.rows[g.head] || []), signed = function(q) {
        return !!q && /^(cur|dur|pct)$/.test(q.k);
      }, of = function(k) {
        var c = H.indexOf(d.labels[k]);
        if (c < 0) return null;
        if (!(g.wr || []).some(function(q) {
          return q[0] === c && signed(q[1] && q[1].nf);
        }) && !(g.nf || []).some(function(q) {
          return q[1] === c && signed(q[2]);
        }) && !g.rows.some(function(r) {
          return /%\s*$/.test(r[c]);
        })) return null;
        all = all || faces(d, g);
        return all(k);
      };
      (d.said || []).forEach(function(k, j) {
        if ((d.sums || []).indexOf(k) < 0) return;
        var F = of(k), at = d.cols.indexOf(k), tl = d.cols.length + j, own = !!((d.was || {})[k] || {}).words, f = (d.forms || {})[k] || null;
        if (!F) return;
        d.rows.forEach(function(r, i) {
          var v = r[at], w;
          if (typeof v !== "number" || r[tl] == null && !own) return;
          w = F.name(i);
          if (w === null && F.figure(i) !== null) w = F.word(i);
          if (w === null) return;
          w = ownFig(w, v, f, S.figWords);
          if (w !== r[tl]) put(i, tl, w);
        });
      });
      d.rows = R;
      return d;
    }
    function bookOf(d) {
      var s = d.source || {};
      return !!(s.whole || s.sheet) || /\.xls[xm]$/i.test(s.file || "");
    }
    function faceWay(d, k) {
      var f = d.face, l = (d.dims || {})[k];
      return f && has(f, k) ? f[k] : !f && Array.isArray(l) && (bookOf(d) || plainIn(l) || !l.some(function(t) {
        return SIGNLIKE.test(t);
      })) ? 0 : void 0;
    }
    function plainIn(l) {
      return Array.isArray(l) && l.some(function(t) {
        return PLAIN.test(t);
      });
    }
    var SIGNLIKE = /^-?(?:[^\d\s.,:%-]{1,4} ?[\d.][\d,.]*|[\d.][\d,.]*%|\d+:\d\d(?::\d\d)?)$/;
    function faceWays(d) {
      var f = Object.assign({}, d.face);
      Object.keys(d.dims || {}).forEach(function(k) {
        var w = faceWay(d, k);
        if (w !== void 0) f[k] = w;
        if (w === 1 && !f["~" + k] && ask.names() && (w = ask.names().look(d.dims[k]))) f["~" + k] = w;
      });
      return f;
    }
    function faceSet(d, f, on) {
      var g = {};
      Object.keys(f).forEach(function(k) {
        var c = k.replace(/^~/, "");
        if (f[k] != null && ((d.dims || {})[c] || (d.lost || {})[c]) && (c === k || f[c] === 1 || f[c] === 2)) g[k] = f[k];
      });
      if (on || Object.keys(g).length) d.face = g;
      else delete d.face;
    }
    function pgCalled(F, k, l, stood, how) {
      var N = ask.names();
      return N && (F[k] === 1 || F[k] === 2) && Array.isArray(l) ? N.one(l, stood || [], how === "again" && F[k] === 2 ? "typed" : how, F["~" + k]) : null;
    }
    function faceKept(F, k, old, now) {
      var N = ask.names(), stood = (old.dims || {})[k];
      if (!N) return;
      if (F[k] === void 0 && !old.face && plainIn(now)) F[k] = 0;
      if (F[k] === void 0 && plainIn(stood) && !plainIn(now)) F[k] = 3;
      if (F[k] === 1 || F[k] === 2 || F[k] !== 0 && now === null) {
        var M = N.kept(stood, now, F["~" + k], F[k] === 1 ? N.look((stood || []).concat(now || [])) : null, F[k] === 2);
        if (M) F["~" + k] = M;
        else delete F["~" + k];
      }
    }
    function pgFaced(d, g, N) {
      var S = ask.sources(), all = null, R = d.rows, H = S && g && Array.isArray(g.rows) ? S.labelled(g.rows[g.head] || []) : null, face = Object.assign({}, d.face), dims = null, was = d.was, signed = function(q) {
        return !!q && /^(cur|dur|pct)$/.test(q.k);
      };
      if (!H) {
        faceSet(d, face, true);
        return d;
      }
      Object.keys(d.dims).forEach(function(k) {
        var old = d.dims[k], at = d.cols.indexOf(k), c = H.indexOf(d.labels[k]), F, by, to, any = false, hrs = false, names2, ix, of, least = 9, th, at1;
        if (face[k] === 0 || face[k] === 2 || face[k] === 3 || !Array.isArray(old) || at < 0 || c < 0 || !old.some(function(t) {
          return PLAIN.test(t);
        })) return;
        if (!(g.wr || []).some(function(q) {
          return q[0] === c && signed(q[1] && q[1].nf);
        }) && !(g.nf || []).some(function(q) {
          return q[1] === c && signed(q[2]);
        }) && !g.rows.some(function(r) {
          return typeof r[c] === "string" && r[c].charCodeAt(r[c].length - 1) === 37;
        })) return;
        all = all || faces(d, g);
        F = all(k);
        if (!F) return;
        by = /* @__PURE__ */ new Map();
        to = R.map(function(r, i) {
          var t = old[r[at]], f, id, n;
          if (!PLAIN.test(t)) return t;
          f = F.form(i);
          id = F.word(i) + "|" + (f ? f.k + (f.cur || "") + (f.d == null ? "" : f.d) + (f.p || "") + (f.th === 0 ? "-" : "") : "");
          n = by.get(id);
          if (n === void 0) {
            n = F.called(i);
            if (n !== null && (!N.sign(n) || Math.abs(N.fig(n) - +t) > 1e-9 * Math.max(1, Math.abs(+t)))) n = null;
            by.set(id, n);
          }
          if (n === null) return t;
          any = true;
          if (N.sign(n) === ":") hrs = true;
          else if (f && f.k === "cur") {
            least = Math.min(least, f.d == null ? 2 : f.d);
            if (f.th === 0) th = 0;
          }
          return n;
        });
        if (!any) return;
        face[k] = 1;
        names2 = [];
        ix = /* @__PURE__ */ new Map();
        of = /* @__PURE__ */ new Map();
        to.forEach(function(n) {
          if (!of.has(n)) {
            of.set(n, of.size);
            names2.push(n);
          }
        });
        pgOne(names2, N.one(names2, []), of, ix);
        at1 = of;
        names2 = Array.from(ix.keys());
        if (!face["~" + k]) {
          of = N.look(names2, least < 9 ? least : null, th);
          if (of) face["~" + k] = of;
        }
        if (hrs && !((d.was || {})[k] || {}).form) {
          d.was = Object.assign({}, d.was);
          d.was[k] = Object.assign({ form: { k: "dur" } }, d.was[k]);
        }
        if (R === d.rows) R = d.rows.slice();
        to.forEach(function(n, i) {
          var v = ix.get(at1.get(n));
          if (R[i][at] === v) return;
          if (R[i] === d.rows[i]) R[i] = R[i].slice();
          R[i][at] = v;
        });
        (dims = dims || Object.assign({}, d.dims))[k] = names2;
      });
      if (dims) {
        Object.defineProperty(d, "asRead", { value: { dims: d.dims, rows: d.rows, was: was }, enumerable: false, configurable: true });
        d.dims = dims;
        d.rows = R;
      }
      faceSet(d, face, true);
      return d;
    }
    function pgOne(list, one, of, ix) {
      list.forEach(function(n, i) {
        if (!ix.has(one[i])) ix.set(one[i], ix.size);
        of.set(n, one[i]);
      });
    }
    function shown0(d, rows, head, sheet, old) {
      var s = sheet || {}, N = ask.names(), f0 = d.face, f1 = Object.assign({}, f0), held = [];
      if (old && d.dims) Object.keys(d.dims).forEach(function(k) {
        if (!has(f1, k) && plainIn((old.dims || {})[k])) {
          f1[k] = 3;
          held.push(k);
        }
      });
      if (held.length) d.face = f1;
      pgNamed(d, { rows: rows, at: s.at, mg: s.mg, head: head, wr: s.wr, nf: s.nf });
      if (held.length) {
        held.forEach(function(k) {
          delete d.face[k];
        });
        if (!f0 && !Object.keys(d.face).length) delete d.face;
      }
      if (!N || !old || !d.face) return d;
      var F = Object.assign({}, d.face);
      Object.keys(d.dims).forEach(function(k) {
        var l = d.dims[k], at = d.cols.indexOf(k), one = pgCalled(F, k, l, (old.dims || {})[k], "again"), ix, of;
        if (!one || one.every(function(t, i) {
          return t === l[i];
        })) return;
        ix = /* @__PURE__ */ new Map();
        of = /* @__PURE__ */ new Map();
        pgOne(l, one, of, ix);
        var to = l.map(function(t) {
          return ix.get(of.get(t));
        });
        d.rows = d.rows.map(function(r) {
          if (r[at] == null || to[r[at]] === r[at]) return r;
          r = r.slice();
          r[at] = to[r[at]];
          return r;
        });
        d.dims = Object.assign({}, d.dims);
        d.dims[k] = Array.from(ix.keys());
      });
      Object.keys(Object.assign({}, old.dims, d.dims)).forEach(function(k) {
        faceKept(F, k, old, d.dims[k]);
      });
      faceSet(d, F, true);
      return d;
    }
    return {
      MATCH: MATCH,
      squeeze: squeeze,
      TW: TW,
      findHeader: findHeader,
      SHORT: SHORT,
      padded: padded,
      packedDay: packedDay,
      european: european,
      SIGNED: SIGNED,
      currencyOf: currencyOf,
      codeOf: codeOf,
      number: number,
      unitAt: unitAt,
      unitFor: unitFor,
      unitsOf: unitsOf,
      sized: sized,
      bareOf: bareOf,
      figure: figure,
      P_INT: P_INT,
      pad: pad,
      dayFirst: dayFirst,
      month: month,
      dayOf: dayOf,
      slot: slot,
      ownSlot: ownSlot,
      signIn: signIn,
      coinIn: coinIn,
      bare1: bare1,
      coinsOf: coinsOf,
      coinWord: coinWord,
      coinSaid: coinSaid,
      unitIn: unitIn,
      decs: decs,
      figSaid: figSaid,
      ownFig: ownFig,
      ownDays: ownDays,
      kept0: kept0,
      faces: faces,
      pgUnder: pgUnder,
      pgOver: pgOver,
      pgNamed: pgNamed,
      bookOf: bookOf,
      plainIn: plainIn,
      faceWays: faceWays,
      faceSet: faceSet,
      pgCalled: pgCalled,
      faceKept: faceKept,
      shown0: shown0
    };
  }

  // packages/ground-reading/src/ingest-tables.ts
  function fileTables(ask, cells, figures, tell) {
    var bestT;
    var pgLow = cells.pgLow,
      has = cells.has,
      text = cells.text,
      clean = cells.clean,
      isNum = cells.isNum,
      factRun = cells.factRun,
      coversIn = cells.coversIn,
      coversOf = cells.coversOf,
      mergesOf = cells.mergesOf,
      PLAIN = cells.PLAIN,
      wears1 = cells.wears1,
      I_MON3 = cells.I_MON3,
      Unreadable = cells.Unreadable,
      saysIn = cells.saysIn,
      entire = cells.entire, SIGNED = figures.SIGNED,
      month = figures.month,
      european = figures.european,
      number = figures.number,
      unitsOf = figures.unitsOf,
      dayFirst = figures.dayFirst,
      figure = figures.figure,
      dayOf = figures.dayOf,
      SHORT = figures.SHORT,
      packedDay = figures.packedDay,
      padded = figures.padded,
      coinsOf = figures.coinsOf,
      coinSaid = figures.coinSaid,
      P_INT = figures.P_INT,
      unitAt = figures.unitAt,
      decs = figures.decs,
      currencyOf = figures.currencyOf,
      ownSlot = figures.ownSlot,
      slot = figures.slot,
      signIn = figures.signIn,
      coinWord = figures.coinWord,
      sized = figures.sized,
      figSaid = figures.figSaid,
      ownDays = figures.ownDays,
      bookOf = figures.bookOf;
    function blank(r) {
      return r.every(function(c) {
        return c == null || typeof c === "string" && clean(c) === "";
      });
    }
    function stem(name) {
      return name.replace(/\.[^.]+$/, "");
    }
    function pgStood(d) {
      d = ask.pgBare(d);
      var o = {};
      (d && d.cols || []).forEach(function(k) {
        var h = String((d.moved || {})[k] || (d.labels || {})[k] || "").toLowerCase();
        if (!h) return;
        if (k === "month") o[h] = "month";
        else if ((d.sums || []).indexOf(k) >= 0) o[h] = (d.avg || []).indexOf(k) >= 0 ? "avg" : "sum";
        else o[h] = (d.said || []).indexOf(k) < 0 || (d.told || []).indexOf(k) >= 0 ? "word" : "days";
      });
      return o;
    }
    function byFile(A, w) {
      return Object.keys(A || {}).filter(function(o) {
        return pgLow(A[o]) === w && !has(A, w);
      })[0] || w;
    }
    function nearer(L, now, file) {
      var n = function(l) {
        return L.reduce(function(a, x) {
          return Math.max(a, x.names.filter(function(w) {
            return l.indexOf(w) >= 0;
          }).length);
        }, 0);
      };
      return file && n(file) > n(now) ? file : now;
    }
    function tablesKnown(d) {
      var S = (d || {}).source || {}, T = S.tables || {}, out = { l: [], own: null, cur: T.list && T.at >= 0 ? T.at : null, held: false };
      (T.list || []).forEach(function(x, i) {
        out.l.push({ id: i, names: x.keys, file: x.keys.map(function(w) {
          return ask.pgFile(x, w);
        }), spot: x.spot || (x.box ? [x.box[4], x.box[2], x.box[3]] : null), line: x.line });
      });
      out.own = out.cur;
      ((d || {}).knew || []).forEach(function(x, i) {
        out.l.push({ id: -2 - i, names: x.names, file: x.file || x.names, spot: x.spot, line: x.line });
        if (x.own) {
          out.own = -2 - i;
          out.held = true;
        }
        if (x.here) out.cur = -2 - i;
      });
      if (out.own === null) out.own = out.cur;
      return out;
    }
    function tablesMet(K, L, own) {
      var out = L.map(function() {
        return null;
      }), free = K.slice(), many = function(l2, n) {
        return l2.filter(function(w) {
          return w && n.indexOf(w) >= 0;
        }).length;
      };
      var say = function(k, x) {
        return [k.names, k.file].reduce(function(m, l2, f) {
          var n = many(l2, x.names);
          return !n || n * 2 < Math.min(l2.length, x.names.length) ? m : Math.max(m, (n * 2 + f) * 1e3 - Math.min(999, l2.length + x.names.length - 2 * n));
        }, 0);
      };
      var S = free.map(function(k) {
        return L.map(function(x) {
          return say(k, x);
        });
      }), first = function(a, b) {
        a = a || [0, 0, 0];
        b = b || [0, 0, 0];
        return a[2] < b[1] || b[2] < a[1] ? a[1] - b[1] : a[0] - b[0];
      }, far = function(a, b) {
        return a && b ? Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) : 1e9;
      };
      for (; ; ) {
        var top = 0, has1 = null, l, g;
        free.forEach(function(k, i) {
          if (k) S[i].forEach(function(n, j) {
            if (out[j] === null && n > top) {
              top = n;
              has1 = i;
            }
          });
        });
        if (has1 === null) break;
        var of = function(i) {
          return L.map(function(x, j) {
            return j;
          }).filter(function(j) {
            return out[j] === null && S[i][j] === top;
          });
        };
        l = of(has1);
        g = free.map(function(k, i) {
          return i;
        }).filter(function(i) {
          return free[i] && String(of(i)) === String(l);
        });
        var put = function(i, j) {
          out[j] = K[i].id;
          free[i] = null;
        }, near = function(i, js) {
          return js.slice().sort(function(a, b) {
            return far(K[i].spot, L[a].spot) - far(K[i].spot, L[b].spot);
          })[0];
        };
        if (g.length > l.length) {
          g.sort(function(a, b) {
            return (K[b].id === own ? 1 : 0) - (K[a].id === own ? 1 : 0) || Math.min.apply(null, l.map(function(j) {
              return far(K[a].spot, L[j].spot);
            })) - Math.min.apply(null, l.map(function(j) {
              return far(K[b].spot, L[j].spot);
            }));
          });
          g = g.slice(0, l.length);
        }
        if (g.length === l.length) {
          g.sort(function(a, b) {
            return first(K[a].spot, K[b].spot);
          });
          l.sort(function(a, b) {
            return first(L[a].spot, L[b].spot);
          });
          g.forEach(function(i, n) {
            put(i, l[n]);
          });
        } else g.forEach(function(i) {
          var j = near(i, l);
          l.splice(l.indexOf(j), 1);
          put(i, j);
        });
      }
      if (own !== null && own !== void 0 && out.indexOf(own) < 0) K.filter(function(k) {
        return k.id === own;
      }).forEach(function(k) {
        L.some(function(x, j) {
          return [k.file, k.names].some(function(l2) {
            var o = K.filter(function(q) {
              return q.id === out[j];
            })[0];
            return o && l2.length > 0 && many(l2, x.names) === l2.length && l2.some(function(w) {
              return o.names.indexOf(w) < 0 && o.file.indexOf(w) < 0;
            }) && (out[j] = own) !== null;
          });
        });
      });
      return out;
    }
    function tablesNow(T, R, C) {
      return !T || !T.list ? T : Object.assign({}, T, { list: T.list.map(function(x) {
        var b = x.box, h, c, to = [], lo = Infinity, hi = -1, y;
        if (!b) return x;
        h = R(b[4]);
        for (c = b[2]; c <= b[3]; c++) {
          var n = C(c);
          if (n >= 0) {
            to.push([n, x.keys[c - b[2]]]);
            lo = Math.min(lo, n);
            hi = Math.max(hi, n);
          }
        }
        y = Object.assign({}, x, { spot: x.spot || [b[4], b[2], b[3]] });
        if (h < 0 || hi < 0) {
          delete y.box;
          return y;
        }
        y.keys = [];
        for (c = lo; c <= hi; c++) y.keys.push("");
        to.forEach(function(q) {
          y.keys[q[0] - lo] = q[1];
        });
        var up = R(b[0]), z = b[1];
        while (z > b[4] && R(z) < 0) z--;
        y.box = [up < 0 || up > h ? h : up, Math.max(h, R(z)), lo, hi, h];
        if (x.odd) y.odd = x.odd.map(function(q) {
          var r = R(q[0]), k = q[1], c9;
          if (k.charAt(0) === "^" && k.length > 1) {
            c9 = C(+k.slice(1) + b[2]);
            k = c9 < 0 ? k : "^" + (c9 - lo);
          }
          return [r < 0 ? q[0] : r, k].concat(q.slice(2));
        });
        return y;
      }) });
    }
    function tablesHeld(t, od, TB) {
      var T = (od.source || {}).tables, ix, W = 0, K, some = function(r, c) {
        return r && c < r.length && text(r[c]) !== null;
      };
      if (!T || !T.list) return TB;
      if (t.no) {
        ix = /* @__PURE__ */ new Map();
        t.no.forEach(function(n, i) {
          ix.set(n, i);
        });
      }
      t.forEach(function(r) {
        if (r && r.length > W) W = r.length;
      });
      K = T.list.map(function(x, id) {
        var b = x.box, h = b ? ix ? ix.get(b[4]) : b[4] : void 0, up, c, on = false;
        if (h === void 0 || h >= t.length) return null;
        for (c = b[2]; c <= b[3] && !on; c++) on = some(t[h], c);
        up = ix ? ix.get(b[0]) : b[0];
        return on ? { id: id, h: h, r0: up === void 0 || up > h ? h : up, r1: t.length - 1, c0: b[2], c1: b[3] } : null;
      }).filter(Boolean);
      var over = function(a, b) {
        return a.c0 <= b.c1 && b.c0 <= a.c1;
      }, meets = function(a, b) {
        return over(a, b) && a.r0 <= b.r1 && b.r0 <= a.r1;
      }, row = function(b) {
        var l = [], c;
        for (c = b.c0; c <= b.c1; c++) if (some(t[b.h], c)) l.push(pgLow(text(t[b.h][c])));
        return l;
      };
      K.forEach(function(a) {
        K.forEach(function(b) {
          if (b !== a && b.h > a.h && over(a, b)) a.r1 = Math.min(a.r1, Math.max(a.h, b.r0 - 1));
        });
      });
      K = K.filter(function(a) {
        if (a.id !== T.at) return true;
        for (var i = a.h + 1; i <= a.r1; i++) for (var c = a.c0; c <= a.c1; c++) if (some(t[i], c)) return true;
        return false;
      });
      var kept = (od.apart || []).some(function(e) {
        return !e.whole && e.on[0][0] >= 0;
      }) || T.at >= 0, fresh = TB ? TB.list : [], used = [], all = true, find = function(a) {
        return fresh.filter(function(f) {
          return f.h === a.h && f.c0 === a.c0 && f.c1 >= a.c1 && !K.some(function(b) {
            return b !== a && b.h >= f.r0 && b.h <= f.r1 && b.c0 >= f.c0 && b.c0 <= f.c1;
          });
        })[0];
      };
      if (!kept || !K.length) {
        if (TB) TB.from = fresh.map(function(f) {
          var a = K.filter(function(k) {
            return k.h === f.h && k.c0 === f.c0;
          })[0];
          return a ? a.id : null;
        });
        return TB;
      }
      K.forEach(function(a) {
        var f = find(a);
        if (f) {
          used.push(f);
          a.f = f;
        } else all = false;
      });
      if (all && fresh.length === K.length) {
        TB.from = fresh.map(function(f) {
          return K.filter(function(a) {
            return a.f === f;
          })[0].id;
        });
        return TB;
      }
      K.forEach(function(a) {
        if (a.f) return;
        var z = W - 1, i, on;
        K.forEach(function(b) {
          if (b !== a && b.c0 > a.c1 && b.r0 <= a.r1 && a.r0 <= b.r1) z = Math.min(z, b.c0 - 1);
        });
        for (on = false; z > a.c1 && !on; ) {
          for (i = a.r0; i <= a.r1 && !on; i++) on = some(t[i], z);
          if (!on) z--;
        }
        a.c1 = z;
      });
      var list = K.map(function(a) {
        return Object.assign(a.f || { r0: a.r0, r1: a.r1, c0: a.c0, c1: a.c1, h: a.h, names: row(a), n: 1 }, { id9: a.id });
      });
      fresh.forEach(function(f) {
        if (used.indexOf(f) < 0 && !list.some(function(b) {
          return meets(b, f);
        })) list.push(f);
      });
      if (list.length < 2) return TB;
      return { sure: all && TB ? TB.sure : true, list: list, from: list.map(function(b) {
        var n = b.id9;
        delete b.id9;
        return n === void 0 ? null : n;
      }) };
    }
    function tableTold(d) {
      var S = (d || {}).source || {}, t = S.table, L = (S.tables || {}).list || [], A = (d || {}).alias || {}, x = L[(S.tables || {}).at], f, b;
      if (!t || !t.names) return t;
      f = t.names.map(function(w) {
        return x && x.file && has(x.file, w) ? x.file[w] : byFile(A, w);
      });
      b = L.filter(function(y) {
        return y !== x && y.file;
      }).map(function(y) {
        return y.keys.map(function(w) {
          return ask.pgFile(y, w);
        });
      });
      if (b.length) t = Object.assign({}, t, { beside: (t.beside || []).concat(b) });
      return f.some(function(w, i) {
        return w !== t.names[i];
      }) ? Object.assign({}, t, { file: f }) : t;
    }
    function pgBides(d, bare) {
      var O = bare ? [] : ask.pgOthers(d);
      return bidesOf(d).concat([{ again: !!((d || {}).source || {}).again, table: tableTold(d), known: tablesKnown(d), stood: pgStood(d), waits: (d || {}).waits, alias: (d || {}).alias, sheet: String(((d || {}).source || {}).sheet || ""), heads: ((d || {}).cols || []).map(function(k) {
        return String(((d || {}).labels || {})[k] || "");
      }) }].map(function(x) {
        return O.length ? Object.assign(x, { others: O, kinds: d.kinds }) : x;
      }));
    }
    function readOnce(map) {
      return (map && map.bides || []).some(function(t) {
        return t && t.stood && !t.sheet;
      });
    }
    function leftOut(all, got) {
      var n = got && got.notes || {}, u = n.out && !n.out.counted && n.out.under, l = !u ? [] : u.n > u.lines.length ? [{ k: "notes", n: u.n, line: u.lines[0][0], t: u.lines.map(function(x) {
        return x[1];
      }) }] : u.lines.map(function(x) {
        return { k: "note", line: x[0], t: x[1] };
      }), pg = n.out && !n.out.counted && n.pages, v = (n.inside || []).concat(n.values || []);
      if (pg) l = (pg.n > pg.lines.length ? [{ k: "notes", n: pg.n, line: pg.lines[0], again: pg.n }] : pg.lines.map(function(x) {
        return { k: "note", line: x, again: pg.n };
      })).concat(l);
      if (v.length) l.push({ k: "beside", names: v });
      (all || []).forEach(function(o) {
        if (o !== got && o.of && o.data) l.push({ k: "table", of: o.of, name: o.sheet, rows: o.data.rows.length });
      });
      if (n.tables && n.tables.at >= 0) n.tables.list.forEach(function(x, i) {
        if (i !== n.tables.at) l.push({ k: "table", of: "sheet", name: x.names.slice(0, 8).join(", "), rows: x.rows });
      });
      return l;
    }
    function bidesOf(d) {
      var w = d && d.was || {};
      return Object.keys(w).filter(function(k) {
        return w[k] && w[k].words && has(d.labels || {}, k);
      }).map(function(k) {
        return pgLow((d.moved || {})[k] || d.labels[k]);
      });
    }
    function signOf(code) {
      for (var i = 0; i < SIGNED.length; i++) if (SIGNED[i][1] === code) return SIGNED[i][0];
      return code + " ";
    }
    function toldIn(v) {
      if (typeof v !== "string") return null;
      var t = clean(v);
      return t && (t.length > 120 || text(v) === null) ? t : null;
    }
    function named0(t) {
      return t === "Not given" ? t + "\u200B" : t;
    }
    function dayIn(x) {
      return typeof x === "string" || x !== null && x !== void 0 && (x !== Math.floor(x) || new Date(Date.UTC(1970, 0, 1) + (x - 25569) * 864e5).getUTCDate() !== 1);
    }
    var NO = ["false", "0", "no", "n", "f", "non", "nein"];
    function flag(v) {
      if (v == null) return true;
      if (v === true || v === false) return v;
      if (isNum(v)) return v !== 0;
      return typeof v !== "string" || NO.indexOf(clean(v).toLowerCase()) < 0;
    }
    var A_MONEY = /^(eur|usd|gbp|chf|inr|cny|jpy|cad|aud|brl|mxn|sek|nok|dkk|pln|sgd|hkd|aed|zar|k|m|bn|rs)$/i;
    var A_NAMING = /(^|[^a-z])(id|ids|no|nr|num|number|code|year|yr|zip|postcode|phone|sesa|sesaid|ref|key)([^a-z]|$)/i;
    var A_DATE = /date|month|period|day|when|time|created|opened|closed|resolved|start|end|due|posted|booked|week/i;
    var A_AVG = /%|percent|\bpct\b|\brate\b|ratio|margin|average|\bavg\b|\bmean\b|score|index|satisfaction|\bnps\b|\bprice\b|per unit|unit cost|\b(hours|days|minutes|mins|weeks|time) to\b|duration|lead time|cycle time|response time|\bage\b/i;
    var A_TOTAL = /^(grand\s+|sub-?\s?)?totals?\s*:?$|^(sum|overall)\s*:?$|\s(sub-?\s?)?total\s*:?$|^(grand|sub-?)\s?total\b/i;
    var A_ACROSS = /total|\bsum\b|^fy\b|ytd|full year|annual|average|\bavg\b/i, A_YEARCOL = /^(fiscal |calendar )?(year|yr)$/i;
    var A_KINDS = { month: 1, dim: 1, sum: 1, avg: 1, off: 1, word: 1 };
    function monthHead(c) {
      var t = text(c), own = null, bare;
      if (t === null || (typeof c === "number" ? !(c > 2e4) : /^[0-9]+$/.test(t))) return null;
      own = month(typeof c === "number" ? c : t, null);
      if (own === null && typeof c !== "number") bare = month(t, 2e3);
      return own !== null ? { own: own, mon: null } : bare ? { own: null, mon: bare.slice(5) } : null;
    }
    function across(name, above, head, body, named, under) {
      var yc = -1, hint = null, at = [], seen = {};
      head.forEach(function(c, j2) {
        var t2 = text(c);
        if (t2 !== null && A_YEARCOL.test(t2)) yc = j2;
      });
      above.concat([[stem(name)]]).some(function(r) {
        return r.some(function(c) {
          var m = /(?:^|[^0-9])((?:19|20)[0-9]{2})(?![0-9])/.exec(text(c) || "");
          if (m) {
            hint = parseInt(m[1], 10);
            return true;
          }
          return false;
        });
      });
      head.forEach(function(c, j2) {
        if (j2 === yc) return;
        var m = monthHead(c);
        if (!m) return;
        var vals = [], nums = 0;
        body.forEach(function(r) {
          var v = j2 < r.length ? r[j2] : null;
          if (text(v) !== null) vals.push(v);
        });
        var eu = european(vals);
        vals.forEach(function(v) {
          if (number(v, eu) !== null) nums++;
        });
        if (vals.length && nums / vals.length < 0.9) return;
        var key = m.own || "-" + m.mon;
        if (seen[key]) return;
        seen[key] = 1;
        at.push({ j: j2, own: m.own, mon: m.mon, eu: eu });
      });
      if (at.length < 3) return null;
      var mine = {};
      at.forEach(function(a) {
        mine[a.j] = 1;
      });
      var keep = [], dropped = [], width = head.length;
      body.forEach(function(r) {
        width = Math.max(width, r.length);
      });
      for (var j = 0; j < width; j++) {
        if (mine[j] || j === yc) continue;
        var t = text(head[j]);
        if (t !== null && A_ACROSS.test(t)) {
          dropped.push(t);
          continue;
        }
        keep.push(j);
      }
      var guessed = false, nowY = ask.year();
      var title = above.map(function(r) {
        return r.map(text).filter(function(x) {
          return x !== null;
        }).join(" ");
      }).filter(function(x) {
        return x;
      })[0] || "";
      title = title.replace(/\bFY\s?[0-9]{2,4}\b|\b(19|20)[0-9]{2}\b/gi, "").replace(/\s+/g, " ").replace(/^[\s:,;-]+|[\s:,;-]+$/g, "");
      var label = title && title.length <= 30 && !/[0-9]{3,}/.test(title) ? title : "Value";
      var h2 = keep.map(function(k) {
        return head[k];
      }).concat(["Month", label]), b2 = [];
      body.forEach(function(r) {
        var uy = yc >= 0 && under ? under(r, yc) : void 0, y = yc >= 0 ? number(uy !== void 0 ? uy : yc < r.length ? r[yc] : null) : null;
        if (!(y >= 1900 && y <= 2100)) y = null;
        at.forEach(function(a) {
          var v = a.j < r.length ? r[a.j] : null;
          if (text(v) === null) return;
          var x = number(v, a.eu);
          if (x === null) return;
          var ym = a.own;
          if (!ym) {
            var yy = y || hint;
            if (!yy) {
              yy = nowY;
              guessed = true;
            }
            ym = yy + "-" + a.mon;
          }
          var nm = named && named.get(r) || {};
          b2.push(keep.map(function(k) {
            var up = under ? under(r, k) : void 0;
            return up !== void 0 ? up : nm[k] !== void 0 ? nm[k] : k < r.length ? r[k] : null;
          }).concat([ym, x]));
        });
      });
      if (!b2.length) return null;
      return { head: h2, body: b2, n: at.length, label: label, dropped: dropped, year: yc >= 0 ? "row" : hint ? String(hint) : guessed ? String(nowY) : "", guessed: guessed };
    }
    function totalWord(t) {
      var x = typeof t === "string" ? text(t) : null;
      return x !== null && A_TOTAL.test(x);
    }
    function rowsOut(above, body, count) {
      var cov = body && body.cov || null, adds = body && body.adds || null, pages = body && body.pages || null;
      var o = { body: [], title: 0, total: 0, sub: 0, grand: 0, counted: !!count, kept: [] }, tops = (above || []).filter(function(r) {
        return r && !blank(r);
      });
      o.title = tops.length;
      var groupOf = function(r, t) {
        var g = text(t.replace(/\b(?:sub-?\s?)?total\b:?/i, "")), c = r.findIndex(function(x2) {
          return text(x2) === t;
        }), i, l = [], x;
        if (g === null || c < 0) return;
        for (i = o.body.length - 1; i >= 0 && (x = text(c < o.body[i].length ? o.body[i][c] : null)) === null; i--) l.push(o.body[i]);
        if (i >= 0 && x === g && l.length) l.forEach(function(q) {
          o.named = o.named || /* @__PURE__ */ new Map();
          var m = o.named.get(q) || {};
          m[c] = o.body[i][c];
          o.named.set(q, m);
        });
      };
      if (pages) {
        o.again = pages.names;
        o.title += pages.title;
      }
      (body || []).forEach(function(r) {
        if (pages && pages.rows.has(r)) {
          if (count) {
            o.kept.push(r);
            o.body.push(r);
          }
          return;
        }
        var t = null;
        r.some(function(c) {
          var x = text(c);
          if (typeof c === "string" && x !== null && A_TOTAL.test(x)) {
            t = x;
            return true;
          }
          return false;
        });
        if (t === null && adds && adds.has(r)) t = "Total";
        var cv = t === null && cov && cov.get(r);
        if (cv) Object.keys(cv).some(function(c) {
          var x = typeof cv[c][0] === "string" ? text(cv[c][0]) : null;
          if (x !== null && A_TOTAL.test(x)) {
            t = x;
            return true;
          }
          return false;
        });
        if (t !== null) {
          if (/\bgrand\s*total/i.test(t)) o.grand++;
          else if (/sub-?\s?total/i.test(t)) o.sub++;
          else o.total++;
          if (!count) {
            groupOf(r, t);
            return;
          }
          o.kept.push(r);
        }
        o.body.push(r);
      });
      if (count) {
        o.body = tops.concat(o.body);
        o.kept = tops.concat(o.kept);
      }
      return o;
    }
    function sameCells(a, b) {
      for (var j = 0, n = Math.max(a.length, b.length); j < n; j++) if (pgLow(text(j < a.length ? a[j] : null)) !== pgLow(text(j < b.length ? b[j] : null))) return false;
      return true;
    }
    function saysNames(head, rest, all) {
      var on = [];
      head.forEach(function(v, j) {
        if (text(v) !== null) on.push(j);
      });
      if (!rest.length || figured(head, rest, wideOf(head))) return false;
      var day = function(v) {
        return !figLike(v) && month(v, null) !== null;
      }, said = function(v) {
        return figLike(v) || day(v);
      };
      if (on.some(function(c) {
        var n = 0;
        if (!day(head[c])) return false;
        rest.forEach(function(r) {
          var x = c < r.length ? r[c] : null;
          if (text(x) !== null) n += day(x) ? 1 : -1;
        });
        return n > 0;
      })) return false;
      return on.some(function(c) {
        var n = 0;
        if (said(head[c])) return false;
        rest.forEach(function(r) {
          var x = c < r.length ? r[c] : null;
          if (text(x) !== null) n += said(x) ? 1 : -1;
        });
        return n > 0;
      }) || !asRow([head].concat(rest), 0) && !all.some(function(r) {
        return on.some(function(c) {
          return c < r.length && r[c] != null && pgLow(text(r[c])) === pgLow(text(head[c]));
        });
      });
    }
    function notedOf(body, pages, n) {
      if (!pages || !n) return n;
      for (var i = body.length - 1; i >= 0 && !pages.rows.has(body[i]); i--) ;
      return Math.max(0, Math.min(n, body.length - i - 2));
    }
    function namesBy(list, was, row) {
      var l = was ? list.filter(function(x) {
        return x && x.file && sameLine(x.file, was);
      }).map(row).filter(Boolean) : [];
      return l.length ? new Set(l) : null;
    }
    function pagesIn(above, head, body, was, by, wide) {
      var at = [], rows = /* @__PURE__ */ new Set(), rest = [], j, i, k, w, v, had, is = false, title = 0, on = 0, W = null;
      for (j = head.length - 1, k = -1; j >= 0; j--) if (text(head[j]) !== null) {
        on++;
        k = j;
      }
      if (on < 2 || totalWord(head[k])) return null;
      j = k;
      w = pgLow(text(head[j]));
      for (i = 0; i < body.length; i++) {
        v = j < body[i].length ? body[i][j] : null;
        if (v == null) continue;
        if (v !== had) {
          had = v;
          is = pgLow(text(v)) === w;
        }
        if (is && sameCells(body[i], head)) {
          at.push(i);
          rows.add(body[i]);
        }
      }
      var tops = function(fn) {
        var on1 = new Set(at);
        at.forEach(function(i2) {
          for (k = 1; k <= above.length && k <= i2 && !on1.has(i2 - k); k++) if (sameCells(body[i2 - k], above[above.length - k])) fn(body[i2 - k]);
        });
      }, top = /* @__PURE__ */ new Set();
      if (at.length) {
        tops(function(r) {
          top.add(r);
        });
        rest = body.filter(function(r) {
          return !rows.has(r) && !top.has(r);
        });
        if (!(was && sameLine(head, was)) && !saysNames(head, (wide = wide ? above.filter(function(r) {
          return r.filter(function(v2) {
            return text(v2) !== null;
          }).length > 1;
        }).concat(rest) : rest).slice(0, 200), wide)) {
          at = [];
          rows = /* @__PURE__ */ new Set();
        }
      }
      if (was && was.names && !sameLine(head, was)) {
        W = new Set(was.names);
        body.forEach(function(r, i2) {
          for (var c = 0; c < r.length && (r[c] == null || r[c] === ""); c++) ;
          if (c < r.length && !rows.has(r) && (W.has(pgLow(text(r[c])).slice(0, 80)) || was.months && monthHead(r[c])) && sameLine(r, was)) {
            at.push(i2);
            rows.add(r);
          }
        });
      }
      if (by && by.size) body.forEach(function(r, i2) {
        if (by.has(r) && !rows.has(r)) {
          at.push(i2);
          rows.add(r);
        }
      });
      if (!at.length) return null;
      tops(function(r) {
        if (!rows.has(r)) {
          rows.add(r);
          title++;
        }
      });
      return rows.size < body.length ? { rows: rows, names: at.length, title: title } : null;
    }
    function pagesOff(best) {
      var top = best.slice(0, 400), off = /* @__PURE__ */ new Set(), c, p;
      for (c = 0; c < 25 && c < top.length - 1; c++) if (!off.has(top[c]) && (p = pagesIn(top.slice(0, c), top[c], top.slice(c + 1), null, null, true))) p.rows.forEach(function(r) {
        off.add(r);
      });
      if (!off.size) return null;
      var at = [];
      best.forEach(function(r, i) {
        if (!off.has(r)) at.push(i);
      });
      best.off = off;
      return { rows: at.map(function(i) {
        return best[i];
      }), at: at };
    }
    var A_NOTE = /^(?:notes?|n\.?b\.?|sources?|remarks?|footnotes?|disclaimer|remarques?|notas?|fuentes?|observaci(?:\u00f3n|ones)|anmerkung(?:en)?|hinweise?|quellen?)\s*:/i, A_STAR = /^([*\u2020\u2021]+)\s*\S/, A_CLOSED = /^(?:grand\s+)?totals?\s*:?$|^(?:sum|overall)\s*:?$/i;
    function note1(r) {
      return noteIn(r);
    }
    function noteIn(r) {
      var at = -1, i, t;
      for (i = 0; i < r.length; i++) if (text(r[i]) !== null) {
        if (at >= 0) return null;
        at = i;
      }
      if (at < 0 || typeof r[at] !== "string") return null;
      t = clean(r[at]);
      return figLike(t) || month(t, null) !== null || A_TOTAL.test(t) ? null : t;
    }
    function notesUnder(head, body, o) {
      var noteIn2 = o.cov ? function(r) {
        var q = o.cov.get(r);
        return q && Object.keys(q).some(function(c) {
          return text(q[c][0]) !== null;
        }) ? null : note1(r);
      } : note1;
      var from = body.length, n = 0, i, t, L;
      if (head.filter(function(c) {
        return text(c) !== null;
      }).length < 2) return 0;
      while (from > 1 && noteIn2(body[from - 1]) !== null) from--;
      if (from === body.length) return 0;
      if (o.was) {
        var was = o.was.slice(), low = function(w2) {
          return String(w2).split(/\s/)[0].toLowerCase();
        };
        for (i = body.length - 1; i >= from && was.length; i--) {
          var w = noteIn2(body[i]).slice(0, 300);
          t = was.indexOf(w);
          if (t < 0) t = was.findIndex(function(x) {
            return A_NOTE.test(w) || low(x) === low(w);
          });
          if (t < 0) break;
          was.splice(t, 1);
          n++;
        }
        return n;
      }
      var says = function(r, re) {
        return r.some(function(c) {
          return typeof c === "string" && text(c) !== null && re.test(text(c));
        });
      }, over = body.slice(0, from);
      if (over.every(function(r) {
        return says(r, A_TOTAL);
      })) return 0;
      var F = body[from - 1], at = F.findIndex(function(c) {
        return text(c) !== null;
      }), closes = from > 1 && typeof F[at] === "string" && A_CLOSED.test(text(F[at])) && F.some(function(c, k) {
        return k > at && figAt(F, k);
      });
      var begins = head.findIndex(function(c) {
        return text(c) !== null;
      }), first = function(r) {
        return r.findIndex(function(c) {
          return text(c) !== null;
        }) <= begins;
      };
      if (closes && body.slice(from).every(first) && over.filter(function(r) {
        return says(r, A_TOTAL);
      }).length === 1) return body.length - from;
      L = o.lines([head].concat(body));
      var even = from > 1;
      for (i = 1; i <= from && even; i++) even = L[i] <= L[i - 1] + 1;
      L = L.slice(1);
      var alone = over.some(function(r) {
        return noteIn2(r) !== null;
      }), named = says(head, A_NOTE) || over.some(function(r) {
        return says(r, A_NOTE);
      });
      var star = function(t2) {
        var m = A_STAR.exec(t2), q = m && m[1];
        return !!m && [head].concat(over).some(function(r) {
          return r.some(function(c) {
            var x = typeof c === "string" ? clean(c) : "";
            return x.length > q.length && x.slice(-q.length) === q;
          });
        });
      };
      for (i = body.length - 1; i >= from; i--) {
        t = noteIn2(body[i]);
        if (even && L[i] > L[i - 1] + 1 && first(body[i]) || star(t) || A_NOTE.test(t) && !named && !alone && body.slice(from, i).every(function(r) {
          return A_NOTE.test(noteIn2(r));
        })) n++;
        else break;
      }
      return n;
    }
    function colKind(label, vals, raw, first, typed, signs) {
      factRun(vals);
      try {
        return colKind0(label, vals, raw, first, typed, signs);
      } finally {
        factRun(null);
      }
    }
    function colKind0(label, vals, raw, first, typed, signs) {
      var eu = european(vals), U = unitsOf(vals), unit = U.unit, nums = 0, years = 0, mons = 0, pcts = 0, given = 0, dfj = dayFirst(vals);
      vals.forEach(function(v) {
        var x = figure(v, eu, unit);
        if (x === null && typeof v === "string" && /%\s*$/.test(v) && number(v.replace(/%\s*$/, ""), eu) !== null) {
          x = number(v.replace(/%\s*$/, ""), eu);
          pcts++;
        }
        if (x !== null) {
          nums++;
          if (x === Math.floor(x) && x >= 1900 && x <= 2100) years++;
        }
        if (month(v, null, dfj) !== null) {
          mons++;
          if (typeof v === "string" && dayOf(v, dfj) !== null) given++;
        }
      });
      var share = nums / vals.length, textual = vals.some(function(v) {
        return typeof v === "string" && figure(v, eu, unit) === null && !/%\s*$/.test(v) && !SHORT.test(clean(v));
      });
      var codes = 0;
      raw.forEach(function(t) {
        var m = /^([A-Za-z]{1,8})[-_ ]?[0-9]+$/.exec(t);
        if (m && !A_MONEY.test(m[1])) codes++;
      });
      var dated = A_DATE.test(label) && given * 2 > vals.length || mons / vals.length >= 0.9 && (A_DATE.test(label) || textual || vals.every(packedDay) || vals.some(function(v) {
        return padded(v) && v.indexOf(".") > 0;
      }));
      var loose = !dated && given > 0 && daysAmong(vals, dfj);
      if (loose) dated = true;
      var C = share >= 0.5 && !dated ? coinsOf(vals, signs) : { n: 0, codes: [] }, money = C.codes.length > 1, per = pcts * 2 > vals.length;
      return { eu: eu, unit: unit, two: U.two || money, money: money, said: money ? coinSaid(C.codes) : U.said, share: share, df: dfj, dated: dated, loose: loose, per: per, kind: dated && first ? "month" : dated ? "dim" : share >= 0.9 && !money && !vals.some(padded) && !A_NAMING.test(label) && years < nums && codes * 2 < vals.length ? rated(label, { per: per, typed: typed, money: C.n * 2 > vals.length }) ? "avg" : "sum" : "dim" };
    }
    var LATER = { tbc: 1, tbd: 1, tba: 1, na: 1, "n.a.": 1, "(none)": 1, "?": 1, "??": 1, "--": 1, "tbc.": 1, "\u2013": 1, "\u2014": 1, "...": 1, "\u2026": 1 };
    function later(t) {
      return t.length < 7 && has(LATER, t.toLowerCase());
    }
    function daysAmong(vals, df, few) {
      var n = 0, of = 0;
      return vals.every(function(v) {
        var t = typeof v === "string" ? clean(v) : "";
        if (later(t)) return true;
        of++;
        if (month(v, null, df) === null) return !!t && !/[0-9]/.test(t);
        if (dayOf(v, df) !== null && !P_INT.test(t) && !/^[0-9]{1,2}-[0-9]{1,2}-[0-9]{2}$/.test(t)) n++;
        return true;
      }) && (few ? n > 0 : n * 2 > of);
    }
    function mayDate(label, words) {
      var most = words.filter(function(w2) {
        return !later(w2);
      }).length * 0.5, seen = /* @__PURE__ */ new Map(), no = 0, i, w, is;
      for (i = 0; i < words.length; i++) {
        w = words[i];
        is = seen.get(w);
        if (is === void 0) seen.set(w, is = month(w, null, true) !== null || month(w, null, false) !== null);
        if (!is && !later(w) && ++no > most) return false;
      }
      return true;
    }
    var A_SOFT = /margins?|%|percent(?:age)?|\bpct\b/gi;
    var A_PER = /%|percent|\bpct\b/i, A_RATE = /\brate\b|\bratio\b|\baverage\b|\bavg\b|\bmean\b/i;
    function rated(label, of) {
      of = of || {};
      label = String(label);
      if (of.op === "*" && of.two) label = label.replace(/ (times|fois|por) /, " \xD7 ");
      var per = !!of.per || A_PER.test(label);
      if (/^[+-]$/.test(of.op || "") && of.amount && !per) return false;
      if (of.typed && (/\bshares?\b/i.test(label) || !per && !A_RATE.test(label))) return false;
      if (of.money && !of.per && !A_AVG.test(label.replace(A_SOFT, " "))) return false;
      return !!of.per || A_AVG.test(label) && label.indexOf(" \xD7 ") < 0;
    }
    function kindOf(label, words, first, typed) {
      var vals = [], raw = [];
      (words || []).forEach(function(v) {
        var t = text(v);
        if (t !== null) {
          vals.push(v);
          raw.push(t);
        }
      });
      return vals.length ? colKind(text(label) || "", vals, raw, first !== false, typed).kind : "dim";
    }
    function namesAt(best) {
      var top = best.slice(0, 25), full = 0, i;
      function filled(r) {
        var n = 0;
        r.forEach(function(c) {
          if (text(c) !== null) n++;
        });
        return n;
      }
      top.forEach(function(r) {
        full = Math.max(full, filled(r));
      });
      for (i = 0; i < top.length; i++) if (filled(top[i]) === full) return i;
      return 0;
    }
    function figLike(v) {
      if (isNum(v)) return isFinite(v);
      if (typeof v !== "string") return false;
      var s = v.replace(/%\s*$/, "");
      return (number(s, false) !== null || number(s, true) !== null) && unitAt(s) !== "?";
    }
    function wordAt(r, c) {
      return c < r.length && text(r[c]) !== null && !figLike(r[c]);
    }
    function figAt(r, c) {
      return c < r.length && text(r[c]) !== null && figLike(r[c]);
    }
    function wideOf(r) {
      for (var c = r.length; c > 0; c--) if (text(r[c - 1]) !== null) return c;
      return 0;
    }
    function spaced(r) {
      var l = [];
      r.forEach(function(v, c) {
        if (typeof v === "string" && /^[ \t]+[^ \t]/.test(v)) l.push(c);
      });
      return l;
    }
    function joinedRow(r, W, sep) {
      var l = sep && wideOf(r) === W + 1 ? spaced(r) : [], c = l[0];
      if (l.length !== 1 || !c || text(r[c - 1]) === null) return null;
      return r.slice(0, c - 1).concat([r[c - 1] + sep + r[c]], r.slice(c + 1));
    }
    function figCols(rows, W, sep, words) {
      var n = new Array(W).fill(0), out = [];
      rows.slice(0, 200).forEach(function(r) {
        r = joinedRow(r, W, sep) || r;
        if (wideOf(r) <= W) for (var c = 0; c < W; c++) n[c] += figAt(r, c) ? 1 : wordAt(r, c) ? -1 : 0;
      });
      n.forEach(function(v, c) {
        if (words ? v < 0 : v > 0) out.push(c);
      });
      return out;
    }
    function mended(rows, W, sep, under) {
      var figs = figCols(under, W, sep), texts = figCols(under, W, sep, true), n = function(l, at, r) {
        return l.filter(function(c) {
          return at(r, c);
        }).length;
      };
      return !sep || !figs.length ? rows : rows.map(function(r) {
        var j = joinedRow(r, W, sep);
        return j && n(figs, wordAt, j) + n(texts, figAt, j) < n(figs, wordAt, r) + n(texts, figAt, r) + (figAt(r, W) ? 1 : 0) ? j : r;
      });
    }
    function aYear(v) {
      return /^\s*(?:19|20)\d\d(?!\d)/.test(String(v));
    }
    function figured(r, under, W) {
      return figCols(under, W, "").some(function(c) {
        return figAt(r, c) && !(aYear(r[c]) && under.some(function(q) {
          return figAt(q, c) && !aYear(q[c]);
        }));
      });
    }
    function twoHeads(best, sep) {
      var x = headsOver(best, sep), rows;
      if (x.others.length) return x;
      rows = x.rows || mended(best.slice(0, x.at + 201), wideOf(best[x.at]), spaced(best[x.at]).length ? "" : sep, best.slice(x.at + 1, x.at + 201));
      x.others = headsUnder(rows, x.at, rows.some(function(r, i) {
        return i > x.at && r !== best[i];
      }) ? best : null);
      return x;
    }
    function headsUnder(rows, at, moved) {
      var l = [], z = at, filled = function(r) {
        return r.filter(function(v) {
          return text(v) !== null;
        }).length;
      }, full = filled(rows[at]), figs, may = function(c) {
        var r = rows[c];
        if (c + 1 >= rows.length || moved && spaced(r).length || filled(r) < 2 || filled(r) + 1 < full) return false;
        figs = figCols(rows.slice(c + 1), Math.max(wideOf(rows[at]), wideOf(r)), "");
        return figs.length > 0;
      };
      var says = function(i2) {
        return may(i2) && figs.every(function(c) {
          return wordAt(rows[i2], c) && !rows.slice(i2 + 1).some(function(r) {
            return c < r.length && text(r[c]) === text(rows[i2][c]);
          });
        });
      }, i;
      while (z < at + 4 && says(z + 1)) z++;
      if (z > at) l.push(z);
      if (moved) {
        for (i = z + 1; i < 25 && i < rows.length; i++) if (says(i)) z = i;
      }
      if (z > at && l.indexOf(z) < 0) l.push(z);
      if (moved) [at + 1, z + 1].forEach(function(i2) {
        if (l.indexOf(i2) < 0 && rows[i2] === moved[i2] && may(i2) && figs.some(function(c) {
          return figAt(rows[i2], c);
        })) l.push(i2);
      });
      return l.slice(0, 3);
    }
    function headsOver(best, sep) {
      var was = namesAt(best), at = was, rows = best.slice(0, was + 201), one = { at: was, others: [], was: was }, k = -1, i;
      if (!was) return one;
      var filled = function(r) {
        return r.filter(function(v) {
          return text(v) !== null;
        }).length;
      }, slim = function(l, W2) {
        return l.filter(function(r) {
          return wideOf(r) <= W2;
        }).length;
      };
      var all = 0, goes = function(r) {
        return sep ? r.length : all;
      };
      rows.forEach(function(r) {
        all = Math.max(all, wideOf(r));
      });
      var under = rows.slice(was + 1), W = wideOf(rows[was]) - 1, J = joinedRow(rows[was], W, sep), out = false;
      if (J && !spaced(rows[0]).length && (!under.length || slim(under, W))) {
        var m = mended(rows, W, sep, under.length ? under : [J]);
        if (m[was] !== rows[was] && slim(m.slice(0, 25), W) === Math.min(25, m.length) && (!under.length || slim(m.slice(was + 1), W) * 2 > under.length)) {
          rows = m;
          one.rows = m;
          at = namesAt(rows);
          out = at === was;
          under = rows.slice(at + 1);
        }
      }
      var H = rows[at], full = filled(H), wide = wideOf(H), some = H.some(figLike), end = { at: out ? was : at, others: [], was: was, rows: one.rows }, K, figs, texts, h, between, long = !!joinedRow(H, wide - 1, sep);
      var bare = function(r) {
        return !r.some(function(v) {
          return /:\s*$/.test(String(v == null ? "" : v));
        });
      };
      var may = function(r) {
        var n = filled(r);
        return !joinedRow(r, wideOf(r) - 1, sep) && (n > 1 && n * 2 >= full && bare(r)) || n === 1 && full === 2 && goes(r) > 1 && some;
      };
      var leads = function(r) {
        var n = filled(r);
        return n > 0 && wideOf(r) === n && !r.some(figLike) && bare(r) && !joinedRow(r, wideOf(r) - 1, sep);
      };
      var years = some && !figured(H, under, wide), few = false;
      var fits = function(r) {
        return !figs.some(function(c) {
          return wordAt(r, c);
        });
      }, set = function(i2) {
        K = rows[i2];
        W = wideOf(K);
        var q = [under.length ? under : rows.slice(i2 + 1, at + 1), long && W < wide ? W : Math.max(W, wide), long ? sep : ""];
        figs = figCols(q[0], q[1], q[2]);
        texts = figCols(q[0], q[1], q[2], true);
      };
      var holds = function(i2) {
        set(i2);
        h = long && joinedRow(H, W, sep) || H;
        between = rows.slice(i2 + 1, at).map(function(r) {
          return long && joinedRow(r, W, sep) || r;
        });
        return between.every(fits) && !between.some(function(r) {
          return texts.some(function(c) {
            return figAt(r, c);
          });
        }) && wideOf(h) <= (few ? goes(K) : W + 1) && (fits(h) || some && wide === W + 1 && slim(under, W) * 2 > under.length);
      };
      var same = function(a, b) {
        return clean(String(a)).toLowerCase() === clean(String(b)).toLowerCase();
      }, words;
      var again = function() {
        words = h.map(function(v, c) {
          return c;
        }).filter(function(c) {
          return wordAt(h, c);
        });
        return words.length > 1 && words.some(function(c) {
          return under.some(function(r) {
            return wordAt(r, c) && !same(r[c], h[c]);
          }) && under.some(function(r) {
            return wordAt(r, c) && same(r[c], h[c]) && words.some(function(x) {
              return !wordAt(r, x) || !same(r[x], h[x]);
            });
          });
        });
      };
      var apart = function() {
        var c = W, l, past = 0, out1 = function(r) {
          return wideOf(r) > W;
        };
        if (W < 3 || wide < W + 2 || !figs.some(function(x) {
          return x < W;
        })) return false;
        while (c < wide && text(H[c]) === null) c++;
        if (c === W && !wordAt(H, c)) return false;
        l = under.map(out1);
        past = l.indexOf(false);
        return past >= 0 && l.indexOf(true, past) < 0;
      };
      var none = !under.length, all1 = [];
      for (i = 0; i < at; i++) if (may(rows[i]) && holds(i) && !(none && (goes(K) < goes(H) || texts.some(function(c) {
        return figAt(K, c);
      })))) all1.push([filled(K) * 4 + (goes(K) >= wideOf(h) ? 2 : 0) + (figs.some(function(c) {
        return wordAt(K, c);
      }) ? 1 : 0), i]);
      all1.sort(function(a, b) {
        return b[0] - a[0] || a[1] - b[1];
      });
      if (all1.length) k = all1[0][1];
      if (k >= 0) holds(k);
      if ((k < 0 || some && figs.some(function(c) {
        return !wordAt(K, c);
      })) && !long && !out && !none) {
        few = true;
        var all2 = [], row1 = function(i2) {
          return texts.length > 1 && texts.every(function(c) {
            return wordAt(rows[i2], c);
          }) ? 1 : 0;
        };
        for (i = (k < 0 ? at : k) - 1; i >= 0; i--) if (leads(rows[i]) && holds(i) && (some && !years || again())) all2.push([row1(i), -filled(rows[i]), all2.length, i]);
        all2.sort(function(a, b) {
          return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
        });
        if (all2.length) {
          var k2 = all2[0][3], sure;
          holds(k2);
          sure = between.every(function(r) {
            return text(r[0]) !== null || texts.some(function(c) {
              return wordAt(r, c);
            }) && figs.some(function(c) {
              return figAt(r, c);
            });
          }) && (again() || apart());
          return { at: sure ? k2 : at, others: [at].concat(all2.map(function(x) {
            return x[3];
          }), all1.map(function(x) {
            return x[1];
          })).filter(function(n, x, l) {
            return n !== (sure ? k2 : at) && l.indexOf(n) === x;
          }).slice(0, 3), was: was, rows: one.rows, few: 1 };
        }
        few = false;
      }
      if (k < 0) return end;
      holds(k);
      var proved = again(), whole = words.length > 1 && under.some(function(r) {
        return words.every(function(c) {
          return wordAt(r, c);
        }) && figs.every(function(c) {
          return figAt(r, c);
        });
      }), named = figs.length > 0 && figs.every(function(c) {
        return wordAt(K, c);
      });
      if (!out && none) return some || between.length ? { at: k, others: all1.map(function(x) {
        return x[1];
      }).filter(function(n) {
        return n < k || n === k + 1;
      }).slice(0, 2), was: was, rows: one.rows } : end;
      if (!out && fits(h) && wideOf(h) <= W) out = // rows of the same table stand over it, under a row that names each of its figures: figures where the figures stand, or every word in its place and only the figures left empty, where a whole row of the table stands under it (`whole`);
      some && named && slim(under, W) > 0 && between.some(function(r) {
        return figs.some(function(c) {
          return figAt(r, c);
        }) || whole && words.every(function(c) {
          return wordAt(r, c);
        });
      }) || (named || !figs.length && !between.length) && proved;
      var less = filled(K), far = wideOf(h), next = between[0];
      if (!out) {
        for (i = k + 1; W < far && i < at - 1 && wideOf(rows[i]) < far; ) i++;
        return { at: at, others: [k].concat([k + 1, i].filter(function(n, x, l) {
          return n > k && n < at && l.indexOf(n) === x && filled(rows[n]) >= less && goes(rows[n]) >= far && holds(n);
        })), was: was, rows: one.rows };
      }
      return { at: k, others: next ? [k + 1] : [], was: was, rows: one.rows };
    }
    function addsOf(body, rows, l) {
      if (Array.isArray(l) && l.length) body.adds = new Set(l.map(function(i) {
        return rows[i];
      }));
    }
    function linesOf(name, rows, count, head, of1) {
      var tb1 = of1 && of1.source && of1.source.table;
      if (tb1 && tb1.c && tb1.r && tb1.r[1] < rows.length) {
        var C1 = cutTo(rows, { r0: tb1.r[0], r1: tb1.r[1], c0: tb1.c[0], c1: tb1.c[1] }), keep = [], R1 = [], s1 = of1.sheet || {}, L1;
        C1.forEach(function(r, i) {
          if (r.length && !blank(r)) {
            keep.push(i);
            R1.push(r);
          }
        });
        L1 = linesOf(name, R1, count, keep.indexOf(head) >= 0 ? keep.indexOf(head) : void 0, { typed: R1, source: { under: of1.source.under, again: of1.source.again, rows: of1.source.rows, adds: of1.typed === rows ? (of1.source.adds || []).map(function(i) {
          return keep.indexOf(i);
        }).filter(function(i) {
          return i >= 0;
        }) : null }, sheet: { mg: s1.mg, at: keep.map(function(i) {
          return s1.at ? s1.at[i] : i;
        }) } });
        return { at: L1.at.map(function(i) {
          return keep[i];
        }), across: L1.across, tot: null };
      }
      var hi = headIn(rows, head), body = rows.slice(hi + 1), un = !count && of1 && of1.source && of1.source.under, k1 = of1 && of1.sheet || {}, cov = k1.mg && k1.mg.length ? coversIn(rows, hi, coversOf(Object.assign(rows.slice(), { no: k1.at || null, mg: k1.mg }))) : null, pages = body.length ? pagesIn(rows.slice(0, hi), rows[hi], body, of1 && of1.source && of1.source.again, of1 && of1.typed === rows && of1.source && of1.source.again && of1.source.tables ? namesBy((of1.source.tables.list || []).map(function(x) {
        return x.box && x.keys && { file: x.keys.map(function(w) {
          return ask.pgFile(x, w);
        }), h: x.box[4] };
      }), of1.source.again, function(x) {
        return rows[k1.at ? k1.at.indexOf(x.h) : x.h];
      }) : null) : null, own = pages ? body.filter(function(r) {
        return !pages.rows.has(r);
      }) : body, cut = un && body.length ? notedOf(body, pages, notesUnder(rows[hi], own, { was: un, cov: cov })) : 0;
      if (cut) {
        own = own.slice(own.length - cut);
        body = body.filter(function(r) {
          return own.indexOf(r) < 0;
        });
      }
      if (cov) body.cov = cov;
      if (of1 && of1.typed === rows) addsOf(body, rows, of1.source && of1.source.adds);
      if (pages) body.pages = pages;
      var ro = rowsOut(rows.slice(0, hi), body, !!count), was0 = pages && !count && of1 && of1.typed === rows && of1.source && of1.source.rows, of = /* @__PURE__ */ new Map();
      if (was0 > ro.body.length) {
        delete body.pages;
        was0 = rowsOut(rows.slice(0, hi), body, false);
        if (was0.body.length === of1.source.rows) ro = was0;
      }
      rows.forEach(function(r, i) {
        of.set(r, i);
      });
      return { at: ro.body.map(function(r) {
        return of.get(r);
      }), tot: ro.body.length < body.length ? (function(S) {
        return body.filter(function(r) {
          return !S.has(r);
        }).map(function(r) {
          return of.get(r);
        });
      })(new Set(ro.body)) : [], across: !!across(name, rows.slice(0, hi), rows[hi], ro.body) };
    }
    function lineAs(r) {
      var l = [], w = [], m = {};
      r.forEach(function(c) {
        var t = text(c), q = t === null ? null : monthHead(c);
        if (t === null) return;
        t = pgLow(t).slice(0, 80);
        l.push(t);
        if (q) m[q.own || q.mon] = 1;
        else w.push(t);
      });
      var on = Object.keys(m).length > 2;
      return { names: (on ? w : l).slice(0, 400), months: on ? 1 : 0 };
    }
    function sameLine(r, line) {
      var a = lineAs(r), b = line && Array.isArray(line.names) ? line.names : [];
      return a.names.length + a.months > 0 && a.months === (line.months ? 1 : 0) && a.names.slice().sort().join("\n") === b.slice().sort().join("\n");
    }
    function lineKept(r, by) {
      var l = lineAs(r);
      if (by) l.by = 1;
      return l;
    }
    function labelsOf(r, W, left) {
      var used = {}, out = [], j, n, t, b;
      for (j = 0; j < W; j++) {
        out.push(null);
        if (left && left.indexOf(j) >= 0) continue;
        b = t = (text(r[j]) || "Column " + (j + 1)).replace(/\s+/g, " ").slice(0, 60);
        n = 1;
        while (used[t.toLowerCase()]) t = b + " " + ++n;
        used[t.toLowerCase()] = 1;
        out[j] = t;
      }
      return out;
    }
    function turnedOf(rows, hi, W, heads) {
      var now = labelsOf(rows[hi], W), low = now.map(pgLow), H = heads.map(pgLow), word, i, l, of;
      if (!H.length || H.every(function(t) {
        return low.indexOf(t) >= 0;
      })) return null;
      of = function(r) {
        l = labelsOf(r, W).map(pgLow);
        return H.every(function(t) {
          return l.indexOf(t) >= 0;
        });
      };
      word = heads.filter(function(t) {
        return !figLike(t);
      }).map(pgLow)[0];
      for (i = 0; i < rows.length; i++) if (i !== hi && (word === void 0 || rows[i].some(function(c) {
        return typeof c === "string" && c.length < 200 && pgLow(c) === word;
      })) && of(rows[i])) return H.map(function(t, i2) {
        return [t, now[l.indexOf(t)], heads[i2]];
      });
      var fig = heads.map(function(t) {
        return figLike(t) || figLike(t.replace(/ \d+$/, ""));
      });
      if (H.length !== W || fig.indexOf(true) < 0) return null;
      l = figCols(rows.slice(hi + 1), W, "");
      return fig.every(function(f, c) {
        return f === l.indexOf(c) >= 0 && !(f && figAt(rows[hi], c));
      }) ? H.map(function(t, c) {
        return [t, now[c], heads[c]];
      }) : null;
    }
    function asRow(rows, hi) {
      var code = function(v) {
        var t = typeof v === "string" ? clean(v) : "";
        if (!t || t.length > 40 || figLike(t)) return "";
        return /^[^\W\d_]$/.test(t) ? "a" : /\d/.test(t) && /[A-Za-z]/.test(t) && !/\s/.test(t) ? t.replace(/[0-9]+/g, "9").replace(/[a-z]/g, "a").replace(/[A-Z]/g, "A") : "";
      };
      var under = rows.slice(hi + 1, hi + 201).filter(function(r) {
        return !(rows.off && rows.off.has(r)) && !r.some(totalWord) && r.filter(function(x) {
          return text(x) !== null;
        }).length > 1;
      }), day = function(v) {
        return typeof v === "string" && !figLike(v) && dayOf(v, true) !== null;
      };
      return rows[hi].some(function(v, c) {
        var is = day(v) ? day : code(v) ? function(x) {
          return code(x) === code(v);
        } : null, l = is ? under.map(function(r) {
          return c < r.length ? r[c] : null;
        }).filter(function(x) {
          return text(x) !== null;
        }) : [];
        return l.length > 1 && l.every(is);
      });
    }
    function tablesIn(t) {
      var n = t.length, PL = t.no || null, gi = 0, W = 0;
      if (!PL && t.gap && t.gap.length) PL = t.map(function(r, i) {
        while (gi < t.gap.length && t.gap[gi] <= i) gi++;
        return i + gi;
      });
      var place = function(i) {
        return PL ? PL[i] : i;
      }, some = function(v) {
        return v != null && v !== "" && (typeof v !== "string" || /\S/.test(v));
      }, name1 = function(v) {
        return text(v) !== null && (!figLike(v) || aYear(v));
      }, low = function(v) {
        return pgLow(text(v));
      };
      var count = function(r, b) {
        var k = 0;
        for (var c = b.c0; r && c <= b.c1 && c < r.length; c++) if (some(r[c])) k++;
        return k;
      }, total = function(r, b) {
        for (var c = b.c0; r && c <= b.c1 && c < r.length; c++) if (typeof r[c] === "string" && A_TOTAL.test(text(r[c]) || "")) return true;
        return false;
      };
      var once = function(fn) {
        var had = /* @__PURE__ */ new Map();
        return function(b) {
          var a = b.r0 * 67108864 + b.r1, c = b.c0 * 16384 + b.c1, m = had.get(a), x;
          if (!m) had.set(a, m = /* @__PURE__ */ new Map());
          x = m.get(c);
          if (x === void 0) m.set(c, x = fn(b));
          return x;
        };
      };
      var runs = once(function(b) {
        var left = [], on = [], out = [], i, k, r;
        for (k = b.c0; k <= b.c1; k++) left.push(k);
        for (i = b.r0; i <= b.r1 && left.length; i++) {
          r = t[i];
          if (r) {
            for (k = left.length - 1; k >= 0; k--) if (left[k] < r.length && some(r[left[k]])) on.push(left.splice(k, 1)[0]);
          }
        }
        on.sort(function(x, y) {
          return x - y;
        }).forEach(function(c) {
          var g = out[out.length - 1];
          if (g && g.c1 === c - 1) g.c1 = c;
          else out.push({ r0: b.r0, r1: b.r1, c0: c, c1: c });
        });
        return out;
      });
      var lines = function(b) {
        var l = [];
        for (var i = b.r0; i <= b.r1; i++) {
          var r = t[i];
          if (r) {
            for (var c = b.c0; c <= b.c1 && c < r.length; c++) if (some(r[c])) {
              l.push(i);
              break;
            }
          }
        }
        return l;
      };
      var hull = function(b) {
        var g = runs(b), l;
        if (!g.length) return b;
        b = { r0: b.r0, r1: b.r1, c0: g[0].c0, c1: g[g.length - 1].c1 };
        l = lines(b);
        b.r0 = l[0];
        b.r1 = l[l.length - 1];
        return b;
      };
      var named = function(r, b) {
        var had = {}, c, w;
        for (c = b.c0; c <= b.c1; c++) {
          if (!r || c >= r.length || !some(r[c])) continue;
          if (!name1(r[c]) || had["~" + (w = low(r[c]))]) return false;
          had["~" + w] = 1;
        }
        return true;
      };
      var table = once(function(b) {
        var w = b.c1 - b.c0 + 1, l, i, h = -1, strict = false, k, q, u, figs = [], words = [];
        if (w < 2) return null;
        l = lines(b);
        if (l.length < 2) return null;
        for (i = 0; i < l.length - 1 && i < 25; i++) if (count(t[l[i]], b) === w) {
          strict = named(t[l[i]], b);
          if (strict) h = i;
          break;
        }
        if (h < 0) for (i = 0; i < l.length - 1 && i < 25; i++) {
          k = count(t[l[i]], b);
          if (k > 1 && k * 2 >= w) {
            if (named(t[l[i]], b)) h = i;
            break;
          }
        }
        if (h < 0 || l.length - h < 3) return null;
        u = l.slice(h + 1);
        for (k = b.c0; k <= b.c1; k++) {
          q = 0;
          u.slice(0, 200).forEach(function(r) {
            q += figAt(t[r], k) ? 1 : wordAt(t[r], k) ? -1 : 0;
          });
          if (q > 0) figs.push(k);
          else if (q < 0) words.push(k);
        }
        if (figs.some(function(k2) {
          return aYear(t[l[h]][k2]) && u.some(function(i2) {
            return aYear((t[i2] || [])[k2]);
          });
        })) return null;
        return figs.length ? { b: b, l: l, i: h, h: l[h], strict: strict, figs: figs, words: words, names: t[l[h]].slice(b.c0, b.c1 + 1).filter(some).map(low) } : null;
      });
      var row = function(T, i) {
        return count(t[i], T.b) * 2 >= Math.max(3, T.b.c1 - T.b.c0 + 1) && !total(t[i], T.b);
      };
      var amount = function(v) {
        if (isNum(v)) return isFinite(v) ? v : null;
        if (typeof v !== "string") return null;
        var x = number(v.replace(/%\s*$/, ""), false);
        return x !== null ? x : number(v.replace(/%\s*$/, ""), true);
      };
      var again = function(Y, ks, Ts) {
        return ks.some(function(k) {
          var w = low(t[Y.h][k]);
          return Ts.some(function(T) {
            return T.l.some(function(i) {
              return i > T.h && k < t[i].length && some(t[i][k]) && low(t[i][k]) === w;
            });
          });
        });
      };
      var tables = function(b) {
        return runs(b).map(table).filter(Boolean);
      };
      var full = function(T, i) {
        var r = t[i];
        return !!r && !total(r, T.b) && T.words.some(function(k) {
          return wordAt(r, k);
        }) && T.figs.some(function(k) {
          return figAt(r, k) && !aYear(r[k]);
        }) && !T.figs.some(function(k) {
          return wordAt(r, k);
        });
      };
      var adds = function(T, z) {
        return T.figs.some(function(k) {
          var a = 0, n2 = 0, v = t[z] && k < t[z].length ? amount(t[z][k]) : null;
          if (!v) return false;
          T.l.forEach(function(i) {
            var q = i > T.h && i < z && !total(t[i], T.b) && k < t[i].length ? amount(t[i][k]) : null;
            if (q !== null) {
              a += q;
              n2++;
            }
          });
          return n2 > 1 && Math.abs(a - v) <= 6e-3 * n2;
        });
      };
      var ends = function(S, G) {
        var z = S.l[S.l.length - 1];
        return S.strict && G.strict && S.b.c0 > G.b.c1 && total(t[z], S.b) && adds(S, z) && full(G, z) && !adds(G, z) && G.l.some(function(i) {
          return i > z;
        });
      };
      var lower = function(U, V) {
        var own = function(i) {
          return full(U, i) || total(t[i], U.b) && U.figs.some(function(k) {
            return figAt(t[i], k) && !aYear(t[i][k]);
          });
        };
        return U.words.length > 0 && V.words.length > 0 && V.l.slice(0, V.i + 1).every(function(i) {
          return i > U.h && own(i);
        }) && U.l.some(function(i) {
          return i > U.h && (U.b.c0 < V.b.c0 ? i <= V.h : i < V.h) && full(U, i);
        }) && !again(V, V.figs.concat(V.words), [V]);
      };
      var beside = function(x, y, weak) {
        var px = under(x, weak), py = under(y, weak), X = table(hull(px[0])), Y = table(hull(py[0])), one = function(P, G) {
          return P.length > 1 && G.strict && P.slice(1).some(function(p, i) {
            return G.h <= P[i].r1 && G.l.some(function(r) {
              return r > P[i].r1 && r <= p.r1 && row(G, r);
            });
          });
        };
        if (!X || !Y) return false;
        if (weak) return X.strict && Y.strict && X.words.length > 0 && Y.words.length > 0;
        if (X.strict && Y.strict && X.h !== Y.h && (X.h < Y.h ? lower(X, Y) : lower(Y, X))) return true;
        return one(py, X) || one(px, Y) || ends(Y, X);
      };
      var below = function(up, over0, B, weak) {
        var on0 = over0.on = over0.on || {}, seen = 0, bare = function(k) {
          for (var i = over0.r0; !on0[k] && i <= over0.r1; i++) if (t[i] && k < t[i].length && some(t[i][k])) on0[k] = 1;
          return !on0[k];
        };
        if (weak) return tables(B).some(function(Y) {
          return Y.strict && apart(Y, up, bare, true);
        });
        return runs(B).every(function(g) {
          var Y = table(g), k, on = 0;
          if (Y && Y.strict && apart(Y, up, bare, false)) {
            seen++;
            return true;
          }
          for (k = g.c0; k <= g.c1; k++) if (!bare(k)) on++;
          return !on && seen > 0 || g.c0 === g.c1 && lines(g).length === 1;
        }) && seen > 0;
      };
      var apart = function(Y, up, bare, weak) {
        var over = up.filter(function(X2) {
          return X2.b.c0 <= Y.b.c1 && Y.b.c0 <= X2.b.c1;
        }), X = over[0], say, k, kind = function(T, k2, fn) {
          return T.l.slice(T.i + 1, T.i + 201).every(function(i) {
            return !some(t[i][k2]) || total(t[i], T.b) || fn(t[i], k2);
          });
        };
        if (!X) {
          for (k = Y.b.c0; k <= Y.b.c1; k++) if (!bare(k)) return false;
          return up.length > 0;
        }
        if (weak) return true;
        say = Y.names.filter(function(w) {
          return X.names.indexOf(w) >= 0;
        }).length;
        if (!Y.words.length || !X.words.length || say === X.names.length && say === Y.names.length) return false;
        if (!Y.figs.some(bare) && !Y.figs.every(function(k2) {
          return X.words.indexOf(k2) >= 0;
        })) return false;
        for (k = Y.b.c0; k <= Y.b.c1; k++) if ((X.words.indexOf(k) >= 0 && Y.figs.indexOf(k) >= 0 && kind(X, k, wordAt) && kind(Y, k, figAt) || X.figs.indexOf(k) >= 0 && Y.words.indexOf(k) >= 0 && kind(X, k, figAt) && kind(Y, k, wordAt)) && !again(Y, [k], [X, Y])) return true;
        return false;
      };
      function under(b, weak) {
        var l = lines(b), out = [], cur = null, up = null, tries = 0, i, from = 0, put = function(a, z) {
          var p = { r0: l[a], r1: l[z], c0: b.c0, c1: b.c1 };
          if (!cur) {
            cur = p;
            return;
          }
          if ((!up || !up.length) && tries < 40) {
            up = tables(cur);
            if (!up.length) tries++;
          }
          if (up && up.length && z > a && below(up, cur, p, weak)) {
            out.push(cur);
            cur = p;
            up = null;
            tries = 0;
          } else {
            cur.r1 = p.r1;
            if (p.r1 - cur.r0 < 2e3) up = null;
          }
        };
        for (i = 1; i <= l.length; i++) if (i === l.length || place(l[i]) - place(l[i - 1]) > 1) {
          put(from, i - 1);
          from = i;
        }
        if (cur) out.push(cur);
        return out;
      }
      function aside(b, weak) {
        var out = [], of = [];
        runs(b).forEach(function(g) {
          var p = out[out.length - 1];
          if (p && !of.some(function(x) {
            return x.c1 > x.c0 && g.c1 > g.c0 && beside(x, g, weak);
          })) {
            p.c1 = g.c1;
            of.push(g);
          } else {
            out.push(Object.assign({}, g));
            of = [g];
          }
        });
        return out;
      }
      function parted(b, weak, deep) {
        var l;
        b = hull(b);
        if (deep > 5) return [b];
        l = under(b, weak);
        if (l.length < 2) l = aside(b, weak);
        return l.length < 2 ? [b] : [].concat.apply([], l.map(function(p) {
          return parted(p, weak, deep + 1);
        }));
      }
      t.forEach(function(r) {
        if (r && r.length > W) W = r.length;
      });
      if (n < 3 || W < 2) return null;
      var all = { r0: 0, r1: n - 1, c0: 0, c1: W - 1 }, sure = true, list = parted(all, false, 0);
      if (list.length < 2) {
        sure = false;
        list = parted(all, true, 0);
      }
      if (list.length < 2 || !sure && list.length > 6) return null;
      if (sure) {
        var most1 = list.reduce(function(m, b) {
          var k = lines(b).reduce(function(q, i) {
            return q + count(t[i], b);
          }, 0);
          return k > m[0] ? [k, b] : m;
        }, [0, null])[1], T1 = table(most1);
        if (!T1 || !T1.words.length) sure = false;
      }
      if (sure) {
        var at1 = [], first1 = t.filter(function(r, i) {
          var is = !!r && !blank(r);
          if (is) at1.push(i);
          return is;
        }), z1 = at1[namesAt(first1)], facts = function(b) {
          var T = table(b);
          return b.r1 < z1 && (lines(b).length <= 5 || !T || T.l.some(function(i) {
            return i > T.h && T.figs.some(function(k) {
              return wordAt(t[i], k);
            });
          }));
        }, months = (t[z1] || []).some(monthHead);
        if (facts(most1) || list.some(function(b) {
          return b !== most1 && b.r1 < most1.r0 && (b.c0 < most1.c0 || b.c1 > most1.c1 || months) && facts(b);
        })) sure = false;
      }
      if (sure) {
        var big = list.reduce(function(m, b) {
          var k = lines(b).reduce(function(q, i) {
            return q + count(t[i], b);
          }, 0);
          return k > m[0] ? [k, b] : m;
        }, [0, null])[1];
        list = [].concat.apply([], list.map(function(b) {
          var l = b === big ? [b] : parted(b, true, 0);
          return l.length > 6 ? [b] : l;
        }));
      }
      return { sure: sure, list: list.map(function(b) {
        var T = table(b), k = 0;
        for (var i = b.r0; i <= b.r1; i++) if (t[i]) {
          for (var c = b.c0; c <= b.c1 && c < t[i].length; c++) if (text(t[i][c]) !== null) k++;
        }
        return Object.assign(b, { h: T ? T.h : b.r0, names: T ? T.names : [], n: k });
      }) };
    }
    function asSheet(t) {
      var g = 0;
      if (t.fx) return;
      t.fx = [];
      if (t.gap && t.gap.length) t.no = t.map(function(r, i) {
        while (g < t.gap.length && t.gap[g] <= i) g++;
        return i + g;
      });
    }
    function lineOf0(t, i) {
      var g = 0;
      if (t.no) return t.no[i];
      while (t.gap && g < t.gap.length && t.gap[g] <= i) g++;
      return i + g;
    }
    function cutTo(t, b) {
      var of = /* @__PURE__ */ new Map(), out = t.map(function(r, i2) {
        var q2 = [], c2;
        if (!r || i2 < b.r0 || i2 > b.r1) return q2;
        for (c2 = 0; c2 <= b.c1 && c2 < r.length; c2++) q2.push(c2 < b.c0 ? null : r[c2]);
        of.set(q2, r);
        return q2;
      });
      ["no", "gap", "sep", "mg", "fx"].forEach(function(k) {
        if (t[k]) out[k] = t[k];
      });
      mergesOf(t);
      if (t.mgs) out.mgs = t.mgs;
      out.of = of;
      out.nf = t.nf;
      out.tm = t.tm;
      if (t.wk && t.nf) {
        out.nf = {};
        out.tm = {};
        for (var c = b.c0; c <= b.c1; c++) {
          var l = t.wk[c] || [], q = 0, e = null, i, v, kind;
          for (i = b.r0; i <= b.r1; i++) {
            while (q < l.length && l[q] <= i) q += 2;
            v = out[i][c];
            if (!q || !isNum(v)) continue;
            kind = l[q - 1];
            if (kind === "dur") {
              out.tm[c] = (out.tm[c] || 0) + 1;
              kind = "";
            }
            if (!e && !kind) continue;
            if (!e) {
              e = out.nf[c] = { k: kind, x: /* @__PURE__ */ new Map() };
              if (kind.charAt(0) === "p") {
                for (var z = b.r0; z < i; z++) if (isNum(out[z][c])) e.x.set(out[z], "");
              }
            } else if (e.k !== kind && (kind || e.k.charAt(0) === "p")) e.x.set(out[i], kind);
          }
        }
      }
      return out;
    }
    function tablesBy(t, K) {
      var W = 0, z, names2 = [], first = /* @__PURE__ */ new Map(), mem = /* @__PURE__ */ new Map(), occ = [], low = function(v) {
        var w;
        if (typeof v !== "string") return v == null ? "" : pgLow(text(v));
        w = mem.get(v);
        if (w === void 0) mem.set(v, w = pgLow(text(v)));
        return w;
      };
      if (K.own === null || K.l.length < 2) return null;
      K.l.forEach(function(k) {
        [k.file, k.names].forEach(function(l) {
          if (l.length && l.every(function(w) {
            return w && w.charAt(0) !== "#";
          }) && !names2.some(function(n) {
            return String(n) === String(l);
          })) names2.push(l);
        });
      });
      names2.sort(function(a, b) {
        return b.length - a.length;
      }).forEach(function(l) {
        first.set(l[0], (first.get(l[0]) || []).concat([l]));
      });
      t.forEach(function(r, i) {
        if (!r) return;
        if (r.length > W) W = r.length;
        for (var c = 0; c < r.length; c++) {
          var f = first.get(low(r[c]));
          if (f) f.some(function(l) {
            for (var k = 1; k < l.length && low(r[c + k]) === l[k]; k++) ;
            if (k < l.length) return false;
            occ.push({ r0: i, r1: t.length - 1, c0: c, c1: c + k - 1, h: i, names: l, spot: [t.no ? t.no[i] : i, c, c + k - 1] });
            c += k - 1;
            return true;
          });
        }
        mem.size > 5e3 && mem.clear();
      });
      var of = tablesMet(K.l, occ, K.own), own = occ[of.indexOf(K.own)], L = occ.filter(function(b, i) {
        return b !== own && of[i] !== null;
      });
      if (!own || !L.length) return null;
      z = W - 1;
      L.forEach(function(b) {
        if (b.c0 > own.c1) z = Math.min(z, b.c0 - 1);
        else if (b.c1 < own.c0) return;
        else if (b.h > own.h) own.r1 = Math.min(own.r1, b.h - 1);
        else b.r1 = Math.min(b.r1, own.h - 1);
      });
      var holds = function(c) {
        return t.some(function(r, i) {
          return i >= own.r0 && i <= own.r1 && r && c < r.length && text(r[c]) !== null;
        });
      };
      while (z > own.c1 && !holds(z)) z--;
      own.c1 = z;
      return { sure: true, list: [own].concat(L).sort(function(x, y) {
        return x.h - y.h || x.c0 - y.c0;
      }).map(function(b) {
        b.n = b === own ? 1 : 0;
        delete b.spot;
        return b;
      }) };
    }
    function howKeys(t, x) {
      var l = [], had = {}, c, w;
      for (c = x.c0; c <= x.c1; c++) {
        w = pgLow(text((t[x.h] || [])[c]));
        had["~" + w] = (had["~" + w] || 0) + 1;
        l.push(w);
      }
      return l.map(function(w2, i) {
        return w2 && had["~" + w2] === 1 ? w2 : "#" + i;
      });
    }
    function howOf(t, x) {
      var keys = howKeys(t, x), out = {}, N = {}, dq = /* @__PURE__ */ new Map(), both = {}, odd = [], each = function(fn) {
        for (var c = x.c0; c <= x.c1; c++) {
          var l = (t.wk || {})[c] || [], q = 0, i, v, k;
          for (i = x.r0; i <= x.r1; i++) {
            while (q < l.length && l[q] <= i) q += 2;
            v = (t[i] || [])[c];
            if (v == null || v === "" || i < x.h) continue;
            k = dq.get(i * 16384 + c);
            fn(i, c, i === x.h ? "^" : keys[c - x.c0], v, k ? k[0] : isNum(v) ? q ? l[q - 1] : "" : typeof v === "string" && (PLAIN.test(v) || PCT1.test(v) || isoOf(v)) ? "words" : null, k);
          }
        }
      };
      (t.dy || []).forEach(function(d) {
        var v = (t[d[0]] || [])[d[1]];
        dq.set(d[0] * 16384 + d[1], [isNum(v) ? "year" : String(v).length === 7 ? "month" : String(v).length === 10 ? "day" : "day time", d[2]]);
      });
      each(function(i, c, id, v, k) {
        if (k === null) return;
        var n = N[id] || (N[id] = {});
        if (k === "words") {
          both[id] = 1;
          if (PLAIN.test(v)) k = "text";
          else return;
        }
        n[k] = (n[k] || 0) + 1;
      });
      Object.keys(N).forEach(function(id) {
        var k = Object.keys(N[id]).sort(function(a, b) {
          return N[id][b] - N[id][a];
        });
        if (k.length > 1) both[id] = 1;
        if (k.length > 1 || k[0] !== "") out[id] = k;
      });
      if (t.wk) each(function(i, c, id, v, k, d) {
        if (!both[id] || k === null) return;
        var w = d ? d[1] : k.charAt(0) === "p" ? String(+(v * 100).toPrecision(15)) + "%" : String(v), g = asKept(out[id] || [""], w), is = k !== "words" && !DAY1.test(k) && k.charAt(0) !== "p" ? "figure" : k;
        if (g !== is) odd.push([t.no ? t.no[i] : i, id === "^" ? "^" + (c - x.c0) : id, wordOf(w), is, firstOf(t[i], x)]);
      });
      if (odd.length > 5e3) {
        odd.forEach(function(q) {
          out[q[1].replace(/^\^\d+$/, "^")] = ["?"];
        });
        odd = [];
      }
      return { how: out, odd: odd };
    }
    var DAY1 = /^(day|day time|month|year)$/, PCT1 = /^-?[0-9.]+(?:[eE][-+]?[0-9]+)?%$/;
    function asKept(l, w) {
      var z = null, p = null, d, i;
      if (l[0] === "?") return PLAIN.test(w) ? "figure" : "words";
      if (PLAIN.test(w)) return l[0] === "text" ? "words" : l.indexOf("year") >= 0 && /^[0-9]{4}$/.test(w) && l.indexOf("") < 0 ? "year" : "figure";
      if (PCT1.test(w)) {
        d = decs(w, false);
        for (i = 0; i < l.length; i++) if (l[i].charAt(0) === "p") {
          p = p || l[i];
          if (+l[i].split(" ")[1] >= d) return l[i];
        }
        return p || "words";
      }
      if (isoOf(w) || /^[0-9]{4}-[0-9]{2}$/.test(w)) {
        for (i = 0; i < l.length && !z; i++) if (DAY1.test(l[i])) z = l[i];
      }
      return z || "words";
    }
    function wordOf(w) {
      var d = isoOf(w);
      return d ? d.slice(0, 10) : /^[0-9]{4}-[0-9]{2}$/.test(w) ? w + "-01" : w;
    }
    function firstOf(r, x) {
      for (var c = x.c0; r && c <= x.c1; c++) if (typeof r[c] === "string" && r[c] !== "" && !isoOf(r[c]) && !PCT1.test(r[c]) && !PLAIN.test(r[c])) return r[c];
      return "";
    }
    function oddKept(odd, t, x, keys, was) {
      var out = [], had = /* @__PURE__ */ new Set();
      (odd || []).forEach(function(q) {
        var c = q[1].charAt(0) === "^" ? +q[1].slice(1) : was.indexOf(q[1]), best = -1, most = -Infinity, i, r, no, k;
        if (c < 0) return;
        var id = q[1].charAt(0) === "^" ? q[1] : keys[c];
        c += x.c0;
        for (i = x.r0; i <= x.r1; i++) {
          r = t[i];
          if (!r || i === x.h !== (q[1].charAt(0) === "^") || r[c] == null || wordOf(String(r[c])) !== q[2] || had.has(i * 16384 + c)) continue;
          no = t.no ? t.no[i] : i;
          k = (firstOf(r, x) === q[4] ? 2e7 : 0) + (no === q[0] ? 1e7 : 0) - Math.abs(no - q[0]);
          if (k > most) {
            most = k;
            best = i;
          }
        }
        if (best >= 0) {
          had.add(best * 16384 + c);
          out.push([t.no ? t.no[best] : best, id, q[2], q[3], q[4]]);
        }
      });
      return out;
    }
    function tablesOf(t, was) {
      var ix = /* @__PURE__ */ new Map();
      (t.no || []).forEach(function(n, i) {
        ix.set(n, i);
      });
      return { sure: was.sure, list: was.list.map(function(o) {
        var b = o.box, h = ix.get(b[4]);
        return { r0: ix.get(b[0]), r1: ix.get(b[1]), c0: b[2], c1: b[3], h: h, names: (t[h] || []).slice(b[2], b[3] + 1).filter(function(v) {
          return text(v) !== null;
        }).map(function(v) {
          return pgLow(text(v));
        }), n: 1 };
      }) };
    }
    function fileKept(o, keys, was) {
      var F = {};
      if (!o) return null;
      keys.forEach(function(w, i) {
        var v = was[i];
        if (w.charAt(0) === "#" || !v || v.charAt(0) === "#") return;
        v = ask.pgFile(o, v);
        if (v !== w) F[w] = v;
      });
      return Object.keys(F).length ? F : null;
    }
    function keysWere(o, x, keys) {
      return keys.map(function(w, i) {
        return !o ? "" : o.box ? o.keys[x.c0 + i - o.box[2]] || "" : o.keys.indexOf(w) >= 0 ? w : "";
      });
    }
    function howKept(o, t, x, od) {
      var keys = howKeys(t, x), was = keysWere(o, x, keys), out = {}, plain = function(k) {
        return (od.sums || []).indexOf(k) >= 0 && !(od.mixed || {})[k] && (od.said || []).indexOf(k) < 0;
      };
      keys.concat("^").forEach(function(w, i) {
        var v = w === "^" ? w : was[i];
        if (o && v) {
          if (o.how[v]) out[w] = o.how[v];
          return;
        }
        var k = od && Object.keys(od.labels || {}).filter(function(c) {
          return pgLow(od.labels[c]) === w;
        })[0], f = k && (od.forms || {})[k];
        if (f) out[w] = [kindOfForm(f)];
        else if (!k || !plain(k)) out[w] = ["?"];
      });
      return { how: out, odd: !o ? [] : od ? oddKept(o.odd, t, x, keys, was) : o.odd || [], file: fileKept(o, keys, was) };
    }
    function kindOfForm(f) {
      return f.k === "cur" ? "cur " + f.cur + " " + (f.d || 0) : f.k === "pct" ? "pct " + (f.d || 0) : f.k === "num" ? "num " + (f.d || 0) + (f.th === 0 ? " 0" : " 1") : /^dur$/.test(f.k) ? "dur" : "";
    }
    function keptIn(k) {
      var T = k.tables || {}, no = k.at ? k.at.slice() : k.rows.map(function(r, i) {
        return i;
      }), t = [], own = /* @__PURE__ */ new Map(), wr = {}, L = [], ix = /* @__PURE__ */ new Map(), set = T.set || [];
      t.no = no;
      t.fx = [];
      t.mg = (k.mg || []).slice();
      if (T.sep != null) {
        k.rows.forEach(function(r) {
          t.push(r.slice());
        });
        t.sep = T.sep;
        return ["text", [t], {}];
      }
      t.dy = [];
      t.tm = {};
      t.nf = {};
      t.wk = {};
      if (set.length) t.set = set;
      (k.nf || []).forEach(function(q) {
        own.set(q[0] * 16384 + q[1], q[2] || 0);
      });
      (k.wr || []).forEach(function(q) {
        if (q[1] && q[1].nf) wr[q[0]] = q[1].nf;
      });
      (T.list || []).forEach(function(o) {
        if (o.box) L.push({ r0: o.box[0], r1: o.box[1], c0: o.box[2], c1: o.box[3], h: o.box[4], keys: o.keys, how: o.how || {}, odd: (o.odd || []).reduce(function(m, q) {
          return m.set(q[0] + q[1], q[3]);
        }, /* @__PURE__ */ new Map()) });
      });
      no.forEach(function(n, i) {
        ix.set(n, i);
      });
      (k.fm || []).forEach(function(q) {
        var i = ix.get(q[0]);
        if (i !== void 0) t.fx.push([i, q[1], null]);
      });
      var wearing = function(sr, c) {
        var n = sr * 16384 + c;
        return own.has(n) ? own.get(n) : wr[c];
      };
      L.forEach(function(o) {
        o.pct = o.keys.map(function(w, j) {
          if ((o.how[w] || [""])[0] !== "?") return false;
          var said = false, all1 = true, c = o.c0 + j;
          k.rows.forEach(function(r, i) {
            var t2 = r[c], f;
            if (no[i] <= o.h || no[i] > o.r1 || !t2) return;
            if (PCT1.test(t2)) said = true;
            else if (PLAIN.test(t2)) {
              f = wearing(no[i], c);
              if (!f || f.k !== "pct") all1 = false;
            }
          });
          return said && all1;
        });
      });
      k.rows.forEach(function(r, i) {
        var sr = no[i], row = [], here = L.filter(function(o) {
          return sr >= o.r0 && sr <= o.r1;
        });
        t.push(row);
        r.forEach(function(w, c) {
          if (w == null || w === "") {
            row.push(null);
            return;
          }
          if (set.some(function(p) {
            return sr >= p[0] && c >= p[1] && sr <= p[2] && c <= p[3];
          })) {
            (t.aside = t.aside || []).push([sr, c, w]);
            row.push(null);
            return;
          }
          var o = here.length === 1 && c >= here[0].c0 && c <= here[0].c1 ? here[0] : here.filter(function(q) {
            return c >= q.c0 && c <= q.c1;
          })[0], id = o && (sr === o.h ? "^" : o.keys[c - o.c0]), l = o && o.how[id] || [o && sr >= o.h ? "" : "?"], f = wearing(sr, c), d, x, kind;
          var is = o && o.odd.size && o.odd.get(sr + (id === "^" ? "^" + (c - o.c0) : id)) || asKept(l, w);
          if (o && o.pct[c - o.c0] && sr > o.h) {
            if (PCT1.test(w)) is = "pct " + decs(w, false);
            else if (PLAIN.test(w)) is = kindOfForm(f);
          }
          if (DAY1.test(is)) {
            d = isoOf(w) || (/^\d{4}-\d\d$/.test(w) ? w + "-01" : "");
            if (d || /^\d{4}$/.test(w)) {
              wears1(t, row, c, "");
              row.push(!d ? +w : is === "month" ? d.slice(0, 7) : is === "year" ? +d.slice(0, 4) : is === "day" ? d.slice(0, 10) : d.length > 10 ? d : d + " 00:00");
              if (d) t.dy.push([i, c, dayWord(d)]);
              return;
            }
          }
          x = (is === "figure" || is.charAt(0) === "p") && PLAIN.test(w) ? Number(w) : null;
          if (x !== null && (Math.abs(x) >= 1e15 ? x.toExponential() : String(x)) === w) {
            kind = f ? kindOfForm(f) : "";
            if (is.charAt(0) === "p") kind = is;
            else if (l[0] === "?") kind = kind.charAt(0) === "p" ? "" : kind;
            else if (l.indexOf(kind) < 0) kind = DAY1.test(l[0]) || l[0] === "text" || l[0].charAt(0) === "p" ? "" : l[0];
            wears1(t, row, c, kind);
            row.push(x);
            if (kind === "dur") t.tm[c] = (t.tm[c] || 0) + 1;
            return;
          }
          if ((l.indexOf("dur") >= 0 || l[0] === "?" && f && kindOfForm(f) === "dur") && (d = /^([0-9]+):([0-5][0-9])(?::([0-5][0-9]))?$/.exec(w))) {
            wears1(t, row, c, "dur");
            t.tm[c] = (t.tm[c] || 0) + 1;
            row.push((d[1] * 3600 + d[2] * 60 + +(d[3] || 0)) / 86400);
            return;
          }
          if (is.charAt(0) === "p" && PCT1.test(w)) {
            wears1(t, row, c, is);
            row.push(+(Number(w.slice(0, -1)) / 100).toPrecision(15));
            return;
          }
          row.push(w === "TRUE" ? true : w === "FALSE" ? false : w);
        });
      });
      return ["xlsx", [t], {}];
    }
    function isoOf(w) {
      var m = /^([1-9][0-9]?) ([A-Z][a-z]{2}) ([0-9]{4})( [0-9]{2}:[0-9]{2}(?::[0-9]{2})?)?$/.exec(w), n = m ? I_MON3.indexOf(m[2]) + 1 : 0;
      return n ? m[3] + (n < 10 ? "-0" : "-") + n + (m[1].length < 2 ? "-0" : "-") + m[1] + (m[4] || "") : /^[0-9]{4}-[0-9]{2}-[0-9]{2}( [0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$/.test(w) ? w : "";
    }
    function dayWord(d) {
      return +d.slice(8, 10) + " " + I_MON3[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) + d.slice(10).replace(/ 00:00$/, "");
    }
    function tableOf1(T, m) {
      var L = T.list, big = 0, best = -1;
      L.forEach(function(x, i) {
        if (x.n > L[big].n) big = i;
      });
      if (m.at != null) return m.at >= 0 && m.at < L.length ? m.at : -1;
      if (m.was && m.was.whole) return -1;
      var by = !!(m.was && m.was.by), knew = m.was && m.was.beside || [], stays = function(i, names2) {
        if (i < 0 || !m.whole) return i;
        var x = L[i], mine = by ? names2.filter(function(w) {
          return x.names.indexOf(w) >= 0 || !knew.some(function(l) {
            return l.indexOf(w) >= 0;
          });
        }) : names2, out = mine.filter(function(w) {
          return x.names.indexOf(w) < 0;
        }), W, held;
        var others = L.filter(function(y) {
          return y !== x;
        }), known = function(y) {
          return knew.some(function(l) {
            var k = same(y, l);
            return k > 0 && k * 2 >= Math.max(l.length, y.names.length);
          });
        }, alone = !by && !T.sure && !(others.every(known) && others.some(function(y) {
          return y.r1 >= x.r0;
        }));
        if (!out.length && !alone) return i;
        W = m.whole();
        if (!W) return i;
        held = mine.filter(function(w) {
          return W.indexOf(w) >= 0;
        });
        return alone ? mine.every(function(w) {
          return x.names.indexOf(w) < 0 || held.indexOf(w) >= 0;
        }) ? -1 : i : held.length > mine.length - out.length ? -1 : i;
      }, same = function(x, names2) {
        return x.names.filter(function(w) {
          return names2.indexOf(w) >= 0;
        }).length;
      };
      if (m.stands >= 0) return m.stands;
      best = m.best;
      if (m.was && m.was.names) return best >= 0 || m.typed ? stays(best, m.was.names) : T.sure ? stays(big, m.was.names) : -1;
      if (!m.known || !T.sure) best = -1;
      if (m.heads && m.heads.length) {
        if (best < 0) L.forEach(function(x, i) {
          if (best < 0 && T.sure && same(x, m.heads) * 2 >= m.heads.length && !L.some(function(y, k) {
            return k !== i && y.names.some(function(w) {
              return x.names.indexOf(w) < 0 && m.heads.indexOf(w) >= 0;
            });
          })) best = i;
        });
        return T.sure ? stays(best, m.heads) : best;
      }
      return T.sure && !m.typed ? big : -1;
    }
    function calledIn(x, r, lb) {
      var l = [], c, w, n = {};
      for (c = x.c0; c <= x.c1; c++) if ((w = pgLow(text(r[c]))) && lb[c]) {
        n["~" + w] = (n["~" + w] || 0) + 1;
        l.push([w, lb[c]]);
      }
      return l.filter(function(q) {
        return n["~" + q[0]] === 1;
      });
    }
    function headIn(rows, head) {
      return head >= 0 && head < rows.length && Math.floor(head) === head ? head : namesAt(rows);
    }
    function gridOf(t, nn, mm, back, head, says, read, span) {
      var no = t.no || null, dy = t.dy || [], top = function(r, c) {
        return r === head && (!span || c >= span[0] && c <= span[1]);
      }, dq = 0, gR = [], gA = [], gH = -1;
      t.forEach(function(r, i) {
        var sr = no ? no[i] : i, w = new Array(mm), any = false, c, v;
        for (c = 0; c < mm; c++) {
          v = r && c < r.length ? r[c] : null;
          if ((v == null || v === "") && back && back.size) v = back.get(sr + "," + c);
          if (says && isNum(v) && !top(r, c) && r[c] === v) v = says(r, c);
          w[c] = v == null ? "" : typeof v === "string" ? v : v === true ? "TRUE" : v === false ? "FALSE" : Math.abs(v) >= 1e15 ? v.toExponential() : String(v);
          if (w[c] !== "") any = true;
        }
        for (; dq < dy.length && dy[dq][0] <= i; dq++) if (dy[dq][0] === i && dy[dq][1] < mm && w[dy[dq][1]] !== "" && !(read && /^\d{4}-\d\d-\d\d/.test(w[dy[dq][1]]) && read(dy[dq][1], r))) w[dy[dq][1]] = dy[dq][2];
        if (!any) return;
        if (head && r === head) gH = gR.length;
        gR.push(w);
        gA.push(sr);
      });
      var mg = (mergesOf(t) || []).filter(function(q) {
        return q[0] < nn && q[1] < mm;
      }).map(function(q) {
        return [q[0], q[1], Math.min(q[2], nn - q[0]), Math.min(q[3], mm - q[1])];
      }).filter(function(q) {
        return q[2] * q[3] > 1;
      });
      return Object.assign({ rows: gR, at: gA, head: gH, n: nn, m: mm }, mg.length ? { mg: mg } : null, dressOf(t, mm, back, function(r, c) {
        return !!says && !top(r, c) && typeof says(r, c) === "string";
      }));
    }
    function dressOf(t, mm, back, told) {
      var wk = t.wk || {}, no = t.no || null, W = [], L = [], F = {}, form = function(k) {
        var p = k.split(" ");
        return F[k] || (F[k] = p[0] === "pct" ? { k: "pct", d: +p[1] } : p[0] === "cur" ? { k: "cur", d: +p[2], cur: p[1] } : p[0] === "dur" ? p[1] ? { k: "dur", p: "s" } : { k: "dur" } : p[2] === "1" ? { k: "num", d: +p[1] } : { k: "num", d: +p[1], th: 0 });
      };
      Object.keys(wk).forEach(function(c) {
        c = +c;
        var l = wk[c], n = {}, most = "", each = function(fn) {
          var q = 0, kind = "";
          t.forEach(function(r, i) {
            while (q < l.length && l[q] <= i) {
              kind = l[q + 1];
              q += 2;
            }
            var v = r && c < r.length ? r[c] : null, sr = no ? no[i] : i;
            if ((v == null || v === "") && back && back.size) v = back.get(sr + "," + c);
            if (v == null || v === "") return;
            var k = !isNum(v) || kind.charAt(0) === "p" && r && r[c] === v && told(r, c) ? "" : kind === "dur" && Math.round(v * 86400) % 60 ? "dur s" : kind;
            fn(k, sr, v);
          });
        };
        if (c >= mm || !l.some(function(k, i) {
          return i % 2 && k;
        })) return;
        each(function(k, sr, v) {
          if (isNum(v)) n[k] = (n[k] || 0) + 1;
        });
        Object.keys(n).forEach(function(k) {
          if (k.charAt(0) !== "p" && n[k] > (n[most] || 0)) most = k;
        });
        if (most) W.push([c, { nf: form(most) }]);
        each(function(k, sr, v) {
          if (k !== most && (k || isNum(v) || /[0-9]/.test(v))) L.push([sr, c, k ? form(k) : 0]);
        });
      });
      return Object.assign(W.length ? { wr: W } : {}, L.length ? { nf: L } : {});
    }
    function extentOf(t) {
      var no = t.no || null, n = 0, m = 0, back = /* @__PURE__ */ new Map();
      (t.aside || []).forEach(function(q) {
        back.set(q[0] + "," + q[1], q[2]);
        if (q[0] + 1 > n) n = q[0] + 1;
        if (q[1] + 1 > m) m = q[1] + 1;
      });
      t.forEach(function(r, i) {
        (r || []).forEach(function(v, c) {
          if (v == null || v === "") return;
          var sr = no ? no[i] : i;
          if (sr + 1 > n) n = sr + 1;
          if (c + 1 > m) m = c + 1;
        });
      });
      return { n: n, m: m, back: back };
    }
    function sizeOf(ref) {
      var m = /^\$?([A-Z]{1,3})\$?(\d+):\$?([A-Z]{1,3})\$?(\d+)$/.exec(ref), no = function(w) {
        return w.split("").reduce(function(n, x) {
          return n * 26 + x.charCodeAt(0) - 64;
        }, 0);
      };
      return m ? [Math.abs(+m[4] - +m[2]) + 1, Math.abs(no(m[3]) - no(m[1])) + 1] : 1;
    }
    function fmList(t) {
      var no = t.no || null;
      return t.fx.map(function(q) {
        var x = [no ? no[q[0]] : q[0], q[1], q[2]];
        if (q[3] != null || q[4] || q[5]) x.push(q[3]);
        if (q[4] || q[5]) x.push(q[4] || null);
        if (q[5]) x.push(q[5]);
        return x;
      });
    }
    function sheetOnly(name, sn, t) {
      var ex = extentOf(t), notes = { rows: 0, sums: [], dims: [], month: "" };
      notes.grid = gridOf(t, ex.n, ex.m, ex.back, null);
      if (t.fx && t.fx.length) notes.fm = { list: fmList(t), rows: [], cols: [] };
      return { data: { title: String(sn).replace(/\s+/g, " ").trim().slice(0, 60) || "Sheet", source: { file: name, rows: 0, sheet: sn }, dims: {}, cols: [], sums: [], labels: {}, rows: [] }, notes: notes };
    }
    function anyRead(name, kind, tables, map, file) {
      var KC = ask.pgKept(map), force = KC.force, waits = KC.waits, there = KC.there, waited = function(t) {
        return !there[t] && waits[t] || "";
      };
      var best = null, size = 0;
      tables = tables.map(function(t) {
        return t && t.laid || t;
      });
      tables.forEach(function(t) {
        var rows = (t || []).filter(function(r) {
          return r && !blank(r);
        }), n = 0;
        rows.tm = (t || {}).tm;
        rows.nf = (t || {}).nf;
        if (map && map.told) n = 1;
        else rows.forEach(function(r) {
          r.forEach(function(c) {
            if (text(c) !== null) n++;
          });
        });
        if (n > size) {
          size = n;
          best = rows;
          bestT = t;
        }
      });
      if (!best || best.length < 2) throw Unreadable("This file holds no table: a page needs a row of column names and at least one row under it.");
      if (map && Array.isArray(map.at) && map.at.length === bestT.length && !bestT.no) bestT.no = map.at;
      var PR9 = map && map.kept, map0 = map, whole0 = bestT, TB = map && map.told ? map.told : map && map.kept ? tablesOf(bestT, map.kept.tables) : kind === "xlsx" || kind === "text" ? tablesIn(bestT) : null, TI = -1, bd = (map && map.bides || []).filter(function(t) {
        return t && t.heads;
      })[0], od1 = map && map.old, RH = null;
      var kept9 = od1 ? (od1.source || {}).table : bd && bd.table, KN = map && map.told ? null : od1 ? tablesKnown(od1) : PR9 ? tablesKnown({ source: { tables: PR9.tables } }) : bd && bd.known || null;
      if (KN && !KN.l.length) KN = null;
      if (od1 && KN) TB = tablesHeld(bestT, od1, TB);
      var spots = function(T) {
        return T.list.map(function(x) {
          return { names: x.names, spot: [bestT.no ? bestT.no[x.h] : lineOf0(bestT, x.h), x.c0, x.c1] };
        });
      }, metIn = function(T) {
        if (!T || !KN) return null;
        if (PR9) return T.list.map(function(x, i) {
          return i;
        });
        var on = (T.from || []).slice(), left = KN.l.filter(function(k2) {
          return on.indexOf(k2.id) < 0;
        }), S9 = spots(T), rest = S9.filter(function(x, i) {
          return on[i] == null;
        }), m = tablesMet(left, rest, KN.own), n = 0;
        return S9.map(function(x, i) {
          return on[i] == null ? m[n++] : on[i];
        });
      }, from9 = metIn(TB), stands9 = od1 && TB && TB.from && KN.cur !== null ? TB.from.indexOf(KN.cur) : -1;
      if (KN && !PR9 && KN.own !== null && kept9 && kept9.names && (kind === "xlsx" || kind === "text") && (!from9 || from9.indexOf(KN.own) < 0)) {
        var TB2 = tablesBy(bestT, KN);
        if (TB2) {
          TB = TB2;
          from9 = metIn(TB);
        }
      }
      var whole9 = function() {
        try {
          return anyRead(name, kind, [whole0], Object.assign({}, map0, { table: -1, told: TB }), file).names;
        } catch (e) {
          if (!e || !e.unreadable) throw e;
          return null;
        }
      };
      var kept8 = TB && !od1 && kept9 && kept9.file ? Object.assign({}, kept9, { names: nearer(TB.list, kept9.names, kept9.file) }) : kept9;
      var best9 = from9 && KN.own !== null ? from9.indexOf(KN.own) : -1, came9 = best9 >= 0 && KN.held && (KN.own !== KN.cur || !(kept9 && kept9.names)) && !(kept9 && kept9.away);
      var cur9 = best9 >= 0 && KN.own === KN.cur && !(kept9 && kept9.names) ? KN.l.filter(function(k2) {
        return k2.id === KN.cur;
      })[0] : null;
      if (TB) TI = map && map.pick != null ? map.pick : came9 && !PR9 ? best9 : tableOf1(TB, { whole: whole9, at: map && map.table != null ? map.table : null, was: kept8, stands: stands9, best: best9, heads: od1 || !bd ? null : cur9 ? nearer([TB.list[best9]], cur9.names, cur9.file) : nearer(TB.list, bd.heads.map(pgLow), bd.heads.map(function(h) {
        return byFile(bd.alias, pgLow(h));
      })), known: !!cur9, typed: !!od1 });
      if (TB && kind === "text" && file && !(map && map.told) && !whole0.fx && (TI >= 0 || TB.sure && !bd)) asSheet(whole0);
      if (TI >= 0) {
        var cutT = cutTo(bestT, TB.list[TI]), all1 = -1;
        RH = [];
        cutT.forEach(function(r, i) {
          if (bestT[i] && !blank(bestT[i])) {
            all1++;
            if (r.length && !blank(r)) RH.push(all1);
          }
        });
        best = cutT.filter(function(r) {
          return r.length && !blank(r);
        });
        best.nf = cutT.nf;
        best.tm = cutT.tm;
        bestT = cutT;
        if (map && map.head != null) map = Object.assign({}, map, { head: RH.indexOf(map.head) >= 0 ? RH.indexOf(map.head) : null });
      }
      var sep = kind === "text" && !(map && map.old) ? bestT && bestT.sep || "" : "", PB = map && map.old || !/^(xlsx|text)$/.test(kind) ? null : pagesOff(best), two = map && map.old ? null : twoHeads(PB ? PB.rows : best, sep), told = map && map.head != null, hi = two && !told ? two.at : headIn(best, map ? map.head : null), asked = !!two && two.others.length > 0, quiet = false;
      if (PB) {
        ["at", "was"].forEach(function(k2) {
          two[k2] = PB.at[two[k2]];
        });
        two.others = two.others.map(function(i) {
          return PB.at[i];
        });
        if (two.rows) {
          var all2 = best.slice(0, PB.at[two.rows.length - 1] + 1);
          two.rows.forEach(function(r, i) {
            all2[PB.at[i]] = r;
          });
          two.rows = all2;
        }
        if (!told) hi = two.at;
      }
      if (two && !told && map && map.line) {
        for (var hk = 0; hk < 25 && hk < best.length - 1; hk++) if (sameLine(best[hk], map.line)) {
          if (two.few && !map.line.by && hk > two.at) break;
          if (hk === two.at && two.few && !map.line.by && asRow(best, hk)) break;
          hi = hk;
          asked = false;
          quiet = !map.line.by;
          break;
        }
      } else if (two && !told && !(two.few && asRow(best, hi)) && two.few && two.at === two.was && (map && map.bides || []).some(function(t) {
        return t && t.heads && t.heads.length && t.heads.every(function(n) {
          return labelsOf(best[hi], best[hi].length).map(pgLow).indexOf(pgLow(n)) >= 0;
        });
      })) {
        asked = false;
        quiet = true;
      }
      var head = best[hi], body = best.slice(hi + 1), width = 0;
      if (!body.length) throw Unreadable("This file has a row of column names and nothing under it.");
      var notes = { rows: 0, left: [], totals: 0, cols: [] }, skip = map && Array.isArray(map.skip) ? map.skip : [], od0 = map && map.old || null, count = !!(map && map.count === true);
      var lineOf = function(rows) {
        var at = /* @__PURE__ */ new Map(), gap = bestT && bestT.gap || [], no2 = bestT && bestT.no;
        rows.forEach(function(r) {
          at.set(r, -1);
        });
        for (var li = 0, gi = 0; li < bestT.length; li++) {
          while (gi < gap.length && gap[gi] <= li) gi++;
          if (at.get(bestT[li]) === -1) at.set(bestT[li], (no2 ? no2[li] : li + gi) + 1);
        }
        return rows.map(function(r) {
          return at.get(r);
        });
      };
      var W0 = wideOf(head), long = [], bodyF = body;
      if (sep && !spaced(head).length) {
        if (two && two.rows) body = two.rows.slice(hi + 1).concat(best.slice(Math.max(hi + 1, two.rows.length)));
        body = mended(body, W0, sep, body);
        body.forEach(function(r, i) {
          if (r !== bodyF[i]) long.push(bodyF[i]);
        });
        if (long.length) notes.long = { n: long.length, lines: lineOf(long.slice(0, 3)).map(function(n, i) {
          var r = long[i], c = spaced(r)[0];
          return [n, [clean(r[c - 1]), clean(r[c])]];
        }) };
      }
      var CV = coversIn(best, hi, coversOf(bestT, map && map.mg && Array.isArray(map.mg.l) ? map.mg : null)), names1 = {}, up1 = function(r, j2) {
        var o = names1[j2] && CV && CV.get(r), v;
        if (!o || !o[j2]) return void 0;
        v = j2 < r.length ? r[j2] : null;
        return v == null || v === "" ? o[j2][0] : void 0;
      };
      var known = od0 ? (od0.source || {}).under || [] : null, was2 = map && map.again || od0 && (od0.source || {}).again || null, pages = /^(xlsx|text)$/.test(kind) ? pagesIn(best.slice(0, hi), head, body, was2, TB && TI < 0 && from9 ? namesBy(TB.list.map(function(x, i) {
        var k2 = KN.l.filter(function(q) {
          return q.id === from9[i];
        })[0];
        return k2 && { file: k2.file, h: x.h };
      }), was2, function(x) {
        return bestT[x.h];
      }) : null) : null, own1 = pages ? body.filter(function(r) {
        return !pages.rows.has(r);
      }) : body, noted = known || file && kind !== "json" ? notedOf(body, pages, notesUnder(head, own1, known ? { was: known, cov: CV } : { lines: lineOf, cov: CV })) : 0, under = noted ? own1.slice(own1.length - noted) : [];
      if (noted && !count) body = pages ? body.filter(function(r) {
        return under.indexOf(r) < 0;
      }) : body.slice(0, body.length - noted);
      if (pages && kind === "text" && file && !(map0 && map0.told)) asSheet(whole0);
      if (CV) {
        body = body.slice();
        body.cov = CV;
      }
      if (map && map.adds) {
        if (!CV) body = body.slice();
        addsOf(body, bestT, map.adds);
      }
      if (pages) {
        if (body === bodyF) body = body.slice();
        body.pages = pages;
      }
      var ro = rowsOut(best.slice(0, hi), body, count);
      body = ro.body;
      if (count) ro.kept = ro.kept.concat(under);
      notes.out = { title: ro.title, total: ro.total, sub: ro.sub, grand: ro.grand, counted: ro.counted };
      if (pages) {
        notes.out.again = ro.again;
        notes.pages = { n: pages.rows.size, lines: lineOf(best.filter(function(r) {
          return pages.rows.has(r);
        }).slice(0, 3)) };
      }
      if (noted) notes.out.under = { n: noted, lines: lineOf(under.slice(0, 3)).map(function(n, i) {
        return [n, noteIn(under[i])];
      }) };
      notes.totals = count ? 0 : ro.total + ro.sub + ro.grand;
      var head0 = head, ac = across(name, best.slice(0, hi), head, body, ro.named, CV && function(r, j2) {
        if (!CV.get(r)) return void 0;
        if (names1[j2] === void 0) {
          var hd = (text(head0[j2]) || "").replace(/\s+/g, " ").slice(0, 60), vs = [], rw = [];
          body.forEach(function(q) {
            var v = j2 < q.length ? q[j2] : null, t = text(v);
            if (t !== null) {
              vs.push(v);
              rw.push(t);
            }
          });
          names1[j2] = !/^(sum|avg)$/.test(force[hd.toLowerCase()] || waited(hd.toLowerCase()) || (vs.length ? colKind(hd, vs, rw, true).kind : "dim"));
        }
        return up1(r, j2);
      });
      if (ac) {
        CV = null;
        head = ac.head;
        body = ac.body;
        notes.across = { months: ac.n, label: ac.label, dropped: ac.dropped, year: ac.year, guessed: ac.guessed };
      }
      if (!body.length) throw Unreadable("This file has a row of column names and nothing under it but totals.");
      notes.rows = body.length;
      if (map0 && map0.told) return { rows: notes.rows, names: head0.map(function(v) {
        return pgLow(text(v));
      }).concat(labelsOf(head0, head0.length).map(pgLow)).filter(Boolean) };
      var plain = body;
      if (ro.kept.length && !ac) {
        var KS = new Set(ro.kept);
        plain = body.filter(function(r) {
          return !KS.has(r);
        });
      }
      width = head.length;
      body.forEach(function(r) {
        width = Math.max(width, r.length);
      });
      var halves = {}, half = function(j2) {
        if (j2 in halves) return halves[j2];
        var p = false, q = false;
        if (!ac && best.nf && best.nf[j2]) plain.forEach(function(r) {
          var v = j2 < r.length ? r[j2] : null;
          if (isNum(v) && v !== 0) {
            if (wears(r, j2).charAt(0) === "p") p = true;
            else q = true;
          }
        });
        return halves[j2] = p && q;
      };
      var wears = function(r, j2) {
        var nf = TI >= 0 && !bestT.of.has(r) ? whole0.nf : best.nf, e = !ac && nf ? nf[j2] : null;
        var x = e && e.x.get(r);
        return !e ? "" : x === void 0 ? e.k : x;
      }, given = function(r, j2) {
        var v = j2 < r.length ? r[j2] : null;
        return isNum(v) && wears(r, j2).charAt(0) === "p" && !half(j2) ? String(+(v * 100).toPrecision(15)) + "%" : v;
      };
      var outC = function(j2) {
        return TI >= 0 && !ac && (j2 < TB.list[TI].c0 || j2 > TB.list[TI].c1);
      }, LB = labelsOf(TI >= 0 && !ac && bestT.of.get(head) || head, width, ac ? null : skip), cols = [], monthAt = -1, df = null, mine = -1, cellsOf = function(j2) {
        var v = [], raw2 = [];
        plain.forEach(function(r) {
          var x = given(r, j2), w = text(x);
          if (w !== null) {
            v.push(x);
            raw2.push(w);
          }
        });
        return { vals: v, raw: raw2 };
      };
      var stood = {}, od = ask.pgBare(map && map.old);
      if (od) (od.sums || []).forEach(function(k2) {
        if (!od.went || !has(od.kinds || {}, od.labels[k2]) || has(od.went, pgLow(od.labels[k2]))) stood[String((od.moved || {})[k2] || (od.labels || {})[k2] || "").toLowerCase()] = (od.avg || []).indexOf(k2) >= 0 ? "avg" : "sum";
      });
      var figs = Object.assign({}, map && map.figs, stood);
      var held = od ? pgStood(od) : (map && map.bides || []).reduce(function(o, t) {
        return t && t.stood ? Object.assign(o, t.stood) : o;
      }, {});
      figs = Object.assign(Object.keys(held).reduce(function(o, t) {
        if (held[t] === "sum" || held[t] === "avg") o[t] = held[t];
        return o;
      }, {}), figs);
      var bide = {}, chose = KC.mine;
      (od ? bidesOf(od) : map && map.bides || []).forEach(function(t) {
        if (typeof t === "string") bide[t] = 1;
      });
      var PL = asked && !ac ? (map && map.bides || []).reduce(function(o, t) {
        return t && t.heads ? turnedOf(best, hi, width, t.heads) : o;
      }, null) : null;
      var row9 = TI >= 0 && bestT.of.get(head0) || head0, low9 = row9.map(function(v) {
        return pgLow(text(v));
      }).filter(Boolean), one9 = !KN || TB || ac ? null : od1 ? KN.cur : tablesMet(KN.l, [{ names: low9, spot: null }], KN.own)[0];
      var own9 = ac ? null : TI >= 0 ? calledIn(TB.list[TI], row9, LB) : kept9 && kept9.names && one9 !== null && one9 === KN.cur && !(kept9.away && KN.own !== KN.cur) ? calledIn({ c0: 0, c1: row9.length - 1 }, row9, LB) : null;
      if (bd && bd.others && KN && !od1 && !(map && (map.told || map.once || PR9 || map.table != null))) {
        var read9 = TI >= 0 ? TB.list[TI].names : TB ? TB.list.reduce(function(l, x) {
          return l.concat(x.names);
        }, []) : low9, like9 = function(l) {
          return l.filter(function(w) {
            return w && read9.indexOf(w) >= 0;
          }).length;
        }, turn9 = null, is9 = TI >= 0 ? from9[TI] : one9;
        if (TB && TI < 0) turn9 = kept9 && kept9.by && kept9.names && kept9.away !== 2 && ![kept9.names, kept9.file || kept9.names].some(function(l) {
          return like9(l) === l.length;
        }) ? bd.others.filter(function(o) {
          return o.whole;
        })[0] || null : null;
        else if (is9 !== null && is9 !== KN.cur) turn9 = bd.others.filter(function(o) {
          return o.id === is9 && (is9 === KN.own || KN.l.some(function(k2) {
            var n = Math.max(like9(k2.names), like9(k2.file));
            return k2.id === is9 && n * 2 >= read9.length && (KN.cur !== null || n > like9(bd.heads.map(pgLow)));
          }));
        })[0] || null;
        if (!turn9 && TI >= 0 && is9 !== KN.cur && is9 !== KN.own) from9[TI] = null;
        if (turn9) {
          var K8 = Object.assign({}, turn9.kinds);
          Object.keys(map && map.kinds || {}).forEach(function(t) {
            if ((bd.kinds || {})[t] !== map.kinds[t]) K8[t] = map.kinds[t];
          });
          var got9 = anyRead(name, kind, tables, Object.assign({}, map0, { kinds: K8, bides: turn9.bides, line: turn9.line, figs: null, pick: TB ? TI : null, still: kept9 && kept9.by && kept9.names && is9 !== KN.own ? Object.assign({}, kept9, { away: turn9.whole ? 2 : 1 }) : null }), file);
          got9.notes.turned = { k: turn9.k, e: turn9.e, blank: turn9.blank };
          return got9;
        }
      }
      var as9 = function() {
        var o = {};
        own9.forEach(function(q) {
          if (pgLow(q[1]) !== q[0]) o[q[0]] = q[1];
        });
        return Object.keys(o).length ? { as: o } : null;
      };
      var by1 = !PL && own9 && kept9 && kept9.names ? own9.filter(function(q) {
        return kept9.names.indexOf(q[0]) >= 0;
      }).map(function(q) {
        var w = (kept9.as || {})[q[0]] || q[0];
        return [pgLow(w), q[1], w];
      }).filter(function(q) {
        return q[0] !== pgLow(q[1]);
      }) : [];
      if (!PL && own9 && kept9 && kept9.names) Object.keys(waits).forEach(function(w) {
        var m = w.replace(/ \d+$/, ""), q;
        if (own9.some(function(x) {
          return pgLow(x[1]) === w;
        }) || by1.some(function(x) {
          return x[0] === w;
        })) return;
        q = own9.filter(function(x) {
          return x[0] === w || x[0] === m;
        })[0];
        if (q && !waits[pgLow(q[1])]) by1.push([w, q[1], w]);
      });
      by1.slice().forEach(function(q) {
        var t = pgLow(q[1]);
        if (!by1.some(function(x) {
          return x[0] === t;
        })) by1.push([t, q[2], q[1]]);
      });
      if (by1.length) {
        PL = by1;
        var W1 = Object.assign({}, waits);
        PL.forEach(function(q) {
          delete waits[q[0]];
        });
        PL.forEach(function(q) {
          if (W1[q[0]]) waits[pgLow(q[1])] = W1[q[0]];
        });
      }
      if (PL) {
        notes.places = PL;
        [force, figs, held, bide, chose].concat([there]).forEach(function(o) {
          if ((map.went || od && od.went) && [figs, held, bide].indexOf(o) < 0) return;
          var was = Object.assign({}, o);
          PL.forEach(function(q) {
            delete o[q[0]];
          });
          PL.forEach(function(q) {
            if (was[q[0]]) o[pgLow(q[1])] = was[q[0]];
          });
        });
      }
      if (by1.length) {
        notes.called = by1;
        delete notes.places;
      }
      if (map && map.names) {
        var HD = {};
        head.forEach(function(x) {
          HD[String(text(x) || "").replace(/\s+/g, " ").slice(0, 60).toLowerCase()] = 1;
        });
        Object.keys(map.names).forEach(function(k2) {
          var a = pgLow(map.names[k2].from), b = pgLow(map.names[k2].to);
          if (HD[a] && HD[b]) return;
          [force, figs, bide, held, there, waits].forEach(function(o) {
            if (HD[b] && !o[b] && o[a]) o[b] = o[a];
            if (HD[a] && !o[a] && o[b]) o[a] = o[b];
          });
        });
      }
      Object.keys(waits).forEach(function(t) {
        if (waited(t) && !force[t]) {
          force[t] = waits[t];
          chose[t] = 1;
        }
      });
      var monthIs = map && map.month || Object.keys(held).filter(function(t) {
        return held[t] === "month";
      })[0];
      if (monthIs) {
        head.forEach(function(x, i) {
          if (mine < 0 && String(text(x) || "").replace(/\s+/g, " ").slice(0, 60).toLowerCase() === String(monthIs).toLowerCase()) mine = i;
        });
        if (mine >= 0) {
          var M0 = cellsOf(mine);
          if (!M0.vals.length || !(colKind(String(monthIs), M0.vals, M0.raw, true).dated || daysAmong(M0.vals, dayFirst(M0.vals), true))) mine = -1;
        }
      }
      var purer = function(j2) {
        for (var i = j2 + 1; i < width; i++) {
          var t = (text(head[i]) || "").replace(/\s+/g, " ").slice(0, 60), w = force[t.toLowerCase()], c;
          if (w === "month") return true;
          if (w || outC(i) || !ac && skip.indexOf(i) >= 0) continue;
          c = cellsOf(i);
          if (!c.vals.length || !mayDate(t, c.vals)) continue;
          c = colKind(t, c.vals, c.raw, true);
          if (c.dated && !c.loose) return true;
        }
        return false;
      };
      for (var j = 0; j < width; j++) {
        tell({ phase: "build", done: Math.floor(j * 700 / width), total: 1e3 });
        if (outC(j) || !ac && skip.indexOf(j) >= 0) continue;
        var label = LB[j];
        var vals = [], raw = [], sample = [], signs = !ac && best.nf && best.nf[j] ? [] : null;
        plain.forEach(function(r) {
          var v = given(r, j), t = text(v);
          if (t !== null) {
            vals.push(v);
            raw.push(t);
            if (signs) signs.push(wears(r, j));
            if (sample.length < 3 && sample.indexOf(t) < 0) sample.push(t.slice(0, 40));
          }
        });
        var want = force[label.toLowerCase()] || "", info = { label: label, sample: sample, kind: "", auto: "", why: "", note: "", filter: false };
        notes.cols.push(info);
        if (!vals.length) {
          info.auto = "dim";
          info.note = "empty";
          info.kind = want === "off" ? "off" : "dim";
          if (info.kind === "off") {
            info.why = "chosen";
            notes.left.push(label);
            continue;
          }
          info.filter = true;
          cols.push({ j: j, label: label, kind: "dim", info: info, forced: true });
          continue;
        }
        var KD = colKind(label, vals, raw, mine >= 0 ? j === mine : monthAt < 0, void 0, signs), low = label.toLowerCase();
        if (pages && !was2 && !PR9 && !(bd && bd.again) && !want && KD.kind !== "dim" && /^(word|days)$/.test(held[low])) want = force[low] = held[low] === "word" ? "word" : "dim";
        if (!KD.dated && (j === mine || held[low] === "days") && daysAmong(vals, KD.df, true)) {
          KD.dated = true;
          KD.kind = j === mine ? "month" : "dim";
        }
        if (KD.loose && held[low] === "word") {
          KD.dated = false;
          KD.kind = "dim";
        } else if (KD.loose && KD.kind === "month" && j !== mine && !force[low] && purer(j)) KD.kind = "dim";
        var eu = KD.eu, dfj = KD.df, dated = KD.dated, auto = KD.kind;
        if (auto === "dim" && !dated && !KD.money && KD.share >= 0.5 && stood[low]) auto = stood[label.toLowerCase()];
        var mixed = auto === "dim" && !dated && KD.two && (figs[low] || KD.money && /^(sum|avg)$/.test(want)) ? KD.said.slice(0, 4) : null;
        if (mixed) auto = figs[low] || "dim";
        else if (figs[low] && auto !== figs[low] && (auto === "sum" || auto === "avg" && !KD.per)) auto = figs[low];
        info.auto = auto;
        if (KD.two && auto === "dim") info.note = "units";
        var k = want === "word" ? "dim" : want || auto;
        if (k === "month" && monthAt >= 0) k = "dim";
        info.kind = k;
        if (dated) {
          var seenM = {};
          info.sample = [];
          vals.forEach(function(v) {
            var mo = month(v, null, dfj);
            if (mo && !seenM[mo] && info.sample.length < 3) {
              seenM[mo] = 1;
              info.sample.push(mo);
            }
          });
        }
        if (dated && auto === "dim") info.note = "date";
        if (k === "off") {
          info.why = "chosen";
          notes.left.push(label);
          continue;
        }
        if (k === "month" || k === "dim") names1[j] = true;
        if (k === "month") {
          monthAt = j;
          df = dfj;
          cols.push({ j: j, label: label, kind: "month", info: info, own: !!bide[pgLow(label)] || !!chose[pgLow(label)] && !dated });
          continue;
        }
        if (k === "sum" || k === "avg") {
          cols.push({ j: j, label: label, kind: "sum", avg: k === "avg", eu: eu, unit: KD.unit, said: KD.said, mixed: mixed, money: KD.money, info: info, own: !!bide[pgLow(label)] || !!chose[pgLow(label)] && KD.kind !== "sum" && KD.kind !== "avg" });
          continue;
        }
        info.filter = true;
        cols.push({ j: j, label: label, kind: "dim", info: info, forced: want === "dim" || want === "word", dates: dated && want !== "word" ? dfj : void 0, word: want === "word" });
      }
      var dimsC = cols.filter(function(c) {
        return c.kind === "dim";
      }), sums = cols.filter(function(c) {
        return c.kind === "sum";
      }), mon = cols.filter(function(c) {
        return c.kind === "month";
      })[0] || null;
      var cell = function(r, j2) {
        var u = CV ? up1(r, j2) : void 0;
        return u !== void 0 ? u : j2 < r.length ? r[j2] : null;
      };
      var keep = [];
      dimsC.forEach(function(c) {
        var seen = {}, n = 0;
        body.forEach(function(r) {
          var t = text(cell(r, c.j)) || "";
          if (!seen[t]) {
            seen[t] = 1;
            n++;
          }
        });
        c.n = n;
        keep.push(c);
        if (n === 1 && !c.info.note) c.info.note = "same";
      });
      if (!keep.length && !mon) throw Unreadable("This file has nothing to group its rows by: every column is a figure. Add a column that names something.");
      var out = { title: stem(name).replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60).replace(/^[a-z]/, function(c) {
        return c.toUpperCase();
      }) || "My file", source: Object.assign({ file: name, rows: body.length }, noted && (od0 || bestT && bestT.fx) ? { under: under.map(function(r) {
        return noteIn(r).slice(0, 300);
      }) } : null, pages || was2 ? { again: was2 || lineAs(head0) } : null), dims: {}, cols: [], sums: [], labels: {}, month: mon ? "month" : "", rows: [] };
      var ix = keep.map(function(c, k2) {
        var key = "d" + k2;
        out.dims[key] = [];
        out.cols.push(key);
        out.labels[key] = c.label;
        return { key: key, c: c, at: {} };
      });
      if (mon) {
        out.cols.push("month");
        out.labels.month = mon.label;
      }
      sums.forEach(function(c, k2) {
        var key = "m" + k2;
        out.cols.push(key);
        out.sums.push(key);
        out.labels[key] = c.label;
        if (c.avg) (out.avg = out.avg || []).push(key);
        if (c.mixed) (out.mixed = out.mixed || {})[key] = { u: c.mixed, w: [] };
        else if (c.unit) (out.unit = out.unit || {})[key] = c.said[0];
      });
      var stand = ix.map(function(d) {
        return d.c.j;
      }).concat(mon ? [mon.j] : [], sums.map(function(c) {
        return c.j;
      })), order = stand.map(function(j2, i) {
        return i;
      }).sort(function(a, b) {
        return stand[a] - stand[b];
      }), moved = order.some(function(i, k2) {
        return i !== k2;
      });
      if (moved) out.cols = order.map(function(i) {
        return out.cols[i];
      });
      if (sums.length) {
        out.words = {};
        out.sums.forEach(function(k2) {
          out.words[k2] = [];
        });
      }
      for (var cu = 0; cu < sums.length && !out.source.currency; cu++) {
        var said = currencyOf(sums[cu].label);
        if (said) out.source.currency = said;
      }
      var days = (mon ? [{ key: "month", j: mon.j, df: df, own: mon.own }] : []).concat(ix.filter(function(d) {
        return d.c.dates !== void 0;
      }).map(function(d) {
        return { key: d.key, j: d.c.j, df: d.c.dates };
      })).filter(function(c) {
        return body.some(function(r) {
          return c.own ? ownSlot(cell(r, c.j), c.df) !== null : dayIn(slot(cell(r, c.j), c.df, c.key));
        });
      });
      sums.forEach(function(c, si) {
        tell({ phase: "build", done: 700 + Math.floor(si * 100 / sums.length), total: 1e3 });
        var key = "m" + si, FF = ask.figForm(c.eu);
        body.forEach(function(r) {
          var v = given(r, c.j), k2 = isNum(v) ? wears(r, c.j) : typeof v === "string" ? signIn(v) : "";
          if (v === null || v === void 0) return;
          FF.cell(v, k2, k2.charAt(0) === "p" && c.j < r.length && isNum(r[c.j]) ? +wears(r, c.j).split(" ")[1] : null);
        });
        var E = FF.end(half(c.j));
        if (E.form) (out.forms = out.forms || {})[key] = E.form;
        if (E.words || E.fig > 1 || c.own || c.mixed && c.money) days.push({ key: key, j: c.j, fig: E.fig, money: !!(c.mixed && c.money), eu: c.eu, unit: c.unit, own: c.own, form: E.form || null });
        if (c.own) (out.was = out.was || {})[key] = { words: 1 };
      });
      ix.forEach(function(d) {
        if (d.c.dates === void 0 && !d.c.word && body.some(function(r) {
          return toldIn(cell(r, d.c.j));
        })) {
          days.push({ key: d.key, j: d.c.j, told: 1 });
          (out.told = out.told || []).push(d.key);
        }
      });
      if (days.length) out.said = days.map(function(c) {
        return c.key;
      });
      var hours = sums.map(function(c) {
        return !ac && !!best.tm && best.tm[c.j] > 0;
      });
      sums.forEach(function(c, si) {
        if (!hours[si] || (out.forms || {})["m" + si]) return;
        var n = 0, secs = false;
        body.forEach(function(r) {
          var v = cell(r, c.j);
          if (!isNum(v)) return;
          n++;
          if (Math.round(v * 86400) % 60) secs = true;
        });
        if (c.own && body.some(function(r) {
          var v = cell(r, c.j);
          return typeof v === "string" && figure(v, c.eu, c.unit) !== null;
        })) return;
        if (n && best.tm[c.j] >= n) (out.forms = out.forms || {})["m" + si] = secs ? { k: "dur", p: "s" } : { k: "dur" };
      });
      var nomonth = 0, notnum = 0, seenDays = [];
      body.forEach(function(r) {
        if (!(out.rows.length & 8191)) tell({ phase: "build", done: 800 + Math.floor(out.rows.length * 200 / body.length), total: 1e3 });
        var row = ix.map(function(d) {
          var v0 = cell(r, d.c.j);
          var t = (d.c.dates !== void 0 ? month(v0, null, d.c.dates) : null) || named0((d.c.word && v0 != null ? String(v0).replace(/\s+/g, " ").trim() : null) || text(v0)) || "Not given";
          t = t.slice(0, 120);
          if (!has(d.at, t)) {
            d.at[t] = out.dims[d.key].length;
            out.dims[d.key].push(t);
          }
          return d.at[t];
        });
        if (mon) {
          var m = month(cell(r, mon.j), null, df);
          if (m === null) nomonth++;
          row.push(m || "");
        }
        sums.forEach(function(c, si) {
          var v = given(r, c.j), x = figure(v, c.eu, c.unit);
          if (x === null && typeof v === "string" && /%\s*$/.test(v)) x = number(v.replace(/%\s*$/, ""), c.eu);
          if (c.mixed) {
            x = null;
            out.mixed["m" + si].w.push(c.money ? coinWord(v, wears(r, c.j)) : sized(v, c.eu));
          } else if (x === null && saysIn(v) && text(v) !== null) {
            notnum++;
            out.words["m" + si].push(out.rows.length);
          }
          row.push(x === null ? null : entire(x));
        });
        if (moved) {
          var as = row;
          row = new Array(as.length);
          for (var o1 = 0; o1 < order.length; o1++) row[o1] = as[order[o1]];
        }
        days.forEach(function(c) {
          if (c.own && !c.fig) {
            var w1 = cell(r, c.j), t1 = ownSlot(w1, c.df);
            if (typeof t1 === "number" && typeof w1 === "string") seenDays.push([out.rows.length, t1, clean(w1), row.length]);
            row.push(t1);
            return;
          }
          row.push(c.told ? toldIn(cell(r, c.j)) : c.money ? coinWord(given(r, c.j), wears(r, c.j)) : c.fig ? figSaid(given(r, c.j), wears(r, c.j), c) : slot(cell(r, c.j), c.df, c.key));
        });
        out.rows.push(row);
      });
      if (mon && mon.own) {
        var OD = ownDays(seenDays);
        seenDays.forEach(function(q) {
          if (OD.rows[q[0]]) out.rows[q[0]][q[3]] = q[2];
        });
        (out.was = out.was || {}).month = OD.days ? { words: 1, days: OD.days } : { words: 1 };
      }
      var chosen = {};
      notes.cols.forEach(function(c) {
        var t = c.label.toLowerCase();
        if (force[t] && (force[t] !== c.auto || KC.other[t])) chosen[c.label] = force[c.label.toLowerCase()];
      });
      if (Object.keys(chosen).length) out.kinds = chosen;
      if (count) out.counted = 1;
      notes.dims = keep.map(function(c) {
        return c.label;
      });
      notes.sums = sums.map(function(c) {
        return c.label;
      });
      notes.month = mon ? mon.label : "";
      notes.nomonth = nomonth;
      notes.notnum = notnum;
      if (bestT && bestT.fx && ac) {
        var ex = extentOf(whole0);
        notes.grid = gridOf(whole0, ex.n, ex.m, ex.back, TI >= 0 && bestT.of.get(head0) || head0);
        if (whole0.fx.length) notes.fm = { list: fmList(whole0), rows: [], cols: [] };
      }
      if (bestT && bestT.fx && !ac) {
        var ofRow = /* @__PURE__ */ new Map(), no = whole0.no || null, headS = TI >= 0 && bestT.of.get(head) || head, byKey = {};
        bestT.forEach(function(r, i) {
          ofRow.set(r, i);
        });
        var rowNo = function(r) {
          var i = ofRow.get(r);
          return i == null ? -1 : no ? no[i] : i;
        };
        ix.forEach(function(d) {
          byKey[d.key] = d.c.j;
        });
        if (mon) byKey.month = mon.j;
        sums.forEach(function(c, k2) {
          byKey["m" + k2] = c.j;
        });
        var atR = [rowNo(head)].concat(body.map(rowNo)), atC = out.cols.map(function(k2) {
          return byKey[k2];
        }), inR = new Set(atR), inC = new Set(atC), outside = [], nn = 0, mm = 0;
        whole0.forEach(function(r, i) {
          var sr = no ? no[i] : i, tr = inR.has(sr);
          (r || []).forEach(function(v, c) {
            if (v == null || v === "") return;
            if (sr + 1 > nn) nn = sr + 1;
            if (c + 1 > mm) mm = c + 1;
            if (!(tr && inC.has(c))) outside.push([sr, c, typeof v === "string" ? v : String(v)]);
          });
        });
        (whole0.aside || []).forEach(function(q) {
          outside.push([q[0], q[1], typeof q[2] === "string" ? q[2] : String(q[2])]);
          if (q[0] + 1 > nn) nn = q[0] + 1;
          if (q[1] + 1 > mm) mm = q[1] + 1;
        });
        notes.at = { rows: atR, cols: atC, n: nn, m: mm };
        if (outside.length) notes.outside = outside;
        var back = /* @__PURE__ */ new Map();
        (whole0.aside || []).forEach(function(q) {
          back.set(q[0] + "," + q[1], q[2]);
        });
        var plainCol = {};
        out.cols.forEach(function(k2) {
          if ((out.said || []).indexOf(k2) < 0) plainCol[byKey[k2]] = 1;
        });
        if (TI >= 0) whole0.forEach(function(r, i) {
          ofRow.set(r, i);
        });
        var span9 = TI >= 0 ? [TB.list[TI].c0, TB.list[TI].c1] : null, atop = function(r, c) {
          return r === headS && (!span9 || c >= span9[0] && c <= span9[1]);
        };
        notes.grid = gridOf(whole0, nn, mm, back, headS, given, function(c, r) {
          return atop(r, c) || plainCol[c] && inR.has(rowNo(r));
        }, span9);
        var nf1 = [];
        whole0.fx.forEach(function(q) {
          var r = whole0[q[0]], p = r && !atop(r, q[1]) && isNum(r[q[1]]) && !half(q[1]) ? wears(r, q[1]) : "";
          if (p.charAt(0) === "p") nf1.push([no ? no[q[0]] : q[0], q[1], { k: "pct", d: +p.split(" ")[1] || 0 }]);
        });
        if (nf1.length) notes.grid.nf = (notes.grid.nf || []).concat(nf1);
        if (whole0.fx.length) notes.fm = { list: fmList(whole0), rows: atR, cols: atC };
      }
      if (TB) {
        var ord = [], k9 = 0, back9 = notes.grid && notes.grid.at.length ? new Map(notes.grid.at.map(function(x, i) {
          return [x, i];
        })) : null, sr9 = function(i) {
          return whole0.no ? whole0.no[i] : i;
        };
        whole0.forEach(function(r, i) {
          ord[i] = k9;
          if (r && !blank(r)) k9++;
        });
        var ix9 = function(i) {
          var x = back9 && back9.get(sr9(i));
          return x === void 0 || !back9 ? ord[i] : x;
        }, lt = function(c) {
          var w = "";
          for (c += 1; c > 0; c = Math.floor((c - 1) / 26)) w = String.fromCharCode(65 + (c - 1) % 26) + w;
          return w;
        };
        var K9 = PR9, was9 = (od1 ? (od1.source || {}).tables : K9 ? K9.tables : null) || {}, know = od1 || K9, was1 = function(i) {
          var id = from9 ? from9[i] : null;
          return id === null || !KN ? null : know && id >= 0 ? was9.list[id] : KN.l.filter(function(k2) {
            return k2.id === id;
          })[0];
        }, hows = TB.list.map(function(x, i) {
          var o = was1(i);
          return know ? howKept(o && o.how ? o : null, whole0, x, od1) : howOf(whole0, x);
        }), lines9 = TB.list.map(function(x, i) {
          return was1(i);
        }).map(function(x) {
          return x && (x.line || know && x.forms) ? Object.assign({}, x.line ? { line: x.line } : null, know && x.forms ? { forms: x.forms } : null) : null;
        });
        var rowsOf9 = function(x, i) {
          var m9 = Object.assign({}, map0, { table: i, told: TB, head: null, count: count }, lines9[i] && lines9[i].line ? { line: lines9[i].line } : null);
          if (od1) {
            delete m9.old;
            delete m9.at;
            delete m9.line;
            if (lines9[i] && lines9[i].line) m9.line = lines9[i].line;
          }
          try {
            return anyRead(name, kind, [whole0], m9, true).rows;
          } catch (e) {
            if (!e || !e.unreadable) throw e;
            return 0;
          }
        };
        var spotOf = function(x, i) {
          var o = know && was1(i), p = o && (o.spot || o.box && [o.box[4], o.box[2], o.box[3]]);
          return p && (p[0] !== sr9(x.h) || p[1] !== x.c0) ? { spot: p } : null;
        };
        notes.tables = { at: TI, sure: TB.sure, h: ix9(whole0.indexOf(TI >= 0 && bestT.of.get(head0) || head0)), list: TB.list.map(function(x, i) {
          var o9 = Object.assign({ box: [sr9(x.r0), sr9(x.r1), x.c0, x.c1, sr9(x.h)], keys: howKeys(whole0, x), how: hows[i].how }, hows[i].odd.length ? { odd: hows[i].odd } : null, hows[i].file ? { file: hows[i].file } : null, spotOf(x, i), lines9[i]);
          if (i === TI) return Object.assign({ cell: lt(x.c0) + (lineOf0(whole0, x.h) + 1), names: notes.cols.map(function(c) {
            return c.label;
          }), rows: notes.rows }, o9);
          return Object.assign({ cell: lt(x.c0) + (lineOf0(whole0, x.h) + 1), names: labelsOf(whole0[x.h], x.c1 + 1).slice(x.c0), rows: rowsOf9(x, i) }, o9);
        }) };
        var sep9 = K9 || was9.list ? was9.sep : od1 ? bookOf(od1) ? null : "," : kind === "text" ? whole0.sep || "" : null, set9 = know ? was9.set : whole0.set;
        if (sep9 != null) notes.tables.sep = sep9;
        if (set9 && set9.length) notes.tables.set = set9;
        if (TI >= 0) {
          var b9 = TB.list[TI], by9 = map0 && map0.table != null || from9 && from9[TI] === KN.own && (kept8 && kept8.by || KN.held);
          out.source.table = { names: b9.names.slice(0, 60), beside: TB.list.filter(function(x) {
            return x !== b9 && x.names.length;
          }).map(function(x) {
            return x.names.slice(0, 60);
          }), c: [b9.c0, b9.c1], r: [ix9(b9.r0), ix9(b9.r1)], h: ix9(b9.h) };
          if (by9) out.source.table.by = 1;
          if (own9) Object.assign(out.source.table, as9());
        } else if (map0 && map0.table != null || kept9 && kept9.whole) out.source.table = { whole: 1 };
        if (notes.grid || od1 || map0 && map0.table != null && !file) out.source.tables = notes.tables;
      }
      if (KN) notes.met = { from: TB ? from9 : [], here: one9 !== null && one9 === KN.cur ? one9 : null, names: low9, own: map0 && map0.table != null ? TI >= 0 ? from9[TI] : null : KN.held || map0 && map0.still || KN.own === KN.cur && kept9 && kept9.by ? KN.own : null };
      if (map0 && map0.still) {
        kept9 = map0.still;
        own9 = null;
      }
      if (TI < 0 && kept9 && kept9.by && kept9.names && !(map0 && map0.table != null)) out.source.table = Object.assign({ names: own9 && !TB ? own9.map(function(q) {
        return q[0];
      }) : kept9.names, beside: kept9.beside || [], by: 1, away: kept9.away || 1 }, own9 ? as9() : kept9.as ? { as: kept9.as } : null);
      else if (TI < 0 && kept9 && kept9.whole && !(map0 && map0.table != null)) out.source.table = { whole: 1 };
      var line9 = best[hi], h9 = PR9 && TB ? whole0.indexOf(TI >= 0 && bestT.of.get(line9) || line9) : -1;
      if (h9 >= 0) line9 = line9.map(function(v, c) {
        var i = -1, w = pgLow(text(v));
        TB.list.forEach(function(x, j2) {
          if (x.h === h9 && c >= x.c0 && c <= x.c1) i = j2;
        });
        return i < 0 || !w ? v : ask.pgFile(PR9.tables.list[i], w) === w ? v : ask.pgFile(PR9.tables.list[i], w);
      });
      if (two) notes.line = lineKept(line9, !quiet && (two.few || asked && hi > 0));
      if (two && !(map && map.once) && (asked || hi !== two.was)) {
        var says = function(at, nt) {
          var x = { at: RH ? RH[at] : at, line: lineOf([best[at]])[0], names: nt.cols.map(function(c) {
            return c.label;
          }), rows: nt.rows, is: lineKept(best[at], two.few || at > 0) };
          if (kind !== "text") x.row = 1;
          if (nt.places) x.places = nt.places;
          return x;
        }, lines = [two.at].concat(two.others);
        notes.names = says(hi, notes);
        if (asked && lines.indexOf(hi) >= 0) {
          notes.names.others = [];
          lines.forEach(function(at) {
            if (at !== hi) try {
              notes.names.others.push(says(at, anyRead(name, kind, tables, Object.assign({}, map0, { head: RH ? RH[at] : at, once: 1 }), file).notes));
            } catch (e) {
              if (!e || !e.unreadable) throw e;
            }
          });
          if (!notes.names.others.length) delete notes.names.others;
          else if (!ac) notes.names.over = best.slice(0, hi + 1).map(function(r) {
            return r.map(function(c) {
              return c == null ? "" : String(c);
            });
          });
        }
        if (!notes.names.others && hi === two.was) delete notes.names;
      }
      if (two && !notes.names && !ac && !(map && (map.once || map.line)) && figured(head, best.slice(hi + 1, hi + 201), width)) notes.named = { at: hi, line: lineOf([best[hi]])[0], names: notes.cols.map(function(c) {
        return c.label;
      }), rows: notes.rows };
      if (notes.named && kind !== "text") notes.named.row = 1;
      if (notes.named && RH) notes.named.at = RH[hi];
      return { data: out, notes: notes };
    }
    return {
      pgStood: pgStood,
      byFile: byFile,
      tablesKnown: tablesKnown,
      tablesNow: tablesNow,
      pgBides: pgBides,
      readOnce: readOnce,
      leftOut: leftOut,
      signOf: signOf,
      toldIn: toldIn,
      named0: named0,
      flag: flag,
      blank: blank,
      stem: stem,
      A_KINDS: A_KINDS,
      totalWord: totalWord,
      rowsOut: rowsOut,
      saysNames: saysNames,
      colKind: colKind,
      mayDate: mayDate,
      rated: rated,
      kindOf: kindOf,
      namesAt: namesAt,
      wordAt: wordAt,
      wideOf: wideOf,
      figCols: figCols,
      twoHeads: twoHeads,
      linesOf: linesOf,
      sameLine: sameLine,
      kindOfForm: kindOfForm,
      keptIn: keptIn,
      isoOf: isoOf,
      sizeOf: sizeOf,
      sheetOnly: sheetOnly,
      anyRead: anyRead
    };
  }

  // packages/ground-reading/src/ingest.ts
  function readings(ask, cells, figures, tables) {
    var readFile = cells.readFile,
      forgetCells = cells.forgetCells,
      RULED = cells.RULED,
      Unreadable = cells.Unreadable,
      starts = cells.starts,
      OLD = cells.OLD,
      clean = cells.clean,
      delimiter = cells.delimiter,
      NOT_BOOK = cells.NOT_BOOK,
      NS = cells.NS,
      sheetNames = cells.sheetNames,
      beside = cells.beside,
      bookForms = cells.bookForms,
      strings = cells.strings,
      sheet = cells.sheet,
      isNum = cells.isNum,
      worn = cells.worn,
      listed = cells.listed,
      openDoc = cells.openDoc,
      OTHER = cells.OTHER, squeeze = figures.squeeze, MATCH = figures.MATCH, pgNamed = figures.pgNamed, keptIn = tables.keptIn;
    var PIECE = 4194304, STOP = null, CACHE = null, CACHE_T = null, STEP = null;
    function isBlob(x) {
      return typeof Blob !== "undefined" && x instanceof Blob;
    }
    function run(id, name, src, map) {
      if (isBlob(src)) return inParts(id, name, src, map);
      return Promise.resolve().then(function() {
        return readFile(name, src);
      }).then(function(f) {
        var r0 = ruledNow();
        if (src && src.length > READ_HERE) ask.did("readHere");
        var r = JOBS[id](name, f, map);
        ask.ruled(r0, ruledNow());
        return r;
      }).then(function(r) {
        forgetCells();
        return r;
      }, function(e) {
        forgetCells();
        throw e;
      });
    }
    var READ_HERE = 2097152;
    function ruledNow() {
      return { worked: RULED.worked, asked: RULED.asked };
    }
    function piece() {
      var n = +ask.piece();
      return n > 0 ? n : PIECE;
    }
    function halted() {
      var e = new Error("Reading was stopped. Nothing was changed.");
      e.unreadable = true;
      e.cancelled = true;
      return e;
    }
    function tell(s) {
      var f = STEP || NOWIN && NOWIN.here && NOWIN.say || ask.progress();
      if (typeof f === "function") try {
        f(s);
      } catch (e) {
      }
    }
    var BLOBS = typeof WeakMap !== "undefined" ? /* @__PURE__ */ new WeakMap() : null, BLOB_N = 0;
    function idOf(blob) {
      if (!BLOBS) return ++BLOB_N;
      var k = BLOBS.get(blob);
      if (!k) {
        k = ++BLOB_N;
        BLOBS.set(blob, k);
      }
      return k;
    }
    function interner() {
      var maps = [];
      return function(k, s) {
        if (typeof s !== "string") return s;
        var m = maps[k] || (maps[k] = /* @__PURE__ */ new Map()), v = m.get(s);
        if (v !== void 0) return v;
        v = s.length > 12 ? (" " + s).slice(1) : s;
        if (m.size < 2e4) m.set(v, v);
        return v;
      };
    }
    function lines(d) {
      var rows = [], row = [], cell = "", q = false, carry2 = "", keep = interner();
      var SPECIAL = new RegExp('["\\r\\n' + (d === "	" ? "\\t" : d === "|" ? "\\|" : d) + "]", "g");
      function put() {
        row.push(keep(row.length, cell));
        cell = "";
      }
      function brk(t) {
        for (var x = t.indexOf("\n"); x >= 0; x = t.indexOf("\n", x + 1)) (rows.gap || (rows.gap = [])).push(rows.length + 1);
        return t;
      }
      function endRow() {
        put();
        if (row.length > 1 || row[0] !== "") rows.push(row);
        else (rows.gap || (rows.gap = [])).push(rows.length);
        row = [];
      }
      rows.sep = d;
      function eat(s, last) {
        s = carry2 + s;
        carry2 = "";
        var n = s.length, lim = last ? n : n - 1, i = 0, j, m, c;
        while (i < lim) {
          if (q) {
            j = s.indexOf('"', i);
            if (j < 0 || j >= lim) {
              cell += brk(s.slice(i, lim));
              i = lim;
              break;
            }
            cell += brk(s.slice(i, j));
            if (j + 1 < n && s.charAt(j + 1) === '"') {
              cell += '"';
              i = j + 2;
            } else {
              q = false;
              i = j + 1;
            }
          } else {
            SPECIAL.lastIndex = i;
            m = SPECIAL.exec(s);
            j = m ? m.index : -1;
            if (j < 0 || j >= lim) {
              cell += s.slice(i, lim);
              i = lim;
              break;
            }
            cell += s.slice(i, j);
            c = s.charAt(j);
            i = j + 1;
            if (c === '"') q = true;
            else if (c === d) put();
            else {
              if (c === "\r" && i < n && s.charAt(i) === "\n") i++;
              endRow();
            }
          }
        }
        carry2 = s.slice(i);
      }
      return { push: function(s) {
        eat(s, false);
      }, end: function() {
        eat("", true);
        endRow();
        return rows;
      } };
    }
    function pieces(blob, from, each) {
      var size = blob.size, n = piece();
      function next(at) {
        if (STOP) return Promise.reject(halted());
        if (at >= size) return Promise.resolve();
        return blob.slice(at, Math.min(size, at + n)).arrayBuffer().then(function(buf) {
          var end = Math.min(size, at + n);
          each(new Uint8Array(buf), end >= size);
          tell({ phase: "read", done: end, total: size });
          return next(end);
        });
      }
      return next(from);
    }
    function whole(name, blob) {
      return blob.arrayBuffer().then(function(buf) {
        if (STOP) throw halted();
        tell({ phase: "read", done: blob.size, total: blob.size });
        return readFile(name, new Uint8Array(buf));
      });
    }
    var LONG = '<script type="application/json" id="sed-data">';
    function textParts(name, blob) {
      var size = blob.size;
      return blob.slice(0, Math.min(size, 65536)).arrayBuffer().then(function(buf) {
        var b = new Uint8Array(buf);
        if (size === 0) throw Unreadable("This file is empty.");
        if (starts(b, OLD)) return blob.arrayBuffer().then(function(all1) {
          return readFile(name, new Uint8Array(all1));
        });
        if (starts(b, [37, 80, 68, 70])) return readFile(name, b);
        var enc = "utf-8", skip = 0, fatal = true, i, n = Math.min(size, 2e3), odd = 0, even = 0;
        if (b[0] === 239 && b[1] === 187 && b[2] === 191) {
          skip = 3;
          fatal = false;
        } else if (b[0] === 255 && b[1] === 254) {
          enc = "utf-16le";
          skip = 2;
          fatal = false;
        } else if (b[0] === 254 && b[1] === 255) {
          enc = "utf-16be";
          skip = 2;
          fatal = false;
        } else if (n >= 4) {
          for (i = 0; i < n; i++) if (b[i] === 0) {
            if (i % 2) odd++;
            else even++;
          }
          if (odd * 10 > n * 3 && even * 10 < n) {
            enc = "utf-16le";
            fatal = false;
          } else if (even * 10 > n * 3 && odd * 10 < n) {
            enc = "utf-16be";
            fatal = false;
          }
        }
        var isJson = /\.json$/.test(name.toLowerCase());
        function pass(enc2, fatal2) {
          var dec = fatal2 ? new TextDecoder(enc2, { fatal: true, ignoreBOM: true }) : new TextDecoder(enc2), head = "", p = null, tail = "", go = "";
          function feed(t, last) {
            if (go) return;
            var look = (tail + t).toLowerCase();
            if (look.indexOf("<table") >= 0 || (tail + t).indexOf(LONG) >= 0) {
              go = "whole";
              return;
            }
            tail = (tail + t).slice(-LONG.length);
            if (!p) {
              head += t;
              if (head.length < 2e4 && !last) return;
              var start = clean(head.slice(0, 200)).slice(0, 1);
              if (isJson || start === "{" || start === "[" || /<html\b|<!doctype/i.test(head.slice(0, 2e3))) {
                go = "whole";
                return;
              }
              p = lines(delimiter(head));
              p.push(head);
              head = "";
              return;
            }
            p.push(t);
          }
          return pieces(blob, skip, function(bytes, last) {
            if (go) return;
            feed(dec.decode(bytes, { stream: !last }), last);
          }).then(function() {
            if (go) return go;
            if (!p) feed("", true);
            if (go) return go;
            return p.end();
          });
        }
        return pass(enc, fatal).then(null, function(e) {
          if (e && (e.cancelled || e.unreadable)) throw e;
          if (fatal && e instanceof TypeError) return pass("windows-1252", false);
          throw e;
        }).then(function(rows) {
          return rows === "whole" ? whole(name, blob) : ["text", [rows], {}];
        });
      });
    }
    function xlsxParts(blob) {
      if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
      var size = blob.size, from = Math.max(0, size - 66022), files = {}, done = 0;
      return blob.slice(from).arrayBuffer().then(function(buf) {
        var t = new Uint8Array(buf), v = new DataView(buf), end = -1, i;
        for (i = t.length - 22; i >= 0 && from + i >= size - 66e3; i--) if (v.getUint32(i, true) === 101010256) {
          end = i;
          break;
        }
        if (end < 0) throw 0;
        var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
        return blob.slice(at, from + end).arrayBuffer().then(function(cb) {
          var c = new DataView(cb), o = 0;
          for (i = 0; i < count; i++) {
            if (c.getUint32(o, true) !== 33639248) throw 0;
            var nameLen = c.getUint16(o + 28, true), nm = new TextDecoder("utf-8").decode(new Uint8Array(cb, o + 46, nameLen));
            files[nm] = { method: c.getUint16(o + 10, true), size: c.getUint32(o + 20, true), local: c.getUint32(o + 42, true) };
            o += 46 + nameLen + c.getUint16(o + 30, true) + c.getUint16(o + 32, true);
          }
        });
      }).then(null, function() {
        throw Unreadable(NOT_BOOK);
      }).then(function() {
        var total = 0;
        Object.keys(files).forEach(function(k) {
          total += files[k].size;
        });
        function open(nm, take) {
          var f = files[nm];
          return blob.slice(f.local, f.local + 30).arrayBuffer().then(function(h) {
            var hv = new DataView(h), start = f.local + 30 + hv.getUint16(26, true) + hv.getUint16(28, true), raw = blob.slice(start, start + f.size);
            if (f.method !== 0 && f.method !== 8) throw 0;
            var s = raw.stream().pipeThrough(new TransformStream({ transform: function(ch, ctl) {
              for (var n = piece(), o = 0, part; o < ch.length; o += n) {
                part = o || ch.length > n ? ch.subarray(o, o + n) : ch;
                done += part.length;
                tell({ phase: "read", done: Math.min(done, size), total: Math.max(total, 1) });
                ctl.enqueue(part);
              }
            } }));
            if (f.method === 8) s = s.pipeThrough(new DecompressionStream("deflate-raw"));
            var rd = s.getReader(), dec = new TextDecoder("utf-8");
            function pump() {
              return rd.read().then(function(r) {
                if (STOP) {
                  try {
                    rd.cancel();
                  } catch (e) {
                  }
                  throw halted();
                }
                if (r.done) {
                  take(dec.decode(), true);
                  return;
                }
                take(dec.decode(r.value, { stream: true }), false);
                return pump();
              });
            }
            return pump();
          });
        }
        function text(nm) {
          var out = [];
          return open(nm, function(t) {
            out.push(t);
          }).then(function() {
            return out.join("");
          });
        }
        function each(nm, tag, read) {
          var buf = "", END = new RegExp("</" + NS + tag + ">$");
          function cut(last) {
            if (last) {
              if (buf) read(buf);
              buf = "";
              return;
            }
            var k = buf.length, at = -1;
            while ((k = buf.lastIndexOf(tag + ">", k - 1)) >= 0) {
              if (END.test(buf.slice(Math.max(0, k - 40), k + tag.length + 1))) {
                at = k + tag.length + 1;
                break;
              }
              if (k === 0) break;
            }
            if (at > 0) {
              read(buf.slice(0, at));
              buf = buf.slice(at);
            }
          }
          return open(nm, function(t, last) {
            buf += t;
            if (buf.length >= piece() || last) cut(last);
          });
        }
        var SHEET = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names2 = Object.keys(files).filter(function(n) {
          return SHEET.test(n);
        }).sort(function(x, y) {
          return SHEET.exec(x)[1] - SHEET.exec(y)[1];
        });
        if (!names2.length) throw Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it.");
        function titles() {
          if (!files["xl/workbook.xml"]) return Promise.resolve({});
          return Promise.all([text("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? text("xl/_rels/workbook.xml.rels") : ""]).then(function(x) {
            return sheetNames(x[0], x[1]);
          }).then(null, function() {
            return {};
          });
        }
        var shared = [], tables2 = [], bs = {}, fm = null;
        return beside(names2, function(n) {
          return !!files[n];
        }, text).then(function(x) {
          bs = x;
          return bookForms(files, text);
        }).then(function(x) {
          fm = x;
        }).then(function() {
          return files["xl/sharedStrings.xml"] ? each("xl/sharedStrings.xml", "si", function(xml) {
            var got = strings(xml);
            for (var i = 0; i < got.length; i++) shared.push(got[i]);
          }) : null;
        }).then(function() {
          var k = 0;
          function next() {
            if (k >= names2.length) return Promise.resolve();
            var rows = [], keep = interner();
            tables2.push(rows);
            rows.fx = [];
            rows.dy = [];
            rows.no = [];
            rows.wk = {};
            rows.mg = [];
            return each(names2[k++], "row", function(xml) {
              var had = Object.keys(rows.nf = rows.nf || {}), got = sheet(xml, shared, true, fm, rows.nf, rows.no.length ? rows.no[rows.no.length - 1] : -1), base = rows.length, q;
              Object.keys(rows.nf).forEach(function(c) {
                var x = rows.nf[c].x, mine;
                if (had.indexOf(c) >= 0 || rows.nf[c].k.charAt(0) !== "p" || !base) return;
                mine = Array.from(x);
                x.clear();
                for (q = 0; q < base; q++) if (isNum(rows[q][c])) x.set(rows[q], "");
                mine.forEach(function(e) {
                  x.set(e[0], e[1]);
                });
              });
              rows.tm = rows.tm || {};
              Object.keys(got.tm).forEach(function(c) {
                rows.tm[c] = (rows.tm[c] || 0) + got.tm[c];
              });
              rows.hidR = (rows.hidR || 0) + got.hidR;
              rows.hidC = (rows.hidC || []).concat(got.hidC);
              for (q = 0; q < got.mg.length; q++) rows.mg.push(got.mg[q]);
              for (q = 0; q < (got.no || []).length; q++) rows.no.push(got.no[q]);
              for (q = 0; q < got.fx.length; q++) {
                got.fx[q][0] += base;
                rows.fx.push(got.fx[q]);
              }
              for (q = 0; q < (got.dy || []).length; q++) {
                got.dy[q][0] += base;
                rows.dy.push(got.dy[q]);
              }
              Object.keys(got.wk).forEach(function(c) {
                for (q = 0; q < got.wk[c].length; q += 2) worn(rows.wk, c, got.wk[c][q] + base, got.wk[c][q + 1]);
              });
              got.forEach(function(r) {
                for (var c = 0; c < r.length; c++) if (typeof r[c] === "string") r[c] = keep(c, r[c]);
                rows.push(r);
              });
            }).then(next);
          }
          return next();
        }).then(titles).then(function(by) {
          return ["xlsx", listed(names2, tables2, by, bs), {}];
        }).then(null, function(e) {
          throw e && e.unreadable ? e : Unreadable(NOT_BOOK);
        });
      });
    }
    function fileParts(name, blob) {
      if (blob.size === 0) return Promise.reject(Unreadable("This file is empty."));
      return blob.slice(0, 90).arrayBuffer().then(function(b) {
        if (openDoc(new Uint8Array(b))) throw Unreadable(OTHER);
        return starts(new Uint8Array(b), [80, 75]) ? xlsxParts(blob) : textParts(name, blob);
      });
    }
    function here(id, name, blob, map, key) {
      if (CACHE_T) {
        ask.unafter(CACHE_T);
        CACHE_T = null;
      }
      STOP = null;
      var got = map && map.kept ? Promise.resolve(keptIn(map.kept)) : CACHE && CACHE.key === key ? Promise.resolve(CACHE.f) : (CACHE = null, fileParts(name, blob).then(function(f) {
        CACHE = { key: key, f: f };
        return f;
      }));
      return got.then(function(f) {
        tell({ phase: "build" });
        return JOBS[id](name, f, map);
      }).then(function(r) {
        forgetSoon();
        forgetCells();
        return r;
      }, function(e) {
        forgetSoon();
        forgetCells();
        throw e;
      });
    }
    function forgetSoon() {
      if (CACHE_T) ask.unafter(CACHE_T);
      CACHE_T = ask.after(function() {
        CACHE = null;
        CACHE_T = null;
      }, 12e4);
    }
    var W = null, W_T = null, WHERE = "";
    function plainErr(e) {
      return { message: e && e.message ? e.message : String(e), name: e && e.name || "", unreadable: !!(e && e.unreadable), cancelled: !!(e && e.cancelled), match: e && e.match || null };
    }
    function fromErr(o) {
      var e = new Error(o.message);
      e.unreadable = o.unreadable;
      if (o.cancelled) e.cancelled = true;
      if (o.match) e.match = o.match;
      if (o.name === "RangeError") e.name = "RangeError";
      return e;
    }
    function worker() {
      if (W === false || ask.alone()) return Promise.resolve(null);
      if (W) return Promise.resolve(W);
      return new Promise(function(ok) {
        var w, url, settled = false;
        function no() {
          if (settled) return;
          settled = true;
          try {
            if (w) w.terminate();
          } catch (e) {
          }
          try {
            if (url) ask.worker.drop(url);
          } catch (e) {
          }
          W = false;
          ok(null);
        }
        if (!ask.worker.can()) {
          no();
          return;
        }
        try {
          url = ask.worker.text();
          w = ask.worker.start(url);
        } catch (e) {
          no();
          return;
        }
        var t = ask.after(no, 5e3);
        w.onmessage = function(ev) {
          if (settled || !ev.data || !ev.data.ready) return;
          settled = true;
          ask.unafter(t);
          W = { w: w, url: url, job: null };
          w.onmessage = heard;
          w.onerror = broke;
          ok(W);
        };
        w.onerror = function() {
          ask.unafter(t);
          no();
        };
      });
    }
    function heard(ev) {
      var q = W && W.job, m = ev.data || {};
      if (!q) return;
      if (m.step) {
        if (typeof q.say === "function") try {
          q.say(m.step);
        } catch (e) {
        }
        else tell(m.step);
        return;
      }
      W.job = null;
      idleSoon();
      if (m.error) q.no(fromErr(m.error));
      else {
        if (m.ruled) ask.ruled(m.ruled[0], m.ruled[1]);
        var got = m.done;
        if (got && m.match) Object.defineProperty(got, "match", { value: m.match, enumerable: false });
        q.ok(got);
      }
    }
    function broke(ev) {
      var q = W && W.job, m = ev && ev.message ? String(ev.message) : "";
      try {
        W.w.terminate();
        ask.worker.drop(W.url);
      } catch (e2) {
      }
      W = null;
      if (q) {
        var e = new Error("The reader stopped while reading this file" + (m ? " (" + m + ")" : "") + ": it is too large for the memory of this device.");
        e.name = "RangeError";
        q.no(e);
      }
    }
    function idleSoon() {
      if (W_T) ask.unafter(W_T);
      W_T = ask.after(function() {
        if (W && !W.job) {
          try {
            W.w.terminate();
            ask.worker.drop(W.url);
          } catch (e) {
          }
          W = null;
        }
      }, 12e4);
    }
    var LINE = [], NOWIN = null;
    function inParts(id, name, blob, map) {
      return new Promise(function(ok, no) {
        var q = { id: id, name: name, blob: blob, map: map, say: ask.progress(), off: false };
        q.ok = function(r) {
          turned(q);
          ok(r);
        };
        q.no = function(e) {
          turned(q);
          no(e);
        };
        LINE.push(q);
        nextIn();
      });
    }
    function turned(q) {
      if (NOWIN === q) {
        NOWIN = null;
        ask.after(nextIn, 0);
      }
    }
    function nextIn() {
      if (NOWIN || !LINE.length) return;
      var q = NOWIN = LINE.shift();
      worker().then(function(w) {
        if (q.off) return;
        WHERE = w ? "worker" : "page";
        if (!w) {
          var r0 = ruledNow();
          q.here = true;
          if (q.blob.size > READ_HERE) ask.did("readHere");
          here(q.id, q.name, q.blob, q.map, idOf(q.blob)).then(function(r) {
            ask.ruled(r0, ruledNow());
            return r;
          }).then(q.ok, q.no);
          return;
        }
        if (W_T) {
          ask.unafter(W_T);
          W_T = null;
        }
        w.job = q;
        w.w.postMessage({ id: q.id, name: q.name, blob: q.blob, map: q.map || null, piece: piece(), key: idOf(q.blob) });
      }).then(null, function(e) {
        if (W) W.job = null;
        q.no(e);
      });
    }
    function stop(who) {
      LINE.filter(function(q2) {
        return !!who && q2.say === who;
      }).forEach(function(q2) {
        LINE.splice(LINE.indexOf(q2), 1);
        q2.no(halted());
      });
      var q = NOWIN;
      if (who && (!q || q.say !== who)) return;
      STOP = true;
      if (!q || q.here) return;
      q.off = true;
      if (W && W.job === q) {
        W.job = null;
        try {
          W.w.terminate();
          ask.worker.drop(W.url);
        } catch (e) {
        }
        W = null;
      }
      q.no(halted());
    }
    function serve(post, now) {
      STEP = /* @__PURE__ */ (function() {
        var last = 0;
        return function(s) {
          var n = now();
          if (s.phase === "read" && s.done < s.total && n - last < 120) return;
          last = n;
          post({ step: s });
        };
      })();
      return function(ev) {
        var q = ev.data || {};
        if (q.piece) PIECE = q.piece;
        var r0 = ruledNow();
        here(q.id, q.name, q.blob, q.map, q.key).then(function(got) {
          post({ done: got, match: got && got.match || null, ruled: [r0, ruledNow()] });
        }, function(e) {
          post({ error: plainErr(e) });
        });
      };
    }
    function where() {
      return WHERE;
    }
    function readTables(name, src) {
      return isBlob(src) ? (STOP = null, fileParts(name, src)) : Promise.resolve().then(function() {
        return readFile(name, src);
      });
    }
    function mapped(map, fn) {
      var m = null, k;
      if (map && typeof map === "object") {
        m = {};
        for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) m[squeeze(String(k))] = String(map[k] || "");
      }
      MATCH.told = m;
      MATCH.seen = null;
      try {
        var got = fn();
        if (got && MATCH.seen) Object.defineProperty(got, "match", { value: MATCH.seen, enumerable: false });
        return got;
      } finally {
        MATCH.told = null;
      }
    }
    var JOBS = {};
    function job(id, fn) {
      JOBS[id] = fn;
      return function(name, src, map) {
        return run(id, name, src, map).then(cellNames);
      };
    }
    function cellNames(got) {
      (Array.isArray(got) ? got : [got]).forEach(function(o) {
        if (o && o.data && o.notes && o.notes.grid) pgNamed(o.data, o.notes.grid);
        else if (o && o.data && o.data.dims && !o.data.face) o.data.face = {};
      });
      return got;
    }
    return { tell: tell, inParts: inParts, stop: stop, where: where, serve: serve, readTables: readTables, mapped: mapped, JOBS: JOBS, job: job, cellNames: cellNames };
  }
  function fileReader(ask) {
    var tell = function(step) { return parts.tell(step) };
    var later = {}, cells = fileCells(later), figures = fileFigures(ask, cells, later), tables = fileTables(ask, cells, figures, tell), parts = readings(ask, cells, figures, tables);
    later.currencyOf = figures.currencyOf;
    later.wideOf = tables.wideOf;
    later.wordAt = tables.wordAt;
    later.figCols = tables.figCols;
    later.sizeOf = tables.sizeOf;
    later.signOf = tables.signOf;
    later.linesOf = tables.linesOf;
    return Object.assign({}, Object.assign({}, cells, figures), tables, parts);
  }

  // packages/ground-values/src/ingest-record-newer-file.ts
  function recordNewerFile(ask) {
    var has = ask.has, pgLow = ask.pgLow, tablesKnown = ask.tablesKnown, byFile = ask.byFile, faceWays = ask.faceWays, faceKept = ask.faceKept, pgBides = ask.pgBides, JOBS = ask.JOBS, inParts = ask.inParts, keptIn = ask.keptIn, forgetCells = ask.forgetCells, cellNames = ask.cellNames, isoOf = ask.isoOf, PLAIN = ask.PLAIN, namesAt = ask.namesAt, kindOfForm = ask.kindOfForm, pgStood = ask.pgStood, A_KINDS = ask.A_KINDS, plainIn = ask.plainIn, pgCalled = ask.pgCalled, bookOf = ask.bookOf, faceSet = ask.faceSet, coinSaid = ask.coinSaid, unitsOf = ask.unitsOf, number = ask.number, coinWord = ask.coinWord, coinsOf = ask.coinsOf, bare1 = ask.bare1, coinIn = ask.coinIn, figure = ask.figure, clean = ask.clean, unitIn = ask.unitIn, decs = ask.decs, isNum = ask.isNum, I_MON3 = ask.I_MON3, faces = ask.faces, kept0 = ask.kept0, european = ask.european, signIn = ask.signIn, unitAt = ask.unitAt, entire = ask.entire, named0 = ask.named0, text = ask.text, toldIn = ask.toldIn, ownFig = ask.ownFig, colKind = ask.colKind, dayFirst = ask.dayFirst, month = ask.month, ownSlot = ask.ownSlot, ownDays = ask.ownDays, mayDate = ask.mayDate, slot = ask.slot, Unreadable = ask.Unreadable;
    function pgPer(d) {
      var p = d && d.look && d.look.per;
      return p && typeof p === "object" ? p : {};
    }
    function pgBare(d) {
      var p = pgPer(d), av = d && d.avg || [], l = av.filter(function(k) {
        return !(has(p, k) && p[k] & 1);
      }), o;
      if (l.length === av.length) return d;
      o = Object.assign({}, d);
      if (l.length) o.avg = l;
      else delete o.avg;
      return o;
    }
    function pgNoted(d) {
      var p = pgPer(d), av = d.avg || [], is = function(k) {
        return has(p, k) && p[k] & 1;
      }, on = function(k) {
        return is(k) && av.indexOf(k) < 0 && !(has(d.kinds || {}, d.labels[k]) && !(p[k] & 2));
      }, P1;
      if (d.sums.some(function(k) {
        return is(k) && !on(k);
      })) {
        P1 = Object.assign({}, p);
        d.sums.forEach(function(k) {
          if (is(k) && !on(k)) {
            if (p[k] & 2) P1[k] = 2;
            else delete P1[k];
          }
        });
        d.look = Object.assign({}, d.look, { per: P1 });
        if (!Object.keys(P1).length) delete d.look.per;
        if (!Object.keys(d.look).length) delete d.look;
      }
      if (d.sums.some(on)) d.avg = d.sums.filter(function(k) {
        return on(k) || av.indexOf(k) >= 0;
      });
      return d;
    }
    var CHOSEN = ["avg", "was", "face", "lost", "kinds", "waits", "alias"], READING = ["cols", "sums", "labels", "month", "said", "told"].concat(CHOSEN);
    var IN_LOOK = ["tot", "per"];
    function pgPerWorn(look) {
      var p = (look || {}).per || {}, w = (look || {}).wear || {}, o = {};
      Object.keys(p).forEach(function(k) {
        if (p[k] & 1 && has(w, k)) o[k] = w[k];
      });
      return o;
    }
    function pgLookOf(look, mine) {
      var l = Object.assign({}, look), w = Object.assign({}, l.wear);
      Object.keys(pgPerWorn(look)).forEach(function(k) {
        delete w[k];
      });
      Object.assign(w, pgPerWorn(mine));
      if (Object.keys(w).length) l.wear = w;
      else delete l.wear;
      IN_LOOK.forEach(function(f) {
        if ((mine || {})[f]) l[f] = mine[f];
        else delete l[f];
      });
      return Object.keys(l).length ? l : null;
    }
    function pgRaw(x, t) {
      var l = pgLow(t), m;
      return x.keys.indexOf(l) >= 0 ? l : (m = l.replace(/ \d+$/, "")) !== l && x.keys.indexOf(m) >= 0 ? m : null;
    }
    function pgFile(x, w) {
      return x.file && has(x.file, w) ? x.file[w] : w;
    }
    function pgTurn(old, k, e0) {
      old = pgBare(old);
      var src = old.source || {}, T = src.tables || {}, L = T.list || [], at = L.length ? T.at : -1, gone = src.table && src.table.away === 1, S = old.sheet || {}, ap = (old.apart || []).slice(), o = Object.assign({}, old), e = e0 || null, E;
      if (!e0 && L.length && k === at && !(at < 0 && gone)) return { d: old };
      var KN = tablesKnown(old);
      var on = function(x, i) {
        return [i, x.names.map(function(n) {
          var w = pgRaw(x, n);
          return w === null || w.charAt(0) === "#" ? null : [pgFile(x, w), w, pgLow(n)];
        }).filter(Boolean)];
      };
      var row = Array.isArray(S.at) ? S.at[T.h] : T.h, one = at < 0 && (gone || !L.length), H = (old.cols || []).map(function(c) {
        return pgLow(old.labels[c]);
      }), id = one ? KN.cur !== null ? KN.cur : L.length ? KN.own : null : at, N1 = L.length && src.table ? src.table.names : H;
      if (one && id === null) {
        id = -2 - (old.knew || []).length;
        o.knew = (old.knew || []).concat([{ names: N1, file: N1.map(function(w) {
          return byFile(old.alias, w);
        }) }]);
      }
      E = { on: one ? [[id, N1.map(function(w) {
        return [byFile(old.alias, w), w, w];
      })]] : at >= 0 ? [on(L[at], at)] : L.map(function(x, i) {
        return x.box && x.box[4] === row ? on(x, i) : null;
      }).filter(Boolean), table: one ? { names: N1, beside: [] } : src.table, dims: {} };
      if (at < 0 && !one) E.whole = 1;
      if (src.line && !src.names) E.line = src.line;
      READING.forEach(function(f) {
        if (old[f] != null) E[f] = old[f];
      });
      E.face = faceWays(old);
      Object.keys(old.dims || {}).forEach(function(c) {
        E.dims[c] = [];
        faceKept(E.face, c, old, null);
      });
      ap = ap.filter(function(q) {
        var mine = e0 ? q === e0 : k < 0 ? !!q.whole : !q.whole && q.on[0][0] === k;
        if (mine && !e) e = q;
        return !mine;
      });
      ap.push(E);
      o.given = keysGiven(old);
      o.apart = ap;
      var l9 = pgLookOf(null, old.look), l8 = pgLookOf(old.look, e && e.look);
      if (l9) E.look = l9;
      if (l8) o.look = l8;
      else delete o.look;
      CHOSEN.forEach(function(f) {
        delete o[f];
      });
      o.source = Object.assign({}, old.source, L.length ? { tables: Object.assign({}, T, { at: e0 ? -1 : k }) } : null);
      delete o.source.table;
      if (!e || e.blank) {
        o.face = {};
        o.dims = {};
        Object.keys(old.dims || {}).forEach(function(c) {
          o.dims[c] = [];
        });
        return { d: o, first: true };
      }
      READING.concat(["dims"]).forEach(function(f) {
        if (e[f] != null) o[f] = e[f];
        else delete o[f];
      });
      if (e.table) o.source.table = e.table;
      var to = [], N = {}, A = {}, B = o.alias || {};
      e.on.forEach(function(q) {
        var x = L[q[0]];
        if (x) q[1].forEach(function(w) {
          x.names.forEach(function(t) {
            var r = pgRaw(x, t);
            if (r === null || pgFile(x, r) !== w[0] || has(N, w[2])) return;
            N[w[2]] = t;
            if (pgLow(t) !== w[2]) to.push([w[2], t, t]);
            if (r !== w[1] && w[1] === w[0]) A[w[2]] = t;
          });
        });
      });
      if (to.length) {
        Object.keys(B).forEach(function(f) {
          var l = pgLow(B[f]);
          if (!has(A, f)) A[f] = has(N, l) ? N[l] : B[f];
        });
        o = calledSo(o, to);
        if (o.source.table && o.source.table.names && L[k]) {
          var as = {}, t9 = o.source.table = Object.assign({}, o.source.table, { names: L[k].keys, as: as });
          L[k].names.forEach(function(n) {
            var w = pgRaw(L[k], n);
            if (w !== null && w !== pgLow(n)) as[w] = n;
          });
          if (!Object.keys(as).length) delete t9.as;
        }
        if (Object.keys(A).length) o.alias = A;
        else delete o.alias;
      }
      return { d: o, first: false };
    }
    function pgOthers(d) {
      var T = ((d || {}).source || {}).tables || {}, L = T.list || [], out = [], KN = d && tablesKnown(d), add = function(id, k, e) {
        var o = pgTurn(d, k, e), x = o.d, b = pgBides(x, true), z = b[b.length - 1], w = k < 0 && !e;
        if (o.first) z = b[b.length - 1] = { table: w ? { whole: 1 } : z.table, heads: w ? [] : KN.l.filter(function(k2) {
          return k2.id === id;
        })[0].names, stood: {}, sheet: z.sheet };
        z.known = { l: KN.l, own: KN.own, held: KN.held, cur: w ? null : id };
        out.push({ whole: w ? 1 : 0, id: w ? null : id, k: k, e: e ? (d.apart || []).indexOf(e) : -1, blank: e && e.blank ? e : null, kinds: x.kinds, line: k >= 0 ? L[k].line : e && e.line, bides: b });
      };
      if (d && !((d.source || {}).table || {}).whole) {
        if (T.at >= 0) L.forEach(function(x, i) {
          if (i !== T.at) add(i, i);
        });
        (d.apart || []).forEach(function(e) {
          if (!e.whole && e.on[0][0] < 0) add(e.on[0][0], -1, e);
        });
        KN.l.forEach(function(k) {
          if (k.id < 0 && k.id !== KN.cur && !out.some(function(x) {
            return x.id === k.id;
          })) add(k.id, -1, { blank: 1, on: [[k.id, []]], line: k.line });
        });
        if (out.length) add(null, -1);
      }
      return out;
    }
    function pgSleep(d) {
      var out = {};
      (d.apart || []).forEach(function(e) {
        var l = e.lost || {}, g = Object.keys(e.dims || {});
        e.cols.forEach(function(c) {
          var s = (e.sums || []).indexOf(c) >= 0, q = s ? e.sums : g;
          if (c !== "month") out[c] = out[c] || { n: String(e.labels[c]), k: s ? "sum" : "dim", a: q[q.indexOf(c) - 1] || "" };
        });
        Object.keys(l).forEach(function(c) {
          out[c] = out[c] || { n: l[c].n, k: l[c].k, a: l[c].a };
        });
      });
      return out;
    }
    function pgCounted(old, k, big, adds) {
      var now = old, TN = pgTurn(old, k), src = old.source || {}, s = old.sheet || {}, T = src.tables, at = T.at, want = T.list[k], rows = old.typed, name = src.file || "Figures.csv";
      old = TN.d;
      var map = { table: k, kinds: old.kinds, count: old.counted === 1, bides: TN.first ? [] : pgBides(old), kept: { rows: rows, at: Array.isArray(s.at) && s.at.length === rows.length ? s.at : null, wr: s.wr, nf: s.nf, mg: s.mg, fm: (s.fm || []).map(function(q) {
        return [q[0], q[1]];
      }), tables: T } };
      if (adds) map.adds = adds;
      if (src.again) map.again = src.again;
      if (want && want.line) map.line = want.line;
      return (big ? inParts("counted", name, new Blob(["-"]), map) : Promise.resolve().then(function() {
        var r = JOBS.counted(name, keptIn(map.kept), map);
        forgetCells();
        return r;
      })).then(function(got) {
        if (src.sheet) got.data.source.sheet = src.sheet;
        cellNames(got);
        var nt = got.notes, G = nt.grid, d = pgAlign(old, got.data, false, nt).data, N = got.data.source, was = src.names ? null : src.line, W = rows, days = [];
        if (TN.first) delete d.lost;
        d.title = old.title;
        var hr = Array.isArray(s.at) ? s.at[nt.tables.h] : nt.tables.h;
        nt.tables.list.forEach(function(x, i) {
          if (x.file && (k < 0 ? x.box[4] === hr : i === k)) Object.keys(x.file).forEach(function(w) {
            var n = x.names.filter(function(t) {
              return pgRaw(x, t) === w;
            })[0], l = pgLow(x.file[w]);
            if (n && !has(d.alias || {}, l)) (d.alias = Object.assign({}, d.alias))[l] = n;
          });
        });
        d.sheet = old.sheet;
        d.source = Object.assign({}, src, { rows: N.rows, tables: N.tables || nt.tables });
        ["table", "under", "head", "fresh", "missing", "names", "line", "wear"].forEach(function(x) {
          delete d.source[x];
        });
        if (adds) d.source.adds = adds;
        else delete d.source.adds;
        if (N.table) d.source.table = N.table;
        if (N.under) d.source.under = N.under;
        if (N.again) d.source.again = N.again;
        d.source.tables = Object.assign({}, d.source.tables, { list: d.source.tables.list.map(function(x, i) {
          x = Object.assign({}, x);
          if (i === at) {
            if (was) x.line = was;
            else delete x.line;
            delete x.forms;
            Object.keys(now.forms || {}).forEach(function(c) {
              (x.forms = x.forms || {})[pgLow(now.labels[c])] = now.forms[c];
            });
          }
          return x;
        }) });
        if (want && want.forms) d.sums.forEach(function(c) {
          var f = want.forms[pgLow(d.labels[c])], n = (d.forms || {})[c];
          if (f && !(d.mixed || {})[c] && (n ? n.k === f.k && n.cur === f.cur : f.k !== "pct")) (d.forms = d.forms || {})[c] = f;
        });
        T.list.forEach(function(x) {
          x.keys.forEach(function(w, i) {
            var c = x.box[2] + i;
            if (days.indexOf(c) < 0 && (x.how["^"] || []).concat(x.how[w] || []).some(function(z) {
              return /^(day|day time|month|year|pct .*)$/.test(z);
            })) days.push(c);
          });
        });
        var same = function(a, b) {
          var day = function(t) {
            return isoOf(t) || /^[0-9]{4}(-[0-9]{2})?$/.test(t);
          }, p = /%$/;
          return p.test(a) !== p.test(b) ? PLAIN.test(p.test(a) ? b : a) : !!day(a) && !!day(b);
        }, gf = null, nf = null;
        if (G && G.rows.length === rows.length) G.rows.forEach(function(g, i) {
          days.forEach(function(c) {
            var a = rows[i][c], b = g[c], n;
            if (a === b || !a || !b || !same(a, b)) return;
            if (W === rows) W = rows.slice();
            if (W[i] === rows[i]) W[i] = rows[i].slice();
            W[i][c] = b;
            if (!/%$/.test(a + b) && !/%$/.test(a)) return;
            if (!gf) {
              gf = /* @__PURE__ */ new Map();
              (G.nf || []).forEach(function(q) {
                gf.set(q[0] * 16384 + q[1], q);
              });
              nf = /* @__PURE__ */ new Map();
              (s.nf || []).forEach(function(q) {
                nf.set(q[0] * 16384 + q[1], q);
              });
            }
            n = G.at[i] * 16384 + c;
            var of = function(l) {
              var q = (l || []).filter(function(x) {
                return x[0] === c;
              })[0];
              return q && q[1] && q[1].nf || 0;
            }, wears = gf.has(n) ? gf.get(n)[2] || 0 : of(G.wr);
            if (JSON.stringify(wears) === JSON.stringify(of(s.wr))) nf["delete"](n);
            else nf.set(n, [G.at[i], c, wears]);
          });
        });
        if (nf) {
          d.sheet = Object.assign({}, s, { nf: Array.from(nf.values()), pc: 1 });
          if (!nf.size) delete d.sheet.nf;
        }
        d.typed = W;
        if (nt.tables.h !== namesAt(W.slice(0, 25))) d.source.head = nt.tables.h;
        var wr = (s.wr || []).map(function(q) {
          var f = q[1] && q[1].nf;
          return f && T.list.some(function(x) {
            var w = x.keys[q[0] - x.box[2]];
            return w && (x.how[w] || []).indexOf(kindOfForm(f)) >= 0;
          }) ? q : (G && G.wr || []).filter(function(g) {
            return g[0] === q[0];
          })[0];
        }).filter(Boolean);
        var we = src.whole && wr.length && ask.sources() ? ask.sources().worn(Object.assign({}, d, { sheet: { wr: wr } })) : null;
        if (we) d.source.wear = we;
        return { data: d, notes: nt };
      });
    }
    function pgKind(d, k) {
      return k === "month" ? "month" : d.sums.indexOf(k) >= 0 ? "sum" : "dim";
    }
    function pgWent(old, was, now, at) {
      var out = { went: {} };
      now.forEach(function(t, j) {
        var c = at(j), k;
        if (c >= was.length) return;
        out.went[pgLow(was[c])] = t;
        k = was[c] !== t ? old.cols.filter(function(x) {
          return old.labels[x] === was[c];
        })[0] : null;
        if (k) (out.moved = out.moved || {})[k] = t;
      });
      return out;
    }
    function pgWhere(old) {
      var W = old.went, M = old.moved || {}, L = {};
      (old.cols || []).forEach(function(k) {
        L[pgLow((old.labels || {})[k])] = M[k] || (old.labels || {})[k];
      });
      return function(t) {
        var l = pgLow(t), O = W || L;
        return has(O, l) ? O[l] : null;
      };
    }
    function pgKept(map) {
      var od = map && map.old, B = (map && map.bides || []).filter(function(t) {
        return t && t.stood;
      })[0], stood = od ? pgStood(od) : B && B.stood || {}, W = (od || map || {}).went, out = { force: {}, mine: {}, there: {}, waits: {}, other: {} };
      var now = od || W ? pgWhere(od || map) : B ? function(t) {
        return has(stood, pgLow(t)) ? t : null;
      } : function(t) {
        return t;
      }, each = function(o, fn) {
        if (o && typeof o === "object") Object.keys(o).forEach(function(t) {
          if (A_KINDS[o[t]]) fn(t, pgLow(t), o[t]);
        });
      };
      Object.keys(W ? {} : stood).forEach(function(t) {
        out.there[t] = 1;
      });
      Object.keys(W || {}).forEach(function(t) {
        out.there[pgLow(W[t])] = 1;
      });
      each(od ? od.kinds : map && map.kinds, function(t, l, k) {
        var n = now(t);
        if (n === null) out.waits[l] = k;
        else {
          out.force[pgLow(n)] = k;
          out.mine[pgLow(n)] = 1;
        }
      });
      each(od ? od.waits : B && B.waits, function(t, l, k) {
        if (!out.waits[l]) out.waits[l] = k;
      });
      if (od) each(map.kinds, function(t, l, k) {
        var w = out.force[l] || !out.there[l] && out.waits[l];
        if (w && w !== k) out.other[l] = 1;
        out.force[l] = k;
      });
      var AL = (od ? od.alias : B && B.alias) || {}, KN = {};
      each(od ? od.kinds : map && map.kinds, function(t, l, k) {
        KN[l] = k;
      });
      Object.keys(AL).forEach(function(f) {
        var k = KN[pgLow(AL[f])];
        if (k && !out.waits[f] && !((od || W || map && map.kept) && now(AL[f]) !== null)) out.waits[f] = k;
      });
      return out;
    }
    function pgChose(data, old, now) {
      var by = {}, K = {}, W = {}, H = {}, mine = {}, was = {}, at = pgWhere(old), sheet = old.went || old.moved, A = old.alias || {}, late = [];
      now = now || {};
      data.cols.forEach(function(k) {
        by[pgLow(data.labels[k])] = data.labels[k];
      });
      Object.keys(now).forEach(function(t) {
        if (!has(by, pgLow(t))) by[pgLow(t)] = t;
      });
      Object.keys(old.went || {}).forEach(function(t) {
        mine[pgLow(old.went[t])] = 1;
      });
      (old.cols || []).forEach(function(k) {
        var t = old.labels[k], n = !sheet && data.cols.indexOf(k) >= 0 ? data.labels[k] : at(t);
        was[pgLow(t)] = n;
        if (n !== null) mine[pgLow(n)] = 1;
      });
      var led = function(t) {
        var l = pgLow(t), n = has(was, l) ? was[l] : at(t), h = n === null ? t : n, to = n === null && mine[l] ? void 0 : by[pgLow(h)];
        return { h: h, to: to, more: to !== void 0 && old.went ? [] : Object.keys(A).filter(function(f) {
          return pgLow(A[f]) === l && has(by, f) && !mine[f];
        }).map(function(f) {
          return by[f];
        }) };
      }, put = function(h, k) {
        if (!has(K, h)) K[h] = has(now, h) ? now[h] : k;
      }, wait = function(h, k) {
        if (!has(by, pgLow(h)) && !has(K, h)) K[h] = k;
        else if (!has(W, h)) W[h] = k;
      };
      [old.kinds, old.waits].forEach(function(o, away) {
        var last = {};
        Object.keys(o || {}).forEach(function(t) {
          last[pgLow(t)] = t;
        });
        Object.keys(o || {}).forEach(function(t) {
          if (last[pgLow(t)] !== t) return;
          var q = away ? { h: t, to: mine[pgLow(t)] ? void 0 : by[pgLow(t)], more: [] } : led(t);
          if (q.to !== void 0) put(q.to, o[t]);
          late.push([q, t, o[t], away]);
        });
      });
      late.forEach(function(x) {
        var q = x[0];
        q.more.forEach(function(h) {
          put(h, x[2]);
        });
        if (q.to !== void 0 || q.more.length) return;
        wait(q.h, x[2]);
        if (!x[3] && has(by, pgLow(q.h))) Object.keys(A).forEach(function(f) {
          if (pgLow(A[f]) === pgLow(x[1]) && !has(by, f)) wait(f, x[2]);
        });
      });
      var Q = {};
      Object.keys(now).concat(Object.keys(K)).forEach(function(t) {
        Q[t] = has(K, t) ? K[t] : now[t];
      });
      if (Object.keys(Q).length) data.kinds = Q;
      else delete data.kinds;
      if (Object.keys(W).length) data.waits = W;
      else delete data.waits;
      var two = {};
      Object.keys(A).forEach(function(f) {
        var q = led(A[f]), l = pgLow(A[f]), n = q.to !== void 0 ? q.to : q.more[0];
        two[l] = 1;
        if (n === void 0 && has(by, pgLow(q.h)) || l !== f && has(was, f) && (was[f] === null || !has(by, pgLow(was[f])))) return;
        H[f] = n || q.h;
        if (n && !old.went) H[l] = n;
      });
      Object.keys(old.went || {}).forEach(function(l) {
        if (l && !two[l] && !has(A, l) && pgLow(old.went[l]) !== l) H[l] = old.went[l];
      });
      if (!old.went) Object.keys(H).forEach(function(f) {
        if (has(by, f)) H[f] = by[f];
      });
      if (Object.keys(H).length) data.alias = H;
      else delete data.alias;
    }
    function pgObjs(d) {
      return d.rows.map(function(r) {
        var o = {};
        d.cols.forEach(function(k, i) {
          o[k] = pgKind(d, k) === "dim" ? d.dims[k][r[i]] : r[i];
        });
        (d.said || []).forEach(function(k, i) {
          o["~" + k] = r[d.cols.length + i];
        });
        return o;
      });
    }
    function pgPack(like, cols, kinds, labels, objs) {
      var W = like.was, old = W ? (W.sums || []).concat(Object.keys(W.dims || {})) : [], stood = old.filter(function(k) {
        return cols.indexOf(k) >= 0;
      }), list = stood.concat(cols.filter(function(k) {
        return stood.indexOf(k) < 0;
      }));
      var days = (like.said || []).filter(function(k, i, l) {
        return l.indexOf(k) === i && cols.indexOf(k) >= 0;
      });
      var out = { title: like.title, source: like.source, dims: {}, cols: cols, sums: list.filter(function(k) {
        return kinds[k] === "sum";
      }), labels: {}, month: cols.indexOf("month") >= 0 ? "month" : "", rows: [] }, at = {};
      cols.forEach(function(k) {
        out.labels[k] = labels[k];
      });
      list.forEach(function(k) {
        if (kinds[k] === "dim") {
          out.dims[k] = [];
          at[k] = {};
        }
      });
      if (days.length) {
        out.said = days;
        var told = days.filter(function(k) {
          return kinds[k] === "dim" && !objs.some(function(o) {
            return typeof o["~" + k] === "number";
          });
        });
        if (told.length) out.told = told;
      }
      objs.forEach(function(o) {
        out.rows.push(cols.map(function(k) {
          if (kinds[k] === "sum") return typeof o[k] === "number" ? o[k] : null;
          if (kinds[k] === "month") return o[k] || "";
          var t = o[k] == null || o[k] === "" ? "Not given" : String(o[k]);
          if (!has(at[k], t)) {
            at[k][t] = out.dims[k].length;
            out.dims[k].push(t);
          }
          return at[k][t];
        }).concat(days.map(function(k) {
          var v = o["~" + k];
          return v == null ? null : v;
        })));
      });
      return out;
    }
    function pgKeyed(o, to) {
      var out = {};
      Object.keys(o || {}).forEach(function(k) {
        if (has(to, k)) out[to[k]] = o[k];
      });
      return out;
    }
    function went(old, data, place) {
      var ks = Object.assign({}, old.keys || {}), now = {};
      Object.keys(place).forEach(function(k) {
        if (data.cols.indexOf(k) >= 0) return;
        var to = data.cols.filter(function(n) {
          return old.cols.indexOf(n) < 0 && pgLow(data.labels[n]) === pgLow(place[k]);
        })[0];
        if (to) {
          ks[k] = to;
          now[k] = to;
        }
      });
      if (Object.keys(ks).length) data.keys = ks;
      var L = ask.sources() && ask.sources().look;
      if (data.look && L && L.follow && Object.keys(now).length) data.look = L.follow(data.look, now);
    }
    function placed(old, places) {
      var to = {}, L = {}, N = null, K = null;
      places.forEach(function(q) {
        to[q[0]] = q[1];
      });
      Object.keys(old.labels || {}).forEach(function(k) {
        var t = pgLow(old.labels[k]);
        L[k] = has(to, t) ? to[t] : old.labels[k];
      });
      if (old.names) {
        N = {};
        Object.keys(old.names).forEach(function(k) {
          var h = old.names[k], t = h && pgLow(h.from);
          if (!h || !has(to, t)) N[k] = h;
          else if (pgLow(to[t]) !== pgLow(h.to)) N[k] = { from: to[t], to: h.to };
        });
      }
      if (old.kinds) {
        K = {};
        Object.keys(old.kinds).forEach(function(t) {
          K[has(to, pgLow(t)) ? to[pgLow(t)] : t] = old.kinds[t];
        });
      }
      return Object.assign({}, old, { labels: L }, N ? { names: N } : null, K ? { kinds: K } : null);
    }
    function calledSo(old, l) {
      var to = {}, o = placed(old, l), W, A;
      l.forEach(function(q) {
        to[q[0]] = q[1];
      });
      if (old.went) {
        W = {};
        Object.keys(old.went).forEach(function(t) {
          if (!has(to, t)) W[t] = old.went[t];
        });
        Object.keys(old.went).forEach(function(t) {
          if (has(to, t)) W[pgLow(to[t])] = old.went[t];
        });
        o.went = W;
      }
      if (old.waits) {
        o.waits = {};
        Object.keys(old.waits).forEach(function(t) {
          var h = pgLow(t);
          o.waits[has(to, h) ? to[h] : t] = old.waits[t];
        });
      }
      if (old.lost) {
        o.lost = {};
        Object.keys(old.lost).forEach(function(k) {
          var h = pgLow(old.lost[k].n);
          o.lost[k] = has(to, h) ? Object.assign({}, old.lost[k], { n: to[h] }) : old.lost[k];
        });
      }
      if (old.alias) {
        A = {};
        Object.keys(old.alias).forEach(function(t) {
          var h = pgLow(old.alias[t]);
          A[has(to, t) ? pgLow(to[t]) : t] = has(to, h) ? to[h] : old.alias[t];
        });
        o.alias = A;
      }
      return o;
    }
    var KNEW = 6;
    function tablesKept(data, KN, nt) {
      var M = nt.met, to = {}, ap = data.apart || [], need = {}, knew = [], n = 0, any = ap.length > 0, put = function(id, v) {
        if (id !== null && id !== void 0) {
          need[id] = v;
          any = true;
        }
      };
      M.from.forEach(function(id, j) {
        if (id !== null && id !== void 0) to[id] = j;
      });
      ap.forEach(function(e) {
        if (!e.whole && ((e.table || {}).by || (e.line || {}).by || ["kinds", "waits", "alias"].some(function(f) {
          return e[f] && Object.keys(e[f]).length;
        }) || e.look && Object.keys(e.look).length)) put(e.on[0][0], 1);
      });
      put(M.own, 1);
      put(M.here, 1);
      KN.l.forEach(function(k) {
        if (!need[k.id]) KN.l.some(function(x) {
          return need[x.id] === 1 && [x.names, x.file].some(function(l) {
            return String(l) === String(k.file) || String(l) === String(k.names);
          }) && (need[k.id] = 2);
        });
      });
      KN.l.forEach(function(k) {
        if (has(to, k.id) || !any || !need[k.id] && ++n > KNEW) return;
        to[k.id] = -2 - knew.length;
        var x = { names: k.names, file: k.file };
        if (k.id === M.here && M.names) {
          x.names = M.names;
          x.file = M.names.map(function(w) {
            return byFile(data.alias, w);
          });
        }
        if (k.spot) x.spot = k.spot;
        if (k.line) x.line = k.line;
        if (k.id === M.own) x.own = 1;
        if (k.id === M.here) x.here = 1;
        knew.push(x);
      });
      var gone = ap.filter(function(e) {
        return !e.whole && !has(to, e.on[0][0]);
      }), left = pgSleep({ apart: gone });
      ap = ap.filter(function(e) {
        return gone.indexOf(e) < 0;
      });
      Object.keys(left).forEach(function(c) {
        if (data.cols.indexOf(c) < 0 && !has(data.lost || {}, c)) data.lost = Object.assign({}, data.lost, (function(o) {
          o[c] = left[c];
          return o;
        })({}));
      });
      if (ap.length) data.apart = ap.map(function(e) {
        return Object.assign({}, e, { on: e.on.map(function(q) {
          return [has(to, q[0]) ? to[q[0]] : -1].concat(q.slice(1));
        }) });
      });
      else delete data.apart;
      if (knew.length) data.knew = knew;
      else delete data.knew;
    }
    function tablesAlone(data, old) {
      var KN = tablesKnown(old);
      if (KN.l.length) tablesKept(data, KN, { met: { from: [], here: KN.cur, own: ((old.source || {}).table || {}).by || KN.held ? KN.own : null } });
      return data;
    }
    function pgAlign(old, nw, stays, nt) {
      var take = {}, taken = {}, gone = [], fresh = [], inUse = {}, kinds = {}, labels = {}, cols = [], G, nd, nm, TN = nt && nt.turned ? pgTurn(old, nt.turned.k, nt.turned.blank || (old.apart || [])[nt.turned.e]) : null;
      if (TN) old = TN.d;
      G = keysGiven(old);
      nd = G.d;
      nm = G.m;
      var KN = nt && nt.met ? tablesKnown(old) : null;
      old = pgBare(old);
      if (nt && nt.places) old = placed(old, nt.places);
      if (nt && nt.called) old = calledSo(old, nt.called);
      var lost = Object.assign({}, old.lost), sleep = pgSleep(old);
      Object.keys(sleep).forEach(function(k) {
        if (has(lost, k) || old.cols.indexOf(k) >= 0) delete sleep[k];
        else lost[k] = sleep[k];
      });
      var held = old.names || {}, called = {}, met = {}, other = {}, find = function(k, t) {
        var kd = pgKind(old, k);
        if (!met[k]) met[k] = nw.cols.filter(function(n) {
          return !taken[n] && pgKind(nw, n) === kd && (kd === "month" || pgLow(nw.labels[n]) === pgLow(t));
        })[0];
        if (met[k]) taken[met[k]] = 1;
      };
      old.cols.forEach(function(k) {
        var h = held[k], l = pgLow(old.labels[k]);
        if (h && h.from && h.to && (l === pgLow(h.from) || l === pgLow(h.to))) called[k] = h;
      });
      old.cols.forEach(function(k) {
        inUse[k] = 1;
        if (called[k]) find(k, called[k].from);
      });
      old.cols.forEach(function(k) {
        find(k, old.labels[k]);
      });
      old.cols.forEach(function(k) {
        if (called[k]) find(k, called[k].to);
      });
      old.cols.forEach(function(k) {
        var hit = met[k];
        if (hit) {
          take[hit] = k;
          cols.push(k);
          kinds[k] = pgKind(old, k);
          labels[k] = nw.labels[hit];
          if (called[k] && pgLow(labels[k]) !== pgLow(old.labels[k])) other[k] = 1;
        } else gone.push(old.labels[k] || k);
      });
      nw.cols.forEach(function(n) {
        if (taken[n]) return;
        var kd = pgKind(nw, n), k;
        var backBy = function(y) {
          return Object.keys(held).filter(function(w) {
            return !inUse[w] && held[w] && pgLow(held[w][y]) === pgLow(nw.labels[n]) && w.charAt(0) === (kd === "sum" ? "m" : "d") && w !== "month" && (y === "from" || !nw.cols.some(function(q) {
              return !taken[q] && pgLow(nw.labels[q]) === pgLow(held[w].from);
            }));
          })[0];
        }, back = backBy("from") || backBy("to");
        if (!back && kd !== "month") back = Object.keys(lost).filter(function(w) {
          return !inUse[w] && lost[w] && lost[w].k === kd && pgLow(lost[w].n) === pgLow(nw.labels[n]);
        })[0];
        if (kd !== "month" && back) k = back;
        else if (kd === "month") k = "month";
        else do {
          k = kd === "sum" ? "m" + nm++ : "d" + nd++;
        } while (inUse[k] || has(held, k) || has(lost, k) || has(old.keys || {}, k));
        inUse[k] = 1;
        take[n] = k;
        cols.push(k);
        kinds[k] = kd;
        labels[k] = nw.labels[n];
        fresh.push(nw.labels[n]);
      });
      cols = nw.cols.map(function(n) {
        return take[n];
      });
      (nw.said || []).forEach(function(n) {
        take["~" + n] = "~" + take[n];
      });
      var objs = pgObjs(nw).map(function(o) {
        var x = {};
        Object.keys(o).forEach(function(n) {
          x[take[n]] = o[n];
        });
        return x;
      });
      var FW = faceWays(old), AR = nw.asRead, NF = nw.face || {}, plainly = {};
      nw.cols.forEach(function(n, j) {
        var k = take[n], l, one, of;
        if (kinds[k] !== "dim") return;
        if ((FW[k] === void 0 || FW[k] === 3) && NF[n] !== void 0) FW[k] = FW[k] === 3 || met[k] && plainIn((old.dims || {})[k]) ? 2 : NF[n];
        if ((FW[k] === 0 || FW[k] === 2) && AR && AR.dims[n] !== nw.dims[n]) {
          plainly[n] = 1;
          objs.forEach(function(o, i) {
            var t = AR.dims[n][AR.rows[i][j]];
            if (t != null) o[k] = t;
          });
        }
        if (stays && !old.dims) return;
        l = plainly[n] ? AR.dims[n] : nw.dims[n];
        one = pgCalled(FW, k, l, (old.dims || {})[k], stays ? "again" : bookOf(nw) ? "book" : "list");
        if (!one) return;
        of = /* @__PURE__ */ new Map();
        l.forEach(function(t, i) {
          of.set(t, one[i]);
        });
        objs.forEach(function(o) {
          if (of.has(o[k])) o[k] = of.get(o[k]);
        });
        if (FW[k] === 1 && !FW["~" + k] && NF["~" + n]) FW["~" + k] = NF["~" + n];
      });
      old.cols.forEach(function(k) {
        if (!met[k] && k !== "month") lost[k] = { n: String(old.labels[k] || k), k: pgKind(old, k), a: stood(k) };
      });
      var was = Object.assign({}, old, { sums: (old.sums || []).slice(), dims: Object.assign({}, old.dims) }), names2 = Object.keys(old.dims || {});
      function stood(k) {
        var l = pgKind(old, k) === "sum" ? old.sums || [] : Object.keys(old.dims || {});
        return l[l.indexOf(k) - 1] || "";
      }
      function put(k) {
        var l = lost[k].k === "sum" ? was.sums : names2, a = lost[k].a;
        if (l.indexOf(k) >= 0) return;
        l.push(k);
        while (a && l.indexOf(a) < 0 && lost[a]) {
          if (cols.indexOf(a) >= 0) put(a);
          else a = lost[a].a;
        }
        l.splice(l.indexOf(k), 1);
        l.splice(a ? l.indexOf(a) + 1 : 0, 0, k);
      }
      Object.keys(lost).forEach(function(k) {
        if (cols.indexOf(k) >= 0) put(k);
      });
      names2.forEach(function(k, i) {
        if (!i) was.dims = {};
        was.dims[k] = 1;
      });
      Object.keys(lost).forEach(function(k) {
        if (cols.indexOf(k) >= 0) delete lost[k];
      });
      var fm1 = pgKeyed(nw.forms, take);
      var data = pgPack({ was: was, title: old.title, source: nw.source, said: (nw.said || []).map(function(n) {
        return take[n];
      }) }, cols, kinds, labels, objs);
      PG_CARRY.forEach(function(k) {
        if (old[k] != null) data[k] = old[k];
      });
      Object.keys(sleep).forEach(function(k) {
        delete lost[k];
      });
      if (Object.keys(lost).length && !(TN && TN.first)) data.lost = lost;
      else delete data.lost;
      if (Object.keys(fm1).length) data.forms = fm1;
      var W0 = old.was || {}, W1 = pgKeyed(AR ? Object.keys(nw.was || {}).reduce(function(o, n) {
        var x = plainly[n] ? (AR.was || {})[n] : nw.was[n];
        if (x) o[n] = x;
        return o;
      }, {}) : nw.was, take), WS = {};
      Object.keys(W0).concat(Object.keys(W1)).forEach(function(k) {
        var a = Object.assign({}, W0[k], W1[k]), dy = Object.assign({}, stays && W0[k] && W0[k].days, W1[k] && W1[k].days);
        delete a.days;
        if (Object.keys(dy).length) a.days = dy;
        if (Object.keys(a).length) WS[k] = a;
      });
      if (Object.keys(WS).length) data.was = WS;
      else delete data.was;
      if (old.dims) Object.keys(Object.assign({}, old.dims, data.dims)).forEach(function(k) {
        faceKept(FW, k, old, data.dims[k]);
      });
      faceSet(data, FW, !!old.face || !!nw.face);
      pgChose(data, old, nw.kinds);
      if (nw.counted) data.counted = 1;
      var place = {};
      old.cols.forEach(function(k) {
        place[k] = old.moved && old.moved[k] || old.labels[k];
      });
      if (gone.length && fresh.length) went(old, data, place);
      if (nw.words) data.words = pgKeyed(nw.words, take);
      if (nw.mixed) data.mixed = pgKeyed(nw.mixed, take);
      if (nw.unit) data.unit = pgKeyed(nw.unit, take);
      if (fresh.length) data.source = Object.assign({}, nw.source, { fresh: cols.filter(function(k) {
        return old.cols.indexOf(k) < 0;
      }) });
      var av = (nw.avg || []).map(function(n) {
        return take[n];
      }).filter(function(k) {
        return k && data.sums.indexOf(k) >= 0 && !other[k];
      });
      (old.avg || []).forEach(function(k) {
        if (other[k] && data.sums.indexOf(k) >= 0) av.push(k);
      });
      if (av.length) data.avg = av;
      else delete data.avg;
      if (KN && KN.l.length) tablesKept(data, KN, nt);
      data = keepGiven(old, pgNoted(data));
      if (nt && nt.places) Object.defineProperty(data, "placed", { value: nt.places, configurable: true });
      else if (nt && nt.called) Object.defineProperty(data, "recalled", { value: nt.called, configurable: true });
      return { data: data, gone: gone, fresh: fresh };
    }
    function pgUnits(old, nw, a, b, at, cols, kinds) {
      var M = {}, one = {}, said = [];
      cols.forEach(function(k) {
        var CC = kinds[k] === "sum" ? pgCoins(old, nw, a, b, at, k) : null;
        if (CC) {
          M[k] = { u: coinSaid(CC.codes), w: CC.words };
          a.concat(b).forEach(function(o, i) {
            o[k] = null;
            o["~" + k] = CC.words[i];
          });
          said.push(k);
          return;
        }
        if (kinds[k] !== "sum" || ![old, nw].some(function(d) {
          return (d.mixed || {})[k] || (d.unit || {})[k];
        })) return;
        var say = function(d, o, i) {
          var m = (d.mixed || {})[k], u = (d.unit || {})[k];
          return m ? m.w[i] : o[k] == null ? null : o[k] + (u ? " " + u : "");
        }, L = a.map(function(o, i) {
          return say(old, o, at[i]);
        }).concat(b.map(function(o, i) {
          return say(nw, o, i);
        }));
        var U = unitsOf(L.filter(function(v) {
          return v != null;
        })), all = a.concat(b), many = U.said.length > 1;
        if (many) M[k] = { u: U.said.slice(0, 4), w: L };
        else if (U.said.length) one[k] = U.said[0];
        all.forEach(function(o, i) {
          o[k] = many || L[i] == null ? null : number(L[i], false);
        });
      });
      return { mixed: M, unit: one, said: said };
    }
    function pgCoins(old, nw, a, b, at, k) {
      var T = [[old, a], [nw, b]], S = ask.sources(), words = [], F = T.map(function(t) {
        return (t[0].forms || {})[k] || null;
      }), plain = function(f) {
        return !f || f.k !== "cur";
      };
      if (!T.some(function(t, i) {
        return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0 || !plain(F[i]);
      })) return null;
      if (!T.some(function(t) {
        return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0;
      }) && (plain(F[0]) || plain(F[1]) || F[0].cur === F[1].cur)) return null;
      T.forEach(function(t, i) {
        var m = (t[0].mixed || {})[k], f = F[i];
        t[1].forEach(function(o, n) {
          var w = o["~" + k];
          words.push(typeof w === "string" ? w : m ? m.w[i ? n : at[n]] : o[k] == null ? null : f && S && S.figWords ? S.figWords(o[k], f) : f && f.k === "cur" ? coinWord(o[k], "cur " + f.cur + " " + (f.d || 0)) : String(o[k]));
        });
      });
      var C = coinsOf(words);
      return C.codes.length > 1 ? { codes: C.codes, words: words } : null;
    }
    function coins2(d, keys, g) {
      return keys.map(function(k, j) {
        if (!k) return null;
        var f = (d.forms || {})[k], names2 = (d.dims || {})[k], u = (d.mixed || {})[k], cur = f && f.k === "cur" ? f.cur : "", i, t, c, seen = -1, dig = function(n) {
          return n >= 48 && n <= 57;
        };
        if (coinsOf(u ? u.u : Array.isArray(names2) ? names2 : []).codes.length > 1) return { cur: "", two: 1 };
        if (!cur) return null;
        for (i = 1; i < g.length; i++) {
          t = g[i][j];
          if (!t || bare1(t) || t.charCodeAt(0) === seen && dig(t.charCodeAt(1)) && dig(t.charCodeAt(t.length - 1)) && !/[A-Za-z]/.test(t)) continue;
          if ((c = coinIn(t)) && c !== cur) return { cur: cur };
          if (c && !/[A-Za-z0-9.,+\-\s(]/.test(t.charAt(0))) seen = t.charCodeAt(0);
        }
        return null;
      });
    }
    function coined(t, nf, C) {
      var S = ask.sources(), cur = nf && nf.k === "cur" ? C.two ? nf.cur : C.cur : "";
      return cur && S && t !== "" && PLAIN.test(t) ? S.figWords(+t, { k: "cur", cur: cur, d: nf.d }) : t;
    }
    function pgSigns(old, nw, a, b, cols, kinds, own) {
      var PP = { sources: ask.sources(), cells: ask.cells() }, S = PP.sources, R = PP.cells && PP.cells.rules, write = S && S.figWords ? S.figWords : function(v) {
        return String(v);
      }, draw = R && R.tword ? function(t, f) {
        return f ? R.tword({ t: t, nf: f }).t : t;
      } : function(t) {
        return t;
      }, F = {}, said = [];
      cols.forEach(function(k) {
        if (kinds[k] !== "sum") return;
        var tail = "~" + k, raw = (old.forms || {})[k] || null, nums = function(l) {
          return l.filter(function(o) {
            return typeof o[k] === "number";
          });
        };
        var T = [{ f: raw, rows: nums(a) }, { f: (nw.forms || {})[k] || null, rows: nums(b) }], fa = T[0].f, fb = T[1].f, J = null, says = function(o, f) {
          return o[tail] != null ? String(o[tail]) : write(o[k], f);
        };
        if (!T[0].rows.length || !T[1].rows.length || JSON.stringify(fa) === JSON.stringify(fb)) J = (T[0].rows.length ? fa : fb) || null;
        else J = [fa, fb, fa && fb && fa.k === "pct" && fb.k === "pct" ? { k: "pct" } : null].filter(function(f) {
          return f && T.every(function(x) {
            return x.rows.every(function(o) {
              return draw(says(o, f), f) === draw(says(o, x.f), x.f) && (!own[k] || says(o, f) === says(o, x.f));
            });
          });
        })[0] || null;
        if (J) {
          F[k] = J;
          return;
        }
        if (!fa && !fb) return;
        T.forEach(function(x, i) {
          x.rows.forEach(function(o) {
            var w = says(o, x.f), t = own[k] ? w : draw(w, x.f), v = t === w ? null : figure(t.replace(/%$/, ""), false, "");
            if (t !== w && v !== o[k]) t = w;
            if (t === String(o[k]) && !(i && fa && write(o[k], fa) !== t)) return;
            if (o[tail] === t) return;
            o[tail] = t;
            if (said.indexOf(k) < 0) said.push(k);
          });
        });
      });
      return { forms: F, said: said };
    }
    function pgTyped(d, g, from) {
      var S = ask.sources();
      if (!S) return g;
      (d.sums || []).forEach(function(k) {
        var f = (d.forms || {})[k], c = d.cols.indexOf(k), j = S.saidAt(d, k), bare = null, r, fig = function(r2) {
          var o = d.rows[r2 - 1];
          return !!o && typeof o[c] === "number" && !(j >= 0 && o[j] != null) && !!g[r2] && String(g[r2][c]).trim() !== "";
        };
        if (!f || !/^(cur|dur)$/.test(f.k)) return;
        for (r = 1; r < from && bare === null; r++) if (fig(r)) bare = PLAIN.test(String(g[r][c]).trim());
        if (bare !== null) {
          for (r = from; r < g.length; r++) if (fig(r) && PLAIN.test(String(g[r][c]).trim()) !== bare) g[r][c] = bare ? String(d.rows[r - 1][c]) : S.figWords(d.rows[r - 1][c], f);
        }
      });
      return g;
    }
    function signedAs(names2, f) {
      var N = ask.names(), S = ask.signs() || {}, w = !f ? null : f.cur ? [String(f.cur).toUpperCase(), String(S[f.cur] || f.cur).trim().toUpperCase()] : { pct: ["%"], dur: [":"] }[f.k] || null, any = false;
      if (!N || !w || !Array.isArray(names2)) return false;
      return names2.every(function(t) {
        var q = N.sign(t);
        if (q === null) return true;
        any = true;
        return w.indexOf(q) >= 0;
      }) && any;
    }
    var MET = typeof WeakMap !== "undefined" ? /* @__PURE__ */ new WeakMap() : null;
    function pgMeet(old, nw) {
      var was = MET && MET.get(nw);
      if (was && was.old === old) return was;
      var kinds = {}, turned = [], names2 = old.names || {}, faced = faceWays(old), as = null, given = {};
      old.cols.forEach(function(k) {
        if (nw.cols.indexOf(k) >= 0) return;
        var h = names2[k] || {}, heads = [h.from, old.labels[k], h.to].filter(Boolean).map(pgLow), kd = pgKind(old, k), n = null;
        heads.some(function(t) {
          n = nw.cols.filter(function(q) {
            return old.cols.indexOf(q) < 0 && !kinds[q] && pgLow(nw.labels[q]) === t;
          })[0] || null;
          return !!n;
        });
        if (!n || kd === "month" && nw.cols.indexOf("month") >= 0) return;
        kinds[n] = kd === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : kd;
        turned.push(k);
        if (kd === "dim" && faced[k] !== void 0 && faced[k] !== 1) given[n] = { older: faced[k] || 1 };
        else if (kd === "sum" && signedAs((nw.dims || {})[n], (old.forms || {})[k])) given[n] = { form: old.forms[k] };
      });
      if (turned.length) {
        as = Object.assign({}, nw, { was: Object.assign({}, nw.was) });
        Object.keys(given).forEach(function(n) {
          as.was[n] = Object.assign({}, as.was[n], given[n]);
        });
        as = pgRekind(as, kinds);
        var NM = ask.names();
        if (NM) turned.forEach(function(k, i) {
          var n = Object.keys(kinds)[i], q = (as.keys || {})[n] || n, l = (as.dims || {})[q], st = (old.dims || {})[k];
          if (!Array.isArray(l) || !Array.isArray(st) || (given[n] || {}).older) return;
          as.dims[q] = NM.one(l.map(function(t) {
            return NM.sign(t) && !/[%:]/.test(NM.sign(t)) && t.indexOf(",") < 0 ? t.replace(/\d+/, function(w) {
              return w.replace(/\B(?=(\d{3})+$)/g, ",");
            }) : t;
          }), st, bookOf(nw) ? "book" : "list");
        });
        as = pgAlign(old, as).data;
      }
      was = { old: old, data: as || nw, turned: turned };
      if (MET) MET.set(nw, was);
      return was;
    }
    function pgUnread(old, nw) {
      var m = pgMeet(old, nw), d = m.data, out = [];
      d.cols.forEach(function(k) {
        var kd = pgKind(d, k), at = d.cols.indexOf(k), j = (d.said || []).indexOf(k), n = 0, l = [], add = function(r) {
          n++;
          var t = j < 0 ? null : r[d.cols.length + j];
          if (typeof t === "string" && l.length < 3 && l.indexOf(t) < 0) l.push(t);
        };
        if (kd === "dim" || old.cols.indexOf(k) < 0) return;
        if (kd === "sum") ((d.words || {})[k] || []).forEach(function(i) {
          if (d.rows[i]) add(d.rows[i]);
        });
        else if (j >= 0) d.rows.forEach(function(r) {
          if (!r[at] && typeof r[d.cols.length + j] === "string") add(r);
        });
        if (n) out.push(Object.assign({ key: k, label: d.labels[k], kind: kd, n: n, words: l }, m.turned.indexOf(k) >= 0 ? { turned: 1 } : null));
      });
      return out;
    }
    function pgSwapped(old, nw) {
      var out = [], daysOf = function(d, k) {
        var c = d.cols.indexOf(k), j = (d.said || []).indexOf(k), s = /* @__PURE__ */ new Set(), last = null, names2 = (d.dims || {})[k];
        if (c < 0) return s;
        d.rows.forEach(function(r) {
          var t = j < 0 ? null : r[d.cols.length + j], m;
          if (typeof t === "number") {
            t = Math.floor(t);
            if (t !== last) s.add(last = t);
            return;
          }
          if (t != null) return;
          m = /^([0-9]{4})-([0-9]{2})$/.exec(String(names2 ? names2[r[c]] : r[c]));
          if (m) s.add(Date.UTC(+m[1], m[2] - 1, 1) / 864e5 + 25569);
        });
        return s;
      }, over = function(n) {
        var x = new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 864e5), d = x.getUTCDate(), m = x.getUTCMonth() + 1;
        return d > 12 || d === m ? null : Date.UTC(x.getUTCFullYear(), d - 1, m) / 864e5 + 25569;
      };
      nw.cols.forEach(function(k) {
        if ((nw.said || []).indexOf(k) < 0 || old.cols.indexOf(k) < 0 || k !== "month" && !(nw.dims || {})[k]) return;
        var was = daysOf(old, k), now = daysOf(nw, k), n = 0, hit = 0, one = null, same = false, on = {};
        was.forEach(function(d) {
          on[new Date(Date.UTC(1970, 0, 1) + (d - 25569) * 864e5).getUTCDate()] = 1;
          if (over(d) !== null) n++;
        });
        if (Object.keys(on).length !== 1 || was.size < 2) return;
        now.forEach(function(d) {
          var o = over(d);
          if (o === null) return;
          if (was.has(d)) same = true;
          if (was.has(o)) {
            hit++;
            if (one === null) one = [o, d];
          }
        });
        if (hit && !same && hit * 2 >= n) out.push({ key: k, label: nw.labels[k], was: one[0], now: one[1] });
      });
      return out;
    }
    function pgAdd(old, nw) {
      old = pgBare(old);
      if (nw.placed) old = placed(old, nw.placed);
      else if (nw.recalled) old = calledSo(old, nw.recalled);
      var met = pgMeet(old, pgBare(nw));
      nw = met.data;
      var kinds = {}, labels = {}, cols = old.cols.slice(), a = pgObjs(old), b = pgObjs(nw), seen = {}, stay = {}, n = 0, at = [];
      old.cols.forEach(function(k) {
        kinds[k] = pgKind(old, k);
        labels[k] = old.labels[k];
      });
      nw.cols.forEach(function(k) {
        if (!(k in kinds)) {
          cols.push(k);
          kinds[k] = pgKind(nw, k);
        }
        labels[k] = nw.labels[k];
      });
      if (kinds.month) {
        b.forEach(function(o) {
          if (o.month) seen[o.month] = 1;
        });
        a = a.filter(function(o, i) {
          var on = !o.month || !seen[o.month];
          if (on) {
            stay[i] = n++;
            at.push(i);
          }
          return on;
        });
      } else {
        n = a.length;
        at = a.map(function(o, i) {
          return i;
        });
      }
      var WA = Object.assign({}, nw.was, old.was), OW = {};
      Object.keys(WA).forEach(function(k) {
        if (WA[k] && WA[k].words) OW[k] = 1;
      });
      var FO = pgSigns(old, nw, a, b, cols, kinds, OW), UN = pgUnits(old, nw, a, b, at, cols, kinds);
      var data = pgPack({ was: old, title: old.title, source: { file: nw.source.file, rows: a.length + b.length, sheet: nw.source.sheet }, said: (old.said || []).concat(nw.said || [], FO.said, UN.said) }, cols, kinds, labels, a.concat(b));
      PG_CARRY.forEach(function(k) {
        if (old[k] != null) data[k] = old[k];
      });
      var FA = faceWays(old), NF = nw.face || {};
      Object.keys(NF).forEach(function(k) {
        if ((NF[k] === 1 || NF[k] === 2) && (FA[k] === void 0 || FA[k] === 3)) {
          FA[k] = NF[k];
          if (NF["~" + k]) FA["~" + k] = NF["~" + k];
        }
      });
      Object.keys(data.dims).forEach(function(k) {
        faceKept(FA, k, old, data.dims[k]);
      });
      faceSet(data, FA, !!old.face || !!nw.face);
      UN.said.forEach(function(k) {
        delete FO.forms[k];
      });
      if (Object.keys(FO.forms).length) data.forms = FO.forms;
      pgChose(data, old);
      met.turned.forEach(function(k) {
        if (!has(data.kinds || {}, data.labels[k])) data.look = Object.assign({}, data.look, { per: Object.assign({}, pgPer(data), (function(o) {
          o[k] = pgPer(data)[k] | 2;
          return o;
        })({})) });
        (data.kinds = Object.assign({}, data.kinds))[data.labels[k]] = pgKind(data, k) === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : pgKind(data, k);
      });
      var mA = ((old.was || {}).month || {}).days, mB = ((nw.was || {}).month || {}).days, dA = {};
      if (mA) a.forEach(function(o) {
        var id = String(o["~month"]);
        if (has(mA, id)) dA[id] = mA[id];
      });
      if (WA.month && (mA || mB)) {
        dA = Object.assign(dA, mB);
        WA.month = Object.assign({}, WA.month);
        delete WA.month.days;
        if (Object.keys(dA).length) WA.month.days = dA;
      }
      if (Object.keys(WA).length) data.was = WA;
      Object.defineProperty(data, "stood", { value: old.rows.map(function(r, i) {
        return !kinds.month ? i : stay[i] == null ? -1 : stay[i];
      }) });
      ["mixed", "unit"].forEach(function(w) {
        if (Object.keys(UN[w]).length) data[w] = UN[w];
        else delete data[w];
      });
      var fresh = nw.cols.filter(function(k) {
        return old.cols.indexOf(k) < 0;
      }), missing = old.cols.filter(function(k) {
        return nw.cols.indexOf(k) < 0;
      });
      if (fresh.length) data.source.fresh = fresh;
      if (missing.length) data.source.missing = missing;
      data.sums.forEach(function(k) {
        var x = fresh.indexOf(k) >= 0 ? [] : (old.words || {})[k], y = missing.indexOf(k) >= 0 ? [] : (nw.words || {})[k];
        if (!x || !y) return;
        (data.words = data.words || {})[k] = x.map(function(i) {
          return kinds.month ? stay[i] : i;
        }).filter(function(i) {
          return i != null;
        }).concat(y.map(function(i) {
          return i + n;
        }));
      });
      var av = (old.avg || []).concat(nw.avg || []).filter(function(k, i, l) {
        return l.indexOf(k) === i && data.sums.indexOf(k) >= 0;
      });
      if (av.length) data.avg = av;
      else delete data.avg;
      if (old.counted) data.counted = 1;
      return keepGiven(old, tablesAlone(pgNoted(data), old));
    }
    var PG_CARRY = ["calc", "calcN", "links", "kinds", "filters", "built", "tpl", "names", "checks", "look", "keys", "given", "was", "lost", "waits", "alias", "apart", "knew"];
    function keysGiven(d) {
      var g = d.given || {}, o = { d: +g.d || 0, m: +g.m || 0 };
      (d.cols || []).concat(Object.keys(d.keys || {}), Object.keys(d.names || {})).forEach(function(k) {
        var x = /^([dm])(\d+)$/.exec(k);
        if (x) o[x[1]] = Math.max(o[x[1]], +x[2] + 1);
      });
      return o;
    }
    function keepGiven(old, data) {
      var a = keysGiven(old), n = Object.assign({}, data, { given: null }), b = keysGiven(n), m = { d: Math.max(a.d, b.d), m: Math.max(a.m, b.m) };
      if (m.d > b.d || m.m > b.m) data.given = m;
      else delete data.given;
      return data;
    }
    function figForm(eu) {
      var kinds = {}, most = 0, least = 9, words = false, apart = false;
      return { cell: function(v, k, pd) {
        var p, dd;
        if (typeof v === "string" && !k && !words && clean(v) && (number(v, eu) === null || unitIn(v))) words = true;
        if (!k) return;
        p = k.split(" ");
        if (p[0] === "pct") {
          dd = pd === null ? decs(v, eu) : pd;
          most = Math.max(most, dd);
          least = Math.min(least, dd);
          kinds.pct = 1;
        } else if (p[0] === "num") {
          most = Math.max(most, +p[1]);
          apart = apart || p[2] === "1";
          kinds.num = 1;
        } else {
          most = Math.max(most, isNum(v) ? +p[2] : decs(v, eu));
          kinds[p[1]] = 1;
        }
      }, end: function(half) {
        var l = Object.keys(kinds);
        if (l.length > 1 && kinds.num) {
          delete kinds.num;
          l = Object.keys(kinds);
        }
        if (half) l = ["pct", ""];
        return { form: l.length !== 1 ? null : l[0] === "num" ? apart ? { k: "num", d: most } : { k: "num", d: most, th: 0 } : l[0] === "pct" ? least === most ? { k: "pct", d: most } : { k: "pct" } : { k: "cur", cur: l[0], d: most }, fig: l.length > 1 ? 2 : 1, words: words };
      } };
    }
    function pgRekind(d, kinds) {
      var objs = pgObjs(d), cols = [], kd = {}, labels = {}, inUse = {}, rename = {}, G = keysGiven(d), nd = G.d, nm = G.m, avg = [], chosen = {}, words = {}, forms = {}, units = {}, blends = {}, was = {}, worn = {}, theirs = [], face = Object.assign({}, faceWays(d)), days = (d.said || []).slice(), k0;
      var P = { sources: ask.sources(), cells: ask.cells(), names: ask.names() }, S = P && P.sources, says = S && S.says, figW = S && S.figWords ? S.figWords : function(v) {
        return v == null ? "" : String(v);
      }, dayW = S && S.dayWords ? S.dayWords : String;
      var monW = function(m) {
        return I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4);
      }, asForm = function(w, nf) {
        var x = null;
        try {
          x = P && P.cells && P.cells.rules && nf && /^(dur|frac|sci)$/.test(nf.k) ? P.cells.rules.tfig({ t: w, nf: nf }) : null;
        } catch (e) {
        }
        return x ? x.v : null;
      };
      for (k0 in d.kinds || {}) if (has(d.kinds, k0)) chosen[k0] = d.kinds[k0];
      var AT = null, TN = null, book = !!d.source && (!!d.source.whole || !!d.source.sheet || /\.xls[xm]$/i.test(d.source.file || "")), per0 = function(t, eu) {
        t = t.slice(0, -1);
        return PLAIN.test(t) ? +t : number(t, eu);
      }, pct1 = function(t) {
        return String(+(per0(t, false) / 100).toPrecision(15));
      }, typedOf = function(k, H) {
        if (!AT) AT = faces(d, kept0(d));
        var F = AT(k), nf = book && !F && S && S.formOf ? S.formOf(d, k) : null, W = F ? d.rows.map(function(r, i) {
          return F.word(i);
        }) : null, eu = F && !book ? european(W.filter(function(t) {
          return !PLAIN.test(t);
        })) : false, FG = [], KW = [], unit = (d.unit || {})[k], N = P && P.names, sheet = !!N && !H.older;
        return {
          form: F ? F.wr : null,
          face: 0,
          read: function(oi, v, w, kept) {
            if (sheet && v != null) {
              var n = null, t0 = F ? W[oi] : "";
              if (!F && book && N.sign(w)) n = /%$/.test(w) ? w : N.show(String(v), /:/.test(w) ? { k: "dur" } : nf && nf.k === "cur" ? nf : null) || w;
              else if (/%$/.test(t0)) n = book && per0(t0, eu) === v ? t0 : null;
              else if (PLAIN.test(t0)) n = Math.abs(F.figure(oi) - v) <= 1e-9 * Math.max(1, Math.abs(v)) ? F.called(oi) : null;
              if (n !== null && N.sign(n)) {
                this.face = 1;
                return n;
              }
            }
            if (!F) {
              if (!book || v == null || kept && !signIn(w)) return w;
              if (kept) KW[oi] = w;
              return /%$/.test(w) ? pct1(w) : kept || nf ? String(v) : w;
            }
            var t = W[oi];
            if (!t || v == null) return w;
            if (/%$/.test(t)) return per0(t, eu) !== v ? w : book ? pct1(t) : t;
            var x = figure(t, eu, unit ? unitAt(t) : "");
            return x !== null && entire(x) === v ? t : w;
          },
          shows: function(oi, w) {
            if (sheet && !F && H.form && H.form.k === "cur" && /,/.test(w) && N.sign(w)) return figW(N.fig(w), H.form);
            if (!F) return !H.bare || !PLAIN.test(w) ? w : H.form.k === "pct" ? String(+(number(w, false) * 100).toPrecision(15)) + "%" : /^(cur|dur)$/.test(H.form.k) ? figW(number(w, false), H.form) : w;
            var t = W[oi], n;
            if (!t) return w;
            n = F.name(oi);
            if (n === null || w !== t && !(sheet && (w === n || w === F.called(oi))) && !(/%$/.test(t) && w === pct1(t))) return w;
            FG[oi] = F.figure(oi);
            return n;
          },
          word: function(oi) {
            return KW[oi] || null;
          },
          // what a cell with no sheet beside it says otherwise than its name ("25%", named 0.25): told beside the name, so called a figure again it is 25
          fig: function(oi) {
            var x = FG[oi];
            return x === void 0 ? null : x;
          },
          under: F && F.under,
          put: function(oi, w) {
            var i = F ? F.line(oi) : -1;
            if (i < 0 || F.under && F.under.has(oi) || d.typed[i][F.c] === w) return;
            if (!TN) TN = d.typed.slice();
            if (TN[i] === d.typed[i]) TN[i] = TN[i].slice();
            TN[i][F.c] = w;
          }
        };
      };
      var toMonth = Object.keys(kinds).filter(function(k) {
        return kinds[k] === "month" && k !== "month";
      })[0];
      d.cols.forEach(function(k) {
        inUse[k] = 1;
      });
      d.cols.forEach(function(k) {
        var kind0 = pgKind(d, k), now = kinds[k] || (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0);
        if (k === "month" && toMonth && now === "month") now = "dim";
        var to = now === "avg" ? "sum" : now;
        if (now !== (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0) || kinds[k] && has(pgPer(d), k)) {
          chosen[d.labels[k]] = now;
          theirs.push(k);
        }
        if (to === "off") return;
        var key = k;
        if (to !== kind0) {
          if (to === "month") key = "month";
          else do {
            key = to === "sum" ? "m" + nm++ : "d" + nd++;
          } while (inUse[key] || has(d.keys || {}, key));
          inUse[key] = 1;
        }
        rename[k] = key;
        cols.push(key);
        kd[key] = to;
        labels[key] = d.labels[k];
        if (now === "avg") avg.push(key);
        var H = (d.was || {})[k] || {}, keep = {};
        if (to !== "dim" && (H.older || kind0 === "dim" && (face[k] === 0 || face[k] === 2 || face[k] === 3))) keep.older = H.older || face[k] || 1;
        if (to === "dim" && H.older) face[key] = H.older > 1 ? H.older : 0;
        if (to === kind0) {
          if (has(d.was || {}, k) && (to !== "sum" || d.was[k].words || d.was[k].older)) was[key] = d.was[k];
          return;
        }
        if (to !== "dim" && H.words) keep.words = 1;
        if (to !== "sum") ["form", "unit", "worn"].forEach(function(x) {
          if (H[x]) keep[x] = H[x];
        });
        var at = d.cols.indexOf(k), tail = "~" + k, any = false, beside = false, held = objs.some(function(o) {
          return typeof o[tail] === "number";
        }), TY = typedOf(k, H), wrote = function(t) {
          return typeof t !== "number" ? null : H.days && has(H.days, String(t)) ? H.days[String(t)] : H.words ? dayW(t) : null;
        };
        if (kind0 === "sum") {
          var f0 = (d.forms || {})[k], u0 = (d.unit || {})[k], c0 = (((d.look || {}).wear || {})[k] || {}).nf;
          if (f0) keep.form = f0;
          if (u0) keep.unit = u0;
          if (c0) keep.worn = c0;
        }
        if (to !== "sum" && keep.form && (H.bare || kind0 === "sum" && book)) keep.bare = 1;
        if (Object.keys(keep).length) was[key] = keep;
        if (to === "dim" && kind0 === "month") {
          objs.forEach(function(o, oi) {
            var w = wrote(o[tail]);
            if (w === null) return;
            o[tail] = w;
            TY.put(oi, w);
          });
          var dayed = objs.some(function(o) {
            return typeof o[tail] === "number";
          });
          objs.forEach(function(o) {
            var v = o[k], t = o[tail];
            o[k] = typeof t === "string" ? (named0(text(t)) || "Not given").slice(0, 120) : v ? monW(v) : "Not given";
            if (!dayed && typeof t === "string") o[tail] = toldIn(t);
            any = any || o[tail] != null;
          });
          if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1);
          return;
        }
        var say = says ? says(d.look ? Object.assign({}, d, { look: null }) : d, k) : function(v, r) {
          var t = r[d.cols.length + (d.said || []).indexOf(k)];
          return (d.said || []).indexOf(k) >= 0 && t != null ? String(t) : v == null ? "" : kind0 === "dim" ? d.dims[k][v] === "Not given" ? "" : String(d.dims[k][v]) : String(v);
        };
        var W = objs.map(function(o, oi) {
          var w = wrote(o[tail]), r = d.rows[oi];
          if (w !== null) {
            o[tail] = w;
            TY.put(oi, w);
            return w;
          }
          w = say(r[at], r);
          return kind0 === "sum" ? to === "dim" ? TY.read(oi, r[at], w, o[tail] != null) : w : to === "sum" ? TY.shows(oi, w) : w;
        }), full;
        if (TY.under && kind0 === "sum" ? to !== "sum" : TY.under && to === "sum") TY.under.forEach(function(o, oi) {
          W[oi] = to === "sum" ? "" : W[o];
        });
        full = W.filter(function(w) {
          return w !== "";
        });
        if (to === "sum") {
          var eu = european(full), U = unitsOf(full), FF = figForm(eu);
          full.forEach(function(w) {
            FF.cell(w, signIn(w), null);
          });
          var form = H.form || FF.end(false).form, unit = U.unit, write = function(v, f) {
            return figW(v, f, form || null);
          };
          if (H.worn) worn[key] = H.worn;
          var CC = coinsOf(full).codes;
          if (CC.length > 1) {
            blends[key] = { u: coinSaid(CC), w: W.map(function(w) {
              return w === "" ? null : w;
            }) };
            words[key] = [];
            objs.forEach(function(o, oi) {
              o[k] = null;
              o[tail] = W[oi] === "" ? null : W[oi];
              any = any || o[tail] != null;
            });
            (was[key] = was[key] || {}).words = 1;
            if (any && days.indexOf(k) < 0) days.push(k);
            return;
          }
          words[key] = [];
          if (form) forms[key] = form;
          if (unit) units[key] = U.said[0];
          objs.forEach(function(o, oi) {
            var w = W[oi], x = w === "" ? null : TY.fig(oi);
            if (x === null && w !== "") x = figure(w, eu, unit);
            if (x === null && /%\s*$/.test(w)) x = number(w.replace(/%\s*$/, ""), eu);
            if (x === null && w !== "") x = asForm(w, form && /^(dur|frac|sci)$/.test(form.k) ? form : TY.form);
            if (x === null && w !== "" && text(w) !== null) words[key].push(oi);
            o[k] = x === null ? null : entire(x);
            o[tail] = ownFig(w, o[k], TY.form || form, write);
            any = any || o[tail] != null;
            beside = beside || x !== null && o[tail] != null;
          });
          if (!H.form && (beside || !/^(sum|avg)$/.test(colKind(d.labels[k], full, full, false).kind))) (was[key] = was[key] || {}).words = 1;
        } else if (to === "month") {
          var dfk = dayFirst(full), list = [], DO;
          objs.forEach(function(o, oi) {
            var w = W[oi], t;
            if (typeof o[tail] === "number") {
              o[k] = (kind0 === "dim" ? month(o[k], null, dfk) : null) || month(w, null, dfk) || "";
              any = true;
              return;
            }
            t = w === "" ? null : ownSlot(w, dfk);
            if (typeof t === "number") list.push([oi, t, w]);
            o[k] = (w === "" ? null : month(w, null, dfk)) || "";
            o[tail] = t;
            any = any || t != null;
          });
          DO = ownDays(list);
          Object.keys(DO.rows).forEach(function(oi) {
            objs[oi][tail] = W[oi];
          });
          if (DO.days) (was[key] = was[key] || {}).days = DO.days;
          if (DO.days || kind0 === "dim" && !held && !colKind(d.labels[k], full, full, true).dated) (was[key] = was[key] || {}).words = 1;
        } else {
          var KD = mayDate(d.labels[k], full) ? colKind(d.labels[k], full, full, false) : { dated: false, df: null };
          objs.forEach(function(o, oi) {
            var w = W[oi], m = KD.dated && w !== "" ? month(w, null, KD.df) : null, t = w === "" ? null : m ? slot(w, KD.df) : TY.word(TY.under && TY.under.has(oi) ? TY.under.get(oi) : oi) || toldIn(w);
            if (m && (t == null ? "" : typeof t === "number" ? dayW(t) : t) !== w) {
              m = null;
              t = toldIn(w);
            }
            o[k] = (m || named0(text(w)) || "Not given").slice(0, 120);
            o[tail] = t;
            any = any || t != null;
          });
          if (TY.face) {
            var l1 = Array.from(new Set(objs.map(function(o) {
              return o[k];
            }))), t1 = P.names.one(l1, []), of1 = new Map(l1.map(function(t, i) {
              return [t, t1[i]];
            }));
            face[key] = 1;
            if (l1 = P.names.look(t1)) face["~" + key] = l1;
            objs.forEach(function(o) {
              o[k] = of1.get(o[k]);
            });
          }
        }
        if (any && days.indexOf(k) < 0) days.push(k);
        if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1);
      });
      if (!cols.some(function(k) {
        return kd[k] === "dim" || kd[k] === "month";
      })) throw Unreadable("A page needs something to group its rows by: keep one grouping or the month.");
      var moved = objs.map(function(o) {
        var x = {};
        Object.keys(rename).forEach(function(k) {
          x[rename[k]] = o[k];
        });
        days.forEach(function(k) {
          x["~" + rename[k]] = o["~" + k];
        });
        return x;
      });
      var data = pgPack({ was: d, title: d.title, source: d.source, said: days.map(function(k) {
        return rename[k];
      }) }, cols, kd, labels, moved);
      PG_CARRY.forEach(function(k) {
        if (d[k] != null) data[k] = d[k];
      });
      if (Object.keys(was).length) data.was = was;
      else delete data.was;
      faceSet(data, face, !!d.face);
      if (Object.keys(worn).length) {
        var LW = Object.assign({}, (d.look || {}).wear);
        Object.keys(worn).forEach(function(k) {
          LW[k] = Object.assign({}, LW[k], { nf: worn[k] });
        });
        data.look = Object.assign({}, d.look, { wear: LW });
      }
      if (d.names) {
        data.names = {};
        Object.keys(d.names).forEach(function(k) {
          data.names[rename[k] || k] = d.names[k];
        });
      }
      var ws = Object.assign(pgKeyed(d.words, rename), words);
      Object.keys(ws).forEach(function(k) {
        if (data.sums.indexOf(k) < 0) delete ws[k];
      });
      if (Object.keys(ws).length) data.words = ws;
      [["mixed", blends], ["unit", units], ["forms", forms]].forEach(function(q) {
        var w = q[0], mx = Object.assign(pgKeyed(d[w], rename), q[1]);
        Object.keys(mx).forEach(function(k) {
          if (data.sums.indexOf(k) < 0) delete mx[k];
        });
        if (Object.keys(mx).length) data[w] = mx;
      });
      if (d.source && (d.source.fresh || d.source.missing || d.source.edits && d.source.edits.by)) {
        var sr = data.source = Object.assign({}, d.source);
        ["fresh", "missing"].forEach(function(w) {
          if (sr[w]) sr[w] = sr[w].map(function(k) {
            return rename[k];
          }).filter(function(k) {
            return k;
          });
        });
        if (sr.edits && sr.edits.by) sr.edits = Object.assign({}, sr.edits, { by: pgKeyed(sr.edits.by, rename) });
      }
      if (d.typed) data.typed = TN || d.typed;
      if (d.reads) data.reads = d.reads;
      Object.keys(rename).forEach(function(k) {
        if (rename[k] !== k) (data.keys = Object.assign({}, data.keys))[k] = rename[k];
      });
      if (d.sheet) data.sheet = d.sheet;
      if (avg.length) data.avg = avg;
      if (theirs.some(function(k) {
        return has(pgPer(d), k);
      })) {
        var PR = Object.assign({}, pgPer(d));
        theirs.forEach(function(k) {
          delete PR[k];
        });
        data.look = Object.assign({}, data.look, { per: PR });
        if (!Object.keys(PR).length) delete data.look.per;
        if (!Object.keys(data.look).length) delete data.look;
      }
      if (Object.keys(chosen).length) data.kinds = chosen;
      else delete data.kinds;
      return keepGiven(d, data);
    }
    return { pgBare: pgBare, pgFile: pgFile, pgOthers: pgOthers, pgKept: pgKept, figForm: figForm, pgCounted: pgCounted, pgAlign: pgAlign, tablesAlone: tablesAlone, keysGiven: keysGiven, pgWent: pgWent, pgAdd: pgAdd, pgMeet: pgMeet, pgUnread: pgUnread, pgSwapped: pgSwapped, pgTyped: pgTyped, coins2: coins2, coined: coined, pgRekind: pgRekind, pgNoted: pgNoted, pgLookOf: pgLookOf };
  }

  // apps/bridge/src/carried/ingest-file-plain-values.ts
  var names = { cutIngestFilePlainValues: { fileReader: fileReader, browserStore: browserStore, recordNewerFile: recordNewerFile } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/ingest-file-plain-values.ts", "carried": ["cutIngestFilePlainValues"], "dropped": [], "where": [] });
})();
