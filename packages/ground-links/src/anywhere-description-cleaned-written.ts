// One chart placed on any other web page: its description (where its figures come from, what it shows, its name) cleaned to plain values, written into an address and read back, and the code to paste there.
// What was pasted years ago must still show its chart, and a link to a view is written by the same letters (`pack`, `unpack`): so no letter of an address or of the pasted code ever changes, and what was written is always read.
// Values in, values out: no page. Who draws the chart cleans the description again.

type Loose = Record<string, any>;
export interface Tile { from: string; kpi?: unknown; std?: string; name?: string }      // a chart's description: `kpi` as plain values, or `std`, a tile a dashboard opens with
export interface Place { own?: unknown; protocol?: unknown; file?: unknown; inClaude?: unknown; origin?: unknown; path?: string }      // where the app stands: its own web address from the company's settings, and the page's

// the sizes offered: [key, name, width, height] in pixels
export const SIZES: [string, string, number, number][] = [["s", "Small", 360, 240], ["m", "Medium", 560, 360], ["l", "Large", 800, 480]];
const FROM = /^[a-z0-9][a-z0-9_-]{0,60}$/i, STD = /^[A-Za-z0-9][\w.-]{0,80}$/, MAXK = 6000, B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function isObj(v: unknown): v is Loose { return !!v && typeof v === "object" && !Array.isArray(v); }
function text(v: unknown, n: number): string { return typeof v === "string" || typeof v === "number" ? String(v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
// a value of the description: plain values only (no function, no markup)
function plain(v: any, d: number): any {
  if (d > 8) return undefined;
  if (v == null || typeof v === "boolean") return v;
  if (typeof v === "number") return isFinite(v) ? v : undefined;
  if (typeof v === "string") return text(v, 400);
  if (Array.isArray(v)) return v.slice(0, 200).map(function (x) { return plain(x, d + 1); }).filter(function (x) { return x !== undefined; });
  if (isObj(v)) { var o: Loose = {}; Object.keys(v).slice(0, 80).forEach(function (k) { if (!/^[A-Za-z_$][\w$-]{0,40}$/.test(k)) return; var x = plain(v[k], d + 1); if (x !== undefined) o[k] = x; }); return o; }
  return undefined;
}
// a description cleaned, or null where it is none or too long to be written
export function clean(spec: unknown): Tile | null {
  if (!isObj(spec) || typeof spec.from !== "string" || !FROM.test(spec.from)) return null;
  var out: Tile = { from: spec.from };
  if (isObj(spec.kpi)) { var k = plain(spec.kpi, 0); if (!k || JSON.stringify(k).length > MAXK) return null; out.kpi = k; }
  else if (typeof spec.std === "string" && STD.test(spec.std)) out.std = spec.std;
  else return null;
  var n = text(spec.name, 120); if (n) out.name = n;
  return out;
}
// the letters as bytes and the bytes in the letters an address may hold, by hand: the same in every browser, no library
function utf8(s: string): number[] { var b: number[] = []; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); if (c >= 0xd800 && c < 0xdc00 && i + 1 < s.length) { var d = s.charCodeAt(i + 1); if (d >= 0xdc00 && d < 0xe000) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); i++; } }
    if (c < 0x80) b.push(c); else if (c < 0x800) b.push(0xc0 | c >> 6, 0x80 | c & 63); else if (c < 0x10000) b.push(0xe0 | c >> 12, 0x80 | c >> 6 & 63, 0x80 | c & 63); else b.push(0xf0 | c >> 18, 0x80 | c >> 12 & 63, 0x80 | c >> 6 & 63, 0x80 | c & 63); } return b; }
function unutf8(b: number[]): string { var s = "", i = 0; while (i < b.length) { var c = b[i++]!; if (c >= 0xf0) { c = (c & 7) << 18 | (b[i++]! & 63) << 12 | (b[i++]! & 63) << 6 | b[i++]! & 63; c -= 0x10000; s += String.fromCharCode(0xd800 + (c >> 10), 0xdc00 + (c & 1023)); continue; }
    if (c >= 0xe0) c = (c & 15) << 12 | (b[i++]! & 63) << 6 | b[i++]! & 63; else if (c >= 0xc0) c = (c & 31) << 6 | b[i++]! & 63; s += String.fromCharCode(c); } return s; }
function enc(b: number[]): string { var s = ""; for (var i = 0; i < b.length; i += 3) { var n = b[i]! << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0); s += B64[n >> 18 & 63]! + B64[n >> 12 & 63] + (i + 1 < b.length ? B64[n >> 6 & 63] : "") + (i + 2 < b.length ? B64[n & 63] : ""); } return s; }
function dec(s: string): number[] | null { var b: number[] = [], n = 0, k = 0; for (var i = 0; i < s.length; i++) { var v = B64.indexOf(s.charAt(i)); if (v < 0) return null; n = n << 6 | v; k += 6; if (k >= 8) { k -= 8; b.push(n >> k & 255); } } return b; }
// any value written for an address and read back (null: it cannot be); whoever reads it cleans it by its own rule
export function pack(v: unknown): string { return enc(utf8(JSON.stringify(v))); }
export function unpack(s: unknown): any { var b = dec(String(s)); if (!b) return null; try { return JSON.parse(unutf8(b)); } catch (e) { return null; } }
export function code(spec: unknown): string { var c = clean(spec); return c ? pack(c) : ""; }
export function read(s: unknown): Tile | null {
  if (typeof s !== "string" || !s || s.length > MAXK * 2) return null;
  return clean(unpack(s));
}
// the code in an address's query, or ""
export function here(search: unknown): string { var m = /[?&]tile=([A-Za-z0-9_-]+)/.exec(String(search || "")); return m ? m[1]! : ""; }
export function address(base: unknown, spec: unknown): string { var c = code(spec); return c ? String(base || "").replace(/[?#].*$/, "") + "?tile=" + c : ""; }
function esc(s: unknown): string { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
// the code to paste in a web page: a frame with its title, width and height, the words escaped
export function snippet(base: unknown, spec: unknown, size?: unknown): string {
  var a = address(base, spec), z = SIZES.filter(function (x) { return x[0] === size; })[0] || SIZES[1]!, c = clean(spec); if (!a) return "";
  return '<iframe src="' + esc(a) + '" title="' + esc((c && c.name) || "A live chart") + '" width="' + z[2] + '" height="' + z[3] + '" style="border:0;max-width:100%" loading="lazy"></iframe>';
}
// whether this is the app at its web address (not a file, not inside the Claude app): only there can another page show the tile
export function atWeb(o?: Place | null): boolean { o = o || {}; return o.protocol === "https:" && !o.file && !o.inClaude; }
// the address a tile's code is built on: the app's own web address set in the company's settings first (https, a host
// and a path, no question, no fragment), so it is offered wherever the app is opened; else the page's own at the web address; else none
export function baseOf(o?: Place | null): string {
  o = o || {}; var own = typeof o.own === "string" ? o.own.trim() : "";
  if (/^https:\/\/[A-Za-z0-9.-]+(?::\d+)?(\/[^\s#?<>"'`\\]*)?$/.test(own)) return own;
  return atWeb(o) && typeof o.origin === "string" ? o.origin + (o.path || "/") : "";
}
