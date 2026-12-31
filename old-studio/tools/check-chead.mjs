// A chart's head and its three dots as values (plan step U5): node tools/check-chead.mjs
// The rules of templates/views/lib/widgets/chead.js (PORTAL.chead) are pure: no page, no screen. Read here alone, they must give a
// dashboard's tile and a chart on a slide the same head (form, Measure, By), the same three dots in the same order (each place the entries
// it can do), the source arrow and the filter icon by one rule, and a change made in the head through the page's own rule (`win`,
// which window adds a chart, was deleted with the hidden shortcut by plan step D6).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "widgets", "chead.js"), "utf8");
const P = {}; new Function("PORTAL", SRC)(P);
const H = P.chead, J = JSON.stringify;
// alone (no core engine: a downloaded file), a row answers as it starts: a chart's head on a dashboard, not on a slide (step AF-E1)
const alone = [H.on("dash"), H.on("slide"), H.dots({ where: "slide", mode: "edit", can: true, kind: "far", from: "c" }).length, H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", can: true, kind: "own", from: "c", here: "c" }).length > 0];
// the core engine's one table, as the app holds it (templates/core.js, templates/register.json): its row `chead`, Admin Control's switches
globalThis.PORTAL = P; new Function(fs.readFileSync(path.join(ROOT, "templates", "core-switchboard.js"), "utf8"))(); new Function(fs.readFileSync(path.join(ROOT, "templates", "core.js"), "utf8"))();
P.core.take(JSON.parse(fs.readFileSync(path.join(ROOT, "..", "packages", "ground-switchboard", "src", "register-table.json"), "utf8")).core);
const SW = (admin) => { P.company = { admin: P.core.clean(admin || {}) }; };
SW({ chead: ["slides"] });      // the head switched on for slides: a slide's chart and a dashboard's tile are asked alike
check(!/\b(document|window|localStorage|querySelector|addEventListener|getComputedStyle)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

const d = { form: "columns", m: "amount", dims: ["month"], title: "Amount by month" };
const src = { forms: [["columns", "Columns"], ["bars", "Bars"], ["line", "Line"]], measures: [["amount", "Amount"], ["hours", "Hours"]], dims: [["month", "Month"], ["coe", "CoE"], ["type", "Employee type"]] };
const onDash = H.head(Object.assign({ d, page: "Chargeback", href: "#chargeback", from: "chargeback", here: "chargeback", mode: "edit" }, src));
const farDash = H.head(Object.assign({ d, page: "Chargeback", href: "#chargeback", from: "chargeback", here: "mine", mode: "edit" }, src));
const onSlide = H.head(Object.assign({ d, page: "Chargeback", href: "#chargeback", from: "chargeback", here: "", mode: "edit" }, src));
const strip = (x) => { const o = JSON.parse(J(x)); delete o.arrow; return o; };
check(J(strip(onDash)) === J(strip(onSlide)) && J(farDash) === J(onSlide), "a dashboard's tile and a chart on a slide get the same head: form, Measure, By", J([onDash, onSlide]));
check(onSlide.form.now === "columns" && onSlide.form.list.length === 3 && onSlide.m.word === "Amount" && onSlide.by.word === "Month" && onSlide.kept, "the head says its form and the forms that can show it, its measure and grouping by name; on the editing screen a change is kept");
check(onDash.arrow === null && onSlide.arrow && onSlide.arrow.tip === "From Chargeback: open it" && onSlide.arrow.href === "#chargeback", "the source arrow leads to the page its figures come from; a tile of the dashboard's own data has none", J(onSlide.arrow));
check(J(H.by(src.dims, { dims: ["month"], split: "type" }).map((x) => x[0])) === J(["month", "coe"]) && J(H.by(src.dims, { dims: ["coe", "month"] }).map((x) => x[0])) === J(["coe", "type"]), "By offers the first grouping and every one the chart does not already use or split by");
const flt = H.head(Object.assign({ d, page: "Chargeback", from: "chargeback", here: "", on: 2, mode: "read" }, src));
check(flt.filter && flt.filter.n === 2 && /2 filters on/.test(flt.filter.words) && !flt.kept && H.head(Object.assign({ d, page: "C", on: 0 }, src)).filter === null, "the filter icon shows only while a filter is on; read, a change is not kept");
const inFile = H.head(Object.assign({ d, page: "Chargeback", href: "#chargeback", from: "chargeback", here: "", on: 2, held: true, mode: "file" }, src));
check(H.head({ d: null }) === null && inFile && J(inFile.form) === J(onSlide.form) && J(inFile.m) === J(onSlide.m) && J(inFile.by) === J(onSlide.by) && !inFile.kept && !inFile.back && inFile.filter === null && inFile.arrow.href === "" && inFile.arrow.tip === "From Chargeback",
  "no description: no head; a downloaded file (plan step U11): the same form, Measure and By, its source named without a way there, no filter icon, nothing kept", J(inFile));
const fd = H.dots({ where: "file", rows: true, many: "lines", kind: "own", can: true, mode: "edit" }), fd0 = H.dots({ where: "file" });
check(J(fd.map((x) => x.k)) === J(["sheet", "picture", "copypic", "lines"]) && fd[0].word === "Its figures as a spreadsheet" && fd[1].word === "The tile as a picture" && fd[2].word === "Copy as a picture" && fd[3].word === "The lines behind it" && J(fd0.map((x) => x.k)) === J(["sheet", "picture", "copypic"]) && !fd.some((x) => x.bad || x.fold),
  "a file's three dots (plan step U11): its figures as a spreadsheet, the tile as a picture, the same picture copied (step PC1b), the lines behind it where the file holds lines; nothing that arranges", J(fd));
check(H.head(Object.assign({ d: { form: "pie", m: "amount", dims: [] } }, src)).by === null, "a chart with no grouping has no By");

// three dots: one order, one menu; each place the entries it can do
const K = (l) => l.map((x) => x.k).join(",");
const dashFar = H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", kind: "far", can: true, rows: true, from: "chargeback", here: "mine", slides: 1, downloads: 0 });
const slideEd = H.dots({ where: "slide", mode: "edit", can: true, kind: "far", from: "chargeback", here: "" });
check(K(slideEd) === "change,from,open,remove" && K(dashFar) === "change,from,open,tab,slide,note,width,earlier,later,remove", "a slide's chart and a dashboard's tile from the same page: the same entries in the same order; a dashboard adds its own arranging", K(dashFar) + " | " + K(slideEd));
const common = K(dashFar.filter((x) => slideEd.some((y) => y.k === x.k)));
check(common === K(slideEd), "every entry of a slide's chart stands on a dashboard's tile, in the same place");
check(J(H.ORDER.filter((k) => dashFar.concat(slideEd).some((x) => x.k === k))) === J(dashFar.concat(slideEd).map((x) => x.k).filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => H.ORDER.indexOf(a) - H.ORDER.indexOf(b))), "the entries follow the one order");
const own = H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "own", can: true, rows: false, from: "chargeback", here: "chargeback", others: 2, slides: 1, downloads: 3 });
check(K(own) === "change,from,tab,send,slide,note,download,remove" && own.filter((x) => x.fold).map((x) => x.k).join() === "tab,send,slide,download" && own.slice(-1)[0].bad, "a reader's own KPI: no Open its page (its own data), Send and Download where it has them; Remove last, in red");
check(K(H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "std", can: true, here: "chargeback", from: "chargeback" })) === "change,tab,note,remove", "a standard tile: its figures come from the page itself, so no Figures from");
check(K(H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "std", can: true, here: "chargeback", from: "chargeback", others: 2 })) === "change,tab,send,note,remove" && K(H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "far", can: true, here: "page-ab12", from: "chargeback", others: 1 })).indexOf("send") >= 0 && K(H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "part", can: true, here: "x", from: "x", others: 3 })).indexOf("send") >= 0 && K(H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "part", can: true, here: "x", from: "x", others: 0 })).indexOf("send") < 0, "Send to… on every tile with somewhere to go: a standard one, one sent from elsewhere, and a part too (its copy; step NF5, fault 12), none without a dashboard to go to");
check(own.filter((x) => x.k === "send")[0].word === "Send to…", "its word is Send to…, as on a slide (plan step U18)");
check(K(H.dots({ where: "slide", mode: "read", kind: "far", from: "chargeback", here: "", held: true })) === "open,back" && K(H.dots({ where: "slide", mode: "present", kind: "far", from: "chargeback", held: true })) === "back", "read, a slide's chart opens its page and goes back to the view kept; presented, only back");
check(K(H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "own", can: false, from: "x", here: "x" })) === "", "a dashboard that cannot be arranged here offers nothing to change");
check(H.dots({ where: "slide", mode: "edit", can: true, kind: "far", from: "c" }).filter((x) => x.k === "remove")[0].word === "Remove from this slide" && H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", kind: "own", can: true, from: "c", here: "c" }).filter((x) => x.k === "remove")[0].word === "Remove from this page", "each says where it is removed from");

const pic = (o) => K(H.dots(Object.assign({ where: "dash", kind: "own", can: true, from: "x", here: "x", downloads: 2, pic: true }, o)));
check(pic({ mode: "read" }) === "change,from,download,copypic,remove" && pic({ mode: "edit", can: false }) === "download,copypic" && pic({ mode: "present" }) === "", "Copy as a picture stands right after Download, for whoever may read the tile, never while presented (point B79)", pic({ mode: "read" }));

// a change in the head, by the page's own rule
const put = (d0, k, v) => k === "form" && v === "pie" ? { why: "A pie shows one grouping." } : { d: Object.assign({}, d0, k === "dim.0" ? { dims: [v].concat(d0.dims.slice(1)) } : { [k]: v, title: k === "form" ? "made again" : d0.title }) };
const c1 = H.change(d, "form", "bars", put), c2 = H.change(d, "by", "coe", put), c3 = H.change(d, "form", "pie", put), c4 = H.change(d, "m", "hours", put);
check(c1.d.form === "bars" && c1.d.title === "Amount by month" && J(c2.d.dims) === J(["coe"]) && c4.d.m === "hours", "a form, a grouping or a measure changed through the page's rule; a new form keeps the title", J([c1, c2, c4]));
check(c3.why === "A pie shows one grouping." && H.change(d, "size", 1, put).why && H.change(d, "m", "x", null).why, "what the page cannot show is said, never drawn");
check(J(d) === J({ form: "columns", m: "amount", dims: ["month"], title: "Amount by month" }), "the description given is left as it was");

// which parts of a live chart a place shows (plan step NF3; the owner's observation 150, fault 13): as the row `chead` starts
SW({});
const pS = H.parts({ where: "slide", title: "Amount by month" }), pS0 = H.parts({ where: "slide", title: "  " }), pSf = H.parts({ where: "slide", on: 1 }), pD = H.parts({ where: "dash" }), pN = H.parts();
check(!pS.head && !pS.dots && !pS.arrow && !pS.filter && pS.title, "a live chart on a slide reads as a picture of a chart: no head, no three dots, no source arrow; its own title where it has one");
check(!pS0.title && !H.parts({ where: "slide" }).title && pSf.filter && !pSf.head, "a slide's chart without a title of its own shows none; the filter icon only while a click on a mark filters it");
check(pD.head && pD.dots && pD.arrow && pD.title && !pD.filter && J(pN) === J(pD) && H.parts({ where: "dash", on: 2 }).filter, "a dashboard's tile keeps every part as before: head, three dots, arrow, title; the filter icon while a filter is on");
// the head's filter button (plan step FT1, observation 202): how many filters of its own are on; none in a file; a change by the page's rule
const f0 = H.head({ d, measures: [["amount", "Amount"]], dims: [["month", "Month"]] }).filt, f2 = H.head({ d: Object.assign({}, d, { f: { coe: ["A", "B"], country: ["X"], fn: [] } }) }).filt;
const putF = (d0, k, v) => { const o = JSON.parse(J(d0)); o.f = o.f || {}; if (v.length) o.f[k.slice(2)] = v; else delete o.f[k.slice(2)]; return { d: o }; };
const cF = H.change(d, "f.coe", ["A"], putF), cBad = H.change(d, "f.coe", "A", putF), cDeep = H.change(d, "f.a.b", ["A"], putF);
check(f0 && f0.n === 0 && f0.tip === "Filters of its own" && f2.n === 2 && f2.tip === "2 filters of its own" && H.head({ d: Object.assign({}, d, { f: { coe: ["A"] } }) }).filt.tip === "1 filter of its own" && H.head({ d, mode: "file" }).filt === null,
  "FT1: the head says its filter button: how many columns are filtered (an empty one is not counted), its words; none in a downloaded file", J([f0, f2]));
check(cF.d && J(cF.d.f) === J({ coe: ["A"] }) && cF.d.title === d.title && !!cBad.why && !!cDeep.why, "FT1: a filter changed in the head goes through the page's own rule, a list of values for one column; anything else is refused", J([cF, cBad, cDeep]));

// a chart its file made, changed since (plan steps FT2 and OT1, observations 236 and 245): an ordinary chart tile whose three dots say
// "Back to the chart as designed", before Remove; only where it can be changed; a standard tile (a page's own drawing) never has it
const sM = H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", kind: "own", can: true, here: "p", from: "p", mine: true }), sR = H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "own", can: true, here: "p", from: "p", mine: true });
check(K(sM) === "change,from,tab,note,designed,remove" && K(sR) === "change,from,tab,note,designed,remove" && sM.filter((x) => x.k === "designed")[0].word === "Back to the chart as designed"
  && K(H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", kind: "own", can: true, here: "p", from: "p" })).indexOf("designed") < 0 && K(H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", kind: "std", can: true, here: "p", from: "p", mine: true })).indexOf("designed") < 0
  && K(H.dots({ where: "dash", tabs: true, notes: true, mode: "present", kind: "own", can: true, here: "p", from: "p", mine: true })) === "" && K(H.dots({ where: "slide", mode: "edit", can: true, kind: "own", from: "p", mine: true })) === "",
  "OT1: a chart its file made, changed since, offers Back to the chart as designed, before Remove; none unchanged, on a standard tile or presented (a slide, the head off there: no three dots)", K(sM));

