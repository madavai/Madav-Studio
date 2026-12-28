// The Properties panel of the editing screen (PORTAL.panel; docs/plan-editor.md, sections 5.4 and 5.6; observation 6, item cc:
// "you click on the object, and the panel shows on the right with details, easy to modify. The panel details vary based on the
// selected object"). One builder draws a panel's sections and rows from descriptions, with the app's own controls and nothing of
// its own: a row of buttons (the one rail `.seg`), the switch (every tick box is one), the colour's circle that opens the Colours window
// (PORTAL.colour.open, item z), the font list of Settings (PORTAL.shell.fontMenu), the slider (`.co-sl`), the steppers
// (`.pl-steps`) and the give-back arrow of a value changed (`.pl-mk`). A new kind of object's panel is a list of sections; the same
// builder can serve a dashboard tile's pane later.
//
//   PORTAL.panel.build(host, sections, ctx, opts?) -> { el, paint(), measure(), open(id, on) }
//     opts: { who }: a function that names the thing the panel stands for now, where that can change under a field in hand (`handOf`)
//     opts: { kind }: the kind of panel ("shape", "look", "slide"...): which cards a reader folded or opened is kept per kind on this
//     device (`portal.panel`), so the next panel of that kind opens the same way (round step R3, the owner's observation 56)
//
//   Since round step R3 every section is a CARD (the owner chose the mock's "Cards with visual pickers": "too long, too much
//   scrolling", "looks like a plain form", "the icons are too small or unclear"): a soft card whose head says its name and, at its
//   right, its value in a few words ("Brand · 100%", "Solid · 1 pt"): a section's own `summary(ctx)`, else the first two of its
//   rows that can say a value (a choice's words, a colour's name, a figure with its unit; `say: false` leaves a row out, the
//   section's `summary: false` says nothing). Every card folds to that one line and opens on a click of its head; `fold` says it
//   starts folded (the data's rule), `open` that it starts open all the same, and the reader's own choice is kept per kind.
//     sections: [{ id, title (words, or a function of ctx painted as it changes), fold?, open?, note?, chip?: { words, act(ctx), when?(ctx) }, add?: { words, act(ctx, button), off?(ctx) }, summary?(ctx), badge?(ctx),
//                  form?, icon?, rows: [row, ...], when?(ctx) }]   (add: a round + in the head, as Effects has it)
//     A section with `form: "top"` (step PV1, a table's panel; the owner, 23 December 2026: "the header on the top and all options left to right on the
//       bottom"): each row is a group, its name over its control, never beside it. "tiles" and "samples" stand on one grid, every tile of the panel one
//       size, as many to a row as `measure` finds room for (four at the usual width); `half` lets two short groups stand side by side; a "colour" is
//       the theme's colours in a row, the last circle the Colours window. `icon` stands before the card's name; every
//       icon wears the app's one accent. A section that does not ask is drawn as ever
//     row: { ctl, key, label, id?, when?(ctx), mark?, hint?, dkey?: the row's own name where two rows set one key (Corners' tiles over
//            its figure), say?: false (no word of it in its card's head), or a function of ctx (its word there; nothing: as ever) } and, by its control:
//       "text"   a name or a sentence that grows to all its words (max, place; ro: shown, not changed here)     "num"    a figure with its unit inside (unit, min, max, step, dec; place:
//                                                                                          the words it shows with no figure, such as "Auto"; start: the
//                                                                                          figure its arrows begin from then (fewer(): what its minus gives then instead); none: emptied,
//                                                                                          it is set to no figure, null; big: a figure of the data, typed as
//                                                                                          people write it, 200m or 1.5k, and said with its thousands apart;
//                                                                                          its arrows go by its own size; "typed": they go by `step`)
//       "pair"   two figures on one line, each with its letter inside (keys, letters, names: what each is called for a screen reader, unit,
//                min, max, step, dec, lock?: key; `ids`: what each field's id ends with where its letter is a sign, which gets a sign's room)
//                A "num" or a "pair" may show its figure in another unit than the one it is kept in (`as: { show(kept, typed) -> figure,
//                keep(figure) -> kept }`: a length kept in inches said in centimetres; `typed`, the figure last typed or stepped in the
//                field, which show may say again while it is what is kept): its unit, min, max, step and dec are then the shown unit's,
//                and ctx.get and ctx.set still speak what is kept
//       "seg"    a short choice as a row of buttons (opts: [[value, words, icon, hint, alone]], only: icons alone; an icon is a drawing's
//                paths or a function that makes it, a word of its own drawn in a face, `alone`: this button its icon alone)
//                `tiles: true` (a VISUAL PICKER, round step R3; since step PN1 "Icons, name on hover"): the choice drawn as what it
//                does, each option a compact button of its drawing alone (the control's height), its word said on hover and to a screen
//                reader; the buttons stand at the right of the row's name and wrap there; `on(ctx, value)` and `act(ctx, value, button)`
//                make the tiles act (an effect added or taken off) instead of setting `key`, and `off(ctx, value)` greys one; `named`: its
//                word and its hint both said on hover ("Curved · Round ends"), the word its accessible name (WF5, decision 4866)
//       "words"  buttons with words and no icon, each acting once (opts: [[key, words, hint]], act(ctx, key, button),
//                off(ctx, key): one that cannot act is greyed; cols: two or three to a row while the field column is narrow, all in one
//                row once it has room): Arrange's Order, Align, Distribute, Group
//       "flags"  several things each on or off, a row of icon buttons (opts: [[key, words, icon]]: each its own key, true or false)
//       "switch" a whole row: the words, the switch at the right (words)            "place"  a quiet word of where it stands and a switch (show(ctx))
//       "colour" one round swatch (step PN1, observation 217; two buttons from step N4 until then): it shows the colour in force and
//                opens the Colours window, whose foot has the default ("Theme colour") to go back (show(ctx) -> { hex, words, low,
//                hint, alpha }, theme; def(ctx) -> { hex, words }: the row's own default, else the panel's `opts.colour(row)`, else
//                the app colour); alpha(ctx): a transparency in per cent the window sets with the colour, handed to set as `o.alpha`;
//                a colour shown with `alpha` is drawn over a checkerboard; `low`: a warning mark beside the swatch)
//       "font"   a family from the app's font list (list(ctx) -> { theme, dev }, stack(k))
//       "slider" its slider and the figure beside it (min, max, step, unit, dec)                "file"   a file's tile, or a card to drop one (show, take, remove, accept, empty;
//                                                                                            show() -> { name, src | icon, meta, fixed }: a file that cannot be removed here;
//                                                                                            always in the field column, its name on the left: step PN1)
//       "button" an action in the field column (words, icon, act(ctx, button), confirm; words and icon may be functions of ctx, painted again;
//                `wide` and `all`: a quiet action at the right of the card, under the setting it acts for: "Apply to all slides")
//       "turn"   a turn in degrees, a quarter turn and the flips
//       "acts"   a row of icon buttons that each act once (opts: [[key, words, icon]], act(ctx, key, button), off(ctx, key): one that cannot act)
//       "stops"  a gradient's stops (round step R11): the gradient as a bar, each stop a handle under it (a click on the bar adds one, a
//                handle is chosen, dragged, moved by the arrows, taken off by Delete), the chosen stop's colour, place and transparency
//                beside it. ctx.get(key) -> [{ p, c: "#RRGGBB", a }], ctx.set(key, stops); key + "@sel", "@p", "@a", "@c" the chosen stop's
//       A "seg" with `tiles` may be `small`: a gallery of many, its drawings wider
//       `wide` (a "custom" or an "all" button alone): no name and the card's width, for what is text by nature (a sentence, a note, a
//       formula) or a list a place draws; every other row is its name on the left and its controls on the right (step PN1)
//       "tiles"  a grid of icon tiles (step EN8): opts [[key, word, icon]] (an icon's name as PORTAL.icons takes it, paths, or a function),
//                `cols` 2 to 4 (4; a phone 3); the icon over one short word. `kind`: "acts" (a press only acts), "one" (it sets `key` to the
//                tile's), "many" (it turns the tile's own key on or off); `act(ctx, k)` hears every press, `on(ctx, k)` says which wear the
//                chosen look (else what ctx.get says; null: that tile only acts, and is no toggle), `off(ctx, k)` gives a reason: greyed, said on hover and on a tap; arrows walk it;
//                `hover(ctx, k, button)` hears the pointer over a tile, or the focus on it (a tile that shows what it does by playing it: step PS1)
//       "samples" a grid of sample tiles, one chosen (step EN8): opts [[key, word]], `cols` 2; `sample(ctx, k)` -> what stands on its first
//                line (a string, or two: its sign at the left, its figure at the right), asked again by every paint()
//                A "tiles" or a "samples" with no label is as wide as the card (`name`: what a screen reader calls it)
//                Of both (step CC1): `still(ctx, k)` makes a tile that only says something: no button, never lit, passed over by the arrows; and a
//                tile's word and its fourth value, its hover, may be functions of ctx, written again in place by every paint()
//                `mine(k)`: this tile's word is a person's own (a column's name), never put into another language
//                A "tiles" that says `drag` (its tiles can be dragged into a row of boxes) or `finds` (the one field that finds, over them; a
//                row's `find` is another thing: the words Find a setting finds it by, step PV2) is
//                handed to PORTAL.fieldBoxes.grid with the grid as it stands (step PT1); one that says neither is drawn as ever
//       "boxes"  boxes that fields stand in (step PT1, the pivot built by dragging; templates/fieldboxes.js: boxes, items, hand, press, can, put,
//                out): as wide as the card where it has no label; by a mouse, a finger and the keys alike
//       "custom" a field of its own (make(ctx, paint): paint(fn) is told to paint it again with the others)
//     Any row may also say (step EN8): `line` (words or a function of ctx: a quiet line under its name), `under` (the same under its
//     control), `off(ctx, value)` on a "seg" too (a reason: that choice greyed) with `said(why)` (where the reason is said), `own` (its name is the user's own word), `mine` (so are the words of a "seg"), `wrote(ctx)` (so are, now, the line under it and what a colour is said to be: a part of a chart), `get()` and `set(value, o)` (its own values, before ctx is asked) and, for a
//     "text", `lines` (a field of several lines) and `enter()` (what Enter does)
//   PORTAL.panel.rows(rows, opts?) -> { el, paint(), measure() }      the same rows with no card round them, for a window (step EN8,
//     observation 459: "Make rows one"): the place puts `el` where it likes; the rows hold their own `get` and `set`; opts.changed(row, live) hears every value set
//
//     ctx: { get(key), set(key, value, o), changed?(key), back?(key), say?(text) }; o.live while a figure is typed or a colour is chosen
//
// The words follow one rule (5.6): names and section heads in the title font 14/500, values 14/400, labels 12.5/500, notes and
// units 12.5/400, a row of buttons the app's 12; one label column for the whole panel (`--lab`: its widest label in the language
// in use, between 120 and 156 pixels), so every field starts at the same place; never a label above its field, never a row
// without one. Since step PN1 (the owner's observation 217) that holds for every control: nothing but text stands as wide as the
// card; controls that do not fit the field column wrap in it, at the panel's edge, and come back into one row as the panel widens. The look is the block "the editing screen" of shell.css. Not in a downloaded file (an app part).
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, NS = "http://www.w3.org/2000/svg", LAB = [88, 176], FKEY = "portal.panel", FOLDS = null, FIT = null;
  // THE PANES THAT WEAR THE FORM `top` IN FULL (step PN1b; the owner, 24 December 2026: "the right panel that we developed for data source has a similar
  // theme. That is something that we will extend to the rest of the right panels."): the one list of them, by the card table's kind of what the pane is
  // for (`opts.of`). A pane of the list has every card laid in the form, a shared card too (Size and position, Effects), so no panel stands half new;
  // every other pane is laid as ever. A later step adds its kinds here, and nowhere else (step PN2a: a shape, a line or connector, several things; step PN2b: a picture
  // and a layout's place for one, an icon, a logo box, a live object, a title and a subtitle, a page number, a footer, a box, the main area, and a file's own things; step PN2c: a
  // living block, a strip of steps, a controller, on a slide and as a dashboard's tile; step PN2d: with nothing chosen, a slide, a theme's page or a presentation's own cover and
  // closing, the band, and a design theme's sections, the last three by the card table's rows `tpage`, `hero` and `tfile`, a section with no row of its own as `tsect`)
  var TOP = ["text", "shape", "line", "many", "pic", "picplace", "icon", "logo", "html", "head", "num", "foot", "box", "main", "live", "page", "art",
    "fshape", "fpic", "fline", "filepic", "fileline", "fileshape", "fileart", "filewords", "block", "strip", "ctl", "slide", "tpage", "hero", "tfile", "tsect"];
  function wears(of) { return TOP.indexOf(String(of || "")) >= 0; }
  // the cards a reader folded or opened, per kind of panel, on this device (`portal.panel`: { kind: { section: 1 | 0 } })
  function folds() {
    if (FOLDS) return FOLDS; var o = null; try { o = JSON.parse(localStorage.getItem(FKEY) || "null"); } catch (e) {}
    FOLDS = {}; if (o && typeof o === "object" && !Array.isArray(o)) Object.keys(o).slice(0, 60).forEach(function (k) { var v = o[k]; if (!/^[a-z0-9:_-]{1,40}$/i.test(k) || !v || typeof v !== "object") return; FOLDS[k] = {}; Object.keys(v).slice(0, 40).forEach(function (s) { if (/^[a-z0-9_-]{1,40}$/i.test(s)) FOLDS[k][s] = v[s] ? 1 : 0; }); });
    return FOLDS;
  }
  function foldKeep(kind, id, open) { var f = folds(), k = kind || "any"; f[k] = f[k] || {}; f[k][id] = open ? 1 : 0; try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch (e) {} }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null || attrs[k] === false) continue; if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    (paths || []).forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  var IC = {
    chev: ["M9 6l6 6-6 6"], up: ["M7 14l5-5 5 5"], dn: ["M7 10l5 5 5-5"], back: ["M4 12a8 8 0 1 0 2.4-5.7", "M4 4v4h4"], plus: ["M12 5v14", "M5 12h14"],
    minus: ["M6 12h12"], info: ["M12 11v5", "M12 7.5h.01", "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18"],
    upload: ["M12 16V4", "M7 9l5-5 5 5", "M5 20h14"], remove: ["M4 7h16", "M10 11v6", "M14 11v6", "M6 7l1 13h10l1-13", "M9 7V4h6v3"], drop: ["M4 5h16v14H4z", "M4 15l4.5-4.5 4 4 2.5-2.5L20 17", "M15 9.5h.01", "M18 2v6", "M15 5h6"],
    lock: ["M6 11h12v9H6z", "M9 11V8a3 3 0 0 1 6 0v3"], open: ["M6 11h12v9H6z", "M9 11V8a3 3 0 0 1 5.8-1"], low: ["M12 4l9 16H3z", "M12 10v4", "M12 17h.01"], link: ["M9.5 14.5l5-5", "M11 7l1.5-1.5a4 4 0 0 1 6 6L17 13", "M13 17l-1.5 1.5a4 4 0 0 1-6-6L7 11"]
  };
  function num(v) { if (typeof v === "number") return isFinite(v) ? v : NaN; var t = String(v == null ? "" : v).trim().replace(",", "."); return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : NaN; }
  function fix(v, dec) { var k = Math.pow(10, dec || 0); return Math.round(v * k) / k; }
  function says(v, dec) { return isFinite(v) ? String(fix(v, dec)) : ""; }
  // a figure of the data typed as people write it (`big`: a target, a goal; F137), read by the one reader every such field has, by the language alone (`figTyped` of templates/cells.js; step
  // R-Typed, decision 10226): 200m, 1.5k, 2 bn, 200,000, 1.234,5; 1.000 is one in English, one thousand in French and Spanish. The field then says what was understood, its thousands apart
  function typed(v) { var R = P.cells && P.cells.rules; return typeof v === "number" || !R ? num(v) : R.figTyped(v); }
  function large(v, dec) { var R = P.cells && P.cells.rules; return R ? R.figField(v, dec) : says(v, dec); }
  // a figure held: one step at once, then repeated while the button is held (the steppers of item b)
  // (F348) a held arrow stops the moment the pointer lifts, wherever it lifts: its first step may lay the panel anew (a target where none was), the arrow pressed is then no
  // longer on the page and hears no pointer again, so the lift is heard by the window; and an arrow that is gone or greyed steps no more, so nothing is written by one left behind
  function holdStep(b, go) {
    var t = null, r = null, W = ["pointerup", "pointercancel", "blur"];
    function stop() { clearTimeout(t); clearInterval(r); t = r = null; W.forEach(function (k) { window.removeEventListener(k, stop, true); }); }
    b.addEventListener("pointerdown", function (e) { if (e.button > 0) return; e.preventDefault(); stop(); go(e.shiftKey); W.forEach(function (k) { window.addEventListener(k, stop, true); }); t = setTimeout(function () { r = setInterval(function () { if (!b.isConnected || b.disabled) stop(); else go(e.shiftKey); }, 80); }, 400); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (k) { b.addEventListener(k, stop); });
    b.addEventListener("click", function (e) { if (e.detail === 0) go(e.shiftKey); });      // the keyboard's Enter or Space
  }

  // words written only where they differ (plan step PF2b): the same words written again replace the text node, and the browser works
  // out the styles and the layout of the pane again at every change of the slide
  function tx(n, t) { if (n.textContent !== t) n.textContent = t; }
  function tr(w) { var L = P.shell && P.shell.lang; return w ? (L ? L.t(w) : w) : ""; }
  var WIDE = {};                                                     // the widths of the rows' names as read, by the type they were read in (`measure`); let go when a font arrives
  try { if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function () { WIDE = {}; }); } catch (e) {}
  // WHAT IS TYPED IN A FIELD IS KEPT FOR THE THING THE FIELD WAS OPENED FOR, ONCE, NEVER FOR ANOTHER (the owner, 26 December 2026: "Mend typed figures now"; observation 546).
  // The browser says "change" as a field loses the keys: a press on another thing has by then chosen it, and the panel answers for that one; and it says it again after Enter.
  // So one field is in hand (`HAND`), from its first letter typed. Whoever is about to choose something else as the pointer goes down keeps it first, once it knows what was pressed
  // (`PORTAL.panel.leave()`: the editing screen's canvas, a gradient's stop). It is never kept before the press is read: what is kept may draw the pressed thing anew, and the press was lost, the
  // next words typed over another cell. Where a press is read by `mousedown` or by a click (a data source's sheet, a tile, the strip) the browser's own "change" comes in time. What the browser
  // says of a field already kept, or one nothing was typed in, is let go, and so is what it says once the panel stands for another thing (`opts.who()`, where a place says it)
  var HAND = null, LEFT = null;      // LEFT: the field kept before it is left: once it is, the panel is painted again, so that it shows what the panel stands for by then
  function isWords(n) { return !!n && (n.tagName === "TEXTAREA" || (n.tagName === "INPUT" && !/^(checkbox|radio|range|file|color|button)$/.test(n.type))); }
  function handOf(root, who, H) {
    var now = function () { try { return who ? String(who()) : ""; } catch (e) { return ""; } };
    root.addEventListener("input", function (e) { if (isWords(e.target) && !(HAND && HAND.n === e.target)) HAND = { n: e.target, who: now(), now: now }; }, true);
    root.addEventListener("change", function (e) {
      if (!isWords(e.target)) return; var h = HAND && HAND.n === e.target ? HAND : null; if (h) HAND = null;
      if (h || !e.isTrusted) LEFT = e.target;
      if (e.isTrusted && (!h || h.who !== now())) e.stopImmediatePropagation();
    }, true);
    root.addEventListener("focusout", function (e) { if (LEFT !== e.target) return; LEFT = null; if (H.api && root.isConnected) H.api.paint(); });
  }
  function leave() { var h = HAND; if (!h) return; HAND = null; if (h.n.isConnected && h.who === h.now()) h.n.dispatchEvent(new Event("change", { bubbles: true })); }
  // the values a row holds itself (`get`, `set`), before the panel's: one ctx for every control. After a value set for good the rows are painted again
  function held(sections, ctx, opts, H) {
    var own = {}, any = false;
    (sections || []).forEach(function (s) { (s.rows || []).forEach(function (r) { if (!r.get && !r.set) return; any = true; if (!r.key) r.key = r.id || r.label; own[r.key] = r; }); });
    if (!any) return ctx;
    var c = Object.create(ctx);
    c.get = function (k) { var r = own[k]; return r && r.get ? r.get() : ctx.get ? ctx.get(k) : undefined; };
    c.set = function (k, v, o) { var r = own[k], live = !!(o && o.live); if (!r || !r.set) { if (ctx.set) ctx.set(k, v, o); return; } r.set(v, o || {}); if (!live && H.api) H.api.paint(); if (opts.changed) opts.changed(r, live); };
    return c;
  }
  function build(host, sections, ctx, opts) {
    opts = opts || {}; var H = {}; ctx = held(sections, ctx || {}, opts, H); var kind = String(opts.kind || "any").replace(/[^a-z0-9:_-]/gi, "").slice(0, 40) || "any";
    var paneTop = !opts.bare && (opts.form === "top" || wears(opts.of));      // the whole pane wears the form `top` (step PN1b)
    // a panel where a value can be marked as changed keeps the arrow's room at the end of every row, shown or not, so every field
    // ends at one place and none narrows when its arrow shows (`pn-mk`)
    var marks = (sections || []).some(function (s) { return (s.rows || []).some(function (r) { return !!r.mark; }); });
    var root = el("div", { class: "pn" + (marks ? " pn-mk" : "") + (opts.bare ? " pn-bare" : "") + (paneTop ? " pn-full" : "") }), form = false, painters = [], growers = [], late = [], pend = [], built = false;      // pend: the folded cards not built yet (`lazy`)      // late: the rows of a picker, a colour or a gradient, whose name counts for the label column only while they show
    handOf(root, opts.who, H);
    function changed(k) { return !!(ctx.changed && ctx.changed(k)); }
    function mark(keys) {                                             // a value changed by hand: its arrow gives the value it would have back
      var b = el("button", { type: "button", class: "pl-mk", title: "Changed: back to the value it follows", "aria-label": "Changed: back to the value it follows" }, [icon(IC.back)]);
      b.addEventListener("click", function () { keys.forEach(function (k) { if (ctx.back) ctx.back(k); }); });
      painters.push(function () { b.hidden = !keys.some(changed); });
      return el("span", { class: "pn-end" }, [b]);
    }
    // a row's name (step N3, observation 81): its words, the unit of its figures once, in brackets ("Width (pt)"), and at its end
    // what belongs to the row but is no control (the arrow that gives a changed value back, a pair's lock), so every control ends at
    // the panel's edge. The words alone are the language watcher's; the unit is not translated
    function nameOf(r, label, extra, cls) {
      var u = r.uin ? "" : r.ctl === "turn" ? "\u00b0" : (r.ctl === "num" || r.ctl === "pair" || r.ctl === "slider") && r.unit ? r.unit : "";
      var ws = [el("span", { class: "pn-lt", text: label, translate: r.own ? "no" : null }), u ? el("span", { class: "pn-lu", translate: "no", text: " (" + u + ")" }) : null];
      return el("span", { class: "pn-l" + (cls || ""), id: r.ctl === "text" ? idOf(r, "label") : null }, (form && paneTop ? [el("span", { class: "pn-lw" }, ws)] : ws).concat(extra || []));      // `pn-lw`: in a pane of the new form a heading and its unit are one run of words, so a long one goes on under itself
    }
    // the quiet line under a row's name, or under its control: words, or a function of ctx painted again with the rest (step EN8)
    function quiet(r, k, cls) {
      if (r[k] == null) return null; var n = el("small", { class: cls }), f = r[k];
      if (typeof f === "function") painters.push(function () { var t = f(ctx) || "", mine = k === "line" && r.wrote && r.wrote(ctx); if (mine) n.setAttribute("translate", "no"); else n.removeAttribute("translate"); tx(n, t); n.hidden = !t; }); else n.textContent = f;
      return n;
    }
    function idOf(r, x) { return (r.id || ("pn-" + String(r.key || r.label || "x").replace(/[^A-Za-z0-9]+/g, "-"))) + (x ? "-" + x : ""); }
    // ---- a figure: its unit inside, the steppers inside the right edge; typed (a comma is a point), stepped by the arrows (Shift
    // by ten) or held; what is not a figure is marked and never applied; Escape gives the value back
    function numField(r, key, pre, label, sub) {
      var inp = el("input", { type: "text", inputmode: "decimal", class: "pn-in", id: idOf(r, sub != null ? sub : pre ? pre.toLowerCase() : ""), "aria-label": label, autocomplete: "off", spellcheck: "false", placeholder: r.place || null });
      var lo = r.min != null ? r.min : -Infinity, hi = r.max != null ? r.max : Infinity, st = r.step || 1, dec = r.dec != null ? r.dec : 2, rd = r.big ? typed : num, sy = r.big ? large : says;
      var A = r.as && typeof r.as.show === "function" && typeof r.as.keep === "function" ? r.as : null, said = NaN;      // a figure said in another unit than it is kept in, and the one last typed here
      // a field in hand holds what is typed, from the first key to the last (F333): while it has the keys and was typed in, nothing is written into it, though what it is
      // kept in refuses the figure typed so far or answers with another one (a "0" on the way to "0.75"); left, it says what is kept
      // what the field wrote itself, left as it stands, is no figure typed: Enter on it changes nothing, so a figure kept with more decimals than the field says keeps them (step R-Typed)
      var hand = false, wrote = null, tell = null;
      function write(v) { inp.value = wrote = sy(v, dec); if (tell) tell(""); }
      function read(t) { if (!tell && P.ticks && P.ticks.tells) tell = P.ticks.tells(inp, box); if (tell) tell(t); }
      function now() { var v = num(ctx.get(key)); return A && isFinite(v) ? num(A.show(v, said)) : v; }
      function keep(v, o) { if (A) said = v; ctx.set(key, A ? A.keep(v) : v, o); }
      function put(v, live) { v = fix(Math.max(lo, Math.min(hi, v)), dec); keep(v, { live: !!live }); return v; }
      // by how much More and Less step a figure that may be large (F155): a tenth of its size's own, so 830,000 goes by 10,000, 85 by 1 and 0.75 by 0.1
      function stepOf(v) { v = Math.abs(v); return r.big !== true ? st : v >= 10 ? Math.pow(10, Math.floor(Math.log(v) / Math.LN10 + 1e-9) - 1) : v >= 1 || !v ? st : 0.1; }
      function step(dir, big) { hand = false; var v = now(); if (!isFinite(v)) { v = put(dir < 0 && r.fewer ? r.fewer() : r.start != null ? r.start : isFinite(lo) ? lo : 0); write(v); inp.classList.remove("bad"); return; } v = put(v + dir * stepOf(v) * (big ? 10 : 1)); write(v); inp.classList.remove("bad"); }      // a field with no figure yet ("Auto") starts from its own
      inp.addEventListener("input", function () { hand = true; var v = rd(inp.value); var ok = isFinite(v) && v >= lo && v <= hi; inp.classList.toggle("bad", !ok && inp.value.trim() !== ""); if (r.big) read(ok ? sy(v, dec) : ""); if (ok && !r.late) keep(fix(v, dec), { live: true }); });      // `late`: a figure held against another one counts once the field is left, never digit by digit (F154)
      inp.addEventListener("change", function () { var typed0 = hand; hand = false; if (!typed0 && inp.value === wrote && isFinite(now())) return; var v = rd(inp.value); if (!isFinite(v)) { if (r.none && inp.value.trim() === "") { inp.classList.remove("bad"); ctx.set(key, null); write(now()); return; } if (r.big && P.said && inp.value.trim() !== "") P.said.say(tr("This is not a figure:") + " " + inp.value.trim().slice(0, 40), { undo: false }); write(now()); inp.classList.remove("bad"); return; } v = put(v); var k = now(); write(r.late || isFinite(k) ? k : v); inp.classList.remove("bad"); });      // what is kept, where that is another figure than the one typed (a figure refused, rounded or held to its limits)
      inp.addEventListener("blur", function () { hand = false; if (tell) tell(""); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); e.stopPropagation(); step(e.key === "ArrowUp" ? 1 : -1, e.shiftKey); }
        else if (e.key === "Enter") { e.preventDefault(); inp.dispatchEvent(new Event("change")); inp.select(); }
        else if (e.key === "Escape" && inp.classList.contains("bad")) { e.preventDefault(); e.stopPropagation(); write(now()); inp.classList.remove("bad"); inp.select(); }
      });
      // one figure, everywhere (step N3; the owner: "Give a button to increase and decrease... Keep it consistent"): less at its left,
      // more at its right, the figure between them; its unit stands once in the row's name (a field with no row of its own, a
      // gradient stop's, keeps it beside the figure: `uin`)
      var up = el("button", { type: "button", class: "pl-stb pl-more", tabindex: "-1", "aria-label": "More", title: "More (Shift: by ten)" }, [icon(IC.plus)]), dn = el("button", { type: "button", class: "pl-stb pl-less", tabindex: "-1", "aria-label": "Less", title: "Less (Shift: by ten)" }, [icon(IC.minus)]);
      holdStep(up, function (big) { step(1, big); }); holdStep(dn, function (big) { step(-1, big); });
      var box = el("span", { class: "pn-num" + (pre ? " pn-pre" : "") + (pre && !/^[A-Za-z0-9]$/.test(pre) ? " pn-sign" : "") }, [dn, el("span", { class: "pn-nm" }, [pre ? el("span", { class: "pn-letter", "aria-hidden": "true", text: pre }) : null, inp, r.unit ? el("span", { class: "pn-u" + (r.uin ? "" : " pn-uf"), text: r.unit }) : null]), up]);      // `pn-uf`: shown only where a narrow panel has no room for the unit in the row's name
      painters.push(function () { if (document.activeElement === inp && inp.classList.contains("bad")) return; var v = now(); if (document.activeElement !== inp || (!hand && (!isFinite(rd(inp.value)) || fix(rd(inp.value), dec) !== fix(v, dec)))) write(v); var off = !!(r.off && r.off(ctx)); inp.disabled = off; up.disabled = dn.disabled = off; box.classList.toggle("pn-empty", !isFinite(v) && !!r.place); });
      return box;
    }
    function rowOf(r) {
      var label = r.label || "", row, f, kids = [], inName = null;
      if (r.ctl === "switch") {                                        // a whole row: its words on the left, the switch on the right
        var sw = el("input", { type: "checkbox", role: "switch", id: idOf(r), "aria-label": r.words || label });
        sw.addEventListener("change", function () { ctx.set(r.key, sw.checked); });
        painters.push(function () { sw.checked = !!ctx.get(r.key); sw.disabled = !!(r.off && r.off(ctx)); });
        row = el("label", { class: "pn-row pn-swr", "data-key": r.key, title: r.hint || null }, [nameOf(r, r.words || label, [r.mark ? mark([r.key]) : null]), el("span", { class: "pn-f" }, [sw]), quiet(r, "line", "pn-ln")]);
        return row;
      }
      if (form && paneTop && (f = fullOf(r, label))) {}      // a kind the form of a whole pane lays itself (step PN1b)
      else if (r.ctl === "text") {
        // the user's own words: the field carries translate="no", so the language watcher leaves it (and its attributes) alone; it is
        // named by its row's label, which speaks the language in use
        var ta = el("textarea", { class: "pn-in pn-ta", rows: String(r.lines || 1), id: idOf(r), "aria-labelledby": idOf(r, "label"), maxlength: String(r.max || 120), placeholder: r.place || null, spellcheck: "false", translate: "no" });
        // it grows to show every word it holds, its placeholder too (its limit of characters bounds it), at the width its column has:
        // again whenever that width changes (the label column measured in the language in use, a narrower window), so never cut
        var grow = function () { if (!ta.isConnected) return; var cs = getComputedStyle(ta); ta.style.height = "auto"; ta.style.height = ta.scrollHeight + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0) + "px"; };
        growers.push(grow);
        if (r.ro) { ta.readOnly = true; ta.classList.add("pn-ro"); ta.setAttribute("aria-readonly", "true"); }      // words that are not this place's to change (asked when downloading): its placeholder says so
        if (window.ResizeObserver) { var wasW = 0, taRo = new ResizeObserver(function () { if (!ta.isConnected) { taRo.disconnect(); return; } var w = ta.clientWidth; if (w && w !== wasW) { wasW = w; requestAnimationFrame(grow); } }); taRo.observe(ta); }      // let go as it leaves the page (plan step PF7: an observer keeps what it watches)
        // full, a field says so, as the last letter is typed, as words pasted are cut and at every letter it does not take (step FX30b): the browser stops in silence
        var most = +ta.getAttribute("maxlength"), full = function () { if (ta.value.length >= most) P.said.say("This field holds up to " + most.toLocaleString("en-US") + " letters.", { undo: false, as: "pane" }); };
        ta.addEventListener("input", full); ta.addEventListener("beforeinput", function (e) { if (/^insert/.test(e.inputType) && ta.selectionStart === ta.selectionEnd) full(); });
        ta.addEventListener("input", function () { var v = r.lines > 1 ? ta.value : ta.value.replace(/[\r\n]+/g, " "); if (v !== ta.value) ta.value = v; grow(); ctx.set(r.key, v, { live: true }); });
        ta.addEventListener("change", function () { ctx.set(r.key, r.lines > 1 ? ta.value : ta.value.replace(/\s+/g, " ").trim()); });
        ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !(r.lines > 1)) { e.preventDefault(); ta.blur(); if (r.enter) r.enter(); } });
        painters.push(function () { if (document.activeElement !== ta || !(HAND && HAND.n === ta)) { var v = ctx.get(r.key) || ""; if (ta.value !== v) ta.value = v; } if (r.place && typeof r.place === "function") ta.placeholder = r.place(ctx); requestAnimationFrame(grow); });
        f = ta;
      } else if (r.ctl === "num") f = numField(r, r.key, "", label);
      else if (r.ctl === "pair") {
        var lk = r.lock ? el("button", { type: "button", class: "ib pn-lock", id: idOf(r, "lock"), "aria-pressed": "false", title: "Keep its shape", "aria-label": "Keep its shape" }, [icon(IC.lock)]) : null;
        if (lk) { lk.addEventListener("click", function () { ctx.set(r.lock, !ctx.get(r.lock)); }); painters.push(function () { var on = !!ctx.get(r.lock); lk.setAttribute("aria-pressed", String(on)); lk.classList.toggle("on", on); lk.replaceChild(icon(on ? IC.lock : IC.open), lk.firstChild); }); }
        f = el("span", { class: "pn-pair" }, [0, 1].map(function (i) { return numField(r, r.keys[i], r.letters[i], r.names ? r.names[i] : label + " " + r.letters[i], r.ids ? r.ids[i] : null); })); inName = lk;      // the lock stands at the end of the row's name: the two figures share the whole column
      } else if (r.ctl === "seg" || r.ctl === "place") {
        if (r.ctl === "place") {
          var pc = el("span", { class: "pn-place", translate: "no" }), sw2 = el("input", { type: "checkbox", role: "switch", id: idOf(r), "aria-label": label });
          sw2.addEventListener("change", function () { ctx.set(r.key, sw2.checked); });
          painters.push(function () { var s = r.show ? r.show(ctx) : ""; tx(pc, s ? (P.shell && P.shell.lang ? P.shell.lang.t(s) : s) : ""); pc.hidden = !s; sw2.checked = !!ctx.get(r.key); });
          f = el("span", { class: "pn-pl" }, [pc, sw2]);
        } else if (r.tiles) {
          // a visual picker (round step R3; since step PN1, observation 217, "Icons, name on hover"): each choice a compact button of its
          // drawing alone, the control's height, named on hover (its hint where it has one) and to a screen reader; the buttons stand at the right of the row's name
          // and wrap there, one below another, where the field column is narrow (`small`: a gallery of many, its drawings wider)
          var tg = el("div", { class: "pn-tiles" + (r.small ? " pn-tsm" : ""), role: r.act ? "group" : "radiogroup", id: idOf(r), "aria-label": label }), tbs = [], pend = [];
          (r.opts || []).forEach(function (o) {
            var d = el("span", { class: "pn-td", "aria-hidden": "true" }), dr = o[2];
            // a row that says `lazy` and does not show yet has its tiles drawn when it first shows (plan step PF2: the eight textures
            // are pictures worked out dot by dot, and were made for every pane built whether its thing wears one or not)
            if (typeof dr === "function") { var mk = function () { var dn = dr(); if (dn) d.appendChild(dn); }; if (r.lazy && r.when && !r.when(ctx)) pend.push(mk); else mk(); } else if (Array.isArray(dr)) d.appendChild(icon(dr));
            var nm = tr(o[1]), b = el("button", { type: "button", class: "pn-tile", role: r.act ? null : "radio", "data-v": String(o[0]), id: r.act ? idOf(r, String(o[0])) : null, title: r.named && o[3] ? nm + " · " + tr(o[3]) : o[3] ? tr(o[3]) : nm, "aria-label": nm }, [d]);
            b.addEventListener("click", function () { if (r.act) r.act(ctx, o[0], b); else ctx.set(r.key, o[0]); });
            b.addEventListener("keydown", function (e) { if (r.act || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return; e.preventDefault(); e.stopPropagation(); var i = tbs.indexOf(b), nb = tbs[(i + (e.key === "ArrowRight" ? 1 : tbs.length - 1)) % tbs.length]; nb.click(); nb.focus(); });
            tbs.push(b); tg.appendChild(b);
          });
          painters.push(function () {
            if (pend.length && !(r.when && !r.when(ctx))) { var pd = pend; pend = []; pd.forEach(function (m) { m(); }); }
            var v = r.act ? null : ctx.get(r.key);
            tbs.forEach(function (b, i) {
              var ov = r.opts[i][0], on = r.on ? !!r.on(ctx, ov) : String(ov) === String(v);
              b.classList.toggle("on", on); if (r.act) b.setAttribute("aria-pressed", String(on)); else { b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; }
              b.disabled = !!(r.off && r.off(ctx, ov));
            });
            if (!r.act && !tbs.some(function (b) { return b.tabIndex === 0; }) && tbs[0]) tbs[0].tabIndex = 0;      // none lit (a corner typed by hand): the first takes the keys
          });
          f = tg;
        } else {
          // a row of words and icons alone (a case: "As typed", Aa, AA): each button as wide as it needs, the icons sharing what is left
          var mixed = !r.only && (r.opts || []).some(function (o) { return o[4]; }) && (r.opts || []).some(function (o) { return !o[4]; });
          var g = el("div", { class: "seg pn-seg" + (r.only ? " pn-only" : "") + (mixed ? " pn-mixed" : ""), role: "radiogroup", id: idOf(r), "aria-label": label }), bs = [];
          (r.opts || []).forEach(function (o) {
            var alone = r.only || !!o[4], ic = typeof o[2] === "function" ? o[2]() : o[2] ? icon(o[2]) : null;
            var b = el("button", { type: "button", class: "seg-b", role: "radio", "data-v": String(o[0]), title: o[3] || (alone ? o[1] : null), "aria-label": alone ? o[1] : null, translate: alone && r.mine ? "no" : null }, [ic, alone ? null : el("span", { text: o[1], translate: r.mine ? "no" : null })]);
            b.addEventListener("click", function () { if (!refused(r, o[0])) ctx.set(r.key, o[0]); });
            b.addEventListener("keydown", function (e) { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); e.stopPropagation(); var i = bs.indexOf(b), n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length]; n.click(); n.focus(); });
            bs.push(b); g.appendChild(b);
          });
          painters.push(function () { var v = ctx.get(r.key); bs.forEach(function (b, i) { var on = String(r.opts[i][0]) === String(v); b.classList.toggle("on", on); b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; if (r.off) grey(b, r.off(ctx, r.opts[i][0])); }); });
          f = g;
        }
      } else if (r.ctl === "flags") {                                  // several things each on or off (bold, italic...): a row of icon buttons, each lit while it is on
        var fg = el("div", { class: "seg pn-seg pn-only pn-flags", role: "group", id: idOf(r), "aria-label": label }), fbs = [];
        (r.opts || []).forEach(function (o) {
          var b = el("button", { type: "button", class: "seg-b", "data-k": o[0], title: o[1], "aria-label": o[1], "aria-pressed": "false", translate: r.mine && (typeof r.mine !== "function" || r.mine(o[0])) ? "no" : null }, [typeof o[2] === "function" ? o[2]() : icon(o[2])]);
          b.addEventListener("click", function () { ctx.set(o[0], !ctx.get(o[0])); });
          fbs.push(b); fg.appendChild(b);
        });
        painters.push(function () { fbs.forEach(function (b, i) { var on = !!ctx.get(r.opts[i][0]); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }); });
        f = fg;
      } else if (r.ctl === "colour") {                                 // one round swatch (step PN1, observation 217: "Pickers can be just a picker round icon")
        // the swatch shows the colour in force (the default's where none is set: the row's own `def(ctx)`, else the panel's
        // `opts.colour()`, on a slide the brand of the theme it wears, else the app colour) and opens the app's one Colours window
        // (item z): the theme's colours first, then any colour, and in its foot the default ("Theme colour"), which gives it back
        var CO = P.colour || {}, chex = function (v) { return CO.hexOf ? CO.hexOf(v) || "" : /^#[0-9a-f]{6}$/i.test(v || "") ? String(v).toUpperCase() : ""; };
        var cdef = function () { var d = (r.def && r.def(ctx)) || (opts.colour && opts.colour(r)) || (CO.def ? CO.def() : null); return d && chex(d.hex) ? { hex: chex(d.hex), words: d.words || "Default" } : null; };
        var csw = el("span", { class: "cpk-sw", "aria-hidden": "true" }), csaid = el("span", { class: "pn-sr pn-cv" }), clow = el("span", { class: "pn-clow", hidden: "" }, [icon(IC.low)]);
        var cb = el("button", { type: "button", class: "pn-col", id: idOf(r), "aria-haspopup": "dialog", "aria-label": label }, [csw, csaid]);
        cb.addEventListener("click", function () {
          var was = ctx.get(r.key), s0 = r.show(ctx) || {}, d = cdef();
          if (!CO.open) return;
          // a row that gives `alpha` (a fill's transparency, in per cent) has the window's Transparency too, set with the colour
          CO.open({ value: chex(s0.hex) || (d ? d.hex : ""), alpha: r.alpha ? +r.alpha(ctx) || 0 : undefined, label: label, theme: r.theme ? r.theme(ctx) : null, from: cb, def: d,
            ondef: function (hex) { ctx.set(r.key, was, { live: true, cancel: true }); ctx.set(r.key, hex); },
            oninput: function (hex, a) { ctx.set(r.key, hex, r.alpha ? { live: true, alpha: a } : { live: true }); },
            ondone: function (hex, a) { ctx.set(r.key, hex, r.alpha ? { alpha: a } : undefined); },
            oncancel: function () { ctx.set(r.key, was, { live: true, cancel: true }); } });
        });
        painters.push(function () {
          var s = r.show(ctx) || {}, d = cdef(), own = chex(s.hex), hx = own || (d ? d.hex : ""), al = +s.alpha || 0, isDef = !!d && hx === d.hex && !al, m = hx ? hx.slice(1).match(/../g).map(function (h) { return parseInt(h, 16); }) : null;
          csw.style.setProperty("--c", m ? (al ? "rgba(" + m.join(",") + "," + (1 - al / 100) + ")" : hx) : "transparent"); csw.classList.toggle("pn-alpha", !!al && !!m); csw.classList.toggle("pn-none", !m);
          var mine = !!(r.wrote && r.wrote(ctx)), w = (mine ? s.words : tr(s.words)) || (isDef ? tr(d.words) : hx); if (mine) csaid.setAttribute("translate", "no"); else csaid.removeAttribute("translate"); tx(csaid, w); cb.setAttribute("data-hex", hx); cb.setAttribute("data-def", isDef ? "1" : "0");
          var tip9 = (s.hint ? mine ? s.hint : tr(s.hint) : "") || w || tr(label); if (mine && P.shell && P.shell.lang && P.shell.lang.named) P.shell.lang.named(cb, tip9); cb.title = tip9;      // under the pointer: what the place says of it (a contrast, "40% transparent"), else the colour's name
          cb.disabled = !!(r.off && r.off(ctx));
          clow.hidden = !s.low; clow.title = s.low ? tr(s.low) : "";
        });
        f = el("span", { class: "pn-colw" }, [clow, cb]);
        if (form && (r.theme || (paneTop && opts.theme))) f = coloursOf(r, label, cb, cdef, chex, clow);      // a row that names no colours of a theme shows, in such a pane, the place's own (`opts.theme`: a dashboard's; step PN2c)
      } else if (r.ctl === "font") {                                   // a family from the app's one font list: the house fonts first, then this device's
        var fw = el("div", { class: "pn-fontw set-fontw" }), fn = el("span", { class: "pn-fn", translate: "no" });
        var fb = el("button", { type: "button", class: "pn-font", id: idOf(r), "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": label }, [fn, icon(IC.dn)]);
        fb.addEventListener("click", function () {
          if (!(P.shell && P.shell.fontMenu)) return;
          var L = r.list(ctx), now = ctx.get(r.key);
          P.shell.fontMenu(fw, fb, { id: idOf(r), label: label, heads: ["The house fonts", "On this device"], now: function () { return now; }, name: function (k) { return k; }, stack: r.stack,
            groups: function () { return { theme: L.theme.map(function (x) { return { k: x.k, name: x.k, hint: x.hint || "" }; }), dev: L.dev.filter(function (k) { return !L.theme.some(function (x) { return x.k === k; }); }).map(function (k) { return { k: k, name: k, hint: "" }; }) }; },
            on: function (k) { return k === now; }, pick: function (k) { ctx.set(r.key, k); fb.focus(); } });
        });
        painters.push(function () { var k = ctx.get(r.key) || ""; tx(fn, k); fb.style.fontFamily = r.stack ? r.stack(k) : ""; var no = r.off ? r.off(ctx) : ""; fb.disabled = !!no; if ((fb._no || "") !== (no || "")) { fb._no = no; fb.title = no ? tr(no) : ""; } });      // greyed with its reason, as every other row is (step OE1)
        f = el("span", { class: "pn-fwrap" }, [fw]); fw.appendChild(fb);
      } else if (r.ctl === "slider") {
        var rg = el("input", { type: "range", min: String(r.min), max: String(r.max), step: String(r.step || 1), id: idOf(r, "range"), "aria-label": label });
        rg.addEventListener("input", function () { ctx.set(r.key, +rg.value, { live: true }); });
        rg.addEventListener("change", function () { ctx.set(r.key, +rg.value); });
        painters.push(function () { var v = num(ctx.get(r.key)); if (!isFinite(v)) v = r.min; rg.value = String(v); rg.style.setProperty("--at", Math.max(0, Math.min(100, (v - r.min) / (r.max - r.min) * 100)) + "%"); });
        f = el("span", { class: "pn-sl" }, [el("span", { class: "co-sl" }, [rg]), numField({ min: r.min, max: r.max, step: r.step, dec: r.dec || 0, unit: r.unit, id: idOf(r) }, r.key, "", label)]);      // the slider first, its figure beside it (round step R3)
      } else if (r.ctl === "file") {                                   // a file's tile (its picture on a checkered ground, its name, what it is) or a card to drop one
        // one line (step N3; the owner: "'Upload file' can be a simple name and an upload icon"): with no file, a control of its name
        // and the upload icon; with one, its small picture, its name, Upload another and Remove. A file dropped on either is taken;
        // what the place is for, and what the file is, are said on hover
        var pv = el("span", { class: "pn-fprev", "aria-hidden": "true" }), nm = el("b", { class: "pn-fname", translate: "no" }), meta = el("small", { class: "pn-fmeta pn-sr" });
        var rep = el("button", { type: "button", class: "ib pn-ib", id: idOf(r, "replace"), title: "Upload another file", "aria-label": "Upload another file" }, [icon(IC.upload)]);
        var rm = el("button", { type: "button", class: "ib pn-ib", id: idOf(r, "remove"), title: "Remove it", "aria-label": "Remove it" }, [icon(IC.remove)]);
        var tile = el("div", { class: "pn-file" }, [pv, el("span", { class: "pn-fn2" }, [nm, meta]), rep, rm]);
        var em = r.empty || {}, upName = em.name || (em.button && em.button !== "Choose\u2026" ? em.button : "Upload a picture");
        var up2 = el("button", { type: "button", class: "pn-upl", id: idOf(r, "upload"), title: em.words || null }, [icon(IC.upload), el("span", { text: upName })]);
        var card = el("div", { class: "pn-drop" }, [up2, em.words ? el("span", { class: "pn-sr", text: em.words }) : null]);
        var said = el("p", { class: "pn-err", role: "alert", hidden: "" });
        function take(file) { if (!file || !r.take) return; said.hidden = true; Promise.resolve(r.take(file)).then(null, function (e) { said.textContent = e && e.message || "This file could not be read."; said.hidden = false; }); }
        // its file comes through the one engine (step OL-4): one click shows Upload, Folder and Drive right under the control, each at once (observation 393); `r.make`
        // says what is made (a picture unless the row says), `r.where` the surface; a file dropped on either lands through the engine's one
        // drop zone, Upload asked on the row's surface (step AF-A, observation 396)
        var whereOf = function () { return typeof r.where === "function" ? r.where() : r.where || ""; }, sayIt = function (t) { said.textContent = t; said.hidden = !t; };
        [rep, up2].forEach(function (b) { b.addEventListener("click", function () { if (P.bringin) P.bringin.offer({ at: b, from: "pane", where: whereOf(), said: sayIt, makes: [{ id: r.make || "pic", name: r.makeName || null, accept: r.accept || "", takes: r.takes || null }], done: function (f) { take(f); } }); }); });
        rm.addEventListener("click", function () { said.hidden = true; if (r.remove) r.remove(); });
        [tile, card].forEach(function (z) { if (P.bringin) P.bringin.zone(z, { where: whereOf, said: sayIt, take: function (f) { take(f); } }); });
        painters.push(function () {
          var s = r.show(ctx); tile.hidden = !s; card.hidden = !!s;
          if (s) { nm.textContent = s.name || ""; meta.textContent = s.meta || ""; tile.title = (s.name || "") + (s.meta ? " \u00b7 " + tr(s.meta) : ""); pv.textContent = ""; if (s.src) pv.appendChild(el("img", { src: s.src, alt: "" })); else if (s.icon) pv.appendChild(icon(s.icon)); pv.classList.toggle("ic", !s.src && !!s.icon); rm.hidden = !!s.fixed; }
        });
        f = el("div", { class: "pn-filew" }, [tile, card, said]);
      } else if (r.ctl === "button") {
        // its words and its icon may follow what is chosen (a function of ctx): painted again with the rest
        var wordsOf = function () { return typeof r.words === "function" ? r.words(ctx) || label : r.words || label; }, icOf = function () { return typeof r.icon === "function" ? r.icon(ctx) : r.icon; };
        var btn = el("button", { type: "button", class: "tb pn-btn" + (r.all ? " pn-all" : ""), id: idOf(r) }, [icOf() ? icon(icOf()) : el("i", { hidden: "" }), el("span", { text: wordsOf(), translate: r.mine ? "no" : null })]); btn._ic = icOf();
        btn.addEventListener("click", function () {
          if (r.confirm && !P.said.sure(btn, r.confirm)) return;      // "click again" on the button itself (step EN9)
          btn.lastChild.textContent = wordsOf(); r.act(ctx, btn);
        });
        painters.push(function () {
          btn.disabled = !!(r.off && r.off(ctx));
          if (r.pressed != null) { var pr = typeof r.pressed === "function" ? !!r.pressed(ctx) : !!r.pressed; btn.classList.toggle("on", pr); btn.setAttribute("aria-pressed", String(pr)); }      // a button that stays pressed while its state holds (observation 339 (b))
          if (!btn._sure && (typeof r.words === "function")) { var w = wordsOf(); if (btn.lastChild.textContent !== w) btn.lastChild.textContent = w; }
          if (typeof r.icon === "function") { var ic = icOf(); if (ic !== btn._ic) { btn._ic = ic; var old = btn.firstChild, nw = ic ? icon(ic) : el("i", { hidden: "" }); btn.replaceChild(nw, old); } }      // drawn again only when it is another icon (plan step PF2b)
        });
        f = btn;
      } else if (r.ctl === "words") {                                  // buttons with words and no icon, in a grid, each acting once (Arrange: round step R3, observation 46)
        var wg = el("div", { class: "pn-words", role: "group", id: idOf(r), "aria-label": label, style: "--cols:" + (r.cols || 2) + ";--n:" + ((r.opts || []).length || 1) }), wbs = [];
        (r.opts || []).forEach(function (o) {
          var b = el("button", { type: "button", class: "pn-word", "data-a": o[0], id: idOf(r, o[0]), title: o[2] || null }, [el("span", { text: o[1] })]);
          b.addEventListener("click", function () { r.act(ctx, o[0], b); });
          wbs.push(b); wg.appendChild(b);
        });
        painters.push(function () { wbs.forEach(function (b, i) { b.disabled = !!(r.off && r.off(ctx, r.opts[i][0])); }); });
        f = wg;
      } else if (r.ctl === "acts") {                                   // a row of icon buttons that each act once (Order, Align, Distribute...)
        var ag = el("div", { class: "seg pn-seg pn-only pn-acts", role: "group", id: idOf(r), "aria-label": label }), abs = [];
        (r.opts || []).forEach(function (o) {
          var b = el("button", { type: "button", class: "seg-b", "data-a": o[0], id: idOf(r, o[0]), title: o[1], "aria-label": o[1] }, [icon(o[2])]);
          b.addEventListener("click", function () { r.act(ctx, o[0], b); });
          abs.push(b); ag.appendChild(b);
        });
        painters.push(function () { abs.forEach(function (b, i) { b.disabled = !!(r.off && r.off(ctx, r.opts[i][0])); }); });
        f = ag;
      } else if (r.ctl === "turn") {                                   // a turn in degrees, a quarter turn, and the two flips
        var acts = [["quarter", ["M15 4l4 4-4 4", "M19 8h-9a6 6 0 0 0 0 12h3"], "Turn a quarter"], ["fh", ["M12 3v18", "M9 7L4 17h5z", "M15 7l5 10h-5z"], "Flip across"], ["fv", ["M3 12h18", "M7 9L17 4v5z", "M7 15l10 5v-5z"], "Flip up and down"]];
        f = el("span", { class: "pn-turn" }, [numField({ min: 0, max: 359.9, step: 1, dec: 1, unit: "\u00b0", id: idOf(r) }, r.key, "", label)].concat(acts.map(function (a) {
          var b = el("button", { type: "button", class: "ib pn-ib", id: idOf(r, a[0]), title: a[2], "aria-label": a[2] }, [icon(a[1])]); b.addEventListener("click", function () { ctx.set(a[0], true); }); return b;
        })));
      } else if (r.ctl === "stops") {
        // a gradient's stops (round step R11): the gradient drawn as a bar over a checkerboard, each stop a handle under it at its place.
        // A click on the bar adds a stop there; a handle is chosen by a click, dragged along the bar, moved by the arrows (Shift: by ten)
        // and taken off by Delete (two stay at least); the stop chosen has its colour (the Colours window, with its transparency), its
        // place and its transparency beside it. ctx: get(key) -> [{ p, c: "#RRGGBB", a }], set(key, stops); key + "@sel", "@p", "@a", "@c"
        var gb = el("div", { class: "pn-gbar", id: idOf(r), role: "group", "aria-label": label }), gf = el("span", { class: "pn-gfill", "aria-hidden": "true" }), gh = el("div", { class: "pn-ghs" }), gk = r.key;
        var gsw = el("span", { class: "cpk-sw", "aria-hidden": "true" }), gcb = el("button", { type: "button", class: "pn-col pn-gcol", id: idOf(r, "c"), "aria-label": tr("Stop colour"), title: tr("Stop colour") }, [el("span", { class: "pn-cw" }, [gsw])]);
        var gdel = el("button", { type: "button", class: "pn-gdel", id: idOf(r, "del"), "aria-label": tr("Remove the stop"), title: tr("Remove the stop") }, [icon(IC.del || ["M6 6l12 12", "M18 6L6 18"])]);
        var gsel = function () { return +ctx.get(gk + "@sel") || 0; }, list = function () { return ctx.get(gk) || []; };
        var rgb = function (s0) { if (!/^#[0-9A-F]{6}$/i.test(s0.c || "")) return "transparent"; var m = s0.c.slice(1).match(/../g).map(function (h) { return parseInt(h, 16); }); return "rgba(" + m.join(",") + "," + (1 - (s0.a || 0) / 100) + ")"; };
        var remove = function () { var L = list(), i = gsel(); if (L.length <= 2) return; L.splice(i, 1); ctx.set(gk + "@sel", Math.max(0, i - 1)); ctx.set(gk, L); };
        gb.addEventListener("click", function (e) {
          if (e.target.closest(".pn-gh")) return; var b = gf.getBoundingClientRect(); if (!b.width) return;
          var p = Math.round(Math.max(0, Math.min(100, (e.clientX - b.left) / b.width * 100))), L = list(); if (L.length >= 8) return;
          var near = L.reduce(function (a, s0) { return Math.abs(s0.p - p) < Math.abs(a.p - p) ? s0 : a; }, L[0]);
          L.push({ p: p, c: near.c, a: near.a }); L.sort(function (a, z) { return a.p - z.p; }); ctx.set(gk, L);
          var at = 0; L.forEach(function (s0, i) { if (s0.p === p) at = i; }); ctx.set(gk + "@sel", at);
        });
        gcb.addEventListener("click", function () {
          var L = list(), s0 = L[gsel()] || {}; if (!(P.colour && P.colour.open)) return;
          P.colour.open({ value: s0.c || "", alpha: s0.a || 0, label: tr("Stop colour"), theme: r.theme ? r.theme(ctx) : null, from: gcb,
            oninput: function (hex, a) { ctx.set(gk + "@c", hex, { live: true, alpha: a }); },
            ondone: function (hex, a) { ctx.set(gk + "@c", hex, { alpha: a }); },
            oncancel: function () { ctx.set(gk + "@c", s0.c, { live: true, cancel: true, alpha: s0.a || 0 }); } });
        });
        gdel.addEventListener("click", remove);
        painters.push(function () {
          var L = list(), i0 = gsel(), sig = L.map(function (s0) { return s0.p + s0.c + (s0.a || 0); }).join();
          gf.style.setProperty("--g", "linear-gradient(90deg," + L.map(function (s0) { return rgb(s0) + " " + s0.p + "%"; }).join(",") + ")");
          if (gh.getAttribute("data-sig") !== sig + "|" + i0) {
            gh.setAttribute("data-sig", sig + "|" + i0); gh.textContent = "";
            L.forEach(function (s0, i) {
              var h = el("button", { type: "button", class: "pn-gh" + (i === i0 ? " on" : ""), "data-i": String(i), style: "left:" + s0.p + "%;--c:" + rgb(s0), "aria-label": tr("Stop") + " " + (i + 1) + ", " + s0.p + "%", "aria-pressed": String(i === i0) });
              h.addEventListener("click", function (e) { e.stopPropagation(); ctx.set(gk + "@sel", i); });
              h.addEventListener("keydown", function (e) {
                if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); e.stopPropagation(); ctx.set(gk + "@sel", i); remove(); return; }
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); e.stopPropagation();
                ctx.set(gk + "@sel", i); ctx.set(gk + "@p", Math.max(0, Math.min(100, s0.p + (e.key === "ArrowRight" ? 1 : -1) * (e.shiftKey ? 10 : 1))));
                setTimeout(function () { var nb = gh.querySelector(".pn-gh.on"); if (nb) nb.focus(); }, 0);
              });
              h.addEventListener("pointerdown", function (e) {
                if (e.button) return; e.stopPropagation(); leave(); ctx.set(gk + "@sel", i); var b = gf.getBoundingClientRect(), moved = false;
                var mv = function (ev) { moved = true; ctx.set(gk + "@p", Math.round(Math.max(0, Math.min(100, (ev.clientX - b.left) / b.width * 100))), { live: true }); };
                var up = function (ev) { document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); if (moved) ctx.set(gk + "@p", Math.round(Math.max(0, Math.min(100, (ev.clientX - b.left) / b.width * 100)))); };
                document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
              });
              gh.appendChild(h);
            });
          }
          var s1 = L[i0] || {}; gsw.style.setProperty("--c", rgb(s1)); gsw.classList.toggle("pn-alpha", !!s1.a); gdel.disabled = L.length <= 2;
        });
        gb.appendChild(gf); gb.appendChild(gh);
        f = el("div", { class: "pn-stops" }, [gb, el("div", { class: "pn-gline" }, [gcb, numField({ min: 0, max: 100, step: 1, dec: 0, unit: "%", uin: 1, id: idOf(r, "p") }, gk + "@p", "", tr("Stop position")),
          numField({ min: 0, max: 100, step: 5, dec: 0, unit: "%", uin: 1, id: idOf(r, "a"), place: null }, gk + "@a", "", tr("Stop transparency")), gdel])]);
      } else if (r.ctl === "tiles" || r.ctl === "samples") { f = gridOf(r, label); if ((r.drag || r.finds) && P.fieldBoxes) f = P.fieldBoxes.grid(r, ctx, f, function (p) { painters.push(p); }); }
      else if (r.ctl === "boxes") f = P.fieldBoxes.row(r, ctx, label, function (p) { painters.push(p); });
      else if (r.ctl === "custom") f = r.make(ctx, function (p) { painters.push(p); }, form && paneTop ? function (x) { return choiceOf(x, x.label || label); } : null);      // `tiles(row)`: in a pane that wears the form in full, choices that stand beside other things in a row of a place's own (a formula's signs, names to start from) are the panel's tiles too (step PN2c)
      // every row is its name on the left and its controls on the right (step PN1, the owner's observation 217: "The left side is
      // text, and the right side is the buttons, windows, or tiles"): a picker's tiles, a grid of words, a colour, a gradient's stops
      // and a file stand in the field column as every control does, and where they do not fit they wrap there, one below another,
      // never a block as wide as the card. Only what is text by nature (a sentence, a formula, a list a place draws: `wide`) has no
      // name and takes the card's width; a file is never wide
      if (form && paneTop) return fullRow(r, label, f, inName);
      if (form) return el("div", { class: "pn-row pn-top" + (r.half ? " pn-half" : ""), "data-ctl": r.ctl, "data-key": r.dkey || r.key || (r.keys || []).join(","), title: r.hint || null }, [label ? nameOf(r, label, [r.mark ? mark(r.keys || [r.key]) : null]) : null, el("div", { class: "pn-f" }, [f]), quiet(r, "line", "pn-ln"), quiet(r, "under", "pn-un")]);
      var wide = (!!r.wide && r.ctl !== "file") || (!label && (r.ctl === "tiles" || r.ctl === "samples" || r.ctl === "boxes"));
      var mk = r.mark ? mark(r.keys || (r.ctl === "flags" ? r.opts.map(function (o) { return o[0]; }) : [r.key])) : null;
      // a row with no name of its own (`wide`) keeps its arrow at the end of its field
      kids = [wide ? null : nameOf(r, label, [inName, mk]), el("div", { class: "pn-f" }, [f, wide ? mk : null]), quiet(r, "line", "pn-ln"), quiet(r, "under", "pn-un")];
      // two figures on one line keep a width of their own at the panel's edge (each needs room for less, its letter, its figure and
      // more), whatever the label column of the language in use: their row's name takes what is left (`pn-pr`)
      row = el("div", { class: "pn-row" + (wide ? " pn-wide" : "") + (r.ctl === "pair" ? " pn-pr" : ""), "data-ctl": r.ctl, "data-key": r.dkey || r.key || (r.keys || []).join(","), title: r.hint || null }, kids);
      // a picker's, a colour's and a gradient's name stood above its control until step PN1 and was no label of the column: hidden, it
      // still takes none of the column's room (the name of a picker that shows for two shapes alone would narrow every field of every
      // panel); when it shows, the column is measured again
      if (r.ctl === "words" || r.ctl === "stops" || r.ctl === "colour" || (r.ctl === "seg" && r.tiles)) late.push(row);
      return row;
    }
    // a choice that cannot act stays in its place, greyed: its reason on hover, and on a tap where the row says it (`said`), else at the foot
    function grey(b, why) { if (why) { b.setAttribute("aria-disabled", "true"); b.title = tr(why); } else if (b.hasAttribute("aria-disabled")) { b.removeAttribute("aria-disabled"); b.title = ""; } }
    function refused(r, k) { var why = r.off ? r.off(ctx, k) : ""; if (why) { if (r.said) r.said(why); else if (P.said) P.said.say(tr(why), { undo: false, as: "pane" }); } return !!why; }
    function dark(h) { var v = h.slice(1).match(/../g).map(function (x) { return parseInt(x, 16); }); return v[0] * 299 + v[1] * 587 + v[2] * 114 < 140000; }      // what stands in a circle is white on a dark colour
    // a colour in the form `top`: none, the theme's colours, and the Colours window's own button (`cb`), which wears a colour that is no colour of the theme's.
    // In a pane that wears the form in full (step PN2b, point F572) the first circle never looks like no colour, since a press of it paints: it shows the colour the
    // theme gives, with a link in it (`pn-th`: it follows the theme), stands once (a colour of the theme's that is the same is that circle) and is lit only where
    // that colour is worn. The strike stays where the default is no colour at all. The circle that is lit says what its place says of it (`show`: "As the theme has it", a contrast), and
    // the warning of a colour hard to read (`low`) stands after the circles (step PN2d). A row whose thing is given a colour that is not the row's default (a page's
    // background: its theme's, never the brand) says which (`given(ctx)`) and how it is given back (`follow(ctx)`, true once it is): the first circle and its press; the Colours window keeps its default.
    // `own`: the thing keeps a colour of its own, though it be the very same: that circle is not lit, the colour's own is; `plain`: the first circle gives nothing back, it is a colour as the others
    function coloursOf(r, label, cb, cdef, chex, clow) {
      var g = el("div", { class: "pn-cols", role: "group", "aria-label": label }), was = "", bs = [];
      cb.classList.add("pn-any"); cb.appendChild(icon(IC.plus)); g.appendChild(cb);
      painters.push(function () {
        var gv = paneTop && r.given ? r.given(ctx) : null, d = gv && chex(gv.hex) ? { hex: chex(gv.hex), words: gv.words } : cdef(), th = paneTop && !!d, mine = !!(gv && gv.own), ln = th && !(gv && gv.plain), l = [[d ? d.hex : "", d ? d.words : "None"]], sig, s = r.show(ctx) || {}, own = chex(s.hex), lit = false;
        var tip = function (x) { return x[2] ? tr(x[1]) + " \u00b7 " + tr(x[2]) : tr(x[1]); };
        var why = cb.disabled ? r.off(ctx) : ""; ((r.theme ? r.theme(ctx) : opts.theme ? opts.theme(r) : null) || []).forEach(function (x) { var h = chex(x[0]); if (th && h === d.hex && !mine) { if (x[1] !== l[0][1]) l[0][2] = l[0][2] || x[1]; return; } if (h && !l.slice(1).some(function (y) { return y[0] === h; })) l.push([h, x[1]]); }); sig = JSON.stringify([l, ln]);
        if (sig !== was) {
          was = sig; bs.forEach(function (b) { b.remove(); });
          bs = l.map(function (x, i) { var on = i || (th && !ln) ? "" : th ? " pn-th" + (dark(x[0]) ? " pn-thd" : "") : " pn-no", b = el("button", { type: "button", class: "pn-ci" + on, "data-hex": i || th ? x[0] : null, title: tip(x), "aria-label": tip(x), style: i || th ? "--c:" + x[0] : null }, [!i && ln ? icon(IC.link) : null]); b.addEventListener("click", function () { if (!i && th && r.follow && r.follow(ctx)) return; ctx.set(r.key, x[0]); }); g.insertBefore(b, cb); return b; });
        }
        var more = function (t) { var w = tr(s.words), a = [t]; if (w && t.indexOf(w) < 0 && !l.some(function (x) { return tr(x[1]) === w || tr(x[2]) === w; })) a.push(w); if (s.hint) a.push(tr(s.hint)); return a.join(" \u00b7 "); };
        if (paneTop && !!s.low !== g.contains(clow)) { if (s.low) g.appendChild(clow); else clow.remove(); }
        if (paneTop) g.title = own ? "" : tr(s.words);      // nothing lit: what stands is said ("As the tiles have it", "No fill")
        bs.forEach(function (b, i) { var on = i || th ? !lit && !!own && own === l[i][0] && !(mine && !i) : !own && !s.mixed; if ((i || th) && on) lit = true; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.disabled = cb.disabled; if ((b._no || "") !== why) { b._no = why; b.title = why ? tr(why) : tip(l[i]); } if (paneTop && !why) { var t9 = on ? more(tip(l[i])) : tip(l[i]); if (b.title !== t9) b.title = t9; } });
        cb.classList.toggle("on", !!own && !lit); cb.title = own && !lit ? cb.title : tr("Another colour");
      });
      return g;
    }
    // a sample in the form `top` stands on two lines at most inside its tile's margin: how much smaller it is written to fit there ("" when it fits as it is)
    function smaller(v) {
      if (!FIT) { FIT = document.createElement("canvas").getContext("2d"); FIT.font = "500 12.5px " + getComputedStyle(root).getPropertyValue("--font-title"); }
      var wide = function (t) { return FIT.measureText(t).width; }, two = function (t) { var p = String(t).split(/([\s\u00a0\u202f]|(?<=[,.:/])(?=\S))/).filter(Boolean), least = wide(t), i; for (i = 1; i < p.length; i++) least = Math.min(least, Math.max(wide(p.slice(0, i).join("").trim()), wide(p.slice(i).join("").trim()))); return least; };
      var w = v.length > 1 ? wide(v[0]) + 4 + two(v[1]) : two(v[0]), room = 62; return w > room ? "calc(var(--fz-12_5)*" + Math.floor(room / w * 100) / 100 + ")" : "";
    }
    // ---- THE FORM OF A WHOLE PANE, FOR EVERY KIND OF ROW (step PN1b; the owner's yes of 24 December 2026 on the mock docs/briefs/mocks/panel-text.html:
    // "Yes, the text's panel is right, go ahead"). In a pane that wears the form `top` in full (`paneTop`) every row is a group, its name over its control, and
    // the control is laid here, never by a card:
    //   a choice ("seg" in each of its three ways, "flags", "acts", "words") is the panel's tiles, one size, its drawing over a short word: the row's
    //     `short` ({ value: a short word }) where its word is long, said whole on hover and to a screen reader; `pics` ({ value: a drawing }) where it has none, or one
    //     that cannot be read at a tile's size (a dash);
    //     `ground` (the ground its samples are drawn for) where its drawings wear colours of their own
    //   a "turn" is its figure, and under it the quarter turn and the flips as tiles;   a "pair" its two figures side by side
    //   a "num" and a "font" are half a line, so two short ones stand side by side (`half: false` says no; a figure that may be large, `big`, has the whole line in a pane that wears the form);   a "slider", a "file", a gradient's
    //     "stops", a "text" and a "custom" are as wide as the card under their name;   a "button" whose name says what its words say has no name over it
    //   a "switch" and a "place" are a whole line, the words at the left;   a "custom" that says `sub` is the heading of the rows under it (an effect,
    //     a recipe): its name in the title's face at the left, its small control at the right, a line over it
    // A tile keeps what a check or a place reaches it by: the row's id on its group, `data-v` (a choice), `data-k` (a flag), `data-a` and the
    // act's own id (an act), `aria-checked` or `aria-pressed`, `.on`. A card that says `form: "top"` itself, in a pane that does not ask, is laid as before
    var TURNS = [["quarter", ["M15 4l4 4-4 4", "M19 8h-9a6 6 0 0 0 0 12h3"], "Turn a quarter"], ["fh", ["M12 3v18", "M9 7L4 17h5z", "M15 7l5 10h-5z"], "Flip across", "Flip across\u2060"], ["fv", ["M3 12h18", "M7 9L17 4v5z", "M7 15l10 5v-5z"], "Flip up and down", "Flip up and down\u2060"]];      // (the word under the tile carries U+2060 where another language has a shorter word of its own for a tile)
    function choiceOf(r, label) {
      var flags = r.ctl === "flags", acts = r.ctl === "acts" || r.ctl === "words", radio = r.ctl === "seg" && !r.act, opts = r.opts || [], S = r.short || {}, PIC = r.pics || {};
      var own = function (k) { return typeof r.mine === "function" ? !!r.mine(k) : !!r.mine; }, nameNow = function (o) { return own(o[0]) ? o[1] : tr(o[1]); };      // a person's own word (`mine`: the whole row, or `mine(k)` a choice: a step's name) is never put into another language: under the tile, on hover, to a screen reader
      var tip = function (o) { var h = r.ctl === "words" ? o[2] : r.ctl === "seg" ? o[3] : ""; return function () { var nm = nameNow(o); return h ? (r.named ? nm + " \u00b7 " : "") + tr(h) : nm; }; };
      var pic = function (o) { var d = r.ctl === "words" ? PIC[o[0]] : PIC[o[0]] || o[2]; return d || function () { return el("span", { class: "pn-gl", text: String(S[o[0]] || o[1] || "").replace(/[\u2060\s]+/g, "").slice(0, 2) }); }; };
      var why = function (c, k) { var w = r.off ? r.off(c, k) : ""; return typeof w === "string" ? w : ""; };      // a reason greys the tile and is said; a plain yes only disables it (below)
      var g = gridOf({ ctl: "tiles", id: idOf(r), kind: flags ? "many" : radio ? "one" : "acts", key: r.key, name: label, said: r.said, opts: opts.map(function (o) { return [o[0], S[o[0]] || o[1], pic(o), tip(o)()]; }),
        on: r.on || null, off: r.off ? why : null, lazy: r.lazy, when: r.when, act: flags || radio ? null : function (c, k, b) { r.act(c, k, b); }, mine: r.mine ? own : null }, label), bs = Array.prototype.slice.call(g.children);
      g.classList.add("pn-ch"); if (radio) g.setAttribute("role", "radiogroup");
      // samples that wear the colours of what they dress (a text style's "Aa" in the slide's own ink) say the ground they are drawn for (`ground(ctx)` ->
      // { c: a colour, dark } or nothing): where the app's face is the other one (a white slide in the dark face) their tile shows that ground, by the stylesheet
      if (r.ground) painters.push(function () { var s = r.ground(ctx) || {}, k = s.c ? s.c + (s.dark ? " d" : " l") : ""; if (g._smp === k) return; g._smp = k; g.classList.toggle("pn-smp-d", !!s.c && !!s.dark); g.classList.toggle("pn-smp-l", !!s.c && !s.dark); if (s.c) g.style.setProperty("--smp", s.c); else g.style.removeProperty("--smp"); });
      bs.forEach(function (b, i) { var o = opts[i]; b.setAttribute(flags ? "data-k" : acts ? "data-a" : "data-v", String(o[0])); b.setAttribute("aria-label", nameNow(o)); if (own(o[0]) && P.shell && P.shell.lang && P.shell.lang.named) P.shell.lang.named(b, o[1]); if (radio) b.setAttribute("role", "radio"); });
      // (what a tile says on hover is worked out once, as its pane is made: a pane is made again when the language changes; and only a row that can be greyed, chosen from or named by a person is gone through again at a repaint)
      if (radio || r.off || r.mine) painters.push(function () { bs.forEach(function (b, i) { b.disabled = !!r.off && r.off(ctx, opts[i][0]) === true; if (own(opts[i][0]) && !why(ctx, opts[i][0])) b.title = tip(opts[i])(); if (radio) { b.setAttribute("aria-checked", String(b.classList.contains("on"))); b.removeAttribute("aria-pressed"); } }); });
      return g;
    }
    function fullOf(r, label) {
      if (r.ctl === "seg" || r.ctl === "flags" || r.ctl === "acts" || r.ctl === "words") return choiceOf(r, label);
      if (r.ctl === "turn") {
        var g = gridOf({ ctl: "tiles", id: idOf(r, "do"), kind: "acts", name: label, opts: TURNS.map(function (a) { return [a[0], a[3] || a[2], a[1], a[2]]; }), act: function (c, k) { ctx.set(k, true); } }, label);
        g.classList.add("pn-ch"); Array.prototype.forEach.call(g.children, function (b, i) { b.id = idOf(r, TURNS[i][0]); b.setAttribute("data-a", TURNS[i][0]); b.setAttribute("aria-label", tr(TURNS[i][2])); });
        return el("div", { class: "pn-turns" }, [el("span", { class: "pn-turnf" }, [numField({ min: 0, max: 359.9, step: 1, dec: 1, unit: "\u00b0", id: idOf(r) }, r.key, "", label)]), g]);
      }
      return null;
    }
    function fullRow(r, label, f, inName) {
      var half = r.half != null ? !!r.half : r.ctl === "num" && !(r.big === true && paneTop) || r.ctl === "font", wide = !!r.wide && r.ctl !== "file";
      var named = !!label && !wide && !(r.ctl === "button" && typeof r.words !== "function" && (!r.words || r.words === label));
      var mk = r.mark ? mark(r.keys || (r.ctl === "flags" ? r.opts.map(function (o) { return o[0]; }) : [r.key])) : null;
      return el("div", { class: "pn-row pn-top" + (half ? " pn-half" : "") + (r.sub && named ? " pn-sub" : ""), "data-ctl": r.ctl, "data-key": r.dkey || r.key || (r.keys || []).join(","), title: r.hint || null },
        [named ? nameOf(r, label, [inName, mk]) : null, el("div", { class: "pn-f" }, [f, named ? null : mk]), quiet(r, "line", "pn-ln"), quiet(r, "under", "pn-un")]);
    }
    // a tile's word where its translation is wider than a tile: the short one the word list gives for it ("Histogram" and two word joiners), the whole word on hover and to a
    // screen reader (the join of step CP1a). In English, and where there is none, the word itself
    // (an entry of its own alone: a pattern of the list, "Open <a name>", answers with the unseen mark still in it, and is none)
    function short(w) { var L = P.shell && P.shell.lang, s = w + "\u2060\u2060", x = L && L.now && L.now() !== "en" ? L.t(s) : s; return x !== s && x.indexOf("\u2060") < 0 ? s : w; }
    // a grid of tiles (step EN8; asked by the data build for its panel of cells): "tiles", an icon over one short word, or "samples", the
    // chosen thing's own figure written in each form over the form's name. One look, one set of keys: Tab reaches each, the arrows walk the grid.
    // `art: true` says the icons are drawings (the charts to choose from): larger, with nothing behind them (step CT1)
    function gridOf(r, label) {
      var smp = r.ctl === "samples", kind = smp ? "one" : r.kind || "acts", cols = Math.max(2, Math.min(4, r.cols || (smp ? 2 : 4)));
      var g = el("div", { class: "pn-grid" + (smp ? " pn-smp" : "") + (r.art ? " pn-art" : ""), role: "group", id: idOf(r), "aria-label": label || tr(r.name), style: "--cols:" + cols + ";--few:" + Math.min(cols, 3) }), bs = [], wait = [];
      (r.opts || []).forEach(function (o) {
        var k = o[0], ic = o[2], later = r.lazy && typeof ic === "function" && r.when && !r.when(ctx), top = smp ? el("b", { class: "pn-smv", translate: "no" }) : el("span", { class: "pn-gi", "aria-hidden": "true" }, [later ? null : typeof ic === "function" ? ic() : typeof ic === "string" ? P.icons && P.icons.node({ name: ic, weight: 1.8 }, { size: 20, still: true }) : icon(ic)]);
        if (smp) top._inform = form; if (later) wait.push(function () { var d = ic(); if (d) top.appendChild(d); });      // `lazy`: drawn when its row first shows (the textures are worked out dot by dot)
        var no = !!(r.still && r.still(ctx, k)), b = el(no ? "div" : "button", { type: no ? null : "button", class: "pn-gt" + (no ? " pn-still" : ""), "data-v": String(k), id: idOf(r, String(k)) }, [top, el("span", { class: "pn-gtw", translate: r.mine && r.mine(k) ? "no" : null, text: typeof o[1] === "function" ? "" : r.mine && r.mine(k) ? o[1] : short(o[1]) })]);
        if (typeof o[1] !== "function" && b.lastChild.textContent !== o[1]) { b._whole = o[1]; b.setAttribute("aria-label", tr(o[1])); }
        g.appendChild(b); bs.push(b); if (no) return;
        if (r.hover) ["pointerenter", "focus"].forEach(function (t) { b.addEventListener(t, function () { r.hover(ctx, k, b); }); });
        b.addEventListener("click", function () {
          if (refused(r, k)) return;
          if (kind === "one") ctx.set(r.key, k); else if (kind === "many") ctx.set(k, !ctx.get(k));
          if (r.act) r.act(ctx, k, b);
        });
      });
      g.addEventListener("keydown", function (e) {
        var bs = Array.prototype.slice.call(g.querySelectorAll("button.pn-gt")), i = bs.indexOf(e.target.closest(".pn-gt")), n = bs.length; if (i < 0) return;
        var down = 1; while (down < n && bs[down].offsetTop === bs[0].offsetTop) down++;      // as many to a row as stand there now
        var to = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + down, ArrowUp: i - down, Home: 0, End: n - 1 }[e.key]; if (to == null) return;
        e.preventDefault(); e.stopPropagation(); if (bs[to]) bs[to].focus();
      });
      painters.push(function () {
        if (wait.length && r.when(ctx)) wait.splice(0).forEach(function (f) { f(); });
        var v0 = kind === "one" && !r.on ? String(ctx.get(r.key)) : "";      // the value is asked once a repaint, not once a tile
        bs.forEach(function (b, i) {
          var o = r.opts[i], k = o[0], got = r.on ? r.on(ctx, k) : undefined, on = r.on ? !!got : kind === "one" ? v0 === String(k) : kind === "many" && !!ctx.get(k), said = tr(typeof o[3] === "function" ? o[3](ctx) : o[3]), wd = b.lastChild;
          if (typeof o[1] === "function" && wd._w !== o[1](ctx)) wd.textContent = wd._w = o[1](ctx);
          if (b.matches(".pn-still")) on = false; b.classList.toggle("on", on); if (got === null) b.removeAttribute("aria-pressed"); else if (!b.matches(".pn-still") && (kind !== "acts" || r.on)) b.setAttribute("aria-pressed", String(on));
          if (smp) { var v = [].concat(r.sample ? r.sample(ctx, k) : ""), sig = v.join("\u0001"), t = b.firstChild; if (t._v !== sig) { t._v = sig; t.textContent = ""; if (t._inform) t.style.fontSize = smaller(v); v.forEach(function (x) { t.appendChild(el("span", {}, t._inform ? String(x).split(/(?<=[,.:/\u00a0\u202f])(?=\S)/).reduce(function (l, p, i) { return l.concat(i ? [el("wbr"), p] : [p]); }, []) : [String(x)])); }); } said = said || v.join(" "); }
          if (b._whole) said = tr(b._whole) + (said && said !== tr(b._whole) ? " \u00b7 " + said : "");
          b.title = said; grey(b, r.off && r.off(ctx, k));
        });
      });
      return g;
    }
    // what a row says in a card's head when the card has no summary of its own: a choice's words, a colour's name, a figure with its unit
    function sayRow(r, plain) {
      if (r.say === false || (r.when && !r.when(ctx))) return "";
      if (typeof r.say === "function" && plain !== true) { var own = r.say(ctx); if (own) return own; }
      if (r.ctl === "seg" && !r.act) { var v = ctx.get(r.key), o = (r.opts || []).filter(function (x) { return String(x[0]) === String(v); })[0]; return o ? tr(o[1]) : ""; }
      if (r.ctl === "colour") { var c = r.show(ctx) || {}; return tr(c.words); }
      if (r.ctl === "num" || r.ctl === "slider") {
        var n = num(ctx.get(r.key)); if (r.as && isFinite(n)) n = num(r.as.show(n));
        if (!isFinite(n)) return r.place && typeof r.place === "string" ? tr(r.place) : "";
        var u = r.unit || ""; return says(n, r.dec != null ? Math.min(r.dec, 2) : 2) + (u ? (/^[%°×]$/.test(u) ? "" : " ") + u : "");
      }
      return "";
    }
    var turns = {};
    (sections || []).forEach(function (s) {
      if (opts.bare) { s.rows.forEach(function (r) { var x = rowOf(r); root.appendChild(x); if (r.when) painters.push(function () { var h = !r.when(ctx); if (x.hidden && !h) measureSoon(); x.hidden = h; }); }); return; }      // a window's rows: no card, no head
      // a card: its head a button that folds it to one line saying its value, and opens it again; where it starts is the data's rule
      // (`fold`, `open`), then the reader's own choice for this kind of panel on this device
      var kept = folds()[kind], open = kept && kept[s.id] != null ? !!kept[s.id] : s.fold ? !!s.open : true;
      var top = paneTop || s.form === "top", sec = el("section", { class: "pn-sec pn-card fold" + (top ? " pn-form" : ""), id: "pn-sec-" + s.id, "data-sec": s.id });
      var title = el("h3", { class: "pn-st", text: typeof s.title === "function" ? null : s.title }), tail = el("span", { class: "pn-tail" }), head;
      var bt = el("button", { type: "button", class: "pn-fold", "aria-expanded": String(open), "aria-controls": "pn-bd-" + s.id }, [s.icon ? el("span", { class: "pn-hi", "aria-hidden": "true" }, [typeof s.icon === "string" ? (P.icons ? P.icons.node({ name: s.icon, weight: 1.8 }, { size: 16, still: true }) : null) : icon(s.icon)]) : null, title, tail, el("span", { class: "pn-chev" }, [icon(IC.chev)])]);
      var turn = turns[s.id] = function (on) { open = on; if (open) fill(); sec.classList.toggle("open", open); bt.setAttribute("aria-expanded", String(open)); bd.inert = !open; }; turn.card = sec;
      bt.addEventListener("click", function () { turn(!open); foldKeep(kind, s.id, open); });
      head = el("div", { class: "pn-sh" }, [bt]);
      if (typeof s.title === "function") { var tn = document.createTextNode(""); title.appendChild(tn); painters.push(function () { var t = s.title(ctx) || ""; if (s.mine) { if (s.mine(ctx)) title.setAttribute("translate", "no"); else title.removeAttribute("translate"); } if (tn.data !== t) tn.data = t; }); }      // a card's name that follows what it acts on ("Step B's colour", step N16)
      if (s.chip) {                                                    // "As the Look has it": a chip in the head that gives the section's values back
        var chip = el("button", { type: "button", class: "pn-chip", id: "pn-chip-" + s.id }, [icon(IC.back), el("span", { text: s.chip.words })]);
        chip.addEventListener("click", function (e) { e.stopPropagation(); s.chip.act(ctx); });
        head.appendChild(chip); painters.push(function () { chip.hidden = !!(s.chip.when && !s.chip.when(ctx)); });
      }
      if (s.badge) {                                                   // a quiet count in the head, open or folded ("3 steps")
        var bdg = el("span", { class: "pn-badge" }); head.appendChild(bdg);
        painters.push(function () { var t = s.badge(ctx) || ""; tx(bdg, t); bdg.hidden = !t; });
      }
      if (s.add) {                                                     // a round + in the head (Effects: add one)
        var ad = el("button", { type: "button", class: "ib pn-add", id: "pn-add-" + s.id, title: s.add.words, "aria-label": s.add.words }, [icon(IC.plus)]);
        ad.addEventListener("click", function (e) { e.stopPropagation(); s.add.act(ctx, ad); });
        head.appendChild(ad); painters.push(function () { ad.disabled = !!(s.add.off && s.add.off(ctx)); });
      }
      // a sentence of explanation is said on hover (step N3; the owner: "There is unnecessary text where it is not required"): a
      // quiet mark beside the card's name carries it, and a screen reader still reads it in the card
      if (s.note) { var inf = el("span", { class: "pn-info", title: s.note, "aria-hidden": "true" }, [icon(IC.info)]); title.appendChild(inf); }
      var rows = el("div", { class: "pn-rows" }), inner = el("div", { class: "pn-bi" }, [s.note ? el("p", { class: "pn-note pn-sr", text: s.note }) : null, rows]), bd = el("div", { class: "pn-bd", id: "pn-bd-" + s.id }, [inner]);
      if (!open) bd.inert = true;
      // A CARD'S ROWS ARE BUILT WHEN IT IS OPENED (plan step PF2b; the owner's observations 344 and 352): a folded card of a pane that
      // says `lazy` holds its rows as data until it is opened (or `whole()` is asked), then they are built and painted at once; its
      // head says its value from the rows' data as before, and the label column counts their names as if they stood (`pendWide`)
      var filled = false;
      function fill() {
        if (filled) return; filled = true; var at = pend.indexOf(fill); if (at >= 0) pend.splice(at, 1);
        var n0 = painters.length; form = top;
        (s.rows || []).forEach(function (r) {
          var x = rowOf(r); rows.appendChild(x);
          if (r.when) painters.push(function () { var h = !r.when(ctx); if (x.hidden && !h && late.indexOf(x) >= 0) measureSoon(); x.hidden = h; });
        });
        form = false; if (built) { painters.slice(n0).forEach(function (p) { try { p(); } catch (e) {} }); if (root.isConnected) api.measure(); }
      }
      fill.rows = top ? [] : s.rows || [];      // names over their controls ask no label column
      if (open || !opts.lazy) fill(); else pend.push(fill);
      // its value in a few words, beside its name: its own summary, else what its first two rows that say a value say
      if (s.summary !== false) painters.push(function () {
        var back = !!s.chip && !(s.chip.when && !s.chip.when(ctx));      // beside the key that gives the values back there is room for the first alone, on one line (step FX30)
        var t = typeof s.summary === "function" ? s.summary(ctx) || "" : (s.rows || []).map(function (r) { return sayRow(r, back); }).filter(Boolean).slice(0, back ? 1 : 2).join(" · ");
        var mine = !!t && t.own != null; if (mine) { t = String(t.own); tail.setAttribute("translate", "no"); } else tail.removeAttribute("translate");      // `{ own: words }`: a person's own words, as they are written
        tx(tail, t); tail.hidden = !t; if (tail.title !== t) tail.title = t;
      });
      if (s.when) painters.push(function () { sec.hidden = !s.when(ctx); });
      if (open) sec.classList.add("open");
      sec.appendChild(head); sec.appendChild(bd); root.appendChild(sec);
    });
    if (host) host.appendChild(root);
    var msT = 0; function measureSoon() { if (msT) return; msT = requestAnimationFrame(function () { msT = 0; if (root.isConnected) api.measure(); }); }
    var api = {
      el: root,
      paint: function () { painters.forEach(function (p) { try { p(); } catch (e) {} }); },
      whole: function () { pend.slice().forEach(function (f) { f(); }); },      // every folded card built now (plan step PF2b)
      // a card opened or shut by its place (step PV2), the same way as by its head, but nothing is kept: the reader's own choice is the head's alone; one that holds the focus is not shut
      open: function (id, on) { if (turns[id] && (on || !turns[id].card.contains(document.activeElement))) turns[id](!!on); },
      // the label column: the widest label of this panel in the language in use, between 120 and 156 pixels, so every field starts at
      // one place. Each label's own words are measured (a label is as wide as its column, so measuring the label would keep the column
      // as it was), a row hidden for now too, so the column holds when it shows; then every sentence field grows to its new width
      measure: function () {
        var probe = el("span", { class: "pn-l pn-probe", "aria-hidden": "true", translate: "no" }), labs = root.querySelectorAll(".pn-row:not(.pn-swr):not(.pn-pr):not(.pn-top) > .pn-l"), wp = root.clientWidth;
        if (wp && root.querySelector(".pn-form")) { var n = wp < 304 ? 3 : wp < 520 ? 4 : wp < 760 ? 6 : 8; root.style.setProperty("--g", n); root.style.setProperty("--gh", n === 3 ? 3 : n / 2); root.classList.toggle("pn-g3", n === 3); }      // how many tiles of the form `top` stand in a row
        root.appendChild(probe);
        // a name's width is read once for the type it is written in (plan step PF2: each reading lays the whole page out again, and a
        // pane has sixty names): kept by its words under the probe's own type, so the same words in the same type are never laid out twice
        var cs = getComputedStyle(probe), face = [cs.fontFamily, cs.fontSize, cs.fontWeight, cs.fontStyle, cs.letterSpacing, cs.fontStretch, cs.fontVariant, cs.fontFeatureSettings, cs.textTransform, cs.wordSpacing].join("|"), mem = WIDE[face] || (WIDE[face] = {});
        // (plan step PF12) the names not read yet are first gathered (`ask`), then each written in a probe of its own and all read in one
        // laying out: a probe stands apart (absolute), so it is as wide beside the others as alone
        var got = {}, ask = null, fresh = !document.fonts || document.fonts.status === "loaded";
        var wordsWide = function (t) { var w = mem[t]; if (w == null) w = got[t]; if (w == null) { if (ask) { ask[t] = 1; return 0; } probe.textContent = t; w = Math.ceil(probe.getBoundingClientRect().width); if (fresh) mem[t] = w; } return w; };
        var readAll = function () { var ts = Object.keys(ask), ps = ts.map(function (t) { var q = el("span", { class: "pn-l pn-probe", "aria-hidden": "true", translate: "no" }); q.textContent = t; root.appendChild(q); return q; });
          ts.forEach(function (t, i) { var w = Math.ceil(ps[i].getBoundingClientRect().width); got[t] = w; if (fresh) mem[t] = w; }); ps.forEach(function (q) { q.remove(); }); ask = null; };
        // the names of a folded card not built yet, as its rows would write them (`nameOf`): a switch's, a pair's and a wide row's are no
        // label of the column; a picker's, a colour's and a gradient's count only while they would show
        var pendWide = function (units) { var w = 0; pend.forEach(function (f) { f.rows.forEach(function (r) {
          if (r.ctl === "switch" || r.ctl === "pair" || (r.wide && r.ctl !== "file") || !r.label) return;
          if (r.ctl === "words" || r.ctl === "stops" || r.ctl === "colour" || (r.ctl === "seg" && r.tiles)) { var hid = false; try { hid = !!(r.when && !r.when(ctx)); } catch (e) {} if (hid) return; }
          var u = r.uin ? "" : r.ctl === "turn" ? "\u00b0" : (r.ctl === "num" || r.ctl === "slider") && r.unit ? r.unit : "";
          w = Math.max(w, wordsWide(tr(r.label || "") + (units && u ? " (" + u + ")" : "")) + (units && u ? 3 : 0) + (r.mark ? 28 : 0));
        }); }); return w; };
        var wide = function (units) { var w = pendWide(units); Array.prototype.forEach.call(labs, function (l) { if (l.parentNode.hidden && late.indexOf(l.parentNode) >= 0) return; var t = l.querySelector(".pn-lt"), u = l.querySelector(".pn-lu"); w = Math.max(w, wordsWide((t ? t.textContent : l.textContent) + (units && u ? u.textContent : "")) + (units && u ? 3 : 0) + (l.querySelector(".pl-mk") ? 28 : 0)); }); return w; };
        // (a unit stands 3 px further than in the probe, the label's gap less its own margin; the mark that gives a value back takes its
        // 24 px and the 4 px gap before it: step S17, "Column width (in)" was cut once a width was typed)
        // the column is never more than 47 parts in a hundred of the panel; where the names with their units would need more (a narrow
        // phone in a language of long words) the units stand beside their figures instead (`pn-nou`)
        ask = {}; wide(true); wide(false); if (Object.keys(ask).length > 1) readAll(); else ask = null;
        var least = !opts.bare ? LAB[0] : root.querySelector(".pn-row:not(.pn-swr) > .pn-ln") ? 120 : 56, cap = Math.max(least, Math.min(LAB[1], Math.floor((root.clientWidth || 9999) * 0.47))), w = wide(true), nou = w > cap;
        if (nou) w = wide(false);
        probe.remove(); root.classList.toggle("pn-nou", nou);
        root.style.setProperty("--lab", Math.max(least, Math.min(cap, w || least)) + "px");
        if (opts.bare) Array.prototype.forEach.call(root.querySelectorAll(".pn-row:not([hidden]) > .pn-f > .pn-seg"), function (b) { var x = b.closest(".pn-row"); x.classList.remove("pn-over"); x.classList.toggle("pn-over", b.scrollWidth > b.clientWidth + 1); });      // a bar too wide for its column stands under its name
        growers.forEach(function (g) { g(); });
      }
    };
    // words that change under the panel (the language in use) lay it out again: the label column
    if (window.MutationObserver) {
      var moT = 0, mo = new MutationObserver(function (list) {
        if (moT || !list.some(function (m) { var t = m.target.nodeType === 3 ? m.target.parentNode : m.target; return !!(t && t.closest && t.closest(".pn-lt")); })) return;
        moT = requestAnimationFrame(function () { moT = 0; if (root.isConnected) { api.measure(); mo.takeRecords(); } });
      });
      mo.observe(root, { subtree: true, characterData: true, childList: true });
    }
    // a panel made wider or narrower (its divider dragged, step N6; the window resized): the label column again
    // (plan step PF7) the observer lets the panel go as it leaves the page (an observer keeps what it watches alive), and watches it again
    // as a panel put aside is painted again to be put back
    if (window.ResizeObserver) { var roW = 0, roT = 0, panRo = new ResizeObserver(function () { if (!root.isConnected) { panRo.disconnect(); panRo.off = 1; return; } var w = root.clientWidth; if (!w || w === roW || roT) return; var first = !roW; roW = w; if (first && !opts.bare) return; roT = requestAnimationFrame(function () { roT = 0; if (root.isConnected) api.measure(); }); }); panRo.observe(root);
      var paint0 = api.paint; api.paint = function () { if (panRo.off) { panRo.off = 0; panRo.observe(root); } return paint0.apply(api, arguments); }; }
    H.api = api; api.paint(); built = true; root._pnWhole = api.whole;
    return api;
  }
  // every folded card of every pane on the screen built now (plan step PF2b): for a place, or a check, that reaches a row by its id
  function whole() { Array.prototype.forEach.call(document.querySelectorAll(".pn"), function (r) { if (typeof r._pnWhole === "function") r._pnWhole(); }); }
  // a window's rows (step EN8, observation 459, "Make rows one"): the panel's own rows with no card round them
  function rows(list, o) { return build(null, [{ rows: (list || []).filter(Boolean) }], {}, Object.assign({}, o, { bare: true })); }
  P.panel = { build: build, rows: rows, LAB: LAB, whole: whole, TOP: TOP, wears: wears, leave: leave };
})();
