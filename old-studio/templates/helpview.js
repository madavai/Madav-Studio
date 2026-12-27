// The Help's screen (plan step H1; observations 144 and 146): the manual opened by the ? of the top bar, as the app's full-page view
// over whatever is open (the page or the editing screen beneath stays exactly as it was). Screen code only: what the manual holds, what
// a search finds, when each beat of a demonstration plays and which step is lit are the pure rules of PORTAL.help (templates/help.js);
// this file draws them with the app's own pieces (the head `.hd`, the cards `.cd`, the menu `.mn`, the buttons `.ib` and `.tb`, icons
// through PORTAL.icons) and the house theme's tokens.
//
//   PORTAL.helpview.open(id?, from?)   the manual (on an entry when its id is given; `from`: the kind of screen it is opened from, for
//                               "For you": home, slide, deck, dashboard); PORTAL.helpview.shut(); PORTAL.helpview.isOpen()
//   PORTAL.helpview.ring(ids)   a soft ring round the next thing to click (the first of `ids` that stands on the screen, then the next
//                               once it is clicked); it covers nothing and goes away on its cross, on Escape or when nothing is left
//
// A demonstration is a small stage: a faithful drawing of the app's own screen at its real sizes, scaled as a whole. A scene only says
// how its values look (`draw(state)`); the pointer, the presses and the time come from PORTAL.help.at. The app's own words on the stage
// are written in English and put into the language shown by the app's one word list, as everywhere; the manual's own sentences are
// values in three languages and stand as they are (translate="no").
(function () {
  var P = window.PORTAL = window.PORTAL || {}, H = P.help; if (!H || typeof document === "undefined") return;
  var root = null, S = { ch: "you", id: "", q: "", place: "", open: {}, from: "" }, player = null, wasFocus = null, ringBox = null;
  function el(tag, at, kids) {
    var n = document.createElement(tag), k; at = at || {};
    for (k in at) if (at[k] != null && at[k] !== false) { if (k === "text") n.textContent = at[k]; else n.setAttribute(k, at[k] === true ? "" : at[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function ic(name, size) { var n = P.icons ? P.icons.node({ name: name, weight: 1.8 }, { size: size || 16, still: true }) : el("span"); n.setAttribute("class", (n.getAttribute("class") || "") + " hm-i"); return n; }
  function lang() { return P.shell && P.shell.lang ? P.shell.lang.now() : "en"; }
  function word(s) { return P.shell && P.shell.lang ? P.shell.lang.t(s) : s; }      // a thing as the app names it, in the language shown
  function own(tag, cls, t) { return el(tag, { class: cls, translate: "no", text: t }); }      // the manual's own sentence, as its values have it
  function tx(e, t) { return H.text(t, lang()); }
  function calm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function btn(cls, id, label, icon, fn) { var b = el("button", { type: "button", class: cls, id: id, title: icon && cls.indexOf("ib") >= 0 ? label : null, "aria-label": icon && cls.indexOf("ib") >= 0 ? label : null }, [icon ? ic(icon, 16) : null, cls.indexOf("ib") >= 0 ? null : el("span", { text: label })]); if (fn) b.addEventListener("click", fn); return b; }
  var ON = { slide: "Slides", dashboard: "Dashboards", both: "Slides and dashboards" };
  var PLACE = { preview: "Preview", present: "Presenting", html: "A downloaded HTML file", deck: "A presentation file", plain: "The PDF report" };
  var HOW = { plays: ["Plays", "circle-play"], finished: ["Stands finished", "circle-check"], triggers: ["Clicks play, the rest stands finished", "mouse-pointer-click"] };

  // ---- the stage: the scenes, each a drawing of the app at its real sizes (960 by 540), and how its values look
  function seg(names, spots) { return el("span", { class: "seg hs-seg" }, names.map(function (n, i) { return el("span", { class: "seg-b hs-sg", "data-spot": spots ? spots[i] : null, "data-v": n.toLowerCase(), text: n }); })); }
  function row(name, kids, key) { return el("div", { class: "hs-row", "data-row": key || null }, [el("span", { class: "hs-rl", text: name }), el("span", { class: "hs-rv" }, kids)]); }
  function field(spot, t, drop) { return el("span", { class: "hs-f" + (drop ? " hs-dd" : ""), "data-spot": spot }, [el("span", { class: "hs-ft", text: t || "" }), drop ? ic("chevron-down", 14) : null]); }
  function card(key, name, spot, kids, plus) {
    return el("div", { class: "hs-card", "data-card": key }, [el("div", { class: "hs-ch", "data-spot": spot || null }, [el("b", { text: name }), el("span", { class: "hs-tail" }), ic("chevron-right", 14), plus ? el("span", { class: "hs-plus", "data-spot": plus }, [ic("plus", 14)]) : null]), kids ? el("div", { class: "hs-cb" }, kids) : null]);
  }
  // the phrase box at the top of the blocks' gallery (plan step L6): the field (`bsay` typed), the reading under it (`bsayr`)
  function say(m) { m.insertBefore(el("span", { class: "mn-r hs-say", "data-spot": "bk.say" }, [ic("text-cursor-input", 16), el("span", { class: "hs-sayt" })]), m.firstChild);
    m.insertBefore(el("span", { class: "mn-r hs-sayr", "data-spot": "bk.go" }, [ic("check", 16), el("span", { class: "hs-sayrt" })]), m.children[1]); return m; }
  function menu(key, rows) { return el("div", { class: "mn hs-menu", "data-menu": key }, rows.map(function (r) { return el("span", { class: "mn-r", "data-spot": r[1] || null }, [r[2] ? ic(r[2], 16) : null, el("span", {}, parts(r[0]))]); })); }
  // words on the stage; "A · B" is two of the app's words with its dot between them, each put into the language shown by itself
  function parts(t) { return String(t).split(" · ").reduce(function (a, x, i) { return a.concat(i ? [document.createTextNode(" · ")] : [], [el("span", { text: x })]); }, []); }
  function put(n, t) { if (n && n._t !== t) { n._t = t; n.textContent = ""; if (String(t).indexOf(" · ") < 0) n.textContent = t; else parts(t).forEach(function (c) { n.appendChild(c); }); } }
  function q(h, s) { return h.querySelector(s); }
  var CHIPS = [["text", "Text", "type"], ["shape", "Shape", "shapes"], ["table", "Table", "table"], ["chart", "Chart", "chart-column"], ["blk", "Blocks", "chart-bar"], ["steps", "Steps", "waypoints"], ["ctl", "Controller", "sliders-horizontal"], ["pic", "Picture", "image"], ["icon", "Icon", "star"], ["logo", "Logo", "stamp"], ["hand", "Hand", "hand"]];
  var BARI = [["bar.edit", "pencil"], ["", "monitor-play"], ["", "download"], ["", "maximize"], ["", "moon"], ["bar.set", "sliders-vertical"]];
  function appBar() { return el("div", { class: "hs-bar" }, [el("span", { class: "hs-brand", translate: "no", text: (P.company && (P.company.product || P.company.productShort)) || "" }), el("span", { class: "hs-sp" })].concat(BARI.map(function (b) { return el("span", { class: "ib", "data-spot": b[0] || null }, [ic(b[1], 16)]); }))); }
  var SCENES = {
    // a slide's editing screen: the bar a slide is read under, the top line, the strip, the slide, the insert bar and Properties
    editor: function () {
      var slide = el("div", { class: "hs-slide" }, [own("b", "hs-ti", tx(0, { en: "A living slide", fr: "Une diapositive vivante", es: "Una diapositiva viva" })),
        el("div", { class: "hs-o hs-fig", "data-spot": "fig", "data-o": "fig" }, [own("strong", "", "42%"), own("small", "", tx(0, { en: "of the plan delivered", fr: "du plan livré", es: "del plan entregado" }))]),
        el("div", { class: "hs-o hs-dot", "data-spot": "dot", "data-o": "dot" }, [el("i")]),
        // a text of three points (step PS1): each comes on a press of its own where it is presented
        el("div", { class: "hs-o hs-pts", "data-spot": "pts", "data-o": "pts" }, [{ en: "Sales grew", fr: "Les ventes montent", es: "Las ventas crecen" }, { en: "Costs held", fr: "Les coûts tiennent", es: "Los costes se mantienen" }, { en: "Hire two people", fr: "Recruter deux personnes", es: "Contratar a dos personas" }].map(function (w) { return own("span", "", tx(0, w)); })),
        el("div", { class: "hs-o hs-dot hs-dot2" }, [el("i")]),      // the copy Duplicate makes (step PH1)
        // a live chart on the slide (step NF3): a picture of a chart, no head; a click on a column filters it and its filter icon shows
        el("div", { class: "hs-o hs-sch", "data-spot": "sch", "data-o": "sch" }, [el("span", { class: "hs-schc" }, [64, 88, 46, 72].map(function (h, i) { return el("i", { style: "height:" + h + "%", "data-spot": i === 1 ? "sch.bar" : null }); })),
          el("span", { class: "hs-flt" }, [ic("funnel", 12), el("span", { text: "1 filter on · Show all" })])]),
        el("span", { class: "idm hs-idm hs-idm-s", "data-spot": "dot.idea" }, [el("span", { text: "✦ " + word("3 ideas") })]),      // the ideas' marker beside a thing just added (plan step RG2)
        el("div", { class: "hs-o hs-blk", "data-spot": "blk", "data-o": "blk" }),      // a living block (plan step L4), drawn by the blocks' own rule from the sample's figures
        // a step strip (plan steps SG1 and ST4): three steps ("stp.1", "stp.2", "stp.3"); the figure shows in the first, the dot in the second; Play the flow
        // a spotlight step (plan step ST7): the dark over the slide, its light at the step's own stop
        el("i", { class: "hs-spl", "aria-hidden": "true" }),
        el("div", { class: "hs-o hs-stp", "data-spot": "stp", "data-o": "stp" }, ["a", "b", "c"].map(function (k, i) { return el("span", { class: "hs-stc", "data-spot": "stp." + (i + 1), "data-step": k }, [el("i", { text: String(i + 1) }), el("span", { text: "Step " + (i + 1) })]); }).concat([el("span", { class: "hs-stpl", "data-spot": "stp.play" }, [ic("play", 12)])])),
        el("div", { class: "hs-o hs-ctl", "data-spot": "ctl", "data-o": "ctl" }, [own("small", "hs-cn", ""), own("small", "hs-cv", "0"), el("i", { class: "hs-tr" }, [el("i", { class: "hs-fill" }), el("i", { class: "hs-kn", "data-spot": "knob" })])]),
        // a diagram grown from a shape (plan step SH5): the box chosen with a plus on each free side; pressed, the next box half its width
        // away, joined by a connector with an arrowhead; Change shape and the line's end change them as any shape and line
        el("i", { class: "hs-gl hs-gl1" }), el("i", { class: "hs-gl hs-gl2" }), el("div", { class: "hs-gb hs-gb2" }), el("div", { class: "hs-gb hs-gb3" }),
        el("div", { class: "hs-o hs-gb hs-gb1", "data-spot": "gbox", "data-o": "gbox" }, [el("span", { class: "hs-gp hs-gpr", "data-spot": "grow.r" }, [ic("plus", 12)]), el("span", { class: "hs-gp hs-gpb", "data-spot": "grow.b" }, [ic("plus", 12)]),
          el("span", { class: "hs-gp hs-gpt" }, [ic("plus", 12)]), el("span", { class: "hs-gp hs-gpl" }, [ic("plus", 12)])])]);
      // the Shapes window (plan steps SH1 and SH2): "Say it in a few words" and what it read, Recent and pinned, families of tiles drawn
      // as shapes, the panel with the shape chosen and Pin, Full screen, Place the shape
      function shp(d) { var NSV = "http://www.w3.org/2000/svg", v = document.createElementNS(NSV, "svg"), pa = document.createElementNS(NSV, "path"); v.setAttribute("viewBox", "0 0 24 24"); v.setAttribute("aria-hidden", "true"); v.setAttribute("class", "hs-shp"); pa.setAttribute("d", d); v.appendChild(pa); return v; }
      var SHP = { rect: "M3 6h18v12H3z", ellipse: "M3 12a9 7 0 1 0 18 0a9 7 0 1 0-18 0z", triangle: "M12 4l9 16H3z", hexagon: "M7 4h10l5 8-5 8H7l-5-8z", cube: "M5 9l4-4h10v10l-4 4H5zM5 9h10v10M15 9l4-4", heart: "M12 21C5 15 2 12 2 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 10 2.5C22 12 19 15 12 21z",
        rightArrow: "M2 9h12V5l8 7-8 7v-4H2z", tag: "M3 6h11l7 6-7 6H3zM15 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0z", polyStar: "M12.0 2.0L14.1 6.4L18.4 4.3L17.2 9.0L21.8 10.3L17.9 13.0L20.7 17.0L15.9 16.6L15.4 21.4L12.0 18.0L8.6 21.4L8.1 16.6L3.3 17.0L6.1 13.0L2.2 10.3L6.8 9.0L5.6 4.3L9.9 6.4z", star5: "M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L1.9 9.5l7.2-.6z" };
      var SHN = { rect: "Rectangle", ellipse: "Oval", triangle: "Triangle", hexagon: "Hexagon", cube: "Cube", heart: "Heart", rightArrow: "Right arrow", star5: "Star with 5 points", polyStar: "Polygon or star", tag: "Tag" };
      function tile(k, spot, rec) { return el("span", { class: "hs-swc", "data-k": k, "data-rec": rec ? "1" : null, "data-spot": spot || null }, [shp(SHP[k]), el("small", { text: SHN[k] })]); }
      var swin = el("div", { class: "cd hs-win hs-swin" }, [
        el("div", { class: "hs-swh" }, [el("b", { class: "hs-doc", text: "Shapes" }), el("span", { class: "hs-sp" }), el("span", { class: "ib", "data-spot": "sw.full" }, [el("span", { class: "hs-swfl" }, [el("span", { class: "hs-flo" }, [ic("maximize", 14)]), el("span", { class: "hs-fli" }, [ic("minimize", 14)])])]), el("span", { class: "ib" }, [ic("x", 14)])]),
        el("small", { class: "hs-sl", text: "Say it in a few words" }),
        el("div", { class: "hs-swsay" }, [el("span", { class: "hs-f hs-q", "data-spot": "sw.say" }, [el("span", { class: "hs-ft hs-swq" })]), el("span", { class: "tb", "data-spot": "sw.go" }, [el("span", { text: "Place it" })])]),
        el("small", { class: "hs-swr" }),
        el("div", { class: "hs-swb" }, [el("div", { class: "hs-swg" }, [el("b", { class: "hs-swrh", text: "Recent and pinned" }), el("div", { class: "hs-swt hs-swrt" }, [tile("cube", "", true), tile("star5", "", true)]),
            el("b", { text: "Basic shapes" }), el("div", { class: "hs-swt" }, [tile("rect"), tile("ellipse"), tile("triangle"), tile("hexagon"), tile("cube", "sw.t.cube"), tile("heart")]),
            el("div", { class: "hs-swt2" }, [el("div", {}, [el("b", { text: "Block arrows" }), el("div", { class: "hs-swt" }, [tile("rightArrow", "sw.t.arrow")])]), el("div", {}, [el("b", { text: "Stars" }), el("div", { class: "hs-swt" }, [tile("star5", "sw.t.star")])])])]),
          el("div", { class: "hs-sws" }, [el("span", { class: "hs-swp" }), el("b", { class: "hs-swn" }), row("Pin", [el("span", { class: "tb", "data-spot": "sw.pin" }, [el("span", { class: "hs-swpt" })])])])]),
        el("div", { class: "hs-swf" }, [el("span", { class: "tb" }, [el("span", { text: "Cancel" })]), el("span", { class: "tb pz-go", "data-spot": "sw.place" }, [el("span", { text: "Place the shape" })])])]);
      var pane = el("div", { class: "hs-pane" }, [
        // the panel's head, one row (step PH1): the thing's icon and name, where it stands, Copy the look, Duplicate, Delete and the cross
        el("div", { class: "hs-ph" }, [el("span", { class: "hs-pi" }), el("span", { class: "hs-pn" }, [el("b", { class: "hs-pt" }), el("small", { text: "On this slide" })]),
          el("span", { class: "hs-pha" }, [["ph.look", "paintbrush", "Copy the look"], ["ph.dup", "copy", "Duplicate"], ["ph.del", "trash-2", "Delete"], ["ph.x", "x", "Close"]].map(function (b) { return el("span", { class: "ib", "data-spot": b[0], title: b[2] }, [ic(b[1], 14)]); }))]),
        el("div", { class: "hs-cards", "data-for": "" }, [card("", "This slide"), card("", "Theme"), card("", "Slide"),
          // looks (plan step L3): the card with nothing chosen, its + in its head, a line a look (the one in hand lit), Play
          card("looks", "Looks", "card.looks", [el("div", { class: "hs-rc hs-lkr", "data-lk": "1" }, [ic("shapes", 14), own("span", "", tx(0, { en: "Look 1", fr: "Aspect 1", es: "Aspecto 1" })), ic("x", 14)]),
            el("div", { class: "hs-rc hs-lkr", "data-lk": "2" }, [ic("shapes", 14), own("span", "", tx(0, { en: "Look 2", fr: "Aspect 2", es: "Aspecto 2" })), ic("x", 14)]),
            row("Play", [el("span", { class: "hs-f", "data-spot": "lk.play" }, [ic("play", 14), el("span", { text: "Play the looks" })])], "lkp")], "add.look"), card("where", "Where it stands", "card.where", [row("Section", [field("sec.pick", "", true)]), row("Folder", [field("", "No folder", true)])])]),
        el("div", { class: "hs-cards", "data-for": "pts" }, [card("pap", "Appears", "", [row("Appears", [field("pt.way", "On the next press", true)]), row("Point by point", [el("span", { class: "hs-f", "data-spot": "pt.pts" }, [el("i", { class: "hs-sw" })])])]), card("", "Typography"), card("", "Paragraph"), card("", "Fill"), card("", "Arrange")]),
        // a slide's live chart chosen (step NF3): its card's two lines, Its page and Its view
        el("div", { class: "hs-cards", "data-for": "sch" }, [card("sch", "Chart", "card.sch", [row("Figures from", [field("", "Sales orders", true)]), row("Its page", [el("span", { class: "hs-f", "data-spot": "ch.page" }, [ic("arrow-up-right", 14), el("span", { text: "Open its page" })])]),
          row("Its view", [el("span", { class: "hs-f", "data-spot": "ch.view" }, [ic("undo-2", 14), el("span", { text: "Back to the kept view" })])], "chv"),
          row("Points at", [field("sch.pk", "The whole thing", true), el("span", { class: "ib", "data-spot": "sch.pkb", title: "Point at the largest" }, [ic("chart-column", 14)])], "chpk")]), card("", "Size and position"), card("", "Arrange")]),      // Points at: a step points at a part (plan step ST2)
        el("div", { class: "hs-cards", "data-for": "ctl" }, [card("ctl", "Controller", "", [row("Kind", [seg(["Slider", "Dial", "Play bar", "Chips"], ["", "ctl.dial", "ctl.play", "ctl.chips"])]), row("Name", [field("ctl.name", "")]), row("From, to", [field("", "0"), field("", "100")]), row("Starts at", [field("", "0")])]), card("", "Size and position"), card("", "Arrange")]),
        // a living block chosen (plan step L4): its card, then When … then and Motion as on any thing
        el("div", { class: "hs-cards", "data-for": "blk" }, [card("blk", "Block", "card.blk", [row("Kind", [field("", "Racing bars", true)], "bkind"), row("Figures", [field("bk.figs", "Clients · Country", true)]), row("Title", [field("", "")]),
          // L5's own rows (plan step L5), each shown for its own kind alone: a tree drawn as an organisation chart, an icon and how much each is worth
          row("Drawn as", [seg(["Tree", "Org chart"], ["", "bk.ly.org"])], "bkly"), row("Icon", [el("span", { class: "hs-f hs-dd", "data-spot": "bk.ic" }, [ic("user", 14), ic("chevron-down", 14)])], "bkic"), row("Each icon", [field("bk.per", "40")], "bkper"),
          row("Speed", [field("bk.sp", "Normal · 8 s", true)], "bksp"),      // its speed (plan step LD1): the preset and the time the whole play takes
          row("Preview", [el("span", { class: "hs-f", "data-spot": "bk.play" }, [ic("play", 14), el("span", { text: "Play" })])])]),
          card("", "When … then"), card("bmo", "Motion", "card.bmo", [row("Driven by", [field("bmo.by", "Time, as the slide comes in", true)]), row("Follows", [el("span", { class: "hs-f hs-on", text: "Plays" })])]),
          // its design options (plan step LO1): the cards under the Block card, each with the rows the demonstrations press
          card("bdsty", "Style", "card.bdsty", [row("Style", [seg(["Bold", "Hand-drawn"], ["bsty.bold", "bsty.hand"])], "bsty"), row("Drawn as", [field("bk.as", "Bars", true)]), row("New blocks", [el("span", { class: "hs-f", "data-spot": "bk.keep" }, [el("span", { text: "Start like this one" })])])]),
          card("bdcol", "Colours", "card.bdcol", [row("Palette", [field("bk.pl", "One colour", true)]), row("Stands out", [field("bk.hi", "None", true)])]),
          card("bdlab", "Labels and figures", "card.bdlab", [row("Figures", [seg(["On", "Off"], ["", "bk.lv"])], "blv"), row("Shows", [field("bk.tn", "All of them", true)])]),
          card("bdnot", "Notes and stamp", "card.bdnot", [row("Note", [field("bk.nt", "")]), row("Stamp", [field("bk.spt", "")])]),
          card("bdmot", "Motion style", "card.bdmot", [row("Comes in", [field("bk.en", "At once", true)])]),
          card("", "Size and position"), card("", "Arrange")]),
        el("div", { class: "hs-cards", "data-for": "gbox" }, [card("gbox", "Shape", "card.gbox", [row("Form", [field("gb.form", "", true)], "gform"), row("Line's end", [field("gb.end", "", true)], "gend"),
          // a shape with dials and its looks (plan step SH6): the dial Sides on a polygon or star, the looks Hand-drawn and Glass
          row("Sides", [seg(["5", "9"], ["gb.sides5", "gb.sides9"])], "gsd"), row("Look", [seg(["Solid", "Hand-drawn", "Glass"], ["gb.solid", "gb.hand", "gb.glass"])], "glk")]), card("", "Fill"), card("", "Border"), card("", "Effects"), card("", "Size and position")]),
        el("div", { class: "hs-cards", "data-for": "fig" }, [card("", "Typography"), card("", "Paragraph"), card("", "Effects"), card("", "When … then"),
          card("motion", "Motion", "card.motion", [row("Driven by", [field("mo.by", "Nothing", true)]), row("Follows", [el("span", { class: "hs-f hs-on", text: "Counts" }), el("span", { class: "hs-ft2", translate: "no", text: "0 → 42" })], "has"), row("Moves", [seg(["Soft", "Spring", "Steady"], ["mo.soft", "mo.spring", "mo.steady"])], "ease"), row("Preview", [el("span", { class: "hs-f", "data-spot": "mo.play" }, [ic("play", 14), el("span", { text: "Play" })])], "prev")], "add.motion"), card("", "Arrange"), card("", "Size and position")]),
        // the step strip chosen (plan step ST4): its steps, the step in hand's seconds and note, Outside the step, Play the flow
        el("div", { class: "hs-cards", "data-for": "stp" }, [card("", "Steps"), card("stpp", "Step 2's pace and note", "card.stpp", [row("Seconds", [field("stp.secs", "")]), row("Note", [field("stp.note", "")])]),
          card("stpo", "Outside the step", "card.stpo", [seg(["Dimmed", "Hidden", "As they are", "Trail", "Build up", "Spotlight"], ["", "", "", "out.trail", "out.build", "out.spot"])]), card("", "Inside a step"),
          card("stpl", "Timeline", "card.stpl", [row("Timeline", [el("span", { class: "hs-f", "data-spot": "stp.tl" }, [ic("columns-3", 14), el("span", { class: "hs-tlw", text: "Open the timeline" })])])]),      // a timeline of the steps (plan step ST3)
          card("stpf", "Play the flow", "card.stpf", [row("Play", [el("span", { class: "hs-f", "data-spot": "stp.flow" }, [el("i", { class: "hs-sw" }), el("span", { text: "By itself, once the slide is in" })])])])]),
        el("div", { class: "hs-cards", "data-for": "dot" }, [card("dsteps", "Appears", "card.dsteps", [row("Appears", [field("ap.way", "With the slide", true)]), row("Shows in", [seg(["1", "2", "3"], ["", "in.2", ""])], "sin"), row("How it comes", [field("se.in", "At once", true)], "sein"), row("", [seg(["Fade", "Fly", "Rise"], ["", "ways.fly", ""])], "ways"), row("How it goes", [field("se.out", "Stays", true)])]), card("", "Fill"), card("", "Border"), card("", "Effects"),
          // "In words" (plan step RG2): the thing in one sentence, its words chips with a short list each; its ideas
          card("words", "In words", "card.words", [el("p", { class: "hs-sn" }, [el("span", { class: "hs-sna" }), el("span", { class: "idb-w hs-snw", "data-spot": "sn.when" }), el("span", { class: "hs-snb" }), el("span", { class: "idb-w hs-snw", "data-spot": "sn.then" }), el("span", { text: "." })]),
            row("Ideas", [el("span", { class: "hs-f", "data-spot": "sn.ideas" }, [ic("plus", 14), el("span", { text: "Show ideas" })])])]),
          card("when", "When … then", "card.when", [el("small", { class: "hs-sub", text: "On click" }), seg(["Nothing", "Shows", "Hides"]),
            el("div", { class: "hs-rc", "data-rc": "1" }, [ic("maximize-2", 14), el("span", {}, parts("Pointer over · Grows")), ic("x", 14)]), el("div", { class: "hs-rc", "data-rc": "2" }, [ic("sparkles", 14), el("span", {}, parts("Clicked · Glows")), ic("x", 14)]),
            row("When", [field("", "The pointer is over it", true)], "w"), row("Then", [field("", "Grows", true)], "t"), row("Moves", [seg(["Soft", "Spring", "Steady"])], "m")], "add.when"), card("", "Motion"), card("", "Arrange")])]);
      var top = el("div", { class: "hs-top" }, [el("span", { class: "ib" }, [ic("arrow-left", 16)]), own("span", "hs-crumb", tx(0, { en: "Practice", fr: "Essai", es: "Práctica" })), ic("chevron-right", 14), own("b", "hs-doc", tx(0, { en: "A living slide", fr: "Une diapositive vivante", es: "Una diapositiva viva" })), el("span", { class: "hs-sp" }),
        el("span", { class: "ib" }, [ic("undo-2", 16)]), el("span", { class: "ib" }, [ic("redo-2", 16)]), el("span", { class: "tb", "data-spot": "top.preview" }, [ic("play", 14), el("span", { text: "Preview" })]), el("span", { class: "tb pz-go" }, [el("span", { text: "Done" })]), el("span", { class: "ib on" }, [ic("panel-right", 16)])]);
      // the chips' places, "chip." and the chip's key: "chip.steps" opens the Steps window, "chip.ctl" the Controllers window (plan step SG1)
      var ins = el("div", { class: "hs-ins" }, CHIPS.map(function (c) { return el("span", { class: "hs-chip", "data-spot": "chip." + c[0] }, [el("i", {}, [ic(c[2], 16)]), el("span", { text: c[1] })]); }));
      // the strip: the slide being made, then two more; a section of the presentation's own over the second (plan step NF4), with its fold
      // arrow, its name and, folded, its count
      var strip = el("div", { class: "hs-strip" }, [el("b", { class: "hs-dn", translate: "no", "data-spot": "strip.title", text: tx(0, { en: "Practice", fr: "Essai", es: "Práctica" }) }), el("span", { class: "hs-th hs-the hs-thc" }, [el("i")]), el("span", { class: "hs-th", "data-spot": "strip.s1" }, [el("i"), el("i"), el("i")]),
        el("span", { class: "hs-sh", "data-spot": "sec.name" }, [el("span", { class: "hs-sf", "data-spot": "sec.fold" }, [ic("chevron-down", 12)]), own("b", "hs-sn", ""), el("small", { class: "hs-sc" })]),
        el("span", { class: "hs-th hs-th2 hs-ths", "data-spot": "strip.s2" }, [el("i"), el("i"), el("i"), el("span", { class: "hs-the9" }, [ic("eye-off", 12)])]), el("span", { class: "hs-th hs-th2", "data-spot": "strip.s3" }, [el("i"), el("i"), el("i")]),
        // the theme's cover and closing (step FX25): each stands once its key was pressed
        el("span", { class: "hs-th hs-the hs-thz" }, [el("i")]), el("span", { class: "tb hs-ends", "data-spot": "strip.cover" }, [el("span", { text: "Add cover slide" })]), el("span", { class: "tb hs-ends", "data-spot": "strip.closing" }, [el("span", { text: "Add closing slide" })])]);
      // a timeline of the steps (plan step ST3): the band under the slide, a row a step with its things as bars, In reading order, Later
      var tlb = el("div", { class: "cd hs-tlb" }, [el("div", { class: "hs-tlh" }, [el("b", { text: "Timeline" }), el("span", { class: "hs-sp" }), el("span", { class: "tb", "data-spot": "tl.read" }, [el("span", { text: "In reading order" })])])].concat(["a", "b", "c"].map(function (k, i) {
        return el("div", { class: "hs-tlr", "data-r": k }, [el("i", { class: "hs-tlm" }), el("span", { class: "hs-tln" }), el("span", { class: "hs-tlk" }, [el("i", { class: "hs-tlbar", style: "left:" + [0, 20, 35][i] + "%;width:" + [40, 45, 30][i] + "%" })]), el("span", { class: "ib", "data-spot": i ? null : "tl.dn" }, [ic("chevron-down", 12)])]); })));
      // the notes under the slide (step PS1)
      var ntb = el("div", { class: "cd hs-ntb" }, [el("div", { class: "hs-tlh", "data-spot": "nt.fold" }, [ic("chevron-down", 12), el("b", { text: "Notes" })]), el("span", { class: "hs-f hs-ntf", "data-spot": "nt.f" }, [el("span", { class: "hs-ft" })])]);
      var host = el("div", { class: "hs hs-editor" }, [appBar(), top, strip, el("div", { class: "hs-mid" }, [slide, ins, tlb, ntb]),
        menu("apw", [["With the slide", "", "layers"], ["On the next press", "ap.press", "hand"], ["After the one before", "", "arrow-right"]]), menu("thm", [["Duplicate", "", "copy"], ["Hide this slide", "thm.hide", "eye-off"], ["Delete", "", "trash-2"]]), pane, el("span", { class: "dvd hs-pdv", "data-spot": "pane.dv" }, [el("b", { class: "dvd-grip" })]), swin,
        menu("shape", [["Rectangle", "", "square"], ["Oval", "", "circle"], ["Every shape", "menu.every", "shapes"]]),
        menu("gform", [["Rectangle", "", "check"], ["Oval", "gform.oval"], ["Diamond"], ["Hexagon"]]), menu("gend", [["Triangle", "", "check"], ["Oval", "gend.oval"], ["Diamond"], ["None"]]),
        el("span", { class: "hs-pv" }, [ic("play", 14), el("span", { text: "Preview" })]),
        // ideas on a thing (plan step RG2): the top 3 beside it, the library searched (its field typed as `iq`), a word's short list
        menu("sidea", [["When the pointer is over it: grows · A ready effect for this shape.", "sidea.grow", "maximize-2"], ["When it is clicked: glows · A ready effect for this shape.", "sidea.glow", "sparkles"], ["When the slide comes in: fades · A ready effect for this shape.", "", "eye"], ["More ideas", "sidea.more", "plus"], ["Not now", "sidea.not", "x"]]),
        (function (m) { m.insertBefore(el("span", { class: "mn-r hs-say", "data-spot": "lib.q" }, [ic("search", 16), el("span", { class: "hs-libt" })]), m.firstChild); return m; })(menu("lib", [["When it is clicked: glows", "lib.glow", "sparkles"], ["When the pointer is over it: glows", "", "sparkles"], ["When the slide comes in: glows", "", "sparkles"], ["Fewer ideas", "", "minus"]])),
        menu("sn", [["Grows", "", "check"], ["Glows", "sn.glow"], ["Turns"], ["Fades"], ["Shakes"]]),
        say(menu("blk", [["Racing bars", "bk.race", "chart-bar"], ["Flow", "", "waypoints"], ["Counting figure and gauge", "", "gauge"], ["Before and after", "bk.wipe", "arrow-left-right"], ["A timeline that plays", "", "play"], ["A map that breathes", "", "map"],
          ["A wheel of stages", "bk.wheel", "refresh-cw"], ["A funnel that fills", "", "funnel"], ["A tree that unfolds", "bk.tree", "network"], ["Icons that fill", "bk.icons", "users"], ["Progress rings", "", "circle-dashed"], ["A thermometer", "", "thermometer"]])),
        menu("bsp", [["Slow · 16 s", "bsp.slow"], ["Normal · 8 s", "bsp.normal", "check"], ["Fast · 4 s", "bsp.fast"]]),
        menu("bas", [["Bars", "", "check"], ["Lollipops", "bas.lolly"]]), menu("bpl", [["One colour", "", "check"], ["The theme's colours", "bpl.theme"], ["Shades of its colour", ""]]), menu("bhi", [["None", ""], ["France", ""], ["Japan", "bhi.japan"]]),
        menu("btn", [["All of them", "", "check"], ["The 3 largest", "btn.3"], ["The 5 largest", ""]]), menu("ben", [["At once", "", "check"], ["Waits for a click", ""], ["A curtain drawn aside", "ben.curtain"], ["A guess first", ""], ["A card turned over", ""]]),
        menu("bby", [["Nothing"], ["A new slider", "bby.new"], ["The pointer across the slide"], ["Time, as the slide comes in"], ["Time, in a loop"]]),
        // the chart's own chooser, where a block's figures are chosen (plan step L4)
        el("div", { class: "cd hs-win hs-bwin" }, [el("b", { class: "hs-doc", text: "A new chart" }), row("Data source", [field("", "Sales", true)]), row("Measure", [field("", "Amount", true)]), row("Dimensions", [field("", "Country", true)]), el("span", { class: "tb pz-go", "data-spot": "win.ok" }, [el("span", { text: "Add to the slide" })])]),
        // the Steps window and the Controllers window (plan step SG1): cards each playing, the card chosen in the panel at the right, its button
        el("div", { class: "cd hs-win hs-gal" }, [el("b", { class: "hs-doc hs-galt" }), el("div", { class: "hs-gcs" }, [["steps", "Steps", "sg.strip"], ["steps", "Fly", "sg.fly"], ["steps", "Rise", "sg.rise"], ["steps", "One after another", "sg.after"], ["steps", "Trail", "sg.trail"], ["steps", "Build up", "sg.build"],
          ["steps", "A step’s own seconds", "sg.secs"], ["steps", "A note for the presenter", "sg.note"], ["ctl", "Slider", "sg.slider"], ["ctl", "Dial", "sg.dial"], ["ctl", "Play bar", "sg.playbar"], ["ctl", "Chips", "sg.chips"]].map(function (c) {
            return el("span", { class: "hs-gc", "data-g": c[0], "data-spot": c[2], "data-k": c[2].slice(3) }, [el("span", { class: "hs-gv" }, [el("i"), el("i"), el("i")]), el("small", { text: c[1] })]); })),
          el("div", { class: "hs-gside" }, [el("b", { class: "hs-gname" }), el("span", { class: "tb pz-go", "data-spot": "sg.go" }, [el("span", { class: "hs-gw", text: "Place it" })])])]),
        // the presenter's notes while a step is presented (plan step ST4)
        el("div", { class: "hs-pnote" }, [el("b", { text: "Notes" }), own("span", "hs-pnt", "")]),
        menu("sec", [["Add section", "menu.addsec", "plus"]]),
        menu("secm", [["Rename", "", "pencil"], ["Move up", "", "arrow-up"], ["Move down", "", "arrow-down"], ["Remove section", "", "x"], ["Remove section and slides", "", "trash-2"]]),
        menu("by", [["Nothing"], ["A new slider", "by.new"], ["The pointer across the slide", "by.across"], ["The pointer over it", "by.over"], ["Time, as the slide comes in", "by.in"], ["Time, in a loop", "by.loop"], ["Time, on a press", "by.press"]]),
        menu("rc", [["The pointer is over it · Grows", "rc.over"], ["It is clicked · Glows", "rc.click"], ["The slide comes in · Fades", "rc.in"], ["It is clicked · Turns", "rc.turn"], ["The pointer moves across the slide · Travels a path", "rc.path"], ["The slide comes in · Draws itself", "rc.draw"]])]);
      var HEAD = { "": ["Slide", "monitor"], sch: ["Chart", "chart-column"], stp: ["Step strip", "waypoints"], ctl: ["Controller", "sliders-horizontal"], fig: ["Text box", "type"], dot: ["Oval", "shapes"], blk: ["Block", "chart-bar"], gbox: ["Rectangle", "shapes"], pts: ["Text box", "type"] }, pi = "", bkN = q(slide, ".hs-blk"), BKW = { race: "Racing bars", wipe: "Before and after", wheel: "A wheel of stages", tree: "A tree that unfolds", icons: "Icons that fill" };
      function near(key, spot, above) { var m = q(host, '[data-menu="' + key + '"]'), a = q(host, '[data-spot="' + spot + '"]'); if (!m || !a) return; var x = a.offsetLeft, y = a.offsetTop, n = a.offsetParent; while (n && n !== host) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        m.style.left = Math.max(8, Math.min(960 - m.offsetWidth - 8, above ? x : x + a.offsetWidth - m.offsetWidth)) + "px"; m.style.top = (above ? y - m.offsetHeight - 6 : y + a.offsetHeight + 4) + "px"; }
      // beside the marker, its left edge under the marker's (the ideas' list, plan step RG2)
      function nearR(key, spot) { var m = q(host, '[data-menu="' + key + '"]'), a = q(host, '[data-spot="' + spot + '"]'); if (!m || !a) return; var x = a.offsetLeft, y = a.offsetTop, n = a.offsetParent; while (n && n !== host) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        m.style.left = Math.max(8, Math.min(960 - m.offsetWidth - 8, x)) + "px"; m.style.top = (y + a.offsetHeight + 4) + "px"; }
      return { el: host, draw: function (s) {
        host.setAttribute("data-mode", s.mode || "edit"); host.setAttribute("data-sel", s.sel || ""); host.setAttribute("data-opn", s.card || ""); host.setAttribute("data-menu", s.menu || "");
        host.setAttribute("data-dup", s.dup ? "1" : "0"); host.setAttribute("data-sch", s.sch ? "1" : "0"); host.setAttribute("data-flt", s.flt ? "1" : "0"); host.setAttribute("data-kind", s.kind || ""); host.setAttribute("data-hov", s.hov || "");
        host.setAttribute("data-ctl", s.ctl ? "1" : "0"); host.setAttribute("data-by", s.by || ""); host.setAttribute("data-rc", String(s.rc || 0)); host.setAttribute("data-ease", s.ease || "soft");
        host.style.setProperty("--hs-pw", (256 + Math.max(0, Math.min(160, +s.pw || 0))) + "px"); q(host, ".hs-pdv").classList.toggle("on", !!s.pwon);      // a side panel widened (step AS1)
        host.setAttribute("data-over", s.over && s.rc ? "1" : "0"); host.setAttribute("data-glow", s.glow && s.rc > 1 ? "1" : "0");
        var v = Math.max(0, Math.min(100, +s.val || 0)), hd = HEAD[s.sel || ""] || HEAD[""];
        put(q(slide, ".hs-fig strong"), (s.by === "ctl" ? Math.round(42 * v / 100) : 42) + "%"); put(q(slide, ".hs-cv"), String(Math.round(v))); put(q(slide, ".hs-cn"), s.name || "");
        q(slide, ".hs-fill").style.width = v + "%"; q(slide, ".hs-kn").style.left = v + "%";
        put(q(pane, ".hs-pt"), hd[0]); if (pi !== hd[1]) { pi = hd[1]; var b = q(pane, ".hs-pi"); b.textContent = ""; b.appendChild(ic(hd[1], 16)); }
        put(q(pane, '[data-spot="ctl.name"] .hs-ft'), s.name || ""); q(pane, '[data-spot="ctl.name"]').classList.toggle("hs-caret", s.sel === "ctl" && s.mode === "edit" && !!s.name);
        var BYW = { ctl: "Slider", across: "The pointer across the slide", over: "The pointer over it", "in": "Time, as the slide comes in", loop: "Time, in a loop", press: "Time, on a press" };
        put(q(pane, '[data-spot="mo.by"] .hs-ft'), BYW[s.by] || "Nothing");
        put(q(pane, '[data-card="motion"] .hs-tail'), s.by ? (BYW[s.by] || "Slider") + " · Counts" : "Nothing"); put(q(pane, '[data-card="when"] .hs-tail'), s.rc > 1 ? "Clicked · Glows" : s.rc ? "Pointer over · Grows" : "Nothing");
        put(q(pane, '[data-row="w"] .hs-ft'), s.rc > 1 ? "It is clicked" : "The pointer is over it"); put(q(pane, '[data-row="t"] .hs-ft'), s.rc > 1 ? "Glows" : "Grows");
        // looks (plan step L3): how many, the one in hand, and how far the dot stands on its way to where look 2 has it
        host.setAttribute("data-lk", s.lk ? "1" : "0"); host.setAttribute("data-look", String(s.look || 1)); put(q(pane, '[data-card="looks"] .hs-tail'), s.lk ? "2 · " + word("Soft") : "None yet");
        var la = Math.max(0, Math.min(100, +s.lkat || 0)), dn = q(slide, ".hs-dot"); dn.style.translate = la ? Math.round(la * 0.9) + "px " + Math.round(la * 0.4) + "px" : ""; dn.style.scale = la ? String(Math.round((1 + la / 250) * 1000) / 1000) : "";
        host.setAttribute("data-secs", s.secs ? "1" : "0"); host.setAttribute("data-fold", s.fold ? "1" : "0");
        host.setAttribute("data-ends", s.ends ? "1" : "0"); host.setAttribute("data-cvr", s.cvr ? "1" : "0"); host.setAttribute("data-cls", s.cls ? "1" : "0");
        if (s.dname) put(q(strip, ".hs-dn"), s.dname);      // a presentation's title renamed by a double click (step RN1)
        put(q(strip, ".hs-sn"), s.sname || (s.secs ? word("Untitled section") : "")); put(q(strip, ".hs-sc"), s.fold ? "(2)" : "");
        put(q(pane, '[data-spot="sec.pick"] .hs-ft'), s.secs ? s.sname || word("Untitled section") : "None");
        // when a thing appears, the notes under the slide, a slide hidden (step PS1): `ap` press, `apat` the presses made in Preview
        host.setAttribute("data-pts", s.pts ? "1" : "0"); host.setAttribute("data-ways", s.ways ? "1" : "0"); host.setAttribute("data-ntb", s.ntb ? "1" : "0"); host.setAttribute("data-hid", s.hid ? "1" : "0"); q(pane, '[data-spot="pt.pts"]').classList.toggle("on", !!s.pbp);
        put(q(pane, '[data-spot="ap.way"] .hs-ft'), s.ap === "press" ? "On the next press" : "With the slide"); put(q(ntb, ".hs-ntf .hs-ft"), s.ntx || "What to say on this slide. Only you see it."); q(ntb, ".hs-ntf").classList.toggle("hs-caret", !!s.ntx); q(ntb, ".hs-ntf").classList.toggle("hs-ph0", !s.ntx);
        Array.prototype.forEach.call(slide.querySelectorAll(".hs-pts > span"), function (n, i) { n.style.opacity = s.mode === "preview" && s.pbp && (s.apat || 0) <= i ? "0" : ""; });
        if (s.menu === "apw") nearR("apw", "ap.way"); else if (s.menu === "thm") nearR("thm", "strip.s2");
        if (s.menu === "sec") near("sec", "strip.s2"); else if (s.menu === "secm") near("secm", "sec.name");
        // a living block (plan step L4): the kind placed, where it stands as it plays (or follows the slider), where a before and after is wiped to
        host.setAttribute("data-bk", s.bk || ""); host.setAttribute("data-win", s.win ? "1" : "0"); host.setAttribute("data-bby", s.bby || "");
        if (s.bk && P.canvas && P.canvas.blkDraw && P.blocks) {
          var bq = { k: "blk", id: "hs-blk", bk: s.bk, x: 0, y: 0, w: 3.3, h: 1.4 }, cs = function (n, k) { return n ? getComputedStyle(n)[k] : ""; };
          if (s.bkly === "org") bq.ly = "org"; if (s.bk === "icons") bq.ic = "user";
          // its design options (plan step LO1), as the demonstration has set them: by the blocks' own rule
          if (s.bsty) { var sty9 = P.blocks.styled(bq, s.bsty) || {}; Object.keys(sty9).forEach(function (k9) { if (sty9[k9] != null) bq[k9] = sty9[k9]; }); }
          if (s.bas) bq.as = s.bas; if (s.bpl) bq.pl = s.bpl; if (s.bhi) bq.hi = s.bhi; if (s.blv === "off") bq.lv = 0; if (+s.btn) bq.tn = +s.btn; if (s.bnt) bq.nt = [{ t: s.bnt, at: 0.6 }]; if (s.bspt) bq.stp = { t: s.bspt, r: "on" }; if (s.ben) bq.en = s.ben;
          host.setAttribute("data-bkly", s.bkly === "org" ? "org" : "");
          if (bkN._bk !== s.bk + (bq.ly || "")) { bkN._bk = s.bk + (bq.ly || ""); P.canvas.blkDraw(bkN, bq, P.blocks.sample(s.bk), { brand: cs(q(slide, ".hs-ti"), "color"), text: cs(slide, "color"), mute: cs(q(slide, ".hs-fig small"), "color"), track: cs(q(slide, ".hs-tr"), "backgroundColor"), ground: cs(slide, "backgroundColor"), white: cs(slide, "backgroundColor") }); }
          var bk0 = Math.max(0, Math.min(100, +s.bkk || 0)) / 100; var bt9 = { k: s.bby === "ctl" ? v / 100 : bk0, at: Math.max(0, Math.min(100, s.bkat == null ? 50 : +s.bkat)) / 100 }; if (s.ben && s.mode === "preview") bt9.en = Math.max(0, Math.min(100, +s.bene || 0)) / 100; P.canvas.blkLay(bkN, bq, bt9);
          host.setAttribute("data-bsty", s.bsty || "clean"); host.setAttribute("data-blv", s.blv === "off" ? "off" : "on");
          put(q(pane, '[data-spot="bk.as"] .hs-ft'), s.bas === "lolly" ? "Lollipops" : "Bars"); put(q(pane, '[data-spot="bk.pl"] .hs-ft'), s.bpl === "theme" ? "The theme's colours" : "One colour"); put(q(pane, '[data-spot="bk.hi"] .hs-ft'), s.bhi || "None");
          put(q(pane, '[data-spot="bk.tn"] .hs-ft'), +s.btn ? "The 3 largest" : "All of them"); put(q(pane, '[data-spot="bk.nt"] .hs-ft'), s.bnt || ""); put(q(pane, '[data-spot="bk.spt"] .hs-ft'), s.bspt || ""); put(q(pane, '[data-spot="bk.en"] .hs-ft'), s.ben === "curtain" ? "A curtain drawn aside" : "At once");
        }
        put(q(pane, '[data-row="bkind"] .hs-ft'), BKW[s.bk] || "Racing bars"); put(q(pane, '[data-card="blk"] .hs-tail'), (BKW[s.bk] || "Racing bars") + " · Clients"); put(q(pane, '[data-spot="bmo.by"] .hs-ft'), s.bby === "ctl" ? "Slider" : "Time, as the slide comes in"); put(q(pane, '[data-card="bmo"] .hs-tail'), (s.bby === "ctl" ? "Slider" : "Time, as the slide comes in") + " · Plays");
        put(q(host, ".hs-sayt"), s.bsay || "Say it in a few words"); put(q(host, ".hs-sayrt"), s.bsayr || "Place it"); var sr = q(host, ".hs-sayr"); if (sr) sr.hidden = !s.bsayr;
        put(q(pane, '[data-spot="bk.sp"] .hs-ft'), s.bsp === "slow" ? "Slow · 16 s" : s.bsp === "fast" ? "Fast · 4 s" : "Normal · 8 s");
        if (s.menu === "blk") near("blk", "chip.blk", true); else if (s.menu === "bby") near("bby", "bmo.by"); else if (s.menu === "bsp") near("bsp", "bk.sp"); else if (s.menu === "bas") near("bas", "bk.as"); else if (s.menu === "bpl") near("bpl", "bk.pl"); else if (s.menu === "bhi") near("bhi", "bk.hi"); else if (s.menu === "btn") near("btn", "bk.tn"); else if (s.menu === "ben") near("ben", "bk.en");
        if (s.menu === "by") near("by", "mo.by"); else if (s.menu === "rc") near("rc", "add.when");
        // the step strip (plan steps SG1 and ST4): what each thing does on the step in hand is the canvas's one rule; a thing that comes in
        // plays the canvas's own frames (enterPlay) as its step is taken in Preview
        host.setAttribute("data-stp", s.stp ? "1" : "0"); host.setAttribute("data-gal", s.gal || ""); host.setAttribute("data-flow", s.flow ? "1" : "0");
        var stAt = s.stp && s.at ? ["a", "b", "c"][s.at - 1] : null, ways = s.stp && P.canvas && P.canvas.step ? P.canvas.step({ order: ["a", "b", "c"], things: [{ id: "fig", shows: ["a"], en: s.ent ? 1 : 0 }, { id: "dot", shows: ["b"], en: s.ent ? 1 : 0 }], at: stAt, out: s.out || "dim" }).ways : {};
        ["fig", "dot"].forEach(function (k) { var n = q(slide, '[data-o="' + k + '"]'), w = ways[k] || "", was = n.getAttribute("data-st") || "";
          if (!s.stp && s.ap === "press" && k === "dot" && s.mode === "preview") w = s.apat ? "lit" : "hide";
          if (w) n.setAttribute("data-st", w); else n.removeAttribute("data-st");
          if (w === "lit" && was !== "lit" && s.ent && s.mode === "preview" && !calm() && P.canvas.enterPlay) P.canvas.enterPlay(n, { "in": s.ent, from: "l" }, false, { d: 0, s: 0.7 }, { box: slide.getBoundingClientRect(), base: 1 }); });
        Array.prototype.forEach.call(slide.querySelectorAll(".hs-stc"), function (c, i) { c.classList.toggle("on", s.at === i + 1); c.classList.toggle("done", s.at > i + 1); });
        host.setAttribute("data-out", s.out || "dim"); put(q(pane, '[data-card="stpo"] .hs-tail'), s.out === "trail" ? "Trail" : s.out === "build" ? "Build up" : s.out === "spot" ? "Spotlight" : "Dimmed");
        // a timeline (plan step ST3): the band opened, its rows in the order said (`tlo`), numbered as they stand; a step points at a bar (ST2);
        // the spotlight's light at the step's stop (ST7)
        host.setAttribute("data-tl", s.tl ? "1" : "0"); put(q(pane, ".hs-tlw"), s.tl ? "Fold the timeline" : "Open the timeline");
        var TLN = { a: "The year", b: "The peak", c: "The plan" }, tlo = String(s.tlo || "abc");
        Array.prototype.forEach.call(host.querySelectorAll(".hs-tlr"), function (r) { var k = r.getAttribute("data-r"), at9 = tlo.indexOf(k); r.style.order = String(at9 + 1); put(q(r, ".hs-tlm"), String(at9 + 1)); put(q(r, ".hs-tln"), word(TLN[k])); });
        host.setAttribute("data-pk", s.pk ? "1" : "0"); put(q(pane, '[data-spot="sch.pk"] .hs-ft'), s.pk ? "Feb" : "The whole thing");
        host.setAttribute("data-sl", s.out === "spot" && s.at ? "1" : "0"); var spl = q(slide, ".hs-spl"), SPS = [[22, 62], [52, 46], [80, 40]], sp9 = SPS[Math.max(0, Math.min(2, (s.at || 1) - 1))]; if (spl) { spl.style.left = sp9[0] + "%"; spl.style.top = sp9[1] + "%"; }
        put(q(pane, '[data-spot="stp.secs"] .hs-ft'), s.secs ? s.secs + " s" : "2.5 s"); put(q(pane, '[data-spot="stp.note"] .hs-ft'), s.nt || ""); q(pane, '[data-spot="stp.note"]').classList.toggle("hs-caret", !!s.nt && s.card === "stpp");
        put(q(pane, '[data-card="stpp"] .hs-tail'), s.secs ? s.secs + " s" : "As the strip"); put(q(pane, '[data-spot="se.in"] .hs-ft'), s.ent ? { fly: "Fly", rise: "Rise", fade: "Fade" }[s.ent] || "Fade" : "At once");
        put(q(pane, '[data-card="dsteps"] .hs-tail'), s.ap === "press" || s.stp ? "On the next press" : "With the slide");
        put(q(host, ".hs-galt"), s.gal === "ctl" ? "Controllers" : "Steps"); put(q(host, ".hs-gname"), s.sgn || ""); put(q(host, ".hs-gw"), s.sgw || "Place it");
        Array.prototype.forEach.call(host.querySelectorAll(".hs-gc"), function (c) { c.classList.toggle("on", c.getAttribute("data-k") === s.sgc); });
        host.setAttribute("data-pnote", s.pnote ? "1" : "0"); put(q(host, ".hs-pnt"), s.pnote || "");
        // ideas and the sentence (plan step RG2): the marker shown, the sentence's words as they stand, the library's field as typed
        host.setAttribute("data-idea", s.idea ? "1" : "0"); put(q(host, ".hs-libt"), s.iq || "Search the ideas");
        put(q(pane, ".hs-sna"), word("When") + " "); put(q(pane, '[data-spot="sn.when"]'), word("the pointer is over it")); put(q(pane, ".hs-snb"), ", " + word("this shape") + " "); put(q(pane, '[data-spot="sn.then"]'), word(s.snt === "glow" ? "glows" : "grows"));
        put(q(pane, '[data-card="words"] .hs-tail'), s.rc ? "1 sentence" : "Nothing yet"); var snp = q(pane, ".hs-sn"); if (snp) snp.hidden = !s.rc;
        if (s.menu === "sidea") nearR("sidea", "dot.idea"); else if (s.menu === "lib") nearR("lib", "dot.idea"); else if (s.menu === "sn") near("sn", "sn.then");
        // the Shapes window (plan steps SH1, SH2): shown, full screen, the words typed and what they read, the shape chosen, its pin, the recent row
        host.setAttribute("data-swin", s.swin ? "1" : "0"); host.setAttribute("data-sfull", s.sfull ? "1" : "0"); host.setAttribute("data-ssel", s.ssel || ""); host.setAttribute("data-srec", String(s.srec || 0)); host.setAttribute("data-spin", s.spin ? "1" : "0");
        put(q(swin, ".hs-swq"), s.ssay || ""); q(swin, ".hs-swq").classList.toggle("hs-ph0", !s.ssay); put(q(swin, ".hs-swr"), s.sread || "");
        put(q(swin, ".hs-swn"), SHN[s.ssel] || "Choose a shape to see it here, with its options."); put(q(swin, ".hs-swpt"), s.spin ? "Pinned: press to let go" : "Pin this shape");
        var sp0 = q(swin, ".hs-swp"); if (sp0._k !== (s.ssel || "")) { sp0._k = s.ssel || ""; sp0.textContent = ""; if (SHP[s.ssel]) sp0.appendChild(shp(SHP[s.ssel])); }
        if (s.menu === "shape") near("shape", "chip.shape", true); else if (s.menu === "gform") near("gform", "gb.form"); else if (s.menu === "gend") near("gend", "gb.end");
        // a diagram grown from a shape (plan step SH5): how many boxes grew, the form and the line's end chosen
        host.setAttribute("data-gsd", String(s.gsd || 0)); host.setAttribute("data-glk", s.glk || "");      // a shape's dial and look (plan step SH6)
        host.setAttribute("data-gx", s.gx ? "1" : "0"); host.setAttribute("data-grow", String(s.grow || 0)); host.setAttribute("data-gform", s.gform || "rect"); host.setAttribute("data-gend", s.gend || "tri");
        put(q(pane, '[data-spot="gb.form"] .hs-ft'), s.gform === "star" ? "Polygon or star" : s.gform === "ellipse" ? "Oval" : "Rectangle"); put(q(pane, '[data-spot="gb.end"] .hs-ft'), s.gend === "oval" ? "Oval" : "Triangle");
        put(q(pane, '[data-card="gbox"] .hs-tail'), s.gform === "star" ? "Polygon or star" : s.gform === "ellipse" ? "Oval" : "Rectangle");
      } };
    },
    // the manual itself: the bar with Settings (its Help row opens it since step CS1, observation 401), the manual over a page with its rail of chapters ("For you" first: plan steps HW1 and
    // HW2), a chapter chosen, a search, an entry, Try it and the ring it leaves
    manual: function () {
      var rail = el("div", { class: "hs-rail" }, [["For you", "map-pin", ""], ["Slides", "presentation", "hm.rail"], ["Dashboards", "layout-dashboard", ""], ["Charts", "chart-column", ""]].map(function (r, i) { return el("span", { class: "hs-rl", "data-spot": r[2] || null, "data-i": String(i) }, [ic(r[1], 16), el("small", { text: r[0] })]); }));
      var rows = [["Controllers", "hm.entry", "sliders-horizontal"], ["Motion", "", "activity"], ["When … then recipes", "", "wand-sparkles"]];
      var sheet = el("div", { class: "hs-sheet" }, [
        el("div", { class: "hs-top" }, [el("b", { class: "hs-doc", text: "Help" }), el("span", { class: "hs-f hs-q", "data-spot": "hm.search" }, [ic("search", 14), own("span", "hs-ft", "")]), el("span", { class: "hs-sp" }), el("span", { class: "ib" }, [ic("x", 16)])]),
        rail, el("div", { class: "hs-list mn" }, [el("b", { class: "hs-lh" }), el("small", { class: "hs-lbl", text: "On this screen" })].concat(rows.map(function (r, i) { return el("span", { class: "mn-r", "data-spot": r[1] || null, "data-i": String(i) }, [ic(r[2], 16), el("span", { translate: "no", text: tx(0, (H.entry(null, ["controllers", "motion", "recipes"][i]) || {}).title) })]); }))),
        el("div", { class: "hs-page" }, [el("div", { class: "hs-film" }, [el("i"), el("i"), el("i"), el("span", { class: "hs-pb" }, [el("i")])]), el("div", { class: "hs-lines" }, [el("i"), el("i", { class: "lit" }), el("i"), el("i")]),
          el("span", { class: "ib go", "data-spot": "hm.play" }, [ic("play", 14)]), el("span", { class: "tb pz-go", "data-spot": "hm.try" }, [ic("external-link", 14), el("span", { text: "Try it" })]),
          // "Works on" (plan step HW3): the switch of an entry that works on a slide and on a dashboard
          el("span", { class: "hs-wk" }, [el("small", { text: "Works on" }), el("span", { class: "seg hs-seg" }, [el("span", { class: "seg-b hs-sg", "data-v": "slide", text: "A slide" }), el("span", { class: "seg-b hs-sg", "data-v": "dashboard", "data-spot": "hm.works", text: "A dashboard" })])])])]);
      var host = el("div", { class: "hs hs-manual" }, [appBar(), el("div", { class: "hs-home" }, [el("i"), el("i"), el("i"), el("i"), el("i"), el("i")]),
        el("div", { class: "hs-ins" }, CHIPS.map(function (c) { return el("span", { class: "hs-chip" + (c[0] === "ctl" ? " hs-ringed" : "") }, [el("i", {}, [ic(c[2], 16)]), el("span", { text: c[1] })]); })), sheet]);
      return { el: host, draw: function (s) {
        host.setAttribute("data-open", s.open ? "1" : "0"); host.setAttribute("data-entry", s.entry ? "1" : "0"); host.setAttribute("data-playing", s.playing ? "1" : "0"); host.setAttribute("data-tried", s.tried ? "1" : "0"); host.setAttribute("data-wk", s.wk ? "1" : "0");
        host.setAttribute("data-ch", s.ch && !s.q ? "1" : s.q ? "q" : "0"); put(q(sheet, ".hs-lh"), s.q ? "What the manual found" : s.ch ? "Slides" : "For you");
        Array.prototype.forEach.call(rail.children, function (n, i) { n.classList.toggle("on", !s.q && i === (s.ch ? 1 : 0)); });
        var typed = String(s.q || ""); put(q(sheet, ".hs-q .hs-ft"), typed); q(sheet, ".hs-q").classList.toggle("hs-caret", !!typed && !s.entry);
        q(sheet, '[data-i="2"]').hidden = typed.length > 2; q(sheet, '[data-i="0"]').classList.toggle("mn-on", !!s.entry);
      } };
    },
    // a dashboard made from a file (step FD1): the bar, three tiles (by country, by month, a big figure), the
    // forms of a chart, the editing screen's top line and insert bar, Add a chart and the
    // chart's window at its card "What if" (the right panel's own card since step EN7)
    dashboard: function () {
      var DB = [["bar.edit", "pencil"], ["bar.present", "monitor-play"], ["bar.dl", "download"], ["", "upload"], ["", "maximize"], ["", "moon"], ["", "sliders-vertical"]];
      var bar = el("div", { class: "hs-bar" }, [el("span", { class: "hs-brand", translate: "no", text: (P.company && (P.company.product || P.company.productShort)) || "" }), el("span", { class: "hs-sp" })].concat(DB.map(function (b) { return el("span", { class: "ib", "data-spot": b[0] || null }, [ic(b[1], 16)]); })));
      var top = el("div", { class: "hs-top" }, [el("span", { class: "ib" }, [ic("arrow-left", 16)]), own("b", "hs-doc", tx(0, { en: "Sales orders", fr: "Commandes", es: "Pedidos" })), el("span", { class: "hs-sp" }),
        el("span", { class: "ib" }, [ic("undo-2", 16)]), el("span", { class: "ib" }, [ic("redo-2", 16)]), el("span", { class: "tb pz-go", "data-spot": "top.done" }, [el("span", { text: "Done" })])]);
      function head(t, spot, dots) { return el("div", { class: "hs-dh" }, [own("b", "", t), el("span", { class: "hs-sp" }), el("span", { class: "hs-f hs-dm" }, [el("span", { text: "Measure" }), own("span", "hs-ft", "Revenue")]), el("span", { class: "ib", "data-spot": spot || null }, [ic("chart-column", 16)]), el("span", { class: "ib", "data-spot": dots || null }, [ic("ellipsis", 16)])]); }
      var C = [["Germany", 100, 330, 120], ["Denmark", 62, 338, 96], ["Netherlands", 48, 318, 108], ["France", 36, 314, 132]];
      var land = P.land ? P.land() : null;
      var NS = "http://www.w3.org/2000/svg", map = document.createElementNS(NS, "svg"); map.setAttribute("viewBox", land ? "0 0 " + land.width + " " + land.height : "0 0 420 230"); map.setAttribute("preserveAspectRatio", "xMidYMid meet"); map.setAttribute("class", "hs-map");
      if (land) { var lp = document.createElementNS(NS, "path"); lp.setAttribute("d", land.land); lp.setAttribute("class", "hs-land"); map.appendChild(lp); }
      // each country where the map has it (PORTAL.atlas, the Natural Earth projection of the map's own drawing), its size the figure
      var W = land ? land.width : 420, Hh = land ? land.height : 230;
      function raw(lo, la) { var l = lo * Math.PI / 180, ph = la * Math.PI / 180, p2 = ph * ph, p4 = p2 * p2; return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))), ph * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))]; }
      var K = W / (2 * raw(180, 0)[0]);
      C.forEach(function (c, i) { var at = P.atlas ? P.atlas.at(c[0]) : null; if (!at) return; var r = raw(at[0], Math.max(-58, Math.min(84, at[1]))), g = document.createElementNS(NS, "circle");
        g.setAttribute("cx", (W / 2 + r[0] * K).toFixed(1)); g.setAttribute("cy", (K * (raw(0, 84)[1] - r[1])).toFixed(1)); g.setAttribute("r", (W / 90 + Math.sqrt(c[1] / 100) * W / 34).toFixed(1)); g.setAttribute("class", "hs-hub" + (i ? "" : " hs-hub1"));
        if (!i) g.setAttribute("data-spot", "map.hub"); map.appendChild(g); });
      var hubs = null;
      // a scatter, or bubbles (step SB): every point at its own place across and up, the measure up the side, the one across under it
      var xy = document.createElementNS(NS, "svg"); xy.setAttribute("viewBox", "0 0 420 230"); xy.setAttribute("class", "hs-xy");
      [["M40 18V200H410", "hs-ax"]].forEach(function (d) { var pa = document.createElementNS(NS, "path"); pa.setAttribute("d", d[0]); pa.setAttribute("class", d[1]); xy.appendChild(pa); });
      [[90, 150, 9], [150, 120, 14], [210, 132, 7], [260, 80, 18], [330, 60, 11], [380, 40, 22]].forEach(function (d, i) { var g = document.createElementNS(NS, "circle"); g.setAttribute("cx", d[0]); g.setAttribute("cy", d[1]); g.setAttribute("r", d[2]); g.setAttribute("data-r", String(d[2])); g.setAttribute("class", "hs-pt"); if (!i) g.setAttribute("data-spot", "xy.pt"); xy.appendChild(g); });
      var xyl = el("span", { class: "hs-xyl" }, [own("small", "hs-xyu", "Revenue"), own("small", "hs-xya", "Units")]);
      xy = el("div", { class: "hs-xyb" }, [xy, xyl]);
      // What changed (step NF3): a bridge from one month to the next, its figures written as the tile says (`nf`, `dec`)
      var brg = el("div", { class: "hs-brg" }, [[0, 62, "a"], [62, 15, "b"], [73, 4, "c"], [0, 77, "d"]].map(function (b, i) { return el("span", { class: "hs-bg" + (i === 2 ? " hs-bgn" : "") }, [own("small", "hs-bv", ""), el("i", { style: "bottom:" + b[0] + "%;height:" + b[1] + "%" }), own("small", "hs-bn", ["Oct 2026", "Bikes", "Parts", "Nov 2026"][i])]); }));
      var t1 = el("div", { class: "hs-tile hs-t1" }, [head(tx(0, { en: "Revenue by country", fr: "Chiffre d’affaires par pays", es: "Ingresos por país" }), "tile.form", "tile.dots"),
        el("div", { class: "hs-bars" }, C.map(function (c) { return el("span", { class: "hs-br" }, [own("span", "", c[0]), el("i", { style: "width:" + c[1] + "%" })]); })),
        el("div", { class: "hs-mapbox" }, [map]), xy, el("div", { class: "hs-cp2" }, [el("small", { text: "From" }), field("brg.a", "Oct 2026", true), el("small", { text: "To" }), field("brg.b", "Nov 2026", true)]), brg]);      // the two months of the reader's choice (step FX14)
      // the ideas' marker in the first tile's head, before its controls (plan step RG2)
      var dh1 = q(t1, ".hs-dh"); dh1.insertBefore(el("span", { class: "idm hs-idm", "data-spot": "tile.idea" }, [el("span", { text: "✦ " + word("3 ideas") })]), dh1.children[2]);
      var t2 = el("div", { class: "hs-tile hs-t2" }, [head(tx(0, { en: "Revenue by month", fr: "Chiffre d’affaires par mois", es: "Ingresos por mes" })),
        el("div", { class: "hs-cols", "data-spot": "tile.lit" }, [58, 66, 74].map(function (c, i) { return el("span", { class: "hs-col", "data-spot": i ? null : "lit.col" }, [el("i", { style: "height:" + c + "%" }), own("small", "", ["Jan", "Feb", "Mar"][i])]); }).concat([el("b", { class: "hs-goal" })]))]);
      var t3 = el("div", { class: "hs-tile hs-t3" }, [head(tx(0, { en: "Revenue", fr: "Chiffre d’affaires", es: "Ingresos" })),
        el("div", { class: "hs-wif" }, [el("span", { class: "hs-wl" }, [ic("trending-up", 14), el("span", { text: "What if" })]),
          el("span", { class: "hs-lv" }, [own("small", "hs-la", "Units"), el("i", { class: "hs-tr" }, [el("i", { class: "hs-fill" }), el("i", { class: "hs-kn", "data-spot": "wif.a" })]), own("small", "hs-va", "0%")]),
          el("span", { class: "hs-lv" }, [own("small", "hs-lb", "List price"), el("i", { class: "hs-tr" }, [el("i", { class: "hs-fill" }), el("i", { class: "hs-kn", "data-spot": "wif.b" })]), own("small", "hs-vb", "0%")])]),
        own("strong", "hs-big", "50,400"), own("small", "hs-real", "")]);
      // a tile holding a living block (plan step LD1), drawn by the blocks' own rule from the sample's figures, in the third tile's place
      var dbkN = el("div", { class: "hs-dbk", "data-spot": "dblk" }), tb = el("div", { class: "hs-tile hs-t3 hs-tb" }, [el("div", { class: "hs-dh" }, [el("b", { text: "Racing bars" }), el("span", { class: "hs-sp" }), el("span", { class: "ib" }, [ic("ellipsis", 16)])]), dbkN]);
      // the tile's Block card in Properties on the dashboard's editing screen (plan step HW3: a living block's own entries are played
      // on a dashboard too): its kind, its figures, its speed, when it plays, Play; the tiles make room for the panel as the app's do
      var dpane = el("div", { class: "hs-pane hs-dpane" }, [el("div", { class: "hs-ph" }, [el("span", { class: "hs-pi" }, [ic("chart-bar", 16)]), el("span", { class: "hs-pn" }, [el("b", { text: "Block" }), el("small", { text: "On this dashboard" })])]),
        card("dblk", "Block", "card.dblk", [row("Kind", [field("", "Racing bars", true)], "dkind"), row("Figures", [field("dbk.figs", "Amount · Country", true)]), row("Speed", [field("dbk.sp", "Normal · 8 s", true)]), row("Plays", [field("", "On opening", true)]),
          row("Preview", [el("span", { class: "hs-f", "data-spot": "dbk.play" }, [ic("play", 14), el("span", { text: "Play" })])])]), card("", "Style"), card("", "Colours"), card("", "Labels and figures"), card("", "Motion style")]);
      // the rail as the app has it since plan step OL-3: Shape and Icon at a slide's own places (2 and 8)
      var ins = el("div", { class: "hs-ins hs-dins" }, [["chip.text", "Text", "type"], ["chip.shape", "Shape", "shapes"], ["", "Table", "table"], ["chip.chart", "Chart", "chart-column"], ["chip.blk", "Blocks", "chart-bar"], ["chip.steps", "Steps", "waypoints"], ["", "Picture", "image"], ["chip.icon", "Icon", "star"]].map(function (c) { return el("span", { class: "hs-chip", "data-spot": c[0] || null }, [el("i", {}, [ic(c[2], 16)]), el("span", { text: c[1] })]); }));
      var add = el("div", { class: "cd hs-add" }, [el("b", { class: "hs-doc", text: "Add a chart" }), el("span", { class: "hs-f" }, [ic("copy", 14), el("span", { class: "hs-ft", text: "Add an existing chart" })]),
        el("span", { class: "hs-f", "data-spot": "ch.new" }, [ic("plus", 14), el("span", { class: "hs-ft", text: "Create a chart" })]), row("Data source", [field("ch.place", "Choose a data source", true)])]);
      var win = el("div", { class: "cd hs-win" }, [el("b", { class: "hs-doc", text: "Create a chart" }), el("small", { class: "hs-sub", text: "What if" }),
        row("Show", [el("span", { class: "hs-f", "data-spot": "win.yes" }, [el("i", { class: "hs-sw" }), el("span", { text: "Sliders" })])], "what"),
        row("First slider", [field("win.wa", "", true)], "wa"), row("Second slider", [field("win.wb", "", true)], "wb"),
        el("span", { class: "tb pz-go", "data-spot": "win.ok" }, [el("span", { text: "Add to the dashboard" })])]);
      // the page's tabs (step NF2) and its own tools on its top line: Newer file, Watch a folder and Choose from my drive as icons (steps
      // U13, DR, DS1), Add a column (step NF1), Sources
      // since plan step DT1 (observation 233) "+ Tab" at their end, a new tab typed there (`tnew`: 1 its box, 2 the tab), a tab's menu
      var tabs = el("div", { class: "hs-tabs" }, ["Main", "Overview", "Regions"].map(function (t, i) { var n = own("span", "hs-tab" + (i ? "" : " on"), t); if (i === 1) n.setAttribute("data-spot", "tab.2"); return n; })
        .concat([own("span", "hs-tab hs-tnew", "Risks"), el("span", { class: "hs-tab hs-tadd", "data-spot": "tab.add" }, [el("span", { text: "+ Tab" })]), el("span", { class: "hs-f hs-tbox" }, [own("span", "hs-ft", "Risks")])]));
      // since step PT1 (observation 304) every one of them an icon, its name on hover: Upload, Folder, Drive (bug 1's names), Add a column, Sources
      var src = el("div", { class: "hs-src" }, [el("span", { class: "ib", title: "Upload" }, [ic("upload", 16)]), el("span", { class: "ib", title: "Folder" }, [ic("folder", 16)]),
        el("span", { class: "ib", "data-spot": "src.drive", title: "Drive" }, [ic("cloud", 16)]), el("span", { class: "ib", "data-spot": "src.col", title: "Add a column" }, [ic("columns-3", 16)]), el("span", { class: "ib", title: "Sources" }, [ic("database", 16)])]);
      // Drive acts at once (observation 395): its sign-in and picker are the drive's own, no window of the app to show
      var note = el("div", { class: "cd hs-note" }, [own("b", "hs-doc", "orders-2026.xlsx"), own("small", "", tx(0, { en: "Saved today · 1,240 rows · 12 months", fr: "Enregistré aujourd’hui · 1 240 lignes · 12 mois", es: "Guardado hoy · 1.240 filas · 12 meses" })),
        el("span", { class: "hs-nb" }, [el("span", { class: "tb" }, [el("span", { text: "Not now" })]), el("span", { class: "tb pz-go", "data-spot": "note.use" }, [el("span", { text: "Use it" })])])]);
      var col = el("div", { class: "cd hs-colw" }, [el("b", { class: "hs-doc", text: "A column of your own" }), row("What it is", [seg(["Combine values", "Ranges of a figure", "Calculate"], ["", "", "col.calc"])], "ck"), row("Name", [field("col.name", "")]),
        row("Values of", [field("", "Region", true)], "ca"),
        el("span", { class: "tb pz-go", "data-spot": "col.add" }, [el("span", { text: "Add the column" })])]);
      var mine = el("div", { class: "hs-mine" }, [el("small", { text: "Your columns" }), own("span", "hs-ownc", "")]);
      var fmt = el("div", { class: "cd hs-fmt" }, [el("b", { class: "hs-doc", text: "Change this chart" }), el("small", { class: "hs-sub hs-fmn", text: "Numbers and months" }), el("small", { class: "hs-sub hs-fmc", text: "Compare" }), el("small", { class: "hs-sub hs-fmg", text: "Lines to compare" }),
        row("Target or limit", [field("fmt.t", "")], "tg"), row("It is", [seg(["A target", "A limit"], ["", "fmt.lim"])], "lim"),
        row("Compare", [seg(["On the month before", "Two months I choose"], ["", "fmt.two"])], "cp"),
        row("Figures as", [seg(["Auto", "Number", "Thousands", "Millions"], ["", "", "", "fmt.m"])], "nf"), row("Decimals", [seg(["Auto", "None", "One", "Two"], ["", "", "fmt.1", ""])], "dec")]);
      var rep = el("div", { class: "cd hs-rep" }, [own("b", "hs-doc", tx(0, { en: "Sales orders: Main", fr: "Commandes : Principal", es: "Pedidos: Principal" })), el("span", { class: "hs-rl2" }, ["Main", "Overview", "Regions"].map(function (t) { return own("u", "", t); })),
        own("small", "hs-rpd", tx(0, { en: "One sheet a tab · Save as PDF", fr: "Une feuille par onglet · Enregistrer en PDF", es: "Una hoja por pestaña · Guardar como PDF" })), own("small", "hs-dkf", tx(0, { en: "Sales-orders.pptx · downloaded", fr: "Sales-orders.pptx · téléchargé", es: "Sales-orders.pptx · descargado" }))]);
      // a tile spotlit while presenting (plan step Y3): the second tile enlarged to the middle by the one rule (PORTAL.spotlight), the rest dimmed
      var veil = el("span", { class: "hs-veil", "data-spot": "lit.veil" });
      // what plan step OL-3 brought to a dashboard (step OL-3h, its Help): a tile's own cards in Properties (`tp` the thing in hand: a
      // chart tile, the strip of steps, a shape, an icon or a line; `topn` the card open): In words, When … then, Motion, its Steps, the
      // strip's Outside the step; the Shape chip's gallery and the icon window; a shape and an icon as tiles of their own (`dshp`,
      // `dico`); a line joining two tiles, the first and the third (`djoin`: 1 armed, 2 the first tile clicked, 3 joined); a spotlight step (`dspot`: the step shown, the
      // page dark but its tile); the second tile as it plays (`tfx`: "hide" before it comes in, "grow" under the pointer, "glow")
      var tcard = function (key, name, spot, kids, plus, on) { var c = card(key, name, spot, kids, plus); c.setAttribute("data-for", on); return c; };
      var tpane = el("div", { class: "hs-pane hs-tpane" }, [el("div", { class: "hs-ph" }, [el("span", { class: "hs-pi" }, [ic("chart-column", 16)]), el("span", { class: "hs-pn" }, [el("b", { class: "hs-tpn" }), el("small", { text: "On this dashboard" })])]),
        tcard("tst", "Steps", "card.tst", [row("Shows in", [seg(["1", "2"], ["tst.1", ""])], "tsi"), row("How it comes", [field("tst.in", "", true)], "tsc"), row("", [seg(["Fade", "Fly", "Typewriter"], ["", "", "tst.type"])], "tways")], null, "tile"),
        tcard("tout", "Outside the step", "card.tout", [row("The others", [seg(["Dimmed", "Trail", "Spotlight"], ["", "", "tout.spot"])], "tsg")], null, "strip"),
        tcard("", "Shape", "", null, null, "shape"), tcard("", "Icon", "", null, null, "icon"), tcard("", "Line", "", null, null, "line"), tcard("", "Line style", "", null, null, "line"), tcard("", "Fill", "", null, null, "shape"), tcard("", "Border", "", null, null, "shape"),
        tcard("twords", "In words", "card.twords", [own("p", "hs-tsn0", tx(0, { en: "Columns: Amount by Month.", fr: "Colonnes : Montant par Mois.", es: "Columnas: Importe por Mes." })),
          el("p", { class: "hs-tsn" }, [own("span", "hs-tsna", tx(0, { en: "When the pointer is over it, this chart ", fr: "Quand le pointeur est dessus, ce graphique ", es: "Cuando el puntero está encima, este gráfico " })), el("span", { class: "idb-w hs-snw", "data-spot": "tw.then" }), el("span", { text: "." })])], null, "tile"),
        tcard("tclick", "When … then", "card.tclick", [el("span", { class: "hs-trc" }, [ic("mouse-pointer-2", 14), el("span", { text: "Pointer over" }), el("span", { text: "·" }), el("span", { text: "Grows" })])], "trc.add", "tile shape icon"),
        tcard("tmo", "Motion", "card.tmo", [row("Driven by", [field("tmo.by", "", true)]), row("Follows", [el("span", { class: "hs-f" }, [el("span", { class: "hs-ft", text: "Fade" })])], "tfo"), row("Lasts", [field("", "1 s")], "tla")], null, "tile shape icon")]);
      var icw = el("div", { class: "cd hs-icw" }, [el("b", { class: "hs-doc", text: "Choose an icon" }), field("", "Search icons", false),
        el("span", { class: "hs-icg" }, ["activity", "bell", "star", "flag", "target", "users", "truck", "zap"].map(function (n, i) { return el("span", { class: "hs-ic", "data-spot": i ? null : "icw.ic" }, [ic(n, 20)]); })),
        el("span", { class: "tb pz-go", "data-spot": "icw.add" }, [el("span", { text: "Add" })])]);
      var tshp = el("div", { class: "hs-tile hs-tshp", "data-spot": "tshp" }, [el("i", { class: "hs-tshpi" })]), tico = el("div", { class: "hs-tile hs-tico", "data-spot": "tico" }, [ic("activity", 48)]);
      var tjoin = el("i", { class: "hs-tjoin" }), tsaid = own("small", "hs-tsaid", tx(0, { en: "A line on a dashboard joins two tiles: click the first tile, then the one it leads to.", fr: "Sur un tableau de bord, une ligne relie deux tuiles : cliquez sur la première, puis sur celle où elle mène.", es: "En un panel, una línea une dos mosaicos: haga clic en el primero y luego en aquel al que lleva." }));
      var dsp = el("i", { class: "hs-dsp" }); q(t1, ".hs-dh").setAttribute("data-spot", "dt.1"); q(t2, ".hs-dh").setAttribute("data-spot", "dt.2"); q(t3, ".hs-dh").setAttribute("data-spot", "dt.3");      // a tile clicked by its head (the line's two ends, a tile taken in hand)
      var host = el("div", { class: "hs hs-dash" }, [bar, top, own("b", "hs-dt", tx(0, { en: "Sales orders", fr: "Commandes", es: "Pedidos" })), tabs, src, mine, t1, t2, t3, tb, veil, ins, el("span", { class: "hs-rrp", "data-spot": "rr.pill" }, [el("i", {}, [ic("plus", 14)]), el("span", { text: "Add" })]),      /* the pill Add while reading (plan step RL1) */
        // the Steps window on a dashboard (plan step SG1), drawn small: three of its cards and its button
        menu("dsg", [["Steps", "dsg.strip", "waypoints"], ["Trail", "dsg.trail", "footprints"], ["Play by itself", "dsg.play", "play"], ["Place it", "dsg.go", "check"]]),
        // the dashboard's strip of steps (plan steps U6 and ST4): its chips, Play the flow
        el("div", { class: "hs-dstp", "data-spot": "dstp" }, [1, 2].map(function (i) { return el("span", { class: "hs-stc", "data-i": String(i) }, [el("i", { text: String(i) }), el("span", { text: "Step " + i })]); }).concat([el("span", { class: "hs-f hs-dspl", "data-spot": "dstp.play" }, [ic("play", 12), el("span", { text: "Play the flow" })])])),
        say(menu("dblk", [["Racing bars", "dbk.race", "chart-bar"], ["Flow", "", "waypoints"], ["Counting figure and gauge", "", "gauge"], ["A map that breathes", "", "map"], ["Place the block", "dbk.place", "check"]])),
        menu("dsp", [["Slow · 16 s", "dsp.slow"], ["Normal · 8 s", "", "check"], ["Fast · 4 s", "dsp.fast"]]), dpane, tshp, tico, tjoin, tsaid, dsp, tpane, icw,
        // the menus of a tile's cards, the Shape chip's gallery and the Steps window's ways, drawn small (plan step OL-3)
        menu("tby", [["Nothing"], ["The pointer across the dashboard", "", "mouse-pointer-2"], ["The pointer over it", "", "mouse-pointer-2"], ["Time, as it opens or comes into view", "tby.in", "timer"], ["Time, in a loop", "", "repeat"], ["Time, on a press", "", "pointer"]]),
        menu("trc", [["The pointer is over it · Grows", "trc.over", "maximize-2"], ["It is clicked · Glows", "", "sparkles"], ["It opens or comes into view · Fades", "", "eye"]]),
        menu("tsn", [["grows", "", "maximize-2"], ["glows", "tsn.glow", "sparkles"]]),
        menu("dshape", [["Rectangle", "", "square"], ["Rounded rectangle", "dsh.rect", "square"], ["Oval", "", "circle"], ["Arrow", "dsh.arrow", "move-right"], ["Every shape", "", "shapes"]]),
        menu("form", [["Columns", "", "chart-column"], ["Bars", "", "chart-bar"], ["Map", "menu.map", "map"], ["Scatter", "menu.scatter", "chart-scatter"], ["Bubble", "menu.bubble", "circle"], ["What changed", "menu.what", "chart-column-decreasing"]]),
        menu("tab", [["Rename", "tab.ren", "pencil"], ["Move left", "", "arrow-left"], ["Move right", "", "arrow-right"], ["Remove the tab", "tab.del", "x"]]),
        menu("dots", [["Change this chart", "dots.change", "pencil"], ["Edit the figures", "", "table"], ["Send to…", "dots.send", "arrow-right"], ["Put on a slide", "", "presentation"]]),      // Send to… (step NF5: Copy to and Show on for every tile)
        menu("dl", [["This page as PDF", "dl.pdf", "file-text"], ["A presentation file", "dl.deck", "presentation"], ["Slides", "dl.slides", "layers"], ["A spreadsheet file", "dl.lines", "file-spreadsheet"], ["This page as HTML", "", "code"]]),
        menu("idea", [["Map · Your data has countries.", "idea.map", "map"], ["Columns and line · Your data has a second measure and months.", "", "chart-column"], ["Scatter · Your data has a second measure and a grouping.", "", "chart-scatter"], ["More ideas", "idea.more", "plus"], ["Not now", "idea.not", "x"]]), add, win, note, col, fmt, rep]);
      function near(key, spot, above) { var m = q(host, '[data-menu="' + key + '"]'), a = q(host, '[data-spot="' + spot + '"]'); if (!m || !a) return; var x = a.offsetLeft, y = a.offsetTop, n = a.offsetParent; while (n && n !== host) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        m.style.left = Math.max(8, Math.min(960 - m.offsetWidth - 8, above ? x : x + a.offsetWidth - m.offsetWidth)) + "px"; m.style.top = (above ? y - m.offsetHeight - 6 : y + a.offsetHeight + 4) + "px"; }
      // a menu of the right pane's cards opens to the left of its field, as the app's do
      function nearR(key, spot) { var m = q(host, '[data-menu="' + key + '"]'), a = q(host, '[data-spot="' + spot + '"]'); if (!m || !a) return; var x = a.offsetLeft, y = a.offsetTop, n = a.offsetParent; while (n && n !== host) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        m.style.left = Math.max(8, x - m.offsetWidth - 8) + "px"; m.style.top = Math.max(56, Math.min(540 - m.offsetHeight - 8, y)) + "px"; }
      return { el: host, draw: function (s) {
        ["mode", "rr", "form", "menu", "add", "win", "what", "pick", "idea", "lit", "cf", "tabs", "tnew", "src", "note", "fol", "col", "own", "fmt", "nf", "dec", "rep", "deck", "dpane", "dsp", "lim"].forEach(function (k) { host.setAttribute("data-" + k, String(s[k] == null ? "" : s[k])); });
        put(q(fmt, '[data-spot="fmt.t"] .hs-ft'), s.tg || ""); host.setAttribute("data-tgd", String(s.tg || "").length > 6 ? "1" : "0");      // a target typed (step BU1)
        // the phrase box of the gallery, the tile's card: its kind as the app names it, its speed (plan step HW3)
        put(q(host, ".hs-sayt"), s.bsay || "Say it in a few words"); put(q(host, ".hs-sayrt"), s.bsayr || "Place it"); var sr = q(host, ".hs-sayr"); if (sr) sr.hidden = !s.bsayr;
        put(q(dpane, '[data-row="dkind"] .hs-ft'), s.dkn || "Racing bars"); put(q(tb, ".hs-dh b"), s.dkn || "Racing bars"); put(q(dpane, '[data-spot="dbk.sp"] .hs-ft'), s.dsp === "slow" ? "Slow · 16 s" : s.dsp === "fast" ? "Fast · 4 s" : "Normal · 8 s");
        if (s.menu === "dsp") near("dsp", "dbk.sp");
        var a = Math.max(-50, Math.min(50, +s.a || 0)), b = Math.max(-50, Math.min(50, +s.b || 0)), f = (1 + a / 100) * (1 + b / 100);
        put(q(win, '[data-spot="win.wa"] .hs-ft'), s.wa ? "Units" : ""); put(q(win, '[data-spot="win.wb"] .hs-ft'), s.wb ? "List price" : "");
        put(q(t3, ".hs-va"), (a > 0 ? "+" : "") + Math.round(a) + "%"); put(q(t3, ".hs-vb"), (b > 0 ? "+" : "") + Math.round(b) + "%");
        [[".hs-lv:nth-of-type(2)", a], [".hs-lv:nth-of-type(3)", b]].forEach(function (L) { var n = q(t3, L[0]); if (n) { q(n, ".hs-fill").style.width = (L[1] + 50) + "%"; q(n, ".hs-kn").style.left = (L[1] + 50) + "%"; } });
        put(q(t3, ".hs-big"), Math.round(50400 * f).toLocaleString("en-US")); put(q(t3, ".hs-real"), f !== 1 ? "really 50,400" : "");
        // the column of one's own typed, the bridge's figures as the tile writes them (millions with one decimal: the check's +29.3M)
        put(q(col, '[data-spot="col.name"] .hs-ft'), s.cname || ""); put(q(mine, ".hs-ownc"), s.cname || "");
        var mil = s.nf === "mil", dg = s.dec === "1" ? 1 : 2, W2 = function (v, sg) { return (sg && v > 0 ? "+" : "") + (mil ? (v / 1e6).toFixed(dg) + "M" : Math.round(v).toLocaleString("en-US")); };
        Array.prototype.forEach.call(xy.querySelectorAll(".hs-pt"), function (g) { g.setAttribute("r", s.form === "bubble" ? g.getAttribute("data-r") : "6"); });
        host.setAttribute("data-cp", s.cp || ""); put(q(t1, '[data-spot="brg.a"] .hs-ft'), s.from ? "Jul 2026" : "Oct 2026"); put(q(brg, ".hs-bg:nth-child(1) .hs-bn"), s.from ? "Jul 2026" : "Oct 2026");
        (s.from ? [[162400000, 0], [41100000, 1], [-8700000, 1], [194800000, 0]] : [[170000000, 0], [29299013, 1], [-7811100, 1], [194800000, 0]]).forEach(function (b, i) { var n = q(brg, ".hs-bg:nth-child(" + (i + 1) + ") .hs-bv"); put(n, W2(b[0], b[1])); });
        if (s.menu === "tab") near("tab", "tab.2"); else if (s.menu === "form") near("form", "tile.form"); else if (s.menu === "dots") near("dots", "tile.dots"); else if (s.menu === "dl") near("dl", "bar.dl"); else if (s.menu === "idea") near("idea", "tile.idea"); else if (s.menu === "dblk") near("dblk", "chip.blk", true); else if (s.menu === "dsg") near("dsg", "chip.steps", true);
        host.setAttribute("data-dstp", s.dstp ? "1" : "0"); host.setAttribute("data-dat", String(s.dat || 0)); host.setAttribute("data-dplay", s.dplay ? "1" : "0"); host.setAttribute("data-dsg", s.dsg || "");      // the strip, the step shown, Play the flow, the card lit (plan steps SG1 and ST4)
        Array.prototype.forEach.call(host.querySelectorAll(".hs-dstp .hs-stc"), function (c) { var i = +c.getAttribute("data-i"); c.classList.toggle("on", s.dat === i); c.classList.toggle("done", s.dat > i); });
        var lt = s.lit && P.spotlight ? P.spotlight.target({ x: t2.offsetLeft, y: t2.offsetTop, w: t2.offsetWidth, h: t2.offsetHeight }, { x: 0, y: 0, w: 960, h: 540 }) : null;
        t2.style.translate = lt ? lt.dx + "px " + lt.dy + "px" : ""; t2.style.scale = lt ? String(lt.s) : "";
        // a living block on a tile (plan step LD1): the kind picked in the gallery, the kind placed, where it stands as it plays
        host.setAttribute("data-dbk", s.dbk || ""); host.setAttribute("data-dpick", s.dpick || "");
        // what plan step OL-3 brought (step OL-3h): the thing in hand and its card open, the driver and the recipe kept, the word of the
        // sentence, the shape, icon and line tiles, the spotlight step's light round its tile
        ["tp", "topn", "tby", "trc", "tfx", "tin", "tent", "dshp", "dico", "icw", "djoin", "dspot"].forEach(function (k) { host.setAttribute("data-" + k, String(s[k] == null ? "" : s[k])); });
        put(q(tpane, ".hs-tpn"), { tile: "Chart", strip: "Steps", shape: "Shape", icon: "Icon", line: "Line" }[s.tp] || "Chart");
        put(q(tpane, '[data-spot="tmo.by"] .hs-ft'), s.tby === "in" ? "Time, as it opens or comes into view" : "Nothing"); put(q(tpane, '[data-card="tmo"] .hs-tail'), s.tby === "in" ? "Time · Fade" : "Nothing");
        put(q(tpane, '[data-card="tclick"] .hs-tail'), s.trc ? "Pointer over · Grows" : "Nothing"); put(q(tpane, '[data-card="twords"] .hs-tail'), s.trc ? "2 sentences" : "1 sentence");
        put(q(tpane, '[data-spot="tw.then"]'), word(s.tsn === "glow" ? "glows" : "grows")); put(q(tpane, '[data-spot="tst.in"] .hs-ft'), s.tent === "type" ? "Typewriter" : "At once"); host.setAttribute("data-tways", s.tways ? "1" : "0");
        put(q(tpane, '[data-card="tst"] .hs-tail'), s.tin ? "Step 1" : "Nothing"); put(q(tpane, '[data-card="tout"] .hs-tail'), s.tout === "spot" ? "Spotlight" : "Dimmed");
        host.setAttribute("data-tout", s.tout || "");
        if (s.menu === "tby") nearR("tby", "tmo.by"); else if (s.menu === "trc") nearR("trc", "trc.add"); else if (s.menu === "tsn") nearR("tsn", "tw.then"); else if (s.menu === "dshape") near("dshape", "chip.shape", true);
        // the line leaves the first tile's foot and reaches the third tile's side, at the height of its middle (an elbow)
        var jx = Math.round(t1.offsetLeft + t1.offsetWidth / 2), jy = t1.offsetTop + t1.offsetHeight; tjoin.style.left = jx + "px"; tjoin.style.top = jy + "px"; tjoin.style.width = Math.max(0, t3.offsetLeft - jx) + "px"; tjoin.style.height = Math.max(0, Math.round(t3.offsetTop + t3.offsetHeight / 2) - jy) + "px";
        // a spotlight step: the light stands round the step's tile (step 1 the first tile, step 2 the second), the rest of the page dark
        var lt2 = s.dspot === 1 ? t1 : s.dspot === 2 ? t2 : null; if (lt2) { dsp.style.left = (lt2.offsetLeft - 6) + "px"; dsp.style.top = (lt2.offsetTop - 6) + "px"; dsp.style.width = (lt2.offsetWidth + 12) + "px"; dsp.style.height = (lt2.offsetHeight + 12) + "px"; }
        if (s.dbk && P.canvas && P.canvas.blkDraw && P.blocks) {
          var bq = { k: "blk", id: "hs-dbk", bk: s.dbk, x: 0, y: 0, w: 4.3, h: 1.5 }, cs = function (n, k) { return n ? getComputedStyle(n)[k] : ""; };
          if (dbkN._bk !== s.dbk) { dbkN._bk = s.dbk; P.canvas.blkDraw(dbkN, bq, P.blocks.sample(s.dbk), { brand: cs(q(t3, ".hs-big"), "color"), text: cs(tb, "color"), mute: cs(q(t3, ".hs-real"), "color"), track: cs(tb, "borderTopColor"), ground: cs(tb, "backgroundColor"), white: cs(tb, "backgroundColor") }); }
          P.canvas.blkLay(dbkN, bq, { k: Math.max(0, Math.min(100, s.dbkk == null ? 100 : +s.dbkk)) / 100, at: Math.max(0, Math.min(100, s.dbkat == null ? 50 : +s.dbkat)) / 100 });
        }
      } };
    },
    // Settings > Admin Control (plan step OL0): the app's bar with Settings, the Settings panel with its row Admin Control, the window (the
    // filters, four of its rows with a Dashboard and a Slides switch and the Data Factory column, Close) and, under it, a slide's rail whose Shape place empties
    admin: function () {
      var C = P.core, nm = function (id, fb) { var r = C && C.row(id); return r ? tx(0, { en: r.words.en.name, fr: r.words.fr.name, es: r.words.es.name }) : fb; };
      var panel = el("div", { class: "hs-setp" }, [el("b", { text: "Settings" }), el("span", { class: "hs-setr" }, [ic("type", 14), el("small", { text: "Text size" })]), el("span", { class: "hs-setr" }, [ic("download", 14), el("small", { text: "Backup" })]),
        el("span", { class: "hs-setr" }, [ic("sliders-horizontal", 14), el("small", { text: "Admin Control" }), el("span", { class: "hs-sp" }), el("span", { class: "tb", "data-spot": "set.open", text: "Open" })])]);
      var sw = function (spot, later) { return later ? el("small", { class: "hs-later", text: "Later" }) : el("i", { class: "hs-swt", "data-spot": spot || null }); };
      var rows = [["text", "type", 0], ["shape", "shapes", 1], ["table", "table", 0], ["chart", "chart-column", 0]].map(function (x) {
        return el("span", { class: "hs-admr", "data-row": x[0] }, [el("i", { class: "hs-admi" }, [ic(x[1], 14)]), own("span", "hs-admn", nm(x[0], x[0])), sw("", x[2]), sw(x[0] === "shape" ? "adm.sw" : ""), el("small", { class: "hs-later", text: x[0] === "chart" ? "Later" : "—" })]); });
      // its head: the name and the one full-screen button of a large window (step WIN1), which makes the window fill the scene
      var win = el("div", { class: "hs-admw" }, [el("span", { class: "hs-admt" }, [el("b", { text: "Admin Control" }), el("span", { class: "ib hs-admfl", "data-spot": "adm.full" }, [el("span", { class: "hs-flo" }, [ic("maximize", 14)]), el("span", { class: "hs-fli" }, [ic("minimize", 14)])])]),
        el("span", { class: "hs-admf" }, [el("span", { class: "hs-f hs-admq" }, [ic("search", 14), el("small", { text: "Find a capability" })]), el("span", { class: "seg hs-seg" }, [el("span", { class: "seg-b hs-sg", "data-v": "all", text: "All" }), el("span", { class: "seg-b hs-sg", "data-v": "diff", "data-spot": "adm.diff", text: "Not on all" }), el("span", { class: "seg-b hs-sg", "data-v": "new", text: "New" })])]),
        el("span", { class: "hs-admh" }, [el("small", { text: "Capability" }), el("small", { text: "Dashboard" }), el("small", { text: "Slides" }), el("small", { text: "Data Factory" })])].concat(rows, [el("span", { class: "tb hs-admc", "data-spot": "adm.close", text: "Close" })]));
      var ins = el("div", { class: "hs-ins" }, CHIPS.map(function (c) { return el("span", { class: "hs-chip", "data-chip": c[0] }, [el("i", {}, [ic(c[2], 16)]), el("span", { text: c[1] })]); }));
      var host = el("div", { class: "hs hs-admin" }, [appBar(), el("div", { class: "hs-home" }, [el("i"), el("i"), el("i")]), ins, panel, win]);
      return { el: host, draw: function (s) {
        host.setAttribute("data-set", s.set ? "1" : "0"); host.setAttribute("data-open", s.open ? "1" : "0"); host.setAttribute("data-off", s.off ? "1" : "0"); host.setAttribute("data-f", s.f || "all"); host.setAttribute("data-full", s.full ? "1" : "0");
        Array.prototype.forEach.call(win.querySelectorAll(".hs-sg"), function (n) { n.classList.toggle("on", n.getAttribute("data-v") === (s.f || "all")); });
        Array.prototype.forEach.call(win.querySelectorAll(".hs-admr"), function (n) { n.hidden = s.f === "diff" && n.getAttribute("data-row") !== "shape"; });
      } };
    },
    // a phone (observation 356, steps PHN1, PHN2 and PHN6): the bar's mark, the page's name and the three lines; the one sheet from
    // below, this page's tools then the app's, each a key with its name; a key's window rising from the foot; a dashboard's one Filters
    // button and its sheet. Drawn in the scene's middle as a phone stands, the rest of the scene the app's ground
    phone: function () {
      var key = function (spot, name, word) { return el("span", { class: "hs-pk", "data-spot": spot || null }, [el("i", {}, [ic(name, 16)]), el("small", { text: word })]); };
      var grp = function (word, keys) { return el("span", { class: "hs-pg" }, [el("small", { class: "hs-ph", text: word }), el("span", { class: "hs-pkeys" }, keys)]); };
      var row = function (word, ic0) { return el("span", { class: "hs-pfr" }, [ic(ic0, 14), el("small", { text: word }), el("span", { class: "hs-sp" }), el("small", { class: "hs-pall", text: "All" })]); };
      var head = function (word, spot) { return el("span", { class: "hs-phd" }, [el("b", { text: word }), spot ? el("span", { class: "ib", "data-spot": spot }, [ic("x", 14)]) : null].filter(Boolean)); };
      var bar = el("span", { class: "hs-pbar" }, [el("i", { class: "hs-pmk" }), own("b", "hs-pn", tx(0, { en: "Sales", fr: "Ventes", es: "Ventas" })), el("span", { class: "ib", "data-spot": "ph.menu" }, [ic("menu", 16)])]);
      var page = el("span", { class: "hs-ppage" }, [own("b", "hs-pt", tx(0, { en: "Sales", fr: "Ventes", es: "Ventas" })), el("span", { class: "tb hs-pfb", "data-spot": "ph.filt" }, [ic("funnel", 14), el("small", { text: "Filters" })]),
        el("i", { class: "hs-ptile" }), el("i", { class: "hs-ptile" }), el("i", { class: "hs-ptile" })]);
      var menu = el("span", { class: "hs-psh hs-pmenu" }, [el("i", { class: "hs-pgrab" }), head("Menu", "ph.shut"),
        grp("This page", [key("", "presentation", "Present"), key("ph.dl", "download", "Download"), key("", "bookmark", "Saved views"), key("", "upload", "Upload")]),
        grp("The app", [key("", "moon", "Theme"), key("", "settings", "Settings")])]);
      var win = el("span", { class: "hs-psh hs-pwin" }, [head("Download", "ph.wshut"), el("span", { class: "hs-pdl on" }, [el("small", { text: "This page as HTML" })]), el("span", { class: "hs-pdl" }, [el("small", { text: "This page as PDF" })]), el("span", { class: "tb pz-go hs-pgo", text: "Download" })]);
      var filt = el("span", { class: "hs-psh hs-pfilt" }, [el("i", { class: "hs-pgrab" }), head("Filters", ""), row("Month", "calendar"), row("Country", "globe"), el("span", { class: "tb pz-go hs-pgo", "data-spot": "ph.done", text: "Done" })]);
      // the tab bar at the foot, the app's five places (observation 365; the bar's own names, icons and order), Dashboards lit on a dashboard
      var tabs = el("span", { class: "hs-ptabs" }, [["home", "house", "Home", "ph.tab.home"], ["data", "database", "Data sources", "ph.tab.data"], ["dash", "layout-dashboard", "Dashboards", "ph.tab.dash"], ["deck", "presentation", "Slides", "ph.tab.deck"], ["set", "settings", "Settings", "ph.tab.set"]].map(function (t) { return el("span", { class: "hs-ptab", "data-tab": t[0], "data-spot": t[3] }, [ic(t[1], 18), el("small", { text: t[2] })]); }));
      var host = el("div", { class: "hs hs-phonesc" }, [el("div", { class: "hs-phone" }, [bar, page, tabs, el("i", { class: "hs-pveil" }), menu, win, filt])]);
      return { el: host, draw: function (s) { host.setAttribute("data-open", s.open ? "1" : "0"); host.setAttribute("data-win", s.win ? "1" : "0"); host.setAttribute("data-filt", s.filt ? "1" : "0"); host.setAttribute("data-tab", s.tab || "dash"); } };
    }
  };

  // ---- the player: Play, Pause, Replay; the step the film has reached is lit, and a click on a step takes the film there. With
  // reduced motion nothing glides: the film stands at each step's finished picture and Play walks from step to step
  function Player(e, onStep) {
    var film = H.film(e), make = SCENES[film.scene] || SCENES.editor, sc = make(), t = 0, playing = false, raf = 0, last = 0, timer = 0, xy = null, still = calm(), stops = H.stills(film);
    var ptr = el("span", { class: "hs-ptr", "aria-hidden": "true" }, [el("i", { class: "hs-rip" }), ic("mouse-pointer-2", 22)]);
    sc.el.appendChild(ptr);
    var stage = el("div", { class: "hm-stage", "aria-hidden": "true", id: "hm-stage" }, [sc.el]);
    var bar = el("span", { class: "hm-prog", id: "hm-prog", role: "progressbar", "aria-label": "Demonstration", "aria-valuemin": "0", "aria-valuemax": "100" }, [el("i")]);
    var bPlay = btn("ib go", "hm-play", "Play", "play", function () { if (playing) pause(); else play(); }), bAgain = btn("ib", "hm-again", "Replay", "rotate-ccw", function () { t = 0; play(); });
    var count = el("span", { class: "hm-count", id: "hm-count", translate: "no" });
    var box = el("div", { class: "hm-film cd" }, [stage, el("div", { class: "hm-ctl" }, [bPlay, bAgain, bar, count])]);
    function fit() { var w = stage.clientWidth; if (w) { var k = w / 960; sc.el.style.transform = "scale(" + k + ")"; stage.style.height = Math.round(540 * k) + "px"; } }
    function pos(spot) { var n = spot && sc.el.querySelector('[data-spot="' + spot + '"]'); if (!n || !n.getClientRects().length) return null; var r = n.getBoundingClientRect(), h = sc.el.getBoundingClientRect(), k = h.width / 960 || 1; return [(r.left + r.width / 2 - h.left) / k, (r.top + r.height / 2 - h.top) / k]; }
    function draw() {
      var a = H.at(film, t); sc.draw(a.state);
      var to = pos(a.ptr.to), from = a.ptr.p < 1 ? pos(a.ptr.from) : null; if (to) { var f = from || xy || to; xy = [f[0] + (to[0] - f[0]) * a.ptr.p, f[1] + (to[1] - f[1]) * a.ptr.p]; if (a.ptr.p >= 1) xy = to; }
      if (!xy) xy = [700, 400];
      ptr.style.transform = "translate(" + Math.round(xy[0]) + "px," + Math.round(xy[1]) + "px)"; ptr.classList.toggle("down", a.press >= 0 && !still); ptr.hidden = still && !a.ptr.to;
      q(bar, "i").style.width = (film.total ? t / film.total * 100 : 0) + "%"; bar.setAttribute("aria-valuenow", String(Math.round(film.total ? t / film.total * 100 : 0)));
      put(count, (a.step + 1) + " / " + film.steps.length); onStep(a.step);
    }
    function paint() { bPlay.textContent = ""; bPlay.appendChild(ic(playing ? "pause" : "play", 16)); var w = playing ? "Pause" : "Play"; bPlay.title = w; bPlay.setAttribute("aria-label", w); bPlay.setAttribute("data-on", playing ? "1" : "0"); }
    function stop() { playing = false; cancelAnimationFrame(raf); clearTimeout(timer); paint(); }
    function tick(now) { t += Math.min(80, now - last); last = now; if (t >= film.total) { t = film.total; draw(); stop(); return; } draw(); raf = requestAnimationFrame(tick); }
    function walk() { var i = H.at(film, t).step; if (t >= stops[i] && i + 1 < stops.length) i++; else if (t >= stops[i]) { stop(); return; } t = stops[i]; draw(); timer = setTimeout(walk, 2400); }
    function play() { stop(); if (t >= film.total) t = 0; playing = true; paint(); if (still) { if (t === 0) { t = stops[0] || 0; draw(); timer = setTimeout(walk, 2400); } else walk(); } else { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function pause() { stop(); }
    function jump(i) { xy = null; t = still ? stops[i] || 0 : H.seek(film, i); draw(); if (still && playing) { clearTimeout(timer); timer = setTimeout(walk, 2400); } }
    var ro = window.ResizeObserver ? new ResizeObserver(function () { fit(); draw(); }) : null; if (ro) ro.observe(stage);
    return { el: box, play: play, pause: pause, jump: jump, start: function () { fit(); if (still) t = stops[0] || 0; draw(); paint(); }, off: function () { stop(); if (ro) ro.disconnect(); }, state: function () { var a = H.at(film, t); return { t: Math.round(t), total: film.total, step: a.step, playing: playing, still: still, state: a.state }; } };
  }

  // ---- the manual's pages. The left side (plan steps HW1 to HW3; observations 220 to 223 and 231): a rail of chapters, "For you"
  // first, beside it the chosen chapter's parts and entries with whole titles; what it holds and what a search finds are the pure
  // rules' (PORTAL.help.rail, found, here, lately, works, view); this file draws them
  var LATE_KEY = "portal.help.lately", LATE = [], SPOT = { slides: "slide", dashboards: "dashboard" }, SPOTW = { slide: ["A slide", "presentation"], dashboard: ["A dashboard", "layout-dashboard"] }, ALSO = { slide: "also on slides", dashboard: "also on dashboards" };
  function lateRead() { try { LATE = H.lately(JSON.parse(localStorage.getItem(LATE_KEY) || "[]")); } catch (x) { LATE = H.lately(LATE); } return LATE; }
  function lateKeep(id) { LATE = H.lately(lateRead(), id); try { localStorage.setItem(LATE_KEY, JSON.stringify(LATE)); } catch (x) {} }
  function chip(icon, t, no, cls) { return el("span", { class: "hm-chip" + (cls ? " " + cls : "") }, [icon ? ic(icon, 14) : null, el("span", { text: t, translate: no ? "no" : null })]); }
  function has(c, e) { return !!c && c.groups.some(function (g) { return g.rows.some(function (r) { return r.e === e; }); }); }
  function entryCard(e, n, how, also) {
    var b = el("button", { type: "button", class: "cd hm-card", "data-entry": e.id }, [el("span", { class: "hm-gl" }, [ic(e.icon || "book-open", 20)]), el("span", { class: "hm-cn" }, [n ? own("i", "hm-no", String(n)) : null, own("b", "cd-n", tx(0, e.title))]), own("p", "cd-d", tx(0, e.sum)),
      el("span", { class: "hm-chips" }, [chip("", ON[e.on]), chip("list-ordered", e.steps.length + " steps"), also ? chip("", ALSO[also], false, "hm-also") : null]), el("span", { class: "cd-f hm-cf" }, [el("span", { text: "Open" }), ic("arrow-right", 14)])]);
    b.addEventListener("click", function () { go(e.id, how); }); return b;
  }
  function hero(t, l) { return el("div", { class: "hd hm-hero" }, [el("h1", { class: "pg-t", text: t }), el("p", { class: "hd-l", text: l || "" })]); }
  // what a search found: a card an entry, as the manual always showed them
  function foundPage(main, F) {
    main.appendChild(hero("What the manual found"));
    var list = el("div", { class: "hm-grid" }); F.ids.forEach(function (id) { var e = H.entry(null, id); if (e) list.appendChild(entryCard(e)); }); main.appendChild(list);
    if (!F.n) main.appendChild(el("div", { class: "cd hm-none", id: "hm-none" }, [ic("search", 20), el("b", { class: "cd-n", text: "Nothing found" }), el("p", { class: "cd-d", text: "Try another word, or a shorter one." })]));
  }
  // the home (observation 231, "Chapter cards"): a card a chapter with its icon, its name, its line and how many entries it holds
  function homePage(main, R) {
    main.appendChild(hero("What would you like to do?", "Every capability with where it is, how to click, an example and a demonstration you can play."));
    main.appendChild(el("div", { class: "hm-grid", id: "hm-chs" }, R.map(function (c) {
      var b = el("button", { type: "button", class: "cd hm-card hm-chc", "data-ch": c.id }, [el("span", { class: "hm-gl" }, [ic(c.icon, 20)]), el("span", { class: "hm-cn" }, [own("b", "cd-n", tx(0, c.title))]), c.about ? own("p", "cd-d", tx(0, c.about)) : null,
        el("span", { class: "hm-chips" }, [chip("", c.n === 1 ? "1 entry" : c.n + " entries")]), el("span", { class: "cd-f hm-cf" }, [el("span", { text: "Open" }), ic("arrow-right", 14)])]);
      b.addEventListener("click", function () { pick(c.id); }); return b;
    })));
  }
  // a chapter's own page: the manual is read by where the user is and what they want to do (observation 147): a chapter is a place of
  // the app with one line that says what can be done there; a part of it is one thing a user sets out to do, its entries numbered in
  // the order they are read; an entry of another chapter listed here says so ("also on slides")
  function chapterPage(main, c) {
    main.appendChild(el("div", { class: "hd hm-eh", id: "hm-chp", "data-ch": c.id }, [el("div", { class: "hm-kick" }, [el("span", { text: "Help" }), ic("chevron-right", 14), own("span", "", tx(0, c.title)), chip("", c.n === 1 ? "1 entry" : c.n + " entries")]), own("h1", "pg-t", tx(0, c.title)), c.about ? own("p", "hd-l hm-sum", tx(0, c.about)) : null]));
    c.groups.forEach(function (g) {
      if (g.title) main.appendChild(el("div", { class: "hm-part", "data-part": g.id }, [own("h2", "cd-n", tx(0, g.title)), g.about ? own("p", "hd-l", tx(0, g.about)) : null]));
      var grid = el("div", { class: "hm-grid" }); g.rows.forEach(function (r, i) { grid.appendChild(entryCard(r.e, g.title && g.rows.length > 1 ? i + 1 : 0, { keep: 1 }, r.guest ? H.mark(r.e, c.id) : "")); }); main.appendChild(grid);
    });
  }
  function entryPage(main, e0) {
    var book = H.book(), R = H.rail(book), w = H.works(e0), place = w.places.indexOf(S.place) >= 0 ? S.place : w.home, e = H.view(e0, place), steps = [];
    // its place in the list it was opened from (the rail's chapter when that chapter lists it), else in its home chapter
    var ch = R.filter(function (c) { return c.id === S.ch && has(c, e0); })[0] || R.filter(function (c) { return c.id === e0.ch; })[0];
    var grp = ch ? ch.groups.filter(function (g) { return g.rows.some(function (r) { return r.e === e0; }); })[0] : null, list = grp ? grp.rows.map(function (r) { return r.e; }) : [], at = list.indexOf(e0);
    // "Works on" (plan step HW3; observation 222): a capability that works on a slide and on a dashboard says so; where the clicks
    // differ a switch chooses the place, and the steps, where it is found, the demonstration and Try it follow the one chosen
    var worksOn = w.places.length > 1 ? el("p", { class: "hm-works", id: "hm-works", "data-place": e.place }, [el("span", { class: "hm-wl", text: "Works on" }),
      w.pick ? el("span", { class: "seg br-seg hm-seg", role: "group", "aria-label": "Works on" }, w.places.map(function (k) { var b = el("button", { type: "button", class: "seg-b br-sg hm-sg" + (k === e.place ? " on" : ""), "data-place": k, "aria-pressed": k === e.place ? "true" : "false" }, [ic(SPOTW[k][1], 14), el("span", { text: SPOTW[k][0] })]);
        b.addEventListener("click", function () { if (S.place !== k) { S.place = k; paint(true); var f = q(root, '.hm-sg[data-place="' + k + '"]'); if (f) try { f.focus({ preventScroll: true }); } catch (x) {} } }); return b; }))
        : el("span", { class: "hm-chips" }, w.places.map(function (k) { return chip(SPOTW[k][1], SPOTW[k][0]); })),
      w.pick ? el("small", { class: "hm-wn", text: "The steps and the demonstration follow the one you choose." }) : null]) : null;
    main.appendChild(el("div", { class: "hd hm-eh" }, [el("div", { class: "hm-kick" }, [own("span", "", ch ? tx(0, ch.title) : ""), grp && grp.title ? ic("chevron-right", 14) : null, grp && grp.title ? own("span", "", tx(0, grp.title)) : null, grp && grp.title && list.length > 1 ? own("span", "hm-chip", (at + 1) + " / " + list.length) : null]), own("h1", "pg-t", tx(0, e.title)), own("p", "hd-l hm-sum", tx(0, e.sum)),
      worksOn, el("p", { class: "hm-where" }, [ic("map-pin", 16), own("span", "", tx(0, e.where))])]));
    player = Player(e, function (i) { steps.forEach(function (n, j) { n.classList.toggle("on", j === i); n.setAttribute("aria-current", j === i ? "step" : "false"); }); });
    var ol = el("ol", { class: "hm-steps", id: "hm-steps" }, e.steps.map(function (s, i) {
      var b = el("button", { type: "button", class: "hm-step", "data-step": String(i), title: word("Show this step") }, [el("i", { translate: "no", text: String(i + 1) }), el("span", {}, [own("b", "", H.fill(tx(0, s.do), s.things, word)), own("small", "", tx(0, s.see))])]);
      b.addEventListener("click", function () { player.jump(i); }); steps.push(b); return el("li", {}, [b]);
    }));
    var tryB = e.try ? btn("tb pz-go", "hm-try", "Try it", "external-link", function () { tryIt(e); }) : null;
    main.appendChild(el("div", { class: "hm-cols" }, [player.el, el("div", { class: "hm-side2" }, [el("h2", { class: "sc-t", text: "Steps" }), ol, tryB ? el("div", { class: "hm-try" }, [tryB, el("span", { class: "hd-l", text: e.try.place === "slide" ? "Opens a practice slide and shows where to click." : e.try.place === "dashboard" ? "On a dashboard made from your file, shows where to click; otherwise opens Bring your figures to make one." : "Shows where to click." })]) : null])]));
    var foot = el("div", { class: "hm-foot" });
    if (e.example) foot.appendChild(el("div", { class: "cd hm-box" }, [el("h2", { class: "sc-t" }, [ic("lightbulb", 16), el("span", { text: "Example" })]), own("p", "hm-p", tx(0, e.example))]));
    if (e.plays) foot.appendChild(el("div", { class: "cd hm-box", id: "hm-plays" }, [el("h2", { class: "sc-t" }, [ic("monitor-play", 16), el("span", { text: "What plays where" })]),
      el("dl", { class: "hm-pl" }, H.places.filter(function (k) { return e.plays[k]; }).reduce(function (a, k) { var h = HOW[e.plays[k]]; return a.concat([el("dt", { text: PLACE[k] }), el("dd", { "data-how": e.plays[k] }, [ic(h[1], 14), el("span", { text: h[0] })])]); }, [])), e.keeps ? own("p", "hm-p hd-l", tx(0, e.keeps)) : null]));
    if (foot.firstChild) main.appendChild(foot);
    var prev = at > 0 ? list[at - 1] : null, next = at >= 0 && at + 1 < list.length ? list[at + 1] : null;
    function way(x, id, word2, icon) { var b = el("button", { type: "button", class: "cd hm-way", id: id, "data-entry": x.id }, [ic(icon, 16), el("span", {}, [el("small", { text: word2 }), own("b", "cd-n", tx(0, x.title))])]); b.addEventListener("click", function () { go(x.id, { keep: 1 }); }); return b; }
    if (prev || next) main.appendChild(el("div", { class: "hm-ways" }, [prev ? way(prev, "hm-prev", "Before this", "arrow-left") : el("span"), next ? way(next, "hm-next", "Next", "arrow-right") : null]));
    player.start(); if (!calm()) setTimeout(function () { if (player && root && S.id === e.id) player.play(); }, 500);
  }
  // the keys the app always had under "?" (never removed; the tour deleted by step CS1, observation 397): a page of the manual
  function keysPage(main) {
    var K = (P.shell && P.shell.keys) || { any: [], show: [], topics: [] };
    function keys(list) { return el("dl", { class: "hp-keys" }, list.reduce(function (a, k) { return a.concat([el("dt", {}, k[0].split(" then ").reduce(function (x, p, i) { return x.concat(i ? [el("span", { text: "then" })] : [], [el("kbd", { text: p })]); }, [])), el("dd", { text: k[1] })]); }, [])); }
    main.appendChild(el("div", { class: "hd hm-eh" }, [el("h1", { class: "pg-t", text: "Keyboard shortcuts" }), el("p", { class: "hd-l", text: "The keys that work anywhere, on a slide, in a sheet and while presenting." })]));
    main.appendChild(el("div", { class: "hp-cols" }, [el("div", {}, [el("h3", { text: "Keys, anywhere" }), keys(K.any)]), el("div", {}, [el("h3", { text: "Keys, while presenting" }), keys(K.show)]), el("div", {}, [el("h3", { text: "Keys, in a sheet of cells" }), keys(K.sheet || [])]), el("div", { id: "hp-slide" }, [el("h3", { text: "Keys, while a slide is edited" }), keys(K.slide ? K.slide() : [])])]));
    main.appendChild(el("div", { class: "hp-topics" }, K.topics.map(function (t) { return el("div", { class: "hp-topic" }, [el("b", { text: t[0] }), el("p", { text: t[1] })]); })));
  }
  // ---- the left side's list: a row an entry with its whole title (two lines when it is long), a part folded with its count, a label
  function rowE(e, how, also) {
    var b = el("button", { type: "button", class: "hm-row" + (S.id === e.id ? " on" : ""), "data-go": e.id, "aria-current": S.id === e.id ? "page" : null }, [ic(e.icon || "book-open", 16), el("span", { class: "hm-rt" }, [own("span", "", tx(0, e.title)), also ? chip("", ALSO[also], false, "hm-also") : null])]);
    b.addEventListener("click", function () { go(e.id, how); }); return b;
  }
  function label(icon, kids, cls, id) { return el("p", { class: "hm-lb" + (cls ? " " + cls : ""), id: id || null }, [icon ? ic(icon, 14) : null].concat(kids)); }
  function count(n) { return el("span", { class: "hm-n", translate: "no", text: String(n) }); }
  function unfolded(c, g) {
    var v = S.open[c.id + "/" + g.id], e = S.id ? H.entry(null, S.id) : null; if (v != null) return !!v;
    if (e && has(c, e)) return g.rows.some(function (r) { return r.e === e; });
    // with nothing of the chapter open yet its first part is unfolded, and stays so until it is folded by hand
    if (g === c.groups.filter(function (x) { return x.title; })[0] && !c.groups.some(function (x) { return S.open[c.id + "/" + x.id]; })) { S.open[c.id + "/" + g.id] = true; return true; }
    return false;
  }
  function chapterList(side, c) {
    side.appendChild(el("div", { class: "hm-lh", id: "hm-lh" }, [own("b", "sc-t", tx(0, c.title)), count(c.n)]));
    c.groups.forEach(function (g) {
      var rows = g.rows.map(function (r) { return rowE(r.e, { keep: 1 }, r.guest ? H.mark(r.e, c.id) : ""); });
      if (!g.title) { rows.forEach(function (r) { side.appendChild(r); }); return; }
      if (!c.fold) { side.appendChild(label("", [own("span", "", tx(0, g.title))], "sm")); rows.forEach(function (r) { side.appendChild(r); }); return; }
      var o = unfolded(c, g), b = el("button", { type: "button", class: "hm-row hm-pt", "data-part": g.id, "aria-expanded": o ? "true" : "false" }, [ic("chevron-right", 14), own("span", "hm-rt", tx(0, g.title)), count(g.rows.length)]);
      b.addEventListener("click", function () { S.open[c.id + "/" + g.id] = !o; paint(true); var f = q(root, '.hm-pt[data-part="' + g.id + '"]'); if (f) try { f.focus({ preventScroll: true }); } catch (x) {} });
      side.appendChild(b); if (o) side.appendChild(el("div", { class: "hm-in" }, rows));
    });
  }
  // "For you" (plan step HW2; observations 221 and 223): what can be done on the screen the Help was opened from, and the last three
  // entries opened in this browser
  function youList(side, book, R) {
    var hr = H.here(book, S.from), c = R.filter(function (x) { return x.id === hr.ch; })[0];
    side.appendChild(el("div", { class: "hm-lh", id: "hm-lh" }, [el("b", { class: "sc-t", text: "For you" })]));
    side.appendChild(label("map-pin", [el("span", { text: "On this screen" }), chip("", hr.name, false, "a")], "", "hm-here"));
    var box = el("div", { class: "hm-in flat", id: "hm-here-list" }, hr.entries.map(function (e) { return rowE(e, { keep: 1, place: hr.place }, c ? H.mark(e, c.id) : ""); }));
    if (c && hr.n > hr.entries.length) { var all = el("button", { type: "button", class: "hm-row hm-all", id: "hm-all", "data-ch": c.id }, [ic("arrow-right", 16), el("span", { class: "hm-rt", text: "All " + hr.n + " for " + tx(0, c.title) })]); all.addEventListener("click", function () { pick(c.id); }); box.appendChild(all); }
    side.appendChild(box);
    side.appendChild(label("clock-3", [el("span", { text: "Opened lately" })], "", "hm-late"));
    var late = LATE.map(function (id) { return H.entry(book, id); }).filter(Boolean);
    side.appendChild(late.length ? el("div", { class: "hm-in flat", id: "hm-late-list" }, late.map(function (e) { return rowE(e, { keep: 1 }); })) : el("p", { class: "hm-lb sm hm-mute", id: "hm-late-none", text: "The entries you open will stand here." }));
  }
  function foundList(side, F, typed) {
    side.appendChild(label("", F.n ? [el("span", { text: F.n + " found for" }), own("span", "", "“" + typed + "”")] : [el("span", { text: "Nothing found. Try another word, or a shorter one." })], "sm", "hm-found")); q(side, "#hm-found").setAttribute("data-n", String(F.n));
    F.groups.forEach(function (g) { side.appendChild(label(g.icon, [own("span", "", tx(0, g.title)), count(g.entries.length)], "", null)); g.entries.forEach(function (e) { side.appendChild(rowE(e)); }); });
  }
  function paint(keep) {
    if (!root) return; if (player) { player.off(); player = null; }
    var book = H.book(), R = H.rail(book), main = q(root, "#hm-main"), side = q(root, "#hm-list"), strip = q(root, "#hm-rail"), typed = S.q.trim(), F = typed ? H.found(book, typed, lang(), word) : null, st = side.scrollTop, mt = main.scrollTop;
    if (S.ch !== "you" && !R.some(function (c) { return c.id === S.ch; })) S.ch = "you";
    var cur = R.filter(function (c) { return c.id === S.ch; })[0] || null;
    strip.textContent = ""; side.textContent = ""; main.textContent = "";
    function tab(id, icon, name) { var b = el("button", { type: "button", class: "hm-rl", role: "tab", "data-ch": id, "aria-selected": !F && S.ch === id ? "true" : "false" }, [ic(icon, 20), name]); b.addEventListener("click", function () { pick(id); }); strip.appendChild(b); }
    tab("you", "map-pin", el("span", { text: "For you" })); R.forEach(function (c) { tab(c.id, c.icon, own("span", "", tx(0, c.short))); });
    if (F) foundList(side, F, typed); else if (cur) chapterList(side, cur); else youList(side, book, R);
    side.appendChild(el("hr")); var kb = el("button", { type: "button", class: "hm-row" + (S.id === "keys" ? " on" : ""), "data-go": "keys" }, [ic("keyboard", 16), el("span", { class: "hm-rt", text: "Keyboard shortcuts" })]); kb.addEventListener("click", function () { go("keys"); }); side.appendChild(kb);
    var e = S.id && S.id !== "keys" ? H.entry(book, S.id) : null;
    if (S.id === "keys") keysPage(main); else if (e) entryPage(main, e); else if (F) foundPage(main, F); else if (cur) chapterPage(main, cur); else homePage(main, R);
    root.setAttribute("data-page", S.id === "keys" ? "keys" : e ? "entry" : F ? "found" : cur ? "chapter" : "home"); root.setAttribute("data-ch", F ? "" : S.ch);
    // the list stays where it was while one reads on in the same list; the open entry and the chosen chapter are kept in view
    main.scrollTop = keep === true ? mt : 0; side.scrollTop = keep === true || keep === "list" ? st : 0;
    var on = q(side, ".hm-row.on"), sel = q(strip, '[aria-selected="true"]');
    if (on) { var a = on.getBoundingClientRect(), b = side.getBoundingClientRect(); if (a.top < b.top) side.scrollTop -= b.top - a.top + 8; else if (a.bottom > b.bottom) side.scrollTop += a.bottom - b.bottom + 8; }
    if (sel) { var a2 = sel.getBoundingClientRect(), b2 = strip.getBoundingClientRect(); if (a2.left < b2.left) strip.scrollLeft -= b2.left - a2.left + 8; else if (a2.right > b2.right) strip.scrollLeft += a2.right - b2.right + 8; if (a2.top < b2.top) strip.scrollTop -= b2.top - a2.top + 8; else if (a2.bottom > b2.bottom) strip.scrollTop += a2.bottom - b2.bottom + 8; }
  }
  function unsearch() { S.q = ""; var f = root && q(root, "#hm-q"); if (f) f.value = ""; }
  // a chapter chosen on the rail (or by its card, or by "All n for …"): that chapter alone, its page on the right
  function pick(ch) { unsearch(); S.ch = ch || "you"; S.id = ""; S.place = ""; paint(); var f = root && q(root, '.hm-rl[data-ch="' + S.ch + '"]'); if (f) try { f.focus({ preventScroll: true }); } catch (x) {} }
  // an entry opened: from a list that holds it (`how.keep`) the rail stays where it is and Before this and Next follow that list; from
  // a search, from outside or from a list that does not hold it, the rail goes to its home chapter. A capability listed in a second
  // chapter is read there for that chapter's place first (opened from Dashboards, the dashboard's steps)
  function go(id, how) {
    how = how || {}; var e = id && id !== "keys" ? H.entry(null, id) : null, same = !!e && S.id === id;
    if (e) {
      var R = H.rail(), cur = R.filter(function (c) { return c.id === S.ch; })[0];
      if (!(how.keep && (S.ch === "you" || has(cur, e)))) S.ch = e.ch;
      S.place = how.place || SPOT[S.ch] || "";
      var c2 = R.filter(function (c) { return c.id === S.ch; })[0], g = c2 ? c2.groups.filter(function (x) { return x.rows.some(function (r) { return r.e === e; }); })[0] : null; if (g) S.open[c2.id + "/" + g.id] = true;
      lateKeep(id);
    }
    var searched = !!S.q; S.id = id || ""; if (id) unsearch(); paint(same ? true : how.keep && !searched ? "list" : false);
  }
  function back() { if (S.q) { unsearch(); paint(); } else if (S.id) { S.id = ""; paint("list"); } else if (S.ch !== "you") { S.ch = "you"; paint(); } else shut(); }
  function open(id, from) {
    if (root) { if (id != null) go(id); return; }
    ringOff(); wasFocus = document.activeElement; lateRead();
    S = { ch: "you", id: "", q: "", place: "", open: {}, from: typeof from === "string" ? from : P.shell && P.shell.bar && P.shell.bar.kind ? P.shell.bar.kind() : "" };
    var find = el("input", { type: "search", id: "hm-q", class: "hm-q", placeholder: "Search the manual", "aria-label": "Search the manual", autocomplete: "off", spellcheck: "false" });
    find.addEventListener("input", function () { S.q = find.value; S.id = ""; paint(); });
    find.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { var f = H.search(H.book(), S.q, lang(), word); if (S.q.trim() && f.length) go(f[0].id); } });
    root = el("div", { class: "hm", id: "hm", role: "dialog", "aria-modal": "true", "aria-label": "Help", tabindex: "-1" }, [
      el("header", { class: "hm-top" }, [btn("ib", "hm-back", "Back", "arrow-left", back), el("b", { class: "cd-n hm-name", text: "Help" }),
        el("label", { class: "hm-find" }, [ic("search", 16), find]), btn("ib", "hm-x", "Close", "x", shut)]),
      el("div", { class: "hm-body" }, [el("nav", { class: "hm-side", "aria-label": "Chapters" }, [el("div", { class: "hm-rail", id: "hm-rail", role: "tablist", "aria-label": "Chapters" }), el("div", { class: "hm-list", id: "hm-list" })]), el("main", { class: "hm-main", id: "hm-main" })])]);
    root.addEventListener("keydown", function (ev) { ev.stopPropagation(); });      // a key typed in the manual stays in it (the app's own keys are not pressed beneath)
    document.body.appendChild(root); if (typeof id === "string" && (id === "keys" || H.entry(null, id))) go(id); else paint();
    requestAnimationFrame(function () { if (root) { root.classList.add("open"); try { root.focus({ preventScroll: true }); } catch (x) {} } });
  }
  function shut() {
    if (!root) return; if (player) { player.off(); player = null; } root.remove(); root = null;
    try { if (wasFocus && wasFocus.isConnected && wasFocus.focus) wasFocus.focus({ preventScroll: true }); } catch (x) {} wasFocus = null;
  }
  // Escape shuts the manual and nothing beneath it hears the key: the page or the editing screen is as it was. A key typed while it is
  // open stays in it
  window.addEventListener("keydown", function (ev) {
    if (ringBox && ev.key === "Escape" && !root) { ringOff(); return; }
    // F1 opens the manual from anywhere, the editing screen included (whose own keys keep "?" for typing); never while presenting
    if (!root && ev.key === "F1" && P.shell && P.shell.help && !P.presenting()) { ev.preventDefault(); ev.stopPropagation(); P.shell.help(); return; }
    if (!root) return;
    if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); shut(); return; }
    if (ev.key === "F1") { ev.preventDefault(); ev.stopPropagation(); return; }
    if (!root.contains(ev.target) && !ev.ctrlKey && !ev.metaKey && !ev.altKey && ev.key !== "Tab") ev.stopPropagation();      // a key pressed outside the manual reaches nothing beneath it
    if (ev.key === " " && player && (ev.target === root || ev.target === document.body)) { ev.preventDefault(); var st = player.state(); if (st.playing) player.pause(); else player.play(); }
  }, true);

  // ---- Try it: the real place, and a soft ring round the next thing to click there
  var SEED = { figure: [{ id: "ohelpf01", k: "text", x: 0.8, y: 1.6, w: 2.6, h: 1.3, paras: [{ t: "42%", r: "v" }, { t: "of the plan delivered", r: "by" }] }], shape: [{ id: "ohelps01", k: "shape", p: "ellipse", x: 4.4, y: 1.7, w: 1.2, h: 1.2, f: { fill: "brand", ln: "none" } }] };
  SEED.both = SEED.figure.concat(SEED.shape);
  // a living block to practise on (plan step LD1: its speed), with the sample's figures and its kind's own motion
  SEED.block = [{ id: "ohelpb01", k: "blk", bk: "race", x: 0.8, y: 1.2, w: 6, h: 3.6, mo: { by: { d: "time", how: "in", s: 8 }, ease: "steady", f: [{ p: "play" }] } }];
  function until(test, then, n) { n = n == null ? 40 : n; var v = test(); if (v) then(v); else if (n > 0) setTimeout(function () { until(test, then, n - 1); }, 150); }
  function tryIt(e) {
    var t = e.try; if (!t) return;
    if (t.place === "manual") { pick("you"); var f = q(root, "#hm-q"); if (f) f.focus(); ring(t.ring); return; }
    // a dashboard of one's own (step FD1): the one that shows, its next thing ringed; with none showing, New data source, where it starts (step DA3d3)
    if (t.place === "dashboard") {
      shut(); var PG = P.shell && P.shell.pages;
      if (/^#page-/.test(location.hash || "") && !document.getElementById("ed")) { ring(t.ring); return; }
      if (PG && PG.bringSource) { PG.bringSource(); until(function () { return document.getElementById("br-choose"); }, function () { ring(["br-choose"]); }); }
      return;
    }
    var SL = P.shell && P.shell.slides, objs = JSON.parse(JSON.stringify(SEED[t.seed] || []));
    if (!SL || !SL.practice || !P.editor) return;
    shut();
    var go2 = function () {
      var id = SL.practice(word("A practice slide"), { objs: objs }, word("Practice")); if (!id) return;
      location.hash = "#slide-" + id;
      until(function () { return (location.hash || "").slice(1) === "slide-" + id && SL.edit("slide-" + id, { select: t.sel >= 0 && objs[t.sel] ? [objs[t.sel].id] : null }) !== false && document.getElementById("ed"); }, function () {
        var cid = t.card ? "pn-sec-" + t.card : "";
        until(function () { return !cid || document.getElementById(cid); }, function (c) {
          if (cid) { var h = c.querySelector(".pn-fold"); try { c.scrollIntoView({ block: "center" }); } catch (x) {} if (h && h.getAttribute("aria-expanded") === "false") h.click(); }
          setTimeout(function () { ring(t.ring); }, 350);
        });
      });
    };
    // an editing screen that is open is left by its own Done first (what it holds is kept as always), then the practice slide opens
    var done = document.getElementById("ed") && document.getElementById("ed-done");
    if (done) { done.click(); until(function () { return !document.getElementById("ed"); }, go2); } else go2();
  }
  function ringOff() { if (ringBox) { ringBox.off(); ringBox = null; } }
  function ring(ids) {
    ringOff(); ids = (ids || []).slice(); if (!ids.length) return;
    var i = 0, raf = 0, lost = 0, box = el("div", { class: "hm-ring", id: "hm-ring", "aria-hidden": "true" }), x = el("button", { type: "button", class: "hm-ring-x", id: "hm-ring-x", title: "Close", "aria-label": "Close" }, [ic("x", 14)]);
    var tip = el("div", { class: "hm-tip", id: "hm-tip", role: "status" }, [ic("mouse-pointer-click", 16), el("span", { text: "Click here next" }), x]);
    function shown(n) { return n && !n.hidden && n.getClientRects().length ? n : null; }
    // a thing to ring may stand inside the page that shows (its own root): the Upload tile of a dashboard's title row (observation 340)
    function find(id) { var n = document.getElementById(id), S = PORTAL.shell && PORTAL.shell.shown, r = S && S.host && S.host.shadowRoot; return n || (r ? r.getElementById(id) : null); }
    function loop() {
      var n = shown(find(ids[i]));
      if (!n) { if (++lost > 600) { off(); return; } box.hidden = tip.hidden = true; }
      else { lost = 0; box.hidden = tip.hidden = false; var r = n.getBoundingClientRect(), w = tip.offsetWidth, under = r.bottom + 44 < window.innerHeight;
        box.style.cssText = "left:" + (r.left - 4) + "px;top:" + (r.top - 4) + "px;width:" + (r.width + 8) + "px;height:" + (r.height + 8) + "px";
        tip.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; tip.style.top = (under ? r.bottom + 10 : Math.max(8, r.top - tip.offsetHeight - 10)) + "px"; }
      raf = requestAnimationFrame(loop);
    }
    function click(ev) { var n = find(ids[i]), t = ev.composedPath ? ev.composedPath()[0] : ev.target; if (x.contains(ev.target)) return; if (n && n.contains(t)) { i++; if (i >= ids.length) off(); } }
    function off() { cancelAnimationFrame(raf); document.removeEventListener("click", click, true); box.remove(); tip.remove(); if (ringBox && ringBox.off === off) ringBox = null; }
    x.addEventListener("click", function (ev) { ev.stopPropagation(); off(); });
    document.addEventListener("click", click, true); document.body.appendChild(box); document.body.appendChild(tip); ringBox = { off: off }; loop();
  }
  P.helpview = { open: open, shut: shut, isOpen: function () { return !!root; }, ring: ring, ringOff: ringOff, player: function () { return player ? player.state() : null; } };
})();
