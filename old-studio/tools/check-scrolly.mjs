// Told by scrolling, a scrolling story (group FR-G: plan rows ST6 and F10, one rule): node tools/check-scrolly.mjs
// templates/scrolly.js (PORTAL.scrolly): its rule is pure (where a drawing stands in its scroll, which step a place picks, how long the
// track is, whether a drawing keeps its place); its live part rides a stand-in page: the host kept in place over a track laid after it,
// each new stop chosen once through the player's `go`, scrolling back walking back, nothing made where the page is presented, and the
// track taken away when it stops.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "scrolly.js"), "utf8"), PRES = fs.readFileSync(path.join(ROOT, "templates", "presenting.js"), "utf8"), J = JSON.stringify;
const W = {}; new Function("window", "globalThis", SRC)(W, W); const S = W.PORTAL.scrolly;
const rule = SRC.slice(0, SRC.indexOf("// ---- the live part"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|Math\.random)\b/.test(rule.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance (the live part stands apart, after it)");
const ord = ["s1", "s2", "s3"];
check(J([0, 0.24, 0.25, 0.49, 0.5, 0.74, 0.75, 1].map((k) => S.at(k, ord))) === J([null, null, "s1", "s1", "s2", "s2", "s3", "s3"]), "at: n steps give n + 1 stops, none first, then each in order");
check(S.at(0.9, []) === null && S.at(-3, ord) === null && S.at(7, ord) === "s3" && S.at("x", ord) === null && S.at(0.7, ["s1", "", 3, "s2"]) === "s2", "at: no steps, none; a place outside 0 to 1 is held at its ends; what is no step's id is passed over");
check(S.k({ top: 100, h: 400, view: 800, stick: 60, track: { top: 560, h: 1000 } }) === 0 && S.k({ top: 60, h: 400, view: 800, stick: 60, track: { top: 460, h: 1000 } }) === 0 && S.k({ top: 60, h: 400, view: 800, stick: 60, track: { top: -40, h: 1000 } }) === 0.5 && S.k({ top: 60, h: 400, view: 800, stick: 60, track: { top: -900, h: 1000 } }) === 1, "k: on a track, 0 until the drawing keeps its place, then its way through the track, 1 at the track's end");
check(S.k({ top: 800, h: 400, view: 800 }) === 0 && S.k({ top: -400, h: 400, view: 800 }) === 1 && S.k({ top: 200, h: 400, view: 800 }) === 0.5 && S.k(null) === 0 && S.k({ top: -270, h: 1400, view: 800, stick: 60, tall: true }) === 0.5, "k: tall, from its top at the bar to its foot at the screen's foot; with no track, its way through the screen: 0 coming in at the foot, 1 leaving at the top");
check(S.sticks(400, 800, 60) && !S.sticks(900, 800, 60) && !S.sticks(0, 800, 0) && S.len(3, 1000) === 2400 && S.len(0, 1000) === 800 && S.len(99, 100) === 3200, "sticks: only a drawing that fits under the bar; len: a step's share of a screen each, at least one, at most forty");
// the live part, on a stand-in page
function page(o) {
  const ls = {}, D = { documentElement: { attrs: {}, hasAttribute(k) { return k in this.attrs; }, classList: { contains: () => false }, clientHeight: 800 }, querySelector: () => null,
    createElement: () => { const n = { className: "", style: {}, attrs: {}, setAttribute(k, v) { this.attrs[k] = v; }, isConnected: true, remove() { this.isConnected = false; const i = P.kids.indexOf(n); if (i >= 0) P.kids.splice(i, 1); }, getBoundingClientRect: () => ({ top: o.trackTop(), height: parseFloat(n.style.height) || 0 }) }; return n; } };
  const P = { nodeType: 1, style: {}, kids: [], insertBefore(n, ref) { const i = ref ? P.kids.indexOf(ref) : -1; P.kids.splice(i < 0 ? P.kids.length : i, 0, n); n.parentNode = P; } };
  const host = { nodeType: 1, isConnected: true, ownerDocument: D, style: {}, attrs: {}, parentNode: P, setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; }, getBoundingClientRect: () => ({ top: o.hostTop(), height: o.h }) };
  P.kids.push(host); host.nextSibling = null;
  const G = { innerHeight: 800, document: D, getComputedStyle: () => ({ overflowY: "visible", overflow: "visible", position: "static" }), addEventListener: (t, f) => { (ls[t] = ls[t] || []).push(f); }, removeEventListener: (t, f) => { ls[t] = (ls[t] || []).filter((x) => x !== f); }, requestAnimationFrame: (f) => { q.push(f); return 1; } }, q = [];
  const W2 = {}; Object.assign(W2, G); new Function("window", PRES)(W2); new Function("window", "globalThis", SRC)(W2, W2);
  return { S: W2.PORTAL.scrolly, host, P, D, fire: () => { (ls.scroll || []).forEach((f) => f()); q.splice(0).forEach((f) => f()); }, ls };
}
let y = 0; const o = { h: 400, hostTop: () => Math.max(60, 300 - y), trackTop: () => 700 - y };
const pg = page(o), went = [];
const R = pg.S.ride({ host: pg.host, steps: () => ["s1", "s2", "s3"], go: (id) => went.push(id), top: () => 60 });
const tr = pg.P.kids[1];
check(!!R && pg.host.style.position === "sticky" && pg.host.style.top === "60px" && !!tr && tr.className === "sc-track" && tr.style.height === "1920px" && pg.host.attrs["data-sc-ride"] === "1", "ride: a host that fits keeps its place under the bar, a track of a step's share of a screen each laid after it");
[0, 300, 500, 900, 1300, 1700, 2300, 1300, 900, 500, 0].forEach((v) => { y = v; pg.fire(); });
check(J(went) === J([null, "s1", "s2", "s3", "s2", "s1", null]), "ride: each new stop chosen once through the player, scrolling back walking back", J(went));
R.stop(); check(pg.host.style.position === "" && !pg.P.kids.includes(tr) && !(pg.ls.scroll || []).length, "stop: the host stands in the page again, its track taken away, nothing listening");
const pg2 = page({ h: 400, hostTop: () => 0, trackTop: () => 0 }); pg2.D.documentElement.attrs["data-presenting"] = "";
check(pg2.S.ride({ host: pg2.host, steps: () => ["s1"], go: () => {} }) === null, "ride: none where the page is presented (nor edited, nor written to a file)");
let y3 = 0; const pg3 = page({ h: 1400, hostTop: () => 200 - y3, trackTop: () => 0 }), w3 = [];
const R3 = pg3.S.ride({ host: pg3.host, steps: () => ["s1", "s2"], go: (id) => w3.push(id), top: () => 60 });
const k3 = [0, 140, 470, 800].map((v) => { y3 = v; pg3.fire(); return Math.round(R3.k() * 100) / 100; });
check(pg3.host.style.position !== "sticky" && pg3.P.kids.length === 1 && J(k3) === J([0, 0, 0.5, 1]) && J(w3) === J([null, "s1", "s2"]), "ride: a drawing taller than the screen keeps no place and lays no track; its way from its top at the bar to its foot at the screen's foot picks its steps", J([k3, w3]));
const pg4 = page({ h: 400, hostTop: () => 60, trackTop: () => 460 }); pg4.P.style.overflow = "auto";
const R4 = pg4.S.ride({ host: pg4.host, steps: () => ["s1"], go: () => {}, top: () => 60 }); const o4 = pg4.P.style.overflow; R4.stop();
check(o4 === "visible" && pg4.P.style.overflow === "auto", "ride: a frame that scrolls by itself is opened while the drawing rides in it, and given back after");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
