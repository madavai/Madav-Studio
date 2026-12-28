// The rules of the shared store's objects (step SC-store with DM1; docs/briefs/SC-store-build.md).
// One text, run in two places: by the host's per-object store (objects/store-object.js, a Worker of its own that Pages binds as
// STORE_OBJECTS) and by tools/check-store.mjs against a stand-in. It knows nothing of requests or sign-in: `run(storage, op, body)`
// is handed the object's own storage (get, put, delete, list: the same four calls as the host's) and one operation, and answers
// values. The host runs an object's calls one after the other, so two saves at once are both kept; nothing here re-reads what it
// has just written across a wait that is not the storage's own.
//
// Two kinds of object:
//   the company's (one for the company): the shared lists. Each action is a row `a:<id>`, indexed by the time of its change
//     (`i:<ch>|<id>`) so that "what changed since" is a read of the newest rows, never of all of them; what was removed is a row
//     `g:<id>` (time) indexed `j:<time>|<id>`; the company's trail, only what is shared, is `t:<at>|<key>`. Nothing is dropped:
//     the caps of 300 actions and 500 trail lines are the page size now (the latest shown, the rest kept, `before` pages back).
//   a person's: the person's own work in documents (`KINDS`), each kept in parts under `d:<kind>:<n>` with its stamp `m:<kind>`,
//     and the person's own trail `t:<at>|<key>`. Nothing of one person's object is ever read for another person.
export const ACTS = 300, TRAIL_SHOWN = 200, GONE_KEPT = 600, PART = 100000, DOC_MAX = 1500000;
// what a person's object keeps; a kind added later (decks) is one word here and one row of the page's table. `dashboards` (step DRV2)
// is the index of the person's dashboards, one entry each ({ at, ... }: the later stays); their descriptions and figures are files.
export const KINDS = ["boards", "plans", "stickers", "sources", "dashboards"];
export const SHARED = /^(Actions and decisions|Company settings|Settings saved|Design theme|Template)/i;
export const sharedLine = (what) => SHARED.test(String(what || ""));

export const text = (v, n) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n);
export const stamp = (v) => (/^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(String(v || "")) ? String(v) : "");
// the place an older page of actions goes on from (step FX16): the last action shown itself, `<its stamp>|<its id>`, so of several of the very
// same millisecond none is skipped at a page's edge; a plain stamp (an older page) stands for what is earlier than it. In two values, so an
// object of before, which knows `before` alone, still pages by the stamp
export const place = (v) => { const p = String(v || "").split("|"), t = stamp(p[0]); return p.length === 1 ? { before: t, beforeId: "" } : t && p.length === 2 && /^[a-z0-9]{4,16}$/.test(p[1]) ? { before: t, beforeId: p[1] } : { before: "", beforeId: "" }; };
const AHEAD = 120000;
export const ahead = (now) => { const t = Date.parse(now); return isFinite(t) ? new Date(t + AHEAD).toISOString() : now; };
export const upTo = (v, now, lim) => { const t = stamp(v); return !t ? "" : t > lim ? now : t; };
export function action(a, by, now, lim) {
  if (!a || typeof a !== "object" || !/^[a-z0-9]{4,16}$/.test(String(a.id || "")) || !text(a.text, 300)) return null;
  return { id: String(a.id), kind: a.kind === "decision" ? "decision" : "action", text: text(a.text, 300), who: text(a.who, 60),
    due: /^\d{4}-\d{2}-\d{2}$/.test(String(a.due || "")) ? String(a.due) : "", done: !!a.done, page: text(a.page, 40),
    at: /^\d{4}-\d{2}-\d{2}/.test(String(a.at || "")) ? String(a.at).slice(0, 10) : "", ch: upTo(a.ch, now, lim || ahead(now)) || now, by: text(a.by, 80) || by };
}
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const TOP = "\uffff";

