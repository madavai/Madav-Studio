// Two builds behind one address, the app in a frame of a page at a listed origin. node, playwright
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); export const { chromium } = require('playwright');
export const ROOT = { old: process.env.OLD, now: process.env.NOW };
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
export const served = { old: 0, now: 0 };
// what a page shows of a value that came: its names in their order, and of what no JSON holds the kind
export const SHOW = `function show(v, d) { d = d || 0; if (d > 60) return "..."; var t = typeof v; if (t === "string") return v.length > 400 ? "text of " + v.length + ":" + v.slice(0, 40) : JSON.stringify(v); if (t === "bigint") return v + "n"; if (v === null || t !== "object") return String(v);
  if (Array.isArray(v)) { var l = v.map(function (x) { return show(x, d + 1); }).join(","); return "[" + (l.length > 6000 ? "list of " + v.length + ", " + l.length + " " + hash(l) : l) + "]"; }
  var tag = Object.prototype.toString.call(v).slice(8, -1); return (tag === "Object" ? "" : tag) + "{" + Object.keys(v).map(function (k) { return k + ":" + show(v[k], d + 1); }).join(",") + "}"; }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }`;
export const HOST = (o = {}) => `<!doctype html><html><body style="margin:0">${o.noframe ? '' : `<iframe id="f" name="app" src="${o.app || 'https://portal.test/index.html#home'}" style="width:1400px;height:880px;border:0"></iframe>`}<script>${SHOW}
  window.got = []; window.app = function () { var f = document.getElementById("f"); return window.target || (f && f.contentWindow); };
  addEventListener("message", function (e) { got.push((e.source === app() ? "app " : "other ") + e.origin + " " + show(e.data)); if (window.hear) window.hear(e); });
  window.say = function (o) { app().postMessage(Object.assign({ type: "portal.assist" }, o), "*"); }; window.raw = function (v, t) { app().postMessage(v, "*", t || []); };</script></body></html>`;
// the page of a build, its list of hosts given; `turn` may change the text once more
export function appPage(which, hosts, turn) {
  const t = fs.readFileSync(path.join(ROOT[which], 'site/index.html'), 'utf8').replace(/(<script type="application\/json" id="as-data">)([\s\S]*?)(<\/script>)/, (m, a, j, z) => { const d = JSON.parse(j); if (hosts !== undefined) d.hosts = hosts; return a + JSON.stringify(d).replace(/</g, '\\u003c') + z; });
  return turn ? turn(t) : t;
}
export async function open(browser, which, o = {}) {
  const hosts = 'hosts' in o ? o.hosts : ['https://host.test'], page0 = o.body || appPage(which, hosts, o.turn), ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block', reducedMotion: 'reduce', acceptDownloads: true });
  await ctx.addInitScript(() => { let s = 7; Math.random = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; });
  const errors = [], words = [];
  ctx.on('weberror', (e) => errors.push(String(e.error().message))); ctx.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/404|Failed to load/.test(m.text())) words.push(m.type() + ': ' + m.text().slice(0, 300)); });
  await ctx.route('**/*', async (r) => {
    const u = new URL(r.request().url());
    if (u.hostname !== 'portal.test') return /^(data|blob):/.test(u.protocol) ? r.continue() : r.fulfill({ contentType: 'text/html; charset=utf-8', body: HOST({ ...o.host, noframe: u.pathname === '/bare' || (o.host && o.host.noframe) }) });
    let p = decodeURIComponent(u.pathname); if (p === '/' || p === '/index.html') { served[which]++; return r.fulfill({ contentType: TYPE['.html'], body: page0 }); }
    if (o.hold && o.hold.on && o.hold.file.test(p)) await o.hold.held;
    const f = path.join(ROOT[which], 'site', p); return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ contentType: TYPE[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' });
  });
  const page = await ctx.newPage(); if (o.clock) await page.clock.install({ time: new Date('2027-01-02T09:00:00Z') }); else await page.clock.setFixedTime(new Date('2027-01-02T09:00:00Z'));
  if (o.goto !== null) await page.goto(o.goto || 'https://host.test/');
  const frame = () => page.frames().find((f) => /portal\.test/.test(f.url()));
  const ready = async (f) => { for (let i = 0; i < 300; i++) { const a = f || frame(); if (a && await a.evaluate(() => { try { return !!(window.PORTAL && PORTAL.assist && PORTAL.shell && PORTAL.assist.can() && document.getElementById('assist') && PORTAL.shell.decks); } catch (e) { return false; } }).catch(() => false)) return; await page.waitForTimeout(100); } throw new Error('the app did not come'); };
  return { ctx, page, frame, ready, errors, words, close: () => ctx.close() };
}
// waits until the host page has heard nothing new for a while
export async function quiet(page, ms = 250, most = 15000) { let n = -1, since = Date.now(); const t0 = Date.now(); for (;;) { const k = await page.evaluate(() => (window.got || []).length); if (k !== n) { n = k; since = Date.now(); } if (Date.now() - since >= ms || Date.now() - t0 > most) return; await new Promise((r) => setTimeout(r, 40)); } }
export const look = () => { const a = document.getElementById('assist'), P = window.PORTAL, A = P && P.assist; return JSON.stringify({ open: !!A && A.isOpen(), who: A && A.who(), none: !!a && a.hasAttribute('data-none'), pane: a ? a.innerText.replace(/\s+/g, ' ').slice(0, 3000) : '', cards: a ? a.querySelectorAll('.as-card').length : 0, decks: P && P.shell && P.shell.decks ? P.shell.decks.list().map((d) => d.title) : [], talk: (() => { try { return localStorage.getItem('portal.assist'); } catch (e) { return 'refused'; } })(), hash: location.hash }); };
