  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: mapOn, mpArrive, mpBusy, mpButton, mpCan, mpEnd, mpFileOn, mpKey, mpLeave, mpPaint, mpSet, mpStart, mpStep
  uses deck.js: el, icon, now, PX, R, S, SH, slides, special, SW
  uses mode.js: at, go, on, pzSay, root
  uses pages.js: fitOf
  uses show.js: calm, lookOf, namedAt, nameOf, show, showKeep, slHost
  */
  // ---- one endless canvas (plan step AL7; the owner's observation 176: "It should leave the slide", "A7 one endless canvas (the deck as a
  // map of places the show flies between)"). Every slide of the show is a place on one plane (PORTAL.camera.map: sections are districts),
  // drawn there small as the slide itself (the app's one small drawing: HTML, sharp at any zoom). With the map switched on (the show's
  // options; kept on a presentation's own look as `map`, else with the show) a slide change is a flight: the plane shows where the slide
  // that leaves stood, flies to the place that arrives (PORTAL.camera.fly) and is taken away over the live slide, which stands under it
  // fitted as it always was. Up to the whole: the bar's button and M; there a click on a place flies into it, Left and Right move the lit
  // place, Enter flies in, Escape flies back. A show that starts on its first slide with the map on starts on the whole. The cover and the
  // closing slide are no places. The core engine's row `places` says where the option, the button and the key are offered (slides, or
  // dashboards by what shows); a show whose map was switched on keeps flying when the row is off (observation 333).
  var MP = null, mpB = null, mpOver = null, MP_PX = 32;
  function mpRule() { return PORTAL.camera && PORTAL.camera.map ? PORTAL.camera : null; }
  function mpCan() { var C = PORTAL.core, h0 = slHost(); return !!mpRule() && (!C || !C.allowed || C.allowed("places", h0 && h0._cvDash ? "dashboards" : "slides")); }
  function mpIds() { return slides().filter(function (x) { return x.charAt(0) !== "@" && !!R[x]; }); }
  function mpLook() { var id = mpIds()[0]; return id ? lookOf(id) : null; }
  function mapOn() { if (!mpRule()) return false; if (mpOver != null) return mpOver; var L = mpLook(); return L ? !!L.map : !!show.map; }
  // a presentation file (plan step AL7b): written as a map where the show would fly, by the value kept (a switch off keeps what was made)
  function mpFileOn(ids) {
    if (!mpRule()) return false; var id = (ids || []).filter(function (x) { return x.charAt(0) !== "@" && !!R[x]; })[0]; if (!id) return false;
    if (mpOver != null && mpIds()[0] === id) return mpOver; var L = lookOf(id); return L ? !!L.map : !!show.map;
  }
  function mpSet(v) {
    var id = mpIds()[0], L = mpLook(), D = PORTAL.shell.decks; mpOver = null;
    if (L && D && D.setLook) { D.setLook(id, { map: v ? 1 : null }); if (!!(mpLook() || {}).map !== !!v) mpOver = !!v; }      // a file read alone keeps nothing: for this visit
    else { show.map = !!v; showKeep(); }
    mpPaint(); pzSay(v ? "One endless canvas: the show flies from slide to slide. M shows the whole map." : "One endless canvas is off.");
  }
  function mpStage() { var f = fitOf(), s = f.s; return { x: f.left, y: f.top, w: SW * s, h: SH * s }; }
  function mpAt(id) { return mpRule().over(MP.m.places[id], mpStage(), MP_PX); }
  function mpWhole() { return mpRule().over(MP.m.whole, mpStage(), MP_PX, mpRule().MAP.ROOM); }
  function mpPut(T) { MP.T = T; MP.plane.style.transform = "translate(" + T.tx + "px," + T.ty + "px) scale(" + T.s + ")"; }
  function mpDraw(id, w) {
    try { return R[id].own && /^slide-/.test(id) && S.slides && S.slides.mini ? S.slides.mini(id.slice(6), w, { fluid: true, now: true }) : null; } catch (e) { return null; }      // a slide of one's own drawn small; any other place says its name
  }
  // the plane, built once for the slides that play (again when they or their sections change)
  function mpBuild() {
    var CAM = mpRule(), ids = mpIds(), D = PORTAL.shell.decks; if (!CAM || !ids.length) return null;
    var secs = ids.map(function (id) { try { return D && D.sec ? D.sec(id) || "" : ""; } catch (e) { return ""; } }), sig = ids.join("|") + "#" + secs.join("|") + "#" + SW + "x" + SH;
    if (MP && MP.sig === sig) return MP;
    mpDrop();
    var m = CAM.map(ids, secs, { w: SW / PX, h: SH / PX }), plane = el("div", { class: "pz-map-plane" }), say = el("p", { class: "pz-map-say", id: "pz-map-say", "aria-live": "polite" });
    m.secs.forEach(function (d) {
      if (!d.name) return;
      var h = el("div", { class: "pz-map-sec", text: d.name, translate: "no" }), band = SH / PX * CAM.MAP.HEAD * MP_PX;
      h.style.cssText = "left:" + d.x * MP_PX + "px;top:" + d.y * MP_PX + "px;width:" + d.w * MP_PX + "px;height:" + band + "px;font-size:" + band * 0.5 + "px"; plane.appendChild(h);
    });
    var box = el("div", { class: "pz-map", id: "pz-map", role: "group", "aria-label": "The whole map", hidden: "" }, [plane, say]);
    MP = { sig: sig, m: m, box: box, plane: plane, say: say, T: { s: 1, tx: 0, ty: 0 }, up: false, lit: 0, to: null, raf: 0, t: null, safe: null, nodes: {} };
    ids.forEach(function (id) {
      var p = m.places[id], b = el("button", { type: "button", class: "pz-map-place", "data-id": id, "data-n": String(p.n), "aria-label": p.n + ". " + nameOf(id), title: nameOf(id), tabindex: "-1" }), mini = mpDraw(id, p.w * MP_PX);
      b.style.cssText = "left:" + p.x * MP_PX + "px;top:" + p.y * MP_PX + "px;width:" + p.w * MP_PX + "px;height:" + p.h * MP_PX + "px;font-size:" + p.h * MP_PX * 0.1 + "px";
      namedAt(b, id); if (mini) b.appendChild(mini); else b.appendChild(el("span", { class: "pz-map-name", text: nameOf(id), translate: "no" }));
      b.appendChild(el("i", { class: "pz-map-num", text: String(p.n), "aria-hidden": "true" }));
      b.addEventListener("click", function (e) { e.stopPropagation(); if (MP && MP.up) mpInto(id); });
      plane.appendChild(b); MP.nodes[id] = b;
    });
    ["pointerdown", "click"].forEach(function (t) { box.addEventListener(t, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(box);
    return MP;
  }
  function mpDrop() { if (!MP) return; cancelAnimationFrame(MP.raf); clearTimeout(MP.t); clearTimeout(MP.safe); clearTimeout(MP.out); MP.box.remove(); MP = null; root.removeAttribute("data-pz-map"); }
  function mpAway() { return MP.box.hidden || MP.box.classList.contains("out"); }      // the plane does not show: a flight starts from the slide that shows
  function mpOpen() { clearTimeout(MP.out); MP.box.hidden = false; MP.box.classList.remove("out"); root.setAttribute("data-pz-map", MP.up ? "up" : "fly"); }
  // the plane taken away over the live slide
  function mpShut() {
    if (!MP) return; cancelAnimationFrame(MP.raf); clearTimeout(MP.t); clearTimeout(MP.safe); MP.to = null; MP.up = false; MP.box.classList.remove("up"); root.removeAttribute("data-pz-map");
    var M0 = MP; if (calm()) { M0.box.hidden = true; mpPaint(); return; }
    M0.box.classList.add("out"); clearTimeout(M0.out); M0.out = setTimeout(function () { if (MP === M0 && !M0.up && !M0.to) M0.box.hidden = true; M0.box.classList.remove("out"); }, 260);
    mpPaint();
  }
  // the plane flown to a transform, then `then`
  function mpFly(to, then) {
    var CAM = mpRule(), M0 = MP, a = M0.T, st = mpStage(), ms = calm() ? 0 : CAM.flyMs(a, to, st), t0 = 0, ease = PORTAL.motion && PORTAL.motion.ease, over = false;
    cancelAnimationFrame(M0.raf); clearTimeout(M0.t);
    function end() { if (over || MP !== M0) return; over = true; cancelAnimationFrame(M0.raf); clearTimeout(M0.t); mpPut(to); if (then) then(); }
    if (!ms) { end(); return; }
    function tick(n) { if (over || MP !== M0) return; if (!t0) t0 = n; var k = Math.min(1, (n - t0) / ms); mpPut(CAM.fly(a, to, k, st, ease)); if (k < 1) M0.raf = requestAnimationFrame(tick); else end(); }
    M0.raf = requestAnimationFrame(tick); M0.t = setTimeout(end, ms + 400);      // a window that draws no frames still arrives
  }
  function mpLit(i) {
    if (!MP) return; var ids = MP.m.order; MP.lit = Math.max(0, Math.min(ids.length - 1, i));
    ids.forEach(function (id, j) { var b = MP.nodes[id], o = MP.up && j === MP.lit; b.classList.toggle("lit", o); b.tabIndex = MP.up ? 0 : -1; if (o) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    var id = ids[MP.lit], p = MP.m.places[id]; namedAt(MP.say, id).textContent = MP.up ? p.n + " / " + ids.length + " · " + nameOf(id) + (p.sec ? " · " + p.sec : "") : "";
  }
  // up to the whole (`still`: at once, a show that starts there)
  function mpUp(still) {
    if (special || !mpBuild()) return false;
    var id = now(), i = MP.m.order.indexOf(id);
    if (mpAway()) { if (i >= 0 && !still) mpPut(mpAt(id)); else mpPut(mpWhole()); }
    MP.up = true; MP.to = null; clearTimeout(MP.safe); mpOpen(); MP.box.classList.add("up"); mpLit(i >= 0 ? i : 0);
    if (still) mpPut(mpWhole()); else mpFly(mpWhole());
    mpPaint(); return true;
  }
  // from the whole into a place
  function mpInto(id) {
    if (!MP || !MP.up) return; var i = slides().indexOf(id); if (i < 0) return;
    if (S.editing && S.editing()) { pzSay("Save or cancel your changes first."); return; }
    if (id === now()) { MP.up = false; MP.box.classList.remove("up"); root.setAttribute("data-pz-map", "fly"); mpLit(MP.lit); mpFly(mpAt(id), mpShut); mpPaint(); return; }
    go(i);
  }
  // a slide change is asked for (mode.js `go`, before it moves): the plane stands where the slide that leaves stood
  function mpLeave(to) {
    var from = now(), up = !!(MP && MP.up);
    if (!up && !mapOn()) return;
    if (!to || to.charAt(0) === "@" || (!up && (special || from === to))) { if (up) mpShut(); return; }
    if (!mpBuild() || !MP.m.places[to] || (!up && !MP.m.places[from])) { if (MP && (MP.up || MP.to)) mpShut(); return; }
    if (mpAway()) mpPut(mpAt(from));
    MP.up = false; MP.box.classList.remove("up"); MP.to = to; mpOpen(); mpLit(MP.lit);
    clearTimeout(MP.safe); MP.safe = setTimeout(function () { if (MP && MP.to === to) mpShut(); }, 4000);      // a change that never came: the plane is not left over the slide
  }
  // the slide that was asked for shows (shapes.js `mark`; mode.js `go` where it already stood there): the flight to its place
  function mpArrive() {
    if (!MP || !MP.to) return; var to = MP.to;
    if (now() !== to) return;
    clearTimeout(MP.safe); MP.to = null; MP.flying = to;
    mpFly(mpAt(to), function () { if (MP) MP.flying = null; if (MP && !MP.up && !MP.to) mpShut(); });
  }
  function mpBusy() { return !!(MP && MP.to); }                     // a flight is the motion of this change: its transition is None (show.js `moveSet`)
  // the arrows and the bar's buttons while the whole shows (mode.js `step`): forward flies into the lit place, back moves the lit place
  function mpStep(by) { if (!MP || !MP.up) return false; if (by > 0) mpInto(MP.m.order[MP.lit]); else mpLit(MP.lit - 1); return true; }
  function mpToggle() {
    if (MP && MP.up) { var id = MP.m.places[now()] ? now() : MP.m.order[MP.lit]; mpInto(id); return; }
    if (!mpUp()) pzSay(special ? "The cover and the closing slide are no places of the map." : "Nothing to show on a map here.");
  }
  // a key while presenting (shapes.js asks first): true when it took it
  function mpKey(e) {
    var k = e.key;
    if ((k === "m" || k === "M") && !e.shiftKey) { if (!(MP && MP.up) && !mpCan()) return false; mpToggle(); return true; }
    if (!MP || !MP.up) return false;
    if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown") { mpLit(MP.lit + 1); return true; }
    if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { mpLit(MP.lit - 1); return true; }
    if (k === "Home") { mpLit(0); return true; }
    if (k === "End") { mpLit(MP.m.order.length - 1); return true; }
    if (k === "Enter" || k === " ") { mpInto(MP.m.order[MP.lit]); return true; }
    if (k === "Escape") { mpToggle(); return true; }
    return false;
  }
  // a show that starts on its first slide with the map on starts on the whole (show.js `start`)
  function mpStart() { if (!special && mapOn() && mpCan() && at === 0 && slides()[0] === now() && mpIds().length > 1) mpUp(true); }
  function mpPaint() {
    if (!mpB) return; var can = on && !special && mpCan() && mpIds().length > 0, up = !!(MP && MP.up);
    mpB.hidden = !can && !up; mpB.classList.toggle("on", up); mpB.setAttribute("aria-pressed", up ? "true" : "false");
  }
  function mpButton() {
    mpB = el("button", { type: "button", class: "ib", id: "pz-mapb", title: "The whole map: every slide a place (M)", "aria-label": "The whole map", "aria-pressed": "false", hidden: "" }, [icon(["M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z", "M9 4v14", "M15 6v14"])]);
    mpB.addEventListener("click", function (e) { e.stopPropagation(); mpToggle(); });
    return mpB;
  }
  function mpEnd() { mpDrop(); mpB = null; mpOver = null; }
  window.addEventListener("resize", function () { if (!on || !MP || MP.box.hidden) return; if (MP.up) mpPut(mpWhole()); else if (!MP.to) mpShut(); });
