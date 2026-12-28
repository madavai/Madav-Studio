// What the app says, made once (step EN9): node tools/check-said.mjs
// templates/said.js (PORTAL.said) read alone with templates/history.js against a small stand-in page: one message at a time, eight seconds
// (longer only where a place waits), its Undo by itself after a step of a line with a `back`, gone when that line moves on; "click again"
// on the button itself for four seconds, everything of the button as it was after; a notice that stays until it is answered.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (n) => fs.readFileSync(path.join(ROOT, "templates", n), "utf8");
// ---- the stand-in: nodes with what said.js asks of them, and a clock moved by hand
let now = 1e6, Q = []; const tick = (ms) => { const end = now + ms; for (;;) { const t = Q.filter((x) => x.at <= end).sort((a, b) => a.at - b.at)[0]; if (!t) break; Q.splice(Q.indexOf(t), 1); now = t.at; t.f(); } now = end; };
class N {
  constructor(tag) { this.nodeName = tag; this.nodeType = tag === "#t" ? 3 : 1; this.childNodes = []; this.at = {}; this.on = {}; this.style = {}; this.offsetWidth = 100; this.offsetHeight = 40; const me = this; this.classList = { set: new Set(), add(c) { this.set.add(c); }, remove(c) { this.set.delete(c); }, contains(c) { return this.set.has(c); }, toggle(c, on) { this.set[on ? "add" : "delete"](c); } }; void me; }
  get children() { return this.childNodes; } matches() { return false; }
  get firstChild() { return this.childNodes[0] || null; } get isConnected() { let n = this; while (n.parentNode) n = n.parentNode; return n === body; }
  get id() { return this.at.id || ""; } get title() { return this.at.title || ""; } set title(v) { this.at.title = v; }
  get textContent() { return this.nodeType === 3 ? this.v : this.childNodes.map((c) => c.textContent).join(""); } set textContent(v) { this.childNodes.forEach((c) => { c.parentNode = null; }); this.childNodes = []; if (v) { const t = new N("#t"); t.v = v; this.appendChild(t); } }
  setAttribute(k, v) { this.at[k] = String(v); } getAttribute(k) { return k in this.at ? this.at[k] : null; } removeAttribute(k) { delete this.at[k]; }
  appendChild(n) { if (n.parentNode) n.remove(); n.parentNode = this; this.childNodes.push(n); return n; } remove() { if (!this.parentNode) return; const l = this.parentNode.childNodes; l.splice(l.indexOf(this), 1); this.parentNode = null; }
  addEventListener(k, f) { (this.on[k] = this.on[k] || []).push(f); } click() { (this.on.click || []).forEach((f) => f({ stopPropagation() {} })); }
  getBoundingClientRect() { return { left: 0, right: 100, top: 0, bottom: 40, width: 100, height: 40 }; }
  all() { return this.childNodes.flatMap((c) => [c].concat(c.all())); } querySelectorAll(s) { return this.all().filter((n) => (" " + (n.at.class || "") + " ").indexOf(" " + s.slice(1) + " ") >= 0); }
}
const body = new N("body"), WL = {}, W = { innerWidth: 1000, innerHeight: 800, addEventListener: (k, f) => { WL[k] = f; }, requestAnimationFrame: (f) => { f(); }, cancelAnimationFrame() {} };
const doc = { body, activeElement: body, createElement: (t) => new N(t), addEventListener() {}, querySelectorAll: () => [], getElementById: (id) => body.all().find((n) => n.id === id) || null };
const D = class extends Date { static now() { return now; } };
for (const f of ["history.js", "said.js"]) new Function("window", "globalThis", "document", "setTimeout", "clearTimeout", "getComputedStyle", "Date", read(f))(W, W, doc, (g, ms) => { const t = { f: g, at: now + (ms || 0) }; Q.push(t); return t; }, (t) => { const i = Q.indexOf(t); if (i >= 0) Q.splice(i, 1); }, () => ({ paddingBottom: "0px" }), D);
const S = W.PORTAL.said, H = W.PORTAL.history, M = () => { const m = body.querySelectorAll(".sd-m"); return m.length ? { n: m.length, t: m[0].querySelectorAll(".sd-t")[0].textContent, b: m[0].querySelectorAll(".tb").map((x) => x.textContent) } : null; }, B = (id) => doc.getElementById(id);

