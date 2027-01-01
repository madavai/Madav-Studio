// "Choose from my drive" (templates/drive.js, plan step U13): when it is offered, the company's drives cleaned by the settings' one rule
// (no secret ever kept), what a drive's picker hands back as U12's folder entries, and that U12's own rules (PORTAL.watch.pick, tell)
// then take them, never a second set. Run by tests/test_drive.py; it also writes the settings cases to stdout as JSON for the Python
// twin (engine/company.py `drives`) when given --cases (and the cases themselves with --given).
//   node tools/check-drive.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "watch.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "templates", "drive-saved-copy-parts.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "drive.js"), "utf8"), ctx);
const D = ctx.window.PORTAL.drive, W = ctx.window.PORTAL.watch, J = (x) => JSON.stringify(x);
export const CASES = [
  null, "x", [],
  [{ name: "First drive", way: "picker", client: "", key: "", project: "" }, { name: "Second drive", way: "graph", client: "", tenant: "common", site: "" }],
  [{ name: "First drive", way: "picker", client: "1234567890-abcdefghij.apps.example.com", key: "AbCdEfGhIjKlMnOpQrStUvWxYz012345678", project: "1234567890" }],
  [{ name: "First drive", way: "picker", client: "GOCSPX-abcdefghijklmnop", key: "AbCdEfGhIjKlMnOpQrStUvWxYz012345678", project: "1234567890", secret: "GOCSPX-zz" }],
  [{ name: "Second drive", way: "graph", client: "0f1e2d3c-4b5a-6978-8796-a5b4c3d2e1f0", tenant: "Organizations", site: "https://example-my.files.test", password: "x" }],
  [{ name: "Second drive", way: "graph", client: "abc8Q~secretvalue1234", tenant: "bad tenant!", site: "http://plain.test" }],
  [{ name: "<b>Bad</b>", way: "picker" }, { name: "", way: "graph" }, { name: "No way", way: "ftp" }, { name: "A", way: "graph" }, { name: "B", way: "graph" }, { name: "C", way: "graph" }, { name: "E", way: "graph" }]
];
if (process.argv.includes("--given")) { console.log(J(CASES)); process.exit(0); }
if (process.argv.includes("--cases")) { console.log(J(CASES.map((c) => D.settings(c)))); process.exit(0); }
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };

