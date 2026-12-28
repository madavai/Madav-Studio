// The chooser as a gallery window with previews and a side panel of options (plan step SH1; templates/chooser.js, `desc.wide`), opened
// by a second caller that is not the Shapes window: node tools/check-chooser.mjs (run by tests/test_chooser.py; it needs a browser, as
// the walkthrough does, and says so and passes where there is none). The caller hands the window values only: three large cards
// ("ways of stepping") and four small tiles, a side of the panel's own rows (step EN8): a text, a picker, a seg, a slider, a button and a control of its own,
// the words of its buttons. It holds what the Steps and Controllers windows (plan step SG1) will rely on: the cards in two sizes,
// the marker that follows the scroll and jumps, the panel's rows calling `set`, the drawing made again, the field that narrows and
// makes, full screen and back, Escape, a phone's width; and that a window that names none of the new parts is the window it was.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), require = createRequire(import.meta.url);
let chromium = null; try { chromium = require("playwright").chromium; } catch (e) {}
if (!chromium) { console.log("skipped: no browser to open the window in (the walkthrough's block \"The Shapes window\" holds it where there is one)"); process.exit(0); }
let bad = 0, n = 0; const ok = (c, m, said) => { n++; if (!c) { bad++; console.log("FAIL: " + m + (said ? "  (" + said + ")" : "")); } }, J = JSON.stringify;
const css = fs.readFileSync(path.join(ROOT, "templates", "shell.css"), "utf8"), js = fs.readFileSync(path.join(ROOT, "templates", "chooser.js"), "utf8"), win = fs.readFileSync(path.join(ROOT, "templates", "win.js"), "utf8");      // the one full-screen button (step WIN1)
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1280, height: 800 } }), errs = []; page.on("pageerror", (e) => errs.push(e.message));
await page.setContent("<!doctype html><html><head><style>:root{--sp-4:4px;--sp-8:8px;--sp-12:12px;--sp-16:16px;--sp-24:24px;--sp-32:32px;--ctl-h:32px;--bg:#fff;--panel:#fff;--panel2:#f4f4f4;--line:#ddd;--line-firm:#bbb;--acc:#06c;--on-acc:#fff}" + css.replace(/<\/style/g, "") + "</style></head><body></body></html>");
await page.addScriptTag({ content: fs.readFileSync(path.join(ROOT, "templates", "away.js"), "utf8") }); await page.addScriptTag({ content: win }); await page.addScriptTag({ content: fs.readFileSync(path.join(ROOT, "templates", "panel.js"), "utf8") }); await page.addScriptTag({ content: js });
// the second caller: values and functions of its own, nothing of shapes
await page.evaluate(() => {
  const st = (window.ST = { key: "", name: "", look: "a", gap: 2, n: 3, lit: false, made: null, sets: [], draws: 0 }), box = (t, w, h) => { const d = document.createElement("div"); d.textContent = t; d.className = "t-draw"; d.style.cssText = "width:" + w + "px;height:" + h + "px;background:#cde"; return d; };
  const cards = [["fade", "Fade through", "One step fades into the next"], ["push", "Push along", "Each step pushes the one before aside"], ["grow", "Grow in place", "A step grows where it stands"]], tiles = ["Dots", "Numbers", "Letters", "Bars"], more = Array.from({ length: 40 }, (_, i) => "Mark " + (i + 1));
  window.WIN = PORTAL.chooser.open({ id: "t-win", title: "Ways of stepping", lede: "Pick one, try it, then use it.", stateId: "t-state", wide: true, full: { id: "t-full" }, marks: "Kinds", sideNone: "Nothing chosen yet.",
    say: { id: "t-say", label: "Say it", placeholder: "a word", go: { id: "t-saygo", words: "Use it" }, none: "Nothing by that name.", read: (w) => ({ text: w ? "Read: " + w : "" }) },
    go: { id: "t-make", words: "Use this way" },
    groups: [{ id: "t-cards", title: "Ways", sig: () => "c", items: () => cards.map((c) => ({ key: c[0], name: c[1], line: c[2], live: true, draw: () => box(c[0], 200, 110) })) },
      { id: "t-tiles", title: "Marks", size: "tile", sig: () => "t", items: () => tiles.map((t) => ({ key: "m:" + t, name: t, draw: () => box(t[0], 60, 40) })) },
      { id: "t-more", title: "More marks", size: "tile", sig: () => "m", items: () => more.map((t) => ({ key: "x:" + t, name: t, draw: () => box("x", 60, 40) })) }],
    chosen: () => st.key, pick: (g, k) => { st.key = k; st.name = k; },
    state: () => (st.key ? { text: st.n + " of " + st.name, ok: true } : { text: "Pick one.", ok: false }),
    side: () => (st.key ? { title: st.name, line: "As it would play.", draw: (w) => { st.draws++; return box(st.name + " " + st.look + " " + st.gap + " " + st.n, w, 100); }, rows: [
      { ctl: "text", id: "t-words", label: "Words", place: "Words", max: 20, get: () => st.words || "", set: (v) => { st.words = v; st.sets.push("words"); } },
      { ctl: "seg", tiles: true, id: "t-look", label: "Look", opts: [["a", "Plain", () => box("a", 30, 30)], ["b", "Bold", () => box("b", 30, 30)]], get: () => st.look, set: (v) => { st.look = v; st.sets.push("look"); } },
      { ctl: "seg", id: "t-n", label: "How many", opts: [[2, "2"], [3, "3"], [4, "4"]], get: () => st.n, set: (v) => { st.n = v; st.sets.push("n"); } },
      { ctl: "slider", id: "t-gap", label: "Gap", min: 0, max: 10, step: 1, get: () => st.gap, set: (v) => { st.gap = v; st.sets.push("gap"); } },
      { ctl: "button", id: "t-lit", label: "Lit", words: "Lit", pressed: () => st.lit, act: () => { st.lit = !st.lit; st.sets.push("lit"); } },
      { ctl: "custom", key: "own", label: "Own", make: () => { const b = document.createElement("button"); b.id = "t-own"; b.textContent = "mine"; return b; } }] } : null),
    make: () => { st.made = st.key; } });
});
const S = () => page.evaluate(() => { const w = document.getElementById("t-win"), main = w && w.querySelector(".cz-main"); if (!w) return { gone: true, made: ST.made }; const vis = (x) => !x.hidden && !x.closest("[hidden]");
  return { wide: w.classList.contains("cz-wide"), full: w.classList.contains("cz-full"), cards: w.querySelectorAll("#t-cards .cz-c.cz-live").length, tiles: w.querySelectorAll(".cz-tiles .cz-c").length, shown: [...w.querySelectorAll(".cz-c")].filter(vis).length,
    marks: [...w.querySelectorAll(".cz-mark")].filter(vis).map((m) => m.textContent), lit: (w.querySelector(".cz-mark.on") || {}).textContent || "", top: Math.round(main.scrollTop), none: (w.querySelector(".cz-sidenone") || {}).textContent || "", title: (w.querySelector(".cz-side h3") || {}).textContent || "",
    rows: [...w.querySelectorAll(".cz-side .pn-row")].map((r) => r.getAttribute("data-ctl")), prev: (w.querySelector(".cz-prev .t-draw") || {}).textContent || "", state: document.getElementById("t-state").textContent, go: !document.getElementById("t-make").disabled,
    note: (w.querySelector(".cz-saynote") || {}).textContent || "", nonef: (() => { const x = w.querySelector(".cz-main > .cz-none"); return x && !x.hidden ? x.textContent : ""; })(), box: (() => { const r = w.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })(), sets: ST.sets.slice(), made: ST.made, over: document.documentElement.scrollWidth > window.innerWidth + 1,
    sideUnder: (() => { const a = main.getBoundingClientRect(), b = w.querySelector(".cz-side").getBoundingClientRect(); return b.top >= a.bottom - 2; })(), fullWords: document.getElementById("t-full").title }; });
