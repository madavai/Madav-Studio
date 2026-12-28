// The assistant at the web address (piece 9 of the studio, "A place for Madav.ai"; Cloudflare Pages Function, served at
// /api/assist behind Cloudflare Access; docs/assistant-interface.md). It hands the panel's conversation to Claude, with what
// the assistant is told and the tools it has (site/assistant.json, written by the build from templates/assistant.json: the
// same words the page carries), and gives the answer back. The tools run in the page, which sends their results with the
// next request; nothing is kept here, and the figures the assistant reads go to Claude only while someone asks.
//
// Off until the owner switches it on: a secret named ANTHROPIC_API_KEY in the Pages project (Cloudflare dashboard: Workers &
// Pages > the project > Settings > Variables and Secrets > Add, type Secret). The key is never written in the repository and
// never asked for in a chat; the page never sees it. Without it GET says { on: false } and the panel says so.
//
// Who may ask: an editor, by the roles as the page holds them (site/roles.json, the same rule as functions/api/store.js);
// with both lists empty everyone is an editor. Another site cannot ask.
//   GET  /api/assist    { kind: "portal.assist", on, why? }
//   POST /api/assist    { messages: [...] }   ->   { kind: "portal.assist", content, stop_reason, model }
// The request names the model below (MODEL), asks for the server's own fallback when a request is declined, and keeps a
// thinking block that no longer fits the conversation out of it instead of failing (both are the API's own options).
export const API = "https://api.anthropic.com/v1/messages", MODEL = "claude-opus-5-5", VERSION = "2026-10-21";
const BETAS = "server-side-fallback-2026-07-01,thinking-binding-controls-2026-08-01";
const BODY = 1500000, MSGS = 80, BLOCKS = 60, TEXT = 24000;
// A meter on the owner's key (step SEC, the deep review's S6): each person may ask so many times a day (PER_DAY, or the plain
// setting ASSIST_PER_DAY of the Pages project, a whole number from 1 to 5000; not a secret), counted in the shared store where
// one is bound (DTC_STORE), else in this address's memory. The count is kept under a hash of the address, never the address,
// for two days, and the same hash goes to the API as the asker's id, so the provider can tell people apart without a name.
export const PER_DAY = 300;
export const FULL = "You have asked the assistant as often as one person may in a day. It answers again tomorrow.";
const METER = new Map();
const KINDS = { text: 1, tool_use: 1, tool_result: 1, thinking: 1, redacted_thinking: 1, fallback: 1 };

const json = (o, status) => new Response(JSON.stringify(o), { status: status || 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
const text = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);
const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => ("0" + b.toString(16)).slice(-2)).join("");

