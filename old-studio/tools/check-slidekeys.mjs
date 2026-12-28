// The keys of the editing screen of a slide, one table (step PC1, point P44): node tools/check-slidekeys.mjs
// Read alone: a key once, each shown in the Help once, a key with Alt none of them, on a Mac the letters a field needs left to it.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = fs.readFileSync(path.join(ROOT, "templates", "slidekeys.js"), "utf8"), W = {}; new Function("window", "globalThis", SRC)(W, W);
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const K = W.PORTAL.slideKeys, press = (s, mac) => { const w = s.split("+"), k = w.pop() || "+", c = w.includes("Ctrl"), m = w.includes("Cmd"); return K.of({ key: k, code: "", ctrlKey: c, metaKey: m, shiftKey: w.includes("Shift"), altKey: w.includes("Alt") }, mac); };
check(!/\b(document|localStorage|addEventListener|navigator|setTimeout)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the table names no page, no screen and no store");
const combos = K.LIST.map((r) => [r.key, !!r.shift, !!r.plain].join()); check(new Set(combos).size === combos.length, "no two rows are one key", J(combos));
const ids = [...new Set(K.LIST.map((r) => r.id))], shown = K.SHOWN.flatMap((s) => s[2]); check(J(ids.slice().sort()) === J(shown.slice().sort()), "every key stands in the Help once, and the Help shows none the screen does not know", J([ids.filter((x) => !shown.includes(x)), shown.filter((x) => !ids.includes(x))]));
const want = { "Ctrl+l": "left", "Ctrl+e": "center", "Ctrl+r": "right", "Ctrl+k": "link", "Ctrl+m": "slide", F5: "show", "Shift+F5": "showhere", "Ctrl+Shift+>": "larger", "Ctrl+Shift+<": "smaller", "Ctrl+Shift+V": "bare", "Ctrl+v": "paste", "Ctrl+Shift+}": "front", "Ctrl+[": "bwd", "Ctrl+Shift+Z": "redo", "Ctrl+G": "group", "Ctrl+Shift+G": "ungroup" };
check(Object.keys(want).every((k) => press(k) === want[k]), "the keys people know", J(Object.keys(want).map((k) => [k, press(k)])));
check(["l", "F6", "Ctrl+Alt+l", "Ctrl+Shift+L", "Ctrl+Shift+R", "Ctrl+F5", "Ctrl+t", "Ctrl+w", "Ctrl+n", "Ctrl+p", "Ctrl+s", "Alt+F5", "Ctrl+Tab"].every((k) => press(k) === ""), "a letter alone, a key with Alt, the browser's own (its hard reload, tabs, windows, print) are none of them");
check(["Ctrl+e", "Ctrl+k", "Ctrl+l", "Ctrl+r"].every((k) => press(k, true) === "") && press("Cmd+k", true) === "link" && press("Cmd+e", true) === "center" && press("Ctrl+m", true) === "slide", "on a Mac Ctrl with a letter stays the field's; the command key gives the words' side and the link");
check(K.of({ key: "Ъ", code: "BracketRight", ctrlKey: true }) === "fwd" && press("Ctrl+Alt+]") === "fwd" && press("Ctrl+Alt+[") === "bwd" && K.of(null) === "", "a bracket by its place where the keyboard writes another letter there, and one written with AltGr");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
