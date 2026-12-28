// One rule for whatever a click or a tap opens (observation 451): node tools/check-away.mjs
// templates/away.js (PORTAL.away) against a stand-in page: a press outside shuts what is open, a press on its opener or inside it keeps
// it, opening another shuts the first, what was opened from inside one stays with it, a window over the page shuts nothing under it,
// a new address shuts everything, and a place that shut its own lets it go. A window over the page (observation 457) shuts at a press on
// its veil or anywhere outside it, it alone, never the window under it, and the press does not reach the page.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "away.js"), "utf8");
const pure = SRC.slice(0, SRC.indexOf("// ---- the page"));
check(!/\b(document|addEventListener|querySelector|setTimeout|Date)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure part names no page, no clock");

// a stand-in page: nodes with a parent, a host for a shadow root, attributes; the document's and the window's listeners kept
const L = { doc: {}, win: {} };
function node(name, parent, at) {
  const n = { name, parentNode: parent || null, kids: [], at: at || {}, classList: { contains: (c) => (n.at.class || "").split(" ").includes(c) }, getAttribute: (k) => (k in n.at ? n.at[k] : null) };
  if (parent) parent.kids.push(n);
  n.remove = () => { if (n.parentNode) n.parentNode.kids = n.parentNode.kids.filter((k) => k !== n); n.parentNode = null; };
  Object.defineProperty(n, "isConnected", { get: () => { let x = n; while (x) { if (x === BODY) return true; x = x.parentNode || x.host; } return false; } });
  return n;
}
const BODY = node("body");
const W = { addEventListener: (t, f) => { L.win[t] = f; }, removeEventListener: (t, f) => { if (L.win[t] === f) delete L.win[t]; } };
const D = { addEventListener: (t, f) => { L.doc[t] = f; }, activeElement: null };
new Function("window", "document", SRC)(W, D);
const A = W.PORTAL.away;
function pathOf(n) { const p = []; let x = n; while (x) { p.push(x); x = x.parentNode || x.host; } return p; }
const press = (n, moved) => { const ev = { composedPath: () => pathOf(n), target: n, clientX: 5, clientY: 5 }; L.doc.pointerdown(ev); if (L.win.pointerup) L.win.pointerup({ type: "pointerup", clientX: 5, clientY: 5 + (moved || 0) }); };
check(typeof L.doc.pointerdown === "function" && typeof L.win.hashchange === "function", "one press listener on the document and one on a new address");
check(A.depth([1, 2, 3], (x) => x < 3) === 1 && A.depth([], () => true) === -1 && A.depth([1], () => false) === -1, "depth: the last entry it holds, else -1");

// the bar: two keys, each opening a panel in the body; a page with a shadow root holding a tile's three dots
const bar = node("bar", BODY), gear = node("gear", bar), bell = node("bell", bar), other = node("page", BODY);
const host = node("host", BODY), sr = node("root", null); sr.host = host; const dots = node("dots", sr), tile = node("tile", sr);
let shut = [];
function opens(name, parent, by) { const box = node(name, parent); A.open(box, { by, shut: () => { shut.push(name); box.remove(); A.done(box); } }); return box; }

const set = opens("settings", BODY, gear);
press(set); check(!shut.length && A.held() === 1, "a press inside it keeps it");
press(gear); check(!shut.length && A.held() === 1, "a press on its own key keeps it (that key's click toggles it)");
press(other); check(shut.join() === "settings" && A.held() === 0, "a press anywhere else shuts it");

shut = []; opens("attention", BODY, bell); opens("settings", BODY, gear);
check(shut.join() === "attention" && A.held() === 1, "opening another shuts the first: never two panels stacked (observation 451)");

shut = []; A.all(); shut = [];
const s2 = opens("settings", BODY, gear), drop = node("lang", s2), list = opens("languages", s2, drop);
check(A.held() === 2 && !shut.length, "a list opened from inside Settings stands with it");
press(list); check(!shut.length, "a press in the list keeps both");
press(s2); check(shut.join() === "languages" && A.held() === 1, "a press in Settings outside the list shuts the list alone");
press(tile); check(shut.join() === "languages,settings" && A.held() === 0, "a press in the page, inside a view's own root, shuts Settings");

shut = []; const menu = opens("menu", sr, dots);
press(gear); check(shut.join() === "menu", "a tile's three dots, inside a view's root, shut at a press on the bar");

shut = []; opens("menu", sr, dots); const veil = node("veil", BODY, { class: "pz-back" }), win = node("colours", veil, { "aria-modal": "true" });
press(win); check(!shut.length && A.held() === 1, "a press inside a window over the page shuts nothing under it");
const sheet = node("sheet", BODY, { "aria-modal": "true" }); A.all(); shut = [];
A.open(sheet, { shut: () => { shut.push("sheet"); sheet.remove(); } }); const inSheet = node("key", sheet);
press(inSheet); check(!shut.length, "a sheet of its own is held: a press in it keeps it");
press(node("sheet-veil", BODY)); check(shut.join() === "sheet", "and a tap on its veil shuts it");

shut = []; const m2 = opens("menu2", BODY, gear); A.done(m2); press(other); check(!shut.length && A.held() === 0, "a place that shut its own lets it go: nothing is shut twice");
const m3 = opens("menu3", BODY, gear); m3.remove(); check(A.held() === 0, "a box taken out of the page is let go");
shut = []; opens("a", BODY, gear); L.win.hashchange(); check(shut.join() === "a" && A.held() === 0, "a new address shuts everything");
shut = []; { const st = node("stays", BODY); A.open(st, { by: bell, stay: true, shut: () => { shut.push("stays"); st.remove(); } }); L.win.hashchange(); check(!shut.length && A.held() === 1, "but what says `stay` (its place follows the address itself)"); press(other); check(shut.join() === "stays" && A.held() === 0, "which a press elsewhere still shuts"); }
// ---- windows (observation 457)
function winOn(name) { const back = node(name + "-veil", BODY, { class: "pz-back" }), card = node(name, back, { "aria-modal": "true" }); A.open(card, { win: true, shut: () => { shut.push(name); back.remove(); } }); return { back, card }; }
const spent = () => { const ev = { type: "click", isTrusted: true, detail: 1, preventDefault() {}, stopImmediatePropagation() { this.eaten = 1; } }; if (L.win.click) L.win.click(ev); return !!ev.eaten; };
shut = []; opens("panel", BODY, gear); const w1 = winOn("w1");
check(!shut.length && A.held() === 2, "a window opened over a panel shuts nothing under it");
press(node("field", w1.card)); check(!shut.length, "a press inside the window shuts nothing");
const w2 = winOn("w2"); const l2 = opens("list", BODY, node("sel", w2.card)); press(w2.card); check(shut.join() === "list" && A.held() === 3, "a list opened from the top window shuts at a press in that window, the window stays");
opens("list2", BODY, null); check(!shut.includes("w2") && A.held() === 4, "what opens over a window never shuts the window"); shut = [];
press(w2.back, 60); check(!shut.length && A.held() === 4, "a finger dragged on the veil shuts nothing (observation 455's page behind still)");
press(w2.back); check(shut.join() === "list2,w2" && A.held() === 2, "a press on the top window's veil shuts it, with what was opened over it, and never the window under it", shut.join());
check(spent(), "the click of that press is not the page's under the veil"); check(!spent(), "the next click is the page's again");
shut = []; const cw = node("colours", BODY, { "aria-modal": "true" }); press(cw); check(!shut.length && A.held() === 2, "a press on the Colours window, never handed here, shuts nothing under it"); cw.remove();
{ const o = opens("offer", BODY, node("up", w1.card)); press(node("way", o)); check(!shut.length && A.held() === 3, "nor does a press in a small card opened from a panel or a window (Bring in's offer, step EN3)"); A.done(o); o.remove(); }
press(bell); check(shut.join() === "w1" && A.held() === 1 && !spent(), "a press on anything else outside a window shuts it too"); 
shut = []; press(other); check(shut.join() === "panel", "and the panel under it shuts at the next press elsewhere");
shut = []; const w3 = winOn("w3"); L.win.hashchange(); check(!shut.length && A.held() === 1, "a new address leaves a window to its own act"); w3.back.remove();
{ const b = node("form", BODY); let heard = 0; const f = node("in", b); f.blur = () => { heard++; }; A.open(b, { shut: () => { shut.push("form:" + heard); } }); D.activeElement = f; shut = []; press(other); check(shut.join() === "form:1", "a field being typed in gives its words before the box is shut", shut.join()); D.activeElement = null; }
{ let own = node("band", BODY); const p = node("pane", BODY); shut = []; A.open(p, { by: () => own, shut: () => { shut.push("pane"); p.remove(); } }); own.remove(); own = node("band2", BODY); press(own); check(!shut.length, "`by` as a function: what is its own as the press comes (the band drawn again)"); press(other); check(shut.join() === "pane", "and a press elsewhere shuts it"); }
{ A.all(); const rail = node("rail", BODY), chip = node("chip", rail), stage = node("stage", BODY), p = node("mid", BODY); shut = []; A.open(p, { by: () => [null, rail, stage], shut: () => { shut.push("mid"); p.remove(); } });
  const m = opens("tool", BODY, chip); check(!shut.length && A.held() === 2, "what a key on a panel's own ground opens (its `by` as a function: the band's rail) stays with it", shut.join());
  press(node("line", m)); check(!shut.length, "a press in it keeps both"); press(stage); check(shut.join() === "tool" && A.held() === 1, "a press on that ground shuts it alone");
  shut = []; const r = node("rightclick", BODY); A.open(r, { of: stage, shut: () => { shut.push("rightclick"); r.remove(); } }); check(!shut.length && A.held() === 2, "nor does a right click's menu there (`of`) shut the panel");
  press(other); check(shut.join() === "rightclick,mid" && A.held() === 0, "a press really outside shuts them all");
  shut = []; const p2 = node("mid2", BODY); A.open(p2, { by: () => rail, shut: () => { shut.push("mid2"); p2.remove(); } }); opens("elsewhere", BODY, gear); check(shut.join() === "mid2" && A.held() === 1, "what a key elsewhere opens still shuts it"); A.all(); }
// ---- Escape (observation 457's follow-up)
{ A.all(); shut = []; const key = (o) => { const ev = Object.assign({ key: "Escape", defaultPrevented: false, composedPath: () => [BODY], target: BODY }, o); L.doc.keydown(ev); if (o && o.first) o.first(); L.win.keydown(ev); return new Promise((r) => setTimeout(r, 5)); };
  const wn = winOn("under"); const m = opens("menu", BODY, node("k", wn.card)); await key(); check(shut.join() === "menu" && A.held() === 1, "Escape shuts the last thing open alone", shut.join());
  await key({ defaultPrevented: true }); check(A.held() === 1, "an Escape a place answered itself shuts nothing more");
  const m2 = opens("own", BODY, node("k2", wn.card)); await key({ first: () => { m2.remove(); A.done(m2); } }); check(A.held() === 1 && !shut.includes("under"), "nor one by which a place shut its own: never the thing under it too");
  await key({ composedPath: () => [{ type: "search", value: "words" }] }); check(A.held() === 1, "a search field with words is cleared first");
  await key(); check(shut.includes("under") && A.held() === 0, "then Escape shuts the window");
  const c = node("card", BODY); A.open(c, { esc: () => { shut.push("cancel"); c.remove(); }, shut: () => { shut.push("kept"); c.remove(); } }); await key(); check(shut.includes("cancel") && !shut.includes("kept"), "Escape is a place's Cancel where it hands one: nothing is kept by it"); }
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
