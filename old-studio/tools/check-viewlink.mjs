// A link to a view of a dashboard (step FL3, the point B35): node tools/check-viewlink.mjs
// templates/viewlink.js (PORTAL.viewlink), pure: what goes into the address and what is read back of it, whatever somebody wrote there.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const T = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "templates"), read = (f) => fs.readFileSync(path.join(T, f), "utf8");
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + J(said) + ")")); if (!ok) bad++; };
const P = {}; new Function("PORTAL", read("exact.js").replace(/window\.PORTAL/g, "PORTAL"))(P); new Function("PORTAL", "window", read("filters-filter-said-words.js") + read("filters.js"))(P, { PORTAL: P });
const G = globalThis; G.PORTAL = P; new Function(read("anywhere-description-cleaned-written.js"))(); new Function(read("anywhere.js"))(); new Function(read("viewlink.js"))(); const V = G.PORTAL.viewlink, A = G.PORTAL.anywhere;
const is = (a, b, name) => check(J(a) === J(b), name, a), round = (v) => V.read(V.code(v)), F = (f, l) => ({ f: { months: [], F: f }, ...(l ? { l } : {}) });

const full = { ...F({ d0: ["Zürich", "Ærø 1<2", "\u{1F600}"], month: { last: 3, of: "month" }, m0: { min: -5 }, d1: { in: ["", "a"], not: 1 } }, { d0: "Town", month: "Month", m0: "Worth", d1: "Kind" }), t: "Second", w: "view1234", n: "Mine", c: { tile1: "Rome", tile2: -10 } };
is(round(full), full, "what shows goes along and comes back as it was: names of any script, a time that moves on, a figure's end, the empty name, the tab, the view, the controllers");
is(round({ f: { months: ["2026-01"], F: {} } }), F({ month: ["2026-01"] }), "months kept the older way are the filter Month");
is(round({ f: { months: [], F: {} } }), F({}), "nothing filtered is said too: an arranged dashboard with no filter on has a link"); is(V.clean({ ...F({ constructor: ["x"] }), l: {} }), F({ constructor: ["x"] }), "a column called as a word of the language has no name but the one written"); is(round({ t: "", w: "" }), { t: "", w: "" }, "Main and Standard are said"); is([V.clean(null), V.clean([]), V.clean({}), V.code({}), V.address("https://a.b/", "page-abcd", {})], [null, null, null, "", ""], "nothing to say is no link");
const key = "page-abcd1234", to = V.address("https://a.b/x", key, full), got = V.of(to.slice(to.indexOf("#")));
check(/^https:\/\/a\.b\/x#page-abcd1234\?view=[\w-]+$/.test(to) && got.key === key && J(V.read(got.code)) === J(full), "the address holds letters, figures, - and _ alone, after the #", to);
check(!/Z%C3|rich|Second|Mine|Town/.test(to), "no name stands readable in it"); is([V.of("#page-abcd1234"), V.of("#home?view=ab"), V.of("#page-<b>?view=ab"), V.of(""), V.address("https://a.b/", "home", full), V.address("", key, full)], [null, null, null, null, "", ""], "another address is none of it");

// ---- whatever somebody wrote there
const evil = A.pack({ f: { F: { "__proto__": ["x"], "d0\"><img src=x>": ["a"], d0: ["<img src=x onerror=alert(1)>", { a: 1 }, null, 7], d1: { hold: "<script>x</script>", zz: 1 }, d2: "text", d3: { run: "alert(1)" } }, months: "no" }, l: { d0: ["x"], d1: "a\u0000b" }, t: { a: 1 }, w: "../../x", n: "x", c: { "a b": 1, ok: { a: 1 }, fine: "x\ny", big: Infinity }, code: "alert(1)" });
const e = V.read(evil); is(e, { f: { months: [], F: { d0: ["<img src=x onerror=alert(1)>", "7"], d1: { hold: "script x /script" } } }, l: { d1: "a b" }, c: { fine: "x y" } }, "what is not known goes; what is left is words, kept as words");
check(({}).x === undefined && Object.getPrototypeOf(e.f.F) === Object.prototype, "and nothing reaches the page's own objects"); is(["", "%%%", "abc", "a".repeat(30000), A.pack("text"), A.pack([1]), V.code(full).slice(0, -9), undefined, 5].map(V.read), Array(9).fill(null), "cut short, longer than any link or no link at all: null, never an error");
is(V.code(F({ d0: Array.from({ length: 900 }, (x, i) => "Customer " + i) })), "", "too many names for a link: none is made"); check(V.code(F({ d0: Array.from({ length: 200 }, (x, i) => "Customer " + i) })).length > 100, "two hundred names go along");

// ---- the address it is built on
const at = (o) => V.base(o); is([at({ href: "https://a.b/p/?tile=x#page-abcd", protocol: "https:" }), at({ href: "file:///C:/app/index.html#home", protocol: "file:" }), at({ href: "https://x.y/", protocol: "https:", inClaude: true }), at({ href: "https://x.y/", protocol: "https:", inClaude: true, own: "https://own.example/app" }), at({ href: "https://x.y/", protocol: "https:", file: true, own: "https://own.example/" })],
  ["https://a.b/p/", "file:///C:/app/index.html", "", "https://own.example/app", ""], "the page's own address, without its question; in another app the company's, else none; a downloaded page has none");
V.put(key, full); is([V.take(key), V.take(key)], [full, null], "a link is handed to its page once"); console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
