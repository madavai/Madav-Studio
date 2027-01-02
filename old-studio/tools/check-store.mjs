// The shared store against a stand-in for Cloudflare's KV: node tools/check-store.mjs
import { onRequest, merge, company, basics, dash, data, file, sects, editor, templates, canvas, emblem, logo, who, roleOf, foreign } from "../functions/api/store.js";
import vm from "node:vm";
import { webcrypto } from "node:crypto";
import { corpus, load as canvasJs } from "./check-canvas.mjs";
import fs from "fs";
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const kvOf = () => { const m = new Map(); return { get: async (k) => (m.has(k) ? m.get(k) : null), put: async (k, v) => { m.set(k, v); }, delete: async (k) => { m.delete(k); }, m }; };
const ask = async (env, method, body, email, origin) => { const h = { "content-type": "application/json" }; if (email) h["cf-access-authenticated-user-email"] = email; if (origin) h.origin = origin;
  const r = await onRequest({ request: new Request("https://app.example/api/store", { method, headers: h, body: body ? JSON.stringify(body) : undefined }), env }); return { status: r.status, j: await r.json() }; };

let a = await ask({}, "GET");
check(a.j.ok && a.j.store === false, "without a store bound it says so and keeps nothing");
const env = { DTC_STORE: kvOf() };
a = await ask(env, "GET", null, "one@example.com");
check(a.j.store === true && a.j.actions.length === 0 && a.j.you === "one@example.com", "an empty store answers with nothing and with who is signed in");
a = await ask(env, "POST", { actions: [{ id: "aaaa1111", kind: "action", text: "Check the March figures", who: "Ana", ch: "2026-01-01T10:00:00.000Z" }], trail: [{ at: "2026-01-01T10:00:00.000Z", what: "Actions and decisions changed", page: "chargeback", who: "someone else" }] }, "one@example.com");
check(a.j.actions.length === 1 && a.j.actions[0].by === "one@example.com" && a.j.trail[0].who === "one@example.com", "what is sent is kept under the address that signed in, not the one the browser says");
a = await ask(env, "POST", { actions: [{ id: "bbbb2222", kind: "decision", text: "Keep the vendor", ch: "2026-01-02T10:00:00.000Z" }, { id: "aaaa1111", kind: "action", text: "An older form", ch: "2025-12-01T10:00:00.000Z" }] }, "two@example.com");
check(a.j.actions.length === 2 && a.j.actions.find((x) => x.id === "aaaa1111").text === "Check the March figures", "a second browser adds its own; of two forms of one action the later stays");
a = await ask(env, "POST", { actions: [{ id: "aaaa1111", kind: "action", text: "Check the March figures", done: true, ch: "2026-01-03T10:00:00.000Z" }] }, "two@example.com");
check(a.j.actions.find((x) => x.id === "aaaa1111").done === true && a.j.actions.find((x) => x.id === "aaaa1111").by === "two@example.com", "a later change takes its place and says who made it");
a = await ask(env, "POST", { gone: { bbbb2222: "2026-01-04T10:00:00.000Z" }, actions: [{ id: "bbbb2222", kind: "decision", text: "Keep the vendor", ch: "2026-01-02T10:00:00.000Z" }] }, "one@example.com");
check(a.j.actions.length === 1 && a.j.gone.bbbb2222, "what was removed stays removed, also when another browser still sends it");
a = await ask(env, "POST", { trail: [{ at: "2026-01-01T10:00:00.000Z", what: "Actions and decisions changed", page: "chargeback" }, { at: "2026-01-05T10:00:00.000Z", what: "Filters saved", page: "people" }] }, "two@example.com");
check(a.j.trail.length === 2 && a.j.trail[0].what === "Filters saved", "a line of the trail is kept once, the newest first");
a = await ask(env, "POST", { actions: [{ id: "cccc3333", text: "x" }] }, "x@example.com", "https://elsewhere.example");
check(a.status === 403, "another site cannot write");
const r = await onRequest({ request: new Request("https://app.example/api/store", { method: "POST", body: "not json" }), env });
check(r.status === 400, "what cannot be read is refused in words");
const m = merge({ actions: "nonsense", trail: [null, 3], gone: [] }, { actions: [{ id: "!!", text: "bad id" }, { id: "dddd4444", text: "  fine  " }] }, "", "2026-02-01T00:00:00.000Z");
check(m.actions.length === 1 && m.actions[0].text === "fine", "anything unreadable in what is kept or sent is dropped");

// ---- the company's settings: names, colours, a logo, an emblem, and a cover's and a closing slide's files in parts; never a figure
// (no slide template: plan step D2 deleted it)
const crypto2 = await import("node:crypto"), sha = (t) => crypto2.createHash("sha256").update(t).digest("hex");
const co = async (env, method, what, body, email, origin) => {
  const h = {}; if (email) h["cf-access-authenticated-user-email"] = email; if (origin) h.origin = origin;
  const bin = body instanceof Uint8Array; if (body && !bin) h["content-type"] = "application/json";
  const r = await onRequest({ request: new Request("https://app.example/api/store?company=" + what, { method, headers: h, body: body ? (bin ? body : JSON.stringify(body)) : undefined }), env });
  const t = r.headers.get("content-type") || ""; return { status: r.status, j: /json/.test(t) ? await r.json() : null, b: /octet/.test(t) ? new Uint8Array(await r.arrayBuffer()) : null };
};
const LOGO = "data:image/png;base64,iVBORw0KGgo=", env2 = { DTC_STORE: kvOf() };
a = await ask(env2, "GET", null, "one@example.com");
check(a.j.company === null, "with no settings saved the store says so");
let c = await co(env2, "POST", "settings", { names: { name: " Northwind  Traders ", product: "Hubs", total: 83200000 }, colours: { brand: "#c2410c", deep: "nonsense" }, logo: { name: "n.png", src: LOGO }, emblem: { name: "e.svg", svg: "<svg><script>alert(1)</script><circle r='2'/></svg>" }, rows: [[1, 2, 3]], chargeback: { total: 1 }, budget: 12 }, "ed@example.com");
check(c.status === 200 && c.j.company.at && c.j.company.by === "ed@example.com" && JSON.stringify(Object.keys(c.j.company).sort()) === '["at","by","cleared"]', "an editor's settings are kept under the address that signed in");
let g = await co(env2, "GET", "settings", null, "two@example.com");
check(JSON.stringify(Object.keys(g.j.company).sort()) === '["at","by","colours","emblem","logo","names"]' && g.j.company.names.name === "Northwind Traders" && !("total" in g.j.company.names) && JSON.stringify(g.j.company.colours) === '{"brand":"#C2410C"}' && !/script/.test(g.j.company.emblem.svg) && g.j.company.logo.src === LOGO,
  "only names, colours, a logo and an emblem are kept: a figure, a row or anything else that was sent has no place", JSON.stringify(g.j.company).slice(0, 300));
check(!/83200000|chargeback|budget|rows/.test([...env2.DTC_STORE.m.values()].map(String).join(" ")), "nothing of the rest is anywhere in the store");
a = await ask(env2, "GET", null, "two@example.com");
check(a.j.company && a.j.company.at === c.j.company.at && !("names" in a.j.company), "the store's usual answer carries the stamp alone, so a browser sees whether to ask");
// a file in parts (a cover's or a closing slide's): sent first, then named by the settings; read back byte for byte; the one before
// is removed. A slide template (`tpl`) sent by a page made before plan step D2 has no place: it is dropped
const big = new Uint8Array(3000); for (let i = 0; i < big.length; i++) big[i] = (i * 7) % 251;
let t = await co(env2, "POST", "template&at=abc123&part=0", big.slice(0, 2000), "ed@example.com"), t2 = await co(env2, "POST", "template&at=abc123&part=1", big.slice(2000), "ed@example.com");
c = await co(env2, "POST", "settings", { names: { name: "Northwind" }, cover: { at: "abc123", name: "Focus.pptx", parts: 2, size: 3000 }, tpl: { at: "abc123", name: "Focus.pptx", parts: 2, size: 3000 } }, "ed@example.com");
const p0 = await co(env2, "GET", "template&at=abc123&part=0"), p1 = await co(env2, "GET", "template&at=abc123&part=1"), joined = new Uint8Array([...p0.b, ...p1.b]);
g = await co(env2, "GET", "settings");
check(t.j.ok && t2.j.ok && c.j.company.at && g.j.company.cover.at === "abc123" && !("tpl" in g.j.company) && !("tpl" in c.j.company) && joined.length === 3000 && joined.every((v, i) => v === big[i]),
  "a cover slide's file is kept in parts and comes back byte for byte; a slide template sent by an older page is dropped", JSON.stringify(g.j.company).slice(0, 200));
