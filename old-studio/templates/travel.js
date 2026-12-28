// Things that travel (PORTAL.travel; plan step F1 of docs/plan-editor.md, section 22; the owner's observation 163: "Things that travel"
// (the same member moves and changes shape from slide to slide, the camera flying through one world)): data identity carried between
// slides. The pure rules first: values in, values out; no page, no screen, no element, no clock and no browser call. The canvas's
// renderer and a dashboard's tiles say each thing's identity on its node (`data-tv`, by `key`), the show's transition "Travel"
// (`present/show.js`) and the presentation file (`present/export.js`) ask `pairs`; tools/check-frd.mjs checks them, run by
// tests/test_frd.py. The screen part at the end (`fly`) is the one place that moves anything: the show and a dashboard's tabs call it.
//
// The identity a thing carries, the first that it has:
//   its data: a live chart or a living block by its page, its measure and its groupings, whatever its form (a column chart on one
//   slide and a ring on the next are one thing: it "changes shape"); a tile of a dashboard the same
//   its picture: a picture by its file
//   its name: a thing named by hand (the list of everything)
//   its words: a text by what it says
//   its id: a thing of a slide that was duplicated
// Two things of one identity on one slide pair in their order, first with first.
//
//   key(q)                 a thing's identity as a word ("" where it has none: a theme's part, the step strip)
//   keyOf({ page, m, dims }) a dashboard tile's identity by its data
//   pairs(a, b)            -> [{ a: id, b: id, key }]: the things of two slides that are one thing, one to one
//   names(a, b)            -> { a: { id: name }, b: { id: name } }: the name each pair carries in a presentation file ("!!" and the
//                          first thing's id: the format's way of saying two shapes are one thing)
//   named(list)            -> a slide's things with the name each carries in a file where things travel (the same on every slide)
//   from(ra, rb, k)        -> { dx, dy, sx, sy }: where the arriving thing starts so that it stands where the leaving one stood (its
//                          middle's way in its own pixels, `k` how many screen pixels one of its pixels is; its size in proportion)
//   MS                     the milliseconds a journey takes
//   fly(aRoot, bRoot, o)   the screen part: every pair travels from where it stood in `aRoot` to where it stands in `bRoot` (both hold
//                          nodes that say `data-tv`); the same member's marks (`data-mb`) each from its old mark to its new one;
//                          -> how many travelled. Reduced motion: nothing moves
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var MS = 800, MARKS = 40;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function word(v, n) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n || 80); }
  function hash(s) { var h = 5381; s = String(s); for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function keyOf(d) {
    if (!isObj(d) || !d.page || !d.m) return "";
    return "d:" + word(d.page, 60) + "|" + word(d.m, 60) + "|" + (Array.isArray(d.dims) ? d.dims : []).map(function (x) { return word(x, 60); }).filter(Boolean).join(",");
  }
  function said(q) {
    var out = []; (Array.isArray(q.paras) ? q.paras : []).forEach(function (p) { (isObj(p) && Array.isArray(p.runs) ? p.runs : []).forEach(function (r) { if (isObj(r) && typeof r.t === "string") out.push(r.t); }); });
    if (!out.length && typeof q.t === "string") out.push(q.t);
    return word(out.join(" "), 120);
  }
  function key(q) {
    if (!isObj(q) || q.of === "theme" || q.k === "steps" || q.k === "main") return "";
    if ((q.k === "chart" || q.k === "blk") && typeof q.from === "string" && isObj(q.kpi)) { var d = keyOf({ page: q.from, m: q.kpi.m, dims: q.kpi.dims }); if (d) return d; }
    if (q.k === "pic") { var s = typeof q.src === "string" && q.src ? hash(q.src) + q.src.length : typeof q.p === "number" ? "p" + q.p : ""; if (s) return "p:" + s; }
    var nm = word(q.nm, 60); if (nm) return "n:" + q.k + "|" + nm;
    if (q.k === "text" || q.k === "title" || q.k === "lead") { var w = said(q); if (w) return "t:" + hash(w) + w.length; }
    return typeof q.id === "string" && q.id ? "i:" + q.id : "";
  }
  function pairs(a, b) {
    var used = {}, out = [], A = (Array.isArray(a) ? a : []).map(function (q) { return { id: isObj(q) ? q.id : "", key: isObj(q) ? (typeof q.key === "string" ? q.key : key(q)) : "" }; }).filter(function (x) { return x.id && x.key; });
    (Array.isArray(b) ? b : []).forEach(function (q) {
      if (!isObj(q) || !q.id) return; var k = typeof q.key === "string" ? q.key : key(q); if (!k) return;
      for (var i = 0; i < A.length; i++) if (!used[i] && A[i].key === k) { used[i] = 1; out.push({ a: A[i].id, b: q.id, key: k }); return; }
    });
    return out;
  }
  function names(a, b) { var out = { a: {}, b: {} }; pairs(a, b).forEach(function (p) { var n = "!!" + p.a; out.a[p.a] = n; out.b[p.b] = n; }); return out; }
  // a slide's things as a presentation file names them where things travel: each that carries an identity is named "!!" and a word
  // made from it (and its turn among those of one identity), the same on every slide, so the format's own morph moves it
  function named(list) {
    var seen = {};
    return (Array.isArray(list) ? list : []).map(function (q) {
      var k = key(q); if (!k) return q; var n = seen[k] = (seen[k] || 0) + 1, d = JSON.parse(JSON.stringify(q)); d.nm = "!!" + hash(k) + (n > 1 ? "-" + n : ""); return d;
    });
  }
  function from(ra, rb, k) {
    k = k > 0 ? k : 1; if (!ra || !rb || !(rb.w > 0) || !(rb.h > 0)) return null;
    var r = function (v) { return Math.round(v * 1000) / 1000; };
    return { dx: r(((ra.x + ra.w / 2) - (rb.x + rb.w / 2)) / k), dy: r(((ra.y + ra.h / 2) - (rb.y + rb.h / 2)) / k), sx: r(Math.max(0.02, ra.w / rb.w)), sy: r(Math.max(0.02, ra.h / rb.h)) };
  }
  // ---- the screen part
  function deep(root, sel) { var out = []; if (!root) return out; var R = root.shadowRoot || root; try { Array.prototype.forEach.call(R.querySelectorAll(sel), function (n) { out.push(n); }); } catch (e) {} return out; }
  function box(n) { var r = n.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }
  function calm() { try { return !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
  // what a root holds now, as values: each thing that says its identity, with where it stands and where its members' marks stand
  function seen(root) {
    return deep(root, "[data-tv]").map(function (n, i) {
      var b = box(n), mb = {}, c = 0; if (!(b.w > 0) || !(b.h > 0)) return null;
      Array.prototype.forEach.call(n.querySelectorAll("[data-mb]"), function (m) { var k = m.getAttribute("data-mb"); if (!k || mb[k] || c >= MARKS) return; var r = box(m); if (r.w > 0 && r.h > 0) { mb[k] = { box: r, fill: (G.getComputedStyle ? G.getComputedStyle(m).fill : "") || "" }; c++; } });
      return { id: "n" + i, key: n.getAttribute("data-tv") || "", node: n, box: b, mb: mb };
    }).filter(Boolean);
  }
  function fly(aRoot, bRoot, o) {
    o = o || {}; if (calm()) return 0;
    var A = Array.isArray(aRoot) ? aRoot : seen(aRoot), B = seen(bRoot), ms = o.ms > 0 ? o.ms : MS, ease = "cubic-bezier(.2,.7,.2,1)", n = 0;
    var byA = {}, byB = {}; A.forEach(function (x) { byA[x.id] = x; }); B.forEach(function (x) { byB[x.id] = x; });
    pairs(A, B).forEach(function (p) {
      var a = byA[p.a], b = byB[p.b], nb = b.node, k = nb.offsetWidth > 0 ? b.box.w / nb.offsetWidth : 1, f = from(a.box, b.box, k); if (!f || typeof nb.animate !== "function") return;
      if (Math.abs(f.dx) < 1 && Math.abs(f.dy) < 1 && Math.abs(f.sx - 1) < 0.01 && Math.abs(f.sy - 1) < 0.01 && !o.all) { if (a.node && o.hide !== false) hideFor(a.node, ms); return; }
      if (a.node && o.hide !== false) hideFor(a.node, ms);
      try { nb.animate([{ translate: f.dx + "px " + f.dy + "px", scale: f.sx + " " + f.sy, opacity: 1 }, { translate: "0px 0px", scale: "1 1", opacity: 1 }], { duration: ms, easing: ease }); n++; } catch (e) { return; }
      // the same member: a ghost of its mark flies from where the member stood to where it stands, over the thing as it arrives
      var doc = nb.ownerDocument || G.document, host = o.layer || doc.body; if (!host || o.marks === false) return;
      Object.keys(b.mb).forEach(function (m) {
        var ma = a.mb && a.mb[m], mbx = b.mb[m]; if (!ma) return; var g = doc.createElement("i");
        g.setAttribute("data-tvg", "1"); g.setAttribute("aria-hidden", "true");
        g.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;border-radius:3px;width:" + ma.box.w + "px;height:" + ma.box.h + "px;background:" + (/^rgb|^#/.test(mbx.fill) ? mbx.fill : "currentColor");
        host.appendChild(g);
        var an = null; try { an = g.animate([{ translate: ma.box.x + "px " + ma.box.y + "px", width: ma.box.w + "px", height: ma.box.h + "px", opacity: 0.9 }, { translate: mbx.box.x + "px " + mbx.box.y + "px", width: mbx.box.w + "px", height: mbx.box.h + "px", opacity: 0.2 }], { duration: ms, easing: ease }); } catch (e) { an = null; }
        var end = function () { if (g.parentNode) g.parentNode.removeChild(g); }; if (an) { an.onfinish = end; an.oncancel = end; } G.setTimeout(end, ms + 80);
      });
    });
    return n;
  }
  function hideFor(n, ms) { var was = n.style.visibility; n.style.visibility = "hidden"; G.setTimeout(function () { n.style.visibility = was; }, ms + 200); }
  P.travel = { MS: MS, key: key, keyOf: keyOf, pairs: pairs, names: names, named: named, from: from, seen: seen, fly: fly };
})();
