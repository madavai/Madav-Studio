// The one window (step EN6; templates/win.js, PORTAL.win.open) opened in a browser with places of its own: node tools/check-win.mjs
// (run by tests/test_win.py; it needs a browser and says so and passes where there is none). It holds what every window of the app is:
// its title and the line under it, its × at the corner, full screen beside it on a large one, its buttons at the foot's right with the
// main one last, no foot with nothing to confirm, the page behind only dimmed; how it shuts (the ×, Escape, a press outside: observation
// 457); Tab inside it; a window in a view's own root; one in the top layer; the windows shut together.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url), read = (...p) => fs.readFileSync(path.join(ROOT, "templates", ...p), "utf8");
let chromium = null; try { chromium = require("playwright").chromium; } catch (e) {}
if (!chromium) { console.log("skipped: no browser to open the window in (the walkthrough's block EN6 holds it where there is one)"); process.exit(0); }
let bad = 0, n = 0; const ok = (c, m, said) => { n++; if (!c) { bad++; console.log("FAIL: " + m + (said ? "  (" + said + ")" : "")); } }, J = JSON.stringify;
const TOKENS = ":root{--sp-4:4px;--sp-8:8px;--sp-12:12px;--sp-16:16px;--sp-24:24px;--ctl-h:32px;--bg:#fff;--panel:#fff;--line:#ddd;--line-firm:#bbb;--acc:#06c;--veil:rgba(0,0,0,.45);--rd-9:9px;--rd-btn:9px;--du-200:1ms;--fz-14:14px;--fz-16:16px}";
const block = (s) => /\/\* ---- the one window \([^]*?end of the one window \*\//.exec(s)[0], heads = ":where(.hd,.pz-top)>:where(.hd-m){flex:1 1 0;min-width:0;display:grid;gap:4px}*{box-sizing:border-box}.pz-card h2,.pz-card p{margin:0}";
const FULL = /@media \(min-width:641px\)\{\.win-full[^\n]*/.exec(read("shell.css"))[0];
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1280, height: 800 } }), errs = []; page.on("pageerror", (e) => errs.push(e.message));
const ESC = async () => { await page.keyboard.press("Escape"); await page.waitForTimeout(40); };      // a key heard outside the window is answered once every listener has heard it
await page.setContent("<!doctype html><html><head><style>" + TOKENS + block(read("shell.css")) + heads + FULL + "</style></head><body><p id='behind'>The page</p><div id='view'></div></body></html>");
await page.addScriptTag({ content: read("away.js") }); await page.addScriptTag({ content: read("win.js") });
await page.evaluate((css) => {
  window.said = []; const sr = document.getElementById("view").attachShadow({ mode: "open" }); sr.innerHTML = "<style>" + css + "</style>"; window.SR = sr;
  window.B = (t, main) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; if (main) b.className = "pz-go"; return b; };
  window.P1 = (t) => { const p = document.createElement("p"); p.textContent = t; return p; };
  window.big = (more) => PORTAL.win.open(Object.assign({ id: "w1", title: "Edit the figures", line: "Targets", body: P1("What it holds"), foot: [B("Save", 1), B("Cancel")], full: { key: "t1", id: "w1-full" }, closed: () => said.push("closed") }, more));
  window.look = (w) => { const c = w.el, R = (e) => e.getBoundingClientRect(), r = R(c), cs = getComputedStyle(w.back), x = R(w.x), f = c.querySelector(".win-fb"), bs = w.foot ? [...w.foot.querySelectorAll("button")] : [];
    return { title: c.querySelector("h2").textContent, line: (c.querySelector(".hd-l") || {}).textContent || "", under: !c.querySelector(".hd-l") || R(c.querySelector(".hd-l")).top >= R(c.querySelector("h2")).bottom - 1, corner: [Math.round(r.right - x.right), Math.round(x.top - r.top)], full: f ? Math.round(x.left - R(f).right) : null,
      foot: bs.map((b) => b.textContent), right: bs.length ? Math.round(r.right - R(bs[bs.length - 1]).right) : null, blur: cs.backdropFilter, veil: cs.backgroundColor, says: (w.back.tagName === "DIALOG" ? w.back : c).getAttribute("aria-label"), modal: (w.back.tagName === "DIALOG" ? w.back : c).getAttribute("aria-modal"), mid: Math.abs((r.left + r.right) / 2 - innerWidth / 2) < 2 }; };
}, TOKENS + block(read("styles", "portal.css")) + heads);
const a = await page.evaluate(() => { window.W = big(); return look(W); });
ok(a.title === "Edit the figures" && a.line === "Targets" && a.under && a.says === "Edit the figures" && a.modal === "true" && a.mid, "a window says its title and the line under it, in the middle of the page", J(a));
ok(a.corner[0] === a.corner[1] && a.corner[0] <= 25 && a.full === 8, "its × stands at the corner, full screen beside it", J(a));
ok(a.foot.join() === "Cancel,Save" && a.right === a.corner[0], "its buttons stand at the foot's right, the main one last, though the place named it first", J(a));
ok(a.blur === "none" && a.veil === "rgba(0, 0, 0, 0.45)", "the page behind is only dimmed", J(a));
await page.click("#w1-full"); const f1 = await page.evaluate(() => { const r = W.el.getBoundingClientRect(); return [r.width, r.height]; }); await ESC(); const f2 = await page.evaluate(() => [W.el.isConnected, W.el.getBoundingClientRect().width < innerWidth]);
ok(J(f1) === "[1280,800]" && f2[0] && f2[1], "full screen fills the screen; Escape brings the window back first", J([f1, f2]));
await page.evaluate(() => W.x.focus()); const tabs = []; for (let i = 0; i < 6; i++) { await page.keyboard.press("Tab"); tabs.push(await page.evaluate(() => W.el.contains(document.activeElement))); }
ok(tabs.every(Boolean), "Tab stays inside the window", J(tabs));
await ESC(); ok(await page.evaluate(() => !W.el.isConnected && said.join() === "closed" && PORTAL.away.held() === 0), "Escape shuts it, told once");
const b1 = await page.evaluate(() => { said = []; window.W = big({ foot: null, line: null }); return look(W); });
ok(b1.foot.length === 0 && b1.line === "", "with nothing to confirm it has no foot", J(b1));
await page.click(".pz-x"); ok(await page.evaluate(() => !W.el.isConnected && said.join() === "closed"), "its × shuts it");
await page.evaluate(() => { said = []; window.W = big({ esc: () => { said.push("cancel"); W.close(); }, out: () => { said.push("keep"); W.close(); } }); }); await page.mouse.click(8, 8);
const o1 = await page.evaluate(() => { const s = said.join(); said = []; window.W = big({ esc: () => { said.push("cancel"); W.close(); }, out: () => { said.push("keep"); W.close(); } }); return s; }); await page.click(".pz-x");
ok(o1 === "keep,closed" && (await page.evaluate(() => said.join())) === "cancel,closed", "a press outside is the place's own (it keeps), its × is its Cancel", o1);
const two = await page.evaluate(() => { window.W = big({ id: "under" }); window.W2 = big({ id: "over", full: null }); return 1; }); await ESC();
ok(two && await page.evaluate(() => W.el.isConnected && !W2.el.isConnected), "of two windows Escape shuts the upper one alone"); await page.evaluate(() => W.close());
const v = await page.evaluate(() => { said = []; let leaked = 0; document.getElementById("view").addEventListener("click", () => leaked++); window.W = big({ root: SR }); W.el.click(); return Object.assign(look(W), { leaked, views: PORTAL.win.views().length }); }); await ESC();
ok(v.foot.join() === "Cancel,Save" && v.right === v.corner[0] && v.blur === "none" && v.leaked === 0 && v.views === 1 && await page.evaluate(() => !W.el.isConnected), "a window in a view's own root is the same window, its presses not the view's", J(v));
const t = await page.evaluate(() => { said = []; window.W = big({ top: true, id: "tl", full: null }); return Object.assign(look(W), { open: W.back.open, id: W.back.id }); }); await ESC();
ok(t.open && t.id === "tl" && t.foot.join() === "Cancel,Save" && await page.evaluate(() => !W.el.isConnected && said.join() === "closed"), "a window over everything stands in the top layer, the same window", J(t));
const all = await page.evaluate(() => { said = []; big({ id: "a", cls: "one" }); big({ id: "b" }); PORTAL.win.shut(".one"); const l = document.querySelectorAll(".pz-card").length; PORTAL.win.shut(); return [l, document.querySelectorAll(".pz-card").length, said.length, PORTAL.away.held()]; });
ok(J(all) === "[1,0,2,0]", "the windows over the page are shut together, or those that match, each told", J(all));
const w9 = await page.evaluate(() => { window.W = big(); W.buttons([B("Back"), B("Next", 1)]); W.line("Step 2"); const r = look(W); W.close(); return r; });
ok(w9.foot.join() === "Back,Next" && w9.line === "Step 2", "its buttons and its line change while it stands", J(w9));
ok(errs.length === 0, "no script error", errs.join(" ; "));
await browser.close();
console.log(bad ? bad + " of " + n + " failed" : "all passed (" + n + " checks)");
process.exit(bad ? 1 : 0);