const wait = (ms) => page.waitForTimeout(ms);
await wait(300); const a = await S();
ok(a.wide && a.cards === 3 && a.tiles === 44 && J(a.marks) === J(["Ways", "Marks", "More marks"]) && a.lit === "Ways" && a.none === "Nothing chosen yet." && !a.go && a.state === "Pick one." && a.fullWords === "Full screen",
  "a second caller's window: its large cards and its small tiles in one scroll, a marker a group with the first lit, the panel saying nothing is chosen, the button off", J(a));
await page.click('.cz-mark[data-for="t-more"]'); await wait(200); const b = await S();
ok(b.top > 100 && b.lit === "More marks" && b.shown === 47, "a press on a marker scrolls to its group and lights it; no card is put away", J([b.top, b.lit, b.shown]));
await page.evaluate(() => { document.querySelector("#t-win .cz-main").scrollTop = 0; }); await wait(200); const b2 = await S();
ok(b2.lit === "Ways", "the marker follows the scroll back", b2.lit);
await page.click('#t-win [data-key="push"]'); await wait(200); const c = await S();
ok(c.title === "push" && J(c.rows) === J(["text", "seg", "seg", "slider", "button", "custom"]) && c.prev === "push a 2 3" && c.go && c.state === "3 of push", "a card chosen: the panel draws it and lays its rows, in the order given; the foot says what is chosen", J(c));
await page.fill("#t-words", "hello"); await page.click('#t-win [data-key="t-look"] [data-v="b"]'); await wait(100); await page.click('#t-win [data-key="t-n"] [data-v="4"]'); await wait(100);
await page.evaluate(() => { const r = document.getElementById("t-gap"); r.value = "7"; r.dispatchEvent(new Event("input", { bubbles: true })); }); await page.click("#t-lit"); await wait(150); const d = await S();
ok(J(d.sets.filter((x, i, l) => l.indexOf(x) === i)) === J(["words", "look", "n", "gap", "lit"]) && d.prev === "push b 7 4" && d.state === "4 of push" && (await page.evaluate(() => document.getElementById("t-lit").classList.contains("on") && document.getElementById("t-words").value === "hello" && !!document.getElementById("t-own"))),
  "each row calls the caller's own set; the drawing is made again with what was set, the foot follows, a button stays lit, words typed stay, a control of the caller's own stands in its row", J(d));
