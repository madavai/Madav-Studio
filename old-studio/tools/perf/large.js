// A large dashboard measured (observation 476, step SP1): how long the page cannot answer and how many passes over the rows are made as
// a dashboard of the example opens, at a tab click, opened again and at rest. The app as built (site/), the example as every browser is
// given it (site/example/), served from a local address in a browser without a window. The page frozen: the browser's own record of
// long tasks (every stretch over 50 ms in which the page cannot answer) from the click until the page has been quiet for 1.2 s. The
// passes over the rows: the engine's own count (`PORTAL.ledger.done.cube0`). The tiles drawn: the engines' own (`drawn()`), in all and
// in the click's own task (`now`, read in the task right after it). The story's tiles read from their figures: `figs0`
// (step SP1; the alerts read from figures, `alertRead`, left the code with step CL7). The boards drawn: the engines' own (`boards()`, step SP2), in all and of the dashboards that do not show (`unseen`:
// none since that step; a build made before it does not count them and says none of the two). Of the passes, how many ran down the
// columns (`cubeCols`) and how many answers were read from what this browser kept between visits (the books' `kept`), and at the end
// the browser opened again: a new page in the same profile, How to opened and two of its tabs (step SP3; a build made before it counts
// neither and says 0).
// At rest it is measured twice: right after a tab was clicked, and the five seconds after those (step SP4: what has no end alone is left).
// Going back to the home, the first time in the visit (`big.home`, step FX14): the summaries of a source worked out from its rows (`brief`), none.
// The seconds are this machine's; the counts hold anywhere. Never run by the unit tests (it takes minutes), but for `hold`:
//
//   node tools/perf/large.js [height] [dashboard] [middle dashboard]      prints a line a measure, then one JSON line
//   node tools/perf/large.js hold      How to as a measured case (step SP5): its counts alone, each held under its ceiling in budgets.json
//                                      (`big.*`), never a second; exits 1 when one is over. Run by tests/test_budgets.py (under a minute)
//
// Build first (python3 -m engine build). `height`: the window's height (900); where the home's cards of two small dashboards stand
// (in view or below the fold) changes when part of the work is paid (docs/briefs/OB476-analysis.md, part 3a), so it is said each time.
const path = require("path"), http = require("http"), fs = require("fs"), zlib = require("zlib");
const SITE = path.join(__dirname, "..", "..", "site");
const HOLD = process.argv[2] === "hold", H = +process.argv[2] || 900, BIG = process.argv[3] || "How to", MID = process.argv[4] || "Sales";
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html";
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  const h = { "Content-Type": /\.html$/.test(p) ? "text/html; charset=utf-8" : /\.js$/.test(p) ? "text/javascript" : /\.json$/.test(p) ? "application/json" : "application/octet-stream" }, b = fs.readFileSync(p);
  if (/gzip/.test(q.headers["accept-encoding"] || "") && !/\.gz$/.test(p)) { h["Content-Encoding"] = "gzip"; r.writeHead(200, h); return r.end(zlib.gzipSync(b, { level: 1 })); }
  r.writeHead(200, h); r.end(b);
});

