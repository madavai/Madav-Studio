// Spotlight while presenting, on the screen (plan step Y3; the owner's observation 158, "Double click"). One listener for the whole
// page, the same for a dashboard's tile and a slide's live chart or living block, read, presented or in a downloaded file: a double
// click on one enlarges the thing itself to the middle (its marks stay live, so a click on one still filters), the rest dimmed; a
// double click again, Escape or a click on the dimmed rest puts it back. What it does is asked of the pure rules, PORTAL.spotlight
// (templates/spotlight.js): where it plays, the gesture, the rectangle and the way there with the motion engine's easing; reduced
// motion jumps. Nothing is kept: no value of the page or the slide changes, so there is nothing to undo, save or write in a file.
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  if (typeof document === "undefined" || P.spotbox) return;
  var CTL = "input,select,textarea,[contenteditable=''],[contenteditable=true],.panel-head button,.panel-head a,.wg-lever,.wg-hr,.wg-more,.idm,a[href]";
  var Z = 2147483000, cur = null, lastTap = null, tapAt = 0;
  function calm() { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function mode() {
    var d = document.documentElement;
    if (P.presenting()) return "show";
    return d.hasAttribute("data-file") || d.hasAttribute("data-viewer") || document.getElementById("v") ? "file" : "read";
  }
  // what the event met: the tile (the outermost [data-wg] of the path) or a slide's thing (.cv-o of a live chart or a block)
  function meet(e) {
    var p = e.composedPath ? e.composedPath() : [e.target], tile = null, thing = null, on = "", veil = false;
    for (var i = 0; i < p.length; i++) {
      var n = p[i]; if (!n || n.nodeType !== 1) continue;
      if (n.hasAttribute("data-spotveil")) veil = true;
      if (n.id === "ed" || n.id === "ed-slide" || n.id === "ed-wg" || n.id === "ed-over") return { edit: true, veil: veil };
      if (!tile && !thing && !on && n.matches && n.matches(CTL)) on = "control";
      if (!thing && n.classList.contains("cv-o") && /^(chart|blk)$/.test(n.getAttribute("data-k") || "")) thing = n;
      if (!thing && n.hasAttribute("data-wg") && n.getAttribute("data-wg")) tile = n;
    }
    var u = thing || tile;
    if (u && !thing && u.querySelector(".wg-tbed")) on = "own";       // a table typed in place: its double click opens its panel
    return { unit: u, key: u ? (thing ? "cv:" + thing.getAttribute("data-cv") : "wg:" + tile.getAttribute("data-wg")) : "", on: on, veil: veil };
  }
  function find(root, key) {
    if (!root || !key) return null; var id = key.slice(3).replace(/"/g, "");
    return key.slice(0, 3) === "cv:" ? root.querySelector('.cv-o[data-cv="' + id + '"]') : root.querySelector('[data-wg="' + id + '"]');
  }
  // the room the thing may take: the nearest box that clips it (a slide), else the screen; never beyond the screen
  function stageOf(n) {
    var vw = { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight }, a = n.parentNode;
    while (a) {
      if (a.nodeType === 11) { a = a.host; continue; }
      if (a.nodeType !== 1 || a === document.body || a === document.documentElement) break;
      var o = getComputedStyle(a).overflow; if (o !== "visible") { var r = a.getBoundingClientRect(); return { x: Math.max(0, r.left), y: Math.max(0, r.top), w: Math.min(vw.w, r.right) - Math.max(0, r.left), h: Math.min(vw.h, r.bottom) - Math.max(0, r.top) }; }
      a = a.parentNode;
    }
    return vw;
  }
  function wear(c, st) {
    var n = c.unit, k = c.k || 1;
    n.style.translate = (st.dx / k).toFixed(2) + "px " + (st.dy / k).toFixed(2) + "px"; n.style.scale = st.s.toFixed(4);
    if (c.veil) c.veil.style.opacity = st.dim.toFixed(3);
  }
  function measure(c) {
    var n = c.unit; n.style.translate = ""; n.style.scale = "";
    var r = n.getBoundingClientRect(); c.k = n.offsetWidth ? r.width / n.offsetWidth : 1;
    c.to = P.spotlight.target({ x: r.left, y: r.top, w: r.width, h: r.height }, stageOf(n));
  }
  function run(c, from, dir, done) {
    if (c.raf) cancelAnimationFrame(c.raf);
    var E = P.motion && P.motion.ease, ms = calm() ? 0 : P.spotlight.MS * Math.abs(dir > 0 ? 1 - from : from), t0 = 0;
    function frame(ts) {
      if (!t0) t0 = ts; var q = ms ? Math.min(1, (ts - t0) / ms) : 1, k = dir > 0 ? from + (1 - from) * q : from * (1 - q);
      c.at = k; wear(c, P.spotlight.at(k, c.to, E));
      if (q < 1) c.raf = requestAnimationFrame(frame); else { c.raf = 0; if (done) done(); }
    }
    if (!ms) { c.at = dir > 0 ? 1 : 0; wear(c, P.spotlight.at(c.at, c.to, E)); if (done) done(); return; }
    c.raf = requestAnimationFrame(frame);
  }
  // the ground it stands on (a slide's, in its design theme; a page's), for a thing that has none of its own (a living block)
  function groundOf(n) {
    for (var a = n.parentNode; a; a = a.nodeType === 11 ? a.host : a.parentNode) {
      if (a.nodeType !== 1) continue; var b = getComputedStyle(a).backgroundColor;
      if (b && b !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(b)) return b;
    }
    return "";
  }
  function hold(n, c) {
    c.unit = n; c.was = { z: n.style.zIndex, pos: n.style.position, bg: n.style.backgroundColor, sh: n.style.boxShadow };
    var cs = getComputedStyle(n); if (cs.position === "static") n.style.position = "relative";
    if (/rgba\([^)]*,\s*0\)$|transparent/.test(cs.backgroundColor)) { n.style.backgroundColor = groundOf(n); n.style.boxShadow = "var(--shadow-float)"; }
    n.style.zIndex = String(Z + 1); n.setAttribute("data-spot", "on");
    var par = n.parentNode; if (c.veil.parentNode !== par) par.insertBefore(c.veil, n);
  }
  function free(c) {
    var n = c.unit; if (!n) return;
    n.style.translate = ""; n.style.scale = ""; n.style.zIndex = c.was.z; n.style.position = c.was.pos; n.style.backgroundColor = c.was.bg; n.style.boxShadow = c.was.sh; n.removeAttribute("data-spot");
  }
  function spot(u, key) {
    var v = document.createElement("div");
    v.setAttribute("data-spotveil", ""); v.setAttribute("aria-hidden", "true");
    v.style.cssText = "position:fixed;inset:0;z-index:" + Z + ";background:var(--cl-000000-550,rgba(0,0,0,.55));opacity:0;pointer-events:auto";
    var c = { key: key, veil: v, at: 0, root: u.getRootNode() };
    hold(u, c); measure(c); cur = c; if (c.root.host) c.root.host.setAttribute("data-spotting", "");      // its hints over the dimmed rest (styles/portal.css)
    c.mo = new MutationObserver(function () {
      if (cur !== c) return;
      if (c.unit.isConnected) { if (!c.raf && !c.soon) c.soon = requestAnimationFrame(function () { c.soon = 0; if (cur === c) again(); }); return; }      // the page laid out again (a filter): it stays in the middle
      var n = find(c.root, c.key);                                    // drawn again (a filter, a new figure): the same thing, kept where it stands
      if (n && n !== c.unit) { hold(n, c); measure(c); wear(c, P.spotlight.at(c.at, c.to, P.motion && P.motion.ease)); }
      else if (!n) back(true);
    });
    c.mo.observe(c.root, { childList: true, subtree: true });
    try { var s = window.getSelection && window.getSelection(); if (s) s.removeAllRanges(); } catch (e) {}
    run(c, 0, 1);
  }
  function back(now) {
    var c = cur; if (!c) return; cur = null; if (c.mo) c.mo.disconnect();
    function end() { free(c); if (c.veil.parentNode) c.veil.parentNode.removeChild(c.veil); if (c.root.host && !cur) c.root.host.removeAttribute("data-spotting"); }
    if (now) { if (c.raf) cancelAnimationFrame(c.raf); end(); return; }
    run(c, c.at, -1, end);
  }
  // the double click is the spotlight's wherever Admin Control has its row on (`spot`, the surface the thing stands on); where it is
  // off the gesture is free and a chart's double click dives in (PORTAL.dive.watch asks this): one gesture, one owner (WF5, decision 4870)
  function takes(where) { return !P.core || P.core.allowed("spot", where === "slides" ? "slides" : "dashboards"); }
  function act(r, u, key) { if (r.act === "spot") spot(u, key); else if (r.act === "back") back(false); else if (r.act === "drop") back(true); }
  function dbl(e, m) {
    m = m || meet(e); var S = P.spotlight;
    if (cur) { if (m.edit) return; var r0 = S.next({ id: cur.key }, { k: "dbl" }); if (r0.eat) { e.preventDefault(); e.stopPropagation(); } act(r0, null, ""); return; }
    if (m.edit || !m.unit || !S.can({ mode: mode(), on: m.on }) || !takes(m.key.slice(0, 3) === "cv:" ? "slides" : "dashboards")) return;
    var r = S.next({ id: "" }, { k: "dbl", id: m.key }); if (r.eat) { e.preventDefault(); e.stopPropagation(); } act(r, m.unit, m.key);
  }
  document.addEventListener("dblclick", function (e) { if (Date.now() - tapAt < 500) return; dbl(e); }, true);
  // a touch screen: two taps on the same thing make the double click (a browser may keep them for its own zoom)
  document.addEventListener("pointerup", function (e) {
    if (e.pointerType !== "touch") return; var m = meet(e), t = Date.now();
    if (lastTap && t - lastTap.t < 350 && Math.abs(e.clientX - lastTap.x) + Math.abs(e.clientY - lastTap.y) < 24 && (cur ? true : m.key && m.key === lastTap.key)) { lastTap = null; tapAt = t; dbl(e, m); return; }
    lastTap = { t: t, x: e.clientX, y: e.clientY, key: m.key };
  }, true);
  document.addEventListener("click", function (e) {
    if (!cur) return; var m = meet(e); if (!m.veil) return;
    var r = P.spotlight.next({ id: cur.key }, { k: "veil" }); if (r.eat) { e.preventDefault(); e.stopPropagation(); } act(r, null, "");
  }, true);
  window.addEventListener("keydown", function (e) {
    if (!cur || e.key !== "Escape") return;
    var r = P.spotlight.next({ id: cur.key }, { k: "esc" }); if (r.eat) { e.preventDefault(); e.stopImmediatePropagation(); } act(r, null, "");
  }, true);
  function again() { if (!cur || cur.raf) return; measure(cur); wear(cur, P.spotlight.at(cur.at, cur.to, P.motion && P.motion.ease)); }
  window.addEventListener("resize", again); window.addEventListener("scroll", again, true);
  window.addEventListener("hashchange", function () { if (cur) act(P.spotlight.next({ id: cur.key }, { k: "gone" }), null, ""); });
  // ---- the dark layer of a spotlight step (plan step ST7; one rule with Y3: PORTAL.spotlight says the stop, its glide and how dark): laid in
  // `holder` (the slide's drawing), everything dark but the light, which glides from where it stood (GLIDE ms on L1's soft curve; reduced
  // motion or o.now: at once); no click is taken; `rect` null takes it away. o: { now, dim (a part of the dark, the editing screen's
  // lighter one), over (the node it stands under, so the strip of steps stays above it) }
  function dark(holder, rect, o) {
    o = o || {}; if (!holder) return null; var d = holder._spotDark;
    if (!rect) { if (d) { if (d._an) try { d._an.cancel(); } catch (x) {} if (d.parentNode) d.parentNode.removeChild(d); holder._spotDark = null; } return null; }
    var SL = P.spotlight, D = holder.ownerDocument || document, was = d && d._at ? d._at : null, ease = P.motion && P.motion.ease;
    if (!d) {
      d = holder._spotDark = D.createElement("div"); d.setAttribute("data-spotdark", ""); d.setAttribute("aria-hidden", "true");
      d.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:2147483000";
      var h0 = D.createElement("i"); h0.style.cssText = "position:absolute;display:block;pointer-events:none"; d.appendChild(h0);
    }
    if (o.over && o.over.parentNode === holder) { if (d.nextSibling !== o.over) holder.insertBefore(d, o.over); o.over.style.zIndex = "2147483001"; } else if (d.parentNode !== holder) holder.appendChild(d);
    var h = d.firstChild, a = Math.round(SL.DARK * (o.dim == null ? 1 : o.dim) * 1000) / 1000;
    h.style.boxShadow = "0 0 0 " + Math.round(Math.max(holder.scrollWidth || 0, holder.offsetWidth || 0, 2000) * 3) + "px rgba(0,0,0," + a + ")";
    h.style.borderRadius = typeof rect.r === "number" ? Math.max(0, Math.round(rect.r)) + "px" : rect.f === "box" ? Math.round(Math.min(rect.w, rect.h) * 0.18) + "px" : "50%";      // `r`: a corner of its own (a dashboard's tiles, plan step OL-3)
    function put(r) { h.style.left = r.x + "px"; h.style.top = r.y + "px"; h.style.width = r.w + "px"; h.style.height = r.h + "px"; }
    if (d._an) { try { d._an.cancel(); } catch (x) {} d._an = null; }
    put(rect); d._at = { x: rect.x, y: rect.y, w: rect.w, h: rect.h, f: rect.f };
    if (was && !o.now && !calm() && h.animate && (was.x !== rect.x || was.y !== rect.y || was.w !== rect.w || was.h !== rect.h)) {
      var ks = []; for (var i = 0; i <= 12; i++) { var g = SL.glide(was, rect, i / 12, ease); ks.push({ left: g.x + "px", top: g.y + "px", width: g.w + "px", height: g.h + "px" }); }
      try { d._an = h.animate(ks, { duration: SL.GLIDE, easing: "linear" }); } catch (x) {}
    }
    return d;
  }
  P.spotbox = { on: function () { return cur ? cur.key : ""; }, back: function () { back(false); }, dark: dark, takes: takes };
})();
