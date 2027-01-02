// The workspace document (templates/workspace.js) against a stand-in browser: what is kept under today's names becomes one
// document, the document written back gives the same names again, an older backup is read, the sections are laid over the
// build's by the fixed rule, and what is no workspace is refused. Run by tests/test_workspace.py.
//   node tools/check-workspace.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = ["keeping-app-alone.js", "workspace.js"].map((f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8")).join("\n;\n");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });   // a template by the one rule (engine/parts.py): the large scripts are folders of parts
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
function world(local, sx, records, file) {
  class Storage { constructor() { this.m = new Map(); } get length() { return this.m.size; } key(i) { return [...this.m.keys()][i]; } getItem(k) { return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v) { this.m.set(k, String(v)); } removeItem(k) { this.m.delete(k); } }
  const ls = new Storage(); Object.keys(local || {}).forEach((k) => ls.m.set(k, local[k]));
  const box = { textContent: JSON.stringify(sx || { sections: [] }) }, kept = Object.assign({}, records || {});
  const ctx = { Storage, localStorage: ls, location: { hash: "#home" }, JSON, Math, Date, Promise, Array, Object, String, Error, setTimeout, clearTimeout,
    document: { documentElement: { hasAttribute: (a) => !!file && a === "data-file" }, getElementById: (id) => (id === "sx-data" ? box : null) },
    PORTAL: { company: { product: "Any product" }, ingest: { everything: () => Promise.resolve(Object.assign({}, kept)), restore: (all) => { Object.keys(kept).forEach((k) => delete kept[k]); Object.assign(kept, all); return Promise.resolve(); } } } };
  vm.createContext(ctx); vm.runInContext(SRC, ctx);
  return { W: ctx.PORTAL.workspace, ls, box, kept, ctx };
}
const BUILT = {};      // the page's block as the build writes it since step CL8: it names no section
const WAS = { sections: [{ id: "one", name: "One", tiles: [{ page: "a", name: "A" }] }, { id: "two", name: "Two", page: "two" }, { id: "three", name: "Three", tiles: [] }] };      // a block of before, as a file downloaded then holds it
const LOCAL = { "portal.slides": JSON.stringify([{ id: "abcd12", title: "Mine", lead: "" }]), "portal.widgets": JSON.stringify({ chargeback: { v: 3, views: [{ id: "vabc123", name: "My view", items: [{ id: "cb-trend", tab: "Costs" }], tabs: ["Plans", "Costs"] }] } }), "portal.lang": "fr", "portal-theme": "dark",
  "portal.later-feature": "{\"x\":1}", "portal-normal": "1", "other-app": "left alone" };
const RECS = { chargeback: { name: "cb.xlsx", data: { rows: [[1, 2]] } }, "page:p1": { data: { rows: [] } }, company: { logo: "data:image/png;base64,AAAA" } };