c = await co(env2, "POST", "settings", { names: { name: "Northwind" }, cover: { at: "zzz999", name: "Other.pptx", parts: 2, size: 10 } }, "ed@example.com");
check(c.status === 409 && (await co(env2, "GET", "settings")).j.company.cover.at === "abc123", "settings that name a file which did not arrive whole are refused, and the ones before stay");
await co(env2, "POST", "template&at=new456&part=0", big.slice(0, 10), "ed@example.com");
c = await co(env2, "POST", "settings", { closing: { at: "new456", name: "New.pptx", parts: 1, size: 10 } }, "ed@example.com");
check(c.j.company.at && (await co(env2, "GET", "template&at=abc123&part=0")).status === 404 && !(await co(env2, "GET", "settings")).j.company.names, "a save replaces the whole of the settings, and a file named no longer is removed");
// a slide template kept by a save made before plan step D2 (`tpl` in what is kept): its parts go at the next save
{
  const envT = { DTC_STORE: kvOf() };
  await co(envT, "POST", "template&at=old777&part=0", big.slice(0, 20), "ed@example.com");
  envT.DTC_STORE.m.set("company-v1", JSON.stringify({ at: "2026-12-01T00:00:00.000Z", by: "ed@example.com", tpl: { at: "old777", name: "Theirs.pptx", parts: 1, size: 20 } }));
  const s0 = await co(envT, "POST", "settings", { names: { name: "After" } }, "ed@example.com");
  check(s0.status === 200 && (await co(envT, "GET", "template&at=old777&part=0")).status === 404 && !("tpl" in (await co(envT, "GET", "settings")).j.company), "a slide template a save kept before is removed, its parts with it, at the next save");
}
c = await co(env2, "POST", "settings", { cleared: true }, "ed@example.com");
g = await co(env2, "GET", "settings");
check(c.j.company.cleared === true && g.j.company.cleared === true && !g.j.company.logo && (await co(env2, "GET", "template&at=new456&part=0")).status === 404, "back to the build's settings is a save too: everyone gets the build's again");
// a design theme's logos, and the files of a cover and a closing slide of its own (8 December 2026)
{
  const envL = { DTC_STORE: kvOf() }, two = LOGO.replace("KGgo=", "KGgoA");
  let s = await co(envL, "POST", "settings", { logos: [{ name: " one.png ", src: LOGO }, { name: "bad", src: "https://elsewhere.example/a.png" }, "x", { name: "<b>two</b>.png", src: two }, { name: "html", src: "data:text/html;base64,AAAA" }], main: 1, rows: [[1]] }, "ed@example.com");
  let k = (await co(envL, "GET", "settings")).j.company;
  check(s.status === 200 && k.logos.length === 2 && k.logos[0].name === "one.png" && k.logos[1].src === two && k.main === 1 && !("rows" in k),
    "a theme's logos are kept as pictures only, with which one is the main logo; anything else in the list is dropped", JSON.stringify(k).slice(0, 300));
  check(company({ logos: Array.from({ length: 12 }, (_, i) => ({ name: "l" + i, src: LOGO })), main: 99 }, "a@b", "2026").logos.length === 8 && company({ logos: [{ name: "l", src: LOGO }], main: 99 }, "a@b", "2026").main === 0 && !("logos" in company({ logos: "x" }, "a@b", "2026")) && !("main" in company({ main: 3 }, "a@b", "2026")),
    "eight logos at most; a main logo that is none of them is the first; with no logos there is no main one");
  // the logo's one rule in the store (step TH-E, observation 468): the page's own text (tests/test_doors.py), run on the page's corpus; what is
  // saved, and what was kept before the rule and is served, holds nothing that runs or reaches out; an animated picture is kept
  const { LOGOS, badIn } = await import("./logo-corpus.mjs"), url = (t) => "data:image/svg+xml;base64," + Buffer.from(t).toString("base64");
  const FLW = { PORTAL: {} }; new Function("window", "globalThis", "var PORTAL = window.PORTAL;" + fs.readFileSync(new URL("../templates/filelook-logo-cleaner.js", import.meta.url), "utf8") + fs.readFileSync(new URL("../templates/filelook.js", import.meta.url), "utf8"))(FLW, FLW);
  const mix = LOGOS.map(url), off = mix.filter((u) => logo(u) !== FLW.PORTAL.filelook.logoSrc(u) || badIn(logo(u)));
  check(mix.length > 30 && !off.length, "the store reads a logo exactly as the page does, on every logo of the corpus (" + mix.length + "): no script, no event attribute, no outside address", off.slice(0, 1).map((u) => logo(u) + " | " + FLW.PORTAL.filelook.logoSrc(u)).join("").slice(0, 600));
  const envE = { DTC_STORE: kvOf() }, GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACw="; await co(envE, "POST", "settings", { logos: [{ name: "a", src: mix[0] }, { name: "g", src: GIF }], logo: { name: "a", src: mix[1] }, main: 0 }, "ed@example.com");
  const g1 = (await co(envE, "GET", "settings", null, "ed@example.com")).j.company;
  check(g1.logos.length === 2 && !badIn(g1.logos[0].src) && g1.logos[1].src === GIF && !badIn(g1.logo.src), "a logo sent to the store is kept as the rule writes it again; a GIF is kept", JSON.stringify(g1).slice(0, 300));
  const key = [...envE.DTC_STORE.m.keys()].find((k) => /company-v1/.test(k)), old = JSON.parse(envE.DTC_STORE.m.get(key)); old.logos[0].src = mix[0]; old.logo.src = mix[1]; envE.DTC_STORE.m.set(key, JSON.stringify(old));
  const g2 = (await co(envE, "GET", "settings", null, "ed@example.com")).j.company;
  check(badIn(mix[0]) && g2.logos.length === 2 && !badIn(g2.logos[0].src) && !badIn(g2.logo.src), "a logo kept before the rule is served by it", JSON.stringify(g2).slice(0, 300));
  const bytes = new Uint8Array(900); for (let i = 0; i < bytes.length; i++) bytes[i] = (i * 5) % 249;
  await co(envL, "POST", "template&at=cov111&part=0", bytes.slice(0, 500), "ed@example.com"); await co(envL, "POST", "template&at=cov111&part=1", bytes.slice(500), "ed@example.com");
  await co(envL, "POST", "template&at=clo222&part=0", bytes.slice(0, 300), "ed@example.com");
  s = await co(envL, "POST", "settings", { cover: { at: "cov111", name: " Cover.pptx ", parts: 2, size: 900, rows: 3 }, closing: { at: "clo222", name: "End.potx", parts: 1, size: 300 } }, "ed@example.com");
  k = (await co(envL, "GET", "settings")).j.company;
  const c0 = await co(envL, "GET", "template&at=cov111&part=0"), c1 = await co(envL, "GET", "template&at=cov111&part=1"), back = new Uint8Array([...c0.b, ...c1.b]);
  check(s.status === 200 && JSON.stringify(k.cover) === '{"at":"cov111","name":"Cover.pptx","parts":2,"size":900}' && k.closing.at === "clo222" && back.length === 900 && back.every((v, i) => v === bytes[i]),
    "a cover and a closing slide's files are kept in parts and come back byte for byte", JSON.stringify(k).slice(0, 300));
  s = await co(envL, "POST", "settings", { cover: { at: "nope99", name: "x.pptx", parts: 1, size: 1 } }, "ed@example.com");
  check(s.status === 409 && (await co(envL, "GET", "settings")).j.company.cover.at === "cov111", "settings that name a cover slide which did not arrive whole are refused, and the ones before stay");
  s = await co(envL, "POST", "settings", { closing: { at: "clo222", name: "End.potx", parts: 1, size: 300 } }, "ed@example.com");
  check(s.status === 200 && (await co(envL, "GET", "template&at=cov111&part=0")).status === 404 && (await co(envL, "GET", "template&at=clo222&part=0")).status === 200,
    "a cover slide named no longer is removed; the files still named stay");
  check(!("cover" in company({ cover: { at: "../x", parts: 1 }, closing: { at: "ok1", parts: 99 } }, "a@b", "2026")) && !("closing" in company({ closing: "x" }, "a@b", "2026")), "a cover or a closing slide with no sound stamp or count of parts has no place");
}
// Admin Control's switches (plan step OL0; the third surface, data, since step DA0 of the data build): the same rule as `clean` in
// templates/core.js and `admin` in engine/company.py
check(JSON.stringify(company({ admin: { shape: ["slides", "moon", "slides"], motion: ["dashboards", "slides"], up: ["data", "dashboards"], chart: ["data"], "Bad Key": ["data"], table: [] } }, "a@b", "2026").admin) === '{"chart":["data"],"motion":["slides","dashboards"],"shape":["slides"],"up":["dashboards","data"]}' && !("admin" in company({ admin: { text: "data" } }, "a@b", "2026")),
  "Admin Control's switches are kept as the surfaces a row is off on among slides, dashboards and data, in that order; anything else is dropped");
check((await co(env2, "POST", "settings", { names: { name: "x" } }, "ed@example.com", "https://elsewhere.example")).status === 403 && (await co(env2, "POST", "template&at=abc123&part=9", big, "ed@example.com")).status === 400 && (await co(env2, "POST", "figures", {}, "ed@example.com")).status === 400,
  "another site cannot write, a part without a place is refused, and nothing is kept under another name");
// who may save: the roles as the build writes them for the page (SHA-256 of each address)
const roles = { editors: [sha("ed@example.com")], viewers: [sha("vi@example.com")], others: "viewer" };
const env3 = { DTC_STORE: kvOf(), ASSETS: { fetch: async () => new Response(JSON.stringify(roles), { status: 200, headers: { "content-type": "application/json" } }) } };
check((await co(env3, "POST", "settings", { names: { name: "A" } }, "vi@example.com")).status === 403 && (await co(env3, "POST", "settings", { names: { name: "A" } }, "who@example.com")).status === 403 && (await co(env3, "POST", "template&at=abc123&part=0", big, "vi@example.com")).status === 403
  && (await co(env3, "POST", "settings", { names: { name: "A" } }, " Ed@Example.com ")).status === 200 && (await co(env3, "GET", "settings", null, "vi@example.com")).j.company.names.name === "A",
  "with roles set, only an editor saves the company's settings; a viewer and anyone else read them");
check(await editor({ editors: [], viewers: [], others: "editor" }, "") === true && await editor(null, "x@example.com") === true && await editor({ editors: [], viewers: [sha("vi@example.com")], others: "editor" }, "vi@example.com") === false && await editor({ editors: [], viewers: [sha("vi@example.com")], others: "editor" }, "new@example.com") === true,
  "with both lists empty everyone is an editor, as in the page; a listed viewer is none");
// a design theme changes the slides only, never the app's look (the owner, 9 December 2026): theme values, the look's font files
// and a template's font files sent by an older page have no place here and are dropped; what else was sent is kept
{
  const k = company({ names: { name: "Kept" }, theme: { base: "house", parts: { corners: { box: 4 } } }, fonts: { title: { name: "A.woff2", family: "Own title font", src: "data:font/woff2;base64,AAAA" } },
    tfiles: [{ name: "Carlito-Regular.ttf", src: "data:font/ttf;base64,AAAA" }] }, "b", "2026-02-01T00:00:00.000Z");
  check(!("theme" in k) && !("fonts" in k) && !("tfiles" in k) && k.names && k.names.name === "Kept",
    "no house theme values and no font files are kept: the app's shapes, sizes and grounds are never a company's", JSON.stringify(k).slice(0, 300));
  // the mark of a default theme chosen in Settings (observation 464: it dresses the app in every browser that takes the settings): the
  // figure 1 alone, and read by the page's own rule (`dress` of templates/brand.js) only when it is there
  const m = (v) => company(Object.assign({ colours: { brand: "#1E8E3E" } }, v), "b", "2026-02-01T00:00:00.000Z");
  check(m({ app: 1 }).app === 1 && [true, "1", 2, { on: 1 }, 0, null].every((v) => !("app" in m({ app: v }))) && !("app" in m({})) && !("app" in company({ cleared: true, app: 1 }, "b", "2026")),
    "a default theme chosen in Settings keeps its mark through the store, the figure 1 alone; none sent, none kept, and none on settings cleared", JSON.stringify([m({ app: 1 }), m({ app: true })]).slice(0, 300));
}
// the words of the company's trade: words only, each key a word or { one, many } in English, French and Spanish
{
  const w = company({ terms: { coe: "Practice", chr: { one: "Change", many: "Changes", fr: { one: "Changement" }, es: { one: "Cambio", many: 3 }, de: { one: "x" } },
    cluster: { fr: { one: "Pôle" } }, "bad key": "x", total: 99, rows: [1, 2], workId: { one: "  " }, personId: "<b>Number</b>" + "x".repeat(90) } }, "b", "2026-02-01T00:00:00.000Z");
  check(w.terms && w.terms.coe.one === "Practice" && !("many" in w.terms.coe) && w.terms.chr.many === "Changes" && w.terms.chr.fr.one === "Changement" && !("many" in w.terms.chr.es) && !("de" in w.terms.chr)
    && w.terms.cluster.fr.one === "Pôle" && !("one" in w.terms.cluster) && !("bad key" in w.terms) && !("total" in w.terms) && !("rows" in w.terms) && !("workId" in w.terms)
    && w.terms.personId.one.length <= 60 && !/[<>]/.test(w.terms.personId.one),
    "the company's words are kept as words: a figure, a list, markup, an empty word or a key that is none has no place, and a word is cut to its length", JSON.stringify(w.terms));
  const ob = company({ ops: ["run", "nope", 3, { name: "Assets <b>", id: "assets", join: "workId", column: "WBS", rows: [[1, 2]] }, { name: "" }, { name: "Orders", join: "projectId", column: "Code" }, ["team"], { name: "x".repeat(90), id: "Bad Id!" }] }, "a@b", "2026");
  check(Array.isArray(ob.ops) && ob.ops.length === 4 && ob.ops[0] === "run" && ob.ops[1].name === "Assets b" && ob.ops[1].id === "assets" && ob.ops[1].join === "workId" && ob.ops[1].column === "WBS" && !("rows" in ob.ops[1])
    && !("join" in ob.ops[2]) && !("column" in ob.ops[2]) && ob.ops[3].name.length === 40 && !("id" in ob.ops[3]) && !("ops" in company({ ops: "team" }, "a@b", "2026")),
    "the blocks of Ops KPIs are kept as words: a key of the portal's own, a name, a join on a charge code or a person's ID and its column; a figure, a file or a key that is none has no place", JSON.stringify(ob.ops));
}
check(JSON.stringify(company({ names: "x", colours: [], logo: { src: "https://elsewhere.example/a.png" }, emblem: { svg: "no drawing" }, tpl: { at: "../x", parts: 99 } }, "b", "2026-02-01T00:00:00.000Z")) === '{"at":"2026-02-01T00:00:00.000Z","by":"b"}',
  "anything unreadable in settings is dropped: a logo is a picture inside the settings, never an address elsewhere");
