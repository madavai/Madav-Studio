// Slide editing measured, the closer looks (docs/history/slide-editing-measured.md): typing key by key in a text and in a table's cell,
// a connector grown between two shapes and one of them moved, and a living block on the slide while ANOTHER thing is changed (what the
// block costs a slide whatever is chosen); then the slide with its block read and presented.
//   node tools/perf/slide-focus.js [laptop|slow]
const { chromium } = require("./lib.js");
const K = require("./slidekit.js");
const prof = process.argv[2] || "laptop";
(async () => {
  const browser = await chromium.launch(); const o = await K.start(browser, prof); const { pg } = o; const R = { profile: prof };
  const D = await K.deck30(pg); const sid = D.slides[1];
  const objs = []; for (let i = 0; i < 10; i++) objs.push(i % 3 === 1 ? { id: "oq" + String(i).padStart(6, "0"), k: "text", x: 0.4 + (i % 8) * 1.15, y: 1.4 + Math.floor(i / 8) * 1.5, w: 1.05, h: 0.6, paras: [{ t: "Item " + i }] } : { id: "oq" + String(i).padStart(6, "0"), k: "shape", p: "rect", x: 0.4 + (i % 8) * 1.15, y: 1.4 + Math.floor(i / 8) * 1.5, w: 1.05, h: 0.6, t: "S" + i });
  objs.push({ id: "oqzz0000", k: "shape", p: "rect", x: 0.3, y: 4.9, w: 0.8, h: 0.4, t: "Z" });      // a shape the block never lands on
  await K.fill(pg, sid, objs); await K.edit(pg, sid); const T = K.tools(pg);
  const keys = async (words) => { const t0 = await pg.evaluate(() => performance.now()); await pg.keyboard.type(words, { delay: 80 }); await pg.waitForTimeout(900);
    return pg.evaluate((t0) => { const ev = (window.__ev || []).filter((x) => x[1] >= t0 && (x[0] === "keydown" || x[0] === "keypress" || x[0] === "input" || x[0] === "beforeinput")); const by = {}; ev.forEach((x) => { by[x[3] || x[1]] = Math.max(by[x[3] || x[1]] || 0, x[2]); }); const v = Object.values(by).sort((a, b) => a - b);
      const lts = window.__lt.filter((x) => x[0] >= t0); return { keys: v.length, median: v.length ? Math.round(v[Math.floor(v.length / 2)]) : 0, worst: Math.round(v[v.length - 1] || 0), over50: v.filter((x) => x > 50).length, longTasks: lts.length, longest: Math.round(lts.reduce((m, x) => Math.max(m, x[1]), 0)) }; }, t0); };
  // 1. typing in a text box, key by key (keys over 16 ms are counted by the browser; the rest are fast)
  const p = await pg.evaluate(() => { const r = document.querySelector('.ed-o[data-id="oq000001"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await pg.mouse.click(p[0], p[1]); await pg.waitForTimeout(300); await pg.mouse.dblclick(p[0], p[1]); await pg.waitForTimeout(300); await pg.keyboard.press("End");
  R.typeText = await keys(" and the figures for the next quarter"); console.error(prof, "typeText", JSON.stringify(R.typeText));
  await pg.keyboard.press("Escape"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(400);
  // 2. a table: placed, its first cell typed key by key
  await pg.click("#ed-tool-table"); await pg.waitForTimeout(1200); await pg.keyboard.press("Enter"); await pg.waitForTimeout(300);
  R.typeCell = await keys("Revenue in the north"); console.error(prof, "typeCell", JSON.stringify(R.typeCell));
  await pg.keyboard.press("Escape"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(400);
  // 3. a connector: the shape chosen, its plus pressed (a shape grown and a line joined to both), then the first shape nudged (the line follows)
  await T.clickThing("oq000000"); await pg.waitForTimeout(500);
  R.plus = await pg.evaluate(() => document.querySelectorAll(".ed-gplus").length);
  const n0 = await pg.evaluate(() => document.querySelectorAll(".ed-o").length);
  const g = await pg.evaluate(() => { const b = document.querySelector('.ed-gplus[data-side="b"]') || document.querySelector(".ed-gplus"); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  const act = async (name, fn) => { await pg.waitForTimeout(300); const t0 = await pg.evaluate(() => performance.now()); const x = await fn(); R[name] = Object.assign(await K.settle(pg, t0), x || {}); console.error(prof, name, JSON.stringify(R[name])); };
  if (g) await act("growConnector", () => pg.mouse.click(g[0], g[1]));
  R.grown = (await pg.evaluate(() => document.querySelectorAll(".ed-o").length)) - n0;
  await T.clickThing("oq000000"); await pg.waitForTimeout(400);
  await act("joinedNudge", () => pg.keyboard.press("ArrowDown"));
  await act("joinedDrag", () => T.drag("oq000000", 0, 60));
  // 4. a living block placed, then ANOTHER thing chosen and nudged: the block is drawn again with the slide on every change
  await T.block(); await pg.waitForTimeout(4000);
  R.blockChosen = await pg.evaluate(() => (document.querySelector(".ed-hn") || {}).textContent);
  await act("blockNudge", () => pg.keyboard.press("ArrowRight"));
  await act("blockUndo", () => pg.click("#ed-undo"));
  await T.clickThing("oqzz0000"); await pg.waitForTimeout(3000);
  R.otherChosen = await pg.evaluate(() => (document.querySelector(".ed-hn") || {}).textContent);
  await act("otherNudgeWithBlock", () => pg.keyboard.press("ArrowRight"));
  await act("otherUndoWithBlock", () => pg.click("#ed-undo"));
  await pg.mouse.dblclick(...(await pg.evaluate(() => { const r = document.querySelector('.ed-o[data-id="oqzz0000"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }))); await pg.waitForTimeout(1500); await pg.keyboard.press("End");
  R.typeTextWithBlock = await keys(" more words"); console.error(prof, "typeTextWithBlock", JSON.stringify(R.typeTextWithBlock));
  await pg.keyboard.press("Escape"); await pg.keyboard.press("Escape"); await pg.waitForTimeout(3000);
  // 5. the slide with its block read (the editing screen shut) and presented, next slide and back
  await act("doneWithBlock", () => pg.click("#ed-done"));
  await act("presentWithBlock", () => pg.evaluate((k) => PORTAL.shell.present.deck(k, k[1]), D.slides.map((s) => "slide-" + s)));
  await act("nextFromBlock", () => pg.keyboard.press("ArrowRight"));
  await act("backToBlock", () => pg.keyboard.press("ArrowLeft"));
  R.errors = o.errors.slice(0, 5);
  console.log(JSON.stringify(R)); await browser.close();
})();