// a trail line as it is kept: when never later than now, who the address that signed in
function line(t, by, now, lim, mine) {
  if (!t || typeof t !== "object") return null; let at = stamp(t.at); const what = text(t.what, 160), page = text(t.page, 60); if (!at || !what) return null;
  if (at > lim) { if (mine) return null; at = now; }
  return { at, what, page, who: mine ? (by || text(t.who, 80)) : text(t.who, 80) };
}
const lineKey = (l) => "t:" + l.at + "|" + hash(l.what + "|" + l.page);

async function trailPut(st, lines, by, now, mine) {
  const lim = ahead(now); let n = 0;
  for (const t of (Array.isArray(lines) ? lines : []).slice(0, 200)) { const l = line(t, by, now, lim, mine); if (!l) continue; const k = lineKey(l); if (await st.get(k) === undefined) { await st.put(k, l); n++; } }
  return n;
}
// the newest rows of a prefix, newest first: `since` keeps those from it on (a row at that very time comes again, and the page
// joins it by id), `before` those before it, `n` the most; `more` says older rows are kept
async function newest(st, prefix, since, before, n) {
  const o = { prefix, reverse: true, limit: n + 1 }; if (before) o.end = prefix + before;
  const m = await st.list(o), out = []; let more = false;
  for (const [k, v] of m) {
    if (since && k.slice(prefix.length).split("|")[0] < since) break;
    if (out.length >= n) { more = true; break; } out.push([k, v]);
  }
  return { rows: out, more };
}

// ---- the company's object ----
const CO = {
  // sync: { actions (only what changed), gone, trail, since, before, beforeId, by, now, read } -> what changed since `since`, or the latest page
  async sync(st, b) {
    const now = b.now, by = b.by || "", lim = ahead(now); let wrote = 0;
    if (!b.read) {
      const gone = b.gone && typeof b.gone === "object" ? b.gone : {};
      for (const id of Object.keys(gone).slice(0, 600)) {
        const t = upTo(gone[id], now, lim); if (!/^[a-z0-9]{4,16}$/.test(id) || !t) continue;
        const was = await st.get("g:" + id); if (was && was >= t) continue;
        if (was) await st.delete("j:" + was + "|" + id);
        await st.put("g:" + id, t); await st.put("j:" + t + "|" + id, id); wrote++;
        const a = await st.get("a:" + id); if (a && a.ch <= t) { await st.delete("i:" + a.ch + "|" + id); await st.delete("a:" + id); }
      }
      for (const raw of (Array.isArray(b.actions) ? b.actions : []).slice(0, ACTS)) {
        const a = action(raw, by, now, lim); if (!a) continue;
        const g = await st.get("g:" + a.id); if (g && a.ch <= g) continue;
        const was = await st.get("a:" + a.id);
        if (was && a.ch <= was.ch) continue;                       // of two forms the one changed later stays
        a.by = by || a.by; if (was) await st.delete("i:" + was.ch + "|" + a.id);
        await st.put("a:" + a.id, a); await st.put("i:" + a.ch + "|" + a.id, a.id); wrote++;
      }
      wrote += await trailPut(st, b.trail, by, now, true);
    }
    const since = stamp(b.since), before = stamp(b.before) && /^[a-z0-9]{4,16}$/.test(String(b.beforeId || "")) ? stamp(b.before) + "|" + b.beforeId : stamp(b.before);
    const A = await newest(st, "i:", since, before, ACTS), acts = [];
    for (const [, id] of A.rows) { const a = await st.get("a:" + id); if (a) acts.push(a); }
    const G = await newest(st, "j:", since, "", GONE_KEPT), gone = {};
    for (const [k, id] of G.rows) gone[id] = k.slice(2).split("|")[0];
    const T = await newest(st, "t:", since, "", TRAIL_SHOWN), trail = T.rows.map(([, l]) => l);
    return { actions: acts, gone, trail, at: now, more: A.more, moreTrail: T.more, delta: !!since, wrote };
  }
};

