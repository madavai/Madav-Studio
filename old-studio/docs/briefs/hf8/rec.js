// node rec.js <site dir> <file> -> a print of what the app keeps after: the file brought in; Copy (as A free sheet where the window offers it); one cell changed and Save
const path = require("path"), fs = require("fs"), crypto = require("crypto"); const { chromium } = require("playwright");
const SITE = process.argv[2], FILE = process.argv[3], raw = require(path.resolve(__dirname, "../../../tools/whole.js")).whole(path.join(SITE, "index.html"));
const h = (t) => crypto.createHash("sha1").update(t).digest("hex").slice(0, 12);
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), pg = await ctx.newPage(); pg.setDefaultTimeout(240000); const out = { file: path.basename(FILE) };
  await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
  await pg.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await pg.goto("https://portal.test/index.html#home"); await pg.waitForTimeout(2500);
  const rec = (id) => pg.evaluate(async (id) => { const all = await PORTAL.ingest.kept("page:" + id), d = JSON.parse(JSON.stringify(all && all.data || null)); if (!d) return "none"; if (d.source) { delete d.source.loaded; } delete d.title; return JSON.stringify(d); }, id);
  try {
    await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(600); await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" }); await pg.setInputFiles("#bi-file", FILE);
    await pg.waitForSelector("#page-make:not([disabled])"); await pg.waitForTimeout(500); await pg.click("#page-make"); await pg.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector(".br-card, #page-make")); await pg.waitForTimeout(2500);
    const id = (await pg.evaluate(() => location.hash)).slice(6); const r0 = await rec(id); out.brought = h(r0); out.rows = JSON.parse(r0).rows ? JSON.parse(r0).rows.length : 0;
    // Copy…: the window where it asks (A free sheet), else made at once
    if (await pg.$("#ds-copy")) { await pg.click("#ds-copy"); const w = await pg.waitForFunction((from) => document.getElementById("cp-go") ? "win" : location.hash !== "#data-" + from ? "made" : document.querySelector(".pz-card, .mt-card") || [...document.querySelectorAll(".sd-t")].some((n) => /^No copy was made/.test(n.textContent)) ? "asked" : null, id);
      const how = await w.jsonValue(); out.copyHow = how; if (how === "win") await pg.click("#cp-go"); if (how !== "asked") { await pg.waitForFunction((from) => /^#data-/.test(location.hash) && location.hash !== "#data-" + from && !document.getElementById("cp-go"), id); await pg.waitForTimeout(2000); const cid = (await pg.evaluate(() => location.hash)).slice(6); out.copy = h(await rec(cid)); await pg.evaluate((i) => { location.hash = "#data-" + i; }, id); await pg.waitForTimeout(2500); } else await pg.keyboard.press("Escape"); }
    // one cell changed and Save
    await pg.click("#ds-figures"); await pg.waitForTimeout(2000); const save = await pg.$("#ds-fig-save");
    if (save && !(await save.isDisabled())) { const cell = await pg.$('#ds-fig-grid [data-r="2"][data-c="1"]'); if (cell) { await cell.click(); await pg.keyboard.type("17"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(500); await pg.click("#ds-fig-save");
      await pg.waitForFunction(() => { const r = PORTAL.shell.hosts.data.shadowRoot, m = r.querySelector(".ds-fig-msg"), b = r.getElementById("ds-fig-save"); return (!!r.getElementById("ds-said") && !b) || (b && !b.disabled && m && m.textContent); }); await pg.waitForTimeout(1200);
      out.said = await pg.evaluate(() => { const r = PORTAL.shell.hosts.data.shadowRoot; return ((r.getElementById("ds-said") || r.querySelector(".ds-fig-msg") || {}).textContent || "").slice(0, 90); }); out.saved = h(await rec(id)); } else out.saved = "no cell"; } else out.saved = "looks alone";
  } catch (e) { out.stopped = String(e.message || e).split("\n")[0].slice(0, 160); }
  console.log(JSON.stringify(out)); await b.close();
})();
