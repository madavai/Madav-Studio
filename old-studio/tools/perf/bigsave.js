// Save and Copy of a large data source, held by counts (step HF8, the points F455 and F456; the owner, 24 December 2026, of his own list of 93,781 rows: "[The app] can't make
// a copy. It's not fast. It takes some time." and "saving a datasource takes a long time too"). A made-up list of sales of 93,781 rows by 20 columns (tools/perf/sales-file.js)
// is brought in as a person does; Copy… is pressed and A free sheet made; then on the first one a cell is changed and Save pressed. Held under the ceilings of
// tools/perf/budgets.json (`data.copyBig`, `data.saveBig`):
//   cellRule   how many times the reader worked a cell's rule out (PORTAL.ledger.done, also of what the reading worker did): about one a cell, where it was about thirty
//   readHere   a large text read on the page's own thread, where the page stands still meanwhile: none
//   partGet    parts of the source read back from the store: none
// and, with no ceiling in the file because they must not fall: `said`, how many different words and per cents the page said while it worked (five at least), and for Save
// `moved`, that the sheet scrolled while the save worked. The seconds and the longest wait of the screen are printed beside them and held by nothing (they are the machine's).
//
//   node tools/perf/bigsave.js [rows] [laptop|slow]     prints one JSON line: { steps, over, seconds }; exit 1 where a count is over
//
// Build first (python3 -m engine build --test is made by itself when stale). Run by tests/test_budgets.py at 93,781 rows (about a minute and a half).
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const raw = require("../whole.js").whole(require("../testpage.js").file()), F = require("./sales-file.js");
const ROWS = +process.argv[2] || 93781, SLOW = process.argv[3] === "slow", CEIL = JSON.parse(fs.readFileSync(path.join(__dirname, "budgets.json"), "utf8"));
const KNOWN = ["cellRule", "cellAsk", "readHere", "partGet", "partPut"];
(async () => {
  const R = { rows: ROWS, cols: F.HEAD.length, steps: {}, seconds: {}, over: [] }, browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }), pg = await ctx.newPage(); pg.setDefaultTimeout(900000);
    await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
    await pg.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await pg.goto("https://portal.test/index.html#home"); await pg.waitForTimeout(2500);
    await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(600); await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" });
    await pg.setInputFiles("#bi-file", { name: "Sales.csv", mimeType: "text/csv", buffer: Buffer.from(F.csv(ROWS)) });
    await pg.waitForFunction(() => { const b = document.querySelector(".br-card #page-make"); return !!b && !b.disabled && !!document.querySelector(".br-card .br-col"); });
    await pg.click("#page-make"); await pg.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector(".br-card")); await pg.waitForTimeout(3000);
    const id = (await pg.evaluate(() => location.hash)).slice(6);
    if (SLOW) await (await ctx.newCDPSession(pg)).send("Emulation.setCPUThrottlingRate", { rate: 4 });
    // one act: the ledger's counts and what the page said from the press until `ready` holds; `while_` is done once the page says it works
    const act = async (name, press, line, ready, while_) => {
      await pg.evaluate((q) => { const W = window.__w = { said: [], gap: 0, on: true, t: performance.now(), d0: Object.assign({}, PORTAL.ledger.done) }; let last = W.t;
        const beat = () => { const t = performance.now(); W.gap = Math.max(W.gap, t - last); last = t; const m = (new Function("return (" + q + ")()"))(); if (m && W.said[W.said.length - 1] !== m) W.said.push(m); if (W.on) requestAnimationFrame(beat); }; requestAnimationFrame(beat); }, line.toString());
      await press(); const more = while_ ? await while_() : null;
      await pg.waitForFunction(ready, id); await pg.waitForTimeout(800);
      const got = await pg.evaluate(() => { const W = window.__w, d = PORTAL.ledger.done, out = { said: W.said.filter((x, i, l) => l.indexOf(x) === i).length, ms: Math.round(performance.now() - W.t - 800), gap: Math.round(W.gap), did: {} }; W.on = false; Object.keys(d).forEach((k) => { out.did[k] = d[k] - (W.d0[k] || 0); }); return out; });
      const c = CEIL.steps[name] || {}, said = {};
      Object.keys(c).forEach((k) => { if (KNOWN.indexOf(k) < 0) { R.over.push(name + ": " + k + " is counted by nothing"); return; } const v = got.did[k] || 0; said[k] = v; if (v > c[k]) R.over.push(name + ": " + k + " " + v + " > " + c[k]); });
      ((CEIL.works || {})[name] || []).forEach((k) => { if (!(got.did[k] > 0)) R.over.push(name + ": " + k + " reads " + (got.did[k] || 0) + ", where the step is known to do that work (it measures nothing)"); });
      said.said = got.said; if (got.said < 5) R.over.push(name + ": the page said " + got.said + " different things while it worked, where it says how far it is (five at least)");
      if (more) Object.assign(said, more); R.steps[name] = said; R.seconds[name] = { total: +(got.ms / 1000).toFixed(1), longestWait: +(got.gap / 1000).toFixed(1) }; console.error(name, JSON.stringify(said), JSON.stringify(R.seconds[name]));
    };
    // Copy…, A free sheet, Make the copy: the window says the step and how far; it ends on the copy's own page with every row
    await pg.click("#ds-copy"); await pg.waitForSelector("#cp-go"); await pg.click("#cp-as button:nth-of-type(1)"); await pg.waitForTimeout(300);
    await act("data.copyBig", () => pg.click("#cp-go"), () => { const b = document.getElementById("cp-go"), m = document.querySelector(".mt-card .mt-msg"); return b && b.disabled && m ? b.textContent + " | " + m.textContent : ""; },
      (from) => /^#data-/.test(location.hash) && location.hash !== "#data-" + from && !document.getElementById("cp-go") && !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid input[data-r]"));
    const copy = await pg.evaluate((n) => { const d = PORTAL.shell.pages.data(location.hash.slice(6)); return { rows: d.rows.length, typed: (d.typed || []).length, cols: d.cols.length, want: n }; }, ROWS);
    if (copy.rows !== ROWS || copy.typed !== ROWS + 1 || copy.cols !== F.HEAD.length) R.over.push("data.copyBig: the copy holds " + JSON.stringify(copy));
    // Save: back on the first one, Edit, one figure changed, Save; meanwhile the sheet is scrolled by its wheel
    await pg.evaluate((i) => { location.hash = "#data-" + i; }, id); await pg.waitForTimeout(3000);
    await pg.click("#ds-figures"); await pg.waitForFunction(() => { const b = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-save"); return b && !b.disabled; }); await pg.waitForTimeout(1500);
    await (await pg.$('#ds-fig-grid [data-r="3"][data-c="9"]')).click(); await pg.keyboard.type("17"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(600);
    await act("data.saveBig", () => pg.click("#ds-fig-save"), () => { const m = PORTAL.shell.hosts.data.shadowRoot.querySelector(".ds-fig-msg"); return m ? m.textContent : ""; },
      () => { const r = PORTAL.shell.hosts.data.shadowRoot; return !!r.getElementById("ds-said") && !r.getElementById("ds-fig-save"); },
      async () => {
        await pg.waitForFunction(() => /%/.test((PORTAL.shell.hosts.data.shadowRoot.querySelector(".ds-fig-msg") || {}).textContent || ""));
        const box = await (await pg.$("#ds-fig-grid .gd-esc")).boundingBox(), top = () => pg.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid .gd-esc").scrollTop), t0 = await top();
        await pg.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await pg.mouse.wheel(0, 900); await pg.waitForTimeout(250); const t1 = await top();
        await pg.keyboard.type("999"); await pg.waitForTimeout(100);      // typed while it saves: it goes nowhere
        const still = await pg.evaluate(() => !PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-said"));
        if (still && !(t1 > t0)) R.over.push("data.saveBig: the sheet did not scroll while the save worked");
        return { moved: t1 > t0 ? 1 : 0 };
      });
    const kept = await pg.evaluate((i) => { const d = PORTAL.shell.pages.data(i), t = d.typed || []; return { rows: d.rows.length, cell: t[3] ? t[3][9] : null, typed: JSON.stringify(t.slice(1, 6)).indexOf("999") >= 0 }; }, id);
    if (kept.rows !== ROWS || kept.cell !== "17" || kept.typed) R.over.push("data.saveBig: what was kept is " + JSON.stringify(kept));
  } catch (e) { R.over.push("stopped: " + String((e && e.message) || e).split("\n")[0].slice(0, 300)); }
  await browser.close(); console.log(JSON.stringify(R)); process.exit(R.over.length ? 1 : 0);
})();
