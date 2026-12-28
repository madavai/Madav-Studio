// One tile head and one eye list for the app and a downloaded file (step HD1; the owner's observation 355: "Every tile's icons and
// everything are supposed to be consistent. It is supposed to be a single code"; chosen "One shared head"): node tools/check-headdraw.mjs [.test/index.html]
// The walk's own dashboard (tools/walkdash.js; a built-in page until step CL8) and its file downloaded as HTML are opened side by side; every tile's head is read as values by the one
// drawer's own reader (PORTAL.headDraw.dump: its form button, Measure and By with their words, the three dots) and the two are set side by
// side (PORTAL.headDraw.same, the app's own controls aside: a filter of its own, Ideas, Bring it to life, Back). It fails where a tile's head
// differs, where a head is drawn anywhere but by the one drawer, or where the file's Everything on this dashboard is not the app's window.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
const require = createRequire(import.meta.url), { chromium } = require("playwright"), WD = require("./walkdash.js");
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), J = JSON.stringify;
const raw = createRequire(import.meta.url)("./whole.js").whole(path.resolve(process.argv[2] || createRequire(import.meta.url)("./testpage.js").file()));      // the one file (plan step PF6)
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };

// the source first: no second drawer of a head, a Measure button or an eye list in the file's viewer
const V = fs.readFileSync(path.join(ROOT, "templates", "viewer.js"), "utf8"), M0 = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "model.js"), "utf8");
check(!/function (formsBtn|pills|byMeas)\b/.test(V) && !/named\("(Measure|Show|By|Rows|Break down by|Chart)"/.test(V) && !/wg-eyes-pop|data-eye/.test(V) && /PORTAL\.headDraw/.test(V) && /PORTAL\.eyelist\.open/.test(V),
  "the file's viewer draws no head, Measure, By, Rows or eye list of its own: it asks PORTAL.headDraw and PORTAL.eyelist");
check(/PORTAL\.farNode\.head = PORTAL\.headDraw\.head;/.test(M0) && /PORTAL\.farNode\.dots = PORTAL\.headDraw\.dots;/.test(M0) && !/wg-hpill|var FLAT|wg-mmenu/.test(M0),
  "the app's head and three dots are the same drawer (PORTAL.farNode.head and .dots are PORTAL.headDraw's)");

const browser = await chromium.launch(), errs = [];
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await ctx.addInitScript(() => { try { if (!localStorage.getItem("zz.hd1")) { localStorage.setItem("zz.hd1", "1"); } } catch (e) {}
  window.__html = []; window.claude = { use: (n) => Promise.resolve(n === "downloads" ? { save: (r) => { window.__html.push(r); return Promise.resolve({ status: "saved" }); } } : null) }; });
await WD.give(ctx);
const app = await ctx.newPage(); app.on("pageerror", (e) => errs.push("app: " + e.message));
await app.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: raw }));
await WD.open(app, WD.key, "https://portal.test/index.html"); await app.waitForTimeout(2000);
const A = await app.evaluate(() => PORTAL.headDraw.dump(PORTAL.shell.hosts.sheet.shadowRoot));
// the file, downloaded as HTML by the Download window
await app.click("#portal-save"); await app.waitForSelector(".pz-card.dl #dl-go", { timeout: 8000 }); await app.click("#dl-as-html"); await app.click("#dl-go");
await app.waitForFunction(() => window.__html.length > 0, null, { timeout: 60000 }).catch(() => {});
const text = await app.evaluate(async () => { const f = window.__html[window.__html.length - 1]; return !f ? "" : typeof f.data === "string" ? f.data : await new Response(f.data).text(); });
check(text.length > 1000, "the dashboard downloads as HTML", String(text.length));
const file = await ctx.newPage(); file.on("pageerror", (e) => errs.push("file: " + e.message));
await file.route("https://file.test/**", (r) => r.fulfill({ contentType: "text/html", body: text })); await file.goto("https://file.test/f.html"); await file.waitForTimeout(1800);
const IN = (js) => file.evaluate((js) => new Function("R", js)(document.getElementById("v").shadowRoot), js);
const F = await IN("return VW.headDraw.dump(R)");
console.log("    the app:  " + A.map((x) => x.title + " [" + x.ctl.join(" ") + "]").join(" | "));
console.log("    the file: " + F.map((x) => x.title + " [" + x.ctl.join(" ") + "]").join(" | "));
const both = A.filter((a) => F.some((f) => f.title === a.title));
const diff = await app.evaluate(([a, f]) => PORTAL.headDraw.same(a, f), [A, F]);
check(both.length >= 4 && diff.length === 0, "each tile's head is the same in the app and in its file: the form, Measure and By with their words, the three dots (" + both.length + " tiles)", diff.join("; "));
check(F.every((x) => !x.ctl.some((k) => k === "m-old")) && F.filter((x) => x.ctl.indexOf("form") >= 0).every((x) => x.ctl.indexOf("form") === 0) && F.every((x) => x.ctl[x.ctl.length - 1] === "more"),
  "in the file no old Measure buttons; the form first, the three dots last, as in the app", J(F.map((x) => x.ctl)));
