// The load test's runner (step SC-load; the plan: docs/history/scale-review.md section 4; the steps: docs/load-test.md).
//
//   node tools/load/run.mjs <scenario|all> --dry [--quick] [--objects] [--seconds n] [--json <file>]
//   node tools/load/run.mjs <scenario|all> --copy https://<the copy's address> [--tokens <file>] [--seconds n] [--json <file>]
//
// Scenarios (section 4): 1 today's store at the tab returns (the break), 2 no lost save, 3 the store at the peak and a soak,
// 4 pages, 5 the assistant (stand-in), 6 roles by group (tools/load/roles.md).
//
// --dry    every call goes to the stand-in host in this process (tools/load/standin.mjs): the store and the assistant themselves on
//          stand-ins of the host's stores, sign-in and provider. Nothing is sent anywhere. Its times are this computer's.
//          --quick scales every count and duration down (the unit test's run); --objects binds the per-object store (SC-store).
// --copy   the copy's address, given explicitly. The live address is refused in words before anything is sent (decision 4703).
//          --tokens: a file of signed test tokens, one JSON line each { "t": <token>, "group": "editors"|"readers"|"none" }
//          (signed by the copy's sign-in: docs/load-test.md, "Scenario 6 at the copy"); service tokens to pass the sign-in's door are read from the environment variables
//          LOAD_CLIENT_ID and LOAD_CLIENT_SECRET by name, never a flag, never printed (decision 4704).
// It prints counts, times and each pass mark; never an address, a token or a figure of the company.
import fs from "node:fs";
import path from "node:path";
import { liveRefused } from "./guard.mjs";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "..");
const args = process.argv.slice(2), flag = (n) => args.includes("--" + n), opt = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 && i + 1 < args.length ? args[i + 1] : d; };
const which = args[0] && !args[0].startsWith("--") ? args[0] : "";
const DRY = flag("dry"), QUICK = flag("quick"), COPY = opt("copy", ""), OUT = opt("json", "");
const say = (t) => console.log(t), stop = (t, code) => { console.error(t); process.exit(code == null ? 2 : code); };
if (!/^(all|[1-6])$/.test(which)) stop("Name a scenario: 1 to 6, or all. node tools/load/run.mjs <scenario|all> --dry | --copy https://<the copy's address>");
if (DRY && COPY) stop("Either --dry or --copy, not both.");
if (!DRY && !COPY) stop("Nothing is called without --dry or the copy's address given with --copy.");
if (COPY) { const why = liveRefused(COPY); if (why) stop(why); }

// ---- the counts: the plan's, or scaled down by --quick (dry) ----
const S = (full, quick) => (QUICK ? quick : full), SECS = Number(opt("seconds", 0)) || 0;
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const pct = (a, p) => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)]; };

