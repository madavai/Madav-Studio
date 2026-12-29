/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: dctl
uses on PORTAL ledger.js: ledger
*/
// Controllers on a dashboard, and the what-if cockpit (PORTAL.dctl; plan step CT1 of docs/plan-editor.md, section 17; the owner's
// observations 174 (C6), 176, 238, 274 and 288: "Adds on top, saved with views"; "It should do the work for me"; "controllers driving
// several tiles at once: a slider moves cost, margin and headcount together, a dial sets the month for the page"; "When a capability is
// developed in the future, always make it available for all capabilities ... it should be one core"). Nothing here names a screen or
// touches a page: values in, values out. It owns no slider, no easing and no rule of narrowing of its own: the controller is the
// slide's (PORTAL.motion: its kinds, its cleaner `ctl`, where it stands `span`), drawn by the canvas's own drawing in a tile; what it
// narrows is handed to the page as one more value of the page's own filters (the shape of a page's `F` and of a chart's own view:
// { grouping: { member: 1 } }); a what-if is the per cent of the tile's own what-if (its levers, its limits), never a second scenario.
//
// A controller tile keeps, beside the canvas's thing it holds (`ob`, kind "ctl": its kind `ck`, its name `nm`), what it drives on the
// page, `dv` (values, never code):
//   { d: "month", v? }            one month of the page: it steps through the page's months (the latest twenty-four)
//   { d: "member", g, v? }        one member of the grouping `g`: it steps through its members (the first twenty-four)
//   { d: "what", m, v? }          what if: the measure `m` this much more or less, in per cent (WHAT: the tile's own what-if's limits)
//   { d: "span", m, v? }          a window of the measure `m`'s amounts: the lines whose amount lies between a range's two handles
//                                 (plan step CT3, observation 239: "Months and amounts"); a range on `month` is a window of months
//   { d: "what", m, m2, v? }      a pad (plan step CT6): across the what-if of `m`, up the what-if of `m2`
//   none                          nothing by itself: tiles follow it one by one (a tile's Motion card)
//   v: where it starts, kept by name (a month's key, a member's name, a per cent), so it holds when the data is new
// The page as the rules are asked it: { months: [keys in order], monthName(key)?, dims: [{ key, label, names: [a member's name by its
// place] }], measures: [{ key, label }] }. A reader's own position is kept for the visit as `live`: { <tile id>: a place in its list,
// or a per cent }; a saved view keeps it by name (`view`, `viewPut`).
//
//   MAX, WHAT, LIST, KINDS
//   fits(ck, d)               may a controller of the kind `ck` drive `d` ("month", "member": the four that step through a list;
//                             "what": a slider or a dial, a range)
//   dv(v, page)               a `dv` cleaned against the page (a grouping or a measure the page no longer has: null)
//   offer(ck, page, taken)    what a controller placed drives at once (observation 176): the months where the page has more than
//                             one, else its first grouping of two members or more; chips a grouping of two to twenty-four first;
//                             `taken`: the `dv` of the controllers already there (a grouping is driven by one controller)
//   list(dv, page)            what it steps through now: { keys (a month's key, a member's place), words } ; a what-if: null
//   at(tile, live, page)      where it stands: the reader's position, else its start by name, else the first (a what-if: 0)
//   name(tile, i, page)       the position `i` by name, as a view and a start keep it
//   thing(tile, live, page)   the tile's thing as the canvas draws it now: the slide's controller with its list and its place
//   pins(tiles, live, page, o) -> { F: { grouping: { member: 1 } }, what: { measure: per cent }, said: [{ id, label, value }] }: what
//                             the controllers of the tab that shows (`o.tab`; not given: every tab) hold now; `o.off` (the capability
//                             switched off in Admin Control): nothing
//   keep(rows, C, F, skip?)   the lines that pass (`C`: a grouping's column in a line; "month" the month's), by `pass`
//   pass(F, of, line, skip?, has?)   does the line pass every filter (but `skip`): the one rule, the page's filters too (step AF-G)
//   levers(what, own, m, measures) -> { f, said: ["hours +10%"] }: the factor a tile takes from the cockpit; `own` the tile's own
//                             levers ([[key, label]]: "w:<measure>", "rate", "hours", "all"), `m` its measure
//   follows(kind), mo(mo, kind) the followers a tile takes from a controller (a month, a lit member, how many, a block's side and
//                             its playing: what it shows), never its place, size, turn, fade or colour; a tile's motion kept so
//   view(tiles, live, page) -> { id: a name or a per cent };  viewPut(ct, tiles, page) -> live
//   count(tiles, tab), full(tiles, tab)
//
// One controller on several slides (observation 239, "A row in its card": "Stands on: This slide / These slides…"; "choosing slides
// shows it on each, one position shared"). The controller itself stands on each chosen slide (a thing of that slide, so the things
// there follow it by the motion engine's own rule and a presentation file needs nothing new); those that are one share a key:
//   bond(q)                   the key of a controller: the one it was put there with (`sh`), else its own (its id's letters)
//   standCan(q)               "" or why it stands on its own slide alone (it reads a chart's months or the slide's looks)
//   standOn(key, slides)      the slides it stands on: `slides` [{ id, objs }] -> [ids]
//   standPut(objs, q, id)     -> { objs, why }: the slide's things with the controller put there (its kind, name, values and place;
//                             `id` its new id); refused in words: it stands there already, the slide holds six
//   standDrop(objs, key)      the slide's things without it
//   standSync(objs, q)        -> { objs, n }: the controllers there that are one with `q` take its kind, name and values (each keeps
//                             its own place and size); n: how many changed
//   VALS                      what is one across the slides
PORTAL.dctl = (function () {
  var MAX = 6, WHAT = [-50, 50], LIST = 24, LONG = 60, KINDS = { month: ["slider", "dial", "play", "chips", "range", "drop", "list", "knob"], member: ["chips", "slider", "dial", "play", "drop", "list", "knob"], what: ["slider", "dial", "pad"], span: ["range"] };
  // plan steps CT3 and CT6: a range holds a window (two places, or two amounts), a dropdown and a list start with "All" (no pin) and hold
  // the long lists, a pad drives two what-ifs, a knob steps through a list as chips do
  var TWO = { range: 1, pad: 1 }, ALLK = { drop: 1, list: 1 };
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], SHOWS = { chart: ["month", "member", "top"], blk: ["play", "side", "top"] };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function one(t, n) { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function pct(v) { v = Math.round(+v); return isFinite(v) ? Math.max(WHAT[0], Math.min(WHAT[1], v)) : 0; }
  function signed(v) { return (v > 0 ? "+" : "") + v + "%"; }
  function dimOf(page, g) { var ds = (page && page.dims) || []; for (var i = 0; i < ds.length; i++) if (ds[i] && ds[i].key === g) return ds[i]; return null; }
  function measOf(page, m) { var ms = (page && page.measures) || []; for (var i = 0; i < ms.length; i++) if (ms[i] && ms[i].key === m) return ms[i]; return null; }
  function months(page) { return ((page && page.months) || []).map(String); }
  function isCtl(t) { return isObj(t) && isObj(t.ob) && t.ob.k === "ctl" && typeof t.id === "string"; }
  function fits(ck, d) { return !!KINDS[d] && KINDS[d].indexOf(ck) >= 0; }

  function dv(v, page) {
    if (!isObj(v)) return null; var out = null;
    if (v.d === "month") { if (months(page).length < 1) return null; out = { d: "month" }; if (typeof v.v === "string" && months(page).indexOf(v.v) >= 0) out.v = v.v; }
    else if (v.d === "member") { var d = dimOf(page, v.g); if (!d) return null; out = { d: "member", g: d.key }; if (typeof v.v === "string" && (d.names || []).map(String).indexOf(v.v) >= 0) out.v = v.v; }
    else if (v.d === "what") { var m = measOf(page, v.m); if (!m) return null; out = { d: "what", m: m.key }; var m2 = v.m2 != null ? measOf(page, v.m2) : null; if (m2) out.m2 = m2.key; if (typeof v.v === "number" && pct(v.v)) out.v = pct(v.v); }
    else if (v.d === "span") { var ms = measOf(page, v.m); if (!ms) return null; out = { d: "span", m: ms.key }; }
    return out;
  }
  function offer(ck, page, taken) {
    var mss = (page && page.measures) || [];
    if (ck === "pad") return mss[0] ? { d: "what", m: mss[0].key, m2: (mss[1] || mss[0]).key } : null;      // a pad (CT6): two what-ifs, the page's first two measures
    if (ck === "range") { var tk = {}; (Array.isArray(taken) ? taken : []).forEach(function (x) { if (isObj(x)) tk[x.d] = 1; }); if (months(page).length > 1 && !tk.month) return { d: "month" }; return mss[0] ? { d: "span", m: mss[0].key } : null; }      // a range (CT3): a window of months, else of the first measure's amounts
    var has = {}; (Array.isArray(taken) ? taken : []).forEach(function (x) { if (isObj(x)) has[x.d === "member" ? "g:" + x.g : x.d === "what" ? "w:" + x.m : x.d] = 1; });
    var ds = ((page && page.dims) || []).filter(function (d) { return d && (d.names || []).length >= 2 && !has["g:" + d.key]; });
    var few = ds.filter(function (d) { return d.names.length <= LIST; })[0] || null, mon = months(page).length > 1 && !has.month;
    if (!fits(ck, "month")) return null;                                // a Compare switch and a Stepper drive nothing by themselves: tiles follow them one by one
    if (ck === "chips" || ck === "knob") return few ? { d: "member", g: few.key } : mon ? { d: "month" } : ds[0] ? { d: "member", g: ds[0].key } : null;
    if (ALLK[ck]) return ds[0] ? { d: "member", g: ds.slice().sort(function (a, b) { return b.names.length - a.names.length; })[0].key } : mon ? { d: "month" } : null;      // a dropdown, a list (CT3): the long list first
    return mon ? { d: "month" } : few ? { d: "member", g: few.key } : ds[0] ? { d: "member", g: ds[0].key } : null;
  }
  function monthWord(page, k) {
    if (page && typeof page.monthName === "function") { try { var w = page.monthName(k); if (w) return String(w); } catch (e) {} }
    var m = /^(\d{4})-(\d{2})$/.exec(String(k)); return m && MON[+m[2] - 1] ? MON[+m[2] - 1] + " " + m[1] : String(k);
  }
  function list(v, page, ck) {
    if (!isObj(v)) return null;
    if (ALLK[ck]) { var L0 = list(v, page, "") && (v.d === "month" ? { keys: months(page).slice(-LONG) } : null), Lm = L0 ? { keys: L0.keys, words: L0.keys.map(function (k) { return monthWord(page, k); }) } : list(v, page, "long"); if (!Lm) return null; return { keys: [null].concat(Lm.keys), words: ["All"].concat(Lm.words), all: 1 }; }      // "All" first (no pin), then the long list
    var N = ck === "long" ? LONG : LIST;
    if (v.d === "month") { var ms = months(page).slice(-LIST); return { keys: ms, words: ms.map(function (k) { return monthWord(page, k); }) }; }
    if (v.d === "member") { var d = dimOf(page, v.g); if (!d) return null; var keys = [], words = []; (d.names || []).slice(0, N).forEach(function (n, i) { keys.push(i); words.push(n == null || n === "" ? "Not given" : one(n, 60)); }); return { keys: keys, words: words }; }
    return null;
  }
  function pair(v) { return Array.isArray(v) && v.length === 2 && isFinite(+v[0]) && isFinite(+v[1]) ? [+v[0], +v[1]] : null; }
  // the amounts a window of a measure runs between: the page's own (its lowest and highest line), else 0 to 100
  function ext(page, m) { var x = measOf(page, m), e = x && Array.isArray(x.ext) ? x.ext : null; return e && isFinite(e[0]) && isFinite(e[1]) && e[1] > e[0] ? [Math.floor(e[0]), Math.ceil(e[1])] : [0, 100]; }
  function at(t, live, page) {
    if (!isCtl(t)) return 0; var v = t.dv, lv = isObj(live) ? live[t.id] : undefined, two = TWO[t.ob.ck];
    if (isObj(v) && v.d === "what") { if (two) { var pw = pair(lv) || pair(v.v); return pw ? [pct(pw[0]), pct(pw[1])] : [0, 0]; } return typeof lv === "number" ? pct(lv) : typeof v.v === "number" ? pct(v.v) : 0; }      // a pad: two per cents
    if (isObj(v) && v.d === "span") { var E = ext(page, v.m), cut = function (x) { return Math.max(E[0], Math.min(E[1], Math.round(x))); }, ps = pair(lv) || pair(v.v); return ps ? [cut(ps[0]), cut(ps[1])] : E.slice(); }      // a window of amounts: its whole at first
    var L = list(v, page, t.ob.ck); if (!L) return two ? pair(lv) || [+t.ob.at || 0, t.ob.at2 != null ? +t.ob.at2 : +t.ob.at || 0] : typeof lv === "number" ? lv : +t.ob.at || 0;
    if (two) {                                                          // a range on the months: a window of two places, the latest six at first
      var n2 = L.keys.length, cl = function (x) { return Math.max(0, Math.min(n2 - 1, Math.round(+x || 0))); }, pl = pair(lv); if (pl) return [cl(pl[0]), cl(pl[1])];
      if (typeof v.v === "string" && v.v.indexOf("|") > 0) { var ab = v.v.split("|"), ia = L.keys.indexOf(ab[0]), ib = L.keys.indexOf(ab[1]); if (ia >= 0 && ib >= 0) return [ia, ib]; }
      return [Math.max(0, n2 - 6), Math.max(0, n2 - 1)];
    }
    var n = L.keys.length; if (typeof lv === "number" && isFinite(lv)) return Math.max(0, Math.min(n - 1, Math.round(lv)));
    if (typeof v.v === "string") { var i = v.d === "month" && !L.all ? L.keys.indexOf(v.v) : L.words.indexOf(v.v); if (i < 0 && L.all && v.d === "month") i = L.keys.indexOf(v.v); if (i >= 0) return i; }
    return v.d === "month" && !L.all ? Math.max(0, n - 1) : 0;          // a dropdown and a list start on "All"                    // the months start on the latest, a grouping on its first member
  }
  function name(t, i, page) {
    if (!isCtl(t) || !isObj(t.dv)) return null; var pi = pair(i);
    if (pi && (t.dv.d === "what" || t.dv.d === "span")) return t.dv.d === "what" ? pct(pi[0]) + "|" + pct(pi[1]) : Math.round(pi[0]) + "|" + Math.round(pi[1]);      // two values kept by name as "a|b" (plan steps CT3, CT6)
    if (t.dv.d === "what") return pct(i);
    var L = list(t.dv, page, t.ob.ck); if (!L || !L.keys.length) return null; var one1 = function (x) { x = Math.max(0, Math.min(L.keys.length - 1, Math.round(+x || 0))); return t.dv.d === "month" && L.keys[x] != null ? String(L.keys[x]) : String(L.words[x]); };
    if (pi) return one1(pi[0]) + "|" + one1(pi[1]);
    return one1(i);
  }
  function thing(t, live, page) {
    if (!isCtl(t)) return null; var ob = t.ob, v = t.dv, q = { k: "ctl", id: t.id, ck: ob.ck }; if (ob.nm) q.nm = ob.nm; if (isObj(ob.wf)) q.wf = ob.wf;      // wired by a formula (plan step FX6): the one mover follows it
    if (isObj(v) && v.d === "what") { q.lo = WHAT[0]; q.hi = WHAT[1]; var w0 = at(t, live, page); if (TWO[ob.ck]) { q.lo2 = WHAT[0]; q.hi2 = WHAT[1]; q.at = w0[0]; q.at2 = w0[1]; q.nx = (measOf(page, v.m) || {}).label || v.m; q.ny = (measOf(page, v.m2 || v.m) || {}).label || v.m2 || v.m; } else q.at = w0; return q; }
    if (isObj(v) && v.d === "span") { var E2 = ext(page, v.m), a2 = at(t, live, page); q.lo = E2[0]; q.hi = E2[1]; q.at = a2[0]; q.at2 = a2[1]; return q; }      // a window of amounts (CT3)
    var L = list(v, page, ob.ck);
    if (L && L.words.length >= 2) { q.list = L.words.slice(); var a3 = at(t, live, page); if (TWO[ob.ck] && Array.isArray(a3)) { q.at = a3[0]; q.at2 = a3[1]; } else q.at = a3; return q; }
    ["lo", "hi", "list", "s", "lk", "lo2", "hi2", "nx", "ny", "at2", "sc"].forEach(function (k) { if (ob[k] !== undefined) q[k] = ob[k]; });      // it drives nothing by itself: the slide's controller as it is kept (the looks too, step AF-E2)
    var lv2 = isObj(live) ? live[t.id] : undefined; if (pair(lv2) && TWO[ob.ck]) { q.at = pair(lv2)[0]; q.at2 = pair(lv2)[1]; } else q.at = typeof lv2 === "number" ? lv2 : ob.at; if (ob.s !== undefined) q.s = ob.s;
    return q;
  }
  function pins(tiles, live, page, o) {
    o = o || {}; var out = { F: {}, what: {}, R: {}, said: [] }; if (o.off) return out;
    (Array.isArray(tiles) ? tiles : []).forEach(function (t) {
      if (!isCtl(t) || t.hide || !isObj(t.dv)) return; if (o.tab !== undefined && (t.tab || "") !== (o.tab || "")) return;
      var v = dv(t.dv, page); if (!v || !fits(t.ob.ck, v.d)) return;
      if (v.d === "what") {
        var p = at(t, live, page), ws = Array.isArray(p) ? [[v.m, p[0]], [v.m2 || v.m, p[1]]] : [[v.m, p]];      // a pad: across one what-if, up the other (CT6)
        ws.forEach(function (w) { if (out.what[w[0]] !== undefined || !w[1]) return; out.what[w[0]] = w[1]; out.said.push({ id: t.id, label: "What if", value: ((measOf(page, w[0]) || {}).label || w[0]) + " " + signed(w[1]) }); }); return;
      }
      if (v.d === "span") {                                             // a window of a measure's amounts (CT3): only the lines inside it
        if (out.R[v.m]) return; var E3 = ext(page, v.m), sp = at(t, live, page), lo = Math.min(sp[0], sp[1]), hi = Math.max(sp[0], sp[1]); if (lo <= E3[0] && hi >= E3[1]) return;
        out.R[v.m] = [lo, hi]; out.said.push({ id: t.id, label: (measOf(page, v.m) || {}).label || v.m, value: lo + " to " + hi }); return;
      }
      var key = v.d === "month" ? "month" : v.g; if (out.F[key]) return;      // a grouping is driven by one controller: the first holds
      var L = list(v, page, t.ob.ck); if (!L || L.keys.length < 2) return;
      var i = at(t, live, page), s = {};
      if (Array.isArray(i)) {                                           // a window of months (CT3): every month between the two handles
        var a = Math.min(i[0], i[1]), b = Math.max(i[0], i[1]); for (var j = a; j <= b; j++) s[L.keys[j]] = 1; out.F[key] = s;
        out.said.push({ id: t.id, label: "Month", value: a === b ? L.words[a] : L.words[a] + " to " + L.words[b] }); return;
      }
      if (L.all && i === 0) return;                                     // "All": no pin
      s[L.keys[i]] = 1; out.F[key] = s;
      out.said.push({ id: t.id, label: v.d === "month" ? "Month" : (dimOf(page, v.g).label || v.g), value: L.words[i] });
    });
    return out;
  }
  // THE ONE RULE of a line that passes the filters (step AF-G, the audit's row 8): `F` { grouping: { member: 1 } }, `of(line, grouping)`
  // the line's member, `skip` a grouping left out (a filter's own list counts without itself), `has(grouping)` whether the lines know it
  // (a grouping they do not hold is no filter of theirs); the page's filters (PORTAL.kpiHost), a chart's own view and a controller's pins
  function pass(F, of, r, skip, has) { for (var k in F) { if (k === skip || (has && !has(k))) continue; if (!F[k][of(r, k)]) return false; } return true; }
  // the lines whose amount of a measure lies inside a window (plan step CT3): `R` { measure: [lo, hi] }, `val(line, measure)` its amount
  function within(rows, R, val) { if (!isObj(R) || !Array.isArray(rows) || !Object.keys(R).length) return rows; return rows.filter(function (r) { for (var m in R) { var x = +val(r, m); if (!(x >= R[m][0] && x <= R[m][1])) return false; } return true; }); }
  // the lines that pass, worked out once per list of lines and filters (plan step PF4): the same filters on the same lines are the same
  // list, by identity, so a figure asked of them is asked once (PORTAL.ledger); the filters' text is read as they stand at the call
  function keep(rows, C, F, skip) {
    if (Array.isArray(skip)) { var F9 = {}; Object.keys(F || {}).forEach(function (k) { if (skip.indexOf(k) < 0) F9[k] = F[k]; }); F = F9; skip = ""; }      // several left out (a tile's own filters: step FL1b)
    if (!isObj(F) || !isObj(C) || !Array.isArray(rows) || !Object.keys(F).some(function (d) { return d !== skip && C[d] !== undefined; })) return rows;
    var of = function (r, d) { return r[C[d]]; }, has = function (d) { return C[d] !== undefined; }, work = function () { return rows.filter(function (r) { return pass(F, of, r, skip, has); }); };
    var LG = typeof PORTAL !== "undefined" && PORTAL.ledger; if (!LG || !LG.once) return work();
    var key = "keep|" + (skip || "") + "|" + Object.keys(F).sort().filter(function (d) { return d !== skip && C[d] !== undefined && isObj(F[d]); }).map(function (d) { return d + "@" + C[d] + ":" + Object.keys(F[d]).filter(function (k) { return !!F[d][k]; }).sort().join(","); }).join(";");
    return LG.once(rows, key, work);
  }
  function levers(what, own, m, measures) {
    var out = { f: 1, said: [] }; if (!isObj(what)) return out; own = Array.isArray(own) ? own : [];
    Object.keys(what).sort().forEach(function (k) {
      var p = pct(what[k]); if (!p) return;
      var hit = own.filter(function (L) { return L && (L[0] === "w:" + k || L[0] === k); })[0] || (k === m ? ["all", ""] : null); if (!hit) return;
      var ms = Array.isArray(measures) ? measures.filter(function (x) { return x && x.key === k; })[0] : null, label = hit[1] || (ms && ms.label) || k;
      out.f *= 1 + p / 100; out.said.push((typeof PORTAL !== "undefined" && PORTAL.exact ? PORTAL.exact.word(label) : String(label).toLowerCase()) + " " + signed(p));
    });
    return out;
  }
  function follows(kind) { return (SHOWS[kind] || []).slice(); }
  function mo(m, kind) {
    if (!isObj(m) || !isObj(m.by) || m.by.d !== "ctl" || !Array.isArray(m.f)) return m || null;
    var can = follows(kind), f = m.f.filter(function (x) { return x && can.indexOf(x.p) >= 0; }); if (!f.length) return null;
    var out = { by: m.by }; if (m.ease) out.ease = m.ease; out.f = f; return out;
  }
  function view(tiles, live, page) {
    var out = {}, n = 0; (Array.isArray(tiles) ? tiles : []).forEach(function (t) { if (!isCtl(t) || !isObj(t.dv)) return; var v = name(t, at(t, live, page), page); if (v != null) { out[t.id] = v; n++; } });
    return n ? out : null;
  }
  function viewPut(ct, tiles, page) {
    var live = {}; if (!isObj(ct)) return live;
    (Array.isArray(tiles) ? tiles : []).forEach(function (t) {
      if (!isCtl(t) || !isObj(t.dv) || ct[t.id] === undefined) return; var v = ct[t.id];
      if (typeof v === "string" && v.indexOf("|") > 0 && (t.dv.d === "what" || t.dv.d === "span")) { var nb = v.split("|").map(Number); if (pair(nb)) live[t.id] = t.dv.d === "what" ? [pct(nb[0]), pct(nb[1])] : nb; return; }      // two values by name (CT3, CT6)
      if (t.dv.d === "what") { if (typeof v === "number") live[t.id] = pct(v); return; }
      var L = list(t.dv, page, t.ob.ck); if (!L || typeof v !== "string") return;
      var ix = function (w) { var i = t.dv.d === "month" ? L.keys.indexOf(w) : -1; return i >= 0 ? i : L.words.indexOf(w); };
      if (v.indexOf("|") > 0 && TWO[t.ob.ck]) { var ab = v.split("|"), ia = ix(ab[0]), ib = ix(ab[1]); if (ia >= 0 && ib >= 0) live[t.id] = [ia, ib]; return; }
      var i = ix(v); if (i >= 0) live[t.id] = i;
    });
    return live;
  }
  function count(tiles, tab) { return (Array.isArray(tiles) ? tiles : []).filter(function (t) { return isCtl(t) && (tab === undefined || (t.tab || "") === (tab || "")); }).length; }
  function full(tiles, tab) { return count(tiles, tab) >= MAX; }

  // ---- one controller on several slides
  var SH = /^s[a-z0-9]{7}$/, OID = /^o[a-z0-9]{7}$/, VALS = ["ck", "nm", "lo", "hi", "list", "at", "s", "at2", "lo2", "hi2", "nx", "ny"];      // a range's second handle, a pad's second axis and its names (plan steps CT3, CT6)
  function isC(q) { return isObj(q) && q.k === "ctl" && typeof q.id === "string"; }
  function bond(q) { return !isC(q) ? "" : typeof q.sh === "string" && SH.test(q.sh) ? q.sh : OID.test(q.id) ? "s" + q.id.slice(1) : ""; }
  function standCan(q) { return !isC(q) || !bond(q) ? "This is no controller." : q.src ? "A controller that reads a chart's months stands on its own slide." : q.lk ? "A controller of the looks stands on its own slide." : ""; }
  function standOn(key, slides) { return !key ? [] : (Array.isArray(slides) ? slides : []).filter(function (s) { return isObj(s) && Array.isArray(s.objs) && s.objs.some(function (q) { return bond(q) === key; }); }).map(function (s) { return s.id; }); }
  function standPut(objs, q, id) {
    objs = Array.isArray(objs) ? objs : []; var key = bond(q), why = standCan(q);
    if (why) return { objs: objs, why: why };
    if (objs.some(function (x) { return bond(x) === key; })) return { objs: objs, why: "It stands there already." };
    if (objs.filter(isC).length >= MAX) return { objs: objs, why: "A slide holds up to 6 controllers." };
    if (typeof id !== "string" || !OID.test(id) || objs.some(function (x) { return isObj(x) && x.id === id; })) return { objs: objs, why: "It could not be put there." };
    var c = { k: "ctl", id: id, x: q.x, y: q.y, w: q.w, h: q.h, sh: key };
    VALS.forEach(function (k) { if (q[k] !== undefined) c[k] = JSON.parse(JSON.stringify(q[k])); });
    return { objs: objs.concat([c]), why: "" };
  }
  function standDrop(objs, key) { objs = Array.isArray(objs) ? objs : []; return key ? objs.filter(function (x) { return bond(x) !== key; }) : objs; }
  function standSync(objs, q) {
    objs = Array.isArray(objs) ? objs : []; var key = bond(q), n = 0; if (!key || standCan(q)) return { objs: objs, n: 0 };
    var out = objs.map(function (x) {
      if (x === q || bond(x) !== key) return x;
      if (VALS.every(function (k) { return JSON.stringify(x[k]) === JSON.stringify(q[k]); })) return x;
      var c = {}; Object.keys(x).forEach(function (k) { if (VALS.indexOf(k) < 0 && k !== "src" && k !== "lk") c[k] = x[k]; });
      VALS.forEach(function (k) { if (q[k] !== undefined) c[k] = JSON.parse(JSON.stringify(q[k])); }); n++; return c;
    });
    return { objs: n ? out : objs, n: n };
  }

  // a press on a mark that stands for several members at once (a quarter: its months; step CP1b): a pair's value is one member or a list of them.
  // `set(v)` what the grouping keeps then, `only(s, v)` whether it keeps exactly that, `join(pairs)` one pair a grouping
  function set(v) { var s = {}; [].concat(v).forEach(function (k) { s[k] = 1; }); return s; }
  function only(s, v) { var l = Object.keys(set(v)); return !!s && Object.keys(s).length === l.length && l.every(function (k) { return !!s[k]; }); }
  function join(pairs) { var by = {}, out = []; pairs.forEach(function (p) { if (by[p[0]]) by[p[0]][1] = [].concat(by[p[0]][1], p[1]); else out.push(by[p[0]] = [p[0], p[1]]); }); return out; }
  return { set: set, only: only, join: join, MAX: MAX, WHAT: WHAT.slice(), LIST: LIST, KINDS: KINDS, fits: fits, dv: dv, offer: offer, list: list, at: at, name: name, thing: thing, pins: pins, keep: keep, within: within, ext: ext, TWO: TWO, ALLK: ALLK, LONG: LONG, pass: pass, levers: levers, follows: follows, mo: mo, view: view, viewPut: viewPut, count: count, full: full,
    VALS: VALS.slice(), bond: bond, standCan: standCan, standOn: standOn, standPut: standPut, standDrop: standDrop, standSync: standSync };
})();
