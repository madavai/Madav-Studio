// The slide's editing screen as a user works it: its chips, the panel's rows, the mouse and the keyboard (used by the deck scripts of
// this folder). Positions are in inches on the slide; nothing here writes the browser's storage or a canvas.
const L = require("./lib.js");
const wait = L.wait;
const BRAND = "#0E4D5C", ACCENT = "#B8652F", GREY = "#56666B", TINT = "#E7EFF0";

const E = {
  page: null,
  // a card of the panel opened (its head clicked) when it is folded
  async card(id) { const b = E.page.locator("#pn-sec-" + id + " .pn-fold").first(); if ((await b.count()) && (await b.getAttribute("aria-expanded")) === "false") await b.click(); await wait(150); },
  async field(sel, value) { const i = E.page.locator(sel).first(); await i.click({ clickCount: 3 }); await i.fill(String(value)); await i.press("Enter"); await wait(200); },
  async click(sel) { await E.page.locator(sel).first().click(); await wait(250); },
  async colour(sel, hex) { await E.page.locator(sel).first().click(); await wait(300); await E.page.fill("#cw-hex", hex); await E.page.click("#cw-ok"); await wait(400); },
  async font(sel, name) { await E.page.click(sel); await wait(300); { const b = E.page.locator(".set-fontl .set-fo").filter({ hasText: new RegExp("^\\s*" + name) }).first(); if (await b.count()) await b.click(); } await wait(400); },
  // a point of the slide, in inches, on the screen
  async at(x, y) { const r = await E.page.evaluate(() => { const b = document.getElementById("ed-wrap").getBoundingClientRect(); return { l: b.left, t: b.top, w: b.width }; }); const k = r.w / 10; return [r.l + x * k, r.t + y * k]; },
  async drag(x, y, w, h) { const a = await E.at(x, y), b = await E.at(x + w, y + h); await E.page.mouse.move(a[0], a[1]); await E.page.mouse.down(); await E.page.mouse.move(b[0], b[1], { steps: 14 }); await E.page.mouse.up(); await wait(450); },
  async clickAt(x, y, mods) { const a = await E.at(x, y); if (mods) await E.page.keyboard.down(mods); await E.page.mouse.click(a[0], a[1]); if (mods) await E.page.keyboard.up(mods); await wait(300); },
  // nothing chosen
  async none() { await E.page.keyboard.press("Escape"); await wait(150); await E.page.keyboard.press("Escape"); await wait(200); },
  // its exact place and size typed in Size and position
  async box(x, y, w, h) { await E.card("size"); if (x != null) { await E.field("#ed-pos-x", x); await E.field("#ed-pos-y", y); } if (w != null) { await E.field("#ed-wh-w", w); if (h != null) await E.field("#ed-wh-h", h); } },
  // a panel row of buttons: the button of that value
  async seg(id, v) { await E.page.locator("#" + id + ' [data-v="' + v + '"]').first().click(); await wait(250); },
  // an action of a row of actions: its button (its own id, else by its value)
  async act(id, v) { const b = E.page.locator("#" + id + "-" + v); if (await b.count()) await b.first().click(); else await E.page.locator("#" + id + ' [data-v="' + v + '"]').first().click(); await wait(300); },
  // the words or the formula of the cell chosen, written in the Formula card of the table's panel
  async bar(words) { await E.card("tfm"); const i = E.page.locator("#ed-tb-fm"); await i.click(); await i.fill(words); await i.press("Enter"); await wait(400); },
  async num(id, v) { await E.field("input#" + id + ", #" + id + " input", v); },
  // a text: the Text chip, its kind from the chip's menu, its place dragged, its words typed (Enter: a new paragraph)
  async text(x, y, w, h, words, o) {
    o = o || {};
    await E.click("#ed-tool-text"); await E.click('#ed-menu [data-do="seed-' + (o.seed || "text") + '"]');
    await wait(500);      // the latest app adds the text at once, ready to type; its place is set below (Size and position)
    if (!(await E.page.locator("#ed-o-pt").count())) { await E.drag(x, y, w, h); await wait(200); }
    await E.page.keyboard.press("Control+A"); await E.page.keyboard.type(words);
    await E.page.keyboard.press("Escape"); await wait(250);
    if (o.style) { await E.card("styles"); await E.click("#ed-o-tstyle-" + o.style); }
    if (o.pt) { await E.card("typo"); await E.num("ed-o-pt", o.pt); }
    if (o.fw) { await E.card("typo"); await E.seg("ed-o-fw", o.fw); }
    if (o.font) { await E.card("typo"); await E.font("#ed-o-font", o.font); }
    if (o.al) { await E.card("para"); await E.seg("ed-o-al", o.al); }
    if (o.c) { await E.card("typo"); await E.colour("#ed-o-c", o.c); }
    if (o.an) { await E.card("tbox"); await E.seg("ed-o-an", o.an); }
    if (o.box) { await E.card("box"); if (o.box.fill) await E.colour("#ed-o-fill", o.box.fill); if (o.box.line) { await E.seg("ed-o-ld", "solid"); await E.colour("#ed-o-ln", o.box.line); } if (o.box.rk != null) await E.seg("ed-o-rk", o.box.rk); }
    await E.box(x, y, w, o.h ? h : null);
  },
  // a shape: the Shape chip, its form from the gallery, its place dragged; words typed into it
  async shape(form, x, y, w, h, words, o) {
    o = o || {};
    await E.none();
    await E.click("#ed-tool-shape");
    if (!(await E.page.locator('#ed-menu [data-do="sh-' + form + '"], .ed-menu [data-do="sh-' + form + '"]').count())) await E.click('[data-do="shapes"]');
    await E.click('[data-do="sh-' + form + '"]'); await wait(400);
    // the latest app may add the shape at once, chosen (then its place is set below); else its place is dragged out
    if (!(await E.page.locator(".ed-o.on").count())) await E.drag(x, y, w, h);
    if (words) { await E.page.keyboard.type(words); await E.page.keyboard.press("Escape"); await wait(250); }
    await E.box(x, y, w, h);
    if (o.fill) { await E.card("look"); await E.colour("#ed-o-fill", o.fill); }
    if (o.line) { await E.card("border"); await E.colour("#ed-o-ln", o.line); }
    if (o.words) { await E.card("typo"); await E.colour("#ed-o-c", o.words); }
  },
  // a line from one point to another (from a thing's side to another's, it joins them)
  async line(form, x1, y1, x2, y2) {
    await E.click("#ed-tool-shape");
    if (!(await E.page.locator('[data-do="sh-' + form + '"]').count())) await E.click('[data-do="shapes"]');
    await E.click('[data-do="sh-' + form + '"]');
    const a = await E.at(x1, y1), b = await E.at(x2, y2);
    await E.page.mouse.move(a[0], a[1]); await E.page.mouse.down(); await E.page.mouse.move(b[0], b[1], { steps: 16 }); await E.page.mouse.up(); await wait(400);
  },
  // an icon: the Icon chip, the picker searched, the icon chosen (animated or not), its place dragged
  async icon(name, x, y, w, o) {
    o = o || {};
    await E.click("#ed-tool-icon"); await wait(400);
    await E.page.fill("#icp-q", name); await wait(600);
    await E.page.click("#icp-t-" + name);
    await E.page.locator('#icp-motion [data-v="' + (o.animated ? "animated" : "static") + '"]').click().catch(() => {});
    await E.page.click("#icp-ok"); await wait(300);
    await E.drag(x, y, w, w);
    await E.box(x, y, w, w);
  },
  // a live chart: the Chart chip, its source, the chart by its title, Place the chart; then its place typed
  async chart(from, title, x, y, w, h) {
    await E.click("#ed-tool-chart"); await wait(700);
    await E.click('#ed-ch-from [data-page="' + from + '"]'); await wait(1200);
    const c = E.page.locator("#ed-ch-what [data-have]", { hasText: title }).first(), ok = (await c.count()) > 0; if (ok) await c.click();
    if (!ok) throw new Error("no chart called " + title);
    await wait(300); await E.click("#ed-chart-make"); await wait(1500);
    await E.box(x, y, w, h);
  },
  // four cards side by side, each a rounded shape with an icon, a heading and a line, grouped; then their tops aligned
  async cards(Q, o) {
    for (let i = 0; i < Q.length; i++) {
      const x = 0.5 + i * 2.3;
      await E.shape("roundRect", x, 1.95, 2.1, 2.9, "", { fill: TINT, line: TINT });
      await E.icon(Q[i][0], x + 0.22, 2.17, 0.42, { animated: o.animated === i });
      await E.text(x + 0.2, 2.75, 1.75, 0.4, Q[i][1], { pt: 13, fw: 600, font: "Poppins", c: BRAND });
      await E.text(x + 0.2, 3.2, 1.75, 1.4, Q[i][2], { pt: 11, c: GREY });
      // the four things chosen together (a click, then Shift and a click on each) and grouped
      await E.none();
      await E.clickAt(x + 1.05, 4.72); await E.clickAt(x + 0.43, 2.38, "Shift"); await E.clickAt(x + 0.6, 2.95, "Shift"); await E.clickAt(x + 0.6, 3.45, "Shift");
      await E.card("arrange"); await E.click("#ed-ar-group-group"); await E.none();
    }
  },
  // a step strip across the top of the place for content, its steps named; each card shows from its own step on; the others hidden
  async steps(names) {
    await E.click("#ed-tool-steps"); await E.drag(0.5, 1.35, 9, 0.38); await wait(400);
    for (let n = await E.page.locator("[id^=ed-stn-]").count(); n < names.length; n++) { await E.click("#pn-add-steps"); }
    for (let i = 0; i < names.length; i++) { const f = E.page.locator("#ed-stn-" + i); await f.fill(names[i]); await f.press("Enter"); await wait(150); }
    await E.card("out"); await E.seg("ed-sp-out", "hide");
    // each step taken in hand (its colour circle in the panel, the strip chosen), and a click on each card that shows in it: the cards
    // of the steps so far, so they come in one by one and stay
    for (let j = 0; j < names.length; j++) {
      await E.none(); await E.clickAt(2.2, 1.54); await wait(300);
      await E.click("#ed-stc-" + j); await wait(300);
      for (let i = 0; i <= j; i++) { await E.clickAt(0.5 + i * 2.3 + 1.05, 4.72); await wait(250); }
    }
    await E.none(); await E.none();
  },
  // a table: the Table chip and a click where it goes, its columns and rows set in its panel, every cell typed in the cell (Tab: the
  // next one, as in a spreadsheet); a total row; data bars on one column
  async table(x, y, w, rows, o) {
    o = o || {};
    await E.click("#ed-tool-table"); await wait(600);      // the latest app adds the table at once, chosen; before, a click placed it
    await E.card("table"); if (!(await E.page.locator("#ed-tb-cols").count())) { await E.clickAt(x + 0.4, y + 0.3); await wait(600); }
    await E.card("table"); await E.num("ed-tb-cols", rows[0].length); await E.num("ed-tb-rows", rows.length);
    await E.box(x, y, w, null);
    const H = async () => +(await E.page.inputValue("#ed-wh-h")), rh = (await H()) / rows.length, cw = w / rows[0].length;
    const cell = (r, c) => [x + c * cw + cw / 2, y + r * rh + rh / 2];
    let p = cell(0, 0); await E.clickAt(p[0], p[1]); await E.clickAt(p[0], p[1]);
    const flat = [].concat(...rows);
    for (let i = 0; i < flat.length; i++) { await E.page.keyboard.type(flat[i]); if (i < flat.length - 1) await E.page.keyboard.press("Tab"); await wait(60); }
    await E.page.keyboard.press("Escape"); await wait(300);
    if (o.bars != null) { p = cell(1, o.bars); await E.clickAt(p[0], p[1]); const q = cell(rows.length - 1, o.bars); await E.clickAt(q[0], q[1], "Shift"); await E.card("tfig"); await E.seg("ed-tb-cv", "bars"); }
    if (o.total) { await E.card("tfig"); await E.click("#ed-tb-totals"); }
    await E.none();
    return { cell };
  },
  // a chart drawn from the table chosen (Make a linked chart), placed beside it
  async linked(tx, ty, x, y, w, h) { await E.clickAt(tx, ty); await E.card("tfig"); await E.click("#ed-tb-lchart"); await wait(900); await E.box(x, y, w, h); },
  // the slide's own panel (nothing chosen): its name, its notes and its transition
  async name(words) { await E.none(); await E.card("slname"); await E.field("#ed-sl-name", words); },
  async notes(words) { await E.none(); await E.card("slide"); const n = E.page.locator("#ed-sl-notes"); await n.click(); await n.fill(words); await n.press("Tab"); await wait(300); },
  async transition(kind, dir) { await E.none(); await E.card("slide"); await E.click("#ed-trans"); await E.click('[data-do="tr-' + kind + '"]'); if (dir) await E.seg("ed-move-d", dir); },
  // a new slide after this one: the strip's New slide, the Templates screen's first card, Create; its title typed at once
  async slide(title) {
    await E.click("#ed-ds-add"); await wait(900);
    await E.page.waitForSelector("#tp-win .tp-start", { timeout: 8000 });
    await E.click("#tp-make"); await wait(1800);
    if (title) { await E.page.keyboard.type(title); await E.page.keyboard.press("Enter"); await wait(400); await E.none(); }
  },

  // ---- more of the screen, as a user works it
  // several things chosen: a click on the first, Shift and a click on each other one (points in inches)
  async choose(pts) { await E.none(); for (let i = 0; i < pts.length; i++) await E.clickAt(pts[i][0], pts[i][1], i ? "Shift" : null); },
  // an effect put on the thing chosen (its Effects card, the effect's tile)
  async fx(kind) { await E.card("fx"); await E.seg("ed-fx-kinds", kind); },
  // its fill's opacity, and its blend mode (Advanced)
  async opacity(v) { await E.card("look"); await E.num("ed-o-op", v); },
  async blend(v) { await E.card("adv"); await E.seg("ed-o-bl", v); },
  // the thing chosen grouped (Arrange)
  async group() { await E.card("arrange"); await E.click("#ed-ar-group-group"); },
  // On click of the thing chosen: Goes to another slide, chosen by its name in Which
  async goSlide(name) {
    await E.card("click"); await E.seg("ed-on-do", "go"); await E.seg("ed-on-go", "slide");
    await E.click("#ed-on-to");
    const b = E.page.locator(".ed-tol [data-to]").filter({ hasText: new RegExp("^\\s*" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$") }).first(), ok = (await b.count()) > 0; if (ok) await b.click();
    if (!ok) { await E.page.keyboard.press("Escape"); throw new Error("no slide called " + name); }
    await wait(300);
  },
  // On click of the thing at (x, y): Shows things, the things at the points given clicked one by one (what a click acts on is taken in
  // hand as Shows is chosen); then let go
  async shows(x, y, pts) { await E.none(); await E.clickAt(x, y); await E.card("click"); await E.seg("ed-on-do", "show"); for (const p of pts) await E.clickAt(p[0], p[1]); await E.none(); },
  // a text that leads to a page of the portal (Leads to), chosen by its name
  async leads(name) {
    await E.card("leads"); await E.click("#ed-o-to");
    const b = E.page.locator(".ed-tol [data-to]").filter({ hasText: new RegExp("^\\s*" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*$") }).first(), ok = (await b.count()) > 0; if (ok) await b.click();
    if (!ok) { await E.page.keyboard.press("Escape"); throw new Error("no page called " + name); }
    await wait(300);
  },
  // the step strip drawn at a place, its steps named (more added in its panel), the things outside a step hidden
  async strip(x, y, w, names, o) {
    o = o || {};
    await E.click("#ed-tool-steps"); await E.drag(x, y, w, 0.34); await wait(400);
    for (let n = await E.page.locator("[id^=ed-stn-]").count(); n < names.length; n++) { await E.click("#pn-add-steps"); }
    for (let n = await E.page.locator("[id^=ed-stn-]").count(); n > names.length; n--) { /* a template's extra step stays unnamed: not expected */ }
    for (let i = 0; i < names.length; i++) { const f = E.page.locator("#ed-stn-" + i); await f.fill(names[i]); await f.press("Enter"); await wait(150); }
    await E.card("out"); await E.seg("ed-sp-out", o.out || "hide");
    if (o.num) { await E.card("steps"); await E.seg("ed-sp-num", o.num); }
    if (o.c) for (let i = 0; i < names.length; i++) { await E.click("#ed-stc-" + i); await E.card("stepc"); await E.colour("#ed-sp-c", o.c[i % o.c.length]); }
    if (o.play) { await E.card("flow"); await E.click("#ed-sp-play"); await wait(Math.max(1500, names.length * 1200)); }
    return [x + 0.6, y + 0.17];
  },
  // each step j taken in hand (the strip chosen at `at`, its colour circle), and a click on each thing of `inStep(j)`
  async stepsIn(at, n, inStep) {
    for (let j = 0; j < n; j++) {
      await E.none(); await E.clickAt(at[0], at[1]); await wait(300);
      await E.click("#ed-stc-" + j); await wait(300);
      for (const p of inStep(j)) { await E.clickAt(p[0], p[1]); await wait(250); }
    }
    await E.none(); await E.none();
  },
  // the look of the line chosen: its colour, its width, its dash
  async lineLook(c, w, dash) { await E.card("line"); if (c) await E.colour("#ed-o-lnc", c); if (w) await E.num("ed-o-lwl", w); if (dash) await E.seg("ed-o-ldl", dash); },
  // the zoom of the screen (the bar's smaller and larger) and its rulers
  async zoom(dir) { await E.click(dir > 0 ? "#ed-zoom-in" : "#ed-zoom-out"); await wait(300); },
  async fit() { await E.click("#ed-zoom"); await wait(300); },
  // a cell of the table `id` on the screen: the middle of its cell as the slide draws it
  async td(id, r, c) {
    const l = E.page.locator('[data-cv="' + id + '"] [data-rc="' + r + "," + c + '"]'), n = await l.count(); let best = null;
    for (let k = 0; k < n; k++) { const b = await l.nth(k).boundingBox(); if (b && (!best || b.width > best.width)) best = b; }
    return best ? [best.x + best.width / 2, best.y + best.height / 2] : null;
  },
  // a click on a cell (a cell clicked starts its typing, as in a spreadsheet: Escape leaves the typing with the cell still chosen)
  async cellClick(id, r, c, mods) {
    const p = await E.td(id, r, c); if (!p) throw new Error("no cell " + r + "," + c);
    if (mods) await E.page.keyboard.down(mods); await E.page.mouse.click(p[0], p[1]); if (mods) await E.page.keyboard.up(mods); await wait(250);
    const head = await E.page.locator(".ed-hnw").first().textContent().catch(() => "");
    if (/typing/.test(head || "")) { await E.page.keyboard.press("Escape"); await wait(250); }
  },
  // the fill handle of the cells chosen dragged down to the cell (r, c)
  async fillTo(id, r, c) {
    const hb = await E.page.locator("#ed-tfh").first().boundingBox().catch(() => null), h = hb ? [hb.x + hb.width / 2, hb.y + hb.height / 2] : null;
    if (!h) throw new Error("no fill handle");
    const t = await E.td(id, r, c);
    await E.page.mouse.move(h[0], h[1]); await E.page.mouse.down(); await E.page.mouse.move(t[0], t[1], { steps: 12 }); await E.page.mouse.up(); await wait(500);
  },
  // the thing chosen now (its id), read from the panel's head as the screen names it
  async chosenId() { return E.page.evaluate(() => { const f = document.querySelector(".ed-o.on"); return f ? f.getAttribute("data-id") : ""; }); },
};


E.COL = { BRAND, ACCENT, GREY, TINT };
module.exports = E;
