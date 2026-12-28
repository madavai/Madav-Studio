// The load test's stand-in host (step SC-load): the store and the assistant themselves (functions/api/), run in this process on
// stand-ins of what the host gives them, so the load scripts (tools/load/run.mjs --dry) are proved on this computer and nothing is
// sent anywhere. What it stands in for, and how far:
//   the key-value store   (DTC_STORE)      a Map; each read and write takes 1 to 4 ms, so the store's read-then-write of the one key
//                                           races as it does at the host; a second write to one key within `window` ms (the host's
//                                           published limit: one a second) throws "429 Too Many Requests", which the host's function
//                                           turns into a 500 (decision 4702)
//   the per-object store  (STORE_OBJECTS)  objects/rules.js on a Map per object, its calls one after the other (as the host runs them)
//   the sign-in                             a key pair made here: tokens signed for any test address and groups, its public keys
//                                           answered at the stand-in team's address; ACCESS_TEAM_DOMAIN and ACCESS_AUD set
//   the files              (ASSETS)        /roles.json (given, or groups: an editors' and a readers' group) and /assistant.json (site/)
//   the provider                            a stand-in that answers like the provider after a few ms; no key, nothing sent
//   the page                                site/index.html from disk (GET / and /index.html, /roles.json)
// Every other address that the functions ask for is refused: the dry mode calls nothing outside.
import { onRequest as storeAsk } from "../../functions/api/store.js";
import { onRequest as assistAsk } from "../../functions/api/assist.js";
import { run as objectRun } from "../../objects/rules.js";
import { webcrypto } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const SITE = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "..", "site");
export const TEAM = "signin.standin.invalid", AUD = "standin-audience-" + "0".repeat(32), ORIGIN = "https://copy.standin.invalid";
export const GROUPS = { editors: "Load Editors", readers: "Load Readers" };
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const jitter = () => wait(1 + Math.floor(Math.random() * 4));
const sha = async (t) => Buffer.from(await webcrypto.subtle.digest("SHA-256", new TextEncoder().encode(t))).toString("hex");
const b64 = (v) => Buffer.from(typeof v === "string" ? v : JSON.stringify(v)).toString("base64url");

// the key-value store with the host's one-write-a-second-per-key limit
export function kvStandin(window) {
  const m = new Map(), last = new Map(), seen = { reads: 0, writes: 0, refused: 0 };
  return { m, seen,
    get: async (k) => { seen.reads++; await jitter(); return m.has(k) ? m.get(k) : null; },
    put: async (k, v) => { await jitter(); const now = Date.now();
      if (window > 0 && last.has(k) && now - last.get(k) < window) { seen.refused++; throw new Error("KV PUT failed: 429 Too Many Requests"); }
      last.set(k, now); seen.writes++; m.set(k, v); },
    delete: async (k) => { await jitter(); m.delete(k); } };
}
// the per-object store: one Map an object, its calls one after the other
export function objectsStandin() {
  const objs = new Map();
  const one = () => { const m = new Map(), st = { get: async (k) => (m.has(k) ? JSON.parse(JSON.stringify(m.get(k))) : undefined), put: async (k, v) => { m.set(k, JSON.parse(JSON.stringify(v))); }, delete: async (k) => { m.delete(k); },
      list: async (o) => { let ks = [...m.keys()].filter((k) => k.indexOf(o.prefix || "") === 0).sort(); if (o.end) ks = ks.filter((k) => k < o.end); if (o.reverse) ks.reverse(); if (o.limit) ks = ks.slice(0, o.limit); return new Map(ks.map((k) => [k, m.get(k)])); } };
    let q = Promise.resolve();
    return { fetch: (url, init) => { const op = new URL(url).pathname.slice(1), body = JSON.parse(init.body); const r = q.then(async () => { await jitter(); return new Response(JSON.stringify(await objectRun(st, op, body))); }); q = r.then(() => {}, () => {}); return r; } }; };
  return { objs, idFromName: (n) => n, get: (n) => { if (!objs.has(n)) objs.set(n, one()); return objs.get(n); } };
}

