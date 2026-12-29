  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: seeButtons, seeEnd, seeSlide
  uses deck.js: el, icon, special
  uses mode.js: on
  uses show.js: pzCard, pzShut, slHost
  */
  // ---- A lens you drag and Dive in while presenting (group FR-O: plan rows F22 with FX2, and F24). The bar's two buttons ask the page
  // that shows (its `_cvGlass` and `_cvDive`: a slide's live charts, a dashboard's tiles): A lens is one press, on and off
  // (PORTAL.glass.press, step BU1), greyed on a page with no year before, and follows the pointer over a chart; Dive in opens the menu of the charts (PORTAL.dive.menu) and the
  // stage over the show. Leaving the show puts the lens away and shuts the stage.
  var glB = null, dvB = null;
  function seeLend(k) { var h0 = slHost(); try { return h0 && h0[k] && !special ? h0[k]() : null; } catch (e) { return null; } }
  function seeShut() { pzShut("pz-divepop"); }
  function seePaint() {
    var g = on ? seeLend("_cvGlass") : null, d = on ? seeLend("_cvDive") : null, n = 0; try { n = g ? g.things().length : 0; } catch (e) { n = 0; }
    if (glB) { glB.hidden = !n; if (n) PORTAL.glass.wear(glB, PORTAL.glass.reach(g)); }
    if (dvB) dvB.hidden = !(d && PORTAL.dive && PORTAL.dive.count(d));
  }
  function seeSlide() { seeShut(); if (PORTAL.dive) PORTAL.dive.shut(); seePaint(); }
  function seeEnd() { seeShut(); if (PORTAL.dive) PORTAL.dive.shut(); if (PORTAL.glass) PORTAL.glass.set(false); glB = null; dvB = null; }
  function seeButtons() {
    glB = el("button", { type: "button", class: "ib", id: "pz-glass", title: PORTAL.glass ? PORTAL.glass.TIP : "", "aria-label": "A lens", "aria-pressed": "false", hidden: "" }, [icon(PORTAL.glass ? PORTAL.glass.ICON : [])]);
    glB.addEventListener("click", function (e) { e.stopPropagation(); var L = PORTAL.glass ? seeLend("_cvGlass") : null; if (!L) return; seeShut(); PORTAL.glass.press(L); seePaint(); });
    dvB = el("button", { type: "button", class: "ib", id: "pz-dive", title: "Dive in: zoom into a chart for more detail, again and again", "aria-label": "Dive in", "aria-expanded": "false", hidden: "" }, [icon(PORTAL.dive ? PORTAL.dive.ICON : [])]);
    dvB.addEventListener("click", function (e) { e.stopPropagation(); var L = PORTAL.dive ? seeLend("_cvDive") : null; if (!L) return; pzCard(dvB, "pz-divepop", "Dive in", [PORTAL.dive.menu(L, { done: seeShut, back: dvB })]); });
    return [glB, dvB];
  }
