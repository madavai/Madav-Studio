// The assistant at the web address against stand-ins for Cloudflare and the API: node tools/check-assist.mjs
// Nothing is sent anywhere: `fetch` is replaced, and the assets are read from the built site/ folder.
import { onRequest, spec, messages, editor, MODEL, meter, perDay, PER_DAY, FULL } from "../functions/api/assist.js";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import vm from "node:vm";
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const built = JSON.parse(readFileSync(new URL("../site/assistant.json", import.meta.url), "utf8"));
const source = JSON.parse(readFileSync(new URL("../templates/assistant.json", import.meta.url), "utf8"));
const sha = (t) => createHash("sha256").update(t).digest("hex");
const assets = (roles, sp) => ({ fetch: async (u) => { const p = new URL(u).pathname; const o = p === "/roles.json" ? roles : p === "/assistant.json" ? sp : null; return o ? new Response(JSON.stringify(o), { status: 200 }) : new Response("", { status: 404 }); } });
let sentToApi = null, answer = null;
globalThis.fetch = async (url, init) => { sentToApi = { url: String(url), init, body: JSON.parse(init.body) }; return answer(); };
const ask = async (env, method, body, email, origin) => {
  const h = { "content-type": "application/json" }; if (email) h["cf-access-authenticated-user-email"] = email; if (origin) h.origin = origin;
  const r = await onRequest({ request: new Request("https://app.example/api/assist", { method, headers: h, body: body == null ? undefined : typeof body === "string" ? body : JSON.stringify(body) }), env });
  return { status: r.status, j: await r.json() };
};
const KEY = "a-stand-in-not-a-key";
check(built.system && built.tools && JSON.stringify(built.tools) === JSON.stringify(source.tools) && JSON.stringify(built.system) === JSON.stringify(source.system), "the build writes what the assistant is told and its tools as templates/assistant.json says them");
let a = await ask({ ASSETS: assets(null, built) }, "GET");
check(a.j.kind === "portal.assist" && a.j.on === false && /switched off/.test(a.j.why), "without the owner's key it is off and says so");
a = await ask({ ASSETS: assets(null, built) }, "POST", { messages: [{ role: "user", content: "Hello" }] });
check(a.status === 503 && /switched off/.test(a.j.error), "without the key nothing is asked");
const env = { ANTHROPIC_API_KEY: KEY, ASSETS: assets({ editors: [], viewers: [], others: "editor" }, built) };
a = await ask(env, "GET", null, "one@example.com");
check(a.j.on === true, "with the key it is on");
answer = () => new Response(JSON.stringify({ type: "message", model: "a-model", stop_reason: "tool_use", content: [{ type: "thinking", thinking: "", signature: "sig" }, { type: "text", text: "Let me look." }, { type: "tool_use", id: "toolu_1", name: "read_page", input: {} }] }), { status: 200 });
a = await ask(env, "POST", { messages: [{ role: "user", content: "What stands out?" }] }, "one@example.com");
check(a.status === 200 && a.j.stop_reason === "tool_use" && a.j.content.length === 3 && a.j.content[0].type === "thinking", "the answer comes back whole, its thinking block with it");
const b = sentToApi.body, hd = sentToApi.init.headers;
check(sentToApi.url === "https://api.anthropic.com/v1/messages" && hd["x-api-key"] === KEY && hd["anthropic-version"] && /server-side-fallback-2026-07-01/.test(hd["anthropic-beta"]), "it asks the API with the owner's key, the version and the fallback's header");
check(typeof MODEL === "string" && /^claude-/.test(MODEL) && b.model === MODEL && b.fallbacks === "default" && b.max_tokens > 0 && b.thinking && b.thinking.block_binding && b.thinking.block_binding.prefix_mismatch_behavior === "drop_block", "the request names the model, the server's fallback and how a thinking block that no longer fits is kept out");
check(b.system === source.system.join("\n").trim() && b.tools.map((t) => t.name).join() === source.tools.map((t) => t.name).join() && !("temperature" in b) && !("tool_choice" in b), "what the assistant is told and its tools are the file's; no sampling or forced tool");
const turn = [{ role: "user", content: "What stands out?" }, { role: "assistant", content: a.j.content }, { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "{\"tiles\":[]}" }] }];
answer = () => new Response(JSON.stringify({ type: "message", model: "a-model", stop_reason: "end_turn", content: [{ type: "text", text: "Nothing yet." }] }), { status: 200 });
a = await ask(env, "POST", { messages: turn }, "one@example.com");
check(a.status === 200 && JSON.stringify(sentToApi.body.messages[1].content) === JSON.stringify(turn[1].content), "a tool's answer goes on, and the assistant's turn is passed back unchanged");
a = await ask(env, "POST", { messages: [{ role: "user", content: "x" }, { role: "assistant", content: [{ type: "tool_use", id: "t", name: "delete_everything", input: {} }] }, { role: "user", content: [{ type: "tool_result", tool_use_id: "t", content: "" }] }] }, "one@example.com");
check(a.status === 400 && /not known/.test(a.j.error), "a tool it does not have is refused");
a = await ask(env, "POST", { messages: [{ role: "user", content: [{ type: "image", source: {} }] }] }, "one@example.com");
check(a.status === 400, "a kind of block not taken here is refused");
a = await ask(env, "POST", { messages: [{ role: "assistant", content: "I start" }] }, "one@example.com");
check(a.status === 400, "a conversation must start and end with what the person said");
a = await ask(env, "POST", "not json", "one@example.com");
check(a.status === 400, "what cannot be read is refused in words");
a = await ask(env, "POST", { messages: [{ role: "user", content: "x" }] }, "one@example.com", "https://elsewhere.example");
check(a.status === 403, "another site cannot ask");
const envR = { ANTHROPIC_API_KEY: KEY, ASSETS: assets({ editors: [sha("ed@example.com")], viewers: [sha("vi@example.com")], others: "viewer" }, built) };
a = await ask(envR, "GET", null, "vi@example.com");
check(a.j.on === false && /editor/.test(a.j.why), "with roles set a viewer is told it is an editor's tool");
a = await ask(envR, "POST", { messages: [{ role: "user", content: "x" }] }, "vi@example.com");
check(a.status === 403, "a viewer cannot ask");
a = await ask(envR, "POST", { messages: [{ role: "user", content: "x" }] }, "ed@example.com");
check(a.status === 200, "an editor can");
answer = () => new Response(JSON.stringify({ type: "error", error: { type: "authentication_error", message: "invalid x-api-key" } }), { status: 401 });
a = await ask(env, "POST", { messages: [{ role: "user", content: "x" }] }, "one@example.com");
check(a.status === 502 && /key/.test(a.j.error) && JSON.stringify(a.j).indexOf(KEY) < 0 && JSON.stringify(a.j).indexOf("x-api-key") < 0, "a refused key is said in words, and the key is never sent back");
answer = () => new Response(JSON.stringify({ type: "error", error: { type: "overloaded_error" } }), { status: 529 });
a = await ask(env, "POST", { messages: [{ role: "user", content: "x" }] }, "one@example.com");
check(a.status === 503 && /busy/.test(a.j.error), "a busy service is said in words");
answer = () => { throw new Error("offline"); };
a = await ask(env, "POST", { messages: [{ role: "user", content: "x" }] }, "one@example.com");
check(a.status === 502 && /reached/.test(a.j.error), "an unreachable service is said in words");
a = await ask({ ANTHROPIC_API_KEY: KEY, ASSETS: assets(null, null) }, "POST", { messages: [{ role: "user", content: "x" }] });
check(a.status === 500, "without the built file nothing is asked");
check(spec({ system: ["x"], tools: [{ name: "Bad Name!", description: "d", input_schema: {} }] }) === null && messages({ messages: [] }, []).why, "an untidy file or an empty conversation gives nothing");
check(await editor(null, "") === true, "with no roles everyone is an editor, as in the page");
// the page's own rule for a description (templates/assist.js, `clean`): run as the page runs it, with nothing of a page around it
const box = { console, JSON, Math, Object, Array, String, Number, Promise, setTimeout, clearTimeout, isFinite };
box.window = box; box.PORTAL = {}; box.addEventListener = () => {}; box.parent = box;
box.document = { getElementById: (id) => id === "as-data" ? { textContent: JSON.stringify({ system: built.system, tools: built.tools, hosts: ["https://madav.example", "http://evil.example", "https://x.example/path", "javascript:alert(1)", "http://localhost:8080"] }) } : null, addEventListener: () => {} };
vm.runInNewContext(readFileSync(new URL("../templates/assist.js", import.meta.url), "utf8"), box);
const AS = box.PORTAL.assist;
check(AS && typeof AS.clean === "function" && typeof AS.draw === "function" && typeof AS.read === "function", "the page's entry point is there: PORTAL.assist with draw, read and clean");
check(JSON.stringify(AS.hosts) === JSON.stringify(["https://madav.example", "http://localhost:8080"]), "only an https origin, or this computer's own, may hold the app and talk to it");
let c = AS.clean("not json");
check(c.why && /JSON/.test(c.why), "what is not JSON is refused in words");
c = AS.clean({ kind: "something-else", make: "deck" });
check(c.why && /not a description/.test(c.why), "another kind of file is refused");
c = AS.clean({ make: "erase", title: "x" });
check(c.why && /deck, dashboard or tile/.test(c.why), "it makes a presentation, a dashboard or a tile, nothing else");
const many = Array.from({ length: 34 }, (_, i) => ({ title: "Slide " + (i + 1), parts: [{ kind: "para", text: "Words" }] }));
c = AS.clean({ make: "deck", title: "Long", slides: many });
check(c.d && c.d.slides.length === 30 && c.left.some((x) => /4 slides beyond the thirtieth/.test(x)), "thirty slides at most, and what is beyond is said");
c = AS.clean(JSON.stringify({ description: { make: "deck", title: "T", look: { ground: "url(javascript:1)", move: "fade" }, slides: [{ title: "One", parts: [{ kind: "chart", title: "Words only", rows: [["Name", "Note"], ["a", "b"]] }, { kind: "script", text: "<script>" }, { kind: "link", to: "https://elsewhere.example" }, { kind: "fig", title: "No value" }, { kind: "para", text: "<img src=x onerror=1>", onclick: "x" }] }] } }));
const s0 = c.d && c.d.slides[0];
check(s0 && s0.parts.length === 2 && s0.parts[0].kind === "table" && s0.parts[1].kind === "para" && !("onclick" in s0.parts[1]), "a chart with no figures stays a table; an unknown part, a link off the portal and a figure with no value are left out; nothing else is kept");
check(c.left.some((x) => /script/.test(x)) && c.left.some((x) => /link without a page/.test(x)) && c.left.some((x) => /figure without its value/.test(x)) && !c.d.look.ground && c.left.some((x) => /ground described is left out/.test(x)) && c.d.look.move === "fade", "each thing left out is said, and a ground is dropped and said: the slides wear the theme chosen on the card (plan step S15)");
c = AS.clean({ make: "dashboard", title: "Sales", columns: ["Month", "Region", "Sales"], rows: Array.from({ length: 20005 }, (_, i) => ["2026-01", "N" + (i % 3), i]), tiles: [{ form: "ring", m: "Sales", by: "Region" }, { form: "rocket", m: "Sales" }, { form: "bars" }] });
check(c.d && c.d.rows.length === 20000 && c.d.tiles.length === 1 && c.left.some((x) => /20,000 rows/.test(x)) && c.left.some((x) => /2 tiles of a form not known/.test(x)), "a dashboard keeps twenty thousand rows and the tiles it can draw, and says what it left");
c = AS.clean({ make: "dashboard", title: "x", source: "../../etc" });
check(c.why && /source/.test(c.why), "a source is the id of one of the reader's data sets, nothing else");
c = AS.clean({ make: "tile", tile: { form: "columns", m: "Amount", by: ["CoE", "CoE", "Country", "Type", "Vendor"], w: 7, from: "chargeback" } });
check(c.d && c.d.make === "tile" && c.d.by.length === 3 && c.d.w === 7 && c.d.from === "chargeback", "a tile keeps three groupings at most, a width of the grid and the page it is drawn from");
c = AS.clean({ make: "tile", tile: { form: "teleport", m: "x" } });
check(c.why && /form must be one of/.test(c.why), "a tile of a form not known is refused, with the forms there are");
check(/^Columns: Sales by Month, Region$/.test(AS.tileWords({ form: "columns", m: "Sales", by: ["Month", "Region"] })) && AS.words(AS.clean({ make: "deck", title: "Q", slides: [{ title: "A", parts: [{ kind: "list", text: "a\nb" }, { kind: "list", text: "c" }] }] }).d)[1] === "Slide 1, “A”: 2 × a list", "a description is said in words as the card shows it");
const k = AS.keyed({ kind: "portal.template", by: "keys", name: "N", tiles: [{ form: "spark", m: "k:m0", w: 4 }, { form: "columns", m: "k:m0", dims: ["k:month"], split: "k:d0", w: 8 }, { form: "evil", m: "k:m0" }, { form: "ring", m: "javascript:x" }] });
check(k && k.tiles.length === 2 && k.tiles[1].split === "k:d0", "a layout by the figures' own keys keeps what it can draw and nothing else");
check(AS.csv([["a,b", "c\"d"], [1, 2]]) === '"a,b","c""d"\n1,2\n', "figures handed over as rows are written as a file the readers know");

