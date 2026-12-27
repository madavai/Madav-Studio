// The page at the web address with its scripts as files of their own (plan step PF6): node tools/check-split.mjs [site]
// Serves site/ as the host does (the script files kept a year by their names), opens it in a browser and holds: the home draws
// with no error, every script came from its own file, the Help (after the shell since PF6b) opens by its button's keys, a script's text reads the same through PORTAL.code, a downloaded HTML file
// downloaded is still the one file, a second visit takes the scripts from the offline copy, and without a network the app opens.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url), { chromium } = require("playwright");
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SITE = path.resolve(process.argv[2] || path.join(ROOT, "site"));
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
const asked = [];
const server = http.createServer((q, r) => {
  let f = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (f.endsWith("/")) f += "index.html"; asked.push(f);
  const p = path.join(SITE, f); if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": TYPES[path.extname(p)] || "application/octet-stream", "Cache-Control": /^\/js\//.test(f) ? "private, max-age=31536000, immutable" : "no-cache" });
  r.end(fs.readFileSync(p));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const URL0 = "http://localhost:" + server.address().port + "/";
// the example beside the page is not this check's (step NV1): each browser here says it was given the version that stands there, as the app
// remembers it (observation 436: "1" is a given example only where no version stands beside the page), so it is never added nor the page opened again
const EX = JSON.stringify({ v: fs.readFileSync(path.join(SITE, "example", "brenvo.v"), "utf8").trim() }), given = (c) => c.addInitScript((v) => { try { localStorage.setItem("portal.example", v); } catch (e) {} }, EX);
const page0 = fs.readFileSync(path.join(SITE, "index.html"), "utf8"), files = fs.readdirSync(path.join(SITE, "js"));
const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 900 }, acceptDownloads: true });
  await given(ctx);
  const pg = await ctx.newPage(), errors = [];
  pg.on("pageerror", (e) => errors.push(e.message));
  const home = () => pg.waitForFunction(() => { const h = window.PORTAL && PORTAL.shell && PORTAL.shell.hosts && PORTAL.shell.hosts.home; return !!(h && h.shadowRoot && h.shadowRoot.childElementCount && h.getBoundingClientRect().height > 50); }, null, { timeout: 60000 });
  await pg.goto(URL0 + "#home"); await home();
  const srcs = await pg.evaluate(() => Array.prototype.map.call(document.querySelectorAll("script[src]"), (s) => s.getAttribute("src")));
  check(srcs.length === files.length && srcs.every((s) => files.includes(s.slice(3))) && asked.filter((a) => a.startsWith("/js/")).length === files.length, "every script of the page came from a file of its own, named after its text, each asked for once", srcs.length + " of " + files.length);
  check(!errors.length, "the home draws with no error", errors.slice(0, 2).join(" | "));
  const same = await pg.evaluate(() => [PORTAL.code("shell-app").length, PORTAL.code("boot").length, PORTAL.code("shell-ingest").slice(0, 60)]);
  const appFile = files.find((n) => n.startsWith("shell-app.")), ingFile = files.find((n) => n.startsWith("shell-ingest."));
  check(same[0] === fs.readFileSync(path.join(SITE, "js", appFile), "utf8").length && same[1] > 1000 && same[2] === fs.readFileSync(path.join(SITE, "js", ingFile), "utf8").slice(0, 60), "a script's own text is read the same through PORTAL.code, a file of its own or written in the page");
  // the Help's book comes after the shell (plan step PF6b): F1 and "?" open the manual, Escape shuts it; no ? on the bar since step CS1
  // (observation 401: the manual opens from Settings' How to, the ? key and F1)
  const helpOpen = () => pg.waitForFunction(() => PORTAL.helpview && PORTAL.helpview.isOpen(), null, { timeout: 15000 }).then(() => true, () => false);
  const shut = async () => { await pg.keyboard.press("Escape"); return pg.waitForFunction(() => !PORTAL.helpview.isOpen(), null, { timeout: 5000 }).then(() => true, () => false); };
  check(await pg.evaluate(() => !("help" in PORTAL.shell.bar.can()) && !document.getElementById("portal-help") && PORTAL.shell.bar.plan().bar.indexOf("help") < 0), "no Help button on the bar (step CS1, observation 401): the bar's plan and what the page can do name none");
  await pg.mouse.click(5, 300); await pg.keyboard.press("F1");
  check(await helpOpen() && await shut(), "F1 opens the manual and Escape shuts it");
  await pg.keyboard.press("?");
  check(await helpOpen() && await shut(), "\"?\" opens the manual");
  // asked before the Help's file has arrived: the manual opens as soon as it stands
  {
    const c2 = await browser.newContext({ viewport: { width: 1300, height: 900 }, serviceWorkers: "block" });
    await given(c2);
    const p2 = await c2.newPage(), e2 = []; p2.on("pageerror", (e) => e2.push(e.message));
    let release; const held = new Promise((ok) => { release = ok; });
    await p2.route(/\/js\/shell-help\./, async (rt) => { await held; await rt.continue(); });
    await p2.goto(URL0 + "#home", { waitUntil: "commit" });
    await p2.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.bar && PORTAL.shell.help, null, { timeout: 60000 });
    const early = await p2.evaluate(() => [!PORTAL.helpview, typeof PORTAL.shell.help === "function"]);
    await p2.evaluate(() => PORTAL.shell.help());
    release();
    const opened = await p2.waitForFunction(() => PORTAL.helpview && PORTAL.helpview.isOpen(), null, { timeout: 30000 }).then(() => true, () => false);
    check(early[0] && early[1] === true && opened && !e2.length, "asked before its file arrives, the Help is asked for (Settings' How to, F1, the ? key) and opens once it stands", JSON.stringify(early) + " " + opened + " " + e2.slice(0, 1));
    await c2.close();
  }
  const [dl] = await Promise.all([pg.waitForEvent("download", { timeout: 60000 }), pg.evaluate(() => PORTAL.shell.saveHtml(Object.keys(PORTAL.shell.routes).filter((k) => PORTAL.shell.isPage(k)), {}))]);      // every page there is (the build's own order of pages left with step CL8)
  const file = fs.readFileSync(await dl.path(), "utf8");
  check(!/src="js\//.test(file) && /<script id="shell-app" data-part>\s*\S/.test(file) && !/PORTAL\.run\(|\beval\(/.test(file) && /<script id="boot" data-part>window\.PORTAL = /.test(file) && file.length > 1e6, "a downloaded HTML file of every page (the whole portal's file deleted, step CS1) is still one file: every script inside it as the page has it (shrunk, never scrambled, no eval: PF10), none named as a file", file.length + " bytes");
  // a second visit: the worker keeps the script files and answers them without the network
  await pg.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 30000 });
  await pg.waitForTimeout(500);
  check(asked.includes("/example/brenvo.v") && !asked.some((a) => a.startsWith("/example/brenvo.json")), "the app asks which version of the example stands beside the page, finds it given and neither adds it nor opens the page again");
  asked.length = 0; const fromWorker = [];
  pg.on("response", (r) => { if (/\/js\//.test(r.url())) fromWorker.push(r.fromServiceWorker()); });
  await pg.goto("about:blank"); await pg.goto(URL0 + "#home"); await home();
  check(fromWorker.length === files.length && fromWorker.every(Boolean) && !asked.some((a) => a.startsWith("/js/")) && asked.filter((a) => a === "/index.html").length === 1, "a second visit asks the network for the page alone; the scripts come from the offline copy", JSON.stringify(asked.slice(0, 4)));
  await ctx.setOffline(true);
  await pg.goto("about:blank"); await pg.goto(URL0 + "#home"); await home();
  check(true, "without a network the app opens from its copy, its scripts too");
  check(!errors.length, "no error on a second visit or without a network", errors.slice(0, 2).join(" | "));
  // the page itself: what it carries, beside the scripts (the one file is engine/build/split.py `whole`, byte for byte)
  check(!/<script id="(?!boot")[\w-]+"(?: data-part)?>/.test(page0) && fs.readFileSync(path.join(SITE, "sw.js"), "utf8").includes('"js/' + appFile + '"'), "the page writes no script in itself but boot, and the offline copy lists its files");
} catch (e) { check(false, "the walk ran to its end", e.message); }
await browser.close(); server.close();
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
