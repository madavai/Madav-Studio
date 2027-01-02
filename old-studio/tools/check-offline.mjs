// The offline copy's worker (site/sw.js, written by engine/build/app.py) against a stand-in browser: node tools/check-offline.mjs
// What a signed-in person is answered (the shared store, the assistant, who is signed in) is never kept and never answered
// from the copy; a kept answer is given only for the very question it answered; the page is the fallback of a page alone.
import fs from "node:fs";
import vm from "node:vm";
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const src = fs.readFileSync(new URL("../site/sw.js", import.meta.url), "utf8"), ORIGIN = "https://app.example";
const kept = new Map(), heard = {}, gone = [], waits = []; let net = true, asked = [];
const keyOf = (r) => (typeof r === "string" ? new URL(r, ORIGIN + "/").href : r.url);
const cache = { addAll: async (l) => { l.forEach((u) => kept.set(keyOf(u), new Response("kept " + u))); }, put: async (r, copy) => { kept.set(keyOf(r), copy); } };
const box = { URL, Response, Promise, location: { origin: ORIGIN },
  caches: { open: async () => cache, keys: async () => ["portal-abc", "someone-else"], delete: async (k) => { gone.push(k); return true; }, match: async (r, o) => { if (o && o.ignoreSearch) throw new Error("a kept answer was asked for whatever the question"); const v = kept.get(keyOf(r)); return v ? v.clone() : undefined; } },
  fetch: async (r) => { asked.push(r.url); if (!net) throw new Error("no network"); return new Response("fresh " + r.url, { status: 200 }); },
  self: { addEventListener: (n, f) => { heard[n] = f; }, skipWaiting: async () => {}, clients: { claim: async () => {} } } };
vm.runInNewContext(src, box);
let waited = null; heard.install({ waitUntil: (p) => { waited = p; } }); await waited;
const ask = async (path, o) => { o = o || {}; let answer; const req = { url: ORIGIN + path, method: o.method || "GET", mode: o.page ? "navigate" : "cors" };
  heard.fetch({ request: req, respondWith: (p) => { answer = p; }, waitUntil: (p) => { waits.push(p); } }); if (answer === undefined) return { own: true };
  const r = await answer; await new Promise((res) => setTimeout(res, 0)); return { r, text: r && r.type !== "error" ? await r.clone().text() : null }; };

net = true;
const OWN = ["/api/store", "/api/store?company=settings", "/api/store?company=template&at=abc123&part=0", "/api/assist", "/cdn-cgi/access/get-identity", "/cdn-cgi/access/logout"];
const before = kept.size; const a = []; for (const p of OWN) a.push(await ask(p));
check(a.every((x) => x.own) && kept.size === before && !Array.from(kept.keys()).some((k) => /\/(api|cdn-cgi)\//.test(k)), "the store's, the assistant's and the sign-in's answers go to the network alone and are never kept");
const page = await ask("/", { page: true }), art = await ask("/icon-192.png"), q = await ask("/data.json?who=one");
check(page.text === "fresh " + ORIGIN + "/" && kept.has(ORIGIN + "/icon-192.png") && kept.has(ORIGIN + "/data.json?who=one"), "the page and its own files come from the network and are kept for a time without one");
net = false;
const b = []; for (const p of OWN) b.push(await ask(p));
check(b.every((x) => x.own), "without a network nothing is answered in the store's or the sign-in's place");
const off = await ask("/", { page: true }), deep = await ask("/?from=mail", { page: true }), same = await ask("/data.json?who=one"), otherQ = await ask("/data.json?who=two"), none = await ask("/never-seen.json");
check(off.text === "fresh " + ORIGIN + "/" && /^(kept index\.html|fresh )/.test(deep.text || ""), "without a network the page opens from the copy, also under an address with a question");
check(same.text === "fresh " + ORIGIN + "/data.json?who=one" && otherQ.text === null && none.text === null, "a kept answer is given only for the very question it answered; another question gets no answer, never someone else's and never the page");
const post = await ask("/anything", { method: "POST" });
check(post.own, "what is sent is never answered from the copy");
// the page's scripts are files named after their text (plan step PF6): kept when the worker is installed, answered from the copy at
// once with no network asked; one not kept yet is asked for once and kept; the page itself is kept once, under one key
const FILES = JSON.parse(/FILES = (\[[^\]]*\])/.exec(src)[1]), js = FILES.filter((f) => /^js\/[\w-]+\.[0-9a-f]{10}\.js$/.test(f));
check(FILES.filter((f) => f === "./" || f === "index.html").length === 1 && FILES[0] === "./" && js.length > 20, "the worker keeps the page once and every script file of the page", FILES.slice(0, 3).join(" "));
net = true; asked = [];
const k1 = await ask("/" + js[0]), newJs = "/js/shell-new.0123456789.js", n1 = await ask(newJs); net = false; const n2 = await ask(newJs);
check(k1.text === "kept " + js[0] && !asked.includes(ORIGIN + "/" + js[0]) && n1.text === "fresh " + ORIGIN + newJs && n2.text === n1.text && asked.filter((u) => u === ORIGIN + newJs).length === 1, "a script file is answered from the copy without the network; one not kept yet is asked for once and kept");
net = true;
// at sign-out the copy goes (step SEC): the sign-in's address for leaving clears every cache of the app's own, and only those
net = true; gone.length = 0;
const lo = await ask("/cdn-cgi/access/logout"); await Promise.all(waits);
check(lo.own && JSON.stringify(gone) === JSON.stringify(["portal-abc"]), "at sign-out the whole copy is cleared, the app's own caches alone, and the sign-out itself goes to the network");
const sh = fs.readFileSync(new URL("../templates/shell/shared.js", import.meta.url), "utf8") + fs.readFileSync(new URL("../../packages/ground-keeping/src/shared-store.ts", import.meta.url), "utf8"), said = fs.readFileSync(new URL("../../packages/ground-access/src/shared-who-reads.ts", import.meta.url), "utf8") + fs.readFileSync(new URL("../../packages/ground-door/src/shared-trail-changes.ts", import.meta.url), "utf8");
check(/function signedAs\(h\)/.test(sh) && /who\.known = true; signedAs\(h\);/.test(sh) && !/\.setItem\("portal\.signed", e\)/.test(sh + said) && !/setItem|portal\.signed/.test(said), "another person signed in on the same computer finds the copy cleared; only a hash of the address is kept");
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
