// A file's data source edited as a sheet (step DA4c1): the times of Edit the data and of Save on a draft of 4,999 rows by 200 columns
// (the sheet's limit, PORTAL.cells.LIMIT, with its row of headings), in the walk's browser. A made-up file is brought in as a data
// source by itself, as a person does (New data source, Upload); then Edit the data is pressed (`openMs`: until the sheet can
// be typed in; it is the sheet the page already shows, step TE2d), one cell is changed and Save is pressed (`saveMs`: until the page
// says what was changed). `openLongestMs` and `saveLongestMs`: the longest the screen waited for its turn meanwhile.
//
//   node tools/perf/draft.js [rows [cols]]        prints one JSON line
//
// Build first (python3 -m engine build --test). It serves the built page itself (tools/whole.js), as the walk does. Never run by the unit tests.
const { chromium } = require("playwright");
const raw = require("../whole.js").whole(require("../testpage.js").file());
const ROWS = +process.argv[2] || 4999, COLS = +process.argv[3] || 200;
(async () => {
  const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } }), page = await ctx.newPage();
  await ctx.addInitScript(() => { window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
  await page.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await page.goto("https://portal.test/index.html#home"); await page.waitForTimeout(2500);
  const head = []; for (let c = 0; c < COLS; c++) head.push(c ? (c % 4 ? "Figure " + c : "Group " + c) : "Id");
  const lines = [head.join(",")]; for (let i = 0; i < ROWS; i++) { const r = ["r" + i]; for (let c = 1; c < COLS; c++) r.push(c % 4 ? (i * c) % 997 : "g" + ((i + c) % 9)); lines.push(r.join(",")); }
  await page.evaluate(() => PORTAL.shell.pages.bringSource()); await page.waitForTimeout(600); await page.click("#br-choose"); await page.waitForSelector("#bi-file", { state: "attached" });
  await page.setInputFiles("#bi-file", { name: "draft.csv", mimeType: "text/csv", buffer: Buffer.from(lines.join("\n")) }); await page.waitForSelector(".br-col", { timeout: 300000 }); await page.waitForTimeout(500);
  await page.click("#page-make"); await page.waitForFunction(() => /^#data-/.test(location.hash), null, { timeout: 300000 }); await page.waitForTimeout(3000);
  const timed = (fn) => page.evaluate(async (f) => {
    const r = PORTAL.shell.hosts.data.shadowRoot; let longest = 0, last = performance.now(), on = true; const beat = () => { const t = performance.now(); longest = Math.max(longest, t - last); last = t; if (on) requestAnimationFrame(beat); }; requestAnimationFrame(beat);
    const t0 = performance.now(); await (new Function("r", "return (" + f + ")(r)"))(r); const t1 = performance.now(); await new Promise((g) => requestAnimationFrame(() => requestAnimationFrame(g))); on = false;
    return [Math.round(t1 - t0), Math.round(longest)];
  }, fn.toString());
  const until = "(q) => new Promise((done) => { (function look() { if (r.querySelector(q)) done(); else setTimeout(look, 10); })(); })";
  const open = await timed(new Function("r", "r.getElementById('ds-figures').click(); return (" + until + ")('#ds-edit #ds-fig-grid');"));
  await page.evaluate(() => { const i = PORTAL.shell.hosts.data.shadowRoot.querySelector('#ds-fig-grid [data-r="1"][data-c="1"]'); i.value = "changed"; i.dispatchEvent(new Event("input", { bubbles: true })); });
  const save = await timed(new Function("r", "r.getElementById('ds-fig-save').click(); return (" + until + ")('#ds-said');"));
  const said = await page.evaluate(() => PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-said").textContent.split(".")[0]);
  console.log(JSON.stringify({ rows: ROWS, cols: COLS, openMs: open[0], openLongestMs: open[1], saveMs: save[0], saveLongestMs: save[1], said: said }));
  await browser.close();
})();
