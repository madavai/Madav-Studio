// Save shut half way: the page loaded again while the save works -> the record kept is the one of before, whole
const path = require("path"), crypto = require("crypto"); const { chromium } = require("playwright");
const SITE = process.argv[2], FILE = process.argv[3], AFTER = +process.argv[4] || 3000, raw = require(path.resolve(__dirname, "../../../tools/whole.js")).whole(path.join(SITE, "index.html"));
const h = (t) => crypto.createHash("sha1").update(t).digest("hex").slice(0, 12);
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), pg = await ctx.newPage(); pg.setDefaultTimeout(240000);
  await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
  await pg.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await pg.goto("https://portal.test/index.html#home"); await pg.waitForTimeout(2500);
  const rec = (id) => pg.evaluate(async (id) => { const all = await PORTAL.ingest.kept("page:" + id); return JSON.stringify(all && all.data || null); }, id);
  await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(600); await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" }); await pg.setInputFiles("#bi-file", FILE);
  await pg.waitForSelector("#page-make:not([disabled])"); await pg.waitForTimeout(500); await pg.click("#page-make"); await pg.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector(".br-card, #page-make")); await pg.waitForTimeout(2500);
  const id = (await pg.evaluate(() => location.hash)).slice(6), r0 = await rec(id);
  await pg.click("#ds-figures"); await pg.waitForTimeout(2000); await (await pg.$('#ds-fig-grid [data-r="3"][data-c="9"]')).click(); await pg.keyboard.type("17"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(500);
  await pg.click("#ds-fig-save"); await pg.waitForTimeout(AFTER); const line = await pg.evaluate(() => (PORTAL.shell.hosts.data.shadowRoot.querySelector(".ds-fig-msg") || {}).textContent || "(saved already)");
  await pg.reload(); await pg.waitForTimeout(6000);
  const r1 = await rec(id), page = await pg.evaluate(() => { const r = PORTAL.shell.hosts.data.shadowRoot; return { hash: location.hash, line: ((r.getElementById("ds-unsaved") || {}).textContent || "").slice(0, 120), rows: r.querySelectorAll("#ds-fig-grid input[data-r]").length > 0 }; });
  console.log(JSON.stringify({ shutAt: line.slice(0, 60), before: h(r0), after: h(r1), whole: r0 === r1, page })); await b.close();
})();