// ---- step AF-E1 (the audit's finding F3, row 9; the owner's observation 326): a chart's head is a row of the core engine's table, a
// working switch of Admin Control on both surfaces, Dashboard on and Slides off to start with; nothing is decided by the surface
const R = P.core.row("chead"), body = SRC.replace(/^\s*\/\/.*$/gm, "");
check(!!R && R.slides === "on" && R.dashboards === "on" && J(R.offAt) === J(["slides"]) && R.group === "look" && ["en", "fr", "es"].every((l) => R.words[l].name && R.words[l].line),
  "AF-E1: the row `chead` of the core engine's table: built on both surfaces, its switch starts off on slides, named in three languages", J(R));
check(J(alone) === J([true, false, 0, true]), "AF-E1: read alone (a file, no core engine) the head answers as its row starts: a dashboard's tile has it, a slide's chart not", J(alone));
SW({});
const a0 = [P.core.allowed("chead", "dashboards"), P.core.allowed("chead", "slide"), H.on("dash"), H.on("slide")];
check(J(a0) === J([true, false, true, false]) && H.parts({ where: "dash" }).head && !H.parts({ where: "slide" }).head && K(H.dots({ where: "slide", mode: "read", kind: "far", from: "c", here: "", held: true })) === "",
  "AF-E1: nothing switched: the head and the three dots on a dashboard, none on a slide (the NF3 look kept)", J(a0));