await page.fill("#t-say", "letters"); await wait(200); const e = await S();
await page.fill("#t-say", "zzzz"); await wait(200); const e2 = await S(); await page.fill("#t-say", ""); await wait(200); const e3 = await S();
ok(e.shown === 1 && J(e.marks) === J(["Marks"]) && e.note === "Read: letters" && e2.shown === 0 && e2.nonef === "Nothing by that name." && e3.shown === 47 && e3.marks.length === 3,
  "the field narrows the cards to those that hold its words (a group with none left is put away, its marker too), says what the caller read, says when nothing is left, and gives everything back when emptied", J([e.shown, e.marks, e.note, e2.nonef, e3.shown]));
// full screen is the one button of every large window (step WIN1, PORTAL.win); Escape brings the window back first, still open
await page.click("#t-full"); await wait(200); const f = await S(); await page.keyboard.press("Escape"); await wait(200); const f2 = await S();
ok(f.full && f.box[0] >= 1278 && f.box[1] >= 798 && f.fullWords === "Back to its size" && !f2.gone && !f2.full && f2.fullWords === "Full screen" && f2.box[0] < 1200, "full screen fills the screen and names its way back; Escape brings the window back, still open", J([f.box, f2.box]));
await page.setViewportSize({ width: 390, height: 800 }); await wait(250); const g = await S();
ok(!g.over && g.sideUnder && g.box[0] <= 390, "at a phone's width the window stands whole, the panel under the scroll", J(g.box));
await page.setViewportSize({ width: 1280, height: 800 }); await wait(150);
await page.dblclick('#t-win [data-key="m:Dots"]'); await wait(200); const h = await S();
ok(h.gone && h.made === "m:Dots", "a double click on a card chooses and makes it; the window closes", J(h));
// a window that names none of the new parts is the window it was
const old = await page.evaluate(() => { const w = PORTAL.chooser.open({ id: "t-old", title: "Old", groups: [{ id: "g1", title: "G", items: () => [{ key: "a", name: "A", draw: () => document.createElement("span") }] }], chosen: () => "a", state: () => ({ text: "A", ok: true }), go: { words: "Go" } });
  const b = document.getElementById("t-old"); const out = { wide: b.classList.contains("cz-wide"), marks: !!b.querySelector(".cz-marks"), side: !!b.querySelector(".cz-side"), say: !!b.querySelector(".cz-say"), main: !!b.querySelector(".cz-main"), cards: b.querySelectorAll(".cz-c").length, api: typeof w.side === "function" }; w.close(); return out; });
ok(!old.wide && !old.marks && !old.side && !old.say && !old.main && old.cards === 1, "a window that names none of the gallery's parts has none of them: it is the window it was", J(old));
ok(errs.length === 0, "no script error", errs.join(" ; "));
await browser.close();
console.log(bad ? bad + " of " + n + " failed" : "all passed (" + n + " checks)");
process.exit(bad ? 1 : 0);
