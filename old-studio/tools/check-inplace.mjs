// The one rule of naming in place (templates/inplace.js, PORTAL.inplace; steps RN1 and EN4) against a stand-in page:
//   node tools/check-inplace.mjs
// Enter and a press elsewhere keep, Escape gives the old name back, an empty name is refused and said, the same name changes nothing,
// each end comes once; a field over a chip, one that always stands, Tab, the words at every letter, and what is said of an empty name.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0, n = 0;
const J = JSON.stringify, ok = (c, what, got) => { n++; if (!c) { bad++; console.log("FAIL  " + what + (got === undefined ? "" : "\n      " + J(got))); } };

// a stand-in page: elements with children, listeners and one focus; an element that leaves the page loses the focus, as a browser's
const doc = { active: null, createElement: (t) => node(t) };
function node(tag, text) {
  const e = { tag, textContent: text || "", value: "", kids: [], on: {}, attrs: {}, parentNode: null, ownerDocument: doc,
    setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(k, f) { (this.on[k] = this.on[k] || []).push(f); },
    fire(k, o) { const ev = Object.assign({ stopped: false, stopPropagation() { this.stopped = true; }, prevented: false, preventDefault() { this.prevented = true; } }, o); (this.on[k] || []).forEach((f) => f(ev)); return ev; },
    appendChild(c) { this.kids.push(c); c.parentNode = this; return c; },
    replaceChild(a, b) { const i = this.kids.indexOf(b); if (i < 0) throw new Error("not a child"); this.kids[i] = a; a.parentNode = this; b.parentNode = null; b.left(); },
    remove() { const p = this.parentNode; if (!p) return; p.kids.splice(p.kids.indexOf(this), 1); this.parentNode = null; this.left(); },
    left() { if (doc.active === this) { doc.active = null; this.fire("blur"); } },
    focus() { if (doc.active === this) return; const was = doc.active; doc.active = this; if (was) was.fire("blur"); this.fire("focus"); },
    blur() { if (doc.active === this) { doc.active = null; this.fire("blur"); } }, select() { this.chosen = true; } };
  return e;
}
const win = {}; new Function("window", "document", readFileSync(join(root, "templates/inplace.js"), "utf8"))(win, doc);
const I = win.PORTAL.inplace;
const made = (o, text) => { const box = node("div"), nm = box.appendChild(node("b", text || "Old name")), log = [];
  const f = I.edit(nm, Object.assign({ keep: (v) => { log.push("keep " + v); }, empty: () => log.push("empty"), done: (k, key) => log.push("done " + k + " " + key) }, o)); return { box, nm, f, log }; };
const key = (f, k, o) => f.fire("keydown", Object.assign({ key: k }, o));