export async function editor(roles, by) {
  // the page's own rule (engine/build/roles.py, `who` in the shell): both lists empty, everyone is an editor
  if (!roles || typeof roles !== "object") return true;
  const eds = Array.isArray(roles.editors) ? roles.editors : [], vws = Array.isArray(roles.viewers) ? roles.viewers : [];
  if (!eds.length && !vws.length) return true;
  if (!by) return false;
  const d = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(by.trim().toLowerCase())));
  return eds.indexOf(d) >= 0 || (vws.indexOf(d) < 0 && roles.others === "editor");
}
async function asset(context, path) {
  try {
    const a = context.env && context.env.ASSETS; if (!a) return null;
    const r = await a.fetch(new URL(path, context.request.url)); if (!r.ok) return null;
    const j = await r.json(); return j && typeof j === "object" ? j : null;
  } catch (e) { return null; }
}
// what the assistant is told and its tools, as the build wrote them: one file, so the page and this function say the same
export function spec(raw) {
  if (!raw || !Array.isArray(raw.system) || !Array.isArray(raw.tools)) return null;
  const tools = raw.tools.filter((t) => t && /^[a-z_]{1,40}$/.test(String(t.name || "")) && typeof t.description === "string" && t.input_schema && typeof t.input_schema === "object")
    .map((t) => ({ name: t.name, description: t.description, input_schema: t.input_schema }));
  const system = raw.system.filter((l) => typeof l === "string").join("\n").trim();
  return system && tools.length ? { system, tools, names: tools.map((t) => t.name) } : null;
}
export function perDay(env) { const n = Number(env && env.ASSIST_PER_DAY); return Number.isInteger(n) && n >= 1 && n <= 5000 ? n : PER_DAY; }
export async function asker(by) { return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("portal.assist:" + String(by || "").trim().toLowerCase()))); }
// one more question of this person today: -> { ok, n } (n: how many today with this one); at the limit nothing is counted
export async function meter(env, id, now) {
  const day = new Date(now || Date.now()).toISOString().slice(0, 10), key = "assist:meter:" + day + ":" + id, kv = env && env.DTC_STORE, most = perDay(env);
  let n = 0;
  if (kv) { try { n = parseInt((await kv.get(key)) || "0", 10) || 0; } catch (e) { n = 0; } }
  else { for (const k of METER.keys()) if (k.indexOf("assist:meter:" + day) !== 0) METER.delete(k); n = METER.get(key) || 0; }
  if (n >= most) return { ok: false, n };
  n++;
  if (kv) { try { await kv.put(key, String(n), { expirationTtl: 172800 }); } catch (e) {} } else METER.set(key, n);
  return { ok: true, n };
}
// the conversation as the page sends it, checked: roles, the kinds of blocks, sizes, and tools it knows. A block the API
// gave back (a thinking block, a fallback) is passed on as it came: it must stay unchanged for the next request
export function messages(sent, names) {
  if (!sent || typeof sent !== "object" || !Array.isArray(sent.messages)) return { why: "Nothing was asked." };
  const list = sent.messages;
  if (!list.length || list.length > MSGS) return { why: list.length ? "This conversation is too long: start a new one." : "Nothing was asked." };
  const out = [];
  for (let i = 0; i < list.length; i++) {
    const m = list[i];
    if (!m || (m.role !== "user" && m.role !== "assistant")) return { why: "A message of this conversation could not be read." };
    if (typeof m.content === "string") {
      if (!m.content.trim() || m.content.length > TEXT) return { why: m.content.trim() ? "A message is too long." : "A message is empty." };
      out.push({ role: m.role, content: m.content }); continue;
    }
    if (!Array.isArray(m.content) || !m.content.length || m.content.length > BLOCKS) return { why: "A message of this conversation could not be read." };
    for (const b of m.content) {
      if (!b || typeof b !== "object" || !KINDS[b.type]) return { why: "A part of a message is of a kind not taken here." };
      if (b.type === "text" && (typeof b.text !== "string" || b.text.length > TEXT * 4)) return { why: "A message is too long." };
      if (b.type === "tool_use" && (m.role !== "assistant" || names.indexOf(b.name) < 0)) return { why: "A tool not known here was named." };
      if (b.type === "tool_result" && (m.role !== "user" || typeof b.tool_use_id !== "string")) return { why: "A tool's answer could not be read." };
      // a tool's answer is words alone (the page sends its tools' answers as text): no picture or document rides inside one
      if (b.type === "tool_result" && b.content != null && typeof b.content !== "string" && !(Array.isArray(b.content) && b.content.every((x) => x && x.type === "text" && typeof x.text === "string"))) return { why: "A tool's answer could not be read." };
    }
    out.push({ role: m.role, content: m.content });
  }
  if (out[0].role !== "user" || out[out.length - 1].role !== "user") return { why: "A conversation starts and ends with what the person said." };
  return { list: out };
}

