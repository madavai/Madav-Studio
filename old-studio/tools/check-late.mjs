// What comes after the app's first screen, over a slow line (step WL1): node tools/check-late.mjs
// The made-up test company's page (tools/testpage.js) is served as the web address serves it (its scripts as files, engine/build/split.py)
// and as the one file, and what stands after the shell is held back: a press on something that has not come waits for it and then acts
// once (PORTAL.late.ask, boot), Download is offered as on a page that has come, and the file written is the same, byte for byte.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import cp from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url), { chromium } = require("playwright"), T = require("./testpage.js"), WD = require("./walkdash.js");      // a dashboard is the walk's own (a built-in page until step CL8)
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const one = fs.readFileSync(T.file(), "utf8"), DIR = fs.mkdtempSync(path.join(os.tmpdir(), "portal-late-"));
cp.execFileSync("python3", ["-c", "import sys, pathlib\nfrom engine.build import split\nsplit.run(open(sys.argv[1], encoding='utf-8').read(), pathlib.Path(sys.argv[2]))", T.file(), DIR], { cwd: ROOT });
const filed = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
// (`lost`: { id, n }: a script that fails so many times, then comes)
// what is held: `page`, the text of the page up to which it is sent (`half`: the middle of that block's text); `js`, the scripts' ids that wait; until `release()`
let hold = { page: "", js: [] }, open = Promise.resolve(), release = () => {};
const holding = (h) => { hold = Object.assign({ page: "", js: [] }, h); open = new Promise((ok) => { release = ok; }); };
const server = http.createServer(async (q, r) => {
  const f = q.url.split("?")[0], js = /^\/js\/([\w-]+)\.[0-9a-f]{10}\.js$/.exec(f), H = hold, gate = open;
  if (js && fs.existsSync(path.join(DIR, f))) { if (H.js.includes(js[1])) await gate; if (H.lost && H.lost.id === js[1] && H.lost.n-- > 0) { r.writeHead(503); return r.end(); } r.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" }); return r.end(fs.readFileSync(path.join(DIR, f))); }
  if (f !== "/" && f !== "/one") { r.writeHead(404); return r.end(); }
  const t = f === "/one" ? one : filed, v0 = H.half ? t.indexOf(' id="' + H.half + '"') : -1, at = H.page ? t.indexOf(H.page) : v0 < 0 ? -1 : v0 + 100000;
  r.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  if (at < 0) return r.end(t);
  r.write(t.slice(0, at)); await gate; r.end(t.slice(at));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const URL0 = "http://localhost:" + server.address().port;
const browser = await chromium.launch();
// a page of the test company opened at `where` ("/" at the web address, "/one" the one file), drawn, what is held still held
async function visit(where, hash, h, ctx0) {
  holding(h || {}); if (!h) release();
  const ctx = ctx0 || await browser.newContext({ viewport: { width: 1300, height: 900 }, acceptDownloads: true, serviceWorkers: "block" }), pg = await ctx.newPage(), errors = []; pg.setDefaultTimeout(15000);
  if (!ctx0) await WD.give(ctx);
  await ctx.addInitScript(() => { try { localStorage.setItem("portal.example", '{"v":"1"}'); } catch (e) {} });
  pg.on("pageerror", (e) => errors.push(e.message));
  await pg.goto(URL0 + where + "#" + hash, { waitUntil: "commit" });
  const host = /^slide-/.test(hash) ? hash : /^page-/.test(hash) ? "sheet" : hash.split("-")[0];
  await pg.waitForFunction((k) => { const S = window.PORTAL && PORTAL.shell, n = S && S.hosts && S.hosts[k]; return !!(n && n.shadowRoot && n.shadowRoot.childElementCount && n.getBoundingClientRect().height > 50); }, host, { timeout: 20000 });
  return { pg, ctx, errors, close: () => ctx.close() };
}
const box = (pg, ms) => pg.waitForSelector("#dl-go", { timeout: ms }).then(() => true, () => false);
const kinds = (pg) => pg.evaluate(() => [...document.querySelectorAll(".pz-kinds [data-k]")].map((b) => b.getAttribute("data-k")).join(" "));
async function save(pg) { const [d] = await Promise.all([pg.waitForEvent("download", { timeout: 60000 }), pg.click("#dl-go")]); return fs.readFileSync(await d.path(), "utf8"); }
try {
  // ---- a dashboard's file (its viewer stands after the shell)
  let v = await visit("/", WD.key); await v.pg.click("#portal-save"); await box(v.pg, 20000);
  const KINDS = await kinds(v.pg), FILE = await save(v.pg);
  check(/html/.test(KINDS) && /data-info="1"/.test(FILE) && FILE.length > 200000 && !v.errors.length, "a dashboard's file is written with its viewer, the page as it comes", KINDS + " " + FILE.length + " " + v.errors[0]);
  await v.close();
  v = await visit("/", WD.key, { page: '<script type="text/plain" id="viewer-src">' });
  const early = await v.pg.evaluate(() => [!!document.getElementById("viewer-src"), !!PORTAL.shell.present]);
  await v.pg.click("#portal-save"); await v.pg.click("#portal-save"); await v.pg.waitForTimeout(300);
  const none = await v.pg.$("#dl-go"); release();
  const opened = await box(v.pg, 30000), n1 = await v.pg.locator("#dl-go").count(), k1 = opened && await kinds(v.pg), f1 = opened && await save(v.pg);
  check(!early[0] && !early[1] && !none && opened && n1 === 1, "at the address: Download pressed twice before its window has come waits, then opens it once", JSON.stringify([early, !!none, opened, n1]));
  check(k1 === KINDS && f1 === FILE && !v.errors.length, "at the address: the same kinds and the same file, byte for byte, with no error", [k1, f1 && f1.length, FILE.length, v.errors[0]].join(" "));
  await v.close();
  v = await visit("/one", WD.key, { half: "viewer-src" });
  const part = await v.pg.evaluate(() => [!!document.getElementById("viewer-src"), PORTAL.late.due("viewer-src"), PORTAL.late.comes("viewer-src")]);
  await v.pg.click("#portal-save"); await v.pg.waitForTimeout(300); const n0 = await v.pg.$("#dl-go"); release();
  const o2 = await box(v.pg, 20000), k2 = o2 && await kinds(v.pg), f2 = o2 && await save(v.pg);
  check(part.every(Boolean) && !n0 && o2 && k2 === KINDS && f2 === FILE && !v.errors.length, "in the one file: half of the viewer there counts as still to come; Download waits, offers the same and writes the same file", JSON.stringify([part, !!n0, o2, k2, f2 && f2.length, v.errors[0]]));
  await v.close();
  // ---- every script after the shell held back: a first press on each kind of first page waits, then acts once
  const AFTER = [...filed.slice(filed.indexOf('<script id="shell-app"')).matchAll(/<script id="([\w-]+)"(?: data-part)? src="[^"]+"(?: defer)?>/g)].map((m) => m[1]).filter((id) => id !== "shell-app"), HELD = { js: AFTER };
  const shows = (pg, sel, ms) => pg.waitForSelector(sel, { timeout: ms || 15000 }).then(() => pg.waitForTimeout(500)).then(() => pg.locator(sel).count(), () => 0);
  // presses `go` on a page that has drawn, holds that nothing opened, lets the scripts come and counts what then stands
  async function press(name, v, go, sel) {
    const due = await v.pg.evaluate((l) => l.every((id) => PORTAL.late.due(id)), AFTER); await go(v.pg); await v.pg.waitForTimeout(250);
    const before = await v.pg.locator(sel).count(); release(); const n = await shows(v.pg, sel);
    check(due && !before && n === 1 && !v.errors.length, name + ": pressed before its script has come it waits, then opens once", JSON.stringify([due, before, n, v.errors[0] || ""]));
  }
  const click = (sel) => (pg) => pg.click(sel);
  v = await visit("/", "home", HELD); await press("the home, New presentation", v, async (pg) => { await pg.click("#docs-new"); await pg.click("#docs-new-deck"); }, "#nw-ways"); await v.close();
  v = await visit("/", "home", HELD); await press("the home, Download", v, click("#portal-save"), "#dl-go"); await v.close();
  v = await visit("/", "home", HELD);
  await press("the home, a presentation's file dropped", v, (pg) => pg.evaluate(() => PORTAL.shell.documents.drop(new File(["# One\n\nWords\n\n# Two\n\nMore"], "Talk.md", { type: "text/markdown" }), "")), ".dk-titles"); await v.close();
  v = await visit("/", WD.key, HELD); await press("a dashboard, everything on it", v, click("#portal-eyes"), ".el-card, .pz-card"); await v.close();
  v = await visit("/", WD.key, HELD); await press("a dashboard, its editing screen", v, click("#portal-edit"), "#ed"); await v.close();
  // what is painted once and needs a script still to come stands when it has come: the pill Add, and the words a part hands in later (step SZ1)
  v = await visit("/", WD.key, HELD); const pill = () => v.pg.locator("#portal-railadd:visible").count(), pill0 = await pill(); await v.pg.evaluate(() => PORTAL.shell.lang.set("fr")); release(); await v.pg.waitForFunction(() => !!PORTAL.editor); await v.pg.waitForTimeout(800);
  check(!pill0 && (await pill()) === 1, "a dashboard, the pill Add: it stands once the editing screen's script has come after the page"); await v.close();
  v = await visit("/", "home", { js: ["shell-words"] }); await v.pg.click("#portal-settings"); await v.pg.click("#set-lang"); await v.pg.click('#set-lang-list [data-lang="fr"]'); release(); await v.pg.waitForFunction(() => !PORTAL.late.due("shell-words")); await v.pg.waitForTimeout(800);
  const HINTS = () => [...document.querySelectorAll("#set-accent-back, #set-lang")].map((n) => n.title).join(" | "), h1 = await v.pg.evaluate(HINTS), foc = await v.pg.evaluate(() => document.activeElement.id); await v.pg.keyboard.press("Escape"); await v.pg.waitForTimeout(300); if (!(await v.pg.isVisible("#set-lang"))) await v.pg.click("#portal-settings"); await v.pg.waitForTimeout(300); const h2 = await v.pg.evaluate(HINTS);
  check(h1 === h2 && !/’s own/.test(h1) && foc === "set-lang" && !v.errors.length, "French chosen in Settings before the words have come: the open Settings says what it says when opened again", JSON.stringify([h1, h2, foc, v.errors[0]])); await v.close();
  v = await visit("/", "home", { js: ["shell-tcards"] }); await v.pg.click("#portal-settings"); await v.pg.click("#set-lang"); await v.pg.click('#set-lang-list [data-lang="fr"]'); release(); await v.pg.waitForFunction(() => !PORTAL.late.due("shell-tcards")); await v.pg.waitForTimeout(800);
  const left = await v.pg.evaluate(() => [...document.querySelectorAll("*")].filter((n) => !n.childElementCount && /^(Quick bar|Turn off)$/.test(n.textContent)).length); check(!left && !v.errors.length, "French chosen before a part's own words have come: what stands speaks them as they come", left + " " + (v.errors[0] || "")); await v.close();
  // a data source and a slide of one's own, made on a page that has come and then opened first
  v = await visit("/", "home");
  const ids = await v.pg.evaluate(async () => {
    const r = await PORTAL.shell.pages.make("Orders.csv", new TextEncoder().encode("Region,Month,Amount\nNorth,2026-01,10\nSouth,2026-02,20\nNorth,2026-03,30\n"), "Orders"), s = PORTAL.shell.slides.practice("Talk", { objs: [] }, "Review");
    await new Promise((ok) => setTimeout(ok, 1200)); return { data: "data-" + r.key.slice(5), slide: "slide-" + (s.id || s) };
  });
  await v.pg.close(); const mine = v.ctx;
  v = await visit("/", ids.data, HELD, mine);       // its sheet comes with the scripts after the shell (step TE2d): one calm line until then
  await press("a data source, its sheet", v, async (pg) => { if (!(await pg.locator("#ds-reading").count())) throw new Error("no calm line in the sheet's place"); }, "#ds-fig-grid");
  await v.pg.locator("#ds-fig-grid .gd-he input").first().click(); check((await shows(v.pg, "#ds-card-body")) === 1, "a data source, a column's card: opens from the sheet's heading"); await v.pg.close();
  v = await visit("/", ids.data, HELD, mine); await press("a data source, Edit", v, click("#ds-figures"), "#ds-edit"); await v.pg.close();
  v = await visit("/", ids.data, HELD, mine); await press("a data source, About", v, click("#ds-about"), "#ds-facts"); await v.pg.close();
  // the windows whose rows are the panel's (step EN8): one of each file that asks for them
  for (const [name, at, go, sel] of [["a data source, A column of your own", ids.data, (id) => PORTAL.shell.pages.column(id), "#col-name"], ["a data source, Rename a column", ids.data, (id) => PORTAL.shell.pages.rename(id), "#rn-col"], ["a data source, Put it on a website", ids.data, (id) => PORTAL.anywhere.open({ from: "page-" + id, kpi: { form: "bars", m: "f1", dims: ["d1"] }, name: "Sales" }), "#aw-size"],
    ["a slide, the New screen", ids.slide, () => PORTAL.shell.templates.open("none", { kind: "deck" }), "#nw-ways"], ["a slide, Put it in a presentation", ids.slide, () => PORTAL.shell.decks.put(location.hash.slice(7)), "#dk-new-title"],
    ["a slide, an icon", ids.slide, () => { PORTAL.icons.open({}); }, "#icp-w"], ["a slide, Bring in", ids.slide, () => { PORTAL.bringin.open({ where: "slides", makes: ["source", "slides"] }); }, "#bi-makes"]]) {
    v = await visit("/", at, HELD, mine); await press(name, v, (pg) => pg.evaluate(go, ids.data.slice(5)), sel); await v.pg.close();
  }
  // a slide's shapes are drawn with the slide, whatever has not come yet (step SZ1: they were the presenter's, which comes after)
  v = await visit("/", ids.slide, null, mine); const shaped = await v.pg.evaluate(async () => { const s = PORTAL.shell.slides.practice("Shapes", { objs: [{ id: "oshape001", k: "shape", p: "roundRect", x: 1, y: 1, w: 3, h: 1, f: { fill: "#2266AA" }, paras: [{ t: "A shape" }] }] }, "Review"); await new Promise((ok) => setTimeout(ok, 1200)); return "slide-" + (s.id || s); }); await v.pg.close();
  v = await visit("/", shaped, HELD, mine); const drawn = await v.pg.evaluate((k) => { const n = PORTAL.shell.hosts[k].shadowRoot.querySelector(".pz-shp"); return [PORTAL.late.due("shell-present"), !!(n && n.getClientRects().length && n.querySelector("svg")), n ? n.textContent.trim() : ""]; }, shaped); release();
  check(drawn[0] && drawn[1] && /A shape/.test(drawn[2]) && !v.errors.length, "a slide opened directly: its shapes stand with it, before the presenter's script has come", JSON.stringify(drawn)); await v.pg.close();
  v = await visit("/", ids.slide, HELD, mine); await press("a slide, its editing screen", v, click("#portal-edit"), "#ed");
  const rough = await v.pg.evaluate(() => [!!PORTAL.sketch, !!PORTAL.phrase, !!PORTAL.chooser, PORTAL.sketch.read([[[0, 100], [0, 0], [100, 0], [100, 100], [0, 100]]]).things.length]);
  check(rough.slice(0, 3).every(Boolean), "a slide: what its editing screen reads (a drawing, a phrase, the chooser of cards) stands before it opens", JSON.stringify(rough)); await v.close();
  // ---- the rules of the later functions (step FN3): until they are there nothing is worked out as if they were, nothing kept, read in or handed out; where they never come it is said
  v = await visit("/", "home");
  const fx = await v.pg.evaluate(async () => {
    const X = PORTAL.cells, P = PORTAL.shell.pages, wait = (n) => new Promise((ok) => setTimeout(ok, n)), rows = [["Name", "Units", "Boxes"], ["Ann", "10", ""], ["Bob", "20", ""]], r = await P.make("Boxes.csv", new TextEncoder().encode(rows.map((x) => x.join(",")).join("\n")), "Boxes", { typed: rows }), id = r.key.slice(5);
    let sh = X.sheet(P.cellsOf(id)); [[1, 2, "=QUOTIENT(B2,3)"], [2, 2, "=QUOTIENT(B3,3)"]].forEach((q) => { sh = X.act(sh, { k: "put", at: [q[0], q[1]], t: q[2] }); }); await P.retype(id, null, sh);
    const c = (t, fm) => (fm ? { t, fm } : { t }), s = PORTAL.shell.slides.practice("Boxes", { objs: [{ id: "otable001", k: "table", x: 0.4, y: 1.4, w: 9, h: 2, head: 1, rows: [[c("Units"), c("Boxes"), c("More"), c("Plain")], [c("20"), c("5", "=QUOTIENT(A2,3)"), c("", "=B2*2"), c("21", "=A2+1")]] }] }, "Review");
    let file = null; const y = PORTAL.sources.sheet(null, { sheet: X.sheet(P.cellsOf(id)) }); await PORTAL.sheet({ offer: (n, u) => { file = u; } }, "x", "Boxes", y.head, y.rows, null); await wait(1200); const u = new Uint8Array(file instanceof Blob ? await file.arrayBuffer() : file);
    return { data: "data-" + id, id, slide: "slide-" + (s.id || s), file: Array.from(u) };
  }); await v.pg.close(); const shelf = v.ctx, ONE = ["shell-formulas"];
  // the row under the headings of every copy of the table that shows (the slide, its small picture in the strip), each once
  const TD = (pg) => pg.evaluate((k) => [...new Set([...PORTAL.shell.hosts[k].shadowRoot.querySelectorAll("table")].filter((t) => t.getClientRects().length).map((t) => [...t.querySelectorAll("[data-rc^='1,']")].map((e) => e.textContent).join("|")))].join(" # "), fx.slide);
  v = await visit("/", fx.slide, { js: ONE }, shelf); const t0 = await TD(v.pg);
  // what is asked while they are held back: a Save, a newer file, a file to download; a flag each once it has answered
  await v.pg.evaluate(async (fx) => {
    const X = PORTAL.cells, P = PORTAL.shell.pages, R = (window.__r = {}), on = (k, p) => p.then((x) => { R[k] = x; }, (e) => { R[k] = "refused: " + e.message; });
    await P.load(fx.id); let sh = X.act(X.sheet(P.cellsOf(fx.id)), { k: "put", at: [1, 1], t: "31" }); R.shows = [X.shows(sh, 1, 2), X.shows(sh, 2, 2), X.result(sh, 1, 2).aw]; on("save", P.retype(fx.id, null, sh).then(() => "kept"));
    on("file", PORTAL.sources.sheets("Boxes.xlsx", new Uint8Array(fx.file)).then((l) => (l[0].notes.fm ? l[0].notes.fm.list.length : 0) + " formulas")); on("plain", PORTAL.sources.sheets("Plain.csv", new TextEncoder().encode("A,B\nx,1\n")).then(() => "read")); }, fx);
  await v.pg.waitForTimeout(1200); const r0 = await v.pg.evaluate(() => ({ ...window.__r })); release(); await v.pg.waitForFunction(() => window.__r.save && window.__r.file, null, { timeout: 20000 }); await v.pg.waitForTimeout(600);
  const r1 = await v.pg.evaluate((id) => { const X = PORTAL.cells, s = PORTAL.shell.pages.cellsOf(id); return Object.assign({}, window.__r, { now: [X.shows(s, 1, 2), X.shows(s, 2, 2)] }); }, fx.id), t1 = await TD(v.pg);
  check(t0 === "20|5|\u2026|21" && t1 === "20|6|12|21", "a slide's table before the later functions' rules have come: the figure it was kept with stays, what reads it and was just typed says it is being worked out; both right once they are there", JSON.stringify([t0, t1]));
  check(JSON.stringify(r0.shows) === '["3","6","rules"]' && !r0.save && !r0.file && r0.plain === "read" && r1.save === "kept" && r1.file === "2 formulas" && r1.now.join() === "10,6" && !v.errors.length, "before they have come a Save and a file whose formulas ask them wait, a plain file does not; the Save then keeps the right figure", JSON.stringify([r0, r1, v.errors[0]])); await v.pg.close();
  v = await visit("/", fx.slide, { js: ONE }, shelf); await v.pg.evaluate(() => { const F = PORTAL.formula; window.__d = ""; F.ready().then(() => { window.__d = "ready"; }); }); await v.pg.waitForTimeout(300); const d0 = await v.pg.evaluate(() => window.__d); release(); await v.pg.waitForFunction(() => window.__d); check(d0 === "", "what a Download asks first is kept only once they are there"); await v.pg.close();
  // they fail once and come at the second asking; they never come
  v = await visit("/", fx.slide, { lost: { id: ONE[0], n: 1 } }, shelf); release(); await v.pg.waitForFunction(() => PORTAL.formula.born(), null, { timeout: 20000 }); await v.pg.waitForTimeout(700); const t2 = await TD(v.pg); check(t2 === "20|6|12|21", "a rules' file that fails once is asked for once more", t2); await v.pg.close();
  v = await visit("/", fx.slide, { lost: { id: ONE[0], n: 99 } }, shelf); release(); await v.pg.waitForFunction(() => { const m = document.querySelector(".sd"); return m && /could not be read/.test(m.textContent); }, null, { timeout: 20000 }).catch(() => {}); const t3 = await TD(v.pg), said3 = await v.pg.evaluate(() => (document.querySelector(".sd") || {}).textContent || "");
  const lost = await v.pg.evaluate(async (fx) => { const X = PORTAL.cells, P = PORTAL.shell.pages, no = (p) => p.then(() => "done", (e) => e.message); await P.load(fx.id); const sh = X.act(X.sheet(P.cellsOf(fx.id)), { k: "put", at: [1, 1], t: "90" }); return [await no(P.retype(fx.id, null, sh)), await no(PORTAL.sources.sheets("Boxes.xlsx", new Uint8Array(fx.file))), await no(PORTAL.formula.ready()), X.shows(P.cellsOf(fx.id), 1, 2)]; }, fx);
  await v.pg.click("#portal-save"); await box(v.pg, 20000); await v.pg.click('.pz-kinds [data-k="html"]'); await v.pg.click("#dl-go"); await v.pg.waitForTimeout(1500); const st = await v.pg.evaluate(() => (document.querySelector(".pz-state") || {}).textContent || "");
  const NO = /^Some formulas could not be read, so nothing is worked out with them\. Open the app again\.$/; check(t3 === "20|5|\u2026|21" && /Some formulas could not be read/.test(said3) && lost.slice(0, 3).every((t) => NO.test(t)) && lost[3] === "10" && /Some formulas could not be read/.test(st), "where they never come: the last figure stays, never another and never #NAME?; it is said, and a Save, such a file and a Download are refused in words", JSON.stringify([t3, said3, lost, st])); await v.pg.close(); await shelf.close();
  // a dashboard's presentation file, asked for before anything has come
  v = await visit("/", WD.key, HELD); await v.pg.click("#portal-save"); release(); await box(v.pg, 30000); await v.pg.click('.pz-kinds [data-k="deck"]');
  const [pf] = await Promise.all([v.pg.waitForEvent("download", { timeout: 60000 }), v.pg.click("#dl-go")]), pb = fs.readFileSync(await pf.path());
  check(/\.pptx$/.test(pf.suggestedFilename()) && pb.length > 20000 && pb.slice(0, 2).toString() === "PK" && !v.errors.length, "a dashboard: its presentation file is written once its scripts have come", [pf.suggestedFilename(), pb.length, v.errors[0]].join(" ")); await v.close();
  // ---- the words of the languages (step SZ1): nothing in English waits for them; a first page in French does; a language chosen before they have come
  // is taken at once and spoken as they come, the same words as on a page that had them, and English is back whole
  const says = (pg) => pg.evaluate(() => { const out = [], walk = (n) => { if (n.shadowRoot) walk(n.shadowRoot); for (const x of n.childNodes) if (x.nodeType === 3) { if (x.nodeValue.trim() && !/^(STYLE|SCRIPT)$/.test(x.parentNode.nodeName)) out.push(x.nodeValue.trim()); } else if (x.nodeType === 1) { for (const a of ["title", "aria-label", "placeholder"]) if (x.getAttribute(a)) out.push(a + "=" + x.getAttribute(a)); walk(x); } }; walk(document.body); return out.join("\n"); });
  const calm = async (pg) => { let a = "", b = await says(pg); for (let i = 0; i < 20 && a !== b; i++) { a = b; await pg.waitForTimeout(500); b = await says(pg); } return b; };
  const speaks = (pg) => pg.evaluate(() => [PORTAL.shell.lang.now(), localStorage.getItem("portal.lang"), document.documentElement.lang].join());
  for (const [name, at, hold1] of [["at the address", "/", { js: ["shell-words"] }], ["in the one file", "/one", { half: "shell-words" }]]) for (const hash of ["home", WD.key]) {
    v = await visit(at, hash, hold1); const e0 = await says(v.pg), due = await v.pg.evaluate(() => PORTAL.late.due("shell-words"));
    await v.pg.evaluate(() => PORTAL.shell.lang.set("es")); await v.pg.evaluate(() => PORTAL.shell.lang.set("fr")); const s0 = await speaks(v.pg); release(); await v.pg.waitForFunction(() => !PORTAL.late.due("shell-words")); const f1 = await calm(v.pg);
    await v.pg.evaluate(() => PORTAL.shell.lang.set("en")); const e1 = await calm(v.pg), er1 = v.errors[0]; await v.pg.evaluate(() => PORTAL.shell.lang.set("fr")); const f2 = await calm(v.pg), ctx1 = v.ctx; await v.pg.close();
    // on a phone kept in French, no word is painted before it can be said (the bottom bar's names stood in English): the icons stand, the names come in French
    if (hash === "home") { holding(hold1); const cp = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: "block" }); await cp.addInitScript(() => { localStorage.setItem("portal.lang", "fr"); localStorage.setItem("portal.example", '{"v":"1"}'); }); const ph = await cp.newPage(); await ph.goto(URL0 + at + "#home", { waitUntil: "commit" }); await ph.waitForSelector(".tabs-n", { state: "attached" }); await ph.waitForTimeout(400);
      const NAMES = () => [...document.querySelectorAll(".tabs-n")].map((n) => (/^rgba\(0, 0, 0, 0\)$|transparent/.test(getComputedStyle(n).webkitTextFillColor) ? "(not painted)" : n.textContent)).join(), n0 = await ph.evaluate(NAMES), ic = await ph.evaluate(() => [...document.querySelectorAll("#portal-tabs svg")].filter((x) => x.getClientRects().length).length); release(); await ph.waitForFunction(() => !PORTAL.late.due("shell-words")); await ph.waitForTimeout(300); const n1 = await ph.evaluate(NAMES); await cp.close();
      check(/^\(not painted\)(,\(not painted\))+$/.test(n0) && ic >= 5 && /Accueil/.test(n1) && !/Home|not painted/.test(n1), name + ", a phone in French: the bottom bar's names are never painted in English", n0 + " | " + n1); }
    // the next visit starts in French: its page waits for the words and then stands in them, never first in English
    holding(hold1); const pg = await ctx1.newPage(); await pg.goto(URL0 + at + "#" + hash, { waitUntil: "commit" }); await pg.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.lang); await pg.waitForTimeout(1500);
    const none = await pg.evaluate(() => !Object.keys(PORTAL.shell.hosts).some((k) => { const n = PORTAL.shell.hosts[k]; return n.shadowRoot && n.shadowRoot.childElementCount && n.getBoundingClientRect().height > 50; })); release();
    await pg.waitForFunction(() => Object.keys(PORTAL.shell.hosts).some((k) => { const n = PORTAL.shell.hosts[k]; return n.shadowRoot && n.shadowRoot.childElementCount && n.getBoundingClientRect().height > 50; })); const f3 = await calm(pg); await ctx1.close();
    const away = (a, b) => { const A = a.split("\n"), B = b.split("\n"); return A.filter((x, i) => x !== B[i]).slice(0, 3).join(" | "); };
    check(due && e0.length > 200 && s0 === "fr,fr,fr" && f1 !== e1 && f1 === f2 && !er1, name + ", " + hash + ": it stands in English before the words have come; French chosen then is spoken as they come", JSON.stringify([due, e0.length, s0, f1 === f2, away(f1, f2), er1]));
    check(none && f3.split("\n").length > 20 && !/=Settings: text size/.test(f3), name + ", " + hash + ": a first page in French waits for the words and stands in them", JSON.stringify([none, f3.length]));
  }
} catch (e) { check(false, "the walk ran to its end", e.stack); }
release(); await browser.close(); server.closeAllConnections(); server.close(); fs.rmSync(DIR, { recursive: true, force: true });
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