// ---- who is asking (plan step PF0, the deep review's S3): the signed token, once the host's two settings are set. The rule is one
// text here and in the store (tools/check-store.mjs runs it on every kind of token); here it stands in front of the key
{
  const cut = (file) => { const t = readFileSync(new URL(file, import.meta.url), "utf8"), a = t.indexOf("// ---- who is asking: begin"), b = t.indexOf("// ---- who is asking: end ----"); return a < 0 || b < 0 ? "" : t.slice(a, b); };
  check(cut("../functions/api/assist.js").length > 2000 && cut("../functions/api/assist.js") === cut("../functions/api/store.js"), "who is asking is one text in the assistant and in the store");
  const { webcrypto } = await import("node:crypto");
  const pair = await webcrypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const jwk = Object.assign(await webcrypto.subtle.exportKey("jwk", pair.publicKey), { kid: "key-1" }), b64 = (v) => Buffer.from(JSON.stringify(v)).toString("base64url");
  const TEAM = "team.signin.example", AUD = "a".repeat(64), sec = Math.floor(Date.now() / 1000);
  const token = async (claims) => { const h = b64({ alg: "RS256", kid: "key-1" }), p = b64(claims); return h + "." + p + "." + Buffer.from(await webcrypto.subtle.sign("RSASSA-PKCS1-v1_5", pair.privateKey, new TextEncoder().encode(h + "." + p))).toString("base64url"); };
  const was = globalThis.fetch; let toApi = 0;
  globalThis.fetch = async (url, init) => { if (String(url) === "https://" + TEAM + "/cdn-cgi/access/certs") return new Response(JSON.stringify({ keys: [jwk] }), { status: 200 }); toApi++; return new Response(JSON.stringify({ content: [{ type: "text", text: "ok" }], stop_reason: "end_turn", model: MODEL }), { status: 200 }); };
  const env = { ANTHROPIC_API_KEY: "k", ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD, ASSETS: assets({ editors: [sha("ed@example.com")], viewers: [], others: "viewer" }, built) };
  const go = async (method, tok, email) => { const h = { "content-type": "application/json" }; if (tok) h["cf-access-jwt-assertion"] = tok; if (email) h["cf-access-authenticated-user-email"] = email;
    const r = await onRequest({ request: new Request("https://app.example/api/assist", { method, headers: h, body: method === "POST" ? JSON.stringify({ messages: [{ role: "user", content: "Hello" }] }) : undefined }), env }); return { status: r.status, j: await r.json() }; };
  const a1 = await go("POST", "", "ed@example.com"), a2 = await go("GET", "", "ed@example.com");
  check(a1.status === 401 && a2.status === 401 && a2.j.on === false && toApi === 0, "with the settings set, a request that only says an address in a header is refused and the key is not spent");
  const a3 = await go("POST", await token({ aud: [AUD], iss: "https://" + TEAM, exp: sec + 600, email: "ed@example.com" }), "someone@else.example");
  const a4 = await go("POST", await token({ aud: [AUD], iss: "https://" + TEAM, exp: sec + 600, email: "reader@example.com" }), "ed@example.com");
  check(a3.status === 200 && toApi === 1 && a4.status === 403, "the token's person is the one the roles are asked about, whatever the header says");
  const tk = await token({ aud: [AUD], iss: "https://" + TEAM, exp: sec + 600, email: "ed@example.com" }), spent = toApi, asked = { fetch: async (u) => (new URL(u).pathname === "/assistant.json" ? new Response(JSON.stringify(built), { status: 200 }) : new Response("", { status: 404 })) };
  const shut = await onRequest({ request: new Request("https://app.example/api/assist", { method: "POST", headers: { "content-type": "application/json", "cf-access-jwt-assertion": tk }, body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }] }) }), env: Object.assign({}, env, { ASSETS: asked }) });
  check(shut.status === 503 && toApi === spent, "with the settings set, roles that cannot be read answer nobody and the key is not spent");
  globalThis.fetch = was;
}
// ---- the meter on the owner's key (step SEC, the deep review's S6) ----
{
  const kept = new Map(), kv = { get: async (k) => (kept.has(k) ? kept.get(k) : null), put: async (k, v) => { kept.set(k, v); } };
  const envM = { ANTHROPIC_API_KEY: KEY, ASSIST_PER_DAY: "2", DTC_STORE: kv, ASSETS: assets({ editors: [], viewers: [], others: "editor" }, built) };
  let toApi = 0, lastBody = null;
  globalThis.fetch = async (url, init) => { toApi++; lastBody = JSON.parse(init.body); return new Response(JSON.stringify({ type: "message", model: "m", stop_reason: "end_turn", content: [{ type: "text", text: "ok" }] }), { status: 200 }); };
  const q = (email) => ask(envM, "POST", { messages: [{ role: "user", content: "Hello" }] }, email);
  const r1 = await q("one@example.com"), r2 = await q("one@example.com"), r3 = await q("one@example.com"), r4 = await q("two@example.com");
  check(r1.status === 200 && r2.status === 200 && r3.status === 429 && r3.j.error === FULL && toApi === 3 && r4.status === 200, "each person may ask so many times a day (the setting ASSIST_PER_DAY); past it, said in words and the key is not spent; another person is counted apart");
  check(typeof lastBody.metadata.user_id === "string" && /^[0-9a-f]{64}$/.test(lastBody.metadata.user_id) && JSON.stringify(lastBody).indexOf("two@example.com") < 0 && [...kept.keys()].every((k) => /^assist:meter:\d{4}-\d\d-\d\d:[0-9a-f]{64}$/.test(k)), "the asker goes to the API and to the store as a hash, never as an address");
  check(perDay({}) === PER_DAY && perDay({ ASSIST_PER_DAY: "0" }) === PER_DAY && perDay({ ASSIST_PER_DAY: "x" }) === PER_DAY && perDay({ ASSIST_PER_DAY: "40" }) === 40, "the limit is the plain setting when it is a sound number, else its own");
  const m1 = await meter({ ASSIST_PER_DAY: "1" }, "a".repeat(64), Date.UTC(2026, 0, 1)), m2 = await meter({ ASSIST_PER_DAY: "1" }, "a".repeat(64), Date.UTC(2026, 0, 1)), m3 = await meter({ ASSIST_PER_DAY: "1" }, "a".repeat(64), Date.UTC(2026, 0, 2));
  check(m1.ok && !m2.ok && m3.ok, "without a store the count is kept in memory, and a new day starts again");
  const img = await ask(envM, "POST", { messages: [{ role: "user", content: "x" }, { role: "assistant", content: [{ type: "tool_use", id: "t", name: built.tools[0].name, input: {} }] }, { role: "user", content: [{ type: "tool_result", tool_use_id: "t", content: [{ type: "image", source: { type: "base64", media_type: "image/png", data: "AA==" } }] }] }] }, "three@example.com");
  check(img.status === 400 && toApi === 3, "a tool's answer is words alone: a picture or a document inside one is refused before the key is spent");
  check(readFileSync(new URL("../templates/shell/languages.js", import.meta.url), "utf8").indexOf(JSON.stringify(FULL)) >= 0, "what is said at the limit speaks French and Spanish (the word list)");
}
// a page of another address (step SEC2): the assistant answers it nothing, a read neither, and the key is not spent
{
  sentToApi = null; const at = (h, method) => onRequest({ request: new Request("https://app.example/api/assist", { method, headers: Object.assign({ "content-type": "application/json" }, h), body: method === "POST" ? JSON.stringify({ messages: [{ role: "user", content: "Hello" }] }) : undefined }), env }).then(async (r) => [r.status, await r.json()]);
  const g = await at({ "sec-fetch-site": "cross-site" }, "GET"), p2 = await at({ "sec-fetch-site": "same-site" }, "POST"), o = await at({ origin: "null" }, "POST"), mine = await at({ "sec-fetch-site": "same-origin" }, "GET");
  check([g, p2, o].every((x) => x[0] === 403 && /Another site/.test(x[1].error)) && sentToApi === null && mine[0] === 200, "a page of another address is answered nothing, a read neither, and the key is not spent", [g, p2, o, mine].map((x) => x[0]).join(","));
}
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