// a theme's ground picture and the pictures its shapes show: shared as pictures inside the settings, never an address elsewhere. A slide
// plan has no place in the store since plan step D1 (its rule went with the old theme screen): one sent is dropped (the last block)
{
  const gp = company({ gpic: { name: "g.png", src: "data:image/png;base64,iVBORw0KGgo=", w: 1600, h: 900 } }, "b", "2026"), gpBad = company({ gpic: { name: "g", src: "https://elsewhere.example/g.png" } }, "b", "2026");
  check(gp.gpic && gp.gpic.src === "data:image/png;base64,iVBORw0KGgo=" && gp.gpic.w === 1600 && !("gpic" in gpBad), "the picture on a theme's ground is shared as a picture inside the settings, never an address elsewhere", JSON.stringify([gp.gpic, gpBad]));
  const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
  const c = company({ names: { name: "A" }, spics: [{ name: "p.png", src: png, w: 10, h: 5 }, { src: "javascript:x" }, "x"] }, "b", "2026");
  check(c.spics && c.spics.length === 3 && c.spics[0].src === png && c.spics[0].w === 10 && c.spics[1] === null && c.spics[2] === null && !("spics" in company({ spics: [{ src: "data:text/html;base64,AA==" }] }, "b", "2026")),
    "the pictures a theme's shapes show are kept as pictures only, at their places in the list (a shape names its picture by its place)", JSON.stringify(c.spics).slice(0, 300));
  const envS = { DTC_STORE: kvOf() };
  const coS = async (method, what, body) => { const h = { "content-type": "application/json", "cf-access-authenticated-user-email": "ed@example.com" }; const r = await onRequest({ request: new Request("https://app.example/api/store?company=" + what, { method, headers: h, body: body ? JSON.stringify(body) : undefined }), env: envS }); return { status: r.status, j: await r.json() }; };
  await coS("POST", "settings", { names: { name: "A" }, spics: [{ name: "p.png", src: png, w: 1, h: 1 }], gpic: { name: "g.png", src: png, w: 2, h: 1 } });
  const g = (await coS("GET", "settings")).j.company;
  check(g.spics && g.spics[0].src === png && g.gpic && g.gpic.src === png && g.gpic.w === 2, "a theme's pictures and its ground's picture go through the store and come back as they were saved", JSON.stringify(g).slice(0, 300));
}
// ---- what the store never holds (plan step OL1b; observation 258: checked, not assumed): a dashboard's tiles and a slide's things are
// kept in each browser and its workspace file, never here; the company's settings take their own fields and nothing else, so a tile's
// look (its fill, its chart colours `acc`, `oth`, `oa`), its months and the members it lights cannot reach the store through them
{
  const c = company({ name: "N", colours: { brand: "#112233" }, fx: { acc: "brand", oth: "#112233", oa: 40 }, widgets: { p: { items: [{ id: "a", type: "kpi", form: "bars", fx: { acc: "brand" }, lit: ["IT"], f: { month: ["2026-03"] } }] } }, canvas: { slides: { s1: { objs: [{ id: "o00000c1", k: "chart", from: "p", f: { fill: "brand" } }] } } } }, "ed@example.com", "2026-12-16T00:00:00.000Z");
  const txt = JSON.stringify(c);
  check(!/"fx"|"acc"|"oth"|"oa"|"lit"|"widgets"|"slides"/.test(txt), "the company's settings keep none of a tile's look, its chart colours, its months or its lit members, and no dashboard and no slide: whatever is sent", txt.slice(0, 200));
}
// ---- the company's templates (piece 8): values only, the whole list replaced at each save, an editor's
{
  const tq = async (env, method, what, body, email, origin) => { const h = {}; if (email) h["cf-access-authenticated-user-email"] = email; if (origin) h.origin = origin; if (body) h["content-type"] = "application/json";
    const r = await onRequest({ request: new Request("https://app.example/api/store?templates=" + what, { method, headers: h, body: body ? JSON.stringify(body) : undefined }), env }); return { status: r.status, j: await r.json() }; };
  const deck = { kind: "portal.template", v: 1, id: "our-review", name: "Our review", for: "deck", about: "The month", look: { ground: "dawn", move: "push" }, slides: [{ title: "The month", say: "Open with it", parts: [{ kind: "fig", w: 3, title: "Cost", value: "—" }] }], from: "yours", key: "yours:our-review", shared: 1 };
  const env4 = { DTC_STORE: kvOf() };
  a = await ask(env4, "GET", null, "one@example.com");
  check(a.j.templates === null, "with no templates shared the store says so");
  let s = await tq(env4, "POST", "save", { templates: [deck, { kind: "portal.template", id: "../bad", name: "x", for: "deck" }, { kind: "other", id: "x", name: "y", for: "deck" }, Object.assign({}, deck), { kind: "portal.template", id: "dash", name: "A dashboard", for: "dashboard", tiles: [{ form: "spark", m: "m0", w: 4 }] }, Object.assign({}, deck, { id: "second", "bad key": 1 })], total: 99 }, "ed@example.com");
  let l = await tq(env4, "GET", "list", null, "two@example.com");
  check(s.status === 200 && s.j.templates.n === 2 && l.j.templates.list.length === 2 && l.j.templates.by === "ed@example.com" && l.j.templates.list.every((t) => t.for === "deck") && !("from" in l.j.templates.list[0]) && !("key" in l.j.templates.list[0]) && !("shared" in l.j.templates.list[0]) && !("bad key" in l.j.templates.list[1]),
    "an editor's templates are kept as values: an id used twice once, what is no template dropped, a dashboard's too (step NW1), nothing of where it came from", JSON.stringify(l.j).slice(0, 300));
  check(l.j.templates.list[0].look && !("ground" in l.j.templates.list[0].look) && l.j.templates.list[0].look.move === "push", "a template's ground is not kept: its slides wear the theme chosen (plan step S15); its transition is", JSON.stringify(l.j.templates.list[0].look));
  a = await ask(env4, "GET", null, "two@example.com");
  check(a.j.templates && a.j.templates.at === s.j.templates.at && a.j.templates.n === 2 && !a.j.templates.list, "the store's usual answer carries the templates' stamp alone");
  s = await tq(env4, "POST", "save", { templates: [] }, "ed@example.com");
  check(s.j.templates.n === 0 && (await tq(env4, "GET", "list")).j.templates.list.length === 0, "a save replaces the whole list: removing the last one leaves none");
  const huge = Object.assign({}, deck, { id: "huge", slides: Array.from({ length: 40 }, () => ({ title: "x".repeat(1200), say: "y".repeat(1200), parts: Array.from({ length: 12 }, () => ({ kind: "para", w: 6, text: "z".repeat(1200) })) })) });
  { const b4 = JSON.parse(await env4.DTC_STORE.get("templates-v1")); b4.list = [{ kind: "portal.template", id: "olddash", name: "Kept before", for: "dashboard", tiles: [] }]; await env4.DTC_STORE.put("templates-v1", JSON.stringify(b4));
    const k1 = await tq(env4, "POST", "save", { templates: [deck] }, "ed@example.com"), k2 = (await tq(env4, "GET", "list")).j.templates.list.map((t) => t.id).join();
    check(k1.j.templates.n === 1 && k2 === "our-review,olddash", "a dashboard's template shared before step NW1 is carried over at a save, never deleted by it, and not counted", k2); await env4.DTC_STORE.put("templates-v1", "null"); }
  s = await tq(env4, "POST", "save", { templates: [huge, deck] }, "ed@example.com");
  check(s.j.templates.n === 1 && (await tq(env4, "GET", "list")).j.templates.list[0].id === "our-review", "a template too large to share is left out, the others are kept");
  const env5 = { DTC_STORE: kvOf(), ASSETS: { fetch: async () => new Response(JSON.stringify(roles), { status: 200, headers: { "content-type": "application/json" } }) } };
  check((await tq(env5, "POST", "save", { templates: [deck] }, "vi@example.com")).status === 403 && (await tq(env5, "POST", "save", { templates: [deck] }, "ed@example.com", "https://elsewhere.example")).status === 403 && (await tq(env5, "POST", "other", {}, "ed@example.com")).status === 400 && (await tq(env5, "POST", "save", { templates: [deck] }, "ed@example.com")).status === 200,
    "with roles set only an editor shares templates; another site cannot write; nothing is kept under another name");
  check(JSON.stringify(templates({ templates: "x" }, "b", "2026-02-01T00:00:00.000Z")) === '{"at":"2026-02-01T00:00:00.000Z","by":"b","list":[]}' && !/99|rows/.test([...env4.DTC_STORE.m.values()].map(String).join(" ").replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z/g, "")), "anything unreadable is dropped, and no figure sent along is anywhere in the store");      // the store's own stamps (the time of a save) left aside: one could hold 99
}
// ---- a theme's Basics (observation 430, step DT1): the store's strict copy against the page's own rule (`basics` in templates/brand.js)
{
  const src = fs.readFileSync(new URL("../templates/brand-names-words-colours.js", import.meta.url), "utf8"), i = src.indexOf("  function basics(v) {"), page = new Function("HEX", src.slice(i, src.indexOf("\n  }", i) + 4) + "; return basics;")(/^#[0-9A-Fa-f]{6}$/);
  const good = { brand: "#1a2b3c", heading: "Some Serif", body: "", lg: 2 }, docs = [good, null, "x", [], {}, { brand: "red" }, { brand: ["#112233"] }, { brand: "#112233", heading: "a;b", body: "<b>", lg: 8 }, { brand: "#112233", heading: 5, lg: 1.5, more: 1 }, { brand: "#112233", body: "x".repeat(61), lg: "1" }, { brand: "#112233", lg: NaN }];
  check(docs.every((d) => JSON.stringify(basics(d)) === JSON.stringify(page(d))) && JSON.stringify(basics(good)) === JSON.stringify({ brand: "#1A2B3C", heading: "Some Serif", body: "", lg: 2 }) && basics(docs[5]) === null && JSON.stringify(basics(docs[7])) === JSON.stringify({ brand: "#112233", heading: "", body: "", lg: -1 }),
    "a theme's Basics are cleaned by the store exactly as by the page: a colour, two fonts' names and a logo's place, nothing else", JSON.stringify(docs.map(basics)));
  const c = company({ basics: good }, "a@x", "now"), n = company({ colours: { brand: "#112233" } }, "a@x", "now");
  check(JSON.stringify(c.basics) === JSON.stringify(basics(good)) && !("basics" in n), "the shared settings carry a theme's Basics where its slides set their own, and none where they follow");
}
// ---- a theme's sections Dashboards and Data (observation 430, step DT3): the store's strict copies against the page's own rules
// (`dash` and `data` of PORTAL.dlook, templates/views/lib/widgets/dlook.js)
{
  const P = {}; new Function("PORTAL", fs.readFileSync(new URL("../templates/views/lib/widgets/dlook.js", import.meta.url), "utf8"))(P);
  const J = JSON.stringify, gd = { colours: { brand: "#1a2b3c", strong: "#001122", more: "#334455", deep: "red" }, heading: "Some Serif", body: "", r: 40.4, border: 0, shadow: 1, extra: 1 };
  const dashes = [gd, null, "x", [], {}, { colours: [] }, { colours: { brand: "red" } }, { colours: { brand: "#112233" }, heading: "a;b", body: "<b>", r: "4", border: 2, shadow: true }, { colours: { brand: "#112233", title: "#ABCDEF" }, r: -3, border: 1 }, { colours: { brand: "#112233" }, r: NaN }];
  check(dashes.every((d) => J(dash(d)) === J(P.dlook.dash(d))) && J(dash(gd)) === J({ colours: { brand: "#1A2B3C", strong: "#001122" }, heading: "Some Serif", body: "", r: 32, border: 0, shadow: 1 }) && dash(dashes[6]) === null && J(dash(dashes[7])) === J({ colours: { brand: "#112233" }, heading: "", body: "" }),
    "a theme's Dashboards section is cleaned by the store exactly as by the page: its colours, two fonts' names and its tiles' corner, line and shadow, nothing else", J(dashes.map(dash)));
  const datas = [{ head: "#a1b2c3", fig: "#000000", lines: 0, more: 1 }, null, "x", [], {}, { head: "red", fig: 7, lines: "0" }, { head: "#112233" }, { lines: 1 }, { head: "theme", fig: "theme" }, { head: "Theme", fig: "themes" }, { head: "", fig: "", tot: "#a1b2c3", bar: "#0a0b0c", heading: "Serif One", body: "Own Sans" }, { head: "theme", tot: "theme", bar: "red", heading: "a;b", body: 7 }];
  check(datas.every((d) => J(data(d)) === J(P.dlook.data(d))) && J(data(datas[0])) === J({ head: "#A1B2C3", fig: "#000000", lines: 0 }) && data(null) === null && J(data({})) === J({ head: "", fig: "", lines: 1 }) && J(data(datas[5])) === J({ head: "", fig: "", lines: 1 }) && J(data(datas[10])) === J({ head: "", fig: "", lines: 1, tot: "#A1B2C3", bar: "#0A0B0C", heading: "Serif One", body: "Own Sans" }) && J(data(datas[11])) === J({ head: "theme", fig: "", lines: 1 }),
    "a theme's Data section is cleaned by the store exactly as by the page: a header's tint, a figures' colour and whether lines stand between rows, and since step TH-A the Total's and the bars' colours and its two fonts where they are set", J(datas.map(data)));
  const c = company({ dash: gd, data: datas[0] }, "a@x", "now"), n = company({ colours: { brand: "#112233" }, dash: { colours: {} }, data: "x" }, "a@x", "now");
  check(J(c.dash) === J(dash(gd)) && J(c.data) === J(data(datas[0])) && !("dash" in n) && !("data" in n), "the shared settings carry a theme's Dashboards and Data where each sets its own, and none where they follow");
}

// ---- a theme's section Downloaded file (observation 430, step DT4): the store's strict copy against `fileKeep` of PORTAL.filelook (templates/filelook.js)
{
  const W = { PORTAL: {} }; new Function("window", fs.readFileSync(new URL("../templates/filelook-logo-cleaner.js", import.meta.url), "utf8") + fs.readFileSync(new URL("../templates/filelook.js", import.meta.url), "utf8")).call(W, W);
  const J = JSON.stringify, keep = W.PORTAL.filelook.fileKeep, docs = [{ band: 1, name: 0, foot: 0, more: "x" }, null, "x", [], {}, { band: 0 }, { band: "0", name: false, foot: null }, { band: 2, name: 1, foot: -1 },
    { band: 1, about: " A <i>line</i>\n ", web: "https://w.test/", rights: "R".repeat(99), links: [{ name: " N ", url: " mailto:a@b.test ", shape: "mail" }, { name: "Bad", url: "javascript:1" }, { name: 7, url: "https://x.test" }, null].concat(Array.from({ length: 9 }, (_, i) => ({ name: "L" + i, url: "https://x.test/" + i, shape: "zz" }))), mark: "data:image/png;base64,AAAA" }, { about: "", web: "http://no.test", rights: 5, links: [] }, { links: { a: 1 }, about: null }];
  const c = company({ file: docs[0] }, "a@x", "now"), n = company({ colours: { brand: "#112233" }, file: "x" }, "a@x", "now");
  check(docs.every((d) => J(file(d)) === J(keep(d))) && J(file(docs[0])) === J({ band: 1, name: 0, foot: 0 }) && file(null) === null && J(file({})) === J({ band: 1, name: 1, foot: 1 }) && J(file(docs[6])) === J({ band: 1, name: 1, foot: 1 }) && J(c.file) === J(file(docs[0])) && !("file" in n) && file(docs[8]).links.length === 6 && file(docs[8]).rights.length === 80 && !("mark" in file(docs[8])) && J(file(docs[9])) === J({ band: 1, name: 1, foot: 1, about: "", web: "", links: [] }),
    "a theme's Downloaded file section is cleaned by the store exactly as by the page (the band, the name in it, the foot, each shown or not, and the words and links of the foot it sets, step TH-F; nothing else), carried where it sets its own and not where it follows", J(docs.map(file)));
}

// ---- what the sections the core engine's table adds to a theme keep (observation 430, step DT5): the store's strict copy against
// `sectsKeep` of PORTAL.core (templates/core.js); the store knows no table, so a section registered later is carried with no change here
{
  const W = {}; new Function("window", "globalThis", fs.readFileSync(new URL("../templates/core-switchboard.js", import.meta.url), "utf8"))(W, W); new Function("window", "globalThis", fs.readFileSync(new URL("../templates/core.js", import.meta.url), "utf8"))(W, W);
  const J = JSON.stringify, keep = W.PORTAL.core.sectsKeep, many = {}, wide = {}; for (let i = 0; i < 30; i++) { many["s" + i] = { a: 1 }; wide["k" + i] = i; }
  const docs = [{ notes: { tone: 1, ink: "#b4432e", more: "x", "Bad key": 1, deep: { a: 1 }, big: 100, half: 0.5, neg: -1 }, "Bad id": { a: 1 }, empty: {}, list: [1], word: "x" }, null, "x", [], {}, { a: { b: 0 } }, many, { w: wide }, { a: { c: "#12345" } }, { z: { a: 2 }, a: { z: 1, b: "#ABCDEF" } }];
  const c = company({ sects: docs[0] }, "a@x", "now"), n = company({ colours: { brand: "#112233" }, sects: { a: {} } }, "a@x", "now");
  check(docs.every((d) => J(sects(d)) === J(keep(d))) && J(sects(docs[0])) === J({ notes: { ink: "#B4432E", tone: 1 } }) && sects(null) === null && sects({}) === null && Object.keys(sects(many)).length === 24 && Object.keys(sects({ w: wide }).w).length === 8 && J(c.sects) === J(sects(docs[0])) && !("sects" in n),
    "what a section the table adds keeps is cleaned by the store exactly as by the page (a row's id, its keys, a whole number to 99 or a colour, nothing else), carried where one sets its own and not where all follow", J(docs.map(sects)));
}

// ---- a theme's canvases (docs/canvas-contract.md): the store's strict copy against the page's own rule (templates/canvas.js),
// on one corpus: a theme with every kind, the hostile documents and 500 drawn at random (tools/check-canvas.mjs, corpus)
{
  const C = canvasJs(), docs = corpus(), diff = docs.map((d, i) => [i, JSON.stringify(C.clean(d, "theme")), JSON.stringify(canvas(d))]).filter((x) => x[1] !== x[2]);
  check(docs.length > 500 && !diff.length, "a theme's canvases are cleaned by the store exactly as by the page, on every document of the corpus (" + docs.length + ")", diff.length ? diff[0][0] + ": " + diff[0][1].slice(0, 300) + " | " + diff[0][2].slice(0, 300) : "");
  check(canvas("x") === null && canvas(null) === null && JSON.stringify(canvas({})) === '{"v":2}', "a document that is no theme gives nothing; an empty one a theme with nothing of its own");
  // the house's ovals (step N12) taken off where they stand exactly as drawn, by the store's strict copy as by the page's rule; a moved one and one on a main page stay
  { const RG = { id: "ocvring1", k: "shape", p: "ellipse", x: 6.01, y: -1.51, w: 6.61, h: 6.61, f: { fill: "none", ln: "brand", lw: 1, op: 55 } }, RD = { v: 2, cover: { objs: [RG, Object.assign({}, RG, { id: "ocvring2", x: 7.14, y: -0.38, w: 4.34, h: 4.34, f: { fill: "none", ln: "brand", lw: 1, op: 30 } }), Object.assign({}, RG, { x: 5 })], alt: { objs: [RG] } }, closing: { objs: [Object.assign({}, RG, { id: "oclring1", x: -2.01, y: 2.32, w: 5.31, h: 5.31 })] }, main: { objs: [RG] } };
    const st = canvas(RD), pg = C.clean(RD, "theme");
    check(JSON.stringify(st) === JSON.stringify(pg) && st.cover.objs.length === 1 && st.cover.objs[0].x === 5 && st.cover.alt.objs.length === 0 && st.closing.objs.length === 0 && st.main.objs.length === 1,
      "the house's ovals as drawn are taken off a cover and a closing (and the page kept aside) by the store as by the page; one moved, and one on a main page, stay", JSON.stringify(st)); }
  // the default theme's canvases go through the store with its settings (plan step S9): cleaned by the same rule as the page's, kept and
  // given back whole; a slide plan sent beside them, or alone by an older page, is dropped (plan step D1: its rule went with the old screen)
  const env5 = { DTC_STORE: kvOf() }, coC = async (method, body) => { const h = { "cf-access-authenticated-user-email": "ed@example.com" }; if (body) h["content-type"] = "application/json";
    const r = await onRequest({ request: new Request("https://app.example/api/store?company=settings", { method, headers: h, body: body ? JSON.stringify(body) : undefined }), env: env5 }); return r.json(); };
  const sentC = docs[0], kept = await coC("POST", { names: { name: "A" }, canvas: sentC, plan: { house: 1, set: { "title.pt": 30 } } }), got = (await coC("GET")).company;
  check(kept.ok && got && JSON.stringify(got.canvas) === JSON.stringify(C.clean(sentC, "theme")) && !("plan" in got) && got.canvas.main && got.canvas.cover,
    "a theme's canvases go through the store with its settings, cleaned by the page's own rule and given back whole; a plan sent beside them is dropped", JSON.stringify(got).slice(0, 300));
  const k2 = company({ names: { name: "A" }, canvas: { v: 2, main: { objs: [{ id: "x<script>", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, f: { fill: "javascript:x" } }] } }, plan: { house: 1 } }, "b", "2026-02-01T00:00:00.000Z");
  const k3 = company({ names: { name: "A" }, canvas: { v: 2 }, plan: { house: 1, set: { "title.pt": 30 } } }, "b", "2026-02-01T00:00:00.000Z");
  const k4 = company({ names: { name: "A" }, plan: { house: 1, set: { "title.pt": 30 }, shapes: [{ k: "rect", x: 1, y: 1, w: 1, h: 1 }] } }, "b", "2026-02-01T00:00:00.000Z");
  check(k2.canvas && k2.canvas.main.objs[0].id === "o0000000" && !k2.canvas.main.objs[0].f && !("plan" in k2) && !("canvas" in k3) && !("plan" in k3) && !("plan" in k4) && k4.names && k4.names.name === "A",
    "what cannot be read in a canvas is dropped as the page drops it; a canvas holding nothing is no canvas, and a slide plan has no place (an older page's, sent alone, is dropped; the rest of its settings kept)", JSON.stringify([k2.canvas, k3, k4]).slice(0, 300));
}

// ---- the doors of plan step PF0 (the deep review's S2, S3, S8): inputs of the kinds that passed in the review, made for this check
{
  // S8: when is the store's to say. A stamp from a time to come can neither remove what others keep nor push it out
  const NOW = "2026-12-18T10:00:00.000Z", FAR = "2099-01-01T00:00:00.000Z";
  const real = [1, 2, 3].map((i) => ({ id: "real000" + i, kind: "action", text: "Real " + i, ch: "2026-12-0" + i + "T10:00:00.000Z" }));
  let k = merge(null, { actions: real }, "author@example.com", NOW);
  let m1 = merge(k, { gone: { real0001: FAR, real0002: FAR, real0003: FAR } }, "other@example.com", NOW);
  check(m1.actions.length === 0 && Object.keys(m1.gone).every((id) => m1.gone[id] === NOW), "a removal stamped in a far year is a removal of now, no later");
  const later = "2026-12-18T10:05:00.000Z", m2 = merge(m1, { actions: real.map((a) => Object.assign({}, a, { ch: later })) }, "author@example.com", later);
  check(m2.actions.length === 3, "what was removed so comes back when its author changes it after", JSON.stringify(m2.actions.length));
  const flood = Array.from({ length: 300 }, (_, i) => ({ id: "flood" + String(1000 + i), text: "x" + i, ch: FAR }));
  const m3 = merge(k, { actions: flood }, "other@example.com", NOW);
  check(m3.actions.length === 300 && m3.actions.every((a) => a.ch <= NOW), "no action is kept under a stamp later than now");
  const m4 = merge({ actions: real, trail: [{ at: "2026-12-01T10:00:00.000Z", what: "A real line", page: "home", who: "a@example.com" }] },
    { trail: Array.from({ length: 200 }, (_, i) => ({ at: "2099-01-01T00:00:" + String(10 + (i % 50)) + "." + String(100 + i) + "Z", what: "noise " + i, page: "x" })) }, "other@example.com", NOW);
  check(m4.trail.length === 1 && m4.trail[0].what === "A real line", "a line of the trail from a time to come is not taken, and the real trail stays");
  const m5 = merge({ actions: [{ id: "pois0001", text: "Kept before", ch: FAR, by: "x@example.com" }], gone: { real0001: FAR }, trail: [{ at: FAR, what: "Kept before", page: "x", who: "x@example.com" }] },
    { actions: [{ id: "othr0001", text: "Any save" }] }, "author@example.com", NOW);
  const m5b = merge(m5, { actions: [{ id: "pois0001", text: "Changed since", ch: later }] }, "author@example.com", later);
  check(m5.actions.every((a) => a.ch === NOW) && m5.gone.real0001 === NOW && m5.trail[0].at === NOW && m5b.actions.find((a) => a.id === "pois0001").text === "Changed since",
    "a far stamp kept before this rule is brought to now at the next save, so a later change takes its place");
  const m6 = merge(null, { actions: [{ id: "skew0001", text: "A clock a minute ahead", ch: "2026-12-18T10:01:00.000Z", by: "someone@else.example" }] }, "me@example.com", NOW);
  check(m6.actions[0].ch === "2026-12-18T10:01:00.000Z" && m6.actions[0].by === "me@example.com", "a browser's clock may run a little ahead; who made a change is the address that signed in");

  // S3 and S8: the main save is an editor's, as the page sends nothing for a viewer
  const sha = async (t) => Array.from(new Uint8Array(await webcrypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))).map((b) => ("0" + b.toString(16)).slice(-2)).join("");
  const roles = { editors: [await sha("ed@example.com")], viewers: [await sha("vi@example.com")], others: "viewer" };
  const envR = { DTC_STORE: kvOf(), ASSETS: { fetch: async () => new Response(JSON.stringify(roles), { status: 200 }) } };
  const v = await ask(envR, "POST", { actions: [{ id: "view0001", text: "A viewer's" }] }, "vi@example.com"), e = await ask(envR, "POST", { actions: [{ id: "edit0001", text: "An editor's" }] }, "ed@example.com");
  const g = await ask(envR, "GET", null, "vi@example.com");
  check(v.status === 403 && e.status === 200 && g.status === 200 && g.j.actions.length === 1 && g.j.actions[0].id === "edit0001", "with roles set only an editor saves actions and the trail; a viewer reads them");

  // S2: the emblem's rule. The store's and the page's are one text, and give one answer on every drawing
  const cut = (file, pad) => { const t = fs.readFileSync(new URL(file, import.meta.url), "utf8"), a = t.indexOf("// ---- the emblem's rule: begin"), b = t.indexOf("// ---- the emblem's rule: end ----");
    return a < 0 || b < 0 ? "" : t.slice(a, b).split("\n").map((l) => (l.indexOf(pad) === 0 ? l.slice(pad.length) : l)).join("\n"); };
  const inStore = cut("../functions/api/store.js", ""), inPage = cut("../../packages/ground-values/src/brand-cleaner-drawings.ts", "  ").replace(/\??: (?:string|number|Raw|Names|Marks|Tag|Rule|Attr)(?:\[\])?(?: \| null)?(?= = |[,;)]| \{)/g, "");
  check(inStore.length > 2000 && inStore.slice(inStore.indexOf("\n")) === inPage.slice(inPage.indexOf("\n")), "the emblem's rule is one text in the store and in the page");
  const box = {}; vm.runInNewContext(fs.readFileSync(new URL("../templates/brand-names-words-colours.js", import.meta.url), "utf8"), box); const page = box.PORTAL.cutBrandNamesWordsColours.drawingsCleaner().clean;
  const ON = "on" + "load", JS = "java" + "script:", hostile = [
    '<svg ' + ON + '="x()"><circle r="1"/></svg>',                                            // a handler on the drawing
    '<svg><g\n' + ON + '=x()><circle r="1"/></g></svg>', '<svg><g/' + ON + '=x()><circle r="1"/></g></svg>',      // a handler with no space before it
    '<svg><a href="' + JS + 'x()"><circle r="1"/></a></svg>', "<svg><a href='&#106;ava&#115;cript:x()'><circle r=1 /></a></svg>", '<svg><a xlink:href=' + JS + 'x()><circle r="1"/></a></svg>',
    '<svg><use href="https://elsewhere.example/a.svg#x"/><image href="https://elsewhere.example/a.png"/></svg>',
    '<svg><circle r="1"/></svg><img src="x" ' + ON + '="x()"><p>after the end</p>',            // something after the drawing's end
    '<svg><scr<script>ipt>x()</scr</script>ipt><circle r="1"/></svg>', '<svg><script/><script href="x"/><circle r="1"/></svg>',
    '<svg><foreignObject><div>words</div></foreignObject><foreignobject><iframe src="x"></iframe></foreignobject></svg>',
    '<svg><animate attributeName="href" values="' + JS + 'x()"/><set attributeName="' + ON + '" to="x()"/></svg>',
    '<svg><style>*{background:url(https://elsewhere.example/x)}</style><rect style="fill:url(https://elsewhere.example/x);position:fixed;inset:0" fill="URL(https://elsewhere.example/x)" width="5"/></svg>',
    '<svg><title><img src=x ' + ON + '=x()></title><desc><![CDATA[<b>]]></desc></svg>', '<svg id="shell-style"><g id="css-portal"/></svg>',
    '<svg><circle r="1"', "<svg", "<svg><!-- never ends", "words and no drawing", "", "<p>no drawing</p>",
    "<svg>" + "<script ".repeat(60000), "<svg>" + "<g>".repeat(60000), "<svg>" + '<a "'.repeat(60000), "<svg>" + "<x></x>".repeat(40000) + '<circle r="2"/></svg>',
  ];
  const fair = ['<?xml version="1.0"?>\n<!-- made by a drawing program -->\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="800" height="800" viewBox="-400 -400 800 800">\n<defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stop-color="#0A7"/><stop offset="1" stop-color="rgb(0, 80, 60)" stop-opacity=".5"/></linearGradient><clipPath id="c"><circle r="300"/></clipPath></defs>\n' +
    '<g class="ring r1" transform="translate(4 -2) rotate(30)" clip-path="url(#c)"><path d="M0 0\n L10 10 Z" fill="url(#g1)" stroke="var(--mark-line)" style="stroke-width:2;opacity:.8"/><use xlink:href="#g1"/></g>\n<g><text fill="var(--mark-title)" font-family="\'A Font\', sans-serif" text-anchor="middle">One &amp; <tspan dy="12">two</tspan></text></g></svg>'];
  const t0 = Date.now(), outs = hostile.concat(fair).map((x) => [emblem(x), page(x)]), took = Date.now() - t0;
  check(outs.every(([a, b]) => a === b), "the store and the page give the same answer on every drawing");
  check(outs.every(([a]) => emblem(a) === a), "a drawing written by the rule, read again, gives itself");
  const bad1 = outs.map(([a]) => a).filter((a) => /<(?!\/?(svg|g|defs|title|desc|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|linearGradient|radialGradient|stop|clipPath|mask|use|filter|fe[A-Za-z]+)[\s>\/])/.test(a) ||
    /\son[a-z]+\s*=|script|foreign|elsewhere|after the end|iframe|<img|<a[\s>]|animate|<set|position|[&]#|CDATA|<style/i.test(a) || (a && !/^<svg[\s>\/]/.test(a)) || /id="(?!emb-)/.test(a));
  check(!bad1.length, "nothing that could act comes through: no handler, no script, no link, no address elsewhere, no style sheet, nothing after the end, no id of the app's", JSON.stringify(bad1).slice(0, 300));
  check(took < 3000, "a long drawing costs its length, never its square (" + took + " ms for all of them)");
  const f = emblem(fair[0]);
  check(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(f) && f.indexOf('fill="url(#emb-g1)"') > 0 && f.indexOf('id="emb-g1"') > 0 && f.indexOf('clip-path="url(#emb-c)"') > 0 && f.indexOf('xlink:href="#emb-g1"') > 0 && f.indexOf('fill="var(--mark-title)"') > 0 &&
    f.indexOf("One &amp; <tspan dy=\"12\">two</tspan>") > 0 && f.indexOf('style="stroke-width:2;opacity:.8"') > 0 && f.indexOf('d="M0 0 L10 10 Z"') > 0 && f.indexOf("transform=\"translate(4 -2) rotate(30)\"") > 0,
    "a fair drawing keeps its shapes, colours, gradients, words and transforms; its ids are marked as the emblem's own", f.slice(0, 400));
  // what is saved is written by the rule; what was kept before the rule is served by it; a drawing that holds nothing has no place
  const c1 = company({ emblem: { name: "e.svg", svg: hostile[0] } }, "b", NOW), c2 = company({ emblem: { name: "e.svg", svg: "<p>no drawing</p>" } }, "b", NOW);
  check(c1.emblem.svg === '<svg><circle r="1"/></svg>' && !("emblem" in c2), "the settings keep an emblem as the rule writes it, and none where there is no drawing");
  const envE = { DTC_STORE: kvOf() }; envE.DTC_STORE.m.set("company-v1", JSON.stringify({ at: NOW, by: "ed@example.com", emblem: { name: "old.svg", svg: hostile[7] } }));
  const got = await onRequest({ request: new Request("https://app.example/api/store?company=settings", { headers: { "cf-access-authenticated-user-email": "ed@example.com" } }), env: envE }).then((r) => r.json());
  check(got.company.emblem.svg === '<svg><circle r="1"/></svg>', "an emblem kept before the rule is served by the rule, never as it was kept", JSON.stringify(got.company.emblem));

  // S3: the signed token, once the host's two settings are set
  const pair = await webcrypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const other = await webcrypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const jwk = Object.assign(await webcrypto.subtle.exportKey("jwk", pair.publicKey), { kid: "key-1" });
  const b64 = (v) => Buffer.from(typeof v === "string" ? v : JSON.stringify(v)).toString("base64url");
  const token = async (claims, o) => { o = o || {}; const h = b64(Object.assign({ alg: "RS256", kid: "key-1", typ: "JWT" }, o.head)), p = b64(claims);
    const sig = Buffer.from(await webcrypto.subtle.sign("RSASSA-PKCS1-v1_5", o.key || pair.privateKey, new TextEncoder().encode(h + "." + p))).toString("base64url"); return h + "." + p + "." + (o.sig == null ? sig : o.sig); };
  const TEAM = "team.signin.example", AUD = "a".repeat(64), sec = Math.floor(Date.now() / 1000), good = { aud: [AUD], iss: "https://" + TEAM, exp: sec + 600, nbf: sec - 5, iat: sec - 5, email: "Ed@Example.com" };
  let asked = 0; const realFetch = globalThis.fetch;
  globalThis.fetch = async (u) => { asked++; return String(u) === "https://" + TEAM + "/cdn-cgi/access/certs" ? new Response(JSON.stringify({ keys: [jwk] }), { status: 200 }) : new Response("", { status: 404 }); };
  const envW = { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD }, req = (tok, email) => { const h = {}; if (tok) h["cf-access-jwt-assertion"] = tok; if (email) h["cf-access-authenticated-user-email"] = email; return new Request("https://app.example/api/store", { headers: h }); };
  const w0 = await who(req("", "anyone@example.com"), {});
  check(w0.set === false && w0.by === "anyone@example.com", "until the host's two settings are set the address is taken from the header, as before");
  const w1 = await who(req(await token(good), "someone@else.example"), envW);
  check(w1.set === true && w1.by === "Ed@Example.com", "a sound token says who is asking, whatever the header says", JSON.stringify(w1));
  const refused = [
    ["no token, only the header", req("", "ed@example.com")],
    ["a token signed with another key", req(await token(good, { key: other.privateKey }))],
    ["a token with no signature", req(await token(good, { sig: "" }))],
    ["a token that names no way of signing", req(await token(good, { head: { alg: "none" }, sig: "" }))],
    ["a token signed with a shared word", req(await token(good, { head: { alg: "HS256" } }))],
    ["a token for another application", req(await token(Object.assign({}, good, { aud: ["b".repeat(64)] })))],
    ["a token from another sign-in", req(await token(Object.assign({}, good, { iss: "https://other.signin.example" })))],
    ["a token that has run out", req(await token(Object.assign({}, good, { exp: sec - 10 })))],
    ["a token with no end", req(await token(Object.assign({}, good, { exp: undefined })))],
    ["a token not yet in force", req(await token(Object.assign({}, good, { nbf: sec + 3600 })))],
    ["a token that names no person", req(await token(Object.assign({}, good, { email: undefined, common_name: "a service" })))],
    ["a token under a key the sign-in does not have", req(await token(good, { head: { kid: "key-9" } }))],
    ["words that are no token", req("a.b.c")], ["a token changed after signing", req((await token(good)).replace(/\.([^.]+)\./, (m, p) => "." + b64(Object.assign({}, good, { email: "other@example.com" })) + "."))],
  ];
  const res = []; for (const [name, r] of refused) { const w = await who(r, envW); if (!(w.set === true && w.by === "" && w.why)) res.push(name); }
  check(!res.length, "refused in words: " + refused.map((r) => r[0]).join("; "), res.join("; "));
  const wb = await who(req(await token(good)), { ACCESS_TEAM_DOMAIN: TEAM });
  check(wb.set === true && wb.by === "", "one setting without the other refuses: it is never read as not set");
  const envT = Object.assign({ DTC_STORE: kvOf() }, envW), st = async (r) => { const x = await onRequest({ request: r, env: envT }); return { status: x.status, j: await x.json() }; };
  const s1 = await st(req("", "ed@example.com")), s2 = await st(req(await token(good), "x@example.com")), s3 = await st(new Request("https://app.example/api/store?company=settings", { headers: { "cf-access-authenticated-user-email": "ed@example.com" } }));
  check(s1.status === 401 && s1.j.ok === false && !("actions" in s1.j) && s3.status === 401 && s2.status === 200 && s2.j.you === "Ed@Example.com", "with the settings set the store reads and writes nothing without a sound token, and names the token's person");
  // roles that cannot be read: until the settings are set a save is taken as before; once set, every save is refused in words, reads answered
  const save = async (env, q, body, tok, email) => { const h = { "content-type": "application/json" }; if (tok) h["cf-access-jwt-assertion"] = tok; if (email) h["cf-access-authenticated-user-email"] = email;
    const x = await onRequest({ request: new Request("https://app.example/api/store" + q, { method: body ? "POST" : "GET", headers: h, body: body ? JSON.stringify(body) : undefined }), env }); return { status: x.status, j: await x.json() }; };
  const noRoles = { fetch: async () => new Response("", { status: 404 }) }, tk = await token(good);
  const envOpen = { DTC_STORE: kvOf(), ASSETS: noRoles }, envShut = Object.assign({ DTC_STORE: kvOf(), ASSETS: noRoles }, envW);
  const o1 = await save(envOpen, "", { actions: [{ id: "open0001", text: "As before" }] }, "", "ed@example.com"), o2 = await save(envOpen, "?company=settings", { names: { name: "N" } }, "", "ed@example.com");
  check(o1.status === 200 && o2.status === 200, "until the host's two settings are set, roles that cannot be read refuse nobody, as before");
  const r1 = await save(envShut, "", { actions: [{ id: "shut0001", text: "x" }] }, tk), r2 = await save(envShut, "?company=settings", { names: { name: "N" } }, tk), r3 = await save(envShut, "?templates=save", { templates: [] }, tk), r4 = await save(envShut, "", null, tk);
  const r5 = await onRequest({ request: new Request("https://app.example/api/store?company=template&at=abc123&part=0", { method: "POST", headers: { "cf-access-jwt-assertion": tk }, body: new Uint8Array([1, 2, 3]) }), env: envShut });
  check([r1, r2, r3].every((x) => x.status === 503 && /roles/.test(x.j.why)) && r5.status === 503 && r4.status === 200 && r4.j.actions.length === 0, "once they are set, roles that cannot be read refuse every save in words (actions, settings, templates, a file's part); reads are answered", [r1.status, r2.status, r3.status, r5.status, r4.status].join(" "));
  // ---- roles by the company's directory groups (step SC-sign): the role from the verified token's groups, never a list of people
  {
    const H = (t) => webcrypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then((b) => Buffer.from(b).toString("hex"));
    const RG = { by: "groups", on: true, claim: "groups", groups: { [await H("studio editors")]: "editor", [await H("studio readers")]: "viewer" } };
    const assets = (doc) => ({ fetch: async () => new Response(JSON.stringify(doc), { status: 200, headers: { "content-type": "application/json" } }) });
    const envG = Object.assign({ DTC_STORE: kvOf(), ASSETS: assets(RG) }, envW), envGopen = { DTC_STORE: kvOf(), ASSETS: assets(RG) };
    const tEd = await token(Object.assign({}, good, { email: "ed@example.com", groups: ["Studio Editors", "Other team"] }));
    const tVw = await token(Object.assign({}, good, { email: "vi@example.com", groups: ["studio readers"] }));
    const tNone = await token(Object.assign({}, good, { email: "no@example.com", groups: ["Somewhere Else"] }));
    const tNo = await token(Object.assign({}, good, { email: "nog@example.com" }));
    const tCustom = await token(Object.assign({}, good, { email: "cu@example.com", custom: { groups: [{ name: "Studio Editors", id: "g-1" }] } }));
    const tOne = await token(Object.assign({}, good, { email: "one@example.com", groups: "STUDIO EDITORS" }));
    const body = { actions: [{ id: "grp00001", text: "By group" }] };
    const sEd = await save(envG, "", body, tEd), sVw = await save(envG, "", body, tVw), sNone = await save(envG, "", body, tNone), sNo = await save(envG, "", body, tNo);
    check(sEd.status === 200 && sEd.j.actions.some((a) => a.id === "grp00001") && sVw.status === 403 && /editor/.test(sVw.j.why), "by group: an editor's save is kept, a viewer's refused in words", [sEd.status, sVw.status].join(" "));
    check(sNone.status === 403 && sNo.status === 403, "a token with no known group, or with no groups at all, is a viewer: its save is refused", [sNone.status, sNo.status].join(" "));
    const sCu = await save(envG, "?company=settings", { names: { name: "G" } }, tCustom), sOne = await save(envG, "?templates=save", { templates: [] }, tOne), sVwT = await save(envG, "?templates=save", { templates: [] }, tVw);
    check(sCu.status === 200 && sOne.status === 200 && sVwT.status === 403, "the groups are read under `custom` too, as objects by name, or as one text, in any case; every save is held to the same rule", [sCu.status, sOne.status, sVwT.status].join(" "));
    const sHdr = await save(envGopen, "", body, "", "ed@example.com");
    check(sHdr.status === 503 && /signed token/.test(sHdr.j.why), "with groups and the host's two settings not set, no header makes an editor: every save is refused in words", sHdr.status + " " + (sHdr.j.why || ""));
    const q = async (env, tok, email) => { const h = {}; if (tok) h["cf-access-jwt-assertion"] = tok; if (email) h["cf-access-authenticated-user-email"] = email;
      const x = await onRequest({ request: new Request("https://app.example/api/store?who=1", { headers: h }), env }); return { status: x.status, j: await x.json() }; };
    const qEd = await q(envG, tEd), qVw = await q(envG, tVw), qNone = await q(envG, tNone), qBad = await q(envG, "", "ed@example.com"), qHdr = await q(envGopen, "", "ed@example.com");
    check(qEd.j.role === "editor" && qEd.j.you === "ed@example.com" && qEd.j.by === "groups" && qVw.j.role === "viewer" && qNone.j.role === "viewer" && qBad.status === 401 && qHdr.j.role === "viewer",
      "the page asks who it is (?who=1) and gets its own role alone, by the same rule", JSON.stringify([qEd.j, qVw.j, qNone.j, qBad.status, qHdr.j]));
    check(!/groups"?:\s*\{|studio/i.test(JSON.stringify([qEd.j, qVw.j])) && Object.keys(qEd.j).sort().join() === "by,ok,role,you", "its answer holds no list and no group's name");
    const qNoKv = await q(Object.assign({ ASSETS: assets(RG) }, envW), tEd);
    check(qNoKv.j.role === "editor", "the question is answered without a store bound");
    // the fallback: no groups set, the lists of roles.json exactly as before (the page's block, SHA-256 of each address)
    const RL = { on: true, editors: [await H("ed@example.com")], viewers: [await H("vi@example.com")], others: "viewer" };
    const envL = Object.assign({ DTC_STORE: kvOf(), ASSETS: assets(RL) }, envW);
    const lEd = await save(envL, "", body, tEd), lVw = await save(envL, "", body, tVw), lQ = await q(envL, tEd), lQv = await q(envL, tNone);
    check(lEd.status === 200 && lVw.status === 403 && lQ.j.role === "editor" && lQ.j.by === "lists" && lQv.j.role === "viewer", "without groups the lists decide, as before (a token's groups mean nothing there)");
    check(await roleOf(null, { set: false, by: "x@example.com" }) === "editor" && await roleOf({ editors: [], viewers: [] }, { set: true, by: "x@example.com" }) === "editor" && await roleOf(RG, { set: false, by: "ed@example.com", claims: { groups: ["Studio Editors"] } }) === "viewer",
      "roleOf: no roles or empty lists, everyone an editor as before; groups without a verified token, a viewer");
  }
  check(asked <= 3, "the sign-in's keys are asked for once and kept (" + asked + " requests)");
  globalThis.fetch = realFetch;
}
// ---- the objects (step SC-store with DM1): a stand-in for the host's per-object store and its file store ----
{
  const { run, KINDS, joinDoc } = await import("../objects/rules.js");
  // an object: ordered keys, list({ prefix, reverse, limit, end }) as the host's, and calls one after the other as the host runs them
  const objectOf = () => { const m = new Map(), st = { get: async (k) => (m.has(k) ? JSON.parse(JSON.stringify(m.get(k))) : undefined), put: async (k, v) => { m.set(k, JSON.parse(JSON.stringify(v))); }, delete: async (k) => { m.delete(k); },
    list: async (o) => { let ks = [...m.keys()].filter((k) => k.indexOf(o.prefix || "") === 0).sort(); if (o.end) ks = ks.filter((k) => k < o.end); if (o.reverse) ks.reverse(); if (o.limit) ks = ks.slice(0, o.limit); return new Map(ks.map((k) => [k, m.get(k)])); } };
    let q = Promise.resolve(); return { m, fetch: (url, init) => { const op = new URL(url).pathname.slice(1), body = JSON.parse(init.body); const r = q.then(async () => { await new Promise((ok) => setTimeout(ok, Math.random() * 3)); return new Response(JSON.stringify(await run(st, op, body))); }); q = r.then(() => {}, () => {}); return r; } }; };
  const objs = new Map(), files = new Map();
  const ns = { idFromName: (n) => n, get: (n) => { if (!objs.has(n)) objs.set(n, objectOf()); return objs.get(n); } };
  const R2 = { get: async (k) => (files.has(k) ? { body: files.get(k).buf, httpMetadata: { contentType: files.get(k).type } } : null), put: async (k, buf, o) => { files.set(k, { buf, type: o.httpMetadata.contentType }); },
    list: async (o) => ({ objects: [...files.keys()].filter((k) => k.indexOf(o.prefix || "") === 0).map((key) => ({ key })) }), delete: async (k) => { files.delete(k); } };
  const envO = { DTC_STORE: kvOf(), STORE_OBJECTS: ns, STORE_FILES: R2 };
  const call = async (env, method, q, body, email, ctype) => { const h = {}; if (email) h["cf-access-authenticated-user-email"] = email; if (body) h["content-type"] = ctype || "application/json";
    const r = await onRequest({ request: new Request("https://app.example/api/store" + q, { method, headers: h, body: body ? (ctype ? body : JSON.stringify(body)) : undefined }), env }); const t = r.headers.get("content-type") || ""; return { status: r.status, j: /json/.test(t) ? await r.json() : null, res: r }; };
  const at = (n) => "2026-03-01T10:00:" + String(n).padStart(2, "0") + ".000Z";
  // no binding: today's key, unchanged (the one key answers, a person's work stays in the browser)
  let x = await call({ DTC_STORE: kvOf() }, "GET", "?mine=boards", null, "a@example.com");
  check(x.j.mine === false, "with no object binding a person's own work is answered as not kept here");
  // two saves at once are both kept
  const two = await Promise.all([call(envO, "POST", "", { actions: [{ id: "oba00001", text: "One", ch: at(1) }] }, "a@example.com"), call(envO, "POST", "", { actions: [{ id: "obb00002", text: "Two", ch: at(2) }] }, "b@example.com")]);
  x = await call(envO, "GET", "", null, "a@example.com");
  check(two.every((t) => t.status === 200) && x.j.objects === true && x.j.actions.length === 2, "two saves at once to the company's object are both kept");
  // the same action saved from two browsers: the later change stays, and a removal stays removed
  await call(envO, "POST", "", { actions: [{ id: "oba00001", text: "One, later", ch: at(5) }] }, "b@example.com");
  await call(envO, "POST", "", { actions: [{ id: "oba00001", text: "One, older", ch: at(3) }] }, "a@example.com");
  x = await call(envO, "GET", "", null, "a@example.com");
  check(x.j.actions.find((a) => a.id === "oba00001").text === "One, later" && x.j.actions.find((a) => a.id === "oba00001").by === "b@example.com", "of two forms the later stays and says who made it");
  await call(envO, "POST", "", { gone: { obb00002: at(9) }, actions: [{ id: "obb00002", text: "Two", ch: at(2) }] }, "a@example.com");
  x = await call(envO, "GET", "", null, "a@example.com");
  check(x.j.actions.length === 1 && x.j.gone.obb00002, "what was removed stays removed, also when another browser still sends it");
  // changes only: a read after the last stamp holds only what changed since
  const stamp1 = x.j.at;
  await new Promise((ok) => setTimeout(ok, 5));
  await call(envO, "POST", "", { actions: [{ id: "obc00003", text: "Three", ch: new Date().toISOString() }] }, "a@example.com");
  x = await call(envO, "GET", "?since=" + encodeURIComponent(stamp1), null, "b@example.com");
  check(x.j.delta === true && x.j.actions.length === 1 && x.j.actions[0].id === "obc00003" && Object.keys(x.j.gone).length === 0, "a read since a stamp answers only what changed since");
  const writes = [...objs.get("company").m.keys()].length; await call(envO, "GET", "?since=" + encodeURIComponent(x.j.at), null, "b@example.com"); await call(envO, "GET", "?since=" + encodeURIComponent(x.j.at), null, "b@example.com");
  check([...objs.get("company").m.keys()].length === writes, "a return with nothing changed is a read, never a write");
  // paging: the latest 300 shown, the rest kept
  const many = []; for (let i = 0; i < 320; i++) many.push({ id: "pg" + String(i).padStart(5, "0"), text: "Row " + i, ch: new Date(Date.UTC(2026, 3, 1, 0, 0, 0) + i * 1000).toISOString() });
  for (let i = 0; i < many.length; i += 100) await call(envO, "POST", "", { actions: many.slice(i, i + 100) }, "a@example.com");
  x = await call(envO, "GET", "", null, "a@example.com");
  check(x.j.actions.length === 300 && x.j.more === true && x.j.actions[0].id === "obc00003" && x.j.actions[1].id === "pg00319", "the latest 300 are shown and the rest is kept (more)");
  const olderThan = x.j.actions[299].ch, p2 = await call(envO, "GET", "?before=" + encodeURIComponent(olderThan), null, "a@example.com");
  check(p2.j.actions.length >= 20 && p2.j.actions.every((a) => a.ch < olderThan) && !p2.j.actions.some((a) => a.id === "pg00319") && p2.j.actions.some((a) => a.id === "pg00000"), "the older rows page back by `before`, none lost", p2.j.actions.length);
  // actions of the very same millisecond across a page's edge (step FX16): the place to go on from is the action itself, its stamp with its id
  { const J = JSON.stringify, was = [...objs.entries()]; objs.clear(); const same = at(12), ids = []; for (let i = 0; i < 620; i++) ids.push("eq" + String(i).padStart(5, "0"));
    for (let i = 0; i < ids.length; i += 100) await call(envO, "POST", "", { actions: ids.slice(i, i + 100).map((id) => ({ id, text: "Same time", ch: same })) }, "a@example.com");
    const seen = [], sizes = []; let from = "", more = true; while (more && sizes.length < 9) { const r = await call(envO, "GET", from ? "?before=" + encodeURIComponent(from) : "", null, "a@example.com"), l = r.j.actions; sizes.push(l.length); l.forEach((a) => seen.push(a.id)); more = r.j.more; if (l.length) from = l[l.length - 1].ch + "|" + l[l.length - 1].id; }
    check(seen.length === 620 && new Set(seen).size === 620 && J(sizes) === J([300, 300, 20]), "620 actions of the very same millisecond page back whole, each once: none is skipped at a page's edge", J([seen.length, new Set(seen).size, sizes]));
    const plain = await call(envO, "GET", "?before=" + encodeURIComponent(at(13)), null, "a@example.com"), at0 = await call(envO, "GET", "?before=" + encodeURIComponent(same), null, "a@example.com"), odd = await call(envO, "GET", "?before=" + encodeURIComponent(same + "|<b>"), null, "a@example.com");
    check(plain.j.actions.length === 300 && plain.j.more && at0.j.actions.length === 0 && odd.status === 200 && odd.j.actions.length === 300, "the plain stamp an older page sends is answered as before; a place that cannot be read asks for the latest", J([plain.j.actions.length, at0.j.actions.length, odd.j.actions.length]));
    objs.clear(); was.forEach(([k, v]) => objs.set(k, v)); }
  // the trail is split: a shared change in the company's, anything else in the person's own
  await call(envO, "POST", "", { trail: [{ at: at(20), what: "Actions and decisions changed", page: "x" }, { at: at(21), what: "Opened a page", page: "y" }] }, "a@example.com");
  x = await call(envO, "GET", "", null, "a@example.com"); const xb = await call(envO, "GET", "", null, "b@example.com");
  check(x.j.trail.some((t) => /Opened a page/.test(t.what)) && !xb.j.trail.some((t) => /Opened a page/.test(t.what)) && xb.j.trail.some((t) => /Actions and decisions/.test(t.what)), "the trail splits: a person's own lines stay theirs, the company's holds the shared ones");
  // a person's own work: kept, apart from another's, joined when another device saved first
  let put = await call(envO, "POST", "?mine=boards", { v: { "p|c": { p: { a: "b" }, at: "2026-01-01" } }, base: "" }, "a@example.com");
  let got = await call(envO, "GET", "?mine=boards", null, "a@example.com"), other = await call(envO, "GET", "?mine=boards", null, "b@example.com");
  check(put.j.ok && got.j.v["p|c"].p.a === "b" && other.j.v === null, "a person's own work is kept in their object, and another person's object is empty");
  const stale = await call(envO, "POST", "?mine=boards", { v: { "q|d": { p: { c: "d" }, at: "2026-01-02" } }, base: "" }, "a@example.com");
  got = await call(envO, "GET", "?mine=boards", null, "a@example.com");
  check(stale.j.joined === true && got.j.v["p|c"] && got.j.v["q|d"], "a save from a device that had not seen the last is joined with it, nothing lost");
  const big = await call(envO, "POST", "?mine=plans", { v: { text: "x".repeat(450000) } }, "a@example.com"); const bigGot = await call(envO, "GET", "?mine=plans", null, "a@example.com");
  check(big.j.ok && bigGot.j.v.text.length === 450000, "a document larger than one part is kept whole (in parts) and read back whole");
  const st2 = await call(envO, "GET", "?mine=stamps", null, "a@example.com");
  check(st2.j.stamps.boards && st2.j.stamps.plans && !st2.j.stamps.sources, "the stamps say when each kind was kept");
  const bad1 = await call(envO, "POST", "?mine=secrets", { v: {} }, "a@example.com");
  check(bad1.status === 400, "a kind that is not listed is refused");
  check((await call(envO, "POST", "?mine=boards", { v: {} }, "x@example.com", null)).status === 200 && (await call(envO, "POST", "?mine=boards", { v: {} }, "x@example.com", null)).j.ok, "a person without a role to save the company's lists still keeps their own work");
  // pictures by key
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const pp = await call(envO, "POST", "?pic=cover-1.png", png, "a@example.com", "image/png"), pg = await call(envO, "GET", "?pic=cover-1.png", null, "a@example.com"), pno = await call(envO, "GET", "?pic=cover-1.png", null, "b@example.com");
  check(pp.j.ok && pg.status === 200 && pg.res.headers.get("content-type") === "image/png" && pno.status === 404, "a picture is kept by key under the person, and another person cannot read it");
  const psvg = await call(envO, "POST", "?pic=a.svg", png, "a@example.com", "image/svg+xml");
  check(psvg.status === 415, "only a raster picture is kept in the file store");
  const pnofiles = await call({ DTC_STORE: kvOf(), STORE_OBJECTS: ns }, "GET", "?pic=a.png", null, "a@example.com");
  check(pnofiles.j.file === false, "with no file store bound a picture is said to stay in the browser");
  // a dashboard's files (step DRV2): the index is a kind of its own; its description and figures are the person's files in parts
  check(KINDS.indexOf("dashboards") >= 0, "dashboards are a kind of a person's object");
  const sz = await call(envO, "GET", "?mine=stamps", null, "a@example.com");
  check(sz.j.files && sz.j.files.part === 8000000 && sz.j.files.parts === 64 && sz.j.files.part * sz.j.files.parts > 300000000, "the stamps say a file's part and how many parts: far more than a data set of 200,000 rows packed", JSON.stringify(sz.j.files));
  const fp = (i, n) => { const b = new Uint8Array(n); for (let k = 0; k < n; k++) b[k] = (k * 13 + i) % 251; return b; };
  const f0 = await call(envO, "POST", "?file=r-abcd1234&part=0", fp(0, 8000000), "a@example.com", "application/octet-stream"), f1 = await call(envO, "POST", "?file=r-abcd1234&part=1", fp(1, 1000), "a@example.com", "application/octet-stream");
  const g0 = await call(envO, "GET", "?file=r-abcd1234&part=0", null, "a@example.com"), g1 = await call(envO, "GET", "?file=r-abcd1234&part=1", null, "a@example.com"), gb = await call(envO, "GET", "?file=r-abcd1234&part=0", null, "b@example.com");
  const back0 = new Uint8Array(await g0.res.arrayBuffer()), back1 = new Uint8Array(await g1.res.arrayBuffer());
  check(f0.j.ok && f1.j.ok && back0.length === 8000000 && back0[7999999] === fp(0, 8000000)[7999999] && back1.length === 1000 && gb.status === 404, "a file is kept in parts under the person, read back byte for byte, and another person cannot read it");
  const over = await call(envO, "POST", "?file=r-abcd1234&part=2", new Uint8Array(8000001), "a@example.com", "application/octet-stream"), badKey = await call(envO, "POST", "?file=../x&part=0", fp(0, 4), "a@example.com", "application/octet-stream"), badPart = await call(envO, "POST", "?file=r-abcd1234&part=64", fp(0, 4), "a@example.com", "application/octet-stream");
  check(over.status === 413 && badKey.status === 400 && badPart.status === 400, "a part larger than the store's, a key of another shape and a part past the last are refused in words");
  const k1 = await call(envO, "POST", "?file=r-abcd1234&keep=1", null, "a@example.com"), gone1 = await call(envO, "GET", "?file=r-abcd1234&part=1", null, "a@example.com"), still0 = await call(envO, "GET", "?file=r-abcd1234&part=0", null, "a@example.com");
  const k0 = await call(envO, "POST", "?file=r-abcd1234&keep=0", null, "a@example.com"), gone0 = await call(envO, "GET", "?file=r-abcd1234&part=0", null, "a@example.com");
  check(k1.j.ok && gone1.status === 404 && still0.status === 200 && k0.j.ok && gone0.status === 404, "the parts past a new count are removed, and keep=0 removes the file");
  const nf = await call({ DTC_STORE: kvOf(), STORE_OBJECTS: ns }, "GET", "?mine=stamps", null, "a@example.com"), nf2 = await call({ DTC_STORE: kvOf(), STORE_OBJECTS: ns }, "GET", "?file=r-abcd1234&part=0", null, "a@example.com");
  // tables made before step TE1d (per cent the spreadsheet way) come back from a person's work as they were sent, marked or not, so the
  // page's one cleaner reads each once: what they show is what they showed
  {
    const { load } = await import("./check-canvas.mjs"), { BEFORE, differs, money } = await import("./percent-before.mjs"), C = load(), T1 = JSON.stringify, sent = { old: BEFORE.map((x) => x.q), now: money(() => BEFORE.map((x) => C.table(x.q))) };
    await call(envO, "POST", "?mine=plans", { v: sent }, "pc@example.com"); const back = ((await call(envO, "GET", "?mine=plans", null, "pc@example.com")).j || {}).v || { old: [], now: [] };
    const off = BEFORE.filter((x, i) => !back.old[i] || differs(C, x, back.old[i]).length || differs(C, x, back.now[i]).length || T1(C.table(back.now[i])) !== T1(sent.now[i]) || back.now[i].pc !== 1).map((x) => x.name);
    check(back.old.length === BEFORE.length && !off.length, "TE1d: each of the " + BEFORE.length + " tables kept before, through the shared store as it was kept and as it is read now, shows what it showed", off.join(", "));
  }
  // the newer ways to write a figure (step TE3b): the store holds no table's cleaner, so a person's table comes back as it was sent; a look's own two angles are its copy's too
  {
    const { load } = await import("./check-canvas.mjs"), C = load(), T1 = JSON.stringify, T0 = C.table({ pc: 1, head: 1, rows: [["a", "b", "c", "d", "e", "f"].map((t) => ({ t })), [{ t: "-5", nf: { k: "acc", d: 2, th: 0, cur: "EUR" } }, { t: "00123", nf: { k: "text" } }, { t: "12345", nf: { k: "sci", d: 3 } }, { t: "1 1/2", nf: { k: "frac", p: "8" } }, { t: "26:30", nf: { k: "dur", p: "s" } }, { t: "3", nf: { k: "own", pre: "Q", suf: " kg", d: 1 }, f: { ind: 2, dir: "u45" } }]] });
    await call(envO, "POST", "?mine=plans", { v: { t: T0 } }, "te3b@example.com"); const back = (((await call(envO, "GET", "?mine=plans", null, "te3b@example.com")).j || {}).v || {}).t;
    check(T1(back) === T1(T0) && T1(C.table(back)) === T1(T0), "TE3b: a table with each newer form, an indent and words at an angle comes back from the shared store as it was sent", T1(back));
  }
  check(nf.j.files === false && nf2.j.file === false, "with no file store bound the stamps say no files and a file is said to stay in the browser");
  const wrong = await onRequest({ request: new Request("https://app.example/api/store?mine=boards", { method: "POST", headers: { "cf-access-authenticated-user-email": "a@example.com", origin: "https://elsewhere.example" }, body: "{}" }), env: envO });
  check(wrong.status === 403, "another site cannot write a person's work");
  // the one key's lists carried into the objects once, the first time they are bound
  { const objs2 = new Map(), ns2 = { idFromName: (n) => n, get: (n) => { if (!objs2.has(n)) objs2.set(n, objectOf()); return objs2.get(n); } }, kv2 = kvOf();
    await call({ DTC_STORE: kv2 }, "POST", "", { actions: [{ id: "seed0001", text: "Kept in the key", ch: at(1) }], trail: [{ at: at(2), what: "Actions and decisions changed", page: "x" }, { at: at(3), what: "Opened a page", page: "y" }] }, "a@example.com");
    const envS2 = { DTC_STORE: kv2, STORE_OBJECTS: ns2 }, s1 = await call(envS2, "GET", "", null, "a@example.com"), s2 = await call(envS2, "GET", "", null, "b@example.com");
    check(s1.j.objects && s1.j.actions.some((a) => a.id === "seed0001") && s1.j.trail.some((t) => /Opened a page/.test(t.what)) && !s2.j.trail.some((t) => /Opened a page/.test(t.what)) && s2.j.trail.some((t) => /Actions and decisions/.test(t.what)), "what the one key held is carried into the objects once: actions to the company, own lines to their person");
    const n0 = [...objs2.get("company").m.keys()].length; await call(envS2, "GET", "", null, "a@example.com");
    check([...objs2.get("company").m.keys()].length === n0, "the carry is done once"); }
  // a fresh store's first moment (step FX18): twenty calls together, on a key-value store that takes one write a second to a key as the host does
  { const objs3 = new Map(), ns3 = { idFromName: (n) => n, get: (n) => { if (!objs3.has(n)) objs3.set(n, objectOf()); return objs3.get(n); } }, kv3 = kvOf(), put3 = kv3.put, wrote = {}; let no = 0;
    await kv3.put("shared-v1", JSON.stringify({ actions: [{ id: "seed0002", text: "Kept in the key", ch: at(1) }], gone: {}, trail: [] }));
    kv3.put = async (k, v) => { if (wrote[k]) { no++; throw new Error("KV PUT failed: 429 Too Many Requests"); } wrote[k] = 1; return put3(k, v); };
    const r3 = await Promise.all(Array.from({ length: 20 }, (_, i) => call({ DTC_STORE: kv3, STORE_OBJECTS: ns3 }, "POST", "", { actions: [{ id: "burst" + (100 + i), text: "First", ch: at(5) }] }, "a@example.com").catch((e) => ({ status: 500, j: {} }))));
    const g3 = await call({ DTC_STORE: kv3, STORE_OBJECTS: ns3 }, "GET", "", null, "b@example.com").catch(() => ({ j: { actions: [] } }));
    check(no > 0 && r3.every((r) => r.status === 200) && g3.j.actions.length === 21 && g3.j.actions.some((a) => a.id === "seed0002"), "a fresh store's first burst: every call answered though the host refuses the mark's second write, every action kept", no + " refused, " + r3.filter((r) => r.status !== 200).length + " not answered"); }
  check(JSON.stringify(joinDoc([{ id: "1", t: "a" }], [{ id: "2", t: "b" }, { id: "1", t: "c" }])) === '[{"id":"1","t":"c"},{"id":"2","t":"b"}]' && KINDS.length >= 5, "lists of things with an id are joined by id");
}
// a page of another address (step SEC2): nothing of the store answers it, a read neither; the page's own, a typed address and the tile
// on a website (whose page is the app's own address, its requests the app's own) are answered as before
{
  const envF = { DTC_STORE: kvOf() }, at = (h, method) => onRequest({ request: new Request("https://app.example/api/store" + (method === "WHO" ? "?who=1" : ""), { method: method === "WHO" ? "GET" : method || "GET", headers: Object.assign({ "cf-access-authenticated-user-email": "a@example.com" }, h) }), env: envF }).then(async (r) => [r.status, (await r.json()).why || ""]);
  const own = await at({ "sec-fetch-site": "same-origin" }), typed = await at({ "sec-fetch-site": "none" }), mine = await at({ origin: "https://app.example", "sec-fetch-site": "same-origin" });
  const other = await at({ origin: "https://elsewhere.example" }), cross = await at({ "sec-fetch-site": "cross-site" }), sib = await at({ "sec-fetch-site": "same-site" }), nul = await at({ origin: "null" }), whoX = await at({ "sec-fetch-site": "cross-site" }, "WHO");
  check(own[0] === 200 && typed[0] === 200 && mine[0] === 200, "the page's own requests and an address typed are answered", [own, typed, mine].map((x) => x[0]).join(","));
  check([other, cross, sib, nul, whoX].every((x) => x[0] === 403 && /Another site cannot read here/.test(x[1])), "a read from another address (another site, a preview of another branch, a locked frame, who am I) is refused in words", [other, cross, sib, nul, whoX].map((x) => x[0]).join(","));
  check(foreign(new Request("https://app.example/api/store", { method: "POST", headers: { origin: "https://elsewhere.example" } })) && !foreign(new Request("https://app.example/api/store")), "one rule says it (`foreign`)");
}
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
