// The one Bring in window's rules, in Node (plan step OL6 of docs/plan-editor.md, section 17, step OL-4; the owner's observations 250,
// 253 and 275). templates/bringin.js (PORTAL.bringin) is read here alone with the core engine's table: its rules are values in, values
// out (what a make accepts, which make a file is, which ways stand on a surface, the newest fitting file of a folder), and it is the
// ONE place of the code that holds a file input, a folder chooser or a way to a drive's window: every other file of templates/ is read
// and must hold none. tests/test_bringin.py runs this.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
const W = {}; for (const f of ["core-switchboard.js", "core.js", "register-json-sentence-patterns-names.js", "register-descriptions.js", "register.js", "pictures-brought-in.js", "pictures.js", "bringin.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const B = W.PORTAL.bringin, C = W.PORTAL.core, SRC = read("templates", "bringin.js"); W.PORTAL.register.take(JSON.parse(read("templates", "register.json")));

// 1. what a place accepts
check(J(B.exts(".PNG, .jpg,image/png,.jpg,, .svg ,nonsense,.toolongending1")) === J([".png", ".jpg", ".svg"]), "an accept list's endings: lower case, each once, kinds and nonsense left out", J(B.exts(".PNG, .jpg,image/png,.jpg,, .svg ,nonsense,.toolongending1")));
check(B.fits("Photo.PNG", "", ".png,.jpg") && !B.fits("notes.txt", "text/plain", ".png,.jpg") && B.fits("x", "image/gif", "image/*") && !B.fits("x", "text/plain", "image/*") && B.fits("a.bin", "image/png", ".jpg,image/png") && B.fits("anything", "", "") && !B.fits("png", "", ".png") && !B.fits("", "", ".png"),
  "a file fits by its ending, or by its kind where the list names a kind; an empty list takes everything; a name with no ending fits no ending");
// 2. what is made
{
  const M = B.makes(["slides", { id: "source", accept: ".csv,.xlsx" }, "slides", { id: "Bad Id", name: "x" }, { id: "own", name: "My <b>thing</b>", accept: ".abc" }, "nothing", null, 7]);
  check(J(M.map((m) => m.id)) === J(["slides", "source", "own"]) && M[0].name === "Slides" && M[0].where === "slides" && M[1].where === "data" && M[1].accept === ".csv,.xlsx" && M[2].name === "My b thing /b" && M[2].where === "" && !/[<>]/.test(J(M)),
    "a place's makes cleaned: a known make by its id, a narrower one by its own accept, each once, markup out of a name, an unknown id with no name refused; slides are of slides, a data source of the Data Factory", J(M.map((m) => [m.id, m.name, m.where])));
  const two = B.makes(["source", "slides"]);
  check(B.makeFor({ name: "q3.xlsx" }, two, "source") === "source" && B.makeFor({ name: "deck.pptx" }, two, "source") === "slides" && B.makeFor({ name: "page.html" }, two, "source") === "source" && B.makeFor({ name: "page.html" }, two, "slides") === "slides" && B.makeFor({ name: "movie.mp4" }, two, "source") === "" && B.makeFor(null, two, "source") === "",
    "the make a file is: the one chosen when it fits (an HTML page is a data source or slides, as chosen), else the first that fits (a presentation file chosen under A data source makes slides), else none");
  check(Object.keys(B.MAKES).every((k) => B.MAKES[k].name && B.MAKES[k].accept && B.MAKES[k].takes && Array.isArray(B.MAKES[k].icon)) && ["slides", "source", "pic", "table", "template"].every((k) => B.MAKES[k]) && !B.MAKES.dash && !B.MAKES.figures,
    "every make of the table has its name, what it accepts, the line that says so and an icon: slides, a data source, a picture, a table, a template among them; no make turns a file into a dashboard (step DA3d3)");
  check(/A spreadsheet, CSV, JSON or a table in HTML; A presentation file/.test(B.takes(two)) && B.takes(B.makes([{ id: "own", name: "X", accept: ".abc,.def" }])) === ".abc, .def" && B.makes([{ id: "source", accept: ".csv,.xlsx" }])[0].takes === B.MAKES.source.takes && B.makes([{ id: "pic", accept: ".bmp" }])[0].takes === "", "what a place takes is said from its makes: a make narrowed inside its own endings keeps its line, one widened or of the place's own is said by its endings", B.takes(two));
}
// 3. the three ways are the core engine's switches (observation 275)
{
  check(J(B.WAYS) === J(["up", "fold", "drive"]) && B.WAYS.every((w) => C.row(w) && C.row(w).group === "data"), "the three ways are the three Bring data in rows of the core engine's table, in their one order");
  // step DA3d2 (the owner's D-3, "A dash"): a dashboard only reads, so what is brought in for one asks the column Data Factory, by this one rule
  const sw = C.set(C.set({}, "fold", "slides", false), "drive", "data", false), core = { allowed: (id, where) => C.allowed(id, where, sw) };
  check(J(B.ways("slides", core)) === J(["up", "drive"]) && J(B.ways("dashboards", core)) === J(["up", "fold"]) && J(B.ways("data", core)) === J(["up", "fold"]) && J(B.ways("", core)) === J(B.WAYS) && J(B.ways("slides", { allowed: () => false })) === "[]" && J(B.ways("slides", null)) === J(B.WAYS),
    "a way switched off on a surface in Admin Control is not offered there and still is on the other; what is brought in for a dashboard asks the column Data Factory (DA3d2); a place of neither surface offers each way on either; with all three off none is offered", J([B.ways("slides", core), B.ways("dashboards", core)]));
  const kept = { allowed: (id, where) => C.allowed(id, where, B.WAYS.reduce((k, w) => C.set(k, w, "dashboards", false), {})) };
  check(B.WAYS.every((w) => C.state(w, "dashboards").is === "none" && C.state(w, "data").is === "on" && C.state(w, "slides").is === "on") && J(B.ways("dashboards", kept)) === J(B.WAYS) && J(B.ways("", kept)) === J(B.WAYS) && !B.makes(["dash"]).length && /where === "dashboards" \|\| where === "data" \? "data"/.test(SRC) && (SRC.match(/C\.allowed\(w, /g) || []).length === 3 && !/C\.allowed\(w, "dashboards"\)/.test(SRC),
    "DA3d2: the Dashboard column of the three rows is a dash; a switch kept there before decides nothing; the rule is said once, in `ways`, which never asks the table for a dashboard");
  const both = C.set(C.set({}, "up", "slides", false), "up", "data", false), core2 = { allowed: (id, where) => C.allowed(id, where, both) };
  // the third surface (step DA3c2): a data source's own page asks for "data"; each way off there is off there (and for a dashboard's
  // bring-in, step DA3d2), slides untouched; a place of neither surface asks Slides and Data
  const dat = (id) => ({ allowed: (r, where) => C.allowed(r, where, C.set({}, id, "data", false)) }), dAll = { allowed: (r, where) => C.allowed(r, where, B.WAYS.reduce((k, w) => C.set(k, w, "data", false), {})) };
  check(J(B.ways("data")) === J(B.WAYS) && B.WAYS.every((w) => B.ways("data", dat(w)).indexOf(w) < 0 && B.ways("data", dat(w)).length === 2 && J(B.ways("dashboards", dat(w))) === J(B.ways("data", dat(w))) && J(B.ways("slides", dat(w))) === J(B.WAYS) && J(B.ways("", dat(w))) === J(B.WAYS))
    && J(B.ways("data", dAll)) === "[]" && J(B.ways("dashboards", dAll)) === "[]" && J(B.ways("", dAll)) === J(B.WAYS) && J(B.ways("data", kept)) === J(B.WAYS) && B.dropWhy("data") === "" && B.dropWhy("dashboards") === "",
    "DA3c2, DA3d2: the three ways stand on the surface data (a data source's own page, and what is brought in for a dashboard); each switched off there is off there, the slides' and a place of neither untouched; a way off on slides stays on data", J(B.WAYS.map((w) => B.ways("data", dat(w)))));
  check(J(B.ways("", core2)) === J(["fold", "drive"]) && B.ways("slides", core2).indexOf("up") < 0, "Upload switched off on slides and on data is off on a place of neither too (the home's band, the icons, the assistant: observation 396)", J(B.ways("", core2)));
}
// 3b. the make of a data source brought in by itself (step DA3d1): of the surface data, so its three ways are that surface's switches
{
  const M = B.makes(["source"])[0], one = (w) => ({ allowed: (r, where) => C.allowed(r, where, C.set({}, w, "data", false)) }), dash = { allowed: (r, where) => C.allowed(r, where, B.WAYS.reduce((k, w) => C.set(k, w, "dashboards", false), {})) };
  check(M && M.id === "source" && M.name === "A data source" && M.where === "data" && J(B.exts(M.accept)) === J([".html", ".htm", ".json", ".csv", ".xlsx", ".xlsm", ".txt", ".tsv", ".tab"]) && M.takes === "A spreadsheet, CSV, JSON or a table in HTML",
    "DA3d1: the make `source` is a data source by itself, of the surface data, and takes what a dashboard's file may be", J(M));
  check(J(B.ways(M.where)) === J(B.WAYS) && B.WAYS.every((w) => B.ways(M.where, one(w)).indexOf(w) < 0 && B.ways(M.where, one(w)).length === 2) && J(B.ways(M.where, dash)) === J(B.WAYS),
    "DA3d1: its Upload, Folder and Drive ask Admin Control's column Data Factory: each switched off there is not offered, and the Dashboard column's switches do not touch it");
  check(B.makeFor({ name: "orders.csv" }, B.makes(["source"])) === "source" && B.makeFor({ name: "deck.pptx" }, B.makes(["source"])) === "" && B.takes(B.makes(["source"])) === "A spreadsheet, CSV, JSON or a table in HTML",
    "DA3d1: a file of figures is made a data source there; a file that is none fits nothing and is refused in the engine's words");
  const doc = fs.readFileSync(path.join(ROOT, "templates", "shell", "documents.js"), "utf8");
  check(/from: "source-new", where: "data", makes: \["source", "slides"\]/.test(doc) && !/id: "dash"|where: "dashboards"/.test(doc.slice(doc.indexOf("function brOpen("), doc.indexOf("function pgBase("))) && ((doc + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-keeping", "src", "documents-backup.ts"), "utf8") + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-links", "src", "documents-formulas-across-sources.ts"), "utf8")).match(/function brOpen\(/g) || []).length === 1 && /bringin && SRC\) PORTAL\.bringin\.zone\(box, \{ where: BR_WAY\.where/.test(doc),
    "DA3d1, DA3d3: New data source is the one window asked for the surface data with the make `source` (its rail and its drop zone alike; a presentation file chosen there is made as slides), never a second window; the window has no way that turns a file into a dashboard");
}
// 4. a folder's newest fitting file
{
  const L = [{ name: "old.csv", kind: "file", when: 10 }, { name: "new.csv", kind: "file", when: 30 }, { name: "newest.pptx", kind: "file", when: 40 }, { name: "sub", kind: "directory" }, { name: "~$lock.csv", kind: "file", when: 99 }, { name: ".hidden.csv", kind: "file", when: 98 }, null];
  check(B.newest(L, ".csv,.xlsx").name === "new.csv" && B.newest(L, ".pptx").name === "newest.pptx" && B.newest(L, ".png") === null && B.newest(null, ".csv") === null,
    "the newest file of a folder that fits what is made; a folder inside it, an editor's lock file and a hidden file are never taken; nothing fitting gives nothing");
}
// 5. one implementation: the only picker of the code
{
  const files = []; (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(js|html)$/.test(e.name)) files.push(p); }); })(path.join(ROOT, "templates"));
  const PICK = /type\s*[:=]\s*["']file["']|showDirectoryPicker\s*\(|showOpenFilePicker\s*\(|webkitdirectory/, others = files.filter((p) => path.basename(p) !== "bringin.js" && PICK.test(fs.readFileSync(p, "utf8"))).map((p) => path.relative(ROOT, p));
  check(!others.length, "no place makes a picker of its own: a file input, a folder chooser or a file chooser stands in templates/bringin.js alone", others.join(", "));
  check((SRC.match(/type: "file"/g) || []).length === 1 && (SRC.match(/showDirectoryPicker\(/g) || []).length === 1, "and there it stands once: one file input, one folder chooser");
  const rel = (p) => path.relative(path.join(ROOT, "templates"), p).replace(/\\/g, "/");
  const callers = files.filter((p) => /bringin\.(go|open|buttons|rail|offer)\(|bringIn\(\{/.test(fs.readFileSync(p, "utf8"))).map(rel).sort();
  // (the home's band brings its pictures in on the slide's editing screen since observation 458: editor/insert.js and the pane's file rows; a file dropped on the home lands through the engine's `zone`)
  const want = ["assist.js", "editor/blocks.js", "editor/dashpanel.js", "editor/drawing.js", "editor/files.js", "editor/insert.js", "editor/screen.js", "icons.js", "panel.js", "shell/documents.js", "shell/templates.js"];
  check(want.every((f) => callers.includes(f)), "every place that brings something in goes through the one engine: Your documents and Sources, Templates, a dashboard's and a slide's places (the home's band among them), a block, the right pane's file rows, the icon picker, the assistant", want.filter((f) => !callers.includes(f)).join(", "));
  // a place's Upload, Folder and Drive act at once (observations 393, 395, 398): the window is opened in one place alone, where no screen
  // stands under it (a presentation's file from the Templates screen's Upload card, which shuts that screen first)
  const wins = files.filter((p) => /bringin\.open\(/.test(fs.readFileSync(p, "utf8"))).map(rel).sort(), winCalls = files.reduce((n, p) => n + (fs.readFileSync(p, "utf8").match(/\bbringWin\((?:\{|dkWay)/g) || []).length, 0);
  check(J(wins) === J(["shell/documents.js"]) && winCalls === 1 && /function dkPick\(into\) \{ bringWin\(dkWay\(into\)\)/.test(read("templates", "shell", "templates.js")) && /function bringIn\(o\) \{[^\n]*B\.go\(o\.way, o\) : B\.offer\(o\)/.test(read("templates", "shell", "documents.js")) && /function bringIn\(o\) \{[^\n]*P\.bringin\.go\(o\.way, o\) : P\.bringin\.offer\(o\)/.test(read("templates", "editor", "head.js")),
    "no Bring in window stacks over a screen: a place's Upload, Folder and Drive act at once (`go`; a place of one control shows the three right under it, `offer`, observation 393 with the rule never to remove a capability); the window is opened once, for a presentation's file where no screen stands under it", J(wins) + " " + winCalls);
  // a place of one control keeps Folder and Drive (the owner's rule "never remove a capability already built"): no place but a source's and
  // Bring your figures' own drop place asks the engine for Upload alone
  const ups = files.filter((p) => path.basename(p) !== "bringin.js" && /bringin\.go\(\s*"up"/.test(fs.readFileSync(p, "utf8"))).map(rel).sort();
  check(J(ups) === J(["shell/documents.js"]) && ((read("templates", "shell", "documents.js") + read("..", "packages", "ground-keeping", "src", "documents-backup.ts") + read("..", "packages", "ground-links", "src", "documents-formulas-across-sources.ts")).match(/bringin\.go\(\s*"up"/g) || []).length === 1 && /function offer\(opts\)/.test(SRC) && /W\.length === 1\) return go\(W\[0\], opts\)/.test(SRC) && /function rail\(opts\)/.test(SRC),
    "every place that brings a file in keeps Upload, Folder and Drive: in its own screen as the one rail (`rail`), or right under a control of one button (`offer`, one way allowed: at once); Upload alone is asked only by Bring your figures' drop place, whose rail holds the three", J(ups));
  // one drop engine (observation 396): no file but the engine reads a dropped file or asks whether files are being dragged
  const DROP = /dataTransfer\s*\.\s*files|["']Files["']/, droppers = files.filter((p) => path.basename(p) !== "bringin.js" && DROP.test(fs.readFileSync(p, "utf8"))).map(rel);
  check(!droppers.length, "every place that takes a dropped file uses the engine's one drop zone (PORTAL.bringin.zone): no other file reads a dropped file", droppers.join(", "));
  const zones = files.filter((p) => /bringin\.zone\(/.test(fs.readFileSync(p, "utf8"))).map(rel).sort(), zw = ["assist.js", "editor/gestures.js", "icons.js", "panel.js", "shell/documents.js", "shell/templates.js", "views/home.js"];
  check(zw.every((f) => zones.includes(f)) && /dropWhy\(typeof o\.where === "function"/.test(SRC) && /classList\.add\("bi-over"\)/.test(SRC), "the drop zone stands at every place a file is dropped (the editing screen, the home and its band, Bring your figures, Templates, the right pane, the icons, the assistant), always asks Upload's switch and lights one class", zw.filter((f) => !zones.includes(f)).join(", "));
  const shell = read("templates", "shell.html");
  check(shell.indexOf('id="shell-bringin"') > 0 && shell.indexOf('id="shell-core"') < shell.indexOf('id="shell-bringin"') && shell.indexOf('id="shell-bringin"') < shell.indexOf('id="shell-app"'), "the component is loaded once, after the core engine and before the app");
  check(/PORTAL\.bringin\.seam\.folder = /.test(read("templates", "shell", "watched.js")) && /PORTAL\.bringin\.seam\.drive = /.test(read("templates", "shell", "drive.js")) && !/function wtList|function wtCannot|function wtChoose\b/.test(read("templates", "shell", "watched.js")),
    "the watched folder and the drive hand the window their rules through its seam; their own windows and the folder's second listing are gone");
}
// 6. the house's window, tokens only
{
  const css = read("templates", "shell.css"), i = css.indexOf("/* ---- the Bring in window"), j = css.indexOf("/* ---- end of the Bring in window"), blk = i >= 0 && j > i ? css.slice(i, j) : "";
  check(!!blk && !/#[0-9a-fA-F]{3,8}\b|rgb\(/.test(blk) && /win\.open\(\{ id: "bringin", cls: "bi-card"/.test(SRC) && /"seg bi-seg"/.test(SRC) && /br-drop/.test(SRC), "the window is the house's own window, pills and drop place; its styles write no colour of their own");
}
console.log(bad ? "\n" + bad + " check(s) failed" : "\nall passed"); process.exit(bad ? 1 : 0);
