// Slide editing measured (observations 277, 278; docs/history/slide-editing-measured.md): the shared steps of slide.js.
// A presentation of 30 slides (the walkthrough's ten-slide deck brought in, then duplicated twice), one slide filled with n things,
// its editing screen opened; then each action timed to the next frame, with the page's own counters around it.
const { URL0, deck, SETTLE, open, homeReady } = require("./lib.js");
// counters laid in the page before it loads: what an action writes to storage, how much it turns into text, how often it reads sizes
const COUNT = () => {
  const C = window.__pf = { set: 0, setBytes: 0, get: 0, getBytes: 0, str: 0, strBytes: 0, parse: 0, parseBytes: 0, rect: 0 };
  const S = Storage.prototype, si = S.setItem, gi = S.getItem;
  S.setItem = function (k, v) { C.set++; C.setBytes += String(v).length; return si.call(this, k, v); };
  S.getItem = function (k) { const v = gi.call(this, k); C.get++; C.getBytes += v ? v.length : 0; if (window.__pfWhere && v && v.length > 2000) { const w = "get " + k + " " + (new Error().stack || "").split("\n").slice(2, 4).map((x) => (x.match(/at (\S+)/) || [])[1]).join(" < "); C.where[w] = (C.where[w] || 0) + v.length; } return v; };
  const js = JSON.stringify, jp = JSON.parse;
  // with window.__pfWhere set, where the text is made (the caller's line in the page), summed by caller
  C.where = {};
  const at = (n) => { const l = (new Error().stack || "").split("\n").slice(2, 2 + n).map((x) => (x.match(/at (\S+) .*:(\d+):\d+\)?$/) || [])[1] + ":" + ((x.match(/:(\d+):\d+\)?$/) || [])[1])).join(" < "); return l; };
  JSON.stringify = function () { const t = js.apply(JSON, arguments); C.str++; C.strBytes += t ? t.length : 0; if (window.__pfWhere && t && t.length > 2000) { const k = "str " + at(3); C.where[k] = (C.where[k] || 0) + t.length; } return t; };
  JSON.parse = function (t) { C.parse++; C.parseBytes += t ? String(t).length : 0; return jp.apply(JSON, arguments); };
  const gb = Element.prototype.getBoundingClientRect; Element.prototype.getBoundingClientRect = function () { C.rect++; return gb.call(this); };
};
// `opts`: as lib.js's `open` takes them (`dash`: the walk's own small dashboard given to the browser, step CL8)
async function start(browser, prof, opts) {
  const o = await open(browser, prof, opts); await o.pg.addInitScript(COUNT); return o;
}
// the deck brought in and made, then its slides duplicated twice: 30 slides. -> { deck id, slide ids }
async function deck30(pg) {
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  const b64 = require("fs").readFileSync(deck()).toString("base64");
  await pg.evaluate((b) => { const u = Uint8Array.from(atob(b), (c) => c.charCodeAt(0)); PORTAL.shell.decks.bring(new File([u], "Annual review.pptx"), null); }, b64);
  await (await pg.waitForSelector("#dk-pretty")).dispose(); await pg.click("#dk-pretty"); await (await pg.waitForSelector("#dk-make")).dispose(); await pg.click("#dk-make");
  await pg.waitForFunction(() => /^#slide-/.test(location.hash)); await pg.waitForTimeout(1500);
  // the presentation just made is the one whose slide shows (a browser may hold others: the walk's own, step CL8)
  const id = await pg.evaluate(() => { const s = location.hash.replace("#slide-", ""); return PORTAL.shell.decks.list().filter((d) => d.slides.indexOf(s) >= 0)[0].id; });
  for (let i = 0; i < 2; i++) await pg.evaluate((id) => { const D = PORTAL.shell.decks.list().filter((d) => d.id === id)[0]; PORTAL.shell.slides.ops.duplicate(D.slides.slice(0, 10).map((s) => "slide-" + s), "deck-" + D.id); }, id);
  await pg.waitForTimeout(800);
  return pg.evaluate((id) => { const D = PORTAL.shell.decks.list().filter((d) => d.id === id)[0]; return { id: D.id, slides: D.slides.slice() }; }, id);
}
// the slide's canvas written as the editing screen keeps it (portal.canvas), its own things replaced by `objs`
async function fill(pg, sid, objs) {
  await pg.evaluate(([sid, objs]) => { const c = JSON.parse(localStorage.getItem("portal.canvas")); const s = c.slides[sid] || { objs: [] };
    s.objs = (s.objs || []).filter((q) => q.of === "theme").concat(objs); c.slides[sid] = s; localStorage.setItem("portal.canvas", JSON.stringify(c)); }, [sid, objs]);
}
// the slide read, then its editing screen opened by the pencil (as the owner does); the time of the opening kept for lastOpen
async function edit(pg, sid) {
  await pg.evaluate((k) => { location.hash = "#slide-" + k; }, sid); await pg.waitForTimeout(1200);
  const t0 = await pg.evaluate(() => performance.now());
  await pg.evaluate(() => document.getElementById("portal-edit").click()); await (await pg.waitForSelector(".ed-o")).dispose(); pg.__open = await settle(pg, t0);
}
async function lastOpen(pg) { return pg.__open; }
async function done(pg) { await pg.evaluate(() => { const d = document.getElementById("ed-done"); if (d) d.click(); }); await pg.waitForTimeout(1200); }
// settled: no long task for 0.8 s; the slowest input from its event to the next frame, the long tasks, and the frames the page's clock missed
async function settle(pg, t0) {
  return pg.evaluate(async (t0) => {
    for (;;) { const n = window.__lt.length; await new Promise((r) => setTimeout(r, 800)); if (window.__lt.length === n) break; }
    const lts = window.__lt.filter((x) => x[0] >= t0), evs = (window.__ev || []).filter((x) => x[1] >= t0);
    const ends = lts.map((x) => x[0] + x[1]);
    return { input: Math.round(evs.filter((x) => x[3]).reduce((m, x) => Math.max(m, x[2]), 0)), anyEvent: Math.round(evs.reduce((m, x) => Math.max(m, x[2]), 0)),
      busy: Math.round(Math.max(0, ...ends) ? Math.max(...ends) - t0 : 0), longTasks: lts.length, longest: Math.round(lts.reduce((m, x) => Math.max(m, x[1]), 0)), blocking: Math.round(lts.reduce((s, x) => s + Math.max(0, x[1] - 50), 0)) };
  }, t0);
}
// the costliest functions of a CPU profile by their own time (ms), with where they stand in site/index.html (line:column)
function costly(profile, n) {
  const self = {}, byId = {}; profile.nodes.forEach((x) => { byId[x.id] = x; });
  const dt = profile.timeDeltas || []; const samples = profile.samples || [];
  samples.forEach((id, i) => { const x = byId[id]; const f = x.callFrame; const k = (f.functionName || "(anon)") + "@" + (f.url ? f.url.split("/").pop().split("#")[0] : "") + ":" + (f.lineNumber + 1) + ":" + (f.columnNumber + 1); self[k] = (self[k] || 0) + (dt[i] || 0) / 1000; });
  return Object.entries(self).filter((e) => !/^\((idle|program|garbage collector)\)/.test(e[0])).sort((a, b) => b[1] - a[1]).slice(0, n).map((e) => [e[0], Math.round(e[1] * 10) / 10])
    .concat([["(program)", Math.round((self[Object.keys(self).find((k) => /^\(program\)/.test(k))] || 0) * 10) / 10], ["(gc)", Math.round((self[Object.keys(self).find((k) => /^\(garbage/.test(k))] || 0) * 10) / 10]]);
}
// the gestures, by the screen's own controls
function tools(pg) {
  const box = (sel) => pg.evaluate((sel) => { const n = document.querySelector(sel); if (!n) return null; const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; }, sel);
  const thing = (id) => box('.ed-o[data-id="' + id + '"]');
  // a drag in 20 moves, the page's frame clock running: frames dropped = the frames the clock missed while the pointer moved
  async function dragAt(p, dx, dy) {
    await pg.evaluate(() => { window.__fr = []; window.__frOn = true; const f = (t) => { window.__fr.push(t); if (window.__frOn) requestAnimationFrame(f); }; requestAnimationFrame(f); });
    await pg.mouse.move(p[0], p[1]); await pg.mouse.down();
    const t0 = await pg.evaluate(() => performance.now());
    for (let i = 1; i <= 20; i++) await pg.mouse.move(p[0] + dx * i / 20, p[1] + dy * i / 20);
    const t1 = await pg.evaluate(() => performance.now());
    await pg.mouse.up();
    return pg.evaluate(([t0, t1]) => { window.__frOn = false; const fr = window.__fr.filter((t) => t >= t0 && t <= t1); let drop = 0, worst = 0; for (let i = 1; i < fr.length; i++) { const d = fr[i] - fr[i - 1]; worst = Math.max(worst, d); drop += Math.max(0, Math.round(d / 16.67) - 1); }
      const mv = (window.__ev || []).filter((x) => x[0] === "pointermove" && x[1] >= t0 && x[1] <= t1);
      return { dragMs: Math.round(t1 - t0), frames: fr.length, dropped: drop, worstFrame: Math.round(worst), fps: Math.round(fr.length / ((t1 - t0) / 1000)), slowMoves: mv.length, worstMove: Math.round(mv.reduce((m, x) => Math.max(m, x[2]), 0)) }; }, [t0, t1]);
  }
  return {
    async clickThing(id) { const p = await thing(id); if (!p) throw new Error("no thing " + id); await pg.mouse.click(p[0] - p[2] / 4, p[1]); },
    async drag(id, dx, dy) { const p = await thing(id); if (!p) throw new Error("no thing " + id); return dragAt([p[0] - p[2] / 4, p[1]], dx, dy); },
    async dragSel(dx, dy) { const p = await box(".ed-o.on, .ed-sel, .ed-o[aria-selected=true]") || await pg.evaluate(() => { const f = document.querySelector(".ed-h-se"); if (!f) return null; const r = f.parentNode.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width, r.height]; }); if (!p) throw new Error("nothing chosen"); return dragAt([p[0], p[1]], dx, dy); },
    async resize(h, dx, dy) { const p = await box(".ed-h-" + h); if (!p) throw new Error("no handle"); return dragAt(p, dx, dy); },
    async pane(field, btn) { const ok = await pg.evaluate(([f, b]) => { const x = document.querySelector(f); if (!x) return false; const m = x.parentElement.querySelector(b) || x.closest(".pn-row").querySelector(b); if (!m) return false; m.click(); return true; }, [field, btn]); if (!ok) throw new Error("no " + field); },
    async type(id, words) { const p = await thing(id); await pg.mouse.click(p[0], p[1]); await pg.waitForTimeout(250); await pg.mouse.dblclick(p[0], p[1]); await pg.waitForTimeout(250); await pg.keyboard.press("End"); await pg.keyboard.type(words, { delay: 60 }); },
    async grow() { const ok = await pg.evaluate(() => { const b = document.querySelector(".ed-gplus"); if (!b) return false; b.click(); return true; }); if (!ok) throw new Error("no plus"); },
    async chip(k) { await pg.click("#ed-tool-" + k); },
    async cell(words) { await pg.keyboard.press("Enter"); await pg.waitForTimeout(200); await pg.keyboard.type(words, { delay: 60 }); },
    async block() { await pg.click("#ed-tool-blk"); await (await pg.waitForSelector("#ed-blk-win [data-bk]")).dispose(); await pg.click('#ed-blk-win [data-bk="race"]'); await pg.click("#ed-blk-make"); await pg.waitForTimeout(1500);
      await pg.evaluate(() => { const hs = [document].concat([...document.querySelectorAll("*")].map((n) => n.shadowRoot).filter(Boolean)); for (const h of hs) { const b = h.querySelector(".pz-back #wg-ok"); if (b) { b.click(); return; } } }); },
    async gallery(k) { await pg.click("#ed-tool-" + k); await (await pg.waitForSelector("#ed-sg-make")).dispose(); await pg.waitForTimeout(400);
      const ok = await pg.evaluate(() => { const w = document.getElementById("ed-sg-make").closest("[role=dialog]") || document; const c = w.querySelector("[data-key]"); if (!c) return false; c.click(); return true; }); if (!ok) throw new Error("no card");
      await pg.waitForTimeout(200); await pg.click("#ed-sg-make"); },
  };
}
module.exports = { start, deck30, COUNT, fill, edit, lastOpen, done, settle, costly, tools };