let PAIR = null;
// the stand-in host: { fetch(url, init) as the copy would answer, sign(email, groups), env, roles }
export async function standinHost(o) {
  o = o || {};
  // one key pair for every stand-in of a run: the functions keep the sign-in's keys for an hour, as at the host
  const pair = PAIR || (PAIR = await webcrypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]));
  const jwk = Object.assign(await webcrypto.subtle.exportKey("jwk", pair.publicKey), { kid: "standin-1" });
  const roles = o.roles || { by: "groups", on: true, claim: "groups", groups: { [await sha(GROUPS.editors.toLowerCase())]: "editor", [await sha(GROUPS.readers.toLowerCase())]: "viewer" } };
  const asset = (p) => { if (p === "/roles.json") return JSON.stringify(roles); if (p === "/assistant.json") return fs.readFileSync(path.join(SITE, "assistant.json"), "utf8"); return null; };
  const env = { DTC_STORE: kvStandin(o.window == null ? 1000 : o.window), ASSETS: { fetch: async (u) => { const t = asset(new URL(u).pathname); return t == null ? new Response("", { status: 404 }) : new Response(t, { status: 200, headers: { "content-type": "application/json" } }); } },
    ASSIST_PER_DAY: String(o.perDay || 30), ANTHROPIC_API_KEY: "standin-not-a-key" };
  if (o.signin !== false) Object.assign(env, { ACCESS_TEAM_DOMAIN: TEAM, ACCESS_AUD: AUD });
  if (o.objects) env.STORE_OBJECTS = objectsStandin();
  // what the functions ask for themselves: the sign-in's keys and the provider; anything else is refused
  const asked = { provider: 0, outside: 0 };
  globalThis.fetch = async (u) => {
    const url = String(u);
    if (url === "https://" + TEAM + "/cdn-cgi/access/certs") return new Response(JSON.stringify({ keys: [jwk] }), { status: 200 });
    if (/\/v1\/messages$/.test(url)) { asked.provider++; await wait(5 + Math.floor(Math.random() * 10)); return new Response(JSON.stringify({ type: "message", content: [{ type: "text", text: "A stand-in answer." }], stop_reason: "end_turn", model: "standin" }), { status: 200 }); }
    asked.outside++; throw new Error("The dry mode calls nothing outside this computer.");
  };
  let page = null;
  const fetchHost = async (url, init) => {
    init = init || {}; const u = new URL(url, ORIGIN), h = new Headers(init.headers || {});
    const request = new Request(ORIGIN + u.pathname + u.search, { method: init.method || "GET", headers: h, body: init.body });
    try {
      if (u.pathname === "/api/store") return await storeAsk({ request, env });
      if (u.pathname === "/api/assist") return await assistAsk({ request, env });
      if (u.pathname === "/roles.json") return new Response(asset("/roles.json"), { status: 200, headers: { "content-type": "application/json" } });
      if (u.pathname === "/" || u.pathname === "/index.html") { if (page == null) page = fs.existsSync(path.join(SITE, "index.html")) ? fs.readFileSync(path.join(SITE, "index.html")) : Buffer.from("<!doctype html>"); await jitter(); return new Response(page, { status: 200, headers: { "content-type": "text/html" } }); }
      return new Response("", { status: 404 });
    } catch (e) { return new Response(JSON.stringify({ error: "The function failed." }), { status: 500 }); }   // as the host answers a function that throws
  };
  const sec = () => Math.floor(Date.now() / 1000);
  const sign = async (email, groups) => { const head = b64({ alg: "RS256", kid: "standin-1", typ: "JWT" }), body = b64({ aud: [AUD], iss: "https://" + TEAM, exp: sec() + 3600, nbf: sec() - 5, iat: sec() - 5, email, groups: groups || [] });
    return head + "." + body + "." + Buffer.from(await webcrypto.subtle.sign("RSASSA-PKCS1-v1_5", pair.privateKey, new TextEncoder().encode(head + "." + body))).toString("base64url"); };
  return { fetch: fetchHost, sign, env, roles, asked, kv: env.DTC_STORE, signin: o.signin !== false };
}
