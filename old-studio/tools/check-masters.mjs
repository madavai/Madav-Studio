// Names written differently, matched to one list (plan step DA8, its rules first: step DA8r): node tools/check-masters.mjs
// The rules of templates/masters.js (PORTAL.masters) are pure: no page, no screen, no store, no clock, and no page reads them yet.
// Read here as the one part they are, with the one profile and the sources' rules they ask: every answer below was worked out by
// hand before the part was run. What is held: the look-alike rule is asked and never written a second time; each step's answer and
// why; sure, likely, none; what never matches (no letter, a digit, a sign, a short name, a day, a figure below zero); French and
// Spanish names; empty cells and words among figures; one row and none; what is kept read back the same and a value from before
// read calmly; played again on a newer file; a new name added; a grouping that reads the right name while the source's words stay;
// the words in English, French and Spanish; runs that give what the whole gives; 250,000 rows, with the time said.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
globalThis.window = globalThis; globalThis.PORTAL = {};
const SRC = read("templates", "masters.js"), code = (SRC + read("..", "packages", "ground-counting", "src", "masters.ts") + read("..", "packages", "ground-words", "src", "masters-sentences-three-languages.ts") + read("templates", "masters-sentences-three-languages.js")).replace(/^\s*\/\/.*$/gm, "").replace(/\s+\/\/ .*$/gm, "");
for (const f of ["exact.js", "exact.for-ground-counting.js", "ingest-file-plain-values.js", "ingest.js", "profile-findings-facts-said.js", "profile.js", "sources-columns-changes-headings.js", "sources.js"]) new Function(read("templates", f))();
new Function(read("templates", "masters-sentences-three-languages.js") + SRC)();
const M = PORTAL.masters, PR = PORTAL.profile, S = PORTAL.sources;
const rows = (p) => p.rows.map((r) => [r.name, r.state, r.how, r.to].concat(r.others.length ? [r.others] : [])), one = (v, list, kept) => rows(M.propose([v], list, kept))[0].slice(1);

// 1. what the part is, and that nothing reads it yet
check(!/\b(document|localStorage|indexedDB|querySelector|addEventListener|Date|performance|setTimeout|requestAnimationFrame|fetch|Math\.random)\b/.test(code), "the part names no page, no screen, no store, no clock and no chance");
check(!/masters\.js/.test(read("templates", "shell.html")) && !/PORTAL\.masters|P\.masters/.test(read("site", "index.html")) && fs.readdirSync(path.join(ROOT, "templates")).filter((f) => f.endsWith(".js") && f !== "masters.js").every((f) => !/(PORTAL|\bP)\.masters\b/.test(read("templates", f))),
  "rules built, screen to come: the page does not read the part, and no other part asks it");
