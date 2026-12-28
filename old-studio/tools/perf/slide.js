// Slide editing measured (observations 277, 278): on a slide's editing screen, in a presentation of 30 slides, with 1, 10 and 40 things on
// the slide: add, move (drag), resize, change in the right pane, type in, and Undo; for a shape and text, a table, a living block, a
// controller, a connector between two things and a step. Per action: the slowest input to its next frame (the page's own event timing),
// long tasks, frames dropped while dragging (a frame clock in the page), the browser's own counters (script, style, layout) and what the
// page did (storage written, text made by JSON.stringify, sizes read).
//
//   node tools/perf/slide.js [laptop|slow] [1,10,40] [--profile]      prints one JSON line; --profile adds the costliest functions
//
// Build first (python3 -m engine build) and serve (node tools/perf/serve.js). The result: docs/history/slide-editing-measured.md.
const { chromium } = require("./lib.js");
const K = require("./slidekit.js");
const prof = process.argv[2] || "laptop", NS = (process.argv[3] || "1,10,40").split(",").map(Number), PROFILE = process.argv.includes("--profile");

// n things on the slide: shapes with words, text boxes and plain shapes in a grid, as a slide of a busy presentation has them
function things(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const c = i % 8, r = Math.floor(i / 8) % 5, x = 0.4 + c * 1.15, y = 1.4 + r * 0.75, id = "oq" + String(i).padStart(6, "0");
    if (i % 3 === 1) out.push({ id, k: "text", x, y, w: 1.05, h: 0.6, paras: [{ t: "Item " + (i + 1) + " of the plan" }] });
    else out.push({ id, k: "shape", p: i % 3 ? "roundRect" : "rect", x, y, w: 1.05, h: 0.6, t: i % 3 ? "" : "Step " + (i + 1) });
  }
  return out;
}