// ---- a person's object ----
const sane = (v) => { try { return JSON.stringify(v); } catch (e) { return null; } };
// two forms of one document joined when the other device saved first: objects by key (an entry with an `at` later wins),
// lists of things with an `id` by id; anything else the one sent stays. Nothing a device made is dropped by the other's save.
export function joinDoc(old, sent) {
  const obj = (x) => x && typeof x === "object" && !Array.isArray(x);
  if (Array.isArray(old) && Array.isArray(sent)) {
    const ids = {}, out = []; [old, sent].forEach((l, i) => l.forEach((x) => { const id = x && typeof x === "object" && x.id != null ? String(x.id) : null;
      if (id == null) { if (i) out.push(x); return; } if (ids[id] === undefined) { ids[id] = out.length; out.push(x); } else if (i) out[ids[id]] = x; }));
    return out;
  }
  if (obj(old) && obj(sent)) {
    const out = {}; Object.keys(old).forEach((k) => { out[k] = old[k]; });
    Object.keys(sent).forEach((k) => { const a = old[k], b = sent[k];
      out[k] = obj(a) && obj(b) && typeof a.at === "string" && typeof b.at === "string" ? (b.at >= a.at ? b : a) : (obj(a) && obj(b) ? joinDoc(a, b) : b); });
    return out;
  }
  return sent;
}
const PE = {
  async stamps(st) { const out = {}; for (const k of KINDS) { const m = await st.get("m:" + k); if (m) out[k] = m.at; } return out; },
  async get(st, b) {
    if (KINDS.indexOf(b.kind) < 0) return { ok: false, why: "That kind is not kept here." };
    const m = await st.get("m:" + b.kind); if (!m) return { ok: true, kind: b.kind, at: "", v: null };
    let s = ""; for (let i = 0; i < m.n; i++) s += (await st.get("d:" + b.kind + ":" + i)) || "";
    let v = null; try { v = JSON.parse(s); } catch (e) {} return { ok: true, kind: b.kind, at: m.at, v };
  },
  // put: { kind, v, base, now } -> { at, v } the document as kept (joined with the other device's when `base` is not what is kept)
  async put(st, b) {
    if (KINDS.indexOf(b.kind) < 0) return { ok: false, why: "That kind is not kept here." };
    let s = sane(b.v); if (s == null || s.length > DOC_MAX) return { ok: false, why: "That is too large to keep here." };
    let v = b.v; const m = await st.get("m:" + b.kind), base = stamp(b.base);
    if (m && m.at !== base) { const old = (await PE.get(st, b)).v; v = joinDoc(old, v); s = sane(v); if (s.length > DOC_MAX) return { ok: false, why: "That is too large to keep here." }; }
    const n = Math.max(1, Math.ceil(s.length / PART));
    for (let i = 0; i < n; i++) await st.put("d:" + b.kind + ":" + i, s.slice(i * PART, (i + 1) * PART));
    if (m) for (let i = n; i < m.n; i++) await st.delete("d:" + b.kind + ":" + i);
    const at = b.now > (m ? m.at : "") ? b.now : new Date(Date.parse(m.at) + 1).toISOString();
    await st.put("m:" + b.kind, { at, n }); return { ok: true, kind: b.kind, at, v, joined: v !== b.v };
  },
  async trail(st, b) {
    if (Array.isArray(b.lines)) await trailPut(st, b.lines, b.by, b.now, true);
    const T = await newest(st, "t:", "", "", TRAIL_SHOWN); return { ok: true, trail: T.rows.map(([, l]) => l), more: T.more };
  }
};
export async function run(st, op, body) {
  body = body && typeof body === "object" ? body : {};
  if (op === "company.sync") return CO.sync(st, body);
  if (op === "person.stamps") return PE.stamps(st);
  if (op === "person.get") return PE.get(st, body);
  if (op === "person.put") return PE.put(st, body);
  if (op === "person.trail") return PE.trail(st, body);
  return { ok: false, why: "Not an operation of the store." };
}