check(/P\.profile\.alike\(/.test(code) && /P\.sources\.header\(/.test(code) && /P\.profile\.empty\(/.test(code) && /P\.profile\.one\(/.test(code) && /ask\.alike\(/.test(code) && /ask\.header\(/.test(code) && /ask\.nothing\(/.test(code) && /ask\.one\(/.test(code) && !/\[\^\\p\{L\}/.test(code) && !/not given|n\\\/a|tbd/i.test(code) && !/\.dims\b|\.sums\b|T\.rows|\.cols\[/.test(code),
  "one rule of look-alikes: it asks PORTAL.profile.alike and PORTAL.sources.header, the names that say nothing and a column's values are the profile's, and it reads no row and no grouping itself");
const before = J([PR.alike([{ name: "Kelelby Radsport", n: 1, ix: 0 }, { name: "KELELBY-RADSPORT", n: 1, ix: 1 }, { name: "Kelelby Radsport +", n: 1, ix: 2 }]), S.header("Vélos  Ostoncu, S.A.")]);
check(before === J([[[{ name: "Kelelby Radsport", n: 1, ix: 0 }, { name: "KELELBY-RADSPORT", n: 1, ix: 1 }]], "vélosostoncusa"]), "the one rule as it stands: capitals and punctuation aside, a sign keeps two apart, an accent is kept", before);

// 2. the owner's mock (moment 11): each name beside the one it most likely is, and why
const DEALERS = ["Kelelby Radsport", "Vélos Ostoncu", "Cykler Renovar", "Bicicletas Peñalver S.L.", "Tavrik Cycles Ltd", "Store 12", "Store 13", "Øresund Cykler", "Weißbach Räder"];
const SALES = ["Kelelby Radsport", "Kelelby Radsport GmbH", "Velos Ostoncu", "Radsport Kelelby", "Cykler Renovr", "Showroom Wien"];
const p1 = M.propose(SALES, DEALERS, null);
check(J(rows(p1)) === J([["Kelelby Radsport", "same", "same", "Kelelby Radsport"], ["Kelelby Radsport GmbH", "sure", "form", "Kelelby Radsport"], ["Velos Ostoncu", "sure", "accents", "Vélos Ostoncu"],
  ["Radsport Kelelby", "likely", "order", "Kelelby Radsport"], ["Cykler Renovr", "likely", "letter", "Cykler Renovar"], ["Showroom Wien", "none", "", ""]]), "the mock's five names: a company form, without accents, another order, one letter apart, no match", J(rows(p1)));
check(J([p1.n, p1.same, p1.sure, p1.likely, p1.none, p1.empty]) === J([6, 1, 2, 2, 1, 0]) && M.say("head", p1) === "6 names found \u00b7 1 the same \u00b7 4 proposed \u00b7 1 with no match"
  && J(p1.rows.map((r) => M.say("why", r))) === J(["the same", "the same words, a company form", "the same, without accents", "the same words, another order", "one letter apart", ""])
  && M.say("none", p1.rows[5], { list: "Dealers" }) === "No match. Add it to Dealers, or leave it." && J(p1.rows.map((r) => M.say("state", r))) === J(["In the list", "Sure", "Sure", "Likely", "Likely", "No match"]),
  "the counts add up and the words are made in one place", M.say("head", p1));

// 3. each step, two names at a time; the first step that finds one says why
const HOW = [["Kelelby Radsport", "Kelelby Radsport", "same"], ["KELELBY radsport", "Kelelby Radsport", "case"], ["Kelelby  Radsport", "Kelelby Radsport", "spaces"], ["KelelbyRadsport", "Kelelby Radsport", "spaces"],
  ["Kelelby-Radsport", "Kelelby Radsport", "marks"], ["Kelelby, Radsport.", "Kelelby Radsport", "marks"], ["Velos Ostoncu", "Vélos Ostoncu", "accents"], ["VELOS OSTONCU", "Vélos Ostoncu", "accents"],
  ["Oresund Cykler", "Øresund Cykler", "accents"], ["Weissbach Rader", "Weißbach Räder", "accents"], ["Kelelby Radsport GmbH", "Kelelby Radsport", "form"], ["Kelelby Radsport", "Kelelby Radsport AG", "form"],
  ["Kelelby Radsport GmbH & Co. KG", "Kelelby Radsport", "form"], ["Kelelby Radsport und Co", "Kelelby Radsport", "form"], ["Tavrik Cycles Limited", "Tavrik Cycles Ltd", "form"], ["Tavrik Cycles, Inc.", "Tavrik Cycles Ltd", "forms"],
  ["Kelelby Radsport GmbH", "Kelelby Radsport AG", "forms"], ["Type AB", "Type", "short"], ["Radsport Kelelby", "Kelelby Radsport", "order"], ["Radsport, Kelelby", "Kelelby Radsport", "order"], ["Radsport Kelelby GmbH", "Kelelby Radsport", "order"],
  ["Cykler Renovr", "Cykler Renovar", "letter"], ["Cykler Renovaar", "Cykler Renovar", "letter"], ["Cykler Renowar", "Cykler Renovar", "letter"], ["Cykler Rénowar ApS", "Cykler Renovar", "letter"],
  ["Cykler Renvoar", "Cykler Renovar", "swap"], ["Kelelby Radpsort", "Kelelby Radsport", "swap"], ["Vleos Ostoncu GmbH", "Vélos Ostoncu", "swap"], ["Anan", "Anna", "swap"],
  ["Showroom Wien", "Kelelby Radsport", ""], ["Cykler Rnvar", "Cykler Renovar", ""], ["Cykler Renavor", "Cykler Renovar", ""], ["Cykelr Renvoar", "Cykler Renovar", ""], ["", "Kelelby Radsport", ""], ["Unknown", "unknown", ""]];
const got3 = HOW.map((x) => M.how(x[0], x[1]));
check(J(got3) === J(HOW.map((x) => x[2])), "case, spaces, punctuation, accents, a company form, another form, another order, two neighbouring letters swapped, one letter apart; two letters missing, two letters swapped that are not neighbours, or two swaps, is no match", J(HOW.filter((x, i) => got3[i] !== x[2]).map((x, i) => x.concat(M.how(x[0], x[1])))));

// 4. what never matches: the one rule's own refusals hold at every step
const NEVER = [["1024", "1025"], ["1024", "1 024"], ["-5", "5"], ["2026-03-01", "2026-03-11"], ["Store 12", "Store 13"], ["Store 12", "Store 120"], ["Kelelby Radsport +", "Kelelby Radsport"], ["Plan A+", "Plan A"],
  ["Cykler Renovr #2", "Cykler Renovar #3"], ["Cykler Renovr 50%", "Cykler Renovar 50"], ["Rate 4.5", "Rate 45"], ["Anna", "Anne"], ["Bike", "Bikes"], ["Gmbh", "Kelelby"], ["Vélos 12 SA", "Velos 13"], ["Renovar Cykler +", "Cykler Renovar"],
  ["Ana", "Aan"], ["Bke", "Bek"], ["Store 12", "Store 21"], ["Store A1", "Store 1A"], ["Order 2026-0310", "Order 2026-0301"], ["Plan Renvoar +", "Plan Renovar +"], ["Cykler Renvoar #2", "Cykler Renovar #2"]];
const got4 = NEVER.map((x) => M.how(x[0], x[1]));
check(got4.every((h) => h === ""), "never one: a name with no letter, a figure below zero, a day, a digit that differs, a sign that says something, a name under five letters by one letter; a swap in a name of three letters or fewer, one that turns digits round or a digit and a letter, one in a name with a sign", J(NEVER.filter((x, i) => got4[i])));
check(M.how("Store 12", "store-12") === "marks" && M.how("Vélos 12 S.A.", "Velos 12") === "form" && M.how("Cykler Renovr 12", "Cykler Renovar 12") === "letter" && M.how("Plan A+", "plan a+") === "case" && M.how("Rate 4.5", "RATE 4.5") === "case" && M.how("Plan Á+", "Plan A+") === "accents",
  "the same digits and the same signs do not keep two names apart");
check(M.how("Hotel Spa", "Hotel") === "" && M.how("Hotel S.p.A.", "Hotel") === "form" && M.how("Brenac und GmbH", "Brenac") === "" && M.how("Brenac Radsport und Co", "Brenac Radsport") === "form" && M.how("Co GmbH", "Co") === "form" && M.how("SARL Brenoux", "Brenoux") === "" && M.how("Brenoux GmbH Wien", "Brenoux Wien") === "" && M.how("Vitamin E GmbH", "Vitamin E") === "form" && M.how("GmbH", "Ltd") === "" && M.how("Kelelby AS", "Kelelby") === "" && M.how("Kelelby A.S.", "Kelelby") === "form"
  && M.how("Kelelby S. A.", "Kelelby") === "form" && M.how("Plan B V", "Plan") === "", "a company form is one only at the end of a name, never the whole name; a form that is a word too counts only with its points; the word that joins goes only with Co, Cie or Cia");

// 5. sure, likely, none
const two = M.propose(["kelelby radsport", "Velos Ostoncu", "Tavrik Cycles"], ["Kelelby Radsport", "KELELBY RADSPORT", "Vélos Ostoncu", "Velos Ostoncú", "Tavrik Cycles GmbH", "Tavrik Cycles Ltd", "Tavrik Cycles AG"], null);
check(J(rows(two)) === J([["kelelby radsport", "likely", "case", "Kelelby Radsport", ["KELELBY RADSPORT"]], ["Velos Ostoncu", "likely", "accents", "Vélos Ostoncu", ["Velos Ostoncú"]], ["Tavrik Cycles", "likely", "form", "Tavrik Cycles GmbH", ["Tavrik Cycles Ltd", "Tavrik Cycles AG"]]]),
  "two names of the list fit: likely, the first of the list proposed, the others named", J(rows(two)));
check(J(one("Tavrik Cycles Ltd.", ["Tavrik Cycles AG", "Tavrik Cycles Limited"])) === J(["likely", "form", "Tavrik Cycles Limited", ["Tavrik Cycles AG"]]) && J(one("Cykler Renovr", ["Cykler Renovir", "Cykler Renovar"])) === J(["likely", "letter", "Cykler Renovir", ["Cykler Renovar"]])
  && J(one("Cykler Renovra", ["Cykler Renovia", "Cykler Renovar"])) === J(["likely", "swap", "Cykler Renovar"]) && J(one("Cykler Renoavr", ["Cykler Renovar", "CYKLER RENOVAR."])) === J(["likely", "swap", "Cykler Renovar", ["CYKLER RENOVAR."]]),
  "the same company form comes before another; one letter apart from two names names both; two letters swapped comes before one letter apart and is never sure", J(one("Tavrik Cycles Ltd.", ["Tavrik Cycles AG", "Tavrik Cycles Limited"])));
check(["case", "spaces", "marks", "accents", "form"].every((h) => M.propose([HOW.find((x) => x[2] === h)[0]], [HOW.find((x) => x[2] === h)[1]], null).sure === 1) && ["short", "forms", "order", "swap", "letter"].every((h) => M.propose([HOW.find((x) => x[2] === h)[0]], [HOW.find((x) => x[2] === h)[1]], null).likely === 1),
  "sure: one name found by capitals, spaces, punctuation, accents or a company form; likely: a short ending, another form, another order, two letters swapped, one letter apart");
// a short ending that may be a unit or a word (the coordinator's decision of 24 December 2026, to review): two letters without their points, after one word or a figure
const SHORTS = [["Rice 5 KG", "Rice 5", "short"], ["Flour 25 kg", "Flour 25", "short"], ["Type AB", "Type", "short"], ["Region SA", "Region", "short"], ["Team AG", "Team", "short"], ["Brenac Co", "Brenac", "short"], ["Type", "Type AB", "short"], ["Rice 2.5 KG", "Rice 2.5", "short"],
  ["Region S.A.", "Region", "form"], ["Team A.G.", "Team", "form"], ["Region S. A.", "Region", "form"], ["Kelelby Radsport AG", "Kelelby Radsport", "form"], ["Vitamin B Co", "Vitamin B", "form"], ["Type Ltd", "Type", "form"], ["Team GmbH", "Team", "form"], ["Type AB", "Type AG", "forms"], ["Team GmbH & Co KG", "Team", "form"]];
const gotS = SHORTS.map((x) => M.how(x[0], x[1])), sh = M.propose(["Rice 5 KG", "Region S.A."], ["Rice 5", "Region"], null);
check(J(gotS) === J(SHORTS.map((x) => x[2])) && J(rows(sh)) === J([["Rice 5 KG", "likely", "short", "Rice 5"], ["Region S.A.", "sure", "form", "Region"]]) && M.say("why", sh.rows[0]) === "the same words, a short ending that may be a company form"
  && M.addable("Rice 5 KG", ["Rice 5"], null) === "" && M.addable("Region S.A.", ["Region"], null) === "The list already has this name, written as Region.",
  "a short ending that may be a unit or a word (KG, AB, SA, AG, Co after one word or a figure) is never sure: likely, in its own words; with its points, or after a name of two words, a company form as before", J(SHORTS.filter((x, i) => gotS[i] !== x[2]).map((x) => x.concat(M.how(x[0], x[1])))));

// 6. French and Spanish
const FR = ["Vélos Ostoncu", "Société Générale du Cycle", "Établissements Brenac et Cie", "Cycles Lenoël SARL", "Garage Françoise"], ES = ["Bicicletas Peñalver S.L.", "Ciclos Añón y Cía", "Talleres Núñez S.A.", "Deportes Güell"];
const fe = M.propose(["VELOS OSTONCU", "Societe Generale du Cycle", "Etablissements Brenac", "Cycles Lenoel", "Francoise Garage", "Bicicletas Penalver", "Ciclos Añón", "Talleres Nuñez, S. A.", "Deportes Guell S.L.U.", "Deportes Gual"], FR.concat(ES), null);
check(J(rows(fe)) === J([["VELOS OSTONCU", "sure", "accents", "Vélos Ostoncu"], ["Societe Generale du Cycle", "sure", "accents", "Société Générale du Cycle"], ["Etablissements Brenac", "sure", "form", "Établissements Brenac et Cie"], ["Cycles Lenoel", "sure", "form", "Cycles Lenoël SARL"],
  ["Francoise Garage", "likely", "order", "Garage Françoise"], ["Bicicletas Penalver", "sure", "form", "Bicicletas Peñalver S.L."], ["Ciclos Añón", "sure", "form", "Ciclos Añón y Cía"], ["Talleres Nuñez, S. A.", "sure", "accents", "Talleres Núñez S.A."], ["Deportes Guell S.L.U.", "sure", "form", "Deportes Güell"], ["Deportes Gual", "none", "", ""]]),
  "French and Spanish names: accents, the cedilla, the tilde and the diaeresis aside; SARL, S.A., S.L., S.L.U., et Cie, y Cía", J(rows(fe)));
check(M.how("संगीता की दुकान", "संगीता का दुकान") === "" && M.how("Shop की", "Shop का") === "" && M.how("Shop कि", "shop कि") === "case" && M.how("Shop Élan", "Shop Elan") === "accents" && M.how("Ελληνικά Ποδήλατα", "Ελληνικα Ποδηλατα") === "accents" && M.how("Велосипеды Йошкар", "велосипеды йошкар") === "case", "only the accents of Latin, Greek and Cyrillic letters are set aside: no other script loses a sign");

// 7. a table: the profile's values, empty cells, words among figures, a month, one row, none
const T = { cols: ["d0", "d1", "month", "m0"], dims: { d0: ["Kelelby Radsport", "kelelby radsport", "", "Unknown", "n/a", "Velos Ostoncu", "Showroom Wien", "Never used"], d1: ["SO-1", "SO-2", "SO-3", "SO-4", "SO-5", "SO-6", "SO-7"] }, sums: ["m0"],
  labels: { d0: "Dealer", d1: "Order", month: "Day", m0: "Sales" }, month: "month", words: { m0: [5] },
  rows: [[0, 0, "2026-01", 10], [1, 1, "2026-01", -5], [2, 2, "2026-02", 0], [3, 3, "2026-02", 7], [4, 4, "", null], [5, 5, "2026-03", null], [6, 6, "2026-03", 1], [0, 0, "2026-03", 2], [0, 1, "2026-03", 3]] };
const LT = { cols: ["a", "b", "x"], dims: { a: ["North", "South"], b: ["Kelelby Radsport", "Vélos Ostoncu", "Cykler Renovar", "Not given"] }, sums: ["x"], labels: { a: "Region", b: "Name", x: "Since" }, month: "", rows: [[0, 0, 2019], [0, 1, 2020], [1, 2, 2021], [1, 3, null]] };
const tb = J(T) + J(LT), vn = M.names(T, "d0"), ln = M.names(LT, M.column(LT)), pt = M.propose(vn, ln, null);
check(M.column(LT) === "b" && M.column(T) === "d0" && M.column({ cols: ["x"], sums: ["x"], rows: [[1]] }) === "" && M.column(null) === "" && J(ln.map((t) => t.name)) === J(["Kelelby Radsport", "Vélos Ostoncu", "Cykler Renovar"]),
  "a list's names stand in its first grouping that names its rows, else its first grouping; a name that says nothing is no name of the list", M.column(LT) + " " + M.column(T));
check(J(rows(pt)) === J([["Kelelby Radsport", "same", "same", "Kelelby Radsport"], ["kelelby radsport", "sure", "case", "Kelelby Radsport"], ["Velos Ostoncu", "sure", "accents", "Vélos Ostoncu"], ["Showroom Wien", "none", "", ""]]) && J(pt.rows.map((r) => [r.n, r.ix])) === J([[3, 0], [1, 1], [1, 5], [1, 6]]) && J(T) + J(LT) === tb,
  "a column's names are the one profile's: empty cells, Unknown, n/a and a name no row uses are not asked; each with its rows and its place; no table is changed", J(rows(pt)));
check(M.names(T, "m0") === null && M.names(T, "month") === null && M.names(T, "nope") === null && M.names(null, "d0") === null && M.can(T, "m0") === "Only a column of names can be matched to a list." && M.can(T, "month") === "Only a column of names can be matched to a list."
  && M.can(T, "nope") === "This column is no longer there." && M.can(T, "d0") === "" && M.can({ cols: ["d"], dims: { d: ["", "n/a"] }, rows: [[0], [1]] }, "d") === "This column has no names yet.",
  "a figure (words among its cells or not) and a month are no column of names: said in words, never matched");
const mixed = M.propose(["12", "-5", "3.5", "2026-03-01", "Kelelby Radsport", "twelve", "12 "], ["12", "5", "35", "2026-03-11", "Twelve", "kelelby radsport"], null);
check(J(rows(mixed)) === J([["12", "same", "same", "12"], ["-5", "none", "", ""], ["3.5", "none", "", ""], ["2026-03-01", "none", "", ""], ["Kelelby Radsport", "sure", "case", "kelelby radsport"], ["twelve", "sure", "case", "Twelve"], ["12 ", "none", "", ""]]),
  "words among figures, below zero, days: a figure or a day written as a name is matched only where it is written the same", J(rows(mixed)));
const empties = M.propose(["", " ", null, undefined, "Unknown", "n/a", "(none)", "TBD", "Dealer not given", 0, 12, {}, [], { name: "Kelelby Radsport", n: 4, ix: 9 }, "Kelelby Radsport"], ["Kelelby Radsport", "", null, "n/a", "0", "12"], null);
check(J(rows(empties)) === J([["0", "same", "same", "0"], ["12", "same", "same", "12"], ["Kelelby Radsport", "same", "same", "Kelelby Radsport"]]) && empties.empty === 11 && empties.n === 3 && empties.rows[2].n === 5,
  "empty cells: a name that says nothing is counted and never matched, in the column and in the list; a name that comes twice stands once, with its rows together (4 + 1)", J(rows(empties)) + " " + empties.empty);
const none0 = M.propose(SALES, [], null), none1 = M.propose([], DEALERS, null), row1 = M.propose(["kelelby radsport"], ["Kelelby Radsport"], null);
check(none0.n === 6 && none0.none === 6 && none1.n === 0 && M.say("head", none1) === "No names found." && J(rows(row1)) === J([["kelelby radsport", "sure", "case", "Kelelby Radsport"]]) && M.propose(null, null, null).n === 0 && M.propose("x", { a: 1 }, 7).n === 0,
  "one row and none: a list of no names matches nothing, a column of none says so, a list of one name is asked as any other");

// 8. what is kept: one cleaner, read back the same, a value from before read calmly
let K = M.clean({ of: "d0", list: "ab12cd", col: "b" });
K = M.accept(K, p1.rows.filter((r) => r.state === "sure")); K = M.take(K, "Radsport Kelelby", "Kelelby Radsport"); K = M.leave(K, "Cykler Renovr"); K = M.add(K, "  Showroom   Wien ");
const want = { of: "d0", list: "ab12cd", col: "b", took: [["Kelelby Radsport GmbH", "Kelelby Radsport"], ["Velos Ostoncu", "Vélos Ostoncu"], ["Radsport Kelelby", "Kelelby Radsport"]], left: ["Cykler Renovr"], add: ["Showroom Wien"] };
check(J(K) === J(want) && J(M.clean(JSON.parse(J(K)))) === J(K) && J(M.clean(M.clean(K))) === J(K), "accepted, left and added are values: kept, written out, read back and cleaned again they are the same", J(K));
const kb = J(K), k2 = M.take(K, "Velos Ostoncu", ""), k3 = M.take(K, "Radsport Kelelby", "Cykler Renovar"), k4 = M.leave(M.leave(K, "Velos Ostoncu"), "Cykler Renovr", false), k5 = M.take(K, "Cykler Renovr", "Cykler Renovar");
check(J(k2.took.map((x) => x[0])) === J(["Kelelby Radsport GmbH", "Radsport Kelelby"]) && J(k3.took[2]) === J(["Radsport Kelelby", "Cykler Renovar"]) && k3.took.length === 3 && J(k4.left) === J(["Velos Ostoncu"]) && k4.took.length === 2 && J(k5.left) === J([]) && k5.took.length === 4 && J(K) === kb,
  "a pair can be taken away or changed, a name left or asked again; a name is in one place alone; the kept value handed in is never changed");
const calm = [null, undefined, 7, "took", [], [[1, 2]], { took: "x", left: 7, add: {} }, { took: [null, 7, "a", ["a"], ["a", "a"], ["", "b"], ["Unknown", "b"], ["a", "n/a"], [{}, []], ["a", "b", "c"], ["a", "d"], [12, 13]], left: [null, "", "a", "x", "x", "tbd", {}, ["y"]], add: ["x", "x", null, " ", "n/a", 5], of: { k: 1 }, list: ["a"], col: 9, more: "gone" }];
const calmed = calm.map((v) => M.clean(v));
check(calmed.slice(0, 7).every((c) => J(c) === J({ of: "", list: "", col: "", took: [], left: [], add: [] })) && J(calmed[7]) === J({ of: "", list: "", col: "9", took: [["a", "d"], ["12", "13"]], left: ["x"], add: ["x", "5"] }),
  "a value from before, or of another shape, is read calmly: what is no text is left out, a name once, the last word on a name holds, nothing else is carried", J(calmed[7]));
const odd = M.take(M.take(null, "__proto__", "Kelelby Radsport"), "constructor", "Vélos Ostoncu"), og = M.group(odd), long = "L".repeat(500) + " Radsport", lk = M.take(null, long, "Kelelby Radsport");
check(J(odd.took) === J([["__proto__", "Kelelby Radsport"], ["constructor", "Vélos Ostoncu"]]) && Object.keys(og.map).length === 2 && Object.prototype.hasOwnProperty.call(og.map, "__proto__") && J(JSON.parse(J(og)).map) === J(og.map) && ({}).polluted === undefined && lk.took[0][0] === long
  && rows(M.propose([long, " Velos Ostoncu"], DEALERS, M.take(lk, " Velos Ostoncu", "Vélos Ostoncu"))).every((r) => r[1] === "took"),
  "a name is kept as its source writes it, however long or odd, so that it is found again");

// 9. played again on a newer file
const NEWER = ["Kelelby Radsport", "Kelelby Radsport GmbH", "Radsport Kelelby", "Cykler Renovr", "Showroom Wien", "Tavrik Cycles Limited", "Atelier Brenac"], LIST2 = DEALERS.filter((n) => n !== "Vélos Ostoncu");
const ag = M.again(NEWER, DEALERS, K), ag2 = M.again(NEWER.concat(["Velos Ostoncu"]), LIST2, K);
check(J(rows(ag.proposal)) === J([["Kelelby Radsport", "same", "same", "Kelelby Radsport"], ["Kelelby Radsport GmbH", "took", "", "Kelelby Radsport"], ["Radsport Kelelby", "took", "", "Kelelby Radsport"], ["Cykler Renovr", "left", "", ""], ["Showroom Wien", "same", "same", "Showroom Wien"],
  ["Tavrik Cycles Limited", "sure", "form", "Tavrik Cycles Ltd"], ["Atelier Brenac", "none", "", ""]]) && J(ag.holds) === J([["Kelelby Radsport GmbH", "Kelelby Radsport"], ["Radsport Kelelby", "Kelelby Radsport"]]) && J(ag.waits) === J([["Velos Ostoncu", "Vélos Ostoncu"]]) && J(ag.gone) === J([])
  && J(ag.fresh.map((r) => r.name)) === J(["Tavrik Cycles Limited", "Atelier Brenac"]) && M.say("again", ag) === "2 accepted names hold \u00b7 2 new names to look at",
  "a newer file: what was accepted holds, what was left is not asked again, a name added is in the list, a pair whose name is not in the file waits, only the new names are proposed", J(rows(ag.proposal)) + M.say("again", ag));
const goneRow = ag2.proposal.rows.find((r) => r.name === "Velos Ostoncu");
check(J(ag2.gone) === J([["Velos Ostoncu", "Vélos Ostoncu"]]) && goneRow.state === "none" && goneRow.was === "Vélos Ostoncu" && M.say("none", goneRow, { list: "Dealers" }) === "Vélos Ostoncu is no longer in Dealers. Add it to Dealers, or leave it." && J(ag2.anew.map((r) => r.name)) === J(["Velos Ostoncu"]) && J(ag2.fresh.map((r) => r.name)) === J(["Tavrik Cycles Limited", "Atelier Brenac"]) && J(ag2.waits) === J([])
  && M.say("again", ag2, { list: "Dealers" }) === "2 accepted names hold \u00b7 1 right name is no longer in Dealers \u00b7 1 name to match again \u00b7 2 new names to look at" && J(K) === kb && J(M.clean(K)) === kb,
  "a right name that left the list is said, its name asked anew, and the pair is kept as it was", J(ag2.gone) + J(goneRow) + M.say("again", ag2, { list: "Dealers" }));

// the reviewer's finding 1: two names pointed to one right name that left: ONE right name, the two names asked again and not counted as new
const KV = M.take(M.take(M.take(M.take(null, "Elan Vital", "Élan Vital"), "Vital Elan", "Élan Vital"), "Quentaro Fods", "Quentaro Foods"), "Elan Vitale", "Élan Vital"), CUST = ["Quentaro Foods", "Pinewater Logistics"];
const av = M.again(["Elan Vital", "Vital Elan", "Quentaro Fods", "Pinewater Logistic", "Brand New"], CUST, KV), cu = { list: "Customers" };
check(J(av.gone) === J([["Elan Vital", "Élan Vital"], ["Vital Elan", "Élan Vital"], ["Elan Vitale", "Élan Vital"]]) && J(av.anew.map((r) => [r.name, r.state, r.was])) === J([["Elan Vital", "none", "Élan Vital"], ["Vital Elan", "none", "Élan Vital"]]) && J(av.fresh.map((r) => [r.name, r.state])) === J([["Pinewater Logistic", "likely"], ["Brand New", "none"]])
  && J(av.holds) === J([["Quentaro Fods", "Quentaro Foods"]]) && M.say("again", av, cu) === "1 accepted name holds \u00b7 1 right name is no longer in Customers \u00b7 2 names to match again \u00b7 2 new names to look at"
  && M.say("again", av, { lang: "fr", list: "Customers" }) === "1 nom accepté tient toujours \u00b7 1 bon nom n\u2019est plus dans Customers \u00b7 2 noms à rapprocher de nouveau \u00b7 2 nouveaux noms à regarder"
  && M.say("again", av, { lang: "es", list: "Customers" }) === "1 nombre aceptado sigue valiendo \u00b7 1 nombre correcto ya no está en Customers \u00b7 2 nombres por emparejar de nuevo \u00b7 2 nombres nuevos por revisar"
  && M.say("again", M.again(["Brand New"], CUST, KV), cu) === "0 accepted names hold \u00b7 1 right name is no longer in Customers \u00b7 1 new name to look at",
  "right names that left are counted once each, however many names pointed to them (three pairs, one right name); their names in this file are asked again and never counted as new", M.say("again", av, cu));
// the reviewer's finding 2: a name is counted once, under what it is
const hv = M.propose(["Quentaro Foods", "Quentaro Fods", "QUENTARO foods", "Sidewalk Sale", "Brand New"], CUST, M.leave(M.take(M.take(null, "Quentaro Fods", "Quentaro Foods"), "QUENTARO foods", "Quentaro Foods"), "Sidewalk Sale"));
check(J([hv.n, hv.same, hv.took, hv.left, hv.sure, hv.likely, hv.none]) === J([5, 1, 2, 1, 0, 0, 1]) && M.say("head", hv) === "5 names found \u00b7 1 the same \u00b7 2 accepted \u00b7 1 left as it is \u00b7 0 proposed \u00b7 1 with no match"
  && M.say("head", hv, { lang: "fr" }) === "5 noms trouvés \u00b7 1 identique \u00b7 2 acceptés \u00b7 1 laissé tel quel \u00b7 0 proposé \u00b7 1 sans correspondance" && M.say("head", hv, { lang: "es" }) === "5 nombres encontrados \u00b7 1 igual \u00b7 2 aceptados \u00b7 1 se deja como está \u00b7 0 propuestos \u00b7 1 sin coincidencia"
  && M.say("head", { n: 9, same: 2, took: 1, left: 3, sure: 1, likely: 1, none: 1 }) === "9 names found \u00b7 2 the same \u00b7 1 accepted \u00b7 3 left as they are \u00b7 2 proposed \u00b7 1 with no match" && M.say("head", ag.proposal) === "7 names found \u00b7 2 the same \u00b7 2 accepted \u00b7 1 left as it is \u00b7 1 proposed \u00b7 1 with no match",
  "the counts in a line once names were accepted or left: the same is the same alone (1), accepted (2) and left as it is (1) are said apart, and every name is counted once: 1 + 2 + 1 + 0 + 1 = 5", M.say("head", hv));

// 10. a new name can be added
check(M.addable("Showroom Wien", DEALERS, null) === "" && M.addable("kelelby RADSPORT", DEALERS, null) === "The list already has this name, written as Kelelby Radsport." && M.addable("Kelelby Radsport", DEALERS, null) === "The list already has this name." && M.addable(" ", DEALERS, null) === "A name needs a letter or a digit."
  && M.addable("n/a", DEALERS, null) === "A name needs a letter or a digit." && M.addable("&-", DEALERS, null) === "A name needs a letter or a digit." && M.addable("Showroom Wien", DEALERS, K) === "The list already has this name." && M.addable("Radsport Kelelby", DEALERS, null) === "" && M.addable("404", DEALERS, null) === "",
  "a new name: added where the list has no name that is surely it; a name that says nothing is refused in words");
const added = M.add(null, "Showroom Wien"), after = M.propose(["Showroom Wien", "showroom wien", "Showroom Wien GmbH", "Showroom Wein"], DEALERS, added);
check(J(M.listed(DEALERS, added)) === J(DEALERS.concat(["Showroom Wien"])) && J(M.listed(DEALERS, M.add(added, "Kelelby Radsport"))) === J(DEALERS.concat(["Showroom Wien"])) && J(rows(after)) === J([["Showroom Wien", "same", "same", "Showroom Wien"], ["showroom wien", "sure", "case", "Showroom Wien"], ["Showroom Wien GmbH", "sure", "form", "Showroom Wien"], ["Showroom Wein", "likely", "swap", "Showroom Wien"]])
  && J(M.add(M.leave(null, "Showroom Wien"), "Showroom Wien")) === J({ of: "", list: "", col: "", took: [], left: [], add: ["Showroom Wien"] }), "a name added is a name of the list from then on: other names are matched to it, and it is no longer left", J(rows(after)));

// 11. a list's mark
const rec = { title: "Dealers", cols: ["b"], rows: LT.rows }, m1 = M.mark(rec), m0 = M.mark(m1, false);
check(!M.is(rec) && M.is(m1) && m1.list === 1 && m1.rows === rec.rows && !M.is(m0) && !("list" in m0) && !("list" in rec) && !M.is(null) && !M.is({ list: "1" }) && !M.is({ list: true }) && M.is(M.mark(null)), "a data source is marked as a list by one value of its record, set and taken away on a copy; its rows are not copied");

// 12. a grouping reads the right name, the source's own words stay
const SRC_REC = { title: "Sales", source: "sales.csv", cols: ["d0", "m0"], dims: { d0: ["Kelelby Radsport", "Kelelby Radsport GmbH", "Velos Ostoncu", "Radsport Kelelby", "Cykler Renovr", "Showroom Wien"] }, sums: ["m0"], labels: { d0: "Dealer", m0: "Sales" }, month: "",
  rows: [[0, 10], [1, 20], [2, 5], [3, 7], [4, 1], [5, 2], [1, 3]] };
const G = M.group(K, M.listed(DEALERS, K)), sb = J(SRC_REC), D = S.derive(Object.assign({}, SRC_REC, { calc: [Object.assign({ id: "m1", name: "Dealer (Dealers)" }, G)] }));
check(J(G) === J({ kind: "group", of: "d0", map: { "Kelelby Radsport GmbH": "Kelelby Radsport", "Velos Ostoncu": "Vélos Ostoncu", "Radsport Kelelby": "Kelelby Radsport" }, rest: "" })
  && J(D.dims.gm1) === J(["Kelelby Radsport", "Vélos Ostoncu", "Cykler Renovr", "Showroom Wien"]) && J(D.rows.map((r) => D.dims.gm1[r[2]])) === J(["Kelelby Radsport", "Kelelby Radsport", "Vélos Ostoncu", "Kelelby Radsport", "Cykler Renovr", "Showroom Wien", "Kelelby Radsport"])
  && J(D.dims.d0) === J(SRC_REC.dims.d0) && J(D.rows.map((r) => r[0])) === J([0, 1, 2, 3, 4, 5, 1]) && J(SRC_REC) === sb,
  "what was accepted is today's Group values: the sources' own rule reads the right names into a column of its own, a name with no pair reads as it is written, and the source's column keeps its words", J(G) + J(D.dims.gm1));
const sums = {}; D.rows.forEach((r) => { sums[D.dims.gm1[r[2]]] = (sums[D.dims.gm1[r[2]]] || 0) + r[1]; });
check(J(sums) === J({ "Kelelby Radsport": 40, "Vélos Ostoncu": 5, "Cykler Renovr": 1, "Showroom Wien": 2 }) && J(M.group(K, LIST2).map) === J({ "Kelelby Radsport GmbH": "Kelelby Radsport", "Radsport Kelelby": "Kelelby Radsport" }) && J(M.group(null)) === J({ kind: "group", of: "", map: {}, rest: "" }),
  "a figure added up by the right name: 10 + 20 + 7 + 3 = 40 under Kelelby Radsport; a pair whose right name left the list groups nothing", J(sums));

// 12b. the words in three languages, a person's own words never translated
const FRW = ["identique", "identique, aux majuscules près", "identique, aux espaces près", "identique, à la ponctuation près", "identique, sans les accents", "les mêmes mots, une forme de société", "les mêmes mots, une autre forme de société", "les mêmes mots, dans un autre ordre", "deux lettres inversées", "une lettre de différence", "les mêmes mots, une terminaison courte qui peut être une forme de société"];
const ESW = ["igual", "igual, salvo las mayúsculas", "igual, salvo los espacios", "igual, salvo la puntuación", "igual, sin los acentos", "las mismas palabras, una forma societaria", "las mismas palabras, otra forma societaria", "las mismas palabras, en otro orden", "dos letras intercambiadas", "una letra de diferencia", "las mismas palabras, una terminación corta que puede ser una forma societaria"];
const HOWS = ["same", "case", "spaces", "marks", "accents", "form", "forms", "order", "swap", "letter", "short"], STATES = ["same", "took", "left", "sure", "likely", "none"], fr = { lang: "fr", list: "Dealers" }, es = { lang: "es", list: "Dealers" };
check(J(M.LANGS) === J(["en", "fr", "es"]) && J(HOWS.map((h) => M.say("why", h, fr))) === J(FRW) && J(HOWS.map((h) => M.say("why", { how: h }, es))) === J(ESW) && M.say("why", "swap") === "two letters swapped" && M.say("why", "swap", { lang: "de" }) === "two letters swapped" && M.say("why", "nope", fr) === ""
  && J(STATES.map((x) => M.say("state", { state: x }, fr))) === J(["Dans la liste", "Accepté", "Laissé tel quel", "Sûr", "Probable", "Aucune correspondance"]) && J(STATES.map((x) => M.say("state", { state: x }, es))) === J(["En la lista", "Aceptado", "Se deja como está", "Seguro", "Probable", "Sin coincidencia"]),
  "why and how sure, in English, French and Spanish; a language the part has not is English", J(HOWS.map((h) => M.say("why", h, fr))));
const tiny = { n: 1, same: 0, took: 0, left: 0, sure: 1, likely: 0, none: 0 };
check(M.say("head", p1, fr) === "6 noms trouvés \u00b7 1 identique \u00b7 4 proposés \u00b7 1 sans correspondance" && M.say("head", p1, es) === "6 nombres encontrados \u00b7 1 igual \u00b7 4 propuestos \u00b7 1 sin coincidencia"
  && M.say("head", tiny) === "1 name found \u00b7 0 the same \u00b7 1 proposed \u00b7 0 with no match" && M.say("head", tiny, fr) === "1 nom trouvé \u00b7 0 identique \u00b7 1 proposé \u00b7 0 sans correspondance" && M.say("head", tiny, es) === "1 nombre encontrado \u00b7 0 iguales \u00b7 1 propuesto \u00b7 0 sin coincidencia"
  && M.say("head", none1, fr) === "Aucun nom trouvé." && M.say("head", none1, es) === "No se encontraron nombres." && M.say("head", Object.assign({}, p1, { n: 12345 }), { lang: "fr", count: (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u202f") }) === "12\u202f345 noms trouvés \u00b7 1 identique \u00b7 4 proposés \u00b7 1 sans correspondance",
  "the counts in a line: one and many in each language, none counted as one in French, a number as the place writes it", M.say("head", p1, fr) + " | " + M.say("head", tiny, es));
check(M.say("none", p1.rows[5], fr) === "Aucune correspondance. Ajoutez-le à Dealers, ou laissez-le." && M.say("none", p1.rows[5], es) === "Sin coincidencia. Añádalo a Dealers, o déjelo." && M.say("none", p1.rows[5], { lang: "fr" }) === "Aucune correspondance. Ajoutez-le à la liste, ou laissez-le."
  && M.say("none", goneRow, fr) === "Vélos Ostoncu n\u2019est plus dans Dealers. Ajoutez-le à Dealers, ou laissez-le." && M.say("none", goneRow, es) === "Vélos Ostoncu ya no está en Dealers. Añádalo a Dealers, o déjelo."
  && M.say("again", ag2, fr) === "2 noms acceptés tiennent toujours \u00b7 1 bon nom n\u2019est plus dans Dealers \u00b7 1 nom à rapprocher de nouveau \u00b7 2 nouveaux noms à regarder" && M.say("again", ag2, es) === "2 nombres aceptados siguen valiendo \u00b7 1 nombre correcto ya no está en Dealers \u00b7 1 nombre por emparejar de nuevo \u00b7 2 nombres nuevos por revisar"
  && M.say("none", { was: "{list}" }, { lang: "es", list: "{was} y {n}" }) === "{list} ya no está en {was} y {n}. Añádalo a {was} y {n}, o déjelo.",
  "no match, a right name that left, a newer file: said in French and Spanish; the list's name and a person's names stand as they are written", M.say("again", ag2, fr) + " | " + M.say("none", goneRow, es));
check(M.can(T, "m0", fr) === "Seule une colonne de noms peut être rapprochée d\u2019une liste." && M.can(T, "nope", fr) === "Cette colonne n\u2019existe plus." && M.can({ cols: ["d"], dims: { d: [""] }, rows: [[0]] }, "d", fr) === "Cette colonne n\u2019a pas encore de noms." && M.can(T, "d0", fr) === ""
  && M.can(T, "m0", es) === "Solo una columna de nombres puede emparejarse con una lista." && M.can(T, "nope", es) === "Esta columna ya no existe." && M.can({ cols: ["d"], dims: { d: [""] }, rows: [[0]] }, "d", es) === "Esta columna aún no tiene nombres."
  && M.addable(" ", DEALERS, null, fr) === "Un nom doit contenir une lettre ou un chiffre." && M.addable("Kelelby Radsport", DEALERS, null, fr) === "La liste contient déjà ce nom." && M.addable("kelelby RADSPORT", DEALERS, null, fr) === "La liste contient déjà ce nom, écrit Kelelby Radsport."
  && M.addable(" ", DEALERS, null, es) === "Un nombre necesita una letra o una cifra." && M.addable("Kelelby Radsport", DEALERS, null, es) === "La lista ya tiene este nombre." && M.addable("kelelby RADSPORT", DEALERS, null, es) === "La lista ya tiene este nombre, escrito Kelelby Radsport." && M.addable("Showroom Wien", DEALERS, null, es) === "",
  "why a column cannot be matched and why a name cannot be added, in French and Spanish");
const every = (o) => HOWS.map((h) => M.say("why", h, o)).concat(STATES.map((x) => M.say("state", { state: x }, o)), [M.say("head", p1, o), M.say("head", hv, o), M.say("again", av, o), M.say("head", none1, o), M.say("none", p1.rows[5], o), M.say("none", goneRow, o), M.say("again", ag2, o), M.can(T, "m0", o), M.can(T, "nope", o), M.addable(" ", DEALERS, null, o), M.addable("Kelelby Radsport", DEALERS, null, o), M.addable("kelelby RADSPORT", DEALERS, null, o)]);
const E0 = every({ lang: "en" }), F0 = every({ lang: "fr" }), S0 = every({ lang: "es" });
check(E0.length === 29 && E0.every((w, i) => w && F0[i] && S0[i] && w !== F0[i] && w !== S0[i] && !/\{\w+\}/.test(w + F0[i] + S0[i])) && F0.filter((w, i) => w === S0[i]).join() === "Probable",
  "no word left in English: each of the 29 things said is another sentence in French and in Spanish (Probable alone is one word in both), and no blank is left unfilled", J(E0.map((w, i) => [w, F0[i], S0[i]]).filter((x) => x[0] === x[1] || x[0] === x[2])));

// 13. in runs, and the same every time
const MANY = []; for (let i = 0; i < 997; i++) MANY.push(i < 6 ? SALES[i] : i % 5 ? SALES[i % 6] + " " + i : "KELELBY radsport  " + (i % 40) + ".".repeat(i / 40));
const LM = DEALERS.concat(Array.from({ length: 40 }, (x, i) => "Kelelby Radsport " + i)), whole = M.propose(MANY, LM, K), R = M.ready(LM, K), parts = [];
for (let i = 0; i < MANY.length; i += 100) parts.push(...M.some(R, MANY, i, i + 100));
const TW = ["Elan Vital", "Vital Elan", "Elan Vital", { name: "Vital Elan", n: 4, ix: 9 }, "Élan Vital"], RT = M.ready(["Élan Vital"], null), twice = []; for (let i = 0; i < TW.length; i += 2) twice.push(...M.some(RT, TW, i, i + 2));
check(J(twice) === J(M.propose(TW, ["Élan Vital"], null).rows) && J(twice.map((r) => [r.name, r.n])) === J([["Elan Vital", 2], ["Vital Elan", 5], ["Élan Vital", 1]]) && J(M.some(RT, TW)) === "[]",
  "a name that comes again in a later run stands once, its rows added to the row given before (1 + 1, 1 + 4): in runs of two as whole", J(twice.map((r) => [r.name, r.n])));
check(J(parts) === J(whole.rows) && J(M.propose(MANY, LM, K)) === J(whole) && J(M.some(M.ready(LM, K), MANY, 2000, 3000)) === "[]" && J(M.some(M.ready(LM, K), MANY, -5, 2)) === J(whole.rows.slice(0, 2)) && whole.n === 997 && J(M.some(null, ["a"])) === J([{ name: "a", n: 1, ix: 0, state: "none", to: "", how: "", others: [] }]),
  "asked in runs of 100 it gives what the whole gives, the list made ready once; the same names give the same answer every time");
const frozen = Object.freeze(SALES.map((s) => Object.freeze({ name: s, n: 1, ix: 0 }))), fl = Object.freeze(DEALERS.slice());
check(J(rows(M.propose(frozen, fl, Object.freeze(JSON.parse(kb))))) !== "" && J(rows(M.propose(SALES, DEALERS.slice().reverse(), null)).map((r) => r.slice(0, 4))) === J(rows(p1).map((r) => r.slice(0, 4))), "nothing handed in is written on, and the order of the list changes no answer where one name fits");

// 14. 250,000 rows: a source's column through the one profile, and 250,000 names each written its own way
const part = ["Radsport", "Cykler", "Vélos", "Bicicletas", "Räder", "Cycles", "Ciclos", "Fietsen"], syl = ["ke", "lel", "by", "os", "ton", "cu", "re", "no", "var", "pe", "ñal", "ver", "ta", "vrik", "bre", "nac"];
const word = (i) => { let s = "", n = i + 7; for (let k = 0; k < 3; k++) { s += syl[n % 16]; n = Math.floor(n / 16) + 3 * k + 1; } return s.charAt(0).toUpperCase() + s.slice(1) + i.toString(36); };
const LIST = []; for (let i = 0; i < 2000; i++) LIST.push(word(i) + " " + part[i % 8]);
const ways = [(s) => s, (s) => s.toUpperCase(), (s) => s + " GmbH", (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""), (s) => s.split(" ").reverse().join(" "), (s) => s.slice(0, 2) + s.slice(3), (s) => "Depot " + s];
const dnames = []; for (let i = 0; i < 2000; i++) for (let w = 0; w < 7; w++) if (w !== 3 || ways[3](LIST[i]) !== LIST[i]) dnames.push(ways[w](LIST[i]));
const bigRows = []; for (let i = 0; i < 250000; i++) bigRows.push([(i * 7919) % dnames.length, i % 97]);
const BIG = { cols: ["d0", "m0"], dims: { d0: dnames }, sums: ["m0"], labels: { d0: "Dealer", m0: "Sales" }, month: "", rows: bigRows };
let t0 = process.hrtime.bigint(); const bn = M.names(BIG, "d0"); const tp = Number(process.hrtime.bigint() - t0) / 1e6;
t0 = process.hrtime.bigint(); const bp = M.propose(bn, LIST, null); const tm = Number(process.hrtime.bigint() - t0) / 1e6;
// by hand: of 2,000 names each written 7 ways: as it is (same); in capitals (sure); with GmbH (sure); without accents (sure where it has one: Vélos, Räder and the syllable "ñal"; else the same name again, so not a name of its own);
// its two words turned (likely); its third letter left out (likely); with a word before it (none)
const accented = LIST.filter((s) => s.normalize("NFD") !== s.normalize("NFC")).length;
check(bn.length === 12000 + accented && bp.n === bn.length && bp.same === 2000 && bp.sure === 4000 + accented && bp.likely === 4000 && bp.none === 2000 && bp.rows.reduce((a, r) => a + r.n, 0) === 250000
  && bp.rows.filter((r) => r.how === "order").length === 2000 && bp.rows.filter((r) => r.how === "letter").length === 2000 && bp.rows.every((r) => !r.others.length),
  "250,000 rows of a source, 2,000 dealers each written seven ways: every name answered as worked out by hand, every row counted", J([bn.length, accented, bp.same, bp.sure, bp.likely, bp.none]));
console.log("        250,000 rows, " + bn.length + " names against a list of 2,000: the profile's values " + Math.round(tp) + " ms, the proposal " + Math.round(tm) + " ms");
const own = []; for (let i = 0; i < 250000; i++) own.push({ name: ways[1 + (i % 6)](LIST[i % 2000]) + " " + i + "z", n: 1, ix: i });
const R2 = M.ready(LIST, null); let worst = 0, n2 = 0, none2 = 0; t0 = process.hrtime.bigint();
for (let i = 0; i < own.length; i += 10000) { const r0 = process.hrtime.bigint(), part2 = M.some(R2, own, i, i + 10000); worst = Math.max(worst, Number(process.hrtime.bigint() - r0) / 1e6); n2 += part2.length; none2 += part2.filter((r) => r.state === "none").length; }
const tw = Number(process.hrtime.bigint() - t0) / 1e6;
check(n2 === 250000 && none2 === 250000, "250,000 names of which none is in the list, each through every step, asked in runs of 10,000: every one answered, none matched", n2 + " " + none2);
console.log("        250,000 names against a list of 2,000, in 25 runs: " + Math.round(tw) + " ms in all, the longest run " + Math.round(worst) + " ms");

console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
