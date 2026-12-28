// A rule of the app is given once (24 December 2026: a switch of the sheet's took the name of `PORTAL.grid.offers`, the grid's rule of what a
// column's filter offers, and no filter opened on a list from a file): node tools/check-names.mjs [<page>] (run by tests/test_core_engine.py;
// it needs a browser and says so where there is none). The checks' page is opened with a watch on PORTAL, on what stands on it and on what stands
// on that: every write that puts a function in the place of another is told, whichever way the name is said (a short name for its place,
// Object.assign, a name made as it runs), in every script of the page. An empty slot filled later is none; what is meant stands in MEANT.
// Not seen: a downloaded file, whose names are shortened, and what is written only after a press.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url);
const MEANT = {      // each calls the one it takes the place of
  "PORTAL.ingest.keep": "what is kept marks the workspace as changed (shell/settings.js; with an account shell/mine.js too)",
  "PORTAL.ingest.forget": "as keep", "PORTAL.ingest.restore": "as keep",
};
let chromium = null; try { chromium = require("playwright").chromium; } catch (e) {}
if (!chromium) { console.log("skipped: no browser to open the page in"); process.exit(0); }
const FILE = process.argv[2] ? path.resolve(process.argv[2]) : require("./testpage.js").file();
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const WATCH = () => {
  const LOG = (window.__over = []), raw = new WeakMap(), made = new WeakMap();
  const plain = (v) => !!v && (typeof v === "function" || (typeof v === "object" && [Object.prototype, null].includes(Object.getPrototypeOf(v))));
  const watch = (o, at, deep) => {
    if (!plain(o) || raw.has(o)) return o; if (made.has(o)) return made.get(o);
    const p = new Proxy(o, {
      get(t, k) { const v = t[k], d = Object.getOwnPropertyDescriptor(t, k); return typeof k !== "string" || deep <= 0 || k === "prototype" || (d && !d.configurable && !d.writable) || !plain(v) ? v : watch(v, at + "." + k, deep - 1); },
      set(t, k, v, on) {
        if (raw.has(v)) v = raw.get(v); if (on !== made.get(t)) return Reflect.defineProperty(on, k, { value: v, writable: true, enumerable: true, configurable: true });      // a thing made from it (a stand-in) writes on itself
        if (typeof k === "string" && Object.prototype.hasOwnProperty.call(t, k) && typeof t[k] === "function" && typeof v === "function" && t[k] !== v) LOG.push(at + "." + k);
        t[k] = v; return true; } });
    made.set(o, p); raw.set(p, o); return p; };
  let top = watch({}, "PORTAL", 2); Object.defineProperty(window, "PORTAL", { configurable: true, get: () => top, set: (v) => { top = watch(v, "PORTAL", 2); } });
};

const over = async (page, wait) => { await page.waitForTimeout(wait); return page.evaluate(() => [...new Set(window.__over)].sort()); };
const browser = await chromium.launch(), errs = [];
{ // the watch itself: each way a name is said is heard, a slot filled and a stand-in are not
  const p = await browser.newPage(); await p.addInitScript(WATCH); await p.goto("about:blank");
  await p.evaluate(() => { window.PORTAL = {}; const P = PORTAL, g = { a: () => 1, b: () => 1, c: () => 1, d: null }; P.grid = g; P.shell = { deep: { e: () => 1 } };
    P.grid.a = () => 2; Object.assign(PORTAL.grid, { b: () => 2 }); const L = PORTAL.shell.deep; L["e"] = () => 2; P.grid.d = () => 1; const s = Object.create(PORTAL.grid); s.c = () => 2; });
  const got = await over(p, 0); check(JSON.stringify(got) === JSON.stringify(["PORTAL.grid.a", "PORTAL.grid.b", "PORTAL.shell.deep.e"]), "a rule written over is heard by its name, by Object.assign and by a short name for its place; an empty slot filled and a stand-in made from it are not", got.join(", ")); await p.close(); }
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } }); p.on("pageerror", (e) => errs.push(e.message)); await p.addInitScript(WATCH);
await p.route("https://portal.test/**", (r) => r.fulfill({ contentType: "text/html", body: fs.readFileSync(FILE, "utf8") })); await p.goto("https://portal.test/index.html#home"); await p.waitForLoadState("load");
const read = await p.evaluate(() => [...document.querySelectorAll("script[id]")].filter((s) => PORTAL.late.due(s.id)).map((s) => s.id).concat(["editor", "tcards", "chooser", "panel"].filter((k) => !PORTAL[k])));
check(!read.length, "every script of the page has run, those after the first screen too", read.join(", "));
const got = await over(p, 1500), wrong = got.filter((k) => !MEANT[k]), unused = Object.keys(MEANT).filter((k) => !got.includes(k));
check(!wrong.length, "no file writes over a rule that another file gave", wrong.join(", ")); check(!unused.length, "each write that is meant is still made (else it leaves the list)", unused.join(", "));
check(!errs.length, "the page opens with no error", errs.slice(0, 3).join(" | "));
await browser.close(); console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