// 1. the field: where the name stood, its words chosen, with the focus
let a = made({ max: 12, label: "Name", id: "x", cls: "mine", hint: "Type" });
ok(a.box.kids.length === 1 && a.box.kids[0] === a.f && a.f.value === "Old name" && a.f.chosen && doc.active === a.f && a.f.maxLength === 12 && a.f.className === "ipl mine" && a.f.id === "x" && a.f.attrs["aria-label"] === "Name" && a.f.attrs.translate === "no" && a.f.placeholder === "Type", "the field stands in the name's place");
const c0 = a.f.fire("click"), p0 = a.f.fire("pointerdown"); ok(c0.stopped && c0.prevented && p0.stopped && !p0.prevented, "a press in the field never reaches what it stands in, nor follows a link");
// 2. Enter keeps, cleaned and cut; every key stays with the field
a.f.value = "  A   new name that is long "; const e0 = key(a.f, "Enter");
ok(J(a.log) === J(["keep A new name t", "done true true"]) && a.box.kids[0] === a.nm && e0.stopped && e0.prevented, "Enter keeps the words, cleaned and cut, once", a.log);
a.f._end(true); a.f.fire("blur"); ok(a.log.length === 2, "an end comes once", a.log);
// 3. a press elsewhere keeps; Escape does not
a = made({}); a.f.value = "Kept"; a.f.blur(); ok(J(a.log) === J(["keep Kept", "done true false"]), "a press elsewhere keeps", a.log);
a = made({}); a.f.value = "Dropped"; const e1 = key(a.f, "Escape"); ok(J(a.log) === J(["done false true"]) && a.box.kids[0] === a.nm && e1.stopped, "Escape gives the old name back and shuts nothing else", a.log);
// 4. an empty name; the same name; a name the place refuses
a = made({}); a.f.value = "   "; key(a.f, "Enter"); ok(J(a.log) === J(["empty", "done false true"]), "an empty name is refused and said", a.log);
a = made({ was: "" }); key(a.f, "Enter"); ok(J(a.log) === J(["done false true"]), "a thing with no name yet left with none: nothing to say", a.log);
a = made({}); a.f.value = " Old  name "; key(a.f, "Enter"); ok(J(a.log) === J(["done false true"]), "the same name changes nothing", a.log);
a = made({ keep: () => false }); a.f.value = "Taken"; key(a.f, "Enter"); ok(J(a.log) === J(["done false true"]), "a name the place refuses is not kept", a.log);
// 5. laid over a chip: the node stays; the words at every letter; Tab; ended from outside
const over = node("div"), live = []; let went = [];
a = made({ over, live: (v) => live.push(v), tab: (b) => went.push(!!b) }); ok(a.box.kids[0] === a.nm && over.kids[0] === a.f, "laid over, the node stays where it is");
a.f.value = " St "; a.f.fire("input"); const e2 = key(a.f, "Tab", { shiftKey: true }); ok(J(live) === J(["St"]) && J(a.log) === J(["keep St", "done true false"]) && J(went) === J([true]) && e2.prevented && !over.kids.length, "Tab keeps and goes on; the words are said as they are typed", [live, a.log, went]);
a = made({}); const e3 = key(a.f, "Tab"); ok(!e3.prevented && !a.log.length, "Tab is the page's own where the place says nothing");
a.f.value = "From outside"; a.f._end(true); ok(J(a.log) === J(["keep From outside", "done true false"]), "ended from outside", a.log);
// 6. taken off the page with its place (the place drawn again): kept, no error
a = made({}); a.f.value = "Drawn again"; const f6 = a.f; a.box.kids = []; f6.parentNode = null; f6.left(); ok(J(a.log) === J(["keep Drawn again", "done true false"]), "a field that leaves with its place keeps", a.log);
ok(I.edit(null, {}) === null && I.edit(node("b"), {}) === null, "no node, no field");
// 7. a field that always stands: the same keys and ends, again and again
const s = node("input"), sl = []; s.value = "One"; I.field(s, { max: 8, keep: (v) => { sl.push("keep " + v); }, empty: () => sl.push("empty"), done: (k) => sl.push("done " + k) });
s.focus(); s.value = "Two"; key(s, "Enter"); ok(J(sl) === J(["keep Two", "done true"]) && doc.active !== s && s.value === "Two", "a standing field: Enter keeps and lets go", sl);
s.focus(); s.value = ""; s.blur(); ok(J(sl.slice(2)) === J(["empty", "done false"]) && s.value === "Two", "a standing field: an empty name gives the old one back", sl);
s.focus(); s.value = "Three"; key(s, "Escape"); ok(J(sl.slice(4)) === J(["done false"]) && s.value === "Two", "a standing field: Escape gives the old name back", sl);
s.focus(); s.blur(); ok(J(sl.slice(5)) === J(["done false"]), "a standing field left as it was: nothing kept", sl);
// 8. what is said of an empty name
ok(I.needs("Given", "Its own") === "A name cannot be empty. Type “Its own” to give its own name back." && I.needs("Same", "Same") === "A name cannot be empty: “Same” stays." && I.needs("X", "") === "A name cannot be empty: “X” stays." && I.needs("X", "", "Type it there.") === "A name cannot be empty. Type it there.", "an empty name says that the name it has stays, or how a given name is taken off");
const w8 = []; [{ own: "Its own" }, {}].forEach((o) => { const b = made(Object.assign(o, { empty: (w) => w8.push(w) })); b.f.value = ""; key(b.f, "Enter"); });
ok(w8.length === 2 && w8[0] === "A name cannot be empty. Type “Its own” to give its own name back." && w8[1] === "A name cannot be empty: “Old name” stays.", "every place is handed the same words of an empty name (step FX20)", w8);

console.log(bad ? bad + " of " + n + " failed" : "PORTAL.inplace: " + n + " checks, all passed");
process.exit(bad ? 1 : 0);
