// The page and the shared store's objects together (step SC-store with DM1): site/index.html opened in a browser at a stand-in https
// address whose /api/store is functions/api/store.js itself, on a stand-in of the host's per-object store run by objects/rules.js.
// It holds that the page carries the one browser's actions and own work into the objects once, that a return with nothing changed
// only reads, that a second device of the same person takes their work down, that a send carries only what changed, that another
// person shares the actions and never one's own work, and that with no object binding the page works on the one key as before.
// Needs Playwright (npm ci); tests/test_objects.py runs it where a browser is at hand. Build first: it reads site/.
import { onRequest } from "../functions/api/store.js";
import { run } from "../objects/rules.js";
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const SITE = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "site");
const kv = (() => { const m = new Map(); return { get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); }, delete: async (k) => { m.delete(k); }, m }; })();
const objectOf = () => { const m = new Map(), st = { get: async (k) => (m.has(k) ? JSON.parse(JSON.stringify(m.get(k))) : undefined), put: async (k, v) => { m.set(k, JSON.parse(JSON.stringify(v))); }, delete: async (k) => { m.delete(k); },
  list: async (o) => { let ks = [...m.keys()].filter((k) => k.indexOf(o.prefix || "") === 0).sort(); if (o.end) ks = ks.filter((k) => k < o.end); if (o.reverse) ks.reverse(); if (o.limit) ks = ks.slice(0, o.limit); return new Map(ks.map((k) => [k, m.get(k)])); } };
  let q = Promise.resolve(); return { m, st, fetch: (url, init) => { const op = new URL(url).pathname.slice(1), body = JSON.parse(init.body); const r = q.then(async () => new Response(JSON.stringify(await run(st, op, body)))); q = r.then(() => {}, () => {}); return r; } }; };
