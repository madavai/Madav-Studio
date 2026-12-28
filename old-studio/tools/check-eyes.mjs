// The eye list everywhere (plan step U15d; the owner's observation 133): node tools/check-eyes.mjs
// One list rule for the three places (a dashboard as it reads, the home's "Arrange Home Page", a presentation's slides), read here as the
// one part it is (templates/views/lib/widgets/cards.js, PORTAL.cards) with nothing of a browser beside it: the rows, each with its name,
// its eye and its place; hide, show and move as operations that never change the value they are given; which items are drawn; which slides
// are presented (a hidden one skipped, its number kept). The home's own operations stay PORTAL.homeplan's (turn, move), read here too.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "cards.js"), "utf8");
const P = {}; new Function("PORTAL", SRC)(P);
const K = P.cards, J = JSON.stringify;
const W = { PORTAL: {} }; new Function("window", fs.readFileSync(path.join(ROOT, "templates", "homeplan.js"), "utf8"))(W);
const H = W.PORTAL.homeplan;
const body = SRC.split("// ---- the eye list everywhere")[1] || "";
check(body && !/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(body.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen and no store: values only");

// one row shape for the three places
const arr = { items: [{ id: "a", title: "First", type: "kpi", form: "columns" }, { id: "b", title: "Second", tab: "More", type: "kpi", form: "figure", hide: 1 }, { id: "c", title: "Third", type: "kpi", form: "columns" }, { id: "d", title: "Fourth", tab: "More", type: "kpi", form: "columns" }], tabs: ["More"] };
const R1 = K.rows("dash", arr);
check(J(R1.map((r) => [r.id, r.name, r.hidden, r.n, r.tab])) === J([["a", "First", false, 1, ""], ["c", "Third", false, 2, ""], ["b", "Second", true, 3, "More"], ["d", "Fourth", false, 4, "More"]]),
  "a dashboard: U3's list (Main first, then each tab), every row its name, its eye and its place", J(R1));
const home = [{ key: "doc-a", on: true, name: "Alpha" }, { key: "doc-b", on: false, name: "Beta" }];
const R2 = K.rows("home", home);
check(J(R2) === J([{ id: "doc-a", name: "Alpha", hidden: false, n: 1 }, { id: "doc-b", name: "Beta", hidden: true, n: 2 }]), "the home: the tiles of PORTAL.homeplan.tiles as the same rows (off is hidden)", J(R2));
const deck = [{ id: "s1", name: "Cover story" }, { id: "s2", name: "Detail", hide: 1 }, { id: "s3", name: "End" }];
const R3 = K.rows("deck", deck);
check(J(R3) === J([{ id: "s1", name: "Cover story", hidden: false, n: 1 }, { id: "s2", name: "Detail", hidden: true, n: 2 }, { id: "s3", name: "End", hidden: false, n: 3 }]), "a presentation: its slides as the same rows, a hidden one keeping its number", J(R3));
check(J(K.rows("nothing", deck)) === "[]" && J(K.rows("deck", null)) === "[]" && J(K.rows("home", [null, {}])) === "[]", "an unknown place or nothing given: no rows");

// hide and show: one operation, never touching what it is given
const was = J(arr.items), E1 = K.eye(arr.items, "a", false), E2 = K.eye(E1, ["a", "b"], true);
check(J(arr.items) === was && E1[0].hide === 1 && E1[1] === arr.items[1] && !("hide" in E2[0]) && !("hide" in E2[1]) && E2[2] === arr.items[2], "eye: a tile hidden (hide: 1), two shown again; the items given are unchanged, the others the very same", J([E1, E2]));
const D1 = K.eye(deck, "s1", false);
check(D1[0].hide === 1 && !deck[0].hide && J(K.shown(D1)) === J([{ id: "s3", n: 3 }]), "eye on a presentation's slides: the same operation");
check(J(K.eye(arr.items, "zz", false)) === was, "an id that is not there changes nothing");

// move: within its own tab, never across
const M1 = K.place(arr.items, "c", 0, { tabs: arr.tabs });
check(J(M1.map((x) => x.id)) === J(["c", "b", "a", "d"]) && J(arr.items.map((x) => x.id)) === J(["a", "b", "c", "d"]) && J(K.rows("dash", { items: M1, tabs: arr.tabs }).map((r) => r.id)) === J(["c", "a", "b", "d"]),
  "place: a tile of Main put first among Main's tiles; the tab's tiles keep their places; the items given are unchanged", J(M1.map((x) => x.id)));
const M2 = K.place(arr.items, "d", 0, { tabs: arr.tabs });
check(J(K.rows("dash", { items: M2, tabs: arr.tabs }).map((r) => r.id)) === J(["a", "c", "d", "b"]) && J(M2.map((x) => x.tab || "")) === J(["", "More", "", "More"]), "place: a tile of a tab moves among its tab's tiles; no tile changes its tab", J(M2));
const M3 = K.place(deck, "s1", 9);
check(J(M3.map((x) => x.id)) === J(["s2", "s3", "s1"]) && J(K.place(deck, "s2", -4).map((x) => x.id)) === J(["s2", "s1", "s3"]) && J(K.place(deck, "zz", 0)) === J(deck), "place on a presentation's slides: past the end is the last, before the first the first; an unknown id changes nothing");

// which items are drawn; which slides are presented
check(J(K.drawn(arr.items).map((x) => x.id)) === J(["a", "c", "d"]) && J(K.drawn(null)) === "[]", "drawn: a hidden tile is left out where the thing is read");
check(J(K.shown(deck)) === J([{ id: "s1", n: 1 }, { id: "s3", n: 3 }]) && J(K.shown([])) === "[]", "shown: a hidden slide skipped when presented, every other keeping its number in the sorter (as a presentation program's Hide slide)");

// the home's operations are PORTAL.homeplan's (one value: the front page's hide and order) and read back as the same rows
const docs = [{ key: "doc-a" }, { key: "doc-b" }, { key: "doc-c" }], f0 = {}, f1 = H.turn(f0, "doc-b", false), f2 = H.move(docs, f1, "doc-c", 0);
const R4 = K.rows("home", H.tiles(docs, f2).map((t) => ({ key: t.key, on: t.on, name: t.key })));
check(J(f0) === "{}" && J(R4.map((r) => [r.id, r.hidden, r.n])) === J([["doc-c", false, 1], ["doc-a", false, 2], ["doc-b", true, 3]]), "the home: a tile hidden by homeplan.turn and one moved by homeplan.move read back as the rows, in order, hidden marked", J(R4));

console.log(bad ? bad + " check(s) failed" : "all passed");
process.exit(bad ? 1 : 0);