server.listen(0, async () => {
  const URL0 = "http://localhost:" + server.address().port + "/index.html";
  const { chromium, open, WATCH } = require("./lib.js");
  const rows = []; let browser = null, bad = "";
  const CEIL = JSON.parse(fs.readFileSync(path.join(__dirname, "budgets.json"), "utf8")), steps = {}, over = [];
  // a step's counts held under its ceilings, and the work it is known to do read as done (as tools/perf/budget.js)
  const hold = (name, got) => { const c = CEIL.steps[name], said = {}; if (!c) { over.push(name + ": no ceiling"); return; } Object.keys(c).forEach((k) => { const v = got[k]; said[k] = v; if (!(v <= c[k])) over.push(name + ": " + k + " " + v + " > " + c[k]); }); (CEIL.works[name] || []).forEach((k) => { if (!(got[k] > 0)) over.push(name + ": " + k + " reads " + got[k] + ", where the step is known to do that work (it measures nothing)"); }); steps[name] = said; };
  const say = (name, m) => { rows.push(Object.assign({ what: name }, m)); console.error(name + ": frozen " + (m.frozen / 1000).toFixed(2) + " s in " + m.stretches + " (longest " + (m.longest / 1000).toFixed(2) + " s), passes " + m.passes + ", tiles drawn " + m.tiles + (m.now == null ? "" : " (" + m.now + " and " + m.passesNow + " passes in the click's task)") + (m.cols || m.kept ? ", by columns " + (m.cols || 0) + ", kept answers read " + (m.kept || 0) : "") + (m.figs ? ", tiles' figures read (figs0) " + m.figs : "") + (m.boards == null ? "" : ", boards drawn " + m.boards + (m.unseen ? " (" + m.unseen + " unseen)" : "")) + (m.note ? " · " + m.note : "")); };
  try {
    browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1600, height: H } }); let o = await open(browser, "laptop", { ctx }), pg = o.pg, cdp = o.cdp;
    const counts = () => pg.evaluate(() => { const L = PORTAL.kpiLive, d = (PORTAL.ledger && PORTAL.ledger.done) || {}; return { now: performance.now(), passes: d.cube0 || 0, cols: d.cubeCols || 0, kept: Object.keys((L && L.eng) || {}).reduce((n, k) => n + ((L.eng[k] && L.eng[k].sumsBook && L.eng[k].sumsBook().counts.kept) || 0), 0), figs: d.figs0 || 0, brief: d.brief || 0, tn: window.__tn, pn: window.__pn, tiles: Object.keys((L && L.eng) || {}).reduce((n, k) => n + (L.eng[k] && L.eng[k].drawn ? L.eng[k].drawn() : 0), 0), boards: Object.keys((L && L.eng) || {}).reduce((o, k) => { if (L.eng[k] && L.eng[k].boards) o[k] = L.eng[k].boards(); return o; }, {}) }; });
    const boards = (a, b, at) => { const k = Object.keys(b.boards); if (!k.length) return {}; const d = (x) => b.boards[x] - (a.boards[x] || 0); return { boards: k.reduce((n, x) => n + d(x), 0), unseen: k.filter((x) => x !== at).reduce((n, x) => n + d(x), 0) }; };
    const hash = () => pg.evaluate(() => location.hash.slice(1));
    // from now until the page has been quiet for 1.2 s (and what `ready` asks is there)
    const quiet = (ready, arg) => pg.evaluate(async ([rf, arg]) => {
      const ok = rf ? new Function("a", "return (" + rf + ")(a)") : null, t0 = performance.now();
      while (ok && performance.now() - t0 < 120000) { let y = false; try { y = ok(arg); } catch (e) {} if (y) break; await new Promise((r) => setTimeout(r, 50)); }
      const at = () => { const L = PORTAL.kpiLive, d = PORTAL.ledger.done; return [window.__lt.length, d.cube0, d.figs0].concat(Object.keys((L && L.eng) || {}).map((k) => (L.eng[k] && L.eng[k].drawn ? L.eng[k].drawn() : 0))).join(); };      // short pieces are no long task: what they count stands still too (step SP5)
      for (;;) { const n = at(); await new Promise((r) => setTimeout(r, 1200)); if (at() === n || performance.now() - t0 > 180000) break; }
    }, [ready ? ready.toString() : "", arg]);
    const measure = async (name, act, ready, arg, note) => {
      await pg.evaluate(() => { window.__tn = null; addEventListener("click", () => setTimeout(() => { const L = PORTAL.kpiLive; window.__tn = Object.keys((L && L.eng) || {}).reduce((n, k) => n + (L.eng[k] && L.eng[k].drawn ? L.eng[k].drawn() : 0), 0); window.__pn = (PORTAL.ledger.done || {}).cube0 || 0; }, 0), { capture: true, once: true }); });
      const a = await counts(); await act(); await quiet(ready, arg); const b = await counts();
      const lt = await pg.evaluate((t) => window.__lt.filter((x) => x[0] >= t), a.now);
      say(name, { frozen: Math.round(lt.reduce((s, x) => s + x[1], 0)), stretches: lt.length, longest: Math.round(lt.reduce((m, x) => Math.max(m, x[1]), 0)), passes: b.passes - a.passes, cols: b.cols - a.cols, kept: b.kept - a.kept, tiles: b.tiles - a.tiles, now: b.tn == null ? null : b.tn - a.tiles, passesNow: b.tn == null ? null : b.pn - a.passes, figs: b.figs - a.figs, brief: b.brief - a.brief, ...boards(a, b, await hash()), note: note || "" });
      const m = rows[rows.length - 1]; return { cube0: m.passes, byLines: m.passes - m.cols, tileDraw: m.tiles, tileNow: m.now, figs0: m.figs, brief: m.brief, boards: m.boards, unseen: m.unseen };
    };
    const homeReady = () => { const h = PORTAL.shell && PORTAL.shell.hosts && PORTAL.shell.hosts.home; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount && h.getBoundingClientRect().height > 50); };
    const pageReady = (id) => { const h = PORTAL.shell.hosts["page-" + id] || PORTAL.shell.hosts.sheet; return location.hash === "#page-" + id && !!(h && h.shadowRoot && h.shadowRoot.querySelector(".wg-grid > [data-wg], .wg-grid > [data-wl]")); };
    const idOf = (name) => pg.evaluate((n) => { const p = PORTAL.shell.pages.list().filter((x) => (x.title || x.name) === n)[0]; return p ? p.id : ""; }, name);
    // where the two small dashboards' cards stand on the home: in view, they have nine dashboards made ready as the app starts
    const cards = () => pg.evaluate(() => { const r = PORTAL.shell.hosts.home.shadowRoot, vh = innerHeight; return ["Executive overview", "Targets for 2027"].map((n) => { const a = Array.from(r.querySelectorAll("a[href^='#page-']")).filter((x) => (x.textContent || "").indexOf(n) === 0)[0]; return a ? (a.getBoundingClientRect().top < vh ? "in view" : "below the fold") : "none"; }).join(", "); });
    const openHome = (id) => pg.evaluate((id) => { const a = PORTAL.shell.hosts.home.shadowRoot.querySelector("a[href='#page-" + id + "']"); if (a) a.click(); else location.hash = "#page-" + id; }, id);
    const tab = (id, i) => pg.evaluate(([id, i]) => { const h = PORTAL.shell.hosts["page-" + id] || PORTAL.shell.hosts.sheet, t = h.shadowRoot.querySelectorAll(".wg-tabs [role=tab]"); if (t[i]) t[i].click(); return t.length; }, [id, i]);
    const tabReady = ([id, i]) => { const h = PORTAL.shell.hosts["page-" + id] || PORTAL.shell.hosts.sheet, t = h.shadowRoot.querySelectorAll(".wg-tabs [role=tab]"); return !!t[i] && t[i].getAttribute("aria-selected") === "true" && !!h.shadowRoot.querySelector(".wg-grid > [data-wg], .wg-grid > [data-wl]"); };
    const rest = async (name) => {
      await cdp.send("Performance.enable"); const g = async () => { const m = (await cdp.send("Performance.getMetrics")).metrics, v = (n) => (m.find((x) => x.name === n) || {}).value || 0; return { task: v("TaskDuration"), lay: v("LayoutCount"), sty: v("RecalcStyleCount") }; };
      const a = await g(); await pg.waitForTimeout(5000); const b = await g();
      rows.push({ what: name, busy: Math.round((b.task - a.task) * 1000), layouts: b.lay - a.lay, styles: b.sty - a.sty }); console.error(name + ": busy " + (b.task - a.task).toFixed(2) + " s of 5 s, " + (b.lay - a.lay) + " layouts, " + (b.sty - a.sty) + " style passes");
    };
    const start = async (name) => { const t = Date.now(); await pg.goto(URL0); await pg.waitForFunction(() => { try { const m = JSON.parse(localStorage.getItem("portal.example") || "null"); return !!(m && m.v) && !!(window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.list().length); } catch (e) { return false; } }, null, { timeout: 180000 }); await quiet(homeReady); const lt = await pg.evaluate(() => window.__lt), c = await counts();
      say(name, { frozen: Math.round(lt.reduce((s, x) => s + x[1], 0)), stretches: lt.length, longest: Math.round(lt.reduce((m, x) => Math.max(m, x[1]), 0)), passes: c.passes, cols: c.cols, kept: c.kept, tiles: c.tiles, ...boards({ boards: {} }, c, await hash()), note: "the two cards " + (await cards()) + " · " + Math.round((Date.now() - t) / 100) / 10 + " s by the clock" }); const u = boards({ boards: {} }, c, await hash()); return { cube0: c.passes, byLines: c.passes - c.cols, tileDraw: c.tiles, boards: u.boards }; };
    // How to as a measured case (step SP5; observation 476, cause 8): a first visit, a tab not seen and one seen, home and again, at rest once
    // what plays once has ended, a fresh load, the browser opened again
    const held = async () => {
      await pg.addInitScript(WATCH); hold("big.start", await start("A first visit"));
      const id = await idOf(BIG); if (!id) throw new Error("no dashboard named " + BIG);
      const click = async (name, i) => hold(name, await measure(name, () => tab(id, i), tabReady, [id, i])), opened = async (name) => hold(name, await measure(name, () => openHome(id), pageReady, id));
      await opened("big.first"); await click("big.tabNew", 1); await click("big.tabSeen", 0);
      hold("big.home", await measure("big.home", () => pg.evaluate(() => { location.hash = "#home"; }), homeReady)); await opened("big.again");
      await pg.waitForTimeout(5000); await cdp.send("Performance.enable");
      const g = async () => { const m = (await cdp.send("Performance.getMetrics")).metrics, v = (n) => m.find((x) => x.name === n).value; return { layouts: v("LayoutCount"), styles: v("RecalcStyleCount"), ...(await pg.evaluate(() => ({ frames: window.__st.raf, timers: window.__st.fired }))) }; };
      const a = await g(); await pg.waitForTimeout(3000); const b = await g(); hold("big.still", Object.keys(a).reduce((o, k) => { o[k] = b[k] - a[k]; return o; }, {}));
      hold("big.freshStart", await start("A fresh load")); await opened("big.fresh"); await click("big.freshTab", 1);
      const errs = o.errors; await pg.waitForTimeout(2500); await pg.close(); o = await open(browser, "laptop", { ctx }); pg = o.pg; cdp = o.cdp; o.errors.push(...errs);
      await start("The browser opened again"); await opened("big.reopened"); await click("big.reopenedTab", 1);
      if (o.errors.length) bad = "page errors: " + o.errors.slice(0, 3).join(" | ");
    };
    if (HOLD) await held(); else {

    // 1. a new browser profile: the example is given, the page opens again with it
    await start("The app's start, a new profile (the example given)");
    const big = await idOf(BIG), mid = await idOf(MID); if (!big) throw new Error("no dashboard named " + BIG);
    await measure("Opens " + BIG + " (a new profile)", () => openHome(big), pageReady, big, "the two cards " + (await cards()));
    const nt = await tab(big, 0);
    if (nt > 1) { await measure("Clicks a tab not seen yet", () => tab(big, 1), tabReady, [big, 1]); await measure("Clicks the tab seen before", () => tab(big, 0), tabReady, [big, 0]); await measure("Clicks the second tab again", () => tab(big, 1), tabReady, [big, 1]); await tab(big, 0); await quiet(); }
    await rest("Leaves " + BIG + " alone");
    await rest("Leaves " + BIG + " alone, five seconds more (what plays once has ended)");      // a notice's three pulses last 4.8 s (step SP4)
    await pg.evaluate(() => { location.hash = "#home"; }); await quiet(homeReady);
    await measure("Goes home and opens " + BIG + " again", () => openHome(big), pageReady, big);
    // 2. the other dashboards opened before (the home lists what was used last first), then a fresh load of the page
    const others = await pg.evaluate((b) => PORTAL.shell.pages.list().map((p) => [p.id, p.title || p.name]).filter((p) => p[0] !== b && ["Executive overview", "Targets for 2027"].indexOf(p[1]) < 0), big);
    for (const p of others) { await pg.evaluate((id) => { location.hash = "#page-" + id; }, p[0]); await quiet(pageReady, p[0]); }
    await pg.evaluate(() => { window.__lt.length = 0; });
    await start("The app's start after a fresh load, the other dashboards opened before");
    await measure("Opens " + BIG + " after a fresh load", () => openHome(big), pageReady, big, "the two cards " + (await cards()));
    if ((await tab(big, 0)) > 1) await measure("Clicks a tab (after a fresh load)", () => tab(big, 1), tabReady, [big, 1]);
    // 3. a middle dashboard with tabs, after a fresh load
    if (mid) {
      await start("The app's start after a fresh load (before " + MID + ")");
      await measure("Opens " + MID + " after a fresh load", () => openHome(mid), pageReady, mid, "the two cards " + (await cards()));
      if ((await tab(mid, 0)) > 1) { await measure("Clicks a tab of " + MID, () => tab(mid, 1), tabReady, [mid, 1]); await measure("Clicks its first tab again", () => tab(mid, 0), tabReady, [mid, 0]); }
    }
    // 4. the browser opened again (step SP3): the page shut, a new one in the same profile; what was kept between visits is all it has
    const errs = o.errors.slice(); await pg.waitForTimeout(2500); await pg.close(); o = await open(browser, "laptop", { ctx }); pg = o.pg; cdp = o.cdp;
    await start("The app's start, the browser opened again");
    await measure("Opens " + BIG + ", the browser opened again", () => openHome(big), pageReady, big, "the two cards " + (await cards()));
    if ((await tab(big, 0)) > 2) { await measure("Clicks a tab (the browser opened again)", () => tab(big, 1), tabReady, [big, 1]); await measure("Clicks a third tab (the browser opened again)", () => tab(big, 2), tabReady, [big, 2]); }
    if (errs.length || o.errors.length) bad = "page errors: " + errs.concat(o.errors).slice(0, 3).join(" | ");
    }
  } catch (x) { bad = "the run stopped: " + String(x && x.message || x).split("\n")[0]; }
  if (browser) await browser.close(); server.close();
  if (HOLD && bad) over.push(bad);
  console.log(JSON.stringify(HOLD ? { steps, over } : { height: H, rows, bad }));
  process.exit(bad || over.length ? 1 : 0);
});