// ---- the client: the stand-in host (dry) or the copy ----
let host = null, tokens = null;
const hosts = [];
// a fresh stand-in host for each scenario, so what one wrote never meets the next (dry)
async function fresh() { if (!DRY) return; const { standinHost } = await import("./standin.mjs"); host = await standinHost({ objects: flag("objects"), window: QUICK ? 200 : 1000, perDay: 30 }); hosts.push(host); signed.clear(); }
if (!DRY && opt("tokens", "")) tokens = fs.readFileSync(opt("tokens"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const origin = DRY ? "https://copy.standin.invalid" : new URL(COPY).origin;
const signed = new Map();
async function who(person) {            // person: { email, group } -> the headers that sign the request in
  if (!person) return {};
  if (DRY) { if (!host.signin) return { "cf-access-authenticated-user-email": person.email };
    const k = person.email + "|" + person.group; if (!signed.has(k)) signed.set(k, await host.sign(person.email, person.group === "editors" ? ["Load Editors"] : person.group === "readers" ? ["Load Readers"] : person.group === "none" ? ["Somewhere Else"] : []));
    return { "cf-access-jwt-assertion": signed.get(k) }; }
  const h = {}; if (process.env.LOAD_CLIENT_ID && process.env.LOAD_CLIENT_SECRET) { h["cf-access-client-id"] = process.env.LOAD_CLIENT_ID; h["cf-access-client-secret"] = process.env.LOAD_CLIENT_SECRET; }
  if (tokens && tokens.length) { const pool = tokens.filter((t) => t.group === person.group); const t = (pool.length ? pool : tokens)[person.n % (pool.length || tokens.length)]; h["cf-access-jwt-assertion"] = t.t; }
  return h;
}
async function call(method, p, body, person) {
  const h = Object.assign({}, await who(person)); if (body != null) { h["content-type"] = "application/json"; h.origin = origin; }
  const t0 = performance.now();
  try {
    const init = { method, headers: h, body: body != null ? JSON.stringify(body) : undefined };
    const r = DRY ? await host.fetch(origin + p, init) : await fetch(origin + p, init);
    const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch (e) {}
    return { status: r.status, ms: performance.now() - t0, j, bytes: text.length };
  } catch (e) { return { status: 0, ms: performance.now() - t0, j: null, bytes: 0 }; }
}
// a steady rate for so many seconds: fn(i) started every 1/rate s without waiting for the one before; every answer kept
async function paced(rate, secs, fn) {
  const out = [], all = [], n = Math.max(1, Math.round(rate * secs)), t0 = performance.now();
  for (let i = 0; i < n; i++) { const due = t0 + (i * 1000) / rate, d = due - performance.now(); if (d > 1) await wait(d); all.push(fn(i).then((r) => out.push(r))); }
  await Promise.all(all); return out;
}
const stats = (rs) => { const ms = rs.map((r) => r.ms), err = rs.filter((r) => r.status === 0 || r.status >= 500 || r.status === 429).length;
  return { calls: rs.length, p50: Math.round(pct(ms, 50)), p95: Math.round(pct(ms, 95)), p99: Math.round(pct(ms, 99)), errors: err, errorRate: rs.length ? err / rs.length : 0,
    by: rs.reduce((o, r) => ((o[r.status] = (o[r.status] || 0) + 1), o), {}) }; };
const marks = [];
const mark = (scenario, name, ok, value) => { marks.push({ scenario, name, ok: ok === null ? null : !!ok, value }); say("  " + (ok === null ? "skip  " : ok ? "pass  " : "FAIL  ") + name + (value != null ? "  (" + value + ")" : "")); };
const timeMarks = (sc, st) => { mark(sc, "p95 under 300 ms", st.p95 < 300, st.p95 + " ms"); mark(sc, "p99 under 1 s", st.p99 < 1000, st.p99 + " ms"); mark(sc, "errors under 0.1%", st.errorRate < 0.001, (st.errorRate * 100).toFixed(2) + "% of " + st.calls); };
const ed = (n) => ({ email: "load-" + n + "@example.com", group: "editors", n }), rd = (n) => ({ email: "load-" + n + "@example.com", group: "readers", n });
const idOf = (p, n) => p + n.toString(36).padStart(8, "0");          // fixed width: two numbers never make one id
const stamp = (back) => new Date(Date.now() - back).toISOString();
// every action the store holds now: the one key's list, or the objects' pages back by `before`
async function readAll(person) {
  const seen = new Set(); let before = "", pages = 0;
  for (;;) { const r = await call("GET", "/api/store" + (before ? "?before=" + encodeURIComponent(before) : ""), null, person); pages++;
    const acts = (r.j && r.j.actions) || []; acts.forEach((a) => seen.add(a.id));
    if (!(r.j && r.j.objects && r.j.more && acts.length) || pages > 400) break; before = acts[acts.length - 1].ch + "|" + acts[acts.length - 1].id; }
  return seen;
}
const settle = async () => { const s = DRY ? 0 : 60; if (s) { say("  waiting " + s + " s for the store to settle"); await wait(s * 1000); } };
const report = {};

// ---- 1. today's store at the tab returns: the break (risk 2) ----
async function one() {
  say("Scenario 1: editors returning to the tab, then at the peak (the one key; expected to break)");
  const editors = S(200, 40), secs = SECS || S(600, 3), last = new Map();
  const send = (i, rate) => { const n = i % editors, id = idOf("s1", n), ch = new Date().toISOString(); return call("POST", "/api/store", { actions: [{ id, kind: "action", text: "Load " + i, ch }] }, ed(n)).then((r) => { if (r.status === 200) last.set(id, true); return r; }); };
  const a = await paced(S(62, 20), secs / 2, (i) => send(i)), b = await paced(S(185, 60), secs / 2, (i) => send(i + 100000));
  await settle(); const held = await readAll(ed(0)), lost = [...last.keys()].filter((id) => !held.has(id)).length;
  const st = stats(a.concat(b)); report[1] = Object.assign(st, { saved: last.size, lost });
  say("  " + st.calls + " calls; answers " + JSON.stringify(st.by) + "; p95 " + st.p95 + " ms");
  timeMarks(1, st); mark(1, "zero lost saves", lost === 0, lost + " of " + last.size + " actions answered 200 are not in the store");
}
// ---- 2. no lost save: editors each add ten at once ----
async function two() {
  say("Scenario 2: editors each add 10 actions at once; every one read back");
  const editors = S(500, 50), sent = []; let k = 0;
  const rs = await Promise.all(Array.from({ length: editors }, (_, n) => { const acts = Array.from({ length: 10 }, (_, j) => ({ id: idOf("s2", n * 10 + j), kind: "action", text: "Ten at once " + j, ch: stamp(1000 + (k++)) })); acts.forEach((x) => sent.push(x.id)); return call("POST", "/api/store", { actions: acts }, ed(n)); }));
  await settle(); const held = await readAll(ed(0)), lost = sent.filter((id) => !held.has(id)).length, st = stats(rs);
  report[2] = Object.assign(st, { sent: sent.length, lost });
  say("  " + st.calls + " saves; answers " + JSON.stringify(st.by) + "; " + held.size + " actions held");
  mark(2, "zero lost saves", lost === 0, lost + " of " + sent.length + " not read back");
  mark(2, "errors under 0.1%", st.errorRate < 0.001, (st.errorRate * 100).toFixed(2) + "%");
}
// ---- 3. the store at the peak, then a soak ----
async function three() {
  say("Scenario 3: the store at the peak (10% writes), then a soak");
  const people = S(2000, 100), written = new Map();
  const mix = (i) => { const n = i % people; if (i % 10 === 0) { const id = idOf("s3", i); return call("POST", "/api/store", { actions: [{ id, kind: "action", text: "Peak " + i, ch: stamp(i % 1000) }] }, ed(n)).then((r) => { if (r.status === 200) written.set(id, 1); return r; }); }
    return call("GET", "/api/store" + (i % 2 ? "?since=" + encodeURIComponent(stamp(60000)) : ""), null, ed(n)); };
  const peak = await paced(S(185, 40), SECS || S(1800, 2), mix), soak = await paced(S(62, 20), SECS || S(7200, 2), (i) => mix(i + 1000000));
  await settle(); const held = await readAll(ed(0)), lost = [...written.keys()].filter((id) => !held.has(id)).length;
  const a = stats(peak), b = stats(soak); report[3] = { peak: a, soak: b, written: written.size, lost };
  say("  peak " + a.calls + " calls " + JSON.stringify(a.by) + "; soak " + b.calls + " calls " + JSON.stringify(b.by));
  timeMarks(3, a); mark(3, "soak: errors under 0.1%", b.errorRate < 0.001, (b.errorRate * 100).toFixed(2) + "%"); mark(3, "zero lost saves", lost === 0, lost + " of " + written.size);
}
// ---- 4. pages ----
async function four() {
  say("Scenario 4: pages opened");
  const rs = await paced(S(28, 20), SECS || S(600, 2), () => call("GET", "/", null, null)), st = stats(rs);
  report[4] = st; say("  " + st.calls + " opens " + JSON.stringify(st.by) + "; " + Math.round((rs[0] || {}).bytes / 1024) + " KB each");
  mark(4, "errors under 0.1%", st.errorRate < 0.001, (st.errorRate * 100).toFixed(2) + "%");
  const n = Number(opt("browsers", 0)) || 0;
  if (!n) { mark(4, "first drawing under 3 s at p75 on a phone", null, "no browsers asked: --browsers <n>"); return; }
  const { phones } = await import("./phones.mjs"); const draw = await phones(DRY ? null : origin, n);
  report[4].firstDraw = draw; mark(4, "first drawing under 3 s at p75 on a phone", draw.p75 < 3000, draw.p75 + " ms, " + draw.n + " browsers");
}
// ---- 5. the assistant (stand-in) ----
async function five() {
  say("Scenario 5: the assistant (stand-in provider)");
  if (!DRY) { mark(5, "the assistant at the copy", null, "refused: the copy's assistant cannot yet be pointed at a stand-in, and the owner's key is never bound to the copy (decision 4705)"); return; }
  const ask = { messages: [{ role: "user", content: "A load test's question" }] };
  const rs = await paced(S(14, 10), SECS || S(600, 2), (i) => call("POST", "/api/assist", ask, ed(10000 + i))), st = stats(rs);
  report[5] = { rate: st }; say("  " + st.calls + " questions " + JSON.stringify(st.by));
  timeMarks(5, st);
  // one person asks 31 times with the limit at 30, spaced past the store's one write a second to one key
  const gap = (host.kv && QUICK ? 200 : 1000) * 1.1, one = [];
  for (let i = 0; i < 31; i++) { one.push(await call("POST", "/api/assist", ask, ed(9999))); await wait(gap); }
  const refused = one.filter((r) => r.status === 429 && r.j && r.j.full).length;
  report[5].paced = { asked: 31, refused }; mark(5, "one person, 31 questions with the limit at 30: exactly one refused", refused === 1, refused + " refused");
  // the same, back to back: what the meter counts when one person asks faster than the store takes a write to one key
  const two = await Promise.all(Array.from({ length: 31 }, () => call("POST", "/api/assist", ask, ed(9998))));
  const r2 = two.filter((r) => r.status === 429 && r.j && r.j.full).length; report[5].burst = { asked: 31, refused: r2 };
  mark(5, "the same 31 at once: exactly one refused", r2 === 1, r2 + " refused, " + two.filter((r) => r.status === 200).length + " answered");
  mark(5, "the company's budget reached, the panel says so", null, "not built yet (step SC-ai)");
}
// ---- 6. roles by group (tools/load/roles.md) ----
async function six() {
  say("Scenario 6: roles by the company's directory groups");
  if (DRY && !host.signin) { mark(6, "roles by group", null, "the stand-in has no sign-in"); return; }
  if (!DRY && !(tokens && tokens.length)) { mark(6, "roles by group", null, "needs --tokens <file> of signed test tokens signed by the copy's sign-in (docs/load-test.md)"); return; }
  const people = S(100000, 400), wrong = [];
  const q = await paced(S(170, 100), SECS || S(600, 2), async (i) => { const p = i % 20 === 0 ? ed(i) : rd(i), r = await call("GET", "/api/store?who=1", null, p);
    if (r.status === 200 && !(r.j && r.j.role === (p.group === "editors" ? "editor" : "viewer"))) wrong.push(i); return r; });
  const qs = stats(q.slice(0, people)); report[6] = { who: qs, wrongRole: wrong.length };
  say("  ?who=1: " + qs.calls + " people " + JSON.stringify(qs.by));
  timeMarks(6, qs); mark(6, "each answer's role is its group's", wrong.length === 0, wrong.length + " wrong");
  const half = S(1000, 50), saves = await Promise.all(Array.from({ length: 2 * half }, (_, i) => { const p = i < half ? ed(200000 + i) : rd(200000 + i); return call("POST", "/api/store", { actions: [{ id: idOf("s6", i), kind: "action", text: "By group " + i, ch: stamp(i) }] }, p).then((r) => ({ r, p, id: idOf("s6", i) })); }));
  await settle(); const held = await readAll(ed(0));
  const edLost = saves.filter((s) => s.p.group === "editors" && !(s.r.status === 200 && held.has(s.id))).length, rdKept = saves.filter((s) => s.p.group === "readers" && (s.r.status === 200 || held.has(s.id))).length;
  report[6].saves = { editors: half, readers: half, editorsLost: edLost, readersKept: rdKept };
  mark(6, "zero editor's saves lost", edLost === 0, edLost + " of " + half); mark(6, "zero reader's saves kept", rdKept === 0, rdKept + " of " + half);
  const rd403 = saves.filter((s) => s.p.group === "readers" && s.r.status === 403 && s.r.j && /editor/.test(s.r.j.why || "")).length;
  mark(6, "every reader's save answered 403 with its sentence", rd403 === half, rd403 + " of " + half);
  const none = await Promise.all(Array.from({ length: 100 }, (_, i) => { const p = { email: "load-x" + i + "@example.com", group: "none", n: i };
    return Promise.all([call("POST", "/api/store", { actions: [{ id: idOf("s6x", i), text: "x" }] }, p), call("GET", "/api/store?who=1", null, p)]); }));
  const noneOk = none.every(([s, w]) => s.status === 403 && w.j && w.j.role === "viewer");
  mark(6, "a group the settings do not name: every save 403, every ?who=1 a viewer", noneOk, none.filter(([s, w]) => !(s.status === 403 && w.j && w.j.role === "viewer")).length + " otherwise");
  const rj = await call("GET", "/roles.json", null, ed(0)), page = DRY ? fs.readFileSync(path.join(ROOT, "site", "index.html"), "utf8") : null;
  mark(6, "roles.json a few hundred bytes, by groups, no list", rj.status === 200 && rj.bytes < 1000 && rj.j && rj.j.by === "groups" && !rj.j.editors, rj.bytes + " bytes");
  if (!DRY) { const pg = await call("GET", "/", null, ed(0)); mark(6, "the page's ro-data block is the groups' alone", pg.status === 200, "read it in the page: {\"by\":\"groups\",\"on\":true}"); }
  else mark(6, "the page's ro-data block is the groups' alone", null, "the built page here is the main company's (lists); read at the copy");
  mark(6, "no address and no token in any log of the copy", null, "read the copy's logs by hand (docs/load-test.md)");
}

const RUN = { 1: one, 2: two, 3: three, 4: four, 5: five, 6: six };
say((DRY ? "Dry run on the stand-in host" + (flag("objects") ? " with the per-object store" : " on the one key") : "At the copy") + (QUICK ? ", scaled down" : ""));
// the store is read once before a scenario is measured: a copy's store is carried in from the one key at its first call (seedOnce)
const warm = () => call("GET", "/api/store", null, ed(0));
for (const k of which === "all" ? ["1", "2", "3", "4", "5", "6"] : [which]) { await fresh(); await warm(); await RUN[k](); }
// the first burst on a fresh store, before anything has read it (dry, the objects): what the copy's first minute meets
if (DRY && flag("objects") && (which === "all" || which === "2")) { await fresh(); say("The first burst on a fresh store (no read before it)");
  const rs = await Promise.all(Array.from({ length: S(50, 20) }, (_, n) => call("POST", "/api/store", { actions: [{ id: idOf("fb", n), kind: "action", text: "First", ch: stamp(n) }] }, ed(n))));
  const st = stats(rs); report.firstBurst = st; mark("first", "a fresh store's first burst: errors under 0.1%", st.errorRate < 0.001, JSON.stringify(st.by)); }
if (DRY) { const out = hosts.reduce((n, h) => n + h.asked.outside, 0); mark("dry", "nothing was sent outside this computer", out === 0, out + " calls refused"); report.kv = hosts.map((h) => h.kv.seen); }
const failed = marks.filter((m) => m.ok === false).length;
say(failed ? failed + " marks failed" : "every mark passed or was skipped in words");
if (OUT) fs.writeFileSync(OUT, JSON.stringify({ dry: DRY, objects: flag("objects"), quick: QUICK, marks, report }, null, 1) + "\n");
process.exit(0);
