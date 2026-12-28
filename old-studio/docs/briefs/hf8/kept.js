// node kept.js <main's built folder> <the head's built folder>: what main kept opens in the head as it was (a file's source, a free sheet copy, a saved one), takes a change and a copy; and two browser tabs of the head beside each other
const path = require("path"), { chromium } = require("playwright"), ROOT = path.resolve(__dirname, "../../.."), W = require(ROOT + "/tools/whole.js"), F = require(ROOT + "/tools/perf/sales-file.js");
const M = W.whole(path.join(process.argv[2], "index.html")), H = W.whole(path.join(process.argv[3], "index.html"));
(async () => {
  let raw = M; const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }), out = { errors: [] };
  await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", "1"); } catch (e) {} window.claude = { use: (n) => Promise.resolve(n === "user" ? { canEdit: () => Promise.resolve(true) } : null) }; });
  await ctx.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
  const tab = async () => { const p = await ctx.newPage(); p.setDefaultTimeout(60000); p.on("pageerror", (e) => out.errors.push(e.message)); await p.goto("https://portal.test/index.html#home"); await p.waitForTimeout(2000); return p; };
  const ids = (p) => p.evaluate(() => JSON.parse(localStorage.getItem("portal.pages") || "[]").map((x) => x.id)), here = (p) => p.evaluate(() => location.hash.slice(6));
  const rec = (p, i) => p.evaluate(async (i) => JSON.stringify((await PORTAL.ingest.kept("page:" + i)).data), i), go = async (p, i) => { await p.evaluate((i) => { location.hash = "#data-" + i; }, i); await p.waitForFunction(() => !!PORTAL.shell.hosts.data.shadowRoot.querySelector("#ds-fig-grid [data-r]")); await p.waitForTimeout(1200); };
  const units = (p, i) => p.evaluate((i) => { const d = PORTAL.shell.pages.data(i); return d.rows.reduce((s, r) => s + (+r[9] || 0), 0); }, i);
  const save = async (p, v) => { await p.click("#ds-figures"); await p.waitForFunction(() => { const x = PORTAL.shell.hosts.data.shadowRoot.getElementById("ds-fig-save"); return x && !x.disabled; }); await p.waitForTimeout(600); await (await p.$('#ds-fig-grid [data-r="3"][data-c="9"]')).click(); await p.keyboard.type(String(v)); await p.keyboard.press("Enter"); await p.waitForTimeout(300); await p.click("#ds-fig-save"); await p.waitForFunction(() => { const r = PORTAL.shell.hosts.data.shadowRoot; return !!r.getElementById("ds-said") && !r.getElementById("ds-fig-save"); }); await p.waitForTimeout(500); };
  const copy = async (p) => { const f = await here(p); await p.click("#ds-copy"); const w = await p.waitForFunction((f) => document.getElementById("cp-go") ? "win" : location.hash !== "#data-" + f ? "made" : null, f); if (await w.jsonValue() === "win") await p.click("#cp-go"); await p.waitForFunction((f) => location.hash !== "#data-" + f && !document.getElementById("cp-go"), f); await p.waitForTimeout(1200); return here(p); };
  try {
    let p = await tab(); await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForTimeout(600); await p.click("#br-choose"); await p.waitForSelector("#bi-file", { state: "attached" }); await p.setInputFiles("#bi-file", { name: "Sales.csv", mimeType: "text/csv", buffer: Buffer.from(F.csv(12000)) }); await p.waitForSelector("#page-make:not([disabled])"); await p.waitForTimeout(400); await p.click("#page-make"); await p.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector(".br-card, #page-make")); await p.waitForTimeout(1500);
    const a = await here(p), u0 = await units(p, a), c = await copy(p); await save(p, 1017); const uc = await units(p, c), ra = await rec(p, a), rc = await rec(p, c); await p.close();
    raw = H; p = await tab(); await go(p, a); const sameA = (await rec(p, a)) === ra; await go(p, c); out.opens = [sameA, (await rec(p, c)) === rc, await units(p, c) === uc];
    await save(p, 17); out.savedOnTop = await units(p, c) === uc - 1000; const d = await copy(p); out.copyOfIt = await units(p, d) === uc - 1000;      // 1017 back to 17: a thousand less
    await go(p, a); const e = await copy(p); out.copyOfFile = await units(p, e) === u0;
    // two tabs: the second stands on the same source while the first saves; then the first copies while the second takes the source out
    const q = await tab(); await go(q, a); await p.bringToFront(); await go(p, a); await save(p, 1017); const now = await units(p, a); await q.reload(); await q.waitForTimeout(3000); await go(q, a); out.secondTab = [await units(q, a) === now, await rec(q, a) === await rec(p, a)];
  } catch (e) { out.stopped = String(e.message || e).split("\n").slice(0, 2).join(" ").slice(0, 300); }
  console.log(JSON.stringify(out)); await b.close();
})();