(async () => {
  const browser = await chromium.launch(); const o = await K.start(browser, prof); const { pg, cdp } = o; const R = { profile: prof, runs: {} };
  const D = await K.deck30(pg); R.slides = D.slides.length;
  // HEAVY=1: every other slide holds 20 KB of words, so the presentation is kept as about 600 KB (the audit's soak: 200 KB a ten-slide deck)
  if (process.env.HEAVY === "1") { await pg.evaluate((ids) => { const c = JSON.parse(localStorage.getItem("portal.canvas")); ids.forEach((id, i) => { const s = c.slides[id] || (c.slides[id] = { objs: [] }); s.objs.push({ id: "oz" + String(i).padStart(6, "0"), k: "text", x: 0.5, y: 6, w: 9, h: 0.5, paras: Array.from({ length: 40 }, (x, j) => ({ t: "Line " + j + " of the speaker's long background note for this slide, kept as words" })) }); }); localStorage.setItem("portal.canvas", JSON.stringify(c)); }, D.slides.filter((x, i) => i !== 1)); R.heavy = true; }
  await cdp.send("Performance.enable");
  if (PROFILE) { await cdp.send("Profiler.enable"); await cdp.send("Profiler.setSamplingInterval", { interval: 200 }); }
  const metrics = async () => { const m = await cdp.send("Performance.getMetrics"); const o = {}; m.metrics.forEach((x) => { o[x.name] = x.value; }); return o; };
  const counters = () => pg.evaluate(() => Object.assign({}, window.__pf, { nodes: document.getElementsByTagName("*").length }));
  // one action: the page's counters, the browser's metrics and (with --profile) a CPU profile around it; then it settles (no long task for 0.8 s)
  async function act(name, fn, store) {
    const r = {};
    try {
      await pg.waitForTimeout(300);
      const m0 = await metrics(), c0 = await counters(); const t0 = await pg.evaluate(() => performance.now());
      if (PROFILE) await cdp.send("Profiler.start");
      const extra = await fn();
      const s = await K.settle(pg, t0);
      let top = null; if (PROFILE) { const { profile } = await cdp.send("Profiler.stop"); top = K.costly(profile, 8); }
      const m1 = await metrics(), c1 = await counters();
      Object.assign(r, s, {
        script: Math.round((m1.ScriptDuration - m0.ScriptDuration) * 1000), style: Math.round((m1.RecalcStyleDuration - m0.RecalcStyleDuration) * 1000), layout: Math.round((m1.LayoutDuration - m0.LayoutDuration) * 1000),
        layouts: m1.LayoutCount - m0.LayoutCount, styles: m1.RecalcStyleCount - m0.RecalcStyleCount,
        stored: c1.set - c0.set, storedKB: Math.round((c1.setBytes - c0.setBytes) / 102.4) / 10, readKB: Math.round((c1.getBytes - c0.getBytes) / 102.4) / 10,
        strCalls: c1.str - c0.str, strKB: Math.round((c1.strBytes - c0.strBytes) / 102.4) / 10, parseKB: Math.round((c1.parseBytes - c0.parseBytes) / 102.4) / 10,
        rects: c1.rect - c0.rect, nodes: c1.nodes - c0.nodes,
      }, extra || {});
      if (top) r.top = top;
    } catch (e) { r.error = String(e.message).split("\n")[0]; }
    store[name] = r; console.error(prof, name, JSON.stringify(Object.assign({}, r, { top: undefined })));
  }
  for (const n of NS) {
    const S = {}; R.runs[n] = S; const sid = D.slides[1];
    await K.fill(pg, sid, things(n));
    await K.edit(pg, sid);
    S.open = await K.lastOpen(pg);
    const T = K.tools(pg);
    // a shape: chosen, dragged, sized, a pane's change (the words' size), its words typed, the arrow, Undo
    await act("pick", () => T.clickThing("oq000000"), S);
    await act("drag", () => T.drag("oq000000", 160, 90), S);
    await act("resize", () => T.resize("se", 60, 30), S);
    await act("paneSize", () => T.pane("#ed-o-pt", ".pl-more"), S);
    await act("arrow", () => pg.keyboard.press("ArrowRight"), S);
    await act("undo", () => pg.click("#ed-undo"), S);
    await act("textType", () => T.type("oq000001", " and more"), S);
    await pg.keyboard.press("Escape"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(300);
    // a connector between two things: a shape grown from the shape chosen (a shape and a line joined to both), then the first moved (its line follows)
    await T.clickThing("oq000000"); await pg.waitForTimeout(300);
    await act("addConnector", () => T.grow(), S);
    await act("dragJoined", () => T.drag("oq000000", 0, 80), S);
    await act("undoConnector", () => pg.click("#ed-undo"), S);
    // a table: placed by its chip, a cell typed, a row added in the pane, dragged, Undo
    await act("addTable", () => T.chip("table"), S);
    await act("tableType", () => T.cell("Quarter one"), S);
    await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
    await act("tableRow", () => T.pane("#ed-tb-rows", ".pl-more"), S);
    await act("tableDrag", () => T.dragSel(120, 40), S);
    await act("tableUndo", () => pg.click("#ed-undo"), S);
    // a living block: the gallery, the first, placed, its figures' window confirmed; dragged; Undo
    await act("addBlock", () => T.block(), S);
    await act("blockDrag", () => T.dragSel(-100, 30), S);
    await act("blockUndo", () => pg.click("#ed-undo"), S);
    // a controller: its window, the first card placed; dragged; Undo
    await act("addController", () => T.gallery("ctl"), S);
    await act("controllerDrag", () => T.dragSel(80, -40), S);
    await act("controllerUndo", () => pg.click("#ed-undo"), S);
    // a step: the Steps window, the first card applied on a thing chosen; Undo
    await T.clickThing("oq000000"); await pg.waitForTimeout(300);
    await act("addStep", () => T.gallery("steps"), S);
    await act("stepUndo", () => pg.click("#ed-undo"), S);
    S.slideKB = await pg.evaluate((id) => Math.round(JSON.stringify((JSON.parse(localStorage.getItem("portal.canvas")).slides || {})[id] || {}).length / 102.4) / 10, sid);
    S.canvasKB = await pg.evaluate(() => Math.round((localStorage.getItem("portal.canvas") || "").length / 102.4) / 10);
    await K.done(pg);
  }
  R.errors = o.errors.slice(0, 8);
  console.log(JSON.stringify(R));
  await browser.close();
})();