// 1. what is kept under today's names is carried over into one document
{
  const { W, ls } = world(LOCAL, BUILT, RECS), d = await W.read();
  check(d.kind === "portal.workspace" && d.v === 1 && /^[a-z0-9]{6,16}$/.test(d.id) && !!d.made, "the document says what it is: its kind, its version, an id and when it was made", [d.kind, d.v, d.id].join(" "));
  check(Array.isArray(d.slides) && d.slides[0].id === "abcd12" && d.arrangements.chargeback.v === 3 && d.settings.language === "fr" && d.settings.face === "dark" && !("tour" in d.settings),
    "what was kept before under separate names is carried over as named parts: slides, arrangements, the settings", JSON.stringify(d.settings));
  check(JSON.stringify(d.arrangements.chargeback.views[0].tabs) === '["Plans","Costs"]', "a view's order of tabs (plan step U1: an empty tab included) travels with its arrangement, whole");
  check(d.more["portal.later-feature"] === "{\"x\":1}" && !("portal-normal" in d.more) && !("other-app" in d.more) && !("portal.workspace" in d.more),
    "a name the contract does not know yet goes along under more; what is this device's own, or another program's, does not", Object.keys(d.more).join(","));
  check(!!d.datasets.chargeback && !!d.datasets["page:p1"] && !!d.files.company && !d.datasets.company, "records are the data sets; the company's own files stand apart", Object.keys(d.datasets) + " | " + Object.keys(d.files));
  check(ls.getItem("portal.workspace") !== null && JSON.parse(ls.getItem("portal.workspace")).id === d.id, "the head is kept from the first visit on", ls.getItem("portal.workspace").slice(0, 60));
  // 2. written into another browser, it gives the same names and records again
  const B = world({ "portal.notes": "{\"old\":\"x\"}", "other-app": "stays" }, BUILT, { old: { a: 1 } });
  await B.W.write(JSON.parse(JSON.stringify(d)));
  const same = Object.keys(LOCAL).filter((k) => /^(portal\.|portal-)/.test(k) && k !== "portal-normal").every((k) => JSON.stringify(JSON.parse(B.ls.getItem(k) === null ? "null" : /^[\[{"]/.test(B.ls.getItem(k)) ? B.ls.getItem(k) : JSON.stringify(B.ls.getItem(k)))) === JSON.stringify(/^[\[{"]/.test(LOCAL[k]) ? JSON.parse(LOCAL[k]) : LOCAL[k]));
  check(same && B.ls.getItem("portal.notes") === null && B.ls.getItem("other-app") === "stays" && !B.kept.old && !!B.kept.chargeback && !!B.kept.company,
    "written back, the document replaces everything kept there: the same names and records, nothing of before, another program's left alone", [...B.ls.m.keys()].join(","));
  const d2 = await B.W.read(); ["when", "changed"].forEach((k) => { delete d[k]; delete d2[k]; });
  check(JSON.stringify(d) === JSON.stringify(d2), "read again there, it is the same document, id and all");
}
// 2b. what stands on the slides of one's own since plan step S10a (their canvases, `portal.canvas`), the theme a slide wears (`theme` of its
// line in portal.slides) and the design themes other than the default (`portal.themes`, their files the records `theme:<id>`) are named
// parts of the document since plan step S10b (`canvas`, `themes`; before, under `more`, as every new name beginning portal. is), and come
// back as they were; a document written before S10b, with them under `more`, reads the same
{
  const CV = JSON.stringify({ v: 1, slides: { abcd12: { objs: [{ id: "o0000000", k: "text", x: 0.5, y: 1.28, w: 9, h: 1, paras: [{ t: "Carried", r: "h" }] }], of: "1x2y3z.42" } } });
  const SLW = JSON.stringify([{ id: "abcd12", title: "Mine", lead: "", theme: "tnight01" }]), THS = JSON.stringify({ def: "std", list: [{ id: "tnight01", name: "Night", co: { colours: { brand: "#3B82C4" } } }] });
  const A = world(Object.assign({}, LOCAL, { "portal.canvas": CV, "portal.slides": SLW, "portal.themes": THS }), BUILT, { "theme:tnight01": { logo: "data:image/png;base64,AAAA" } }), d = await A.W.read();
  const B = world({}, BUILT, {}); await B.W.write(JSON.parse(JSON.stringify(d)));
  check(d.canvas && d.canvas.slides.abcd12.objs[0].paras[0].t === "Carried" && d.themes && d.themes.list[0].id === "tnight01" && !("portal.canvas" in d.more) && !("portal.themes" in d.more)
    && !!d.files["theme:tnight01"] && !d.datasets["theme:tnight01"] && B.ls.getItem("portal.canvas") === CV && B.ls.getItem("portal.themes") === THS && JSON.parse(B.ls.getItem("portal.slides"))[0].theme === "tnight01" && !!B.kept["theme:tnight01"],
    "a slide's canvas, the theme it wears and the design themes are named parts of the document (canvas, themes), a theme's files a file of it, and they are written back as they were",
    Object.keys(d).filter((k) => /canvas|themes/.test(k)).join(",") + " | " + Object.keys(d.files).join(",") + " | " + B.ls.getItem("portal.canvas").slice(0, 60));
  const old = JSON.parse(JSON.stringify(d)); delete old.canvas; delete old.themes; old.more["portal.canvas"] = CV; old.more["portal.themes"] = THS;
  const C2 = world({}, BUILT, {}); await C2.W.write(old);
  check(C2.ls.getItem("portal.canvas") === CV && C2.ls.getItem("portal.themes") === THS, "a document written before they were named parts (under more) reads the same");
}
// 2c. a presentation's own cover and closing (plan step S12d) are canvases on its own line of portal.decks, with the theme each came from
// (`th`) and whether it was deleted (`off`): they are part of the named part `decks`, carried whole and written back as they were
{
  const page = (t) => ({ objs: [{ id: "title", k: "title", x: 0.6, y: 1.8, w: 8.8, h: 0.9, role: "title", t }, { id: "o0000aaa", k: "text", x: 0.6, y: 3.6, w: 6, h: 0.4, role: "by", paras: [{ t: "Jane Doe" }] }], ground: { c: "deep" }, th: "tnight01" });
  const DKS = JSON.stringify([{ id: "deck01", title: "Review", slides: ["abcd12"], of: {}, off: {}, sets: {}, cover: page("Board pack"), closing: Object.assign(page("See you"), { off: 1 }) }]);
  const A = world(Object.assign({}, LOCAL, { "portal.decks": DKS }), BUILT, {}), d = await A.W.read();
  const B = world({}, BUILT, {}); await B.W.write(JSON.parse(JSON.stringify(d)));
  check(Array.isArray(d.decks) && d.decks[0].cover.objs[0].t === "Board pack" && d.decks[0].cover.th === "tnight01" && d.decks[0].closing.off === 1 && !("portal.decks" in d.more) && B.ls.getItem("portal.decks") === DKS,
    "a presentation's own cover and closing go along on its line of the named part decks (their canvases, the theme each came from, one that was deleted) and are written back as they were", JSON.stringify(Object.keys(d.decks[0])));
}
// 3. a backup made before the document existed is read the same way; what is no workspace is refused
{
  const { W } = world({}, BUILT, {});
  const old = W.apart({ kind: "portal.backup", v: 1, when: "2026-11-01T00:00:00Z", local: { "portal.slides": "[]", "evil": "x", "portal-normal": "1" }, kept: { chargeback: { a: 1 } } });
  check(old && old.local["portal.slides"] === "[]" && !("evil" in old.local) && !("portal-normal" in old.local) && !!old.kept.chargeback && /^[a-z0-9]{6,16}$/.test(old.head.id), "an older backup is taken apart the same way, only the portal's own names");
  check(W.apart({ kind: "portal.kpis" }) === null && W.apart(null) === null && W.apart([]) === null && W.apart({ kind: "portal.workspace", v: 99 }) === null && W.apart({ kind: "portal.backup", local: [], kept: {} }) === null,
    "a file that is no workspace, or one of a later version, is refused");
  let said = ""; await W.write({ kind: "nothing" }).then(() => { said = "taken"; }, (e) => { said = e.message; });
  check(said === "not a workspace", "writing what is no workspace changes nothing and says so", said);
  // made before the names were neutral (dtc-<name>): each part is read under its name of today, a name of today wins over an old one
  const was = W.apart({ kind: "dtc-backup", v: 1, when: "2026-11-01T00:00:00Z", local: { "dtc-slides": "[1]", "dtc-lang": "fr", "portal.lang": "es", "dtc-portal:vision": "{}", "dtc-portal:flow": "[]", "dtc-x": "y", "evil": "x" }, kept: { chargeback: { a: 1 } } });
  const was2 = W.apart({ kind: "dtc-workspace", v: 1, id: "abcdef12", name: "Old", more: { "dtc-later-feature": "7" } });
  check(was && was.local["portal.slides"] === "[1]" && was.local["portal.lang"] === "es" && was.local["portal.edit:vision"] === "{}" && was.local["portal.flow"] === "[]" && was.local["portal.x"] === "y"
    && !Object.keys(was.local).some((k) => /^dtc-|evil/.test(k)) && was2 && was2.local["portal.later-feature"] === "7",
    "a backup or document made under the old names (dtc-<name>) is read under the names of today", JSON.stringify([was && was.local, was2 && was2.local]));
  const dirty = W.apart({ kind: "portal.workspace", v: 1, id: "<script>", name: "A <b>name</b>\n" + "x".repeat(200), sections: { own: [{ id: "sec-abcd", name: "<i>Mine</i>" }, { id: "bad id" }, { id: "sec-abcd", name: "twice" }], order: ["ok", "no good", 7], hidden: "x", place: { "slide-ab": "sec-abcd", "evil": "x", "page-1": "<x>" } }, more: { "portal.x": 5, "not-ours": "y" } });
  check(/^[a-z0-9]{6,16}$/.test(dirty.head.id) && !/[<>]/.test(dirty.head.name) && dirty.head.name.length <= 80 && dirty.head.sections.own.length === 1 && !/[<>]/.test(dirty.head.sections.own[0].name) && dirty.head.sections.order.join() === "ok,7"
    && dirty.head.sections.hidden.length === 0 && Object.keys(dirty.head.sections.place).join() === "slide-ab" && Object.keys(dirty.local).length === 0,
    "what a document gives is cleaned: ids by their pattern, names without markup and cut, a text only where a text belongs", JSON.stringify(dirty.head.sections));
}
// 4. the sections: the user's own arrangement laid into the page's block. The build names no section since step CL8 (the built-in pages
// left the code): a workspace kept before may still name some (in its order, as hidden, as a place); they are none, read calmly
{
  const none = world({}, BUILT, {});
  check(none.box.textContent === JSON.stringify(BUILT), "with nothing arranged the front page's block stays the page's, byte for byte");
  const head = { v: 1, id: "abcdef12", sections: { order: ["three", "sec-mine", "one"], own: [{ id: "sec-mine", name: "Mine", ask: "Why?" }, { id: "sec-late", name: "Late" }], hidden: ["two", "ghost"], place: { "slide-s1": "sec-mine", "page-p1": "three", "slide-s2": "two", "page-p2": "sec-gone" } } };
  const { W, box } = world({ "portal.workspace": JSON.stringify(head) }, BUILT, {}), got = JSON.parse(box.textContent).sections;
  check(got.map((s) => s.id).join() === "sec-mine,sec-late" && got[0].own === true && got[0].name === "Mine" && got[0].ask === "Why?" && got.every((s) => s.own) && W.sections.kept().hidden.length === 0,
    "the user's own sections are laid in the order kept, what it does not name after; a section the build named before step CL8 is none, whether it was kept in the order or hidden", got.map((s) => s.id).join());
  check(W.sections.of("slide-s1") === "sec-mine" && W.sections.of("page-p1") === null && W.sections.of("slide-s2") === null && W.sections.of("page-p2") === null && W.sections.of("slide-new") === null && W.sections.of("page-new") === null && W.sections.first === undefined,
    "a slide or a page stands where it was put; put in a section that is gone (one of the build among them), or nowhere, it stands nowhere (round step R2: no first section takes it)", ["slide-s1", "page-p1", "slide-s2", "page-p2"].map((k) => W.sections.of(k)).join());
  W.sections.set({ order: ["one"], own: [{ id: "sec-late", name: "Late" }], hidden: ["three", "ghost"], place: { "slide-s1": "sec-mine", "page-p1": "one", "slide-s3": "sec-late" } });
  const k = W.sections.kept();
  check(k.own.length === 1 && k.hidden.length === 0 && !k.place["slide-s1"] && !k.place["page-p1"] && k.place["slide-s3"] === "sec-late", "a section removed takes its places with it, and nothing is kept hidden (only a section of the build could be)", JSON.stringify(k));
  const f = world({ "portal.workspace": JSON.stringify(head) }, WAS, {}, true);
  check(f.box.textContent === JSON.stringify(WAS) && f.ls.getItem("portal.workspace") === JSON.stringify(head), "a downloaded file keeps the sections it was saved with: nothing is laid over them and nothing is written");
}
// 6. the folders of the documents home (piece 3 of the studio): a section is a folder that holds any document
{
  const head = { v: 1, id: "abcdef12", sections: { order: [], own: [{ id: "sec-mine", name: "Mine" }], hidden: ["three"], place: { "deck-one": "sec-mine", "deck-two": "none", "slide-s1": "none", "slide-s2": "two", "doc-one": "sec-mine", "deck-<x>": "sec-mine" } } };
  const { W, ls } = world({ "portal.workspace": JSON.stringify(head) }, BUILT, {}); let told = 0; W.watch(() => { told++; });
  check(W.sections.of("deck-one") === "sec-mine" && W.sections.of("deck-two") === null && W.sections.of("deck-three") === null && W.sections.of("slide-s1") === null && W.sections.of("slide-s2") === null && !W.sections.kept().place["deck-<x>"],
    "a document stands in the folder it was put in; \"none\" is no folder; one put in a section that is gone stands in none", ["deck-one", "deck-two", "deck-three", "slide-s1", "slide-s2"].map((k) => W.sections.of(k)).join());
  // what the built-in pages made and a person still has (step CL8): a place kept for a page of the build (`doc-<id>`) is let go as it is read
  check(!("doc-one" in W.sections.kept().place) && W.sections.of("doc-one") === null && W.sections.folder("doc-one") === null && W.sections.opened("doc-one", true) === "",
    "a place kept for a built-in page is let go as it is read: the workspace opens, the page stands nowhere and is remembered nowhere", JSON.stringify(W.sections.kept().place));
  W.sections.set({ order: [], own: [], hidden: [], place: { "deck-two": "none", "deck-one": "sec-mine" } });
  check(W.sections.of("deck-one") === null && !W.sections.kept().place["deck-one"] && W.sections.of("deck-two") === null && W.sections.kept().place["deck-two"] === "none", "a folder removed gives its documents back to where they stand by themselves; no folder stays no folder", JSON.stringify(W.sections.kept().place));
  await new Promise((r) => setTimeout(r, 600)); const t0 = told;
  const at = W.sections.opened("deck-one", true), again = W.sections.opened("deck-one"), bad = W.sections.opened("<evil>", true);
  await new Promise((r) => setTimeout(r, 600));
  check(/^\d{4}-\d\d-\d\dT/.test(at) && again === at && bad === "" && JSON.parse(ls.getItem("portal.recent"))["deck-one"] === at && told === t0, "a document opened is remembered on this device only (not part of the document, no change told)", at + " " + told);
}
// 4b. folders (step N9): the user's own sections are folders with a colour, folders inside folders, documents filed in them; the
// build's sections are no folders of themselves; a workspace kept before is carried once without losing what was filed
{
  const head = { v: 1, id: "abcdef12", sections: { order: [], own: [{ id: "sec-mine", name: "Mine" }], hidden: [], place: { "deck-d1": "two", "doc-one": "three", "doc-two": "two", "deck-d2": "sec-mine", "page-p1": "one", "slide-s1": "one" } } };
  const { W, ls, box } = world({ "portal.workspace": JSON.stringify(head) }, BUILT, {});
  const fs0 = W.sections.folders();
  check(fs0.length === 1 && fs0[0].name === "Mine" && W.sections.folder("deck-d1") === null && W.sections.folder("doc-one") === null && W.sections.folder("doc-two") === null && W.sections.folder("deck-d2") === "sec-mine"
    && W.sections.folder("page-p1") === null && W.sections.folder("slide-s1") === null && W.sections.of("slide-s1") === null && W.sections.of("deck-d1") === null && W.sections.kept().fv === 1,
    "a workspace kept before folders is carried once: a document put in a folder of one's own is filed there; what stood in a section of the build stands in no folder (the build's sections left the code, step CL8: no folder is made after one)", JSON.stringify(W.sections.kept()));
  const again = world({ "portal.workspace": ls.getItem("portal.workspace") }, BUILT, {});
  check(again.W.sections.folders().length === 1, "the carry happens once: a second start makes no folder more", String(again.W.sections.folders().length));
  const top = W.sections.make("Board <b>pack</b>", "#d95926"), sub = W.sections.make("2027", null, top), sub2 = W.sections.make("Inside", null, sub);
  const F = () => W.sections.folders().reduce((o, f) => (o[f.id] = f, o), {});
  check(!!top && F()[top].c === "#D95926" && !/[<>]/.test(F()[top].name) && F()[sub]["in"] === top && F()[sub2]["in"] === sub && JSON.parse(box.textContent).sections.some((s) => s.id === sub && s.own),
    "a folder is made with a colour, and a folder inside a folder inside it; each is a section of its own at once (laid without a fresh page)", JSON.stringify(F()));
  check(!W.sections.nest(top, sub2) && F()[top]["in"] === "", "a folder is never put inside itself or a folder below it", JSON.stringify(F()[top]));
  W.sections.file("deck-x1", sub2); W.sections.file("slide-x2", sub2); W.sections.file("doc-one", sub);
  check(W.sections.folder("deck-x1") === sub2 && W.sections.folder("slide-x2") === sub2 && W.sections.folder("doc-one") === null && W.sections.of("slide-x2") === null, "a document is filed in any folder; a slide filed in one stays a document of its own (it joins no page of slides)", [W.sections.folder("deck-x1"), W.sections.folder("slide-x2")].join());
  const fsx = JSON.parse(box.textContent).folders;
  check(fsx && fsx.list.length === 4 && fsx.file["deck-x1"] === sub2, "the folders and what is filed are written into the front page's block, so a file of the whole portal shows them", JSON.stringify(fsx && fsx.file));
  W.sections.rename(sub2, "Later"); W.sections.colour(sub2, "#8250df"); W.sections.colour(top, null);
  W.sections.order([sub, top]);
  check(F()[sub2].name === "Later" && F()[sub2].c === "#8250DF" && F()[top].c === "" && W.sections.folders().map((f) => f.id).indexOf(sub) < W.sections.folders().map((f) => f.id).indexOf(top), "a folder is renamed, recoloured, given back its default colour and put in another order", W.sections.folders().map((f) => f.name).join());
  const was = W.sections.remove(sub2);
  check(!F()[sub2] && W.sections.folder("deck-x1") === sub && W.sections.folder("slide-x2") === sub, "a folder deleted gives its documents to the folder above it: nothing is lost", [W.sections.folder("deck-x1"), W.sections.folder("slide-x2")].join());
  W.sections.back(was);
  check(F()[sub2] && W.sections.folder("deck-x1") === sub2, "Undo brings the folder back with what was in it", W.sections.folder("deck-x1"));
  W.sections.remove(top);
  check(!F()[top] && F()[sub]["in"] === "" && F()[sub2]["in"] === sub, "a folder deleted lifts the folders in it a level", JSON.stringify(F()));
  W.sections.file("deck-x1", null);
  check(W.sections.folder("deck-x1") === null, "a document taken out of every folder stands at the top");
  W.sections.set({ order: [], own: W.sections.kept().own.map((o) => ({ id: o.id, name: o.name, ask: "" })), hidden: [], place: W.sections.kept().place });
  check(F()[sub2]["in"] === sub && F()[sub2].c === "#8250DF", "the Folders window's save keeps every folder's colour and parent", JSON.stringify(F()[sub2]));
  const d = await W.read(), back = W.apart(d);
  check(back.head.sections.own.some((o) => o.id === sub2 && o["in"] === sub && o.c === "#8250DF") && back.head.sections.file["slide-x2"] === sub2 && back.head.sections.fv === 1, "the workspace document carries the folders, their colours, folders inside folders and what is filed (Back up and Restore)", JSON.stringify(back.head.sections.file));
  // a document kept before step CL7 (observation 477: Needs attention out of the code) holds the part `alerts`: it opens without a fault
  { const o7 = JSON.parse(JSON.stringify(d)); o7.alerts = { "page-ab12cd34": { page: "Costs", at: ["#page-ab12cd34"], list: [{ t: "r", name: "Spend", text: "12, in red" }] } };
    let b7 = null, why7 = ""; try { b7 = W.clean(W.apart(o7)); } catch (e) { why7 = String(e && e.message); }
    check(!!b7 && JSON.stringify(b7.head.sections) === JSON.stringify(W.clean(back).head.sections), "a document kept before step CL7, with its part of the KPIs out of range, is read without a fault and keeps the rest", why7); }
  const fl = world({ "portal.workspace": "{}" }, JSON.parse(box.textContent), {}, true);
  check(fl.W.sections.folders().length === W.sections.folders().length && fl.W.sections.folder("slide-x2") === sub2, "a downloaded file shows the folders it was saved with, read-only", String(fl.W.sections.folders().length));
}
// 4c. folders on every list of the home, each list its own (step HO2, observation 496): a folder keeps the kind it was made under (`k`),
// a data source is filed by its own key, and PORTAL.homeplan.folders says which folders a list shows and what each holds there
{
  const { W, ls, box, ctx } = world({ "portal.workspace": JSON.stringify({ v: 1, id: "abcdef12", sections: { order: [], own: [{ id: "sec-old001", name: "Before" }, { id: "sec-evil01", name: "Evil", k: "<b>" }], hidden: [], place: {}, file: { "deck-a": "sec-old001", "page-a": "sec-old001" }, fv: 1 } }) }, BUILT, {});
  ctx.window = ctx; vm.runInContext(script("homeplan.js"), ctx);
  const S = W.sections, F = () => S.folders().reduce((o, f) => (o[f.id] = f, o), {}), seen = ctx.PORTAL.homeplan.folders;
  const src = S.make("Sources", null, null, "data"), dash = S.make("Boards", null, null, "dashboard"), deck = S.make("Decks", null, null, "presentation"), any = S.make("Any", null, null, "all"), inn = S.make("Inner", null, src, "data");
  check(F()[src].k === "data" && F()[dash].k === "dashboard" && F()[deck].k === "presentation" && F()[any].k === "" && F()["sec-old001"].k === "" && F()["sec-evil01"].k === "",
    "HO2: a folder keeps the kind it was made under as one of three words; one made under All, one of before and one with another value have none", JSON.stringify(F()));
  const KEYS = ["deck-a", "page-a", "page-b", "data-abcd12", "data-budget"];
  const LIST = (kind, keys) => { const s = seen(S.folders(), (keys || KEYS).map((k) => ({ key: k, kind: /^(data|src)-/.test(k) ? "data" : /^page/.test(k) ? "dashboard" : "presentation", folder: S.folder(k) })), kind); return Object.keys(s).map((id) => F()[id].name + ":" + s[id].docs + "/" + s[id].subs).sort().join(); };
  check(LIST("data") === "Inner:0/0,Sources:0/1" && LIST("dashboard") === "Before:1/0,Boards:0/0" && LIST("presentation") === "Before:1/0,Decks:0/0" && LIST("all") === "Any:0/0,Before:2/0,Boards:0/0,Decks:0/0,Evil:0/0",
    "HO2: each list shows its own folders: an empty one under the kind it was made under, one of before with both kinds under both, each counting what its list sees; All those of what All lists", [LIST("data"), LIST("dashboard"), LIST("presentation"), LIST("all")].join(" | "));
  { const s = seen(S.folders(), KEYS.map((k) => ({ key: k, kind: /^data-/.test(k) ? "data" : "dashboard", folder: k === "data-abcd12" ? inn : null })), "all", true), n = Object.keys(s).map((id) => F()[id].name + ":" + s[id].docs + "/" + s[id].subs).sort().join();
    check(n === "Any:0/0,Before:0/0,Boards:0/0,Decks:0/0,Evil:0/0,Inner:1/0,Sources:0/1", "F222: where the data sources stand under All, it shows their folders too, an empty one and one with a source, and counts what is in them", n); }
  S.file("data-abcd12", inn); S.file("data-budget", src); S.file("data-<x>", src); S.file("page-b", deck);
  check(S.folder("data-abcd12") === inn && S.folder("data-budget") === src && !("data-<x>" in S.kept().file) && LIST("data") === "Inner:1/0,Sources:1/1", "HO2: a data source is filed by its own key; the outer folder shows when the inner does", LIST("data"));
  check(LIST("dashboard") === "Before:1/0,Boards:0/0,Decks:1/0" && LIST("presentation") === "Before:1/0", "HO2: a folder that holds only another kind shows there, no longer under the kind it was made under", [LIST("dashboard"), LIST("presentation")].join(" | "));
  S.nest(deck, dash); check(LIST("dashboard") === "Before:1/0,Boards:0/1,Decks:1/0", "HO2: a folder with nothing of its own shows for the folder in it", LIST("dashboard")); S.nest(deck, null);
  const was = S.remove(inn); check(S.folder("data-abcd12") === src, "HO2: a folder deleted hands its data source to the one above"); S.back(was); check(F()[inn].k === "data" && S.folder("data-abcd12") === inn, "HO2: Undo brings the folder, its kind and its source back");
  S.unfile("data-budget"); check(S.folder("data-budget") === null && !("data-budget" in S.kept().file), "HO2: a source removed leaves its folder in what is kept");
  S.set({ order: [], own: S.kept().own.map((o) => ({ id: o.id, name: o.name })), hidden: [], place: {} }); check(F()[src].k === "data", "HO2: the arrangement saved whole keeps a folder's kind");
  const B = world({}, BUILT, {}); await B.W.write(JSON.parse(JSON.stringify(await W.read()))); const b = world({ "portal.workspace": B.ls.getItem("portal.workspace") }, BUILT, {}).W.sections;
  check(b.folders().filter((f) => f.id === inn)[0].k === "data" && b.folder("data-abcd12") === inn && b.folder("deck-a") === "sec-old001", "HO2: on a second device the document brings each folder's kind and what is filed");
  const fl = world({}, JSON.parse(box.textContent), {}, true).W.sections; check(fl.folders().filter((f) => f.id === src)[0].k === "data", "HO2: a downloaded file knows a folder of data sources, so it is not shown there");
}
// 5. the one seam: a change is told once, a moment later, and a write of the same value is no change
{
  const { W, ls, ctx } = world({}, BUILT, {}); let told = 0, last = null; W.watch((h) => { told++; last = h; });
  ctx.localStorage.__proto__.setItem.call(ls, "portal.notes", "{}"); ctx.localStorage.__proto__.setItem.call(ls, "portal.notes", "{\"a\":1}"); ctx.localStorage.__proto__.setItem.call(ls, "other-app", "x"); ctx.localStorage.__proto__.setItem.call(ls, "portal-normal", "1");
  await new Promise((r) => setTimeout(r, 600));
  const once = told; ctx.localStorage.__proto__.setItem.call(ls, "portal.notes", "{\"a\":1}"); ctx.localStorage.__proto__.setItem.call(ls, "other-app", "y");
  await new Promise((r) => setTimeout(r, 600));
  check(once === 1 && told === 1 && !!last.changed, "several changes close together are told once, with when; the same value again, another program's name or this device's own is no change", once + " " + told);
  ctx.localStorage.__proto__.removeItem.call(ls, "portal.notes"); await new Promise((r) => setTimeout(r, 600));
  check(told === 2, "something taken away is a change too", String(told));
}
// 6. the old theme screen's own choices (`portal.theme-screen`, this device's) carried into the editing screen's (`portal.editor`) as the
// page opens (templates/editor.js; plan step D1 deleted that screen): an empty layout chosen there is Sample content off, unless the
// editing screen has a choice of its own; the old key goes, whatever it held; neither is part of the document
{
  const ED = script("editor.js");
  const run = (local) => { const w = world(local, BUILT, {}); w.ctx.window = w.ctx; vm.runInContext(ED, w.ctx); return w; };
  const a = run({ "portal.theme-screen": JSON.stringify({ split: 30, full: true, plView: "empty" }) });
  const b = run({ "portal.theme-screen": JSON.stringify({ plView: "empty" }), "portal.editor": JSON.stringify({ sample: true, rulers: false }) });
  const c = run({ "portal.theme-screen": "not json" }), e = run({ "portal.theme-screen": JSON.stringify({ plView: "full" }) }), d = await a.W.read();
  const ed = (w) => JSON.parse(w.ls.getItem("portal.editor") || "null");
  check(ed(a).sample === false && ed(b).sample === true && ed(b).rulers === false && ed(c) === null && ed(e) === null && [a, b, c, e].every((w) => w.ls.getItem("portal.theme-screen") === null)
    && !("portal.editor" in d.more) && !("portal.theme-screen" in d.more) && typeof a.ctx.PORTAL.editor.open === "function",
    "the old theme screen's choices are carried into the editing screen's once: an empty layout is Sample content off (a choice of its own stays), the old key goes, and neither is part of the document", JSON.stringify([ed(a), ed(b), ed(c), ed(e)]));
}
// 7. Archive and Recently deleted (plan step S12b; `portal.shelf`) and the pages taken off a section's page (`portal.hidden`) are named
// parts of the document, written back as they were. The shelf's own rules: what it is given is cleaned (values only, a key once);
// what was deleted waits seven days, counted by the clock handed in: `left` says the days left, `sweep(now)` removes what is past
// them and hands it back (the shell then drops what each held); what is archived stays for as long as the user likes
{
  const DAY = 86400000, T0 = Date.parse("2026-12-10T09:00:00Z"), iso = (t) => new Date(t).toISOString();
  const SH = { v: 1, archived: [{ key: "deck-arch01", kind: "presentation", name: "Put away", note: "2 slides", when: iso(T0 - 400 * DAY), doc: { slides: [{ line: { id: "aaaa11", title: "Kept" } }] } }],
    deleted: [{ key: "deck-old001", kind: "presentation", name: "Old", note: "1 slide", when: iso(T0 - 8 * DAY), doc: { slides: [] } }, { key: "slide-new001", kind: "presentation", name: "New", note: "1 slide", when: iso(T0 - 2 * DAY), doc: { slides: [] } }] };
  const A = world(Object.assign({}, LOCAL, { "portal.shelf": JSON.stringify(SH), "portal.hidden": JSON.stringify(["a"]) }), BUILT, RECS), d = await A.W.read();
  const B = world({}, BUILT, {}); await B.W.write(JSON.parse(JSON.stringify(d)));
  const old = JSON.parse(JSON.stringify(d)); old.hidden = ["a", "vision"]; delete old.more["portal.hidden"]; const C = world({}, BUILT, {}); let took = ""; await C.W.write(old).then(() => { took = "taken"; }, (e) => { took = e.message; });
  check(took === "taken" && C.ls.getItem("portal.hidden") === null && C.ls.getItem("portal.shelf") === JSON.stringify(SH), "a document kept before step CL8, with its part of hidden pages, is taken whole and calmly: the part is left unread, the rest written", took);
  check(d.shelf && d.shelf.archived[0].doc.slides[0].line.title === "Kept" && d.shelf.deleted.length === 2 && !("hidden" in d) && !("portal.shelf" in d.more)
    && B.ls.getItem("portal.shelf") === JSON.stringify(SH),
    "what is archived and what was deleted (each kept whole) are a named part of the document (shelf), written back as they were; the hidden pages of the build are no part any more (step CL8)", Object.keys(d).filter((k) => /shelf|hidden/.test(k)).join(","));
  const S = A.W.shelf, s0 = S.read();
  check(S.daysOf("source") === 30 && S.left(Object.assign({}, s0.deleted[1], { kind: "source" }), T0) === 28, "a data source waits thirty days (step VS1)", String(S.left(Object.assign({}, s0.deleted[1], { kind: "source" }), T0)));
  check(S.days === 7 && S.left(s0.deleted[1], T0) === 5 && S.left(s0.deleted[0], T0) === 0 && S.left(s0.deleted[1], T0 + 4 * DAY) === 1 && S.left(s0.deleted[1], T0 + 5 * DAY) === 0,
    "what was deleted waits seven days: the days left are counted by the clock handed in", [S.left(s0.deleted[1], T0), S.left(s0.deleted[0], T0), S.left(s0.deleted[1], T0 + 4 * DAY)].join(" "));
  const gone = S.sweep(T0), s1 = S.read();
  check(gone.length === 1 && gone[0].key === "deck-old001" && s1.deleted.length === 1 && s1.deleted[0].key === "slide-new001" && s1.archived.length === 1,
    "at a start, what is past its seven days is removed and handed back; what is younger and what is archived stay", gone.map((e) => e.key).join(",") + " | " + s1.deleted.map((e) => e.key).join(","));
  const gone2 = S.sweep(T0 + 8 * DAY), s2 = S.read();
  check(gone2.length === 1 && gone2[0].key === "slide-new001" && s2.deleted.length === 0 && s2.archived.length === 1 && S.sweep(T0 + 4000 * DAY).length === 0 && S.read().archived.length === 1,
    "eight days later, by the clock handed in, the other is gone too; what is archived never goes by itself", JSON.stringify([gone2.length, s2.deleted.length, s2.archived.length]));
  const C2 = world({ "portal.shelf": JSON.stringify({ v: 1, archived: [{ key: "<evil>", doc: {} }, { key: "deck-ok0001", name: "x".repeat(400), when: "not a date", doc: { a: 1 }, extra: "dropped" }, { key: "deck-ok0001", doc: { a: 2 } }, { key: "deck-nodoc1" }], deleted: "nothing" }) }, BUILT, {}), s3 = C2.W.shelf.read();
  check(s3.archived.length === 1 && s3.archived[0].key === "deck-ok0001" && s3.archived[0].name.length <= 120 && !("extra" in s3.archived[0]) && /^\d{4}-/.test(s3.archived[0].when) && Array.isArray(s3.deleted) && s3.deleted.length === 0 && C2.W.shelf.keep(s3) === true,
    "what the shelf is given is cleaned: a key of a document's own, once, with what it holds; a wrong date is now; anything else is dropped", JSON.stringify(s3).slice(0, 160));
}
// DM3: what is kept of one's own sources: one rule (`keeps`), the same for the browser and the person's object. A used source is never set
// aside; an unused typed or pasted one older than the days goes to the older list, nothing removed; brought back it waits a whole span
// again; only sources in use count against the cap; a backup carries the times as they are (they stand on the list of pages)
{
  const DAY = 86400000, T0 = Date.parse("2026-12-19T09:00:00Z"), iso = (t) => new Date(t).toISOString();
  const L = [{ id: "typd01", title: "Typed", file: "Typed figures", when: iso(T0 - 200 * DAY) }, { id: "past01", title: "Pasted", file: "Pasted figures 2", when: iso(T0 - 200 * DAY) },
    { id: "file01", title: "From a file", file: "costs.xlsx", when: iso(T0 - 400 * DAY) }, { id: "seen01", title: "Opened", file: "", when: iso(T0 - 300 * DAY), seen: iso(T0 - 10 * DAY) },
    { id: "new001", title: "New", file: "", when: iso(T0 - 5 * DAY) }];
  const A = world({ "portal.pages": JSON.stringify(L) }, BUILT, {}), K = A.W.keeps, used = (id) => id === "past01";
  check(JSON.stringify(K.defaults()) === '{"days":90,"which":"typed"}' && K.opts({ days: 3 }).days === 7 && K.opts({ days: 99999 }).days === 3650 && K.opts({ days: 0 }).days === 0 && K.opts({ days: "x" }).days === 90 && K.opts({ which: "all" }).which === "all" && K.opts({ which: "<b>" }).which === "typed" && K.opts(null).days === 90,
    "the rule's values: 90 days and typed or pasted figures by default; days 0 (never) or 7 to 3650, which typed or all, anything else the default", JSON.stringify(K.opts({ days: 3 })));
  const due = K.due(L, used, T0);
  check(JSON.stringify(due) === '["typd01"]', "due: an unused typed source older than 90 days; never the used one, never a file's (by default), never one opened lately or new", due.join(","));
  check(JSON.stringify(K.due(L, used, T0, { which: "all" })) === '["typd01","file01"]' && K.due(L, used, T0, { days: 0 }).length === 0 && K.due(L, () => true, T0, { which: "all" }).length === 0,
    "with which all, a file's too; with days 0, nothing ever; whatever is used, nothing ever", K.due(L, used, T0, { which: "all" }).join(","));
  const L2 = K.aside(L, due, T0), sp = K.split(L2);
  check(L2.length === L.length && sp.older.length === 1 && sp.older[0].id === "typd01" && sp.older[0].aside === iso(T0) && sp.live.length === 4 && K.room(L2, 5) === 1 && K.room(L, 5) === 0 && K.due(L2, used, T0 + DAY).length === 0,
    "set aside, a source stays on the list whole (nothing removed), listed apart, no longer counted against the cap, and not set aside twice", JSON.stringify(sp.older[0]).slice(0, 120));
  const L3 = K.back(L2, "typd01", T0 + DAY);
  check(!K.older(L3[0]) && L3[0].back === iso(T0 + DAY) && K.due(L3, used, T0 + 80 * DAY).indexOf("typd01") < 0 && K.due(L3, used, T0 + 92 * DAY).indexOf("typd01") >= 0,
    "brought back, it waits a whole span again from that day", L3[0].back);
  const s1 = K.seen(L, "new001", T0), s2 = K.seen(s1, "new001", T0 + 3600000);
  check(s1 && s1[4].seen === iso(T0) && s2 === null && K.seen(L, "nope00", T0) === null && K.last(s1[4]) === T0, "opened or changed: its day written once, the same day again changes nothing");
  A.ls.setItem("portal.pages", JSON.stringify(L2)); const d = await A.W.read(), B = world({}, BUILT, {}); await B.W.write(JSON.parse(JSON.stringify(d)));
  check(JSON.parse(B.ls.getItem("portal.pages"))[0].aside === iso(T0) && K.split(JSON.parse(B.ls.getItem("portal.pages"))).older.length === 1, "a backup carries the older list as it stands, and Restore gives it back");
  // a source by itself (step DA3d1): the one mark `alone` on its entry. The workspace's rules treat it as any source (the limit, Older
  // sources, opened, brought back), keep the mark through each, and Back up carries the entry and its record and brings them back
  const S0 = { id: "solo01", title: "Orders", file: "Typed figures", when: iso(T0 - 200 * DAY), alone: true }, LS = L.concat([S0]);
  const dueS = K.due(LS, used, T0), asideS = K.aside(LS, dueS, T0), backS = K.back(asideS, "solo01", T0 + DAY), seenS = K.seen(LS, "solo01", T0);
  check(dueS.indexOf("solo01") >= 0 && K.split(asideS).older.some((p) => p.id === "solo01" && p.alone === true) && K.room(LS, 6) === 0 && K.room(asideS, 6) === 2 && backS[5].alone === true && !K.older(backS[5]) && seenS[5].alone === true && seenS[5].seen === iso(T0) && K.typed(S0),
    "DA3d1: a source by itself counts against the limit, is set aside when unused, listed under Older sources, brought back and marked opened as any source is, and keeps its mark through each", JSON.stringify(asideS[5]));
  const AS = world({ "portal.pages": JSON.stringify(asideS) }, BUILT, { "page:solo01": { data: { title: "Orders", rows: [[1]], cols: ["a"] }, name: "Typed figures.csv", when: iso(T0) } });
  const dS = await AS.W.read(), BS = world({}, BUILT, {}); await BS.W.write(JSON.parse(JSON.stringify(dS)));
  const gotS = JSON.parse(BS.ls.getItem("portal.pages")).filter((p) => p.id === "solo01")[0], gotOld = JSON.parse(BS.ls.getItem("portal.pages")).filter((p) => p.id === "file01")[0];
  check(gotS && gotS.alone === true && gotS.aside === iso(T0) && BS.kept["page:solo01"] && JSON.stringify(BS.kept["page:solo01"].data.rows) === "[[1]]" && gotOld && !("alone" in gotOld) && JSON.stringify(gotOld) === JSON.stringify(L[2]),
    "DA3d1: Back up carries a source by itself (its entry with the mark, its kept record) and Restore brings it back as it was; an entry kept before this step has no mark and comes back word for word", JSON.stringify(gotS));
  const docs = Object.keys(dS.local || dS).join(" ") + JSON.stringify(dS).replace(/"portal\.pages":"(\\.|[^"])*"/, "");
  check(!/page-solo01/.test(docs), "DA3d1: nothing else of the document learns of it: no folder, pin, order or address names a dashboard for it", (docs.match(/.{20}page-solo01.{20}/) || [""])[0]);
}

// 12. a document from someone else (step SEC2, the deep review's S5 first half): cleaned by the readers' own rules before anything is kept
{
  const A = world(LOCAL, BUILT, RECS), d = await A.W.read();
  const bad = JSON.parse(JSON.stringify(d));
  bad.more["portal.word"] = "<img src=x onerror=alert(1)>"; bad.more["portal.quoted"] = JSON.stringify("<svg onload=x>"); bad.more["portal.plainword"] = "kept as it is";
  bad.more["portal.mine-x"] = '{"a":1,"__proto__":{"polluted":1},"constructor":{"prototype":{"p":1}},"deep":' + "[".repeat(80) + "1" + "]".repeat(80) + "}";
  bad.more["portal.ruled"] = JSON.stringify({ keep: 1, drop: 2 }); bad.more["portal.refused"] = JSON.stringify({ any: 1 });
  bad.datasets["page:p2"] = JSON.parse('{"data":{"rows":[[1,2]]},"__proto__":{"polluted":1}}');
  bad.files["theme:abc"] = { emblem: { svg: "<svg><script>x</script></svg>" }, cover: { data: { screen: { items: [{ svg: "<g onload=x></g>" }] } } } };
  bad.files.__proto__ = { polluted: 1 };
  const B = world({}, BUILT, {}), seen = [];
  B.ctx.PORTAL.anyReader = { keptRules: { "portal.ruled": (v) => ({ keep: v.keep }), "portal.refused": () => undefined, "@files": (r, k) => { seen.push(k); if (r.emblem) r.emblem.svg = "<svg></svg>"; return r; } } };
  B.ctx.PORTAL.another = { keptRules: { "portal.ruled": (v) => Object.assign(v, { second: 1 }) } };
  const c = B.W.clean(B.W.apart(bad));
  check(!("portal.word" in c.local) && !("portal.quoted" in c.local) && c.local["portal.plainword"] === "kept as it is", "a text where markup can begin is left out; a plain word is kept as it is", Object.keys(c.local).filter((k) => /word|quoted/.test(k)).join(","));
  const mx = JSON.parse(c.local["portal.mine-x"]);
  check(mx.a === 1 && !Object.prototype.hasOwnProperty.call(mx, "__proto__") && Object.keys(mx).indexOf("constructor") < 0 && vm.runInContext("({}).polluted", B.ctx) === undefined, "no key that reaches an object's make is kept; nothing is polluted", Object.keys(mx).join(","));
  check(JSON.stringify(mx.deep).indexOf("1") < 0, "nothing nested past 64 is kept");
  check(c.local["portal.ruled"] === '{"keep":1,"second":1}' && !("portal.refused" in c.local), "each name passes its readers' published rules in turn; a rule that leaves it out leaves it out", c.local["portal.ruled"]);
  check(c.kept["page:p2"] && !Object.prototype.hasOwnProperty.call(c.kept["page:p2"], "__proto__") && c.kept["page:p2"].data.rows[0][1] === 2, "a data set is values: its rows kept, a hostile key not");
  check(c.kept["theme:abc"].emblem.svg === "<svg></svg>" && seen.indexOf("theme:abc") >= 0 && seen.indexOf("page:p2") < 0 && !Object.prototype.hasOwnProperty.call(c.kept, "__proto__"), "a design theme's file passes the files' rule, a data set does not", seen.join(","));
  check(c.out >= 6 && JSON.stringify(c.local["portal.slides"]) === JSON.stringify(LOCAL["portal.slides"]) && c.local["portal.lang"] === "fr" && c.local["portal-theme"] === "dark", "one's own sound work comes through unchanged; what was left out is counted", "out " + c.out);
  await B.W.write(bad);
  check(!B.ls.getItem("portal.word") && B.ls.getItem("portal.ruled") === '{"keep":1,"second":1}' && B.kept["theme:abc"].emblem.svg === "<svg></svg>", "Restore's door, write, keeps only what the rules let through");
}
// a dashboard's piece (step DRV2): what this browser keeps of it, and the same given to another browser gives it back as it was
{
  const L = { "portal.pages": JSON.stringify([{ id: "ab12cd34", title: "Costs", file: "c.xlsx" }, { id: "zz99yy88", title: "Other" }]), "portal.widgets": JSON.stringify({ "page-ab12cd34": { v: 3, tiles: [1, 2] }, "page-zz99yy88": { v: 1 } }),
    "portal.ideas": JSON.stringify({ "dash:page-ab12cd34": { seen: 1 }, other: 2 }), "portal.mine": JSON.stringify({ dash: { ab12cd34: { ok: 1 } } }) };
  const A = world(L, BUILT, {}), pc = A.W.piece(["ab12cd34"]);
  check(JSON.stringify(Object.keys(pc.local)) === '["portal.ideas","portal.pages","portal.widgets"]' && JSON.parse(pc.local["portal.pages"]).length === 1 && !("page-zz99yy88" in JSON.parse(pc.local["portal.widgets"])) && !("other" in JSON.parse(pc.local["portal.ideas"])) && !!pc.mark,
    "a piece is its parts alone, where they stand; this device's own record of what was carried is no part of it", Object.keys(pc.local).join(","));
  const B = world({ "portal.pages": JSON.stringify([{ id: "q1w2e3r4", title: "Mine" }]) }, BUILT, {});
  await B.W.give({ local: pc.local, kept: {}, head: {} }, { fresh: [["ab12cd34"]] });
  const pb = B.W.piece(["ab12cd34"]);
  check(pb.mark === pc.mark && JSON.parse(B.ls.getItem("portal.pages")).length === 2, "given to another browser, the piece stands there as it was, beside what that browser keeps");
}
// step DT2 (observation 430): each design theme holds its own band. The band in force is the default theme's (the record "hero"), any
// other's waits with its files (`hero` of "theme:<id>"): a backup carries both, and a document added beside what is kept brings its
// default theme's band with that theme, never in the place of the band this browser shows
{
  const B = world({ "portal.themes": JSON.stringify({ v: 1, def: "tmine001", list: [{ id: "tmine001", name: "Mine" }, { id: "twaits01", name: "Waits" }] }), "portal.bands": "1" }, BUILT, { hero: { text: "Mine", own: 1 }, "theme:twaits01": { logo: "w", hero: { v: 2, w0: 1200, h: 160, objs: [] } } });
  B.ctx.PORTAL.ingest.kept = (k) => Promise.resolve(B.kept[k] || null); B.ctx.PORTAL.ingest.keep = (r, k) => { B.kept[k] = r; return Promise.resolve(); };
  const d = await B.W.read();
  check(d.datasets.hero.own === 1 && d.files["theme:twaits01"].hero.h === 160 && d.more["portal.bands"] === "1", "a backup carries the default theme's band and every other theme's, each where it is kept", Object.keys(d.files).join());
  const theirs = { kind: "portal.workspace", v: 1, id: "abcdef12", name: "", sections: {}, settings: {}, more: {}, themes: { v: 1, def: "ttheirs1", list: [{ id: "ttheirs1", name: "Theirs" }] }, company: { colours: { brand: "#112233" } }, datasets: { hero: { text: "Theirs" } }, files: { company: { logo: "t" } } };
  await B.W.add(theirs);
  const th = JSON.parse(B.ls.getItem("portal.themes"));
  check(B.kept.hero.text === "Mine" && B.kept["theme:ttheirs1"] && B.kept["theme:ttheirs1"].hero.text === "Theirs" && B.kept["theme:ttheirs1"].logo === "t" && !B.kept.company && th.def === "tmine001" && th.list.some((e) => e.id === "ttheirs1" && e.co && e.co.colours.brand === "#112233"),
    "a document added beside what is kept: its default theme comes as an ordinary theme with its own band among its files; the band this browser shows stays", JSON.stringify(Object.keys(B.kept)));
  const bare = { kind: "portal.workspace", v: 1, id: "abcdef13", name: "", sections: {}, settings: {}, more: {}, themes: { v: 1, def: "tbare001", list: [{ id: "tbare001", name: "Bare" }] }, datasets: { hero: { text: "Bare's" } }, files: {} };
  await B.W.add(bare);
  check(B.kept.hero.text === "Mine" && B.kept["theme:tbare001"].hero.text === "Bare's", "a default theme with no files of its own still brings its band with it");
}
console.log(bad ? bad + " failed" : "All checks passed"); process.exit(bad ? 1 : 0);