// ---- who is asking: begin (one text, the same in functions/api/store.js and functions/api/assist.js; plan step PF0) ----
// The sign-in in front of this address hands each request a signed token (the header cf-access-jwt-assertion). Once the
// owner has set two plain settings of the Pages project, by name ACCESS_TEAM_DOMAIN (the sign-in's own address, as
// <team>.cloudflareaccess.com) and ACCESS_AUD (the application's audience tag; neither is a secret), the token is verified
// here (its signature against the sign-in's public keys, its audience, who issued it, its time) and the address is taken
// from it alone: a request without a sound token is refused, whatever its headers say. Until both are set the address is
// taken from the header cf-access-authenticated-user-email, as before this step.
const WHO_KEYS = { at: 0, from: "", keys: [] };
const whoBytes = (s) => { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const whoJson = (s) => JSON.parse(new TextDecoder().decode(whoBytes(s)));
function whoSet(env) {
  const team = String((env && env.ACCESS_TEAM_DOMAIN) || "").trim().toLowerCase().replace(/^https:\/\//, "").replace(/\/+$/, ""), aud = String((env && env.ACCESS_AUD) || "").trim();
  if (!team && !aud) return null;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(team) && /^[A-Za-z0-9_-]{16,128}$/.test(aud) ? { team, aud } : { bad: true };
}
async function whoKeys(team, again) {
  const now = Date.now(), have = WHO_KEYS.from === team && WHO_KEYS.keys.length > 0;
  if (have && now - WHO_KEYS.at < (again ? 60000 : 3600000)) return WHO_KEYS.keys;      // kept an hour; asked again a minute later at the soonest
  const r = await fetch("https://" + team + "/cdn-cgi/access/certs"), j = r && r.ok ? await r.json() : null;
  const keys = j && Array.isArray(j.keys) ? j.keys.filter((k) => k && k.kty === "RSA" && typeof k.kid === "string" && typeof k.n === "string" && typeof k.e === "string") : [];
  if (keys.length) { WHO_KEYS.at = now; WHO_KEYS.from = team; WHO_KEYS.keys = keys; }
  return keys;
}
// -> { set: false, by } the two settings are not set: the header, as before
//    { set: true, by, claims }  the token is sound: its address, and what else it says (the groups of step SC-sign are read from
//                                  it by the store's `roleOf`, never by anything else)
//    { set: true, by: "", why }  refused, in words
export async function who(request, env) {
  const set = whoSet(env);
  if (!set) return { set: false, by: text(request.headers.get("cf-access-authenticated-user-email"), 80) };
  const no = (why) => ({ set: true, by: "", why });
  if (set.bad) return no("The sign-in's settings at this address could not be read.");
  try {
    const tok = String(request.headers.get("cf-access-jwt-assertion") || ""), p = tok.split(".");
    if (!tok) return no("No sign-in came with this request.");
    if (p.length !== 3 || tok.length > 8000) return no("The sign-in that came with this request could not be read.");
    const head = whoJson(p[0]), body = whoJson(p[1]);
    if (!head || head.alg !== "RS256" || typeof head.kid !== "string" || !body || typeof body !== "object") return no("The sign-in that came with this request could not be read.");
    let jwk = (await whoKeys(set.team, false)).find((k) => k.kid === head.kid);
    if (!jwk) jwk = (await whoKeys(set.team, true)).find((k) => k.kid === head.kid);
    if (!jwk) return no("The sign-in that came with this request is not this address's.");
    const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, whoBytes(p[2]), new TextEncoder().encode(p[0] + "." + p[1])))) return no("The sign-in that came with this request is not this address's.");
    const now = Math.floor(Date.now() / 1000), aud = Array.isArray(body.aud) ? body.aud : [body.aud];
    if (aud.indexOf(set.aud) < 0 || body.iss !== "https://" + set.team) return no("The sign-in that came with this request is not this address's.");
    if (!(typeof body.exp === "number" && body.exp > now) || (body.nbf != null && !(body.nbf <= now + 60))) return no("The sign-in that came with this request has run out. Sign in again.");
    const by = typeof body.email === "string" ? text(body.email, 80) : "";
    return by ? { set: true, by, claims: body } : no("The sign-in that came with this request names no person.");
  } catch (e) { return no("The sign-in that came with this request could not be read."); }
}
// a page of another address (step SEC2): nothing of the store or the assistant answers it, a read neither. Its `Origin` is not this
// address's (a page in a locked frame says "null"), or the browser says the request came from another site (`sec-fetch-site`: a page of
// another address under the same name, a branch's preview, is "same-site"); a request typed in the address bar says "none"
export function foreign(request) {
  const from = request.headers.get("origin"), site = request.headers.get("sec-fetch-site");
  return (!!from && from !== new URL(request.url).origin) || site === "cross-site" || site === "same-site";
}
// ---- who is asking: end ----

