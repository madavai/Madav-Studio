// node kinds.js <ingest A> <ingest B>: what the sheet itself asks the reader (`page.kindOf`, with RF2's `typed` too, `units`, `page.rated`) of one ingest.js against another, on columns of awkward cells
const fs = require("fs"), path = require("path"), ROOT = path.resolve(process.env.ROOT || "/home/user/DTCKit");
const load = (f) => { globalThis.PORTAL = {}; new Function(fs.readFileSync(f, "utf8"))(); return PORTAL.ingest; };
const A = load(process.argv[2]), B = load(process.argv[3]);
const src = fs.readFileSync(path.join(ROOT, "docs/briefs/hf8/same.js"), "utf8"), a0 = src.indexOf('["", " ", "-"'), L = new Function("return " + src.slice(a0, src.indexOf("].forEach((c) => cells.add(c))", a0) + 1))();
JSON.stringify(JSON.parse(fs.readFileSync(path.join(ROOT, "tests/days.json"), "utf8")), (k, v) => { if (k) L.push(k); if (typeof v === "string") L.push(v); return v; });
L.push(5, 0, -3, 12.5, 2026, 45000, 45000.5, 0.25, true, false, null);
const heads = ["Value", "Date", "Amount", "Share", "Rate %", "Name", "Created", "Price", "Code", "Hours", "Growth %", "Market share %", "Id", "Year"];
let n = 0, bad = 0, seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }, one = () => L[Math.floor(rnd() * L.length)];
const say = (f) => { try { return JSON.stringify(f()); } catch (e) { return "error " + e.message; } };
const same = (what, f) => { const a = say(() => f(A)), b = say(() => f(B)); n++; if (a !== b) { bad++; if (bad < 6) console.log("DIFFERS " + what + "\n  A " + a + "\n  B " + b); } };
for (const c of L) { same("unit " + c, (X) => [X.units.at(c), typeof c === "string" ? X.units.bare(c) : 0]); }
const cols = L.map((c) => [c, c, c]); for (let i = 0; i < 6000; i++) { const a = one(), b = one(), c = one(), m = 3 + Math.floor(rnd() * 12), v = []; for (let j = 0; j < m; j++) v.push(rnd() < 0.5 ? a : rnd() < 0.6 ? b : rnd() < 0.5 ? c : String(Math.round(rnd() * 1e4) / 10)); cols.push(v); }
cols.forEach((v, i) => { const hd = heads[i % heads.length]; for (const first of [true, false]) for (const typed of [undefined, true, false]) same(hd + " " + JSON.stringify(v).slice(0, 160) + " " + first + " " + typed, (X) => X.page.kindOf(hd, v, first, typed)); });
console.log(JSON.stringify({ compared: n, differ: bad })); process.exit(bad ? 1 : 0);