// Measure changes the figures in the file, by the file's own counting
const m0 = await IN("const n = [...R.querySelectorAll('[data-wg]')].find((x) => x.querySelector('.wg-hm')); if (!n) return null; n.querySelector('.wg-hm').click(); const p = n.querySelector('.wg-hpop'); const its = p ? [...p.querySelectorAll('button')].map((b) => b.textContent) : []; const b = p && [...p.querySelectorAll('button:not(.on)')][0]; if (b) b.click(); return { id: n.getAttribute('data-wg'), its: its, to: b ? b.textContent : '' }");
await file.waitForTimeout(300);
const m1 = m0 ? await IN("const n = R.querySelector('[data-wg=" + m0.id + "]'); return n ? n.querySelector('.wg-hm span').textContent : ''") : "";
check(m0 && m0.its.length >= 2 && m1 === m0.to, "Measure in the file is the app's menu and changes what the tile adds up", J([m0, m1]));
// By on a monthly tile in the file: the grouping changes and the tile follows it
const b0 = await IN("const n = [...R.querySelectorAll('[data-wg]')].find((x) => x.getAttribute('data-wg-kind') === 'trend' && x.querySelector('.wg-hby')); if (!n) return null; n.querySelector('.wg-hby').click(); const b = [...n.querySelectorAll('.wg-hpop button')].find((x) => !x.classList.contains('on')); const t = b ? b.textContent : ''; if (b) b.click(); return { id: n.getAttribute('data-wg'), to: t }");
await file.waitForTimeout(300);
const b1 = b0 ? await IN("const n = R.querySelector('[data-wg=" + b0.id + "]'); return n ? n.querySelector('.wg-hby span').textContent : ''") : "";
check(b0 && b0.to && b1 === b0.to, "By on a tile by month in the file: the app's menu, and the tile is drawn by the grouping chosen", J([b0, b1]));
// Everything on this dashboard: the app's window in the file (rows with an icon, a name, arrows and an eye; Undo and Done)
await file.click("#v-eyes"); await file.waitForTimeout(300);
const ey = await file.evaluate(() => { const c = document.querySelector(".pz-card.ar-card"); return c ? { title: c.querySelector("h2").textContent, rows: c.querySelectorAll(".ar-row").length, parts: [...c.querySelectorAll(".ar-row")].every((r) => r.querySelector(".ar-ic svg") && r.querySelector(".ar-n") && r.querySelector(".ar-up") && r.querySelector(".ar-dn") && r.querySelector(".ar-eye")), undo: !!c.querySelector("#ar-undo"), done: !!c.querySelector("#ar-done") } : null; });
const n0 = await IN("return R.querySelectorAll('.wg-grid > [data-wg]').length");
await file.evaluate(() => document.querySelectorAll(".pz-card.ar-card .ar-row .ar-eye")[0].click()); await file.waitForTimeout(300);
const n1 = await IN("return R.querySelectorAll('.wg-grid > [data-wg]').length"), still = await file.evaluate(() => !!document.querySelector(".pz-card.ar-card"));
const first = await IN("return R.querySelector('.wg-grid > [data-wg]').getAttribute('data-wg')");
await file.evaluate(() => document.querySelectorAll(".pz-card.ar-card .ar-row:not(.off)")[1].querySelector(".ar-up").click()); await file.waitForTimeout(300);
const moved = await IN("return [...R.querySelectorAll('.wg-grid > [data-wg]')].map((n) => n.getAttribute('data-wg')).join(',')");
await file.click("#ar-undo"); await file.waitForTimeout(200); await file.click("#ar-undo"); await file.waitForTimeout(300);
const back = await IN("return R.querySelectorAll('.wg-grid > [data-wg]').length"), undoOff = await file.evaluate(() => document.getElementById("ar-undo").disabled);
await file.click("#ar-done"); await file.waitForTimeout(200); const gone = await file.evaluate(() => !document.querySelector(".pz-card.ar-card"));
const appEy = await app.evaluate(() => { const b = document.getElementById("portal-eyes"); if (!b || b.hidden) return null; b.click(); const c = document.querySelector(".pz-card.ar-card"); const r = c ? { title: c.querySelector("h2").textContent, undo: !!c.querySelector("#ar-undo"), done: !!c.querySelector("#ar-done") } : null; const d = document.getElementById("ar-done"); if (d) d.click(); return r; });
check(ey && ey.title === "Everything on this dashboard" && ey.rows >= 5 && ey.parts && ey.undo && ey.done && (!appEy || (appEy.title === ey.title && appEy.undo && appEy.done)),
  "the file's Everything on this dashboard is the app's window: each row its icon, name, arrows and eye; Undo and Done", J([ey, appEy]));
check(n1 === n0 - 1 && still && moved.split(",")[0] !== first && back === n0 && undoOff && gone, "an eye hides a tile and the window stays open; an arrow moves a tile; Undo takes both back; Done shuts it; nothing kept", J([n0, n1, still, first, moved, back, undoOff, gone]));
check(errs.length === 0, "no error in the app or in the file", errs.join(" | "));
await browser.close();
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
