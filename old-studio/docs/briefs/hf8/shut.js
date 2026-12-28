// node shut.js <site> <file> <case> : what a copy does when the person does not wait for it, and what two large readings at once do to each other
//   esc    A free sheet, Make the copy, Escape while it works, then a cell of the source changed and Save pressed: whose cells does the source hold after?
//   cancel the same with Cancel: no copy is made, and it is said
//   type   Escape while it works, then Edit and a cell typed, not saved: is the person taken off the page?
//   save   a review's find: a workbook with formulas changed and saved, at once a second source copied, Cancel while the copy is read and the Save waits (node shut.js <site> <the second> save <the workbook>): every Save stands
//   two    Save of a changed cell, the home opened while it works, and a second large file brought in: each holds its own rows
const path = require("path"), { chromium } = require("playwright"), ROOT = path.resolve(__dirname, "../../.."), SITE = process.argv[2], FILE = process.argv[3], CASE = process.argv[4] || "esc";
const raw = require(ROOT + "/tools/whole.js").whole(path.join(SITE, "index.html")), F = require(ROOT + "/tools/perf/sales-file.js"), fs = require("fs");
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), pg = await ctx.newPage(), out = { case: CASE, errors: [] }; pg.setDefaultTimeout(90000); pg.on("pageerror", (e) => out.errors.push(e.message));
  await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
  await pg.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw })); await pg.goto("https://portal.test/index.html#home"); await pg.waitForTimeout(2500);
  const bring = async (f) => { await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(600); await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" }); await pg.setInputFiles("#bi-file", f); await pg.waitForSelector("#page-make:not([disabled])"); await pg.waitForTimeout(400); await pg.click("#page-make"); await pg.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector(".br-card, #page-make")); await pg.waitForTimeout(2000); return pg.evaluate(() => location.hash.slice(6)); };
  const R = "PORTAL.shell.hosts.data.shadowRoot", look = (id) => pg.evaluate((i) => { const d = PORTAL.shell.pages.data(i), l = JSON.parse(localStorage.getItem("portal.pages") || "[]"); return { title: (l.find((p) => p.id === i) || {}).title, rows: d && d.rows ? d.rows.length : null, cols: d ? d.cols.length : 0, cell: d && d.typed ? d.typed[3][9] : "file", units: d && d.rows ? d.rows.reduce((s, r) => s + (+r[9] || 0), 0) : null, row3: d && d.rows ? d.rows[2][9] : null, sources: l.length }; }, id);
  const edit = async () => { await pg.click("#ds-figures"); await pg.waitForFunction(() => { const x = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-save"); return x && !x.disabled; }); await pg.waitForTimeout(500); await (await pg.$('#ds-fig-grid [data-r="3"][data-c="9"]')).click(); await pg.keyboard.type("17"); await pg.keyboard.press("Enter"); await pg.waitForTimeout(200); };
  const saved = () => pg.waitForFunction(() => { const r = PORTAL.shell.hosts.data.shadowRoot; return !!r.getElementById("ds-said") && !r.getElementById("ds-fig-save"); });
  try {
    if (CASE === "save") {
      const book = await bring(process.argv[5]), other = await bring(FILE); let v = 1000; out.kept = [];
      const go = async (i) => { await pg.evaluate((i) => { location.hash = "#data-" + i; }, i); await pg.waitForFunction(() => !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid [data-r]")); await pg.waitForTimeout(900); };
      await pg.evaluate(() => { window.__ask = []; const IN = PORTAL.ingest; ["copied", "retyped"].forEach((k) => { const f = IN[k]; IN[k] = function () { const r = f.apply(IN, arguments), n = window.__ask.length; window.__ask.push(k + " asked"); r.then(() => window.__ask.push(k + " answered"), (e) => window.__ask.push(k + " refused")); return r; }; }); });
      for (const ms of [0, 2500, 0]) {      // 0: as soon as both readings are asked, the copy's first, while it is read
        await go(book); await pg.click("#ds-figures"); await pg.waitForFunction(() => { const x = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-save"); return x && !x.disabled; }); await pg.waitForTimeout(600); await (await pg.$('#ds-fig-grid [data-r="3"][data-c="9"]')).click(); await pg.keyboard.type(String(++v)); await pg.keyboard.press("Enter"); await pg.waitForTimeout(300);
        await pg.evaluate(() => { window.__ask.length = 0; }); await pg.click("#ds-fig-save"); const t = Date.now(); await pg.waitForTimeout(150);
        await pg.evaluate((i) => { location.hash = "#data-" + i; }, other); await pg.waitForSelector("#ds-copy"); await pg.click("#ds-copy"); await pg.waitForSelector("#cp-go"); await pg.click("#cp-go"); if (ms) await pg.waitForTimeout(Math.max(0, ms - (Date.now() - t))); else { await pg.waitForFunction(() => window.__ask.filter((x) => / asked$/.test(x)).length === 2); await pg.waitForTimeout(250); }
        const there = await pg.$(".pz-foot button:not(#cp-go)"); if (there) await there.click(); await pg.waitForTimeout(16000);
        const r = await pg.evaluate(async (i) => { const d = (await PORTAL.ingest.kept("page:" + i)).data; return [d.typed[3][9], d.rows[2][d.cols.indexOf(d.cols.find((k) => d.labels[k] === "Units"))], window.__ask.slice()]; }, book); out.kept.push([ms, r[0] === String(v) && +r[1] === v ? "stands" : "LOST " + r.slice(0, 2), r[2].join(", ")]);
      }
      console.log(JSON.stringify(out)); await b.close(); return;
    }
    const id = await bring(FILE); out.before = await look(id);
    if (CASE !== "two") {
      await pg.click("#ds-copy"); await pg.waitForSelector("#cp-go"); await pg.click("#cp-as button:nth-of-type(1)"); await pg.click("#cp-go"); await pg.waitForFunction(() => /as a file is read/.test((document.querySelector(".mt-card .mt-msg") || {}).textContent || ""));
      if (CASE === "cancel") await pg.click(".pz-foot button:not(#cp-go)"); else await pg.keyboard.press("Escape"); await pg.waitForTimeout(300); out.said = await pg.evaluate(() => (document.getElementById("portal-toast") || document.querySelector(".toast, .said") || {}).textContent || "");
      out.window = await pg.evaluate(() => !!document.getElementById("cp-go"));
      out.stands = await pg.evaluate(() => location.hash.slice(6)) === id; await edit();
      if (CASE === "type") { await pg.waitForTimeout(15000); out.stillHere = await pg.evaluate(() => location.hash.slice(6)) === id; out.stillEditing = await pg.evaluate(() => !!PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-save")); }
      else { await pg.click("#ds-fig-save"); out.saved = await Promise.race([saved().then(() => "said"), pg.waitForTimeout(40000).then(() => "never")]); await pg.waitForTimeout(CASE === "cancel" ? 8000 : 3000); }
      out.after = await look(id); out.list = await pg.evaluate(() => JSON.parse(localStorage.getItem("portal.pages") || "[]").map((p) => p.title)); if (out.list.length > 1) out.copy = await look(await pg.evaluate((i) => JSON.parse(localStorage.getItem("portal.pages")).find((p) => p.id !== i).id, id));
    } else {
      await edit(); await pg.click("#ds-fig-save"); await pg.waitForFunction(() => /as a file is read/.test((PORTAL.shell.hosts.data.shadowRoot.querySelector(".ds-fig-msg") || {}).textContent || ""));
      await pg.evaluate(() => { location.hash = "#home"; }); await pg.waitForTimeout(300); out.at = await pg.evaluate(() => location.hash);
      const id2 = await bring({ name: "Other.csv", mimeType: "text/csv", buffer: Buffer.from(F.csv(40000)) }); await pg.waitForTimeout(6000); out.after = await look(id); out.second = await look(id2);
    }
    out.toast = await pg.evaluate(() => [...document.querySelectorAll("[role=status], .toast")].map((n) => n.textContent).filter(Boolean).slice(-3));
  } catch (e) { out.stopped = String(e.message || e).split("\n")[0].slice(0, 200); }
  console.log(JSON.stringify(out)); await b.close();
})();
