// A source watches a folder (templates/watch.js, plan step U12): which file of a folder is newer, what is told and what autopilot does,
// Replace or Add by the source's own rule, what a browser that cannot open a folder is offered, as values against a stand-in browser.
// Run by tests/test_watch.py.
//   node tools/check-watch.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = fs.readFileSync(path.join(ROOT, "templates", "watch.js"), "utf8");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(SRC, ctx);
const W = ctx.window.PORTAL.watch, J = (x) => JSON.stringify(x);
const T = (d, h) => new Date(2026, 3, d, h || 9, 12).getTime();
const F = (name, d, extra) => Object.assign({ name, kind: "file", when: T(d), size: 1000 + d }, extra || {});

// 1. which file of a folder is newer
{
  const list = [F("costs-jan-mar.xlsx", 3), F("costs-apr.xlsx", 20), F("notes.docx", 10), { name: "old", kind: "directory", when: T(25) }];
  const p = W.pick(list, null, []);
  check(p.file && p.file.name === "costs-apr.xlsx", "nothing taken yet: the newest readable file", J(p.file));
  const last = { key: p.key, when: p.file.when };
  const q = W.pick(list, last, []);
  check(!q.file && q.why === "same", "the same file never twice: nothing newer", J(q));
  const r = W.pick(list.concat([F("costs-may.csv", 28)]), last, []);
  check(r.file && r.file.name === "costs-may.csv", "a file saved later is taken", J(r.file));
  const s = W.pick([F("costs-apr.xlsx", 20, { size: 999 })], last, []);
  check(!s.file && s.why === "same", "a file saved at the same time or before is not newer", J(s));
  const s2 = W.pick([F("costs-apr.xlsx", 22)], last, []);
  check(s2.file && s2.file.name === "costs-apr.xlsx", "the same name saved again later is a new file", J(s2));
  check(W.pick([], null, []).why === "empty" && W.pick([{ name: "x", kind: "directory", when: 1 }], null, []).why === "empty", "a folder with no file says so");
  const sk = W.pick(list, null, [W.key(F("costs-apr.xlsx", 20))]);
  check(sk.file && sk.file.name === "costs-jan-mar.xlsx", "a file refused or undone is skipped, never told twice", J(sk.file));
  const tmp = W.pick([F("~$costs.xlsx", 26), F(".~lock.costs.xlsx#", 27), F("costs.xlsx.crdownload", 28), F("costs-apr.xlsx", 20)], null, []);
  check(tmp.file && tmp.file.name === "costs-apr.xlsx" && !tmp.said.length, "a file being written, a lock file or a hidden one is never taken nor said", J(tmp));
  const tie = W.pick([F("b.csv", 20), F("a.csv", 20)], null, []);
  check(tie.file.name === "a.csv", "two saved at the same moment: by name, so the answer is always the same");
}
// 2. kept online only, a shortcut, a file this reader does not read
{
  const on = W.pick([F("costs-apr.xlsx", 20, { online: true }), F("costs-mar.xlsx", 10)], null, []);
  check(!on.file && on.why === "online" && on.name === "costs-apr.xlsx", "the newest kept online only: nothing taken, and which one is said", J(on));
  const sc = W.pick([F("Costs April.gsheet", 22), F("costs-apr.xlsx", 20)], null, []);
  check(sc.file && sc.file.name === "costs-apr.xlsx" && sc.said.length === 1 && sc.said[0].why === "shortcut", "a drive's own document type is a shortcut, said; the readable file is taken", J(sc));
  const only = W.pick([F("Costs April.gsheet", 22), F("plan.pdf", 21)], { key: "", when: T(15) }, []);
  check(!only.file && only.why === "shortcut" && only.said.length === 2 && only.said[1].why === "kind", "only a shortcut and a file it does not read are newer: nothing taken, both said", J(only));
  check(W.pick([F("x.lnk", 3), F("y.url", 4), F("z.webloc", 5)], null, []).said.every((s) => s.why === "shortcut"), "a system's links are shortcuts too");
}
// 3. its rows and months, when it was saved
{
  const d = { cols: ["month", "vendor", "amount"], rows: [["2026-02", 0, 1], ["2026-04", 1, 2], ["2026-01", 0, 3]] };
  const sp = W.span(d);
  check(sp.rows === 3 && sp.first === "2026-01" && sp.last === "2026-04" && sp.text === "Jan 2026 to Apr 2026", "rows and months", J(sp));
  check(W.span({ cols: ["month"], rows: [["2026-04"]] }).text === "Apr 2026" && W.span({ cols: ["a"], rows: [[1]] }).text === "no months", "one month; no month column");
  check(W.saved(T(3)) === "3 Apr 2026, 09:12" && W.saved(0) === "", "when saved, in one fixed form", W.saved(T(3)));
}
// 4. what is told and what autopilot does
{
  const file = { name: "costs-apr.xlsx", when: T(20) }, got = { span: { rows: 14, text: "Jan 2026 to Apr 2026" } };
  const wait = W.tell({ auto: false, rule: "add" }, file, got);
  check(wait.act === "wait" && J(wait.acts) === J(["use", "later", "useauto"]), "autopilot off: told and confirmed (Use it, Not now, Use it and switch on autopilot)", J(wait));
  check(wait.title === "A newer file was found: costs-apr.xlsx" && wait.line === "Saved 20 Apr 2026, 09:12 · 14 rows · Jan 2026 to Apr 2026 · it would be added to the data", "its name, when it was saved, rows and months, and what it would do", wait.line);
  check(wait.log === "Found costs-apr.xlsx; waiting for you.", "its line of the activity trail");
  const auto = W.tell({ auto: true, rule: "replace" }, file, got);
  check(auto.act === "use" && auto.acts[0] === "undo" && /^Picked up and used by autopilot/.test(auto.title) && /in place of the data$/.test(auto.line), "autopilot on: used at once and told, one Undo", J(auto));
  check(auto.log === "Picked up by autopilot: costs-apr.xlsx (14 rows, Jan 2026 to Apr 2026; replaced)", "autopilot's trail line", auto.log);
  // a source edited by hand (step DA4c1; the owner, 22 December 2026: "Ask me each time"): the question, with autopilot too
  const ask = W.tell({ auto: false, rule: "replace" }, file, got, 12), askAuto = W.tell({ auto: true, rule: "add" }, file, got, 1);
  check(ask.act === "ask" && J(ask.acts) === J(["replace", "mine"]) && ask.title === wait.title && / · this data source was edited by hand$/.test(ask.line) && /waits for you\.$/.test(ask.log) && askAuto.act === "ask" && J(askAuto.acts) === J(["replace", "mine"]),
    "DA4c1: a newer file for a source edited by hand is asked (Replace or Keep mine), with autopilot on too, never used at once", J([ask, askAuto.act]));
  check(J(W.tell({ auto: true, rule: "replace" }, file, got, 0)) === J(auto) && J(W.tell({ auto: false, rule: "add" }, file, got)) === J(wait) && W.tell({ auto: true }, { name: "notes.xlsx" }, { error: "It has no row of column names." }, 5).act === "refuse",
    "DA4c1: a source never edited is told as before, word for word; a file that cannot be read is refused, edited or not");
  // step HF3: a file two lines of which may hold the names of its columns waits, with autopilot, with Add and over a source edited by hand
  const open = [{ auto: true }, { auto: false, rule: "add" }, { auto: true, rule: "replace" }].map((w, i) => W.tell(w, file, Object.assign({ asks: { q: {}, sheet: "" } }, got), i));
  check(open.every((t) => t.act === "names" && J(t.acts) === J(["names", "later"]) && /stays as it is until you say which\.$/.test(t.line)), "a file whose row of names is a question is never used by itself, whatever the watch's rule", J(open));
  const no = W.tell({ auto: true }, { name: "notes.xlsx" }, { error: "It has no row of column names." });
  check(no.act === "refuse" && no.line === "It has no row of column names. Nothing changed." && J(no.acts) === J(["close"]), "a file that cannot be read changes nothing and says why, autopilot or not", J(no));
  check(W.used(file, got, "add", false) === "Used: costs-apr.xlsx (14 rows, Jan 2026 to Apr 2026; added)" && /^Undone: costs-apr.xlsx/.test(W.undone(file)), "Use it and Undo: their trail lines");
}
// 5. Replace or Add: the source's own rule
{
  check(W.how({ rule: "add" }, true) === "add" && W.how({ rule: "replace" }, true) === "replace" && W.how({}, true) === "replace", "the rule chosen when the folder was linked; replace by default");
  check(W.how({ rule: "add" }, false) === "replace", "a source that cannot add replaces");
}
// 6. the line a source says in the Data Factory, what a browser without folder access is offered, what is kept
{
  check(W.line({ on: false }) === "" && W.line(null) === "", "a source that watches nothing says nothing");
  check(W.line({ on: true, folder: "Vendor costs", auto: true, last: { name: "costs-apr.xlsx", at: T(20) } }) === "Watching Vendor costs · Autopilot on · Last picked up: costs-apr.xlsx, 20 Apr 2026, 09:12", "watching, autopilot, last pick-up");
  check(/Nothing picked up yet$/.test(W.line({ on: true, folder: "F" })), "nothing picked up yet");
  // step CL7: what waits is said first in the source's line (the bell that listed it is out of the code), each of the three by its own words; its act in the menu
  const base = { on: true, folder: "F", auto: false };
  check(/^A newer file waits · Watching F · Autopilot off · /.test(W.line(Object.assign({ wait: "file" }, base))) && W.WAIT_ACTS.file === "Load the newer file", "a newer file that waits is said first in the line, and its act is Load the newer file", W.line(Object.assign({ wait: "file" }, base)));
  check(/^The folder asks for permission again · Watching F · /.test(W.line(Object.assign({ wait: "allow" }, base))) && W.WAIT_ACTS.allow === "Allow the folder again", "a folder to allow again is said first, and its act is Allow the folder again");
  check(/^The drive asks you to sign in again · Following F · /.test(W.line(Object.assign({ wait: "sign", via: { d: "d1" } }, base))) && W.WAIT_ACTS.sign === "Sign in again", "a drive to sign in to again is said first, and its act is Sign in again");
  check(W.line(Object.assign({ wait: "<b>" }, base)) === W.line(base) && W.line(Object.assign({ wait: "file" }, { on: false })) === "" && !("wait" in (W.sound({ a: Object.assign({ wait: "file" }, base) }).a || {})), "a wait of no known kind says nothing, a source that watches nothing says nothing, and what waits is never kept");
  check(W.offer({ picker: true }).ok && !W.offer({ picker: false }).ok && !W.offer({ picker: true, coarse: true }).ok, "Chrome and Edge on a computer; not a browser without the folder picker, not a phone");
  check(W.offer({}).why === "Chrome and Edge on a computer can watch a folder." && /organization/.test(W.offer({ picker: true, refused: true }).why), "the owner's words for a greyed Folder (observation 395: Upload stands beside it), and an organization's refusal said");
  const s = W.sound({ abcd1234: { on: 1, folder: "<b>F</b>", auto: "yes", rule: "x", last: { key: "k", name: "n", when: "5", at: 6 }, skip: ["a", "", 3], code: "alert(1)" }, "BAD!": { on: true } });
  check(J(Object.keys(s)) === J(["abcd1234"]) && s.abcd1234.folder === "b F /b" && s.abcd1234.rule === "replace" && s.abcd1234.auto === true && s.abcd1234.last.when === 5 && J(s.abcd1234.skip) === J(["a", "3"]) && !("code" in s.abcd1234), "what is kept is cleaned: values only", J(s));
}
// 7. what a pick that takes nothing says
{
  const on = W.nothing({ why: "online", name: "costs-apr.xlsx", said: [] });
  check(/kept online only: costs-apr.xlsx$/.test(on.title) && /keep the folder on this device/.test(on.line) && /Nothing changed\.$/.test(on.line), "kept online only: the fix is said (keep the folder on this device)", J(on));
  const sc = W.nothing({ why: "shortcut", name: "C.gsheet", said: [{ name: "C.gsheet", why: "shortcut" }] });
  check(/shortcut, not a file\. Save a spreadsheet file or a CSV there\.$/.test(sc.said[0]), "a shortcut: the team saves a spreadsheet file or CSV there", J(sc));
  check(W.nothing({ why: "same" }, T(3)).line === "Last looked 3 Apr 2026, 09:12." && W.nothing({ why: "empty" }).title === "The folder holds no file yet.", "nothing newer; an empty folder");
}
console.log(bad ? bad + " failed" : "All checks passed");
process.exit(bad ? 1 : 0);