const swOn = P.core.set({}, "chead", "slides", true), swOff = P.core.set(swOn, "chead", "dashboards", false), swBack = P.core.set(P.core.set(swOff, "chead", "slides", false), "chead", "dashboards", true);
SW(swOn); const pOn = H.parts({ where: "slide", title: "" }), dOn = K(H.dots({ where: "slide", mode: "edit", can: true, kind: "far", from: "chargeback", here: "" }));
check(J(swOn) === J({ chead: ["slides"] }) && pOn.head && pOn.dots && pOn.arrow && pOn.title && dOn === "change,from,open,remove" && !P.core.off("chead", "slides") && P.core.allowed("chead", "slide"),
  "AF-E1: switched on for slides, a slide's chart shows its head, its three dots and its arrow, as a dashboard's tile does", J([swOn, pOn, dOn]));
SW(swOff); const pOff = H.parts({ where: "dash" }), dOff = K(H.dots({ where: "dash", tabs: true, notes: true, mode: "edit", kind: "own", can: true, from: "c", here: "c" }));
check(J(swOff) === J({ chead: ["slides", "dashboards"] }) && !pOff.head && !pOff.dots && !pOff.arrow && pOff.title && dOff === "" && H.parts({ where: "slide" }).head,
  "AF-E1: switched off for dashboards, a tile shows no head and no three dots (its title stays); the slides' switch is its own", J([swOff, pOff, dOff]));
