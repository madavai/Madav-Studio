// A tile that lives anywhere (group FR-S: plan row F31): node tools/check-anywhere.mjs
// templates/anywhere.js (PORTAL.anywhere) is pure but for its page. It must clean a chart's description to values only, write it in an
// address and read it back the same (every language's letters), refuse what is not a chart, say the code to paste with its words
// escaped, and say whether the app stands at its web address.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "anywhere.js"), "utf8"), MADE = fs.readFileSync(path.join(ROOT, "templates", "anywhere-description-cleaned-written.js"), "utf8"), W = {};
new Function("window", "globalThis", MADE)(W, W); new Function("window", "globalThis", SRC)(W, W);
const A = W.PORTAL.anywhere, J = JSON.stringify, pure = fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "anywhere-description-cleaned-written.ts"), "utf8") + MADE + SRC.slice(0, SRC.lastIndexOf("// ---- the page"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|location|Math\.random|btoa|atob|Buffer)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock, no chance and no library");
const kpi = { form: "columns", m: "cost", dims: ["country"], f: { year: ["2026"] }, title: "Cost by country", fn: function () {}, "<b>": 1, big: 1e400 };
const c = A.clean({ from: "chargeback", kpi: kpi, name: "  Cost <by> country ", extra: 1 });
check(J(c) === J({ from: "chargeback", kpi: { form: "columns", m: "cost", dims: ["country"], f: { year: ["2026"] }, title: "Cost by country" }, name: "Cost by country" }), "clean: values only (no function, no strange key, no endless number, no markup in the name), nothing unknown kept", J(c));
check(J(A.clean({ from: "ops-team", std: "headcount" })) === J({ from: "ops-team", std: "headcount" }) && A.clean({ from: "chargeback" }) === null && A.clean({ from: "../x", std: "a" }) === null && A.clean({ from: "a", std: "<x>" }) === null && A.clean(null) === null && A.clean({ from: "a", kpi: { t: "x".repeat(7000) } }) !== null && A.clean({ from: "a", kpi: Object.fromEntries(Array.from({ length: 70 }, (_, i) => ["k" + i, "x".repeat(300)])) }) === null, "a chart needs where it comes from and what it shows (a description, or a standard tile's id); too long a description is refused");
const k1 = A.code({ from: "chargeback", kpi: kpi, name: "Coût · 費用 · 🚀" });
check(/^[A-Za-z0-9_-]+$/.test(k1) && J(A.read(k1)) === J(A.clean({ from: "chargeback", kpi: kpi, name: "Coût · 費用 · 🚀" })) && A.code({ from: "x" }) === "", "code and read: base64url in the address, read back exactly, in every language's letters");
check(A.read("!!") === null && A.read("") === null && A.read("e30") === null && A.read(123) === null && A.read(A.code({ from: "a", std: "b" }).slice(0, -3)) === null, "read: nothing that is not a chart's description");
check(A.here("?tile=" + k1) === k1 && A.here("?x=1&tile=abc_-9&y=2") === "abc_-9" && A.here("?tiles=1") === "" && A.here("") === "", "here: the code in an address's query");
const ad = A.address("https://studio.example/index.html#home", { from: "ops-team", std: "headcount" });
check(ad === "https://studio.example/index.html?tile=" + A.code({ from: "ops-team", std: "headcount" }) && A.address("https://a/", {}) === "", "address: the app's own address, its query and hash replaced by the tile's");
const sn = A.snippet("https://studio.example/", { from: "ops-team", std: "headcount", name: 'A "quoted" & name' }, "l");
check(/^<iframe src="https:\/\/studio\.example\/\?tile=[A-Za-z0-9_-]+" title="A &quot;quoted&quot; &amp; name" width="800" height="480" style="border:0;max-width:100%" loading="lazy"><\/iframe>$/.test(sn) && /width="560" height="360"/.test(A.snippet("https://s/", { from: "a", std: "b" }, "?")) && /title="A live chart"/.test(A.snippet("https://s/", { from: "a", std: "b" }, "s")) && A.snippet("https://s/", null, "m") === "", "snippet: an iframe with its title escaped, Medium where the size is unknown", sn);
check(A.baseOf({ own: "https://app.example.com/studio/", protocol: "file:", inClaude: true }) === "https://app.example.com/studio/" && A.baseOf({ protocol: "https:", origin: "https://a.example", path: "/x/" }) === "https://a.example/x/" && A.baseOf({ own: "https://a.example/?q", protocol: "file:" }) === "" && A.baseOf({ own: "http://a.example/", protocol: "https:", inClaude: true, origin: "https://b.example" }) === "" && A.baseOf() === "",
  "baseOf (step DM2): the app's own web address set in the company's settings first, wherever the app is opened; else the page's at its web address; else none");
check(A.atWeb({ protocol: "https:" }) && !A.atWeb({ protocol: "file:" }) && !A.atWeb({ protocol: "https:", file: true }) && !A.atWeb({ protocol: "https:", inClaude: true }) && !A.atWeb(), "atWeb: only the app at its web address (https, not a downloaded file, not inside the Claude app)");
check(J(A.SIZES.map((z) => z[0])) === J(["s", "m", "l"]), "three sizes: Small, Medium, Large");
// embedded behind the sign-in (step SEC2): the tile on another website is the app's own address with a query alone, so it stands behind
// the same sign-in as the app (no path of its own for the host to let through), and the page drawn there asks nothing of another address
{
  const sp = { from: "chargeback", std: "cb-trend", name: "Trend" }, base = "https://app.example/", a = A.address(base, sp), u = new URL(a), html = A.snippet(base, sp, "m");
  check(u.origin === "https://app.example" && u.pathname === "/" && [...u.searchParams.keys()].join() === "tile" && html.indexOf('src="' + a.replace(/&/g, "&amp;") + '"') > 0,
    "a tile on a website is the app's own address and a query alone: the same sign-in holds it", a.slice(0, 60));
  check(A.address("https://app.example/studio/?x=1#y", sp).indexOf("https://app.example/studio/?tile=") === 0, "an address's own query and fragment never travel: the tile's address is the app's page and its code");
  const page = SRC.slice(SRC.indexOf("// ---- the page")).replace(/^\s*\/\/.*$/gm, "");
  check(!/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|postMessage/.test(page), "the tile alone asks nothing of any address: it draws from the page's own figures (PORTAL.farNode)");
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
