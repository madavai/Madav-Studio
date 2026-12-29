  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: arrowDo, countSaid, grabMany, handIds, inMany, laid, MANY, manyAbout, manyAll, manyDel, manyDo, manyFrame, manyLook, manyMenu, manyOn,
    manyPress, manySet, moveSay, nodesOf, placeMany, seqPut, shownOf, tabLeft, underThem, WITH
  offers on PORTAL: nothing
  uses model.js: env, h, HT, HTF, root, SIZES
  uses kpi.js: apply, askName, at, backTo, CARM, closes, copy, freeMap, full, geoOf, HELD (set), isFree, JARM, joinPaint, JSEL (set), layout (set),
    LINE, PL, place, pushUndo, roomWhy, saveNow, seat, seen, snapNow, start, state, stateOf, tabNow, tabsOf, undoSnap (set), wide, widthOf
  uses hand.js: ASKS, dashTell, editOn, EDRAW, fxJoin (set), fxUndo, GRID, lookHold (set), mark, noClick, PICK, REACH, sel (set), select, snapCols,
    stepsChoose, tileOf, unselect, wgOf
  uses heads.js: saidOf
  uses markmenu.js: HOLDON, MIC
  uses window.js: closeWin, fxBase, THING, thingClean
  uses on PORTAL places.js: places
  uses on PORTAL headdraw.js: headDraw
  set by hand.js: MANY. Why: one tile, the steps or nothing is chosen instead, the editing ends, or a new engine takes over what was chosen. Taken
    apart: with `sel`, JSEL and WITH it is one thing, what is in hand, and gets one holder.
  set by hand.js: WITH. Why: choosing more with each press ends with the choice or the editing, or is taken over by a new engine. Taken apart: as for
    MANY.
  set by markmenu.js: WITH. Why: "Choose with others" in a tile's menu starts it, a right click ends it. Taken apart: as for MANY.
  */
  // ---- several tiles chosen, and a tile moved by the arrow keys (step PC1b, the points B9, B10 and B14; the owner's list of the deep dive: "Choose
  // several tiles and move, size, colour or delete them together", "same panel, same Undo"). On the editing screen alone. Two or more tiles of
  // the tab that shows are chosen together (`MANY`, in the order they were chosen); no one tile is then in hand (`sel` is ""), so whatever
  // belongs to one tile rests. What is chosen, framed and lined up is the canvas's one rule (PORTAL.canvas.picked, inFrame, lineUp), where
  // they land PORTAL.places (`close` and `settle` with a list in hand, `fill`, `shares`), their look the one writer of a look
  // (PORTAL.canvas.lookWrite). Every act is one step of the dashboard's Undo and changes no figure.
  var MANY = [], WITH = false;      // `WITH`: a finger chooses one more with each press ("Choose with others"), until an empty place or Escape
  function shownOf() { var ts = tabsOf(), t = ts.length ? tabNow(ts) || "" : null; return (layout || []).filter(function (it) { return !it.hide && (t === null || (it.tab || "") === t); }); }
  function inMany(id) { return MANY.indexOf(id) >= 0; }
  function handIds() { return MANY.length ? MANY.slice() : sel ? [sel] : []; }      // what is in hand: several, one or none
  function manySet(ids) {
    /*app<*/
    if (!editOn()) return; var ok = shownOf().map(function (it) { return it.id; }); ids = ids.filter(function (id, i, a) { return a.indexOf(id) === i && ok.indexOf(id) >= 0; });
    if (ids.length < 2) { MANY = []; if (ids.length) select(ids[0]); else unselect(); return; }
    if (JSEL) { JSEL = ""; joinPaint(); } stepsChoose(false); if (sel) closeWin(); sel = ""; MANY = ids; LINE.calm(); mark();
    /*>app*/
  }
  // the board drawn on another tab: a tile in hand that does not stand there is let go of, so nothing acts on what is not in sight
  function tabLeft(t) {
    if (!editOn() || !(sel || MANY.length)) return; var here = function (id) { var i = at(id); return i >= 0 && (layout[i].tab || "") === (t || ""); };
    if (MANY.length ? MANY.every(here) : here(sel)) return; sel = ""; MANY = []; WITH = false; dashTell();
  }
  function manyPress(id) { manySet(PORTAL.canvas.picked(handIds(), [id])); }
  function manyAll() { manySet(shownOf().map(function (it) { return it.id; })); }
  // the tiles that stand whole in a frame drawn on the screen (`r`: left, top, width, height in the window), beside those chosen before
  function manyFrame(r, add) { if (!GRID) return; manySet((add ? handIds() : []).concat(PORTAL.canvas.inFrame({ x: r[0], y: r[1], w: r[2], h: r[3] }, nodesOf().map(function (n) { var b = n.getBoundingClientRect(); return { id: wgOf(n), x: b.left, y: b.top, w: b.width, h: b.height }; }), 1))); }
  function nodesOf() { return Array.prototype.slice.call(GRID ? GRID.querySelectorAll(":scope > [data-wg]") : []); }
  function countSaid(n) { return n === 1 ? "1 tile" : n + " tiles"; }
  // what the panel reads of them: each one's look (a text's or a picture's is its thing's own), its width or place; the rows ask what they share
  function manyAbout() {
    /*app<*/
    MANY = MANY.filter(function (id) { return at(id) >= 0 && !layout[at(id)].hide; }); if (MANY.length < 2 || !editOn()) return null; var free = isFree() && wide();
    return { n: MANY.length, ids: MANY.slice(), free: free, sizes: SIZES.map(function (z) { return [z[0], z[1]]; }), tiles: MANY.map(function (id) { var it = layout[at(id)], a = free ? seat[id] : null, f = lookOf(it); return { id: id, look: Object.assign({}, fxBase(it), f || {}), set: Object.keys(f || {}), size: "w" + widthOf(it), at: a ? a.slice() : null }; }) };
    /*>app*/
  }
  function lookOf(it) { return (THING[it.kind] && it.ob ? it.ob.f : it.fx) || null; }
  // one value of the look of all of them: a colour followed while its window is open is one step however long, and its Cancel gives back what stood before, as for one tile (`lookSet`)
  function manyLook(k, v, o) {
    /*app<*/
    o = o || {}; if (!MANY.length || !editOn()) return false;
    if (o.cancel) { var H0 = lookHold; lookHold = null; if (H0 && H0.id === "*" && H0.pushed) { LINE.drop(); backTo(stateOf(H0.snap)); } return true; }
    if ((o.live || o.alpha != null) && !(lookHold && lookHold.id === "*")) lookHold = { id: "*", snap: snapNow(), pushed: false };
    var put = [[k, v]], any = false, nl = layout.slice(); if (k === "fill" && o.alpha != null && isFinite(+o.alpha)) put.unshift(["fa", Math.max(0, Math.min(95, Math.round(+o.alpha))) || undefined]);
    MANY.forEach(function (id) {
      var x = at(id), it = layout[x], d = copy(it), th = THING[d.kind] && d.ob, f = lookOf(it);
      put.forEach(function (p) { f = PORTAL.canvas.lookWrite(f, p[0], /^[bius]$/.test(p[0]) || p[0] === "sh" ? (p[1] === undefined ? undefined : p[1] ? 1 : 0) : p[1], th ? null : fxBase(it)); });
      if (th) { if (f) d.ob.f = f; else delete d.ob.f; d.ob = thingClean(d.ob, d.kind) || it.ob; } else if (f) d.fx = f; else delete d.fx;
      if (JSON.stringify(d) !== JSON.stringify(it)) { nl[x] = d; any = true; }
    });
    if (any) {
      var H = lookHold, n0 = LINE.mark(); if (H) { if (H.pushed) fxJoin = true; else LINE.calm(); }
      try { fxUndo("*", k); layout = nl; saveNow("", true); } finally { fxJoin = false; } if (H && LINE.mark() > n0) H.pushed = true;
    }
    if (!o.live) lookHold = null; return any;
    /*>app*/
  }
  // tiles given places on a free canvas together ({ id: place }), the others making room; -> whether anything stands elsewhere than before
  function placeMany(to) {
    var ids = Object.keys(to), tab = layout[at(ids[0])].tab || ""; HELD = ids; ids.forEach(function (id) { delete layout[at(id)].over; });
    if (closes(tab)) { layout.forEach(function (it) { if (seat[it.id]) it.at = to[it.id] || seat[it.id]; }); return; }      // the others close up round them as they are kept (`closeUp`)
    var by = {}; PL.settle(layout.filter(function (it) { return seat[it.id]; }).map(function (it) { return { id: it.id, at: seat[it.id], over: it.over }; }), ids, to).forEach(function (o) { by[o.id] = o; });
    layout.forEach(function (it) { var o = by[it.id]; if (o) { it.at = o.at; if (o.over) it.over = 1; else delete it.over; } });
  }
  // what such an act says at the foot, once (the editing screen says the same as it is told, under the same name): with its Undo where something moved
  function moveSay(r) { if (r && r.said) PORTAL.said.say(r.said, Object.assign({ as: "edit" }, r.ok ? null : { undo: false })); }
  function standsNow() { return JSON.stringify(layout.map(function (o) { return [o.id, o.at, o.over, o.size, o.hpx]; })); }
  // an act that puts tiles elsewhere or gives them another size: one step, or none where all stand as they stood (then `why` is said) -> { ok, said }
  function laid(snap0, fn, msg, why, burst) {
    var was = standsNow(), n0 = LINE.mark(); if (burst) fxUndo("*", burst); else { pushUndo(snap0); undoSnap = "1"; } start(); fn(); saveNow(msg, true);
    if (standsNow() !== was) return { ok: true, said: state.said };
    if (LINE.mark() > n0) { LINE.drop(); undoSnap = LINE.size() ? "1" : null; }      // (the same figure typed again joined the step before it: that one stays)
     backTo(stateOf(snap0)); state.said = why || ""; env.render(); return { ok: false, said: why || "" };
  }
  // the rows of the panel's card Arrange and Size: how is an align or a spread of the canvas's rule on a free canvas, "samew", "sameh", "fill" everywhere
  function manyDo(how, v) {
    /*app<*/
    var ids = MANY.filter(function (id) { return at(id) >= 0; }); if (ids.length < 2 || !editOn()) return null; var free = isFree() && wide(), snap0 = snapNow(), to = {}, n = ids.length, r;
    var A = function (id) { return seat[id].slice(); }, read = ids.slice().sort(function (a, b) { return free ? seat[a][1] - seat[b][1] || seat[a][0] - seat[b][0] : at(a) - at(b); });
    if (free && ids.some(function (id) { return !seat[id]; })) return null;
    if (how === "w" || how === "h" || how === "samew" || how === "sameh") {
      var first = layout[at(ids[0])], W = how === "w" ? v : how === "samew" ? (free ? seat[ids[0]][2] : "w" + widthOf(first)) : 0;
      if (free) {
        var Hh = how === "h" ? +v : how === "sameh" ? Math.max.apply(null, ids.map(function (id) { return seat[id][3]; })) : 0;
        ids.forEach(function (id) { var a = A(id); if (W) { a[2] = Math.max(2, Math.min(12, +W)); a[0] = Math.min(a[0], 13 - a[2]); } if (Hh) a[3] = Math.max(1, Math.min(40, Hh)); to[id] = a; });
        // made wider they may meet each other: in reading order each stands clear of those before it
        read.forEach(function (id, i) { read.slice(0, i).forEach(function (o) { var a = to[id], b = to[o]; if (a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]) { if (b[0] + b[2] + a[2] <= 13) a[0] = b[0] + b[2]; else a[1] = b[1] + b[3]; } }); });
        r = laid(snap0, function () { placeMany(to); }, W ? countSaid(n) + " are one width." : countSaid(n) + " are one height.", W ? "They are one width already." : "They are one height already.", how === "w" || how === "h" ? how : ""); return r;
      }
      if (W) { r = laid(snap0, function () { HELD = ids; ids.forEach(function (id) { layout[at(id)].size = W; }); }, countSaid(n) + " are one width.", "They are one width already."); return r; }
      return manyHigh(ids, snap0);
    }
    if (how === "fill") {
      var S = PL.shares(n), k = 0, plan = [], lines = []; S.forEach(function (l) { lines.push(l.map(function (w) { plan.push({ id: read[k++], w: w }); return read[k - 1]; })); });
      var say1 = S.length === 1 ? countSaid(n) + " fill one row." : countSaid(n) + " fill " + S.length + " rows.";
      if (free) {
        var top = Math.min.apply(null, ids.map(function (id) { return seat[id][1]; })), y = top;
        S.forEach(function (l) { var row = plan.splice(0, l.length), high = Math.max.apply(null, row.map(function (p) { return seat[p.id][3]; })), c = 1; row.forEach(function (p) { to[p.id] = [c, y, p.w, high]; c += p.w; }); y += high; });
        r = laid(snap0, function () { placeMany(to); }, say1, "They fill the row already."); return r;
      }
      r = laid(snap0, function () { HELD = ids; plan.forEach(function (p) { layout[at(p.id)].size = "w" + p.w; }); rowPut(lines); }, say1, "They fill the row already."); return r;
    }
    if (!free) return null;
    var G = geoOf(GRID), by = PORTAL.canvas.lineUp(how, ids.map(function (id) { return PL.box(seat[id], G); })), st = snapCols() ? 1 : 0.25;
    ids.forEach(function (id, i) { var a = A(id), b = PL.box(a, G), c = PL.at({ x: b.x + by[i].dx, y: b.y + by[i].dy, w: b.w, h: b.h }, G, { step: how === "dh" || how === "dv" ? 0.25 : st, keep: [a[2], a[3]] }); if (c) { if (/^a(left|center|right)$|^dh$/.test(how)) c[1] = a[1]; else c[0] = a[0]; to[id] = c; } else to[id] = a; });
    // lined up they would lie on each other (tiles never do): the later ones stand clear, under or beside the ones before
    var side = /^a(top|middle|bottom)$/.test(how); read.forEach(function (id, i) { for (var g = 0; g < 40; g++) { var a = to[id], o = read.slice(0, i).map(function (x) { return to[x]; }).filter(function (b) { return a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]; })[0]; if (!o) break; if (side && o[0] + o[2] + a[2] <= 13) a[0] = o[0] + o[2]; else a[1] = o[1] + o[3]; } });
    r = laid(snap0, function () { placeMany(to); }, how === "dh" || how === "dv" ? "Equal gaps between " + countSaid(n) + "." : countSaid(n) + " are lined up.", how === "dh" || how === "dv" ? "Their gaps are as equal as their places allow." : "They are lined up already."); return r;
    /*>app*/
  }
  // one height in rows: the tiles of one row are as high as its highest already; a chart that has a height of its own takes the difference, one that is as high as what it holds is named
  function manyHigh(ids, snap0) {
    var hs = {}, not = []; nodesOf().forEach(function (n) { hs[wgOf(n)] = n.offsetHeight; }); var most = Math.max.apply(null, ids.map(function (id) { return hs[id] || 0; }));
    var r = laid(snap0, function () { ids.forEach(function (id) { var it = layout[at(id)], d = most - (hs[id] || most); if (d < 2) return; if (it.type === "kpi" && !it.kind && HTF[it.form]) it.hpx = Math.max(100, Math.min(700, Math.round(HT(it) + d))); else not.push(saidOf(it)); }); }, "", "They are one height already.");
    if (r.ok || not.length) state.said = not.length ? "As high as what it holds: " + not.join(", ") + "." : countSaid(ids.length) + " are one height."; return { ok: r.ok, said: state.said };
  }
  // ---- in rows: where each tile stands; and tiles put in the order as a block
  function linesOf(L) { var row = 0, left = 12, on = {}; L.forEach(function (id) { var w = widthOf(layout[at(id)]); if (w > left) { row++; left = 12; } on[id] = [row, 12 - left]; left -= w; }); return on; }      // the row and the column each tile stands in, from the order and the widths alone
  function seqPut(ids, to, after) { var mv = ids.map(function (id) { return layout[at(id)]; }); layout = layout.filter(function (it) { return mv.indexOf(it) < 0; }); var y = at(to); layout.splice.apply(layout, [y < 0 ? layout.length : y + (after ? 1 : 0), 0].concat(mv)); }
  // tiles whose widths fill whole rows (`plan`: [[ids of a row], ...]) put as a block at the place nearest to the first of them where each row of them stands on one line once the others have closed up; the start of the tab always is one
  function rowPut(plan) {
    var ids = [].concat.apply([], plan), was = layout, L = shownOf().map(function (it) { return it.id; }), at0 = L.indexOf(ids[0]), rest = L.filter(function (id) { return ids.indexOf(id) < 0; }), from = L.slice(0, at0).filter(function (id) { return ids.indexOf(id) < 0; }).length, best = null;
    for (var k = 0; k <= rest.length; k++) {
      layout = was.slice(); if (rest.length) { if (k < rest.length) seqPut(ids, rest[k], false); else seqPut(ids, rest[k - 1], true); }
      var on = linesOf(flowNow(ids));
      if (plan.every(function (l) { return l.every(function (id) { return on[id][0] === on[l[0]][0]; }); }) && (!best || Math.abs(k - from) < best.d)) best = { d: Math.abs(k - from), l: layout };
    }
    layout = best ? best.l : was;
  }
  // the order of the tab's tiles once they have closed up round those in hand
  function flowNow(ids) { var L = shownOf(); return closes(L.length ? L[0].tab : "") ? PL.fill(L.map(function (it) { var w = widthOf(it); return { id: it.id, w: w, wide: full(it, w) }; }), ids) : L.map(function (it) { return it.id; }); }
  // ---- the arrow keys (B14): on a free canvas a column or a row (a quarter with "Snap to columns" off), three with Shift; in rows Left and Right one
  // place earlier or later, Up and Down to the row above or below. What cannot move says why -> { ok, said }, null where nothing is in hand
  function arrowDo(way, far) {
    /*app<*/
    var ids = handIds().filter(function (id) { return at(id) >= 0; }); if (!ids.length || !editOn()) return null; var one = ids.length === 1 ? "“" + saidOf(layout[at(ids[0])]) + "”" : countSaid(ids.length), snap0 = snapNow(), r;
    function no(t) { return { ok: false, said: ids.length > 1 ? t.replace(/^It (stands|is) /, function (a, w) { return w === "is" ? "They are " : "They stand "; }) : t }; }
    if (!wide()) return no("In a narrow window the tiles stand under each other. Drag a tile by its title, or move it in a wider window.");
    if (isFree()) {
      ids = ids.filter(function (id) { return seat[id]; }); if (!ids.length) return no("This tile is not on the tab that shows."); var st = (snapCols() ? 1 : 0.25) * (far ? 3 : 1), d = { l: [-st, 0], r: [st, 0], u: [0, -st], d: [0, st] }[way];
      var x0 = Math.min.apply(null, ids.map(function (id) { return seat[id][0]; })), x1 = Math.max.apply(null, ids.map(function (id) { return seat[id][0] + seat[id][2]; })), y0 = Math.min.apply(null, ids.map(function (id) { return seat[id][1]; }));
      var dx = Math.max(1 - x0, Math.min(13 - x1, d[0])), dy = Math.max(1 - y0, d[1]); if (!dx && !dy) return no(way === "u" ? "It stands at the top already." : "It stands at the edge of the page already.");
      if (ids.length === 1) { var id0 = ids[0], a = PL.clean([seat[id0][0] + dx, seat[id0][1] + dy, seat[id0][2], seat[id0][3]]); r = laid(snap0, function () { place(id0, a, !!layout[at(id0)].over); }, "", "The tiles round it close up: it stands where it stood."); if (r.ok) { var b = layout[at(id0)].at || a; state.said = one + " stands at column " + qSaid(b[0]) + ", row " + qSaid(b[1]) + "."; r.said = state.said; } return r; }
      var to = {}; ids.forEach(function (id) { var s = seat[id]; to[id] = PL.clean([s[0] + dx, s[1] + dy, s[2], s[3]]) || s.slice(); });
      r = laid(snap0, function () { placeMany(to); }, one + " moved a step.", "The tiles round them close up: they stand where they stood."); return r;
    }
    var L = shownOf().map(function (it) { return it.id; }), read = L.filter(function (id) { return ids.indexOf(id) >= 0; }), rest = L.filter(function (id) { return ids.indexOf(id) < 0; }), was = L.join("|"), back = way === "l" || way === "u", from = L.indexOf(read[0]), S0 = linesOf(L), r0 = S0[read[0]], best = null;
    if (/[lr]/.test(way) ? (back ? from === 0 : L.indexOf(read[read.length - 1]) === L.length - 1) : r0[0] === (back ? 0 : S0[L[L.length - 1]][0])) return no(/[lr]/.test(way) ? (back ? "It is first already." : "It is last already.") : back ? "It stands in the first row already." : "It stands in the last row already.");
    // every place the others leave, as the tab stands once they have closed up round it: that way, the nearest; up and down the next row, there the nearest to where it stands now
    for (var k = 0; k <= rest.length; k++) {
      var keep = layout.slice(); if (k < rest.length) seqPut(read, rest[k], false); else seqPut(read, rest[k - 1], true); var now = flowNow(read); layout = keep; if (now.join("|") === was) continue;
      var p1 = now.indexOf(read[0]), s1 = linesOf(now)[read[0]], d1 = /[lr]/.test(way) ? (back ? from - p1 : p1 - from) : (back ? r0[0] - s1[0] : s1[0] - r0[0]); if (d1 < 1) continue; if (/[ud]/.test(way)) d1 = d1 * 100 + Math.abs(s1[1] - r0[1]);
      if (!best || d1 < best.d) best = { d: d1, k: k };
    }
    if (best) {
      r = laid(snap0, function () { HELD = read; if (best.k < rest.length) seqPut(read, rest[best.k], false); else seqPut(read, rest[best.k - 1], true); }, "", ""); L = shownOf().map(function (it) { return it.id; });
      state.said = one + (ids.length === 1 ? " stands at place " : " stand from place ") + (L.indexOf(read[0]) + 1) + " of " + L.length + "."; seen(read[0]); return { ok: true, said: state.said };
    }
    return no("The tiles round it close up: it stands where it stood.");
    /*>app*/
  }
  function qSaid(v) { return String(Math.round(v * 100) / 100); }
  // ---- moved together by the mouse or a finger: the frame of all of them follows the pointer and lines up by the canvas's one rule, as one tile's does (`grab`)
  function grabMany(e, tid) {
    /*app<*/
    if (!editOn() || !wide()) return; var snap0 = snapNow(), froze = false;
    if (!isFree()) { var map = freeMap(GRID); layout.forEach(function (it) { if (map[it.id]) it.at = map[it.id]; }); froze = true; env.render(); }
    var ids = MANY.filter(function (id) { return seat[id]; }), G = geoOf(GRID), N = {}; nodesOf().forEach(function (n) { N[wgOf(n)] = n; }); if (ids.length < 2 || !seat[tid]) { if (froze) { layout = stateOf(snap0).l; env.render(); } return; }
    var P0 = ids.map(function (id) { return seat[id].slice(); }), x0 = Math.min.apply(null, P0.map(function (a) { return a[0]; })), x1 = Math.max.apply(null, P0.map(function (a) { return a[0] + a[2]; })), y0 = Math.min.apply(null, P0.map(function (a) { return a[1]; })), y1 = Math.max.apply(null, P0.map(function (a) { return a[1] + a[3]; }));
    var B0 = PL.box([x0, y0, x1 - x0, y1 - y0], G), T0 = PL.box(seat[tid], G), sx = e.clientX, sy = e.clientY, step = snapCols() ? 1 : 0.25, dc = 0, dr = 0, oth = [], pads = {};
    Object.keys(seat).forEach(function (k) { if (ids.indexOf(k) < 0) oth.push(PL.box(seat[k], G)); }); var fr = [{ x: 0, y: 0, w: G.g.width, h: Math.max(G.g.height, 1) }];
    ids.forEach(function (id) { pads[id] = h("div", { cls: "wg-ghost", "aria-hidden": "true" }); GRID.appendChild(pads[id]); N[id].classList.add("wg-lift"); }); GRID.classList.add("wg-placing");
    function show() { ids.forEach(function (id, i) { var a = P0[i], b = PL.box([a[0] + dc, a[1] + dr, a[2], a[3]], G), s = pads[id].style; s.position = "absolute"; s.left = b.x + "px"; s.top = b.y + "px"; s.width = b.w + "px"; s.height = b.h + "px"; }); }
    show();
    function mv(ev) {
      var dx = ev.clientX - sx, dy = ev.clientY - sy, r = PORTAL.canvas.snap({ op: "move", box: { x: B0.x + dx, y: B0.y + dy, w: B0.w, h: B0.h }, others: oth, frames: fr, reach: REACH });
      ids.forEach(function (id) { N[id].style.transform = "translate(" + dx + "px," + dy + "px)"; });
      var a = PL.at({ x: T0.x + r.x - B0.x, y: T0.y + r.y - B0.y, w: T0.w, h: T0.h }, G, { step: step, keep: [seat[tid][2], seat[tid][3]] }); if (!a) return;
      dc = Math.max(1 - x0, Math.min(13 - x1, a[0] - seat[tid][0])); dr = Math.max(1 - y0, a[1] - seat[tid][1]); show();
    }
    function done(keepIt) {
      off(); GRID.classList.remove("wg-placing"); ids.forEach(function (id) { pads[id].remove(); N[id].style.transform = ""; N[id].classList.remove("wg-lift"); }); noClick(); var to = {};
      ids.forEach(function (id, i) { var a = P0[i]; to[id] = PL.clean([a[0] + dc, a[1] + dr, a[2], a[3]]) || a; }); var r = keepIt && (dc || dr) ? laid(snap0, function () { placeMany(to); }, "Kept where you put them.", "The tiles round them close up: they stand where they stood.") : null;
      if ((!r || !r.ok) && froze) { layout = stateOf(snap0).l; env.render(); } dashTell();
    }
    function up() { done(true); } function cancel() { done(false); } function key(ev) { if (ev.key === "Escape") { ev.stopPropagation(); done(false); } }
    function off() { window.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", up, true); window.removeEventListener("pointercancel", cancel, true); window.removeEventListener("keydown", key, true); }
    window.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", up, true); window.addEventListener("pointercancel", cancel, true); window.addEventListener("keydown", key, true);
    /*>app*/
  }
  // Shift and a press anywhere on a tile, or any press while a finger chooses with others: the tile joins what is chosen or leaves it. Nothing in the tile hears it, no word turns blue
  function manyOn(grid) {
    /*app<*/
    function mine(e) { return editOn() && !PICK && !EDRAW && !CARM && !JARM && ((e.shiftKey && !e.ctrlKey && !e.metaKey) || WITH) && !e.button ? tileOf(e.composedPath ? e.composedPath() : [e.target]) : ""; }
    ["pointerdown", "mousedown", "click", "dblclick"].forEach(function (k) {
      grid.addEventListener(k, function (e) { var id = mine(e); if (!id) return; e.stopImmediatePropagation(); if (k !== "pointerdown") e.preventDefault(); else if (WITH && HOLDON) HOLDON(e); if (k === "click") manyPress(id); }, true);
    });
    /*>app*/
  }
  // copies of several on a free canvas: under them, standing to each other as they do -> { id of a copy: its place }
  function underThem(ids, copies) {
    var out = {}, P = ids.map(function (id) { return seat[id]; }).filter(Boolean); if (!isFree() || !wide() || P.length !== ids.length || copies.length !== ids.length) return out;
    var y0 = Math.min.apply(null, P.map(function (a) { return a[1]; })), y1 = Math.max.apply(null, P.map(function (a) { return a[1] + a[3]; })); copies.forEach(function (d, i) { var a = P[i]; out[d.id] = [a[0], a[1] + y1 - y0, a[2], a[3]]; }); return out;
  }
  // ---- what is done with all of them
  function manyDel() { /*app<*/ var ids = MANY.slice(); if (!ids.length) return; MANY = []; apply(function () { layout = layout.filter(function (it) { return ids.indexOf(it.id) < 0; }); }, countSaid(ids.length) + " were removed. Undo puts them back."); mark(); /*>app*/ }
  function manyTab(t) { var ids = MANY.slice(), full = roomWhy(ids.length, t || ""); if (full) { moveSay({ ok: false, said: full }); return; } MANY = []; apply(function () { ids.forEach(function (id) { var i = at(id); if (i < 0) return; if (t) layout[i].tab = t; else delete layout[i].tab; }); }, countSaid(ids.length) + " stand in the tab “" + (t || "Main") + "”."); mark(); }
  function manyMenu(pt) {
    /*app<*/
    var ids = MANY.slice(), node = GRID.querySelector(':scope > [data-wg="' + ids[0] + '"]'), tbs = tabsOf(), mine = layout[at(ids[0])].tab || "", free = isFree() && wide(), ent = []; if (!node) return null;
    ent.push({ k: "cut", word: "Cut", ic: MIC.cut }, { k: "copy", word: "Copy", ic: MIC.copy }, { k: "dup", word: "Duplicate" });
    ent.push({ k: "tab", word: "Move to a tab", fold: true, rows: tbs.filter(function (t) { return t !== mine; }).map(function (t) { return [t || "::main", t || "Main", function () { manyTab(t); }, t ? 1 : 0]; }).concat([["::new", "A new tab…", function () { askName(node, "Name of the new tab", "Move them there", "", manyTab); }]]) });
    ent.push({ k: "samew", word: "Same width", ic: MIC.samew }, { k: "sameh", word: "Same height", ic: MIC.sameh }, { k: "fill", word: "Fill the row", ic: MIC.fill }, { k: "remove", word: "Remove from this page", bad: true });
    return PORTAL.headDraw.open(node, { entries: ent, name: countSaid(ids.length), root: root, at: pt, act: function (k) { if (k === "remove") { manyDel(); return; } if (/^(samew|sameh|fill)$/.test(k)) { moveSay(manyDo(k)); return; } if (ASKS && ASKS.act) ASKS.act(k); } });
    /*>app*/
  }