// 1. the message
{
  S.say("One"); S.say("Two"); check(J(M()) === J({ n: 1, t: "Two", b: [] }), "one message at a time, words alone where nothing can be undone", J(M()));
  tick(7900); const a = M(); tick(200); check(a && !M(), "it stands eight seconds");
  S.say("Quick", { ms: 3000 }); tick(7900); const b = M(); tick(200); S.say("Reading", { ms: 60000 }); tick(30000); const c = M(); tick(31000); check(b && c && !M(), "never shorter; longer where a place says it waits");
  let undone = 0, gone = 0; S.say("Kept", { undo: () => { undone++; }, gone: () => { gone++; } }); B("said-undo").click(); check(undone === 1 && gone === 0 && !M(), "Undo takes it back and the message goes");
  S.say("Kept", { undo() {}, gone: () => { gone++; } }); S.say("Else"); check(gone === 1 && M().t === "Else", "a message put away without its Undo is told so");
  S.say("Slide deleted", { key: "k1", undo() {} }); tick(8100); const again = S.say("Slide deleted", { key: "k1", undo() {} }); check(!M() && again === 0, "what is said once is not said again");
  const n = S.say("Mine"); S.hush(n + 1); const d = !!M(); S.hush(n); check(d && !M(), "a place takes away its own message alone");
}
{
  let u = 0; S.say("The slide had no room left."); S.say("On “Slide 1”", { as: "dash", acts: [{ id: "go", words: "Open the slide", fn() {} }], undo: () => { u++; } }); const l = body.querySelectorAll(".sd-t").map((x) => x.textContent), m = M();
  check(m.n === 1 && J(l) === J(["The slide had no room left.", "On “Slide 1”"]) && J(m.b) === '["Open the slide","Undo"]', "two places that speak in the same moment are both heard in the one message", J([l, m])); B("said-undo").click();
  S.say("First", { as: "dash" }); tick(10); S.say("Then", { as: "edit" }); check(u === 1 && body.querySelectorAll(".sd-t").length === 1 && M().t === "Then", "a moment later the new words take the place of the old"); S.hush();
}
// 2. its Undo by itself, by the one line of Undo
{
  let back = 0; const L = H.make({ back: () => { back++; L.undo("b"); } }), L2 = H.make();
  L.push("a"); S.say("Moved"); check(J(M().b) === '["Undo"]', "said right after a step: Undo beside it"); B("said-undo").click(); check(back === 1 && !M(), "it is the document's own Undo");
  L.push("a"); tick(2000); S.say("Nothing found"); check(!M().b.length, "said later, with nothing done: no Undo");
  L2.push("a"); S.say("A hint"); check(!M().b.length, "a line that hands no `back` offers none"); L.push("a"); S.say("A hint", { undo: false }); check(!M().b.length, "a hint says so itself");
  L.push("a"); S.say("First"); L.push("b"); check(M().t === "First" && !M().b.length, "a further step: the words stay, the Undo that would take back another step goes");
  L.push("c"); S.say("Third"); L.undo("d"); check(!M(), "taken back elsewhere (Ctrl+Z): the words no longer hold");
  L.push("c"); S.say("Left behind"); tick(1600); WL.hashchange(); const x = M(); S.say("Words"); WL.hashchange(); check(!x && M(), "another page shows: a message with that page's Undo goes, words stay"); S.hush();
}
// 3. click again
{
  const b = new N("button"), i = new N("svg"), w = new N("span"); w.textContent = "Remove"; b.appendChild(i); b.appendChild(w); b.setAttribute("title", "Retirer"); b._en = { title: ["Remove", "Retirer"] }; body.appendChild(b);
  const one = S.sure(b, "Remove it: click again"), t1 = [b.textContent, b.title, b.classList.contains("sure")]; tick(3900); const t2 = b.textContent; tick(200); const t3 = [b.textContent, b.title, b.getAttribute("aria-label"), b.classList.contains("sure"), b.childNodes.length, b.childNodes[1] === w];
  check(one === false && J(t1) === J(["Remove it: click again", "Remove it: click again", true]) && t2 === "Remove it: click again" && J(t3) === J(["Remove", "Remove", null, false, 2, true]), "the words stand on the button four seconds, then it is as it was", J([one, t1, t2, t3]));
  const p = S.sure(b, "Again"), q = S.sure(b, "Again"); check(!p && q && b.textContent === "Remove" && !b._sure, "the second press goes on");
}
// 4. a notice
{
  const n = S.corner({ id: "x", title: "A", line: "L", acts: [new N("button")] }); S.corner({ id: "x", title: "B" }); S.corner({ src: "y", title: "C" }); tick(60000); const l = body.querySelectorAll(".wt-note").map((x) => x.at["aria-label"]);
  S.cornerOff("y"); check(!!n && l.join() === "B,C" && body.querySelectorAll(".wt-note").length === 1, "a notice stays until it is answered; one of the same name takes its place", J(l));
}
console.log(bad ? "\n" + bad + " FAILED" : "\nWhat the app says is made once"); process.exit(bad ? 1 : 0);