export async function onRequest(context) {
  const { request, env } = context, key = env && env.ANTHROPIC_API_KEY;
  if (foreign(request)) return json({ kind: "portal.assist", on: false, error: "Another site cannot ask here." }, 403);
  const w = await who(request, env), by = w.by;
  if (w.set && !by) return json({ kind: "portal.assist", on: false, why: w.why, error: w.why }, 401);      // the token is asked for and is not sound
  const roles = await asset(context, "/roles.json");
  // once the host's two settings are set, roles that cannot be read answer nobody (until then: as before, everyone is an editor)
  if (w.set && !roles) { const why = "The roles could not be read at this address (roles.json), so the assistant answers nobody. The build writes that file: publish the app again."; return json({ kind: "portal.assist", on: false, why, error: why }, 503); }
  const ok = await editor(roles, by);
  if (request.method === "GET") return json({ kind: "portal.assist", on: !!key && ok, why: !key ? "The assistant is switched off at this address." : ok ? "" : "Only an editor asks the assistant." });
  if (request.method !== "POST") return json({ kind: "portal.assist", error: "Only GET and POST are answered here." }, 405);
  const site = new URL(request.url).origin, from = request.headers.get("origin");
  if (from && from !== site) return json({ kind: "portal.assist", error: "Another site cannot ask here." }, 403);
  if (!key) return json({ kind: "portal.assist", error: "The assistant is switched off at this address." }, 503);
  if (!ok) return json({ kind: "portal.assist", error: "Only an editor asks the assistant." }, 403);
  const sp = spec(await asset(context, "/assistant.json"));
  if (!sp) return json({ kind: "portal.assist", error: "What the assistant is told could not be read: build the portal again." }, 500);
  let raw = ""; try { raw = await request.text(); } catch (e) {}
  if (raw.length > BODY) return json({ kind: "portal.assist", error: "Too much was sent at once: start a new conversation." }, 413);
  let sent = null; try { sent = JSON.parse(raw); } catch (e) { return json({ kind: "portal.assist", error: "What was sent could not be read." }, 400); }
  const m = messages(sent, sp.names); if (m.why) return json({ kind: "portal.assist", error: m.why }, 400);
  const id = await asker(by), mt = await meter(env, id);
  if (!mt.ok) return json({ kind: "portal.assist", error: FULL, full: true }, 429);
  const body = { model: MODEL, max_tokens: 16000, fallbacks: "default", system: sp.system, tools: sp.tools,
    thinking: { type: "adaptive", block_binding: { prefix_mismatch_behavior: "drop_block" } }, messages: m.list, metadata: { user_id: id } };
  let r = null, j = null;
  try {
    r = await fetch(API, { method: "POST", headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": VERSION, "anthropic-beta": BETAS }, body: JSON.stringify(body) });
    j = await r.json();
  } catch (e) { return json({ kind: "portal.assist", error: "Claude could not be reached just now. Try again in a moment." }, 502); }
  if (!r.ok || !j || j.type === "error") {
    const t = j && j.error && j.error.type, said = r.status === 401 || r.status === 403 ? "The key the owner set is not accepted: it is set again in Cloudflare." : r.status === 429 || t === "rate_limit_error" ? "Claude has answered a lot just now. Try again in a moment." : r.status === 529 || t === "overloaded_error" ? "Claude is busy just now. Try again in a moment." : r.status === 400 ? "Claude could not read this conversation: start a new one." : "Claude could not answer just now.";
    return json({ kind: "portal.assist", error: said }, r.status === 429 || r.status === 529 ? 503 : 502);
  }
  return json({ kind: "portal.assist", content: Array.isArray(j.content) ? j.content : [], stop_reason: String(j.stop_reason || ""), model: String(j.model || "") });
}