check(J(swBack) === "{}" && !P.core.differs("text", {}) /* a row with no place on data: Upload a file has one since step DA0, where it says Later */ && P.core.differs("chead", {}) && !P.core.differs("chead", swOn) && P.core.off("motion", "slides", { motion: ["slides"] }) && !P.core.off("motion", "slides", {}),
  "AF-E1: back where it starts nothing is kept; Admin Control's Not on all names it while it differs; a row with no start of its own is off where it is named, as before", J(swBack));
SW(swOn);
const cOn = H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "own", can: true, from: "c", here: "c", collect: true }), cSl = H.dots({ where: "slide", mode: "read", kind: "far", from: "c", here: "", collect: true });
SW(Object.assign({}, swOn, { collect: ["dashboards"] }));
const cNo = H.dots({ where: "dash", tabs: true, notes: true, mode: "read", kind: "own", can: true, from: "c", here: "c", collect: true }), cSl2 = H.dots({ where: "slide", mode: "read", kind: "far", from: "c", here: "", collect: true });
check(K(cOn).indexOf("collect") >= 0 && K(cNo).indexOf("collect") < 0 && K(cSl).indexOf("collect") >= 0 && K(cSl2).indexOf("collect") >= 0,
  "AF-E1: Collect asks its own row (`collect`) on the surface it stands on: off for dashboards it leaves a tile's three dots, a slide's keeps it", K(cOn) + " | " + K(cNo));
SW(swOn);
const facts = H.dots({ where: "slide", mode: "edit", can: true, kind: "own", from: "c", here: "c", tabs: true, notes: true, rows: true, others: 1, slides: 1, downloads: 1, mine: true });
check(K(facts) === "change,from,tab,send,slide,note,width,earlier,later,download,designed,remove" && K(H.dots({ where: "dash", mode: "edit", can: true, kind: "own", from: "c", here: "c" })) === "change,from,remove",
  "AF-E1: an entry stands where the place says it can do it (tabs, notes, rows, somewhere to send it), never by the surface: the same values give the same entries on both", K(facts));
check(!/where === "dash" &&|D &&|\bD \?[^:]*:[^;]*can\b/.test(body.split("var W = {")[0].split("function dots(")[1]) && !/where === "slide"\) return \{ head: false/.test(body),
  "AF-E1: no entry is switched by a test of the surface any more (`D` names the place in two words alone)");

console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
