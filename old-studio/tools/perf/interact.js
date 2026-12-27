// Work while in use: a dashboard made from the sample's largest file, a tile changed in the right pane, a tile moved, a deck brought in,
// typing on a slide, Settings, presenting. Per action: time to ready, time to usable (no long task for 1.5 s), long tasks, the slowest input.
const { URL0, XLSX, deck, chromium, SETTLE, open, homeReady, viewReady, heap } = require("./lib.js");
const prof = process.argv[2] || "slow";
const DECK = deck();
(async () => {
  const browser = await chromium.launch(); const o = await open(browser, prof); const { pg, cdp } = o; const R = {};
  const now = () => pg.evaluate(() => performance.now());
  const step = async (name, act, ready, quiet) => { try { const t = await now(); await act(); R[name] = await SETTLE(pg, t, ready || (() => true), quiet, 30000); } catch (e) { R[name] = { error: String(e.message).split("\n")[0] }; } console.error(prof, name, JSON.stringify(R[name])); };
  await pg.goto(URL0 + "#home"); await SETTLE(pg, 0, homeReady);
  // 1. a dashboard made from a file
  await pg.evaluate(() => PORTAL.shell.pages.bringSource()); await pg.waitForTimeout(500);
  await pg.click("#br-choose"); await pg.waitForSelector("#bi-file", { state: "attached" });      // the one Bring in window (step OL-4): the file is fed to it; the reading measured is the same
  await step("fileRead", () => pg.setInputFiles("#bi-file", XLSX), () => { const b = document.querySelector(".br-card #page-make"); return !!b && !b.disabled && !!document.querySelector(".br-card .br-col"); });
  await require("./lib.js").dashOf(pg, 60000);      // the source made and Make a dashboard asked of it (step DA3d3): not a measured step
  await step("chartsStep", () => pg.click("#br-next"), () => !!document.getElementById("page-make"));
  await step("dashboardMade", () => pg.click("#page-make"), () => /^#page-/.test(location.hash) && [...document.querySelectorAll("body *")].some((e) => e.shadowRoot && e.shadowRoot.querySelector("section.panel") && e.getBoundingClientRect().height > 0));
  const pageKey = await pg.evaluate(() => location.hash.slice(1));
  // 2. its editing screen, a tile picked, a tile changed in the right pane, a tile moved
  await step("editOpen", () => pg.evaluate(() => document.getElementById("portal-edit").click()), () => { const e = [...document.querySelectorAll("#ed *")].find((x) => x.shadowRoot && x.shadowRoot.querySelector(".wg-board")); return !!(e && e.shadowRoot.querySelector("section.panel")); });
  const RT = "[...document.querySelectorAll('#ed *')].find((e) => e.shadowRoot && e.shadowRoot.querySelector('.wg-board')).shadowRoot";
  const at = (sel, i, dx = 10, dy = 8) => pg.evaluate("(() => { const r = " + RT + ".querySelectorAll('" + sel + "')[" + i + "].getBoundingClientRect(); return [r.left + " + dx + ", r.top + " + dy + "]; })()");
  let p = await at("section.panel h3", 2);
  await step("tilePick", () => pg.mouse.click(p[0], p[1]), () => document.querySelectorAll(".pn-tile").length > 3);
  await step("tileChartType", () => pg.evaluate(() => [...document.querySelectorAll(".pn-tile")].filter((b) => !b.classList.contains("on"))[1].click()), null);
  await step("tileFontBigger", () => pg.evaluate(() => { const x = document.querySelector("#ed-dt-pt"); if (!x) throw new Error("no font size in the pane"); x.parentElement.querySelector(".pl-more").click(); }), null);
  await step("tileWidth6", () => pg.evaluate(() => { const b = [...document.querySelectorAll(".pn-tile")].find((x) => x.textContent.trim() === "6"); if (b) b.click(); }), null);
  p = await at("section.panel h3", 3); const q = await at("section.panel h3", 0, 20, 10);
  await step("tileMove", async () => { await pg.mouse.move(p[0], p[1]); await pg.mouse.down(); for (let i = 1; i <= 20; i++) await pg.mouse.move(p[0] + (q[0] - p[0]) * i / 20, p[1] + (q[1] - p[1]) * i / 20); await pg.mouse.up(); }, null);
  await step("editDone", () => pg.click("#ed-done"), () => !document.getElementById("ed"));
  R.memDashboard = await heap(cdp);
  // 3. Settings
  await step("settingsOpen", () => pg.click("#portal-settings"), () => [...document.querySelectorAll(".pz-back, [role=dialog]")].some((e) => e.getBoundingClientRect().height > 100));
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(800); await pg.evaluate(() => document.querySelectorAll(".pz-back").forEach((b) => b.remove()));
  // 4. a presentation brought in (ten slides), then typing on a slide and presenting it
  await pg.evaluate(() => { location.hash = "#home"; }); await SETTLE(pg, await now(), homeReady);
  const b64 = require("fs").readFileSync(DECK).toString("base64");
  await step("deckRead", () => pg.evaluate((b) => { const u = Uint8Array.from(atob(b), (c) => c.charCodeAt(0)); PORTAL.shell.decks.bring(new File([u], "Annual review.pptx"), null); }, b64), () => !!document.getElementById("dk-pretty"));
  await pg.click("#dk-pretty"); await pg.waitForSelector("#dk-make");
  await step("deckMade", () => pg.click("#dk-make"), () => /^#slide-/.test(location.hash) && (() => { const h = PORTAL.shell.hosts[location.hash.slice(1)]; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount); })());
  const D = await pg.evaluate(() => PORTAL.shell.decks.list()[0]);
  await step("slideOpen", () => pg.evaluate((k) => { location.hash = "#slide-" + k; }, D.slides[1]), () => { const h = PORTAL.shell.hosts[location.hash.slice(1)]; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount); });
  await step("slideEditOpen", () => pg.evaluate(() => document.getElementById("portal-edit").click()), () => document.querySelectorAll(".ed-o").length > 0);
  const tx = await pg.evaluate(() => { const o = [...document.querySelectorAll(".ed-o")].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 80 && r.height > 20).sort((a, b) => b.height - a.height)[0]; return [o.left + o.width / 2, o.top + Math.min(20, o.height / 2)]; });
  await pg.mouse.click(tx[0], tx[1]); await pg.waitForTimeout(400);
  await step("slideTypeStart", () => pg.mouse.dblclick(tx[0], tx[1]), null);
  await pg.keyboard.press("End");
  await step("slideTyping", () => pg.keyboard.type(" and the figures for the next quarter are ready", { delay: 60 }), null);
  await step("slideMenusDone", () => pg.click("#ed-done"), () => !document.getElementById("ed"));
  R.memDeck = await heap(cdp);
  const keys = D.slides.map((s) => "slide-" + s);
  await step("presentStart", () => pg.evaluate((k) => PORTAL.shell.present.deck(k, k[0]), keys), () => { const h = PORTAL.shell.hosts[location.hash.slice(1)]; return !!(h && h.shadowRoot && h.shadowRoot.querySelector(".slv-show")); });
  const nexts = []; for (let i = 0; i < 5; i++) { const t = await now(); await pg.keyboard.press("ArrowRight"); nexts.push((await SETTLE(pg, t, () => true, 600))); }
  R.presentNext = { usableAvg: Math.round(nexts.reduce((s, x) => s + x.usable, 0) / nexts.length), usableMax: Math.max(...nexts.map((x) => x.usable)), longest: Math.max(...nexts.map((x) => x.longest)), input: Math.max(...nexts.map((x) => x.input)) };
  console.error(prof, "presentNext", JSON.stringify(R.presentNext));
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(1500);
  R.memAfterPresent = await heap(cdp);
  R.errors = o.errors.slice(0, 5); R.pageKey = pageKey;
  console.log(JSON.stringify(R));
  await browser.close();
})();
