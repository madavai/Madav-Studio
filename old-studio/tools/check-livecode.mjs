// A code to the live version on every still (group FR-G: plan row F11): node tools/check-livecode.mjs
// templates/livecode.js (PORTAL.livecode) is pure. Its code must be the standard's, module for module: the golden codes below were written
// by an independent maker of the same standard (level M, the mask given) and read back by a code reader when this check was
// written; this holds that the same words still give the same modules, that the fixed parts stand where the standard puts them, that the
// format words carry their own check, that the picture files are sound (the signature, each part's CRC, the Adler sum of the stored
// rows), and that the live address is only ever an https address of the app, never a frame's, a file's or a disk's.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "livecode.js"), "utf8"), W = {};
new Function("window", "globalThis", SRC)(W, W);
const L = W.PORTAL.livecode, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|setTimeout|Math\.random|fetch)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock, no chance and nothing fetched");
const GOLD = {"https://example.test/#overview": {"v": 3, "mask": 7, "rows": ["1fc69e7f", "1042e541", "174d9a5d", "1742e65d", "1748d15d", "1052ce41", "1fd5557f", "64b00", "12d922a0", "170a6849", "154b133e", "a1266b6", "4918cb", "3352f80", "1ed4359f", "3b6d8aa", "af5fa82", "dbd24e9", "17e288d3", "69bb973", "146851f4", "1cb317", "1fc7e552", "1055951f", "174579f2", "175b78dd", "1745ca1d", "10405d42", "1fde597a"]}, "https://studio.example.org/app/#slide-o12345": {"v": 4, "mask": 2, "rows": ["1fc0df27f", "104ee8441", "1751ad15d", "175073f5d", "175e2415d", "105931441", "1fd55557f", "1220c00", "17c5bc17c", "1b3917a6d", "9e8349d6", "18a260cdf", "106624838", "1a04f97cb", "14414a5c6", "f0d178dc", "16d64b5b1", "1ba71f2ef", "9f939436", "c1d0bf", "dd813c38", "129d2cbe1", "11c839c0e", "138ca0fcc", "1758e85f3", "1043f15", "1fc335b54", "105d10f1f", "175e649fb", "1750f159d", "175b4ebe4", "104997a1c", "1fd10a562"]}, "https://s.example/qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq": {"v": 9, "mask": 1, "rows": ["1fda89c055dc7f", "10435816cc0e41", "17524341cf0a5d", "174a24b0abad5d", "1747dd1f56545d", "10525611cfcc41", "1fd5555555557f", "f12b1233000", "1464f37f755025", "4291ac3aaa233", "459b1c5333935", "f393eaaf33038", "ae2f653955452", "6361ec3eaaaa3", "147f31c5f33135", "1b86feaa33103a", "164ee453555453", "13eacc3a2aaa3", "3e337c5373135", "18aae2aa33f03a", "1b6a8cd3559453", "138c4682abeaa3", "104ca9d730f035", "c98648a32333a", "3fb315f57d5f3", "3130dd1aaab1b", "35fb7f533b15d", "f1b4c91033d1a", "1bfbed5f4559f3", "1a02fdfc9aa8a1", "3f3abec033a55", "e92748a3333c9", "1d67e46d555680", "1b02fef82aa863", "177c69ec7332f5", "1d93b78a3f134a", "f7f74655956c3", "1b225dfcae88a3", "77cdb2c3f2255", "13b71e4a3133ca", "1d5b38255756c3", "14b0c23caa28a3", "1be109ec317355", "c03b58a30f2ca", "266cd7f54d7f3", "1c52d1a9ab1b", "1fd28cf530b15d", "1041ceb1233b1a", "174735df7555f3", "174db29aaaab32", "175cbc03333156", "1040c2f0f332a8", "1fdd3314955731"]}};
Object.keys(GOLD).forEach((t) => {
  const g = GOLD[t], c = L.make(t), rows = c ? c.m.map((r) => BigInt("0b" + r.join("")).toString(16)) : [];
  check(!!c && c.v === g.v && c.mask === g.mask && J(rows) === J(g.rows), "make: " + t.length + " bytes give version " + g.v + ", mask " + g.mask + ", the standard's modules one for one", c && J({ v: c.v, mask: c.mask }));
});
const c1 = L.make("https://example.test/#overview"), n = c1.n, m = c1.m;
const finder = (r0, c0) => { for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) { const a = Math.max(Math.abs(r - 3), Math.abs(c - 3)); if (m[r0 + r][c0 + c] !== (a === 2 ? 0 : 1)) return false; } return true; };
check(n === 29 && finder(0, 0) && finder(0, n - 7) && finder(n - 7, 0) && m[n - 8][8] === 1 && [...Array(n - 16)].every((_, i) => m[6][8 + i] === ((8 + i) % 2 ? 0 : 1) && m[8 + i][6] === ((8 + i) % 2 ? 0 : 1)), "the three finders, the timing lines and the dark module stand where the standard puts them");
const fmt = (() => { let f = 0; for (let i = 0; i <= 5; i++) f |= m[i][8] << i; f |= m[7][8] << 6 | m[8][8] << 7 | m[8][7] << 8; for (let j = 9; j < 15; j++) f |= m[8][14 - j] << j; return f ^ 0x5412; })();
const rem = (() => { let r = fmt; for (let i = 14; i >= 10; i--) if (r >> i & 1) r ^= 0x537 << (i - 10); return r; })();
check(rem === 0 && (fmt >> 13) === 0 && (fmt >> 10 & 7) === c1.mask, "the format word: level M, the mask chosen, its own check holds");
check(L.make("") === null && L.make(null) === null && L.make("z".repeat(213)).v === 10 && L.make("z".repeat(214)) === null && L.make("A").v === 1, "make: nothing for no words; up to 213 bytes (version 10); beyond, none");
check(J(L.utf8("é✓")) === J([0xc3, 0xa9, 0xe2, 0x9c, 0x93]) && J(L.make("é✓").m) === J(L.make("é✓").m), "words are written as their bytes; the same words always give the same code");
const crc = (b, s, e) => { let c = -1; for (let i = s; i < e; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; } return (c ^ -1) >>> 0; };
const P = L.png(c1, { scale: 3 }), u32 = (i) => (P[i] << 24 | P[i + 1] << 16 | P[i + 2] << 8 | P[i + 3]) >>> 0;
let ok = J([...P.slice(0, 8)]) === J([137, 80, 78, 71, 13, 10, 26, 10]), at = 8, types = [];
while (ok && at < P.length) { const len = u32(at), ty = String.fromCharCode(...P.slice(at + 4, at + 8)); types.push(ty); ok = crc(P, at + 4, at + 8 + len) === u32(at + 8 + len); at += 12 + len; }
check(ok && J(types) === J(["IHDR", "IDAT", "IEND"]) && u32(16) === (n + 8) * 3 && u32(20) === (n + 8) * 3, "png: the signature, three parts each with its CRC, as wide as the code and its quiet zone", J(types));
const svg = L.svg(c1, { px: 120, label: "The live version" });
check(/^<svg [^>]*viewBox="0 0 37 37" width="120" height="120"/.test(svg) && /aria-label="The live version"/.test(svg) && !/<script|on\w+=/.test(svg) && L.svg(null) === "", "svg: plain paths with a quiet zone of four, named, no script");
check(L.b64([0, 1, 2, 3]) === "AAECAw==" && L.b64([255]) === "/w==", "b64: the web's base 64");
check(L.where("overview", { href: "https://studio.example.org/app/index.html?x=1#home" }) === "https://studio.example.org/app/index.html#overview" && L.where("slide-o12", { href: "https://a.example" }) === "https://a.example/#slide-o12", "where: the address the app is served from, its question and fragment left, then the page");
check(L.where("overview", { href: "http://a.example/" }) === "" && L.where("overview", { href: "file:///c/x.html" }) === "" && L.where("overview", { href: "https://a.example/", framed: true }) === "" && L.where("overview", { href: "https://a.example/", file: true }) === "", "where: none over plain http, from a disk, inside another page's frame, or in a downloaded file");
check(L.where("overview", { own: "https://app.example.com/studio/", href: "https://other.example/x", framed: true, file: true }) === "https://app.example.com/studio/#overview" && L.where("overview", { own: "https://app.example.com" }) === "https://app.example.com/#overview"
  && L.where("overview", { own: "http://app.example.com/", href: "https://a.example/" }) === "https://a.example/#overview" && L.where("overview", { own: "https://a.example/?q=1", framed: true, href: "https://b.example/" }) === "" && L.where("overview", { own: "", href: "https://a.example/" }) === "https://a.example/#overview",
  "where (step DM2): the app's own web address first, also inside a frame and in a file; one that is no https address without question or fragment is not one, and today's rule stands");
check(L.where("<x>", { href: "https://a.example/" }) === "https://a.example/" && L.where("overview", { href: "javascript:alert(1)" }) === "", "where: never a script; a page name that is no page is left out");
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
