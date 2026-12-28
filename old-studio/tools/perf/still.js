// The budgets of plan steps PF7 and PF8 (the deep review's P10, P12, P13, P14; D7): counts, never times. On the built page it counts
//   still.dashboard   a dashboard at rest: the frames asked for and the timers fired in three seconds (nothing moves there)
//   still.homeBack    a return to the home from a dashboard: whether the home was drawn again (`redrawn`) and the data read (`parsedKB`)
//   leak.editor       a slide's editing screen opened and shut: the elements, listeners and timers left a round (`nodes`, `listeners`, `timers`)
//   leak.dashedit     a dashboard's editing screen opened and shut, the same
//   leak.gallery      the Steps window opened and shut on the editing screen, the same
//   style.views       the home and two dashboards drawn: the stylesheet text copied into roots (`styleKB`) and the sheets parsed for them (`sheets`)
// and holds each under its ceiling in tools/perf/budgets.json (`steps`). A gesture is done three times first (what is made once is kept).
//
//   node tools/perf/still.js            prints one JSON line; exits 1 when a count is over its ceiling
//
// Since step CL8 (the built-in pages left the code) the dashboard is the walk's own small one, "Walk sales", and the second of
// `style.views` the one beside it, "Walk hours" (tools/walkdash.js; lib.js `WD`, `open(..., { dash: 2 })`): Chargeback and People before.
// Both are dashboards made from a file, drawn in the one host `sheet`, where the two pages each had a host of its own.
// Build first (python3 -m engine build). It serves the test page itself on a free port. Run by tests/test_budgets.py.
const path = require("path"), http = require("http"), fs = require("fs");
const ROOT = path.join(__dirname, "..", "..");
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const SITE = path.dirname(require("../testpage.js").file()), p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : /\.js$/.test(p) ? "text/javascript" : /\.json$/.test(p) ? "application/json" : "application/octet-stream" }); r.end(fs.readFileSync(p));
});

server.listen(0, async () => {
  process.env.PERF_URL = "http://localhost:" + server.address().port + "/index.html";
  const { URL0, chromium, SETTLE, homeReady, dashReady, WD, heap, WATCH } = require("./lib.js");
  const K = require("./slidekit.js");
  const CEIL = JSON.parse(fs.readFileSync(path.join(__dirname, "budgets.json"), "utf8"));
  const R = { steps: {}, over: [] }; let browser = null;
  const hold = (name, got) => { const c = CEIL.steps[name] || {}, said = {}; Object.keys(c).forEach((k) => { const v = got[k] || 0; said[k] = v; if (v > c[k]) R.over.push(name + ": " + k + " " + v + " > " + c[k]); }); R.steps[name] = said; console.error(name, JSON.stringify(got)); };
  try {
    browser = await chromium.launch(); const o = await K.start(browser, "laptop", { dash: 2 }); const { pg, cdp } = o; await pg.addInitScript(WATCH);
    const wait = (ms) => pg.waitForTimeout(ms), st = () => pg.evaluate(() => ({ raf: window.__st.raf, fired: window.__st.fired, parse: window.__st.parse, alive: Object.keys(window.__st.alive).length }));
    const go = async (k) => { const t = await pg.evaluate((k) => { const t = performance.now(); location.hash = "#" + k; return t; }, k); await SETTLE(pg, t, k === "home" ? homeReady : dashReady(k)); };
    await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady); await wait(1500);
    // the home and two dashboards: the stylesheet text in roots, and the sheets parsed for them
    await go(WD.key); await go(WD.more); await go("home"); await wait(800);
    hold("style.views", await pg.evaluate(() => { let b = 0; const s = new Set(); const walk = (r) => { if (r !== document) r.querySelectorAll("style").forEach((x) => { b += x.textContent.length; }); (r.adoptedStyleSheets || []).forEach((x) => s.add(x)); r.querySelectorAll("*").forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); }); }; walk(document); return { styleKB: Math.ceil(b / 1024), sheets: s.size }; }));
    // a dashboard at rest
    await go(WD.key); await wait(2500); let a = await st(); await wait(3000); let b = await st();
    hold("still.dashboard", { frames: b.raf - a.raf, timers: b.fired - a.fired });
    // back to the home: drawn again or not, the data read
    await go("home"); await wait(1500); await pg.evaluate(() => { const h = PORTAL.shell.hosts.home.shadowRoot.getElementById("app"); h.firstChild.__pfMark = 1; });
    await go(WD.key); await wait(800); a = await st(); await go("home"); b = await st();
    hold("still.homeBack", { redrawn: await pg.evaluate(() => PORTAL.shell.hosts.home.shadowRoot.getElementById("app").firstChild.__pfMark ? 0 : 1), parsedKB: Math.ceil((b.parse - a.parse) / 1024) });
    // what a gesture leaves behind: three rounds first, then six, the garbage collected before and after
    async function leak(name, round) {
      for (let i = 0; i < 3; i++) await round(i);
      await wait(6000); const h0 = await heap(cdp), s0 = await st();      // a card's loop stops within three of its beats off the page
      for (let i = 0; i < 6; i++) await round(i);
      await wait(6000); const h1 = await heap(cdp), s1 = await st();
      hold(name, { nodes: Math.round((h1.nodes - h0.nodes) / 6), listeners: Math.round((h1.listeners - h0.listeners) / 6), timers: s1.alive - s0.alive });
    }
    await go(WD.key);
    await leak("leak.dashedit", async () => { await pg.evaluate(() => document.getElementById("portal-edit").click()); await (await pg.waitForSelector("#ed-done")).dispose(); await wait(350); await pg.click("#ed-done"); await wait(350); });
    const D = await K.deck30(pg), sid = D.slides[1];
    await K.fill(pg, sid, [{ id: "oq000000", k: "shape", p: "rect", x: 0.5, y: 1.5, w: 2, h: 1, t: "A shape" }, { id: "oq000001", k: "text", x: 3, y: 1.5, w: 3, h: 1, paras: [{ t: "Some words" }] }]);
    await pg.evaluate((k) => { location.hash = "#slide-" + k; }, sid); await wait(1200);
    await leak("leak.editor", async () => { await K.edit(pg, sid); await wait(150); await K.done(pg); });
    await K.edit(pg, sid);
    await leak("leak.gallery", async () => { await pg.click("#ed-tool-steps"); await (await pg.waitForSelector("#ed-sg-make")).dispose(); await wait(250); await pg.keyboard.press("Escape"); await wait(250); });
    R.errors = o.errors.slice(0, 8);
  } catch (x) { R.over.push("the run stopped: " + String(x && x.message || x).split("\n")[0]); }
  if (browser) await browser.close(); server.close();
  console.log(JSON.stringify(R)); process.exit(R.over.length ? 1 : 0);
});