// 1. the company's settings: public app ids alone, never a secret
{
  const [n0, n1, n2, unset, pk, sec, gr, grBad, many] = CASES.map((c) => D.settings(c));
  check(J(n0) === "[]" && J(n1) === "[]" && J(n2) === "[]", "no drives given: none");
  check(unset.length === 2 && unset.every((d) => !d.ready) && unset[0].id === "d1" && unset[1].tenant === "common", "listed with no id: not set up", J(unset));
  check(pk[0].ready && pk[0].client && pk[0].key && pk[0].project === "1234567890", "a picker drive with its three public ids is ready", J(pk));
  check(!sec[0].ready && sec[0].client === "" && !("secret" in sec[0]), "a secret's shape is refused, a field of another name dropped", J(sec));
  check(gr[0].ready && gr[0].tenant === "organizations" && gr[0].site === "https://example-my.files.test" && !("password" in gr[0]), "a window drive: its app id, its organization and its file host", J(gr));
  check(!grBad[0].ready && grBad[0].client === "" && grBad[0].tenant === "common" && grBad[0].site === "", "a secret in the app id, a bad organization and a plain address: refused", J(grBad));
  check(many.length === 4 && !/[<>]/.test(many[0].name) && /Bad/.test(many[0].name) && many.map((d) => d.id).join() === "d1,d2,d3,d4", "at most four, a name cleaned, no name or no way left out", J(many.map((d) => d.name)));
}
// 2. when it is offered: never in the place of U12 on a computer that can watch a folder
{
  const ready = D.settings(CASES[4]), unset = D.settings(CASES[3]);
  const comp = D.offer({ drives: ready, picker: true, coarse: false });
  check(!comp.show && comp.label === "Folder", "a computer that can open a folder: Folder, not the drive", J(comp));
  const phone = D.offer({ drives: ready, picker: false, coarse: true });
  check(phone.show && !phone.unset && phone.label === "Drive" && phone.ready.length === 1 && /work or school account, its organization may have to approve/.test(phone.work), "a phone: Choose from my drive, a work account told before it starts", J(phone));
  check(D.offer({ drives: ready, picker: true, coarse: false, refused: true }).show && D.offer({ drives: ready, picker: false }).show, "a browser that cannot open a folder, or one an organization switched off: offered");
  check(D.offer({ drives: ready, picker: true, coarse: true }).show, "a tablet that has the folder call but a touch screen only: offered");
  const no = D.offer({ drives: unset, picker: false, coarse: true });
  check(no.show && no.unset && no.title === "Drive is not set up" && /^A drive is not set up for this company\. An administrator fills the drive's app id/.test(no.line) && !no.work, "no app id: offered, and says it is not set up and how", J(no));
  check(/Only the files you choose are read/.test(phone.limits) && /needs a wider permission that the drive's maker reviews/.test(phone.limits), "what the narrow permission allows is said");
}
// 3. a picked file as U12's entries, then U12's own rules
{
  const T = (d) => new Date(2026, 3, d, 9, 12).getTime();
  const a = D.files([{ id: "f1", name: "costs.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", lastEditedUtc: T(20), sizeBytes: "2048" }]);
  check(a.length === 1 && a[0].kind === "file" && a[0].when === T(20) && a[0].size === 2048 && a[0].id === "f1" && !a[0].export, "a picker's file: name, when saved, size and id", J(a));
  const b = D.files([{ id: "f2", name: "Costs", mimeType: "application/vnd.google-apps.spreadsheet", modifiedTime: new Date(T(21)).toISOString() }]);
  check(b[0].name === "Costs.xlsx" && /spreadsheetml/.test(b[0].export) && b[0].when === T(21), "a drive's own spreadsheet is read as a spreadsheet file", J(b));
  const c = D.files([{ id: "f3", name: "Notes", mimeType: "application/vnd.google-apps.document", modifiedTime: new Date(T(22)).toISOString() }, { id: "f4", name: "Team", mimeType: "application/vnd.google-apps.folder" }]);
  check(c[0].name === "Notes" && !c[0].export && c[1].kind === "directory", "another of its own documents keeps its name; a folder is a directory", J(c));
  const g = D.files([{ id: "01ABC", name: "costs.csv", size: 99, lastModifiedDateTime: "2026-04-23T09:12:00Z", file: { mimeType: "text/csv" }, parentReference: { driveId: "b!xyz" } }]);
  check(g[0].drive === "b!xyz" && g[0].size === 99 && g[0].when === Date.parse("2026-04-23T09:12:00Z"), "a window drive's item: its drive and its file", J(g));
  check(D.files([{ name: "no id" }, null, "x"]).length === 0, "an item with no id is left out");
  const p1 = W.pick(a, null, []); check(p1.file && p1.file.name === "costs.xlsx", "U12's pick takes the file chosen", J(p1));
  const last = { key: p1.key, when: p1.file.when };
  check(W.pick(a, last, []).why === "same", "looked at again, not saved since: nothing newer (the same file never twice)");
  const again = D.files([{ id: "f1", name: "costs.xlsx", lastEditedUtc: T(25), sizeBytes: 3000 }]), p2 = W.pick(again, last, []);
  check(p2.file && p2.file.when === T(25), "saved again in the drive: newer, so told or used by autopilot", J(p2));
  check(W.pick(c, null, []).why === "kind" && W.said(W.pick(c, null, []).said)[0].indexOf("Notes is not a file this source reads") === 0, "a drive's other document is said, as U12 says it");
  const t = W.tell({ auto: false, rule: "replace" }, p2.file, { span: { rows: 3, text: "Apr 2026" } });
  check(t.act === "wait" && J(t.acts) === J(["use", "later", "useauto"]), "the same notice and confirm as U12");
  check(W.tell({ auto: true, rule: "replace" }, p2.file, { span: { rows: 3, text: "Apr 2026" } }).act === "use", "autopilot as U12's");
}
// 4. what a source keeps; what is said when the drive asks again or fails
{
  const d = D.settings(CASES[4])[0], k = D.link(d, { id: "f1", name: "costs.xlsx", drive: "" });
  check(k.folder === "First drive: costs.xlsx" && J(k.via) === J({ d: "d1", f: "f1", r: "", n: "costs.xlsx" }), "a source keeps the drive, the file's id and its name", J(k));
  const kept = W.sound({ ab12cd: { on: true, folder: k.folder, via: k.via, auto: false, rule: "replace", last: null, skip: [] }, ef34gh: { on: true, folder: "x", via: { d: "evil", f: "1" } } });
  check(J(kept.ab12cd.via) === J(k.via) && !("via" in kept.ef34gh), "U12's one cleaning rule keeps it, and drops a wrong one", J(kept));
  check(W.line(kept.ab12cd).indexOf("Following First drive: costs.xlsx · Autopilot off") === 0, "its line says Following", W.line(kept.ab12cd));
  const ag = D.again(d, "costs.xlsx");
  check(ag.title === "Sign in to First drive to look at costs.xlsx" && J(ag.acts) === J(["sign", "close"]) && /Nothing changed/.test(ag.line), "the drive asks to sign in again: said, with Sign in", J(ag));
  check(/approve Madav first/.test(D.fail("denied").line) && /Nothing changed\.$/.test(D.fail("closed").line) && D.fail("gone").title === "The file could not be found", "a sign-in or pick that did not end: nothing changed, and why");
}
// 5. Keep my work in my drive (step DS1): the saved copy, what is uploaded when, newer or not, the status words
{
  const K = D.keep, T = (h, m) => new Date(2026, 11, 15, h, m).getTime();
  const big = { rows: Array.from({ length: 2000 }, (_, i) => ["Apr 2026", "CC" + i, i]) };
  const work = { kind: "portal.workspace", v: 1, id: "w1", name: "Mine", when: "2026-12-15T10:42:00Z", sections: { order: [] }, settings: { "portal.prefs": "{}" },
    pages: [{ id: "p1" }], datasets: { "page:ab12": big, chargeback: { rows: [[1]] } }, files: { "company": { logo: "data:x" } }, more: { "portal.notes": "x" } };
  const sp = K.split(work);
  check(sp.parts.length === 3 && sp.main.datasets["page:ab12"].part && sp.main.files.company.part && !JSON.stringify(sp.main).includes("CC1999"), "each data set and file a part of its own beside the main file", J(sp.main.datasets));
  check(sp.main.pages === work.pages && sp.main.settings === work.settings && sp.main.more === work.more, "the main file: every dashboard, setting and section as they are");
  check(J(K.split(work).parts.map((p) => p.name + p.hash)) === J(sp.parts.map((p) => p.name + p.hash)), "the same work gives the same parts, names and hashes");
  check(sp.parts.every((p) => /^(data|file)-[a-z0-9-]+\.json$/.test(p.name)), "a part's name is a plain file name", J(sp.parts.map((p) => p.name)));
  const bodies = {}; sp.parts.forEach((p) => { bodies[p.name] = p.body; });
  check(J(K.join(sp.main, bodies)) === J(work), "joined again: the workspace exactly");
  const short = Object.assign({}, bodies); delete short[sp.parts[0].name];
  check(K.join(sp.main, short) === null && K.join(null, bodies) === null, "a part missing: nothing is put in place half");
  const p1 = K.plan(sp, {});
  check(J(p1.put) === J(["main"].concat(sp.parts.map((p) => p.name))) && !p1.gone.length, "the first save uploads every part and the main file", J(p1));
  const sent = Object.assign({ main: "x" }, p1.hashes);
  const small = JSON.parse(J(work)); small.name = "Renamed"; const p2 = K.plan(K.split(small), sent);
  check(J(p2.put) === J(["main"]), "a small change uploads the main file alone, never the data sets", J(p2.put));
  const one = JSON.parse(J(work)); one.datasets.chargeback.rows.push([2]); const p3 = K.plan(K.split(one), sent);
  check(p3.put.length === 2 && p3.put[1] === sp.parts.find((p) => p.name.indexOf("data-chargeback") === 0).name, "a data set that changed: it alone is uploaded beside the main file", J(p3.put));
  const less = JSON.parse(J(work)); delete less.datasets["page:ab12"]; const p4 = K.plan(K.split(less), sent);
  check(p4.gone.length === 1 && /^data-page-ab12/.test(p4.gone[0]), "a data set removed: its part goes from the drive", J(p4.gone));
  // when it saves
  check(K.due({ now: T(10, 0), first: 0, last: 0 }) === -1, "nothing changed: no save");
  check(K.due({ now: T(10, 0), first: T(10, 0), last: T(10, 0) }) === 3000, "a few seconds after the last change");
  const busy = K.due({ now: T(10, 4) + 59000, first: T(10, 0), last: T(10, 4) + 59000 });
  check(busy === 1000, "changes that keep coming: saved at the latest five minutes after the first", String(busy));
  check(K.due({ now: T(10, 1), first: T(10, 0), last: T(10, 0), failed: T(10, 1) }) === 60000, "after a save that failed: tried again a minute later");
  // newer or not: never overwritten silently
  const mine = { device: "dev1aaaa", seen: T(10, 0) };
  check(K.newer({ mine, there: null }).act === "save", "nothing in the drive yet: saved");
  check(K.newer({ mine, there: { device: "dev2bbbb", label: "a phone", when: T(9, 0) } }).act === "save", "the drive's copy is the one this browser saw: saved over it");
  check(K.newer({ mine, there: { device: "dev1aaaa", label: "a computer", when: T(11, 0) } }).act === "save", "the drive's copy is this browser's own: saved");
  const ask = K.newer({ mine, there: { device: "dev2bbbb", label: "a phone", when: T(10, 42) }, now: T(11, 0) });
  check(ask.act === "ask" && ask.line === "Use the newer copy from a phone, saved 10:42?" && J(ask.acts) === J(["use", "keep"]), "another device saved a newer copy: asked, Use it or Keep this one", J(ask));
  check(K.newer({ mine: { device: "dev1aaaa", seen: 0 }, there: { device: "dev2bbbb", label: "", when: T(8, 5) }, now: T(8, 6) }).line === "Use the newer copy from another device, saved 08:05?", "switched on where the drive already holds work: asked too");
  check(K.at(T(10, 42), T(10, 50)) === "10:42" && K.at(new Date(2026, 11, 14, 9, 3).getTime(), T(10, 50)) === "14 Dec, 09:03" && K.at("", 0) === "", "a time: today as 10:42, another day with its date");
  check(K.device({ coarse: true, short: 390 }).label === "a phone" && K.device({ coarse: true, short: 820 }).label === "a tablet" && K.device({ coarse: false, short: 1080 }).label === "a computer", "a device named by its kind, no maker's name");
  // the status line: never silent
  const st = (state, when) => K.status({ state, drive: "First drive", when, now: T(11, 0) });
  check(st("saved", T(10, 42)).text === "Saved to First drive, 10:42" && st("saved", T(10, 42)).tone === "ok", "saved: the drive and the time");
  check(st("saving").text === "Saving…" && st("offline").text === "Not saved: offline" && st("offline").tone === "bad", "saving, and offline said");
  check(st("again").text === "Sign in to First drive again" && st("again").act === "sign", "the sign-in ended: asked to sign in again, with Sign in");
  check(st("failed").act === "retry" && st("full").text === "Not saved: First drive is full" && st("ask").act === "ask" && st("off").text === "", "could not be reached, full, a question waiting; off says nothing");
  // how a file is sent (DRV part 1): one request up to the limit, a resumable session above it
  check(K.limit === 4 * 1024 * 1024 && K.way(K.limit) === "multipart" && K.way(K.limit - 1) === "multipart" && K.way(1024) === "multipart" && K.way(0) === "multipart", "up to the limit (4 MB) and at it: one multipart request", String(K.limit));
  check(K.way(K.limit + 1) === "resumable" && K.way(10.9 * 1024 * 1024) === "resumable" && K.way(NaN) === "resumable" && K.way(-1) === "resumable", "over the limit (a 10.9 MB data set), or a size unknown: a resumable session");
  // when Settings offers it: the first drive ready, at the app's own web address
  const ready = D.settings(CASES[4]), graph = D.settings(CASES[6]);
  check(K.offer({ drives: ready }).show && K.offer({ drives: ready }).ready && K.offer({ drives: ready }).drive.name === "First drive", "a drive ready: the switch offered");
  const host = K.offer({ drives: ready, hosted: true });
  check(host.show && !host.ready && /app's own web address/.test(host.line), "inside the preview: said that it works at the app's own web address", host.line);
  check(!K.offer({ drives: D.settings(CASES[3]) }).show && !K.offer({ drives: graph }).show && !K.offer({ drives: ready, file: true }).show && !K.offer({ drives: ready, viewer: true }).show, "not set up, another way of drive, a downloaded file or a viewer: not offered");
  // Choose from my drive beside Watch a folder on a computer (item 6)
  const comp = D.offer({ drives: ready, picker: true, coarse: false });
  check(!comp.show && comp.label === "Folder" && comp.beside && comp.side === "Drive" && comp.ready.length === 1 && comp.work, "a computer that can watch a folder: Drive beside Folder (bug 1's names)", J(comp));
  check(!D.offer({ drives: D.settings(CASES[3]), picker: true, coarse: false }).beside, "no drive ready: nothing beside");
}
const src = ["templates/drive.js", "templates/drive-saved-copy-parts.js", "../packages/ground-keeping/src/drive-saved-copy-parts.ts"].map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
check(!/\bdocument\.|querySelector|fetch\(|localStorage|indexedDB|addEventListener|window\.open/.test(src), "the rules name no screen and call nothing");
console.log(bad ? bad + " check(s) failed" : "All checks passed");
process.exit(bad ? 1 : 0);