const objs = new Map(); const ns = { idFromName: (n) => n, get: (n) => { if (!objs.has(n)) objs.set(n, objectOf()); return objs.get(n); } };
const env = { DTC_STORE: kv, STORE_OBJECTS: ns };
const log = []; let bad = 0; const check = (c, w) => { console.log((c ? "  ok    " : "  FAIL  ") + w); if (!c) bad++; };
// the example beside the page is not this check's (step NV1): each device says it was given the version that stands there, as the app remembers it
// (observation 436; "1" is a given example only where no version stands beside the page), so it is never added nor the page opened again
const EX = JSON.stringify({ v: fs.readFileSync(path.join(SITE, "example", "brenvo.v"), "utf8").trim() }), asked = [];
const browser = await chromium.launch();
async function device(email, seed) {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  await ctx.addInitScript((v) => { try { localStorage.setItem("portal.example", v); } catch (e) {} }, EX);
  await ctx.route("https://app.example/**", async (route) => {
    const req = route.request(), u = new URL(req.url());
    if (u.pathname === "/cdn-cgi/access/get-identity") return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ email }) });
    if (u.pathname === "/api/store") {
      const h = Object.assign({}, req.headers(), { "cf-access-authenticated-user-email": email }); const body = req.postData();
      log.push({ email, method: req.method(), q: u.search, body: body ? JSON.parse(body) : null });
      const r = await onRequest({ request: new Request(u.href, { method: req.method(), headers: h, body: req.method() === "POST" ? body : undefined }), env });
      return route.fulfill({ status: r.status, headers: { "content-type": r.headers.get("content-type") || "application/json" }, body: Buffer.from(await r.arrayBuffer()) });
    }
    asked.push(u.pathname); let p = path.join(SITE, u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname));
    if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ status: 200, body: fs.readFileSync(p), contentType: p.endsWith(".js") ? "text/javascript" : p.endsWith(".html") ? "text/html" : undefined });
  });
  if (seed) await ctx.addInitScript((s) => { if (!localStorage.getItem("seeded")) { Object.keys(s).forEach((k) => localStorage.setItem(k, s[k])); localStorage.setItem("seeded", "1"); } }, seed);
  const page = await ctx.newPage(); page.on("pageerror", (e) => console.log("pageerror", email, e.message));
  await page.goto("https://app.example/index.html#home"); return page;
}
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const A = await device("a@example.com", { "portal.boards": JSON.stringify({ "pg|c1": { p: { x: "Keep" }, at: "2026-01-01" } }), "portal.plans": JSON.stringify({ "pg|c1": { p: { x: 1 }, at: "2026-01-01" } }), "portal.actions": JSON.stringify([{ id: "act00001", kind: "action", text: "Seeded in A", ch: "2026-01-01T00:00:00.000Z" }]) });
await wait(6000);
const co = objs.get("company"), pa = [...objs.keys()].find((k) => k.startsWith("p-"));
check(co && [...co.m.keys()].includes("a:act00001"), "A's actions carried into the company's object");
const boards = pa ? await run(objs.get(pa).st, "person.get", { kind: "boards" }) : null, plans = pa ? await run(objs.get(pa).st, "person.get", { kind: "plans" }) : null;
check(boards && boards.v && boards.v["pg|c1"] && plans.v && plans.v["pg|c1"], "A's boards and plans carried into a's own object");
// nothing changed: a return is a read
const n0 = log.length; await A.evaluate(() => { window.dispatchEvent(new Event("focus")); }); await wait(4500);
const after = log.slice(n0);
check(after.length > 0 && after.every((l) => l.method === "GET") && after.some((l) => /since=/.test(l.q)), "a return with nothing changed only reads (" + after.map((l) => l.method + l.q.slice(0, 12)).join(", ") + ")");
// a second device of the same person takes the work down
const B = await device("a@example.com"); await wait(6000);
const bBoards = await B.evaluate(() => localStorage.getItem("portal.boards")), bActs = await B.evaluate(() => localStorage.getItem("portal.actions"));
check(/pg\|c1/.test(bBoards || "") && /Seeded in A/.test(bActs || ""), "a second device takes down the person's boards and the shared actions");
// B adds an action through the window; the send holds only it; A takes it on its next look
const n1 = log.length;
await B.click("#portal-actions").catch(() => {}); await B.fill("#ac-text", "Made on B"); await B.click("#ac-add"); await wait(2000);
const posts = log.slice(n1).filter((l) => l.method === "POST" && l.q === "");
check(posts.length >= 1 && posts.every((l) => (l.body.actions || []).length <= 1) && posts.some((l) => (l.body.actions || []).some((a) => a.text === "Made on B")) && posts.every((l) => l.body.since), "the send carries only the action changed, with its stamp");
await A.evaluate(() => { window.dispatchEvent(new Event("focus")); }); await wait(2500);
check(/Made on B/.test(await A.evaluate(() => localStorage.getItem("portal.actions")) || "") && /Seeded in A/.test(await A.evaluate(() => localStorage.getItem("portal.actions")) || ""), "A takes what changed since and keeps its own");
// another person sees the shared actions but none of a's own work
const C = await device("c@example.com"); await wait(5000);
check(/Made on B/.test(await C.evaluate(() => localStorage.getItem("portal.actions")) || "") && !(await C.evaluate(() => localStorage.getItem("portal.boards"))), "another person shares the actions, never a's own work");
// the older actions asked by the page itself (step FX16): 640 of the very same millisecond in the company's object, a new device pages back to the last
{ const ch = "2026-01-02T03:04:05.678Z", st = objs.get("company").st; for (let i = 0; i < 640; i++) { const id = "eq" + String(i).padStart(5, "0"); await st.put("a:" + id, { id, kind: "action", text: "Same time", who: "", due: "", done: false, page: "", at: "", ch, by: "a@example.com" }); await st.put("i:" + ch + "|" + id, id); }
  const D = await device("d@example.com"); await D.waitForFunction(() => PORTAL.shell.shared().at && PORTAL.shell.shared().more, null, { timeout: 20000 });
  const got = await D.evaluate(async () => { let n = 0; while (PORTAL.shell.shared().more && n < 9) { n++; await PORTAL.shell.shared().older(); } return [n, PORTAL.shell.actions.list().filter((x) => /^eq/.test(x.id)).length]; });
  check(got[0] === 2 && got[1] === 640, "the page pages back through 640 actions of the very same millisecond, none skipped (" + got.join(" asks, ") + ")"); }
// with no object binding: the one key, as before
{ const kvK = (() => { const m = new Map(); return { get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); }, delete: async (k) => { m.delete(k); }, m }; })();
  const keep = env.STORE_OBJECTS; delete env.STORE_OBJECTS; const keepKV = env.DTC_STORE; env.DTC_STORE = kvK; const n2 = log.length;
  const K = await device("k@example.com", { "portal.actions": JSON.stringify([{ id: "keyact01", kind: "action", text: "In the key", ch: "2026-01-01T00:00:00.000Z" }]) }); await wait(5000);
  const kept = JSON.parse(kvK.m.get("shared-v1") || "{}"), sh = await K.evaluate(() => PORTAL.shell.shared()), mine = log.slice(n2);
  check((kept.actions || []).some((a) => a.text === "In the key") && sh.on && !sh.objects && !mine.some((l) => /mine/.test(l.q)) && mine.filter((l) => l.method === "POST").every((l) => Array.isArray(l.body.actions) && !l.body.since), "with no object binding the page shares on the one key, sending everything, as before");
  env.STORE_OBJECTS = keep; env.DTC_STORE = keepKV; }
check(asked.filter((a) => a === "/example/brenvo.v").length === 5 && !asked.some((a) => a.startsWith("/example/brenvo.json")), "each of the five devices asks which version of the example stands beside the page, finds it given and neither adds it nor opens the page again");
await browser.close(); console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
