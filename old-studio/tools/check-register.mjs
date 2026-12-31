// The self-updating register (step RG1): node tools/check-register.mjs
// templates/register.js (PORTAL.register) is pure: no page, no screen. Read here alone with the motion engine and the recipes, it must
// clean a description (unknown fields dropped), find every capability the code lists described and every description a capability of
// the code (the guard, which also fails on a test copy with a capability added and no description), make the library of every valid
// combination and no invalid one, say a thing in a sentence in three languages and change it back from a chosen word, and give the
// suggestions with their reasons; the page carries the register and its rules.
//
// How the guard reads the code's lists (a new item in any of them is caught):
//   controllers, followers, easings   PORTAL.motion.KINDS, PROPS, EASES (templates/motion.js, run here)
//   drivers                           PORTAL.motion.DRIVERS, held equal to what `byOf` in motion.js accepts (its `b.d`, `b.on`, `b.how`)
//   Whens, Thens                      PORTAL.recipes.WHENS, THENS (templates/recipes.js, run here)
//   blocks                            the insert bar's chips: `var TOOLS = [...]` of the editing screen (editor/head.js, joined by engine.parts)
//   chart forms                       the KPI engine's `var FORMS = [[...]]` (views/lib/widgets/model.js, joined by engine.parts)
//   dashboard capabilities            a chart's options (widgets/options.js): the row
//                                     "What if" (whatif); the file's rule PORTAL.fileplay carried in the page (fileplay); the spotlight
//                                     while presenting, PORTAL.spotlight carried in the page (spotlight, step Y3)
//                                     since plan step LD1 also PORTAL.blocks.PLACES (a block's place "dashboard": blocks) and
//                                     PORTAL.blocks.SPEEDS (a block's speed: blockspeed)
//   a presentation's capabilities     PORTAL.decksecs (sections)
//   looks (step L3)                   PORTAL.looks (templates/looks.js, run here): the Looks control, a step that shows a look (its
//                                     `stepLook`), a controller that drives the looks (its `goes`); "Goes to look" is a Then of the recipes
//   the phrase box (step L6)          PORTAL.phrase (templates/phrase.js, run here): the box itself, one capability ("phrase:box")
//   ideas (step RG2)                  PORTAL.ideas.CAPS (templates/ideas.js, run here): the marker, the list, the sentence
//   living blocks (step L4)          PORTAL.blocks.KINDS (templates/blocks.js, run here): the six of the Blocks chip's gallery; the chip
//                                     itself is one of the insert bar's (`TOOLS`), the follower "Plays" one of the motion engine's (`PROPS`)
// A new KIND of list (a step that adds a capability no list above holds) adds its reader to SOURCES below in the same step.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });
const J = JSON.stringify;
const W = {}; for (const f of ["core-switchboard.js", "core.js", "homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js", "motion.js", "recipes.js", "looks.js", "blocks.js", "fileplay.js", "decksecs.js", "register-json-sentence-patterns-names.js", "register-descriptions.js", "register.js", "phrase.js", "ideas.js", "spotlight.js", "stickers.js"]) new Function("window", "globalThis", read("templates", f))(W, W);
const R = W.PORTAL.register, M = W.PORTAL.motion, RC = W.PORTAL.recipes;
const SRC = read("templates", "register.js") + read("..", "packages", "ground-switchboard", "src", "register.ts"), CUT = W.PORTAL.cutRegisterJsonSentencePatternsNames, BARE = JSON.parse(read("templates", "register.json")), RAW = Object.assign({ frames: CUT.REGISTER_FRAMES, data: CUT.REGISTER_DATA, phrase: CUT.REGISTER_PHRASE }, BARE);
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle|Date|Math\.random)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rules name no page, no screen, no store, no clock and no chance: values only");

// ---- the code's lists, read as the notes above say
const SHELLJS = script("shell.js");      // the shell's parts joined (plan step RL1: the pill Add, `railPaint`)
const PRESENTJS = script("present.js"), SLIDEJS = read("templates", "views", "lib", "slide.js");      // plan step AF-F: the show's three and what a slide lends them
const EDITOR = script("editor.js"), WIDGETS = script("views/lib/widgets.js"), SHELL = read("templates", "shell.html"), CANVAS = script("canvas.js");      // the canvas's own lists (plan step ST1: `ENTERS`, `STEP_TMS`)
const keys = (s) => [...String(s || "").matchAll(/\["(\w*)", "/g)].map((m) => m[1]);
const FORMS = /var FORMS = (\[\[[\s\S]*?\]\]);/, TOOLS = /var TOOLS = (\[[\s\S]*?\]);/, FP = /<script id="shell-fileplay"[^>]*>\s*\/\*@include fileplay\.js\*\//; const SP = /<script id="shell-spotlight"[^>]*>\s*\/\*@include spotlight\.js\*\//;
const SOURCES = {        // one reader per list of the code; a new kind of list adds its reader here in the same step
  controllers: (o) => o.P.motion.KINDS, drivers: (o) => o.P.motion.DRIVERS, followers: (o) => o.P.motion.PROPS, eases: (o) => o.P.motion.EASES,
  whens: (o) => o.P.recipes.WHENS, thens: (o) => o.P.recipes.THENS,
  blocks: (o) => keys((TOOLS.exec(o.ed) || [])[1]),
  forms: (o) => keys((FORMS.exec(o.wg) || [])[1]),
  dash: (o) => (/function railPaint\(/.test(SHELLJS) ? ["railread"] : []).concat(/R\("what", /.test(o.wg) ? ["whatif"] : []).concat(o.P.fileplay && FP.test(o.sh) ? ["fileplay"] : []).concat(o.P.spotlight && SP.test(o.sh) ? ["spotlight"] : [])
    .concat(o.P.blocks && (o.P.blocks.PLACES || []).indexOf("dash") >= 0 ? ["blocks"] : [], o.P.blocks && o.P.blocks.SPEEDS ? ["blockspeed"] : [], /function flowPlay\(/.test(o.wg) ? ["stepplay"] : [], /stepThings: function/.test(o.wg) && /function tlSrc\(/.test(o.ed) ? ["timeline"] : [], /function sendTo\(/.test(o.wg) ? ["copyto"] : [], /function seedBack\(/.test(o.wg) ? ["stdhead"] : [], /function titleRen\(/.test(o.wg) && /function dashRename\(/.test(SHELLJS) ? ["rename"] : [], /function bkPaint\(/.test(SHELLJS) && /k === "collect"/.test(o.wg) ? ["collect"] : [], /function placeAll\(/.test(o.wg) && /function chPlaceMany\(/.test(o.ed) ? ["chartmany"] : [], /function chInto\(/.test(o.ed) && /\["chart", "text", "pic"\]/.test(o.wg) ? ["chartinto"] : [],
      // plan step OL-3: a tile that follows a driver and one with recipes (the page's one mover and the slide's own cards on a tile), a shape and an icon as tiles, a connector between two tiles, a spotlight step, a tile in words
      /function movePaint\(/.test(o.wg) && /S\.motion = function/.test(o.ed) ? ["tilemove"] : [], /function movePaint\(/.test(o.wg) && /S\.click = function/.test(o.ed) ? ["tilerecipes"] : [], /var THING = \{[^}]*shape: 1/.test(o.wg) ? ["shapetile"] : [], /function joinPaint\(/.test(o.wg) && /function dashJoinArm\(/.test(o.ed) ? ["connector"] : [], /var THING = \{[^}]*icon: 1/.test(o.wg) ? ["icontile"] : [], o.P.spotlight && /spot: coreOk\("spot"\)/.test(o.wg) ? ["spotstep"] : [], /wordsOf: function/.test(o.wg) && /S\.words = function/.test(o.ed) ? ["inwords"] : [], /var THING = \{[^}]*ctl: 1/.test(o.wg) && /function ctlPins\(/.test(o.wg) && /S\.ctl = function/.test(o.ed) ? ["cockpit"] : [], /ctlStand: function/.test(o.wg) && /function tabsMenu\(/.test(o.ed) ? ["ctltabs"] : [],
      // plan step OL-3b: a dashboard's looks (the page's mover lays a look, the slide's Looks cards on a dashboard), a click on a tile (acted where the dashboard is read, taken in hand on the grid), a tile's shape as on a slide (it fills to a figure, it turns, it is drawn by hand)
      /function lookFly\(/.test(o.wg) && /function lkTiles\(/.test(o.ed) ? ["looks"] : [], /function clkPress\(/.test(o.wg) && /function trigArm\(/.test(o.ed) ? ["tileclick"] : [], /var rot9 = /.test(o.wg) && /E\.dtDrawWant/.test(o.ed) ? ["shapeown"] : [], /function ctlFollow\(/.test(o.wg) && /function tileFol\(/.test(o.ed) ? ["tilefollow"] : [],
      // plan step OL-3d: the looks' row where a dashboard is read, Play this dashboard, "Read it to me", connectors that pulse, a shape as a zone, shapes and connectors in a page's own file
      /function lookRow\(/.test(o.wg) ? ["lookrow"] : [], /function playGo\(/.test(o.wg) ? ["play"] : [], /CV\.linePulse\(/.test(o.wg) ? ["pulse"] : [], /function zoneSet\(/.test(o.wg) ? ["zone"] : [], /board\.joins = function/.test(o.wg) && /function fxShape\(/.test(o.wg) ? ["fileshape"] : [], /function pvCards\(/.test(o.wg) ? ["pivotbox"] : [], /function standCards\(/.test(o.wg) ? ["chartbox"] : []),      // step PT1: a pivot built by dragging (widgets/pivots.js `pvCards`, the panel's cards templates/pivotcards.js);      // plan step CT1c: a tile that follows a controller by itself (the page's `ctlFollow`, the Motion card's `tileFol`);      // plan step CT1: controllers on a dashboard with the what-if cockpit; one controller on several tabs;      // step OL-SD: Collect while reading (the basket) and the one Save as…;      // step RN1: a dashboard renamed by a double click on its title;      // plan step FT2: the head on a file's standard tiles;      // plan step ST3: a dashboard's timeline of steps;      // plan step ST4: a dashboard's steps played by themselves;      // plan step LD1: a block's place "dashboard" (PORTAL.blocks.PLACES), its speed (PORTAL.blocks.SPEEDS)
  deck: (o) => (o.P.decksecs ? ["sections"] : []).concat(/function railPaint\(/.test(SHELLJS) ? ["railread"] : []).concat(/function shapesWin\(/.test(o.ed) ? ["shapes"] : []).concat(/function shrRow\(/.test(o.ed) ? ["shapefind"] : []).concat(/function growFrom\(/.test(o.ed) && /G\.PORTAL\.canvas\.grow = grow/.test(o.cv || "") ? ["grow"] : [], /function sgWin\(/.test(o.ed) ? ["steps", "controllers"] : [], /function tlPaint\(/.test(o.ed) ? ["timeline"] : [], /function ptPress\(/.test(o.ed) && /function partLay\(/.test(o.cv || "") ? ["point"] : [], /function shCards\(/.test(o.ed) && /G\.PORTAL\.canvas\.own = /.test(o.cv || "") ? ["shapedials", "shapelooks"] : [], /var OWN1 = \[/.test(o.cv || "") ? ["shapesown"] : [], /\["stackDiscs", /.test(o.cv || "") ? ["shapesdepth"] : [], /function shFigFrom\(/.test(o.ed) ? ["shapefigure"] : [], /function ruleFit\(/.test(o.cv || "") ? ["shapefit"] : [], /G\.PORTAL\.canvas\.tail = /.test(o.cv || "") ? ["shapetail"] : [], /function wnSec\(/.test(o.ed) && /G\.PORTAL\.canvas\.win = /.test(o.cv || "") ? ["window"] : [], /function bkNewDeck\(/.test(SHELLJS) ? ["collect"] : [], /function chPlaceMany\(/.test(o.ed) ? ["chartmany"] : [], /function chInto\(/.test(o.ed) ? ["chartinto"] : [], /function standRow\(/.test(o.ed) ? ["stands"] : [], /function pfPaint\(/.test(o.ed) && /PORTAL\.kpiHost\.slideFilt = function/.test(read("templates", "views", "lib", "kpihost.js")) ? ["pagefilt"] : [], /function stripHeadRen\(/.test(o.ed) && /function stripHeadCan\(c\) \{[^\n]*coreOn\("dashname"\)/.test(o.ed) ? ["rename"] : [], /function slPlayToggle\(/.test(PRESENTJS) && /host\._cvPlay = function/.test(SLIDEJS) ? ["play"] : [], /function slLooksPaint\(/.test(PRESENTJS) && /host\._cvLooks = function/.test(SLIDEJS) ? ["lookrow"] : []),      // plan step AF-F: Play this slide, Read it to me and the looks' row while a slide is presented (present/show.js asks views/lib/slide.js)      // step OL-6: a presentation renamed by a double click on its name asks the row of Admin Control a dashboard's title asks (editor/screen.js);      // plan step OL-3c: a slide's page filters (editor/pagefilt.js, the dashboard's own bar asked by PORTAL.kpiHost.slideFilt)      // step OL-SD: the basket makes slides; the one Save as… on a slide;      // plan step SG1: the Steps and Controllers windows (editor/stepgal.js);      // plan step SH1: the Shapes window of the editing screen (editor/shapes.js); SH2: a shape found by describing it, recent and pinned (shrRow); SH5: a diagram grown from a shape (growFrom, the canvas's grow); plan step CT1: one controller on several slides (standRow, editor/motion.js)
  looks: (o) => (o.P.looks ? ["control"].concat(o.P.looks.stepLook ? ["step"] : [], o.P.looks.goes ? ["ctl"] : []) : []),
  livings: (o) => (o.P.blocks ? o.P.blocks.KINDS.slice() : []),
  phrases: (o) => (o.P.phrase && o.P.phrase.read ? ["box"] : []),
  ideas: (o) => (o.P.ideas ? o.P.ideas.CAPS.slice() : []),
  options: (o) => (o.P.blocks && o.P.blocks.OPTIONS ? o.P.blocks.OPTIONS.slice() : []),      // plan step LO1: a living block's design options (PORTAL.blocks.OPTIONS)
  enters: (o) => JSON.parse((/var ENTERS = (\[[^\]]*\])/.exec(o.cv) || [0, "[]"])[1]),      // plan step ST1: how a thing comes in on its step and goes out after it
  follows: (o) => JSON.parse((/STEP_FOLLOW = (\[[^\]]*\])/.exec(o.cv) || [0, "[]"])[1]),      // plan steps ST1 and SG1: how the things of one step follow each other (Together, the absence of both, a card too)
  outs: (o) => JSON.parse((/OUTS = (\[[^\]]*\])/.exec(o.cv) || [0, "[]"])[1]),      // plan step ST4: what the things outside the step chosen do (Trail, Build up)
  paces: (o) => JSON.parse((/STEP_PACE = (\[[^\]]*\])/.exec(o.cv) || [0, "[]"])[1]),      // plan step ST4: a strip's pace (a step's seconds, its note, Play by itself)
};
// plan step Y1: live figures in sentences, one code for a slide and a dashboard ("Insert a figure", figPut in editor/figin.js)
{ const D0 = SOURCES.dash, K0 = SOURCES.deck; SOURCES.dash = (o) => D0(o).concat(/function figPut\(/.test(o.ed) ? ["figin"] : [], /function notePress\(/.test(o.ed) ? ["notes"] : []); SOURCES.deck = (o) => K0(o).concat(/function figPut\(/.test(o.ed) ? ["figin"] : [], /function notePress\(/.test(o.ed) ? ["notes"] : []); }
// plan steps TD1, Y5 and Y8: a living sentence, then and now, filter chips (lvPut in editor/living.js, tnPut in editor/thennow.js, flPut and the dashboard's grouping in editor/motion.js)
{ const D1 = SOURCES.dash, K1 = SOURCES.deck; const ours = (o) => [].concat(/function lvPut\(/.test(o.ed) ? ["lvs"] : [], /function tnPut\(/.test(o.ed) ? ["tn"] : [], /function flPut\(/.test(o.ed) ? ["chipf"] : []); SOURCES.dash = (o) => D1(o).concat(ours(o)); SOURCES.deck = (o) => K1(o).concat(ours(o)); }
// step AF-G2: "Drives" on a slide, a slide's controller driving its page filters (sdvPut in editor/motion.js)
{ const K2 = SOURCES.deck; SOURCES.deck = (o) => K2(o).concat(/function sdvPut\(/.test(o.ed) ? ["drives"] : []); }
// step FC1: the card that builds a formula by clicks on a slide's table and a dashboard's own table, one code (tbFc in editor/tabletools.js, PORTAL.fcard)
{ const D9 = SOURCES.dash, K9 = SOURCES.deck; const fc = (o) => /function tbFc\(/.test(o.ed) ? ["fcard"] : []; SOURCES.dash = (o) => D9(o).concat(fc(o)); SOURCES.deck = (o) => K9(o).concat(fc(o)); }
// plan steps Y6 and Y7: steps that change the view and a recorded walkthrough, one code for a slide and a dashboard (vwPut and recGo in editor/steps.js)
{ const D2 = SOURCES.dash, K2 = SOURCES.deck; const ours = (o) => [].concat(/function vwPut\(/.test(o.ed) ? ["stepvw"] : [], /function recGo\(/.test(o.ed) ? ["rec"] : []); SOURCES.dash = (o) => D2(o).concat(ours(o)); SOURCES.deck = (o) => K2(o).concat(ours(o)); }
// plan steps TD2, TD5 and TD7: the steps made from the script or the arrows (sbByMake in editor/stepsby.js), hold to see the working (workHold in
// widgets/reading.js and views/lib/slide.js), one code for a slide and a dashboard
{ const D3 = SOURCES.dash, K3 = SOURCES.deck; const ours = (o) => [].concat(/function sbByMake\(/.test(o.ed) && /\.script\(/.test(o.ed) ? ["script"] : [], /function sbByMake\(/.test(o.ed) && /\.arrows\(/.test(o.ed) ? ["arrows"] : [], /function workHold\(/.test(o.wg) ? ["work"] : []); SOURCES.dash = (o) => D3(o).concat(ours(o)); SOURCES.deck = (o) => K3(o).concat(ours(o)); }
// plan steps Y9 and Y10: a shape that follows a figure by colour, size or turning (the row "Follows by", sh.kffm in editor/shapes.js) and
// infographics picked and placed (the family Infographics, igStrip in editor/blocks.js), one code for a slide and a dashboard
{ const D3 = SOURCES.dash, K3 = SOURCES.deck; const ours = (o) => [].concat(/"sh\.kffm"/.test(o.ed) ? ["shapefollow"] : [], /function igStrip\(/.test(o.ed) ? ["infographic"] : []); SOURCES.dash = (o) => D3(o).concat(ours(o)); SOURCES.deck = (o) => K3(o).concat(ours(o)); }
// a handle on the chart, the chart that steers, a pour between marks (plan steps CT4, CT7, TD3): one code in the engine, both surfaces
{ const D4 = SOURCES.dash, K4 = SOURCES.deck; const ours = (o) => [].concat(/function hdBind\(/.test(o.wg) ? ["handle", "pour"] : [], /function steerBind\(/.test(o.wg) ? ["steer"] : []); SOURCES.dash = (o) => D4(o).concat(ours(o)); SOURCES.deck = (o) => K4(o).concat(ours(o)); }
// group FR-B: play through time on a chart (tpPut in editor/timeplay.js), one handle of time and the presenter's remote while presenting
// (tmAct, rmHold in present/time.js), one code for a slide and a dashboard
{ const D5 = SOURCES.dash, K5 = SOURCES.deck, TMJS = fs.existsSync(path.join(ROOT, "templates", "present", "time.js")) ? fs.readFileSync(path.join(ROOT, "templates", "present", "time.js"), "utf8") : ""; const ours = (o) => [].concat(/function tpPut\(/.test(o.ed) ? ["tplay"] : [], /function tmAct\(/.test(TMJS) ? ["mh"] : [], /function rmHold\(/.test(TMJS) ? ["remote"] : []); SOURCES.dash = (o) => D5(o).concat(ours(o)); SOURCES.deck = (o) => K5(o).concat(ours(o)); }
// plan steps TD4 and TD6: stickers (PORTAL.stickers, their tray `skTray` in the engine) and a board to decide at (`boardForm` in the
// engine), one code for a slide and a dashboard; each sticker a line of the register (kind sticker, PORTAL.stickers.IDS)
SOURCES.stickers = (o) => (o.P.stickers ? o.P.stickers.IDS.slice() : []);
{ const D5 = SOURCES.dash, K5 = SOURCES.deck; const ours = (o) => [].concat(/function skTray\(/.test(o.wg) ? ["stick"] : [], /function boardForm\(/.test(o.wg) ? ["board"] : []); SOURCES.dash = (o) => D5(o).concat(ours(o)); SOURCES.deck = (o) => K5(o).concat(ours(o)); }
// the camera, scenes, things that travel (plan steps FX1 and F1, CT8 and LO2's Scenes): a step's view (cmSec in editor/camstep.js, laid by the
// canvas's one step drawer), chips of scenes (scTake in editor/motion.js, glided by the canvas's mover), the identity a thing says on its
// node (the canvas's renderer and a dashboard's tiles); one code for a slide and a dashboard
{ const D5 = SOURCES.dash, K5 = SOURCES.deck; const ours = (o, tv) => [].concat(/function cmSec\(/.test(o.ed) && /PORTAL\.camera/.test(o.cv) ? ["camera"] : [], /function scTake\(/.test(o.ed) && /function sceneGo\(/.test(o.cv) ? ["scenes"] : [], tv ? ["travel"] : []); SOURCES.dash = (o) => D5(o).concat(ours(o, /PORTAL\.travel\.keyOf\(/.test(o.wg))); SOURCES.deck = (o) => K5(o).concat(ours(o, /PORTAL\.travel\.key\(q\)/.test(o.cv))); }
// group SC-H: a chart's months as steps (stTMonths), a step that waits for a guess (stTWaitRows) and record my pace (stTPaceGo) in
// editor/steptime.js, one code for a slide and a dashboard
{ const D6 = SOURCES.dash, K6 = SOURCES.deck; const ours = (o) => [].concat(/function stTMonths\(/.test(o.ed) ? ["msteps"] : [], /function stTWaitRows\(/.test(o.ed) ? ["guess"] : [], /function stTPaceGo\(/.test(o.ed) ? ["pace"] : []); SOURCES.dash = (o) => D6(o).concat(ours(o)); SOURCES.deck = (o) => K6(o).concat(ours(o)); }
// group FR-I: depth and light and a material on any thing (depthSec, matlSec in editor/matter.js), a chart with matter: weight, liquid,
// a walk through the year (mtrSec there), one code for a slide and a dashboard
{ const D6 = SOURCES.dash, K6 = SOURCES.deck; const ours = (o) => [].concat(/function depthSec\(/.test(o.ed) ? ["depth"] : [], /function matlSec\(/.test(o.ed) ? ["matter"] : [], /function mtrSec\(/.test(o.ed) ? ["weight", "liquid", "walk"] : []); SOURCES.dash = (o) => D6(o).concat(ours(o)); SOURCES.deck = (o) => K6(o).concat(ours(o)); }
// group SC-G: the story finds itself (sbByFigs in editor/stepsby.js) and the clock as figures in the words (figClock in editor/figin.js),
// one code for a slide and a dashboard
{ const D7 = SOURCES.dash, K7 = SOURCES.deck; const ours = (o) => [].concat(/function sbByFigs\(/.test(o.ed) ? ["remark"] : [], /function figClock\(/.test(o.ed) ? ["clock"] : []); SOURCES.dash = (o) => D7(o).concat(ours(o)); SOURCES.deck = (o) => K7(o).concat(ours(o)); }
// group SC-I: a story that forks (fkChoices), a step with a condition on the data (fkFigMenu) and controllers wired by a formula (wfRows) in
// editor/forks.js, one code for a slide and a dashboard
{ const D8 = SOURCES.dash, K8 = SOURCES.deck; const ours = (o) => [].concat(/function fkChoices\(/.test(o.ed) ? ["fork"] : [], /function fkFigMenu\(/.test(o.ed) ? ["stepif"] : [], /function wfRows\(/.test(o.ed) ? ["wired"] : []); SOURCES.dash = (o) => D8(o).concat(ours(o)); SOURCES.deck = (o) => K8(o).concat(ours(o)); }
// group FR-J: art made from the figures (faArtRows in editor/figart.js) and a living miniature (faWorldSaid there), two more kinds of the
// chart's Drawn as, one code for a slide and a dashboard
{ const D9 = SOURCES.dash, K9 = SOURCES.deck; const ours = (o) => [].concat(/function faArtRows\(/.test(o.ed) ? ["art"] : [], /function faWorldSaid\(/.test(o.ed) ? ["mini"] : []); SOURCES.dash = (o) => D9(o).concat(ours(o)); SOURCES.deck = (o) => K9(o).concat(ours(o)); }
// group FR-N: the dashboard notices (health as behaviour left the code with step CL7; PORTAL.notice.lay over a dashboard's tiles in widgets/reading.js and over a
// slide's charts in views/lib/slide.js), one rule for
// a slide and a dashboard
{ const D8 = SOURCES.dash, K8 = SOURCES.deck, SLV = read("templates", "views", "lib", "slide.js"); const ours = (on) => (on ? ["notice"] : []); SOURCES.dash = (o) => D8(o).concat(ours(/PORTAL\.notice\.lay\(grid/.test(o.wg))); SOURCES.deck = (o) => K8(o).concat(ours(/PORTAL\.notice\.lay\(null/.test(SLV))); }
// group FR-L: sketch to slide (skMake in editor/sketch.js) and paste anything (paMake in editor/files.js), one code for a slide and a dashboard
{ const D10 = SOURCES.dash, K10 = SOURCES.deck; const ours = (o) => [].concat(/function skMake\(/.test(o.ed) ? ["sketch"] : [], /function paMake\(/.test(o.ed) ? ["pasteany"] : []); SOURCES.dash = (o) => D10(o).concat(ours(o)); SOURCES.deck = (o) => K10(o).concat(ours(o)); }
// group FR-G: told by scrolling (scRows in editor/steps.js, the strip's switch), one code for a slide and a dashboard
{ const D11 = SOURCES.dash, K11 = SOURCES.deck; const ours = (o) => (/function scRows\(/.test(o.ed) ? ["scrolly"] : []); SOURCES.dash = (o) => D11(o).concat(ours(o)); SOURCES.deck = (o) => K11(o).concat(ours(o)); }
// group FR-S: a tile that lives anywhere (the weather of the business left the code with step CL7)
// (awRows in editor/pane.js, the Chart card of a slide's chart and a dashboard's tile), one code for a slide and a dashboard
{ const D12 = SOURCES.dash, K12 = SOURCES.deck;
  const ours = (o) => (/function awRows\(/.test(o.ed) ? ["anywhere"] : []); SOURCES.dash = (o) => D12(o).concat(ours(o)); SOURCES.deck = (o) => K12(o).concat(ours(o)); }
// step AL7: one endless canvas (PORTAL.camera.map laid by the show's own part, present/map.js `mpBuild`), one code for a presented slide and a presented dashboard
{ const D13 = SOURCES.dash, K13 = SOURCES.deck, MAPJS = read("templates", "present", "map.js"); const ours = () => (/function mpBuild\(/.test(MAPJS) && /CAM\.map\(/.test(MAPJS) ? ["places"] : []); SOURCES.dash = (o) => D13(o).concat(ours()); SOURCES.deck = (o) => K13(o).concat(ours()); }
// group FR-O: a lens you drag (PORTAL.glass.watch over a dashboard's grid in widgets/reading.js and a slide's layer in views/lib/slide.js) and
// a dashboard you dive into (PORTAL.dive.watch over each's own root), one rule each for a slide and a dashboard
{ const K14 = SOURCES.deck; const FD = read("templates", "deckfind.js"); SOURCES.deck = (o) => K14(o).concat(/function apSec\(/.test(o.ed) ? ["appears"] : [], /function ftSec\(/.test(o.ed) ? ["footer"] : [], /findbar\(\{/.test(FD) ? ["dfind"] : []); }      // when a thing appears, the footer, find through a presentation (step PS1)
{ const D7 = SOURCES.dash, K7 = SOURCES.deck, SLV = read("templates", "views", "lib", "slide.js"); const ours = (gl, dv) => (gl ? ["glass"] : []).concat(dv ? ["dive"] : []); SOURCES.dash = (o) => D7(o).concat(ours(/PORTAL\.glass\.watch\(grid/.test(o.wg), /PORTAL\.dive\.watch\(root/.test(o.wg))); SOURCES.deck = (o) => K7(o).concat(ours(/PORTAL\.glass\.watch\(layer/.test(SLV), /PORTAL\.dive\.watch\(root/.test(SLV))); }
// step FL1: a dashboard's filters by a time, by words and by a figure (PORTAL.filterways, asked by views/lib/kpihost.js)
{ const DF = SOURCES.dash, KH = read("templates", "views", "lib", "kpihost.js"); SOURCES.dash = (o) => DF(o).concat(/PORTAL\.filterways\.of\(/.test(KH) ? ["filtways"] : []); }
// a link to a view of a dashboard (step FL3)
{ const D5 = SOURCES.dash; SOURCES.dash = (o) => D5(o).concat(/function wayBtn\(/.test(o.wg) ? ["viewlink"] : []); }
// step OP1: the order "As in the data" (the engine's options and its one rule), and a presentation file's charts (the shell's kit, which makes their source)
{ const DA = SOURCES.dash, DK = SOURCES.deck, asked = (o) => /\["data", "As in the data"/.test(o.wg) && /function inData\(/.test(read("templates", "views", "lib", "widgets", "plot.js")); SOURCES.dash = (o) => DA(o).concat(asked(o) ? ["asdata"] : []);
  SOURCES.deck = (o) => DK(o).concat(asked(o) ? ["asdata"] : [], /figs: \{ keep: tbFigs/.test(SHELLJS) ? ["filecharts"] : []); }
function lists(o) {
  o = Object.assign({ P: W.PORTAL, ed: EDITOR, wg: WIDGETS, sh: SHELL, cv: CANVAS }, o || {}); const out = {};
  Object.keys(SOURCES).forEach((k) => (out[k] = SOURCES[k](o)));
  return out;
}
const L = lists();
check(L.blocks.length === 11 && L.forms.length === 39 && J(L.dash) === J(["railread", "whatif", "fileplay", "spotlight", "blocks", "blockspeed", "stepplay", "timeline", "copyto", "stdhead", "rename", "collect", "chartmany", "chartinto", "tilemove", "tilerecipes", "shapetile", "connector", "icontile", "spotstep", "inwords", "cockpit", "ctltabs", "looks", "tileclick", "shapeown", "tilefollow", "lookrow", "play", "pulse", "zone", "fileshape", "pivotbox", "chartbox", "figin", "notes", "lvs", "tn", "chipf", "fcard", "stepvw", "rec", "script", "arrows", "work", "shapefollow", "infographic", "handle", "pour", "steer", "tplay", "mh", "remote", "stick", "board", "camera", "scenes", "travel", "msteps", "guess", "pace", "depth", "matter", "weight", "liquid", "walk", "remark", "clock", "fork", "stepif", "wired", "art", "mini", "notice", "sketch", "pasteany", "scrolly", "anywhere", "places", "glass", "dive", "filtways", "viewlink", "asdata"]) && L.deck.length === 78 && ["appears", "footer", "dfind"].every((k) => L.deck.indexOf(k) >= 0) && ["play", "lookrow"].every((k) => L.deck.indexOf(k) >= 0) && L.livings.length === 134, "the code's lists are read: 10 chips, 36 chart forms (four of plan step OL-5: figures in a row, every line, a list with columns, started and stopped), the dashboard's what-if, file and spotlight, Copy to (step NF5), the head of a file's own tiles and back as designed (steps FT2 and OT1), the sections, Play this slide, Read it to me and the looks' row on a slide (plan step AF-F), the 6 living blocks",
  J({ b: L.blocks.length, f: L.forms.length, d: L.dash }));
const MO = read("templates", "motion.js"), byOf = MO.slice(MO.indexOf("function byOf"), MO.indexOf("function by("));
const ds = [...byOf.matchAll(/b\.d === "(\w+)"/g)].map((m) => m[1]), ons = ["slide"].concat([...byOf.matchAll(/b\.on === "(\w+)"/g)].map((m) => m[1])), hows = ["in"].concat([...byOf.matchAll(/b\.how === "(\w+)"/g)].map((m) => m[1]));
const made = ds.flatMap((d) => (d === "ctl" ? ["ctl"] : d === "ptr" ? ons.map((x) => "ptr-" + x) : d === "clock" ? M.CLOCKS.map((x) => "clock-" + x) : d === "scroll" ? ["scroll"] : hows.map((x) => "time-" + x))).sort();      // the clock's three (plan row AL8); the scroll (plan row ST6)
check(J(made) === J(M.DRIVERS.slice().sort()) && M.DRIVERS.every((k) => M.by(k, "o0000002")), "the drivers listed are the drivers the motion engine accepts, no more and no fewer", J(made));

// ---- the descriptions' shape and the cleaner
const reg = R.take(BARE);
check(reg.caps.length === RAW.caps.length && RAW.caps.every((d, i) => J(d) === J(reg.caps[i])), "every description in templates/register.json is clean as written: nothing dropped, nothing changed",
  RAW.caps.filter((d, i) => J(d) !== J(reg.caps[i])).map((d) => d.id).slice(0, 5).join(" "));
check(R.LANGS.every((l) => Object.values(reg.frames[l]).every(Boolean)) && Object.keys(reg.data).every((k) => R.LANGS.every((l) => reg.data[k][l])), "every frame and every data kind in English, French and Spanish");
const one = RAW.caps[0];
check(J(Object.keys(R.clean(Object.assign({}, one, { code: "alert(1)", html: "<b>" }), reg.data))) === J(Object.keys(one)), "the cleaner drops an unknown field");
check(R.clean(Object.assign({}, one, { id: "Bad id" })) === null && R.clean(Object.assign({}, one, { id: "widget:x" })) === null && R.clean(Object.assign({}, one, { kind: "form" })) === null, "a description with a bad id, an unknown kind or a kind its id does not say: refused");
check(R.clean(Object.assign({}, one, { words: { en: one.words.en, fr: one.words.fr } })) === null, "a description without its three languages: refused");
const dirty = R.clean(Object.assign({}, one, { words: Object.assign({}, one.words, { en: { name: " <b>Slider</b>\n", syn: ["a", 3, "<x>"], say: "" } }), needs: { data: ["month", "nonsense"], thing: ["*", "<x>"] }, offer: 9, preview: { on: "moon", beats: [{ t: -5, a: "explode" }, { t: 99999, a: "press", v: { x: 1 } }] }, step: "a step!" }), reg.data);
check(dirty.words.en.name === "b Slider /b" && J(dirty.words.en.syn) === J(["a", "x"]) && dirty.words.en.say === "b slider /b" && J(dirty.needs) === J({ data: ["month"], thing: ["*"] }) && dirty.offer === 3 &&
  J(dirty.preview) === J({ on: "slide", beats: [{ t: 20000, a: "press" }] }) && !("step" in dirty), "the cleaner makes words plain, keeps only known data kinds, offers and beats, and drops a bad step", J(dirty));
const used = new Set(reg.caps.flatMap((c) => (c.needs ? (c.needs.data || []).concat(c.needs.any || []) : [])));
check([...used].every((d) => reg.data[d]) && reg.caps.every((c) => c.preview.beats.length && c.step), "every data kind a description needs is known; every description has a preview and its step");

// ---- the guard
const G = R.guard(reg, L), want = R.expected(L);
check(!G.none.length && !G.stray.length, "the guard: every capability the code lists has its description, every description a capability (" + want.length + ")", J(G));
const by = {}; reg.caps.forEach((c) => (by[c.kind] = (by[c.kind] || 0) + 1));
const BEFORE = { controller: ["slider", "dial", "play", "chips"], driver: ["ctl", "ptr-slide", "ptr-thing", "time-in", "time-loop", "time-play"], follower: ["x", "y", "size", "turn", "fade", "colour", "pt", "count", "month", "member"],
  ease: ["soft", "spring", "steady"], when: RC.WHENS.slice(0, 7), then: RC.THENS.slice(0, 11), dash: ["whatif", "fileplay"], deck: ["sections"], block: L.blocks.filter((k) => k !== "blk").slice(0, 9), form: L.forms.slice(0, 32) };
const gone = Object.keys(BEFORE).flatMap((k) => BEFORE[k].map((x) => k + ":" + x)).filter((id) => !reg.caps.some((c) => c.id === id));
check(!gone.length && Object.values(BEFORE).flat().length === 85, "what stood before RG1 is described: L1 (4 controllers, 6 drivers, 10 followers, 3 easings), L2 (7 Whens, 11 Thens), FD1 and FD3 (2), NF4 (1), the 9 chips, the 32 forms", gone.join(" "));
// step L3 (looks): its capabilities are described in the same step, and a test copy without the looks' rules finds them stray
const L3 = ["then:look", "look:control", "look:step", "look:ctl"], GL = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { looks: null }) }));
check(L3.every((id) => reg.caps.some((c) => c.id === id && c.step === "L3")) && J(GL.stray) === J(["look:control", "look:step", "look:ctl"]) && R.library(reg).filter((e) => /\+then:look$/.test(e.id)).length === RC.WHENS.length &&
  R.library(reg).find((e) => e.id === "when:click+then:look").name.fr === "Quand on clique dessus : passe à un autre aspect", "L3's looks are described (Goes to look, the Looks control, a step that shows a look, a controller that drives the looks); the library takes in every When with Goes to look",
  J([GL, R.library(reg).filter((e) => /then:look$/.test(e.id)).map((e) => e.name.fr)]));
// step L4 (living blocks): the six, the Blocks chip and the follower "Plays" are described in the same step; a test copy without the
// blocks' rule finds the six stray; one with a seventh block finds it undescribed
const L4 = ["living:race", "living:flow", "living:count", "living:wipe", "living:line", "living:map", "block:blk", "follower:play"], GB = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { blocks: null }) }));
const LIV = (g) => g.stray.filter((x) => /^living:/.test(x));
const GB2 = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { blocks: { KINDS: W.PORTAL.blocks.KINDS.concat(["whirl"]), PLACES: W.PORTAL.blocks.PLACES, SPEEDS: W.PORTAL.blocks.SPEEDS, OPTIONS: W.PORTAL.blocks.OPTIONS } }) }));
check(L4.every((id) => reg.caps.some((c) => c.id === id && c.step === "L4")) && J(LIV(GB).slice(0, 6)) === J(L4.slice(0, 6)) && !GB.none.length && J(GB2.none) === J(["living:whirl"]) && W.PORTAL.blocks.KINDS.every((k) => reg.caps.find((c) => c.id === "living:" + k).words.en.name === W.PORTAL.blocks.NAMES[k]),
  "L4's living blocks are described (the six by the blocks' own names, the Blocks chip, the follower Plays); the guard reads the blocks' list", J([GB, GB2]));
// step L6 (the phrase box): the box is described in the same step, its small words stand in the register in three languages (cleaned);
// a test copy without the reader finds it stray
const GP = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { phrase: null }) })), PH = reg.phrase || {};
check(reg.caps.some((c) => c.id === "phrase:box" && c.step === "L6" && c.words.fr.name && c.words.es.name) && J(GP.stray) === J(["phrase:box"]) && !GP.none.length &&
  ["en", "fr", "es"].every((l) => PH[l] && ["by", "of", "in", "last", "target", "top", "mo", "skip"].every((k) => Array.isArray(PH[l][k]) && PH[l][k].length)) && J(R.cleanAll({ phrase: { en: { by: ["by", "<b>x", 3], bad: ["y"] } } }).phrase.en.by) === J(["by", "b x"]),
  "L6's phrase box is described, its small words stand in the register in three languages and are cleaned; the guard reads the reader", J([GP, Object.keys(PH)]));
// step RG2 (ideas offered on the tile): the marker, the list and the sentence are capabilities of their own, described in the same step
const GI = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { ideas: null }) })), GI2 = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { ideas: { CAPS: W.PORTAL.ideas.CAPS.concat(["voice"]) } }) }));
check(J(GI.stray) === J(["idea:marker", "idea:list", "idea:sentence"]) && !GI.none.length && J(GI2.none) === J(["idea:voice"]) && reg.caps.filter((c) => c.kind === "idea").every((c) => c.step === "RG2" && c.words.fr.name && c.words.es.name) &&
  J(reg.caps.find((c) => c.id === "dash:whatif").set) === J({ what: true }) && J(R.clean({ id: "dash:x", words: { en: { name: "X" }, fr: { name: "X" }, es: { name: "X" } }, set: { op: "sub", "bad key": 1, fn: {}, n: 2, t: "<b>" } }).set) === J({ op: "sub", n: 2, t: "b" }),
  "RG2's marker, list and sentence are described; the guard reads the ideas' own list; what an idea sets on a tile (`set`) is a few plain values, cleaned", J([GI, GI2.none]));
// test copies: a capability added to the code without its description, and a description of nothing
const P2 = JSON.parse(J({ motion: { KINDS: M.KINDS, DRIVERS: M.DRIVERS.concat(["time-wave"]), PROPS: M.PROPS.concat(["zoom"]), EASES: M.EASES }, recipes: { WHENS: RC.WHENS, THENS: RC.THENS.concat(["spin"]) }, fileplay: {}, decksecs: {}, looks: { stepLook: 1, goes: 1 }, blocks: { KINDS: W.PORTAL.blocks.KINDS, PLACES: W.PORTAL.blocks.PLACES, SPEEDS: W.PORTAL.blocks.SPEEDS, OPTIONS: W.PORTAL.blocks.OPTIONS }, phrase: { read: 1 }, ideas: { CAPS: W.PORTAL.ideas.CAPS }, spotlight: {}, stickers: { IDS: W.PORTAL.stickers.IDS } }));
const L2 = lists({ P: P2, ed: EDITOR.replace('["logo", "Logo", IC.stamp]', '["logo", "Logo", IC.stamp], ["video", "Video", IC.pic]'), wg: WIDGETS.replace('["text", "Text"]];', '["text", "Text"], ["radial", "Radial bars"]];') });
const G2 = R.guard(reg, L2);
check(J(G2.none.sort()) === J(["block:video", "driver:time-wave", "follower:zoom", "form:radial", "then:spin"]) && !G2.stray.length, "on a test copy, the guard fails on a driver, a follower, a Then, a chip and a form added without a description", J(G2));
const G3 = R.guard(R.cleanAll(Object.assign({}, RAW, { caps: RAW.caps.concat([Object.assign({}, one, { id: "form:ghost", kind: "form" })]).filter((c) => c.id !== "then:blink") })), L);
check(J(G3) === J({ none: ["then:blink"], stray: ["form:ghost"] }), "and on a description taken out, or one that names no capability", J(G3));

// ---- what a description says agrees with the engines and the app's words
const KIND = ["shape", "text", "pic", "icon", "table", "chart"], KINDF = KIND.concat(["blk"]);      // a living block (step L4) follows too: its place, its fade, and it plays
const engineOn = (c) => (c.kind === "follower" ? KINDF : KIND).filter((k) => (c.kind === "follower" ? M.props(k, { figure: 1, chart: 1, breathe: 1 }) : RC.can(k, { figure: 1 })).indexOf(c.id.split(":")[1]) >= 0).map((k) => "block:" + k);
const said = (c) => (c.needs.thing[0] === "*" ? (c.kind === "follower" && ["x", "y", "fade"].includes(c.id.split(":")[1]) ? KINDF : KIND).map((k) => "block:" + k) : c.needs.thing);
const off = reg.caps.filter((c) => c.kind === "follower" || c.kind === "then").filter((c) => J(said(c)) !== J(engineOn(c)));
check(!off.length, "what each follower and Then says it acts on is what the engines let it act on", off.map((c) => c.id).join(" "));
const LW = {}; for (const m of read("..", "packages", "ground-words", "src", "languages.ts").matchAll(/\["((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)"\]/g)) if (!LW[m[1]]) LW[m[1]] = [m[2], m[3]];
const odd = reg.caps.filter((c) => LW[c.words.en.name] && (LW[c.words.en.name][0] !== c.words.fr.name || LW[c.words.en.name][1] !== c.words.es.name));
check(!odd.length, "a capability's French and Spanish name is the app's own word where the app has one", odd.map((c) => c.id).join(" "));

// ---- the library: every valid combination, no invalid one
const lib = R.library(reg), count = {}; lib.forEach((e) => (count[e.kind] = (count[e.kind] || 0) + 1));
const sample = (k) => Object.assign({ k, id: "o0000001", x: 1, y: 1, w: 2, h: 1 }, k === "text" ? { paras: [{ t: "120 clients" }] } : {}, k === "chart" ? { kpi: { m: "x" } } : {}, k === "blk" ? { bk: "race" } : {});
const brute = [];
reg.caps.filter((c) => (c.kind === "driver" && c.id !== "driver:ctl") || c.kind === "controller").forEach((a) => M.PROPS.forEach((p) => {
  const b = a.kind === "controller" ? M.by("ctl", "o0000002") : M.by(a.id.split(":")[1]);
  if (KINDF.some((k) => { const f = M.dflt(p, sample(k), {}); const m = f && M.clean({ by: b, f: [f] }, k, { figure: true, chart: k === "chart", breathe: k === "shape" }); return m && m.f.length === 1; })) brute.push(a.id + "+follower:" + p);
}));
RC.WHENS.forEach((w) => RC.THENS.forEach((t) => { if (KIND.some((k) => { const r = RC.first(w, t, sample(k), { ctl: "o0000002", of: "o0000003", after: "r1", things: ["o0000003"], look: "k2" }); if (!r) return false; r.id = "r2"; const c = RC.clean([r], k, { id: "o0000001", figure: k === "text" }); return c && c.length === 1; })) brute.push("when:" + w + "+then:" + t); }));
const libIds = lib.filter((e) => e.kind !== "data").map((e) => e.id);
check(J(libIds.slice().sort()) === J(brute.slice().sort()), "the library holds every combination the engines accept (" + brute.length + "), no more", J(libIds.filter((x) => brute.indexOf(x) < 0).concat(brute.filter((x) => libIds.indexOf(x) < 0))));
const dataN = reg.caps.filter((c) => R.DATA.includes(c.kind) && c.needs && (c.needs.data || c.needs.any)).reduce((n, c) => n + (c.needs.any ? c.needs.any.length : 1), 0);
check(count.data === dataN && count.motion + count.recipe === brute.length, "and every block with each set of data it may need (" + count.data + "); today " + J(count), J(count));
const nar = lib.filter((e) => e.id === "controller:slider+follower:count" || e.id === "when:click+then:colour");
check(J(nar.map((e) => e.on)) === J([["block:text"], ["block:shape", "block:text", "block:icon"]]), "each combination says the blocks it stands on (a count on text alone; a change of colour on a shape, text or an icon)", J(nar.map((e) => e.on)));
check(RC.PRESETS.every((p) => lib.some((e) => e.id === "when:" + p[0] + "+then:" + p[1] && e.preset)) && lib.filter((e) => e.preset).length === RC.PRESETS.length, "L2's presets are marked in the library");
const noTime = R.cleanAll(Object.assign({}, RAW, { caps: RAW.caps.map((c) => (c.id === "driver:time-in" ? Object.assign({}, c, { acts: [] }) : c)).concat([Object.assign({}, RAW.caps.find((c) => c.id === "follower:size"), { id: "follower:zoom" })]) }));
const lib2 = R.library(noTime);
check(!lib2.some((e) => e.id.indexOf("driver:time-in+") === 0) && !lib2.some((e) => /follower:zoom/.test(e.id)) && lib2.length === lib.length - M.PROPS.length, "an invalid pair is never listed: a driver that says it drives nothing, a follower the engine does not know", lib2.length);
const e0 = lib.find((e) => e.id === "controller:play+follower:month"), d0 = lib.find((e) => e.id === "form:map+measure+countries"), r0 = lib.find((e) => e.id === "when:over+then:grow");
check(e0 && J(e0.name) === J({ en: "Shows the month when the play bar moves", fr: "Montre le mois quand la barre de lecture bouge", es: "Muestra el mes cuando la barra de reproducción se mueve" }) && J(e0.on) === J(["block:chart"]) &&
  e0.words.fr.indexOf("Barre de lecture") >= 0 && e0.preview.beats.length === 4 && e0.preview.beats[3].a === "set", "a combination has its name in three languages, its words (both capabilities' names and synonyms) and its preview (one's beats, then the other's)", J(e0 && e0.name));
check(r0 && r0.name.en === "When the pointer is over it: grows" && d0 && d0.name.en === "Map, with a measure and countries" && d0.name.es === "Mapa, con una medida y países", "a recipe's and a block's names", J([r0 && r0.name, d0 && d0.name]));
const shuffled = R.cleanAll(JSON.parse(J(RAW), (k, v) => (v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).reverse()) : v)));
check(J(R.library(reg)) === J(lib) && J(R.library(shuffled)) === J(lib), "the same register always gives the same library (also with its fields written in another order)");

// ---- the sentence, both ways
const objs = [{ k: "ctl", id: "o0000002", ck: "slider", nm: "Month" }, { k: "ctl", id: "o0000004", ck: "play" }];
const q = { k: "text", id: "o0000009", paras: [{ t: "120 clients" }], mo: { by: { d: "ctl", id: "o0000002" }, f: [{ p: "count", a: 0, b: 120 }] }, rc: [{ id: "r1", w: "over", t: "grow", v: 120 }] };
const s = { en: R.sentence(q, { lang: "en", objs }), fr: R.sentence(q, { lang: "fr", objs }), es: R.sentence(q, { lang: "es", objs }) };
check(s.en.text === "This text counts softly when the slider “Month” moves. When the pointer is over it, this text grows." &&
  s.fr.text === "Ce texte compte en douceur quand le curseur « Month » bouge. Quand le pointeur est dessus, ce texte grandit." &&
  s.es.text === "Este texto cuenta con suavidad cuando el deslizador «Month» se mueve. Cuando el puntero está encima, este texto crece.", "one thing in one sentence per motion and recipe, in English, French and Spanish", s.en.text + " | " + s.fr.text);
const parts = s.en.lines.flat().filter((x) => x.part);
check(J(parts.map((x) => x.part + "=" + x.id)) === J(["thing=block:text", "f:0=follower:count", "ease=ease:soft", "by=controller:slider", "when:r1=when:over", "thing=block:text", "then:r1=then:grow"]) && parts.every((x) => R.words(x.id, "en")), "each word of the sentence is a capability of the register");
const ch = R.choices(q, "by", { objs }), cf = R.choices(q, "f:0", { objs }), ct = R.choices(q, "then:r1", { objs }), cw = R.choices(q, "when:r1", { objs });
check(ch.length === 11 && ch[1].id === "controller:play" && ch[1].ref === "o0000004" && cf.length === 8 && !cf.some((c) => /month|member/.test(c.id)) && ct.length === 10 && cw.length === 6 && R.choices(q, "then:r1", { objs, things: ["o0000005"] }).length === 11 && R.choices(q, "when:r1", { objs, of: "o0000005", after: "r1" }).length === 7, "each word offers its short list (the clock's three drivers among them since plan row AL8, the scroll since ST6), only what the engines accept for that thing (a text: no chart's month; shows another thing once there is one, after another recipe once there is one)", J([ch.length, cf.length, ct.length, cw.length]));
const q2 = R.choose(q, "by", { id: "controller:play", ref: "o0000004" }, { objs }), q3 = R.choose(q2, "f:0", "follower:fade", { objs }), q4 = R.choose(q3, "then:r1", "then:shake", { objs }), q5 = R.choose(q4, "ease", "ease:spring", { objs });
check(J(q5.mo) === J({ by: { d: "ctl", id: "o0000004" }, ease: "spring", f: [{ p: "fade", a: 30, b: 100 }] }) && J(q5.rc) === J([{ id: "r1", w: "over", t: "shake", v: 4 }]) &&
  R.sentence(q5, { objs }).text === "This text fades with a spring when the play bar moves. When the pointer is over it, this text shakes.", "a chosen word changes the thing's values, and the sentence says it", R.sentence(q5, { objs }).text);
check(R.choose(q, "f:0", "follower:month", { objs }) === null && R.choose(q, "by", "controller:dial", { objs }) === null && R.choose(q, "then:r1", "when:over", { objs }) === null && R.choose(q, "then:r9", "then:grow", { objs }) === null, "a word the thing cannot take changes nothing (null)");
check(R.sentence({ k: "shape", id: "o0000005" }, { objs }).text === "" && R.sentence(null).text === "", "a thing that does nothing says nothing");

// ---- the suggestions
const rl = R.rules(reg), top = (sh) => R.suggest(sh).slice(0, 3).map((x) => x.id);
check(rl.length === reg.caps.filter((c) => R.DATA.includes(c.kind) && c.needs && (c.needs.data || c.needs.any)).length && rl.every((r) => r.all.length + r.any.length > 0), "one suggestion rule per controller, form, dashboard capability or living block that needs data, from its needs (" + rl.length + " today)", rl.length);
// living blocks (step L4): the library pairs each with the data it needs, and the suggestions offer it
const ids4 = (sh) => R.suggest(sh).map((x) => x.id), d4 = lib.find((e) => e.id === "living:race+measure+grouping+month"), s4 = R.suggest({ measures: 1, months: 6, grouping: 1 }, { lang: "es" })[0];
check(top({ measures: 1, months: 6, grouping: 1 })[0] === "living:race" && ids4({ measures: 1, countries: 1 }).slice(0, 2).join() === "form:map,living:map" && ids4({ measures: 1, month: 1 }).includes("living:line") && ids4({ measures: 1 }).includes("living:count") && !ids4({ measures: 1 }).includes("living:race") &&
  d4 && d4.name.en === "Racing bars, with a measure, a grouping and months" && d4.name.fr === "Barres en course, avec une mesure, un regroupement et des mois" && s4.why === "Sus datos tienen meses, una agrupación y una medida: Barras en carrera." && lib.filter((e) => /^living:/.test(e.id)).length === 134 &&
  lib.find((e) => e.id === "driver:time-in+follower:play") && J(lib.find((e) => e.id === "controller:slider+follower:play").on) === J(["block:blk"]) && lib.find((e) => e.id === "controller:slider+follower:play").name.en === "Plays when the slider moves",
  "months and a ranking: racing bars; countries: the map, then the map that breathes; each block with the data it needs in the library; a block plays when a controller moves", J([ids4({ measures: 1, months: 6, grouping: 1 }).slice(0, 3), ids4({ measures: 1, countries: 1 }).slice(0, 3), d4 && d4.name]));
// step L5 (more living blocks): the six are described in the same step by the blocks' own names; stages in order offer a funnel, a
// step LO1 (the design options of every living block): each option of the Block card is described in the same step, read from the blocks'
// own list (PORTAL.blocks.OPTIONS); a test copy with one more option finds it without a description
{
  const OP = W.PORTAL.blocks.OPTIONS, GO = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { blocks: Object.assign({}, W.PORTAL.blocks, { OPTIONS: OP.concat(["glow"]) }) }) }));
  check(OP.length === 34 && OP.every((k, i) => reg.caps.some((c) => c.id === "option:" + k && c.kind === "option" && c.step === (i < 28 ? "LO1" : "LO2") && ["en", "fr", "es"].every((l) => c.words[l].name && c.words[l].say && c.words[l].syn.length >= 2))) && J(GO.none) === J(["option:glow"]) && !GO.stray.length && OP.every((k) => W.PORTAL.blocks.OPT[k]),
    "LO1's options are described, one a row of the Block card's design cards, in three languages with their synonyms; the guard reads the blocks' own list", J([OP.length, GO]));
}
// step LD1 (living blocks on dashboards, a block's speed): the block's place "dashboard" and its speed are described in the same step; a
// test copy without the blocks' rule finds both stray, one whose blocks stand on a slide alone finds the place stray
{
  const LD = ["dash:blocks", "dash:blockspeed"], GS = R.guard(reg, lists({ P: Object.assign({}, W.PORTAL, { blocks: { KINDS: W.PORTAL.blocks.KINDS, PLACES: ["slide"], SPEEDS: W.PORTAL.blocks.SPEEDS, OPTIONS: W.PORTAL.blocks.OPTIONS } }) }));
  check(LD.every((id) => reg.caps.some((c) => c.id === id && c.step === "LD1" && c.preview.on === "dashboard")) && LD.every((id) => GB.stray.includes(id)) && J(GS.stray) === J(["dash:blocks"]) && !GS.none.length && !lib.some((e) => LD.some((id) => e.id.indexOf(id) === 0)) && !R.rules(reg).some((r) => LD.includes(r.id)),
    "LD1's two are described: living blocks on a dashboard (read from the blocks' own places) and a block's speed (read from its presets); neither is a suggestion from data, so no rule and no library line is made of them", J([GB.stray.slice(0, 2), GS]));
}
// hierarchy of groupings a tree, a figure with a target rings or a thermometer
const L5 = ["living:wheel", "living:funnel", "living:tree", "living:icons", "living:rings", "living:thermo"], s5 = R.suggest({ measures: 1, stages: 1 }, { lang: "fr" })[0];
check(L5.every((id) => reg.caps.some((c) => c.id === id && c.step === "L5" && c.words.en.name === W.PORTAL.blocks.NAMES[id.slice(7)])) && J(LIV(GB).slice(6, 12)) === J(L5) &&
  ids4({ measures: 1, stages: 1 })[0] === "living:funnel" && ids4({ measures: 1, stages: 1 })[1] === "living:wheel" && ids4({ measures: 1, levels: 1 })[0] === "living:tree" && ids4({ measures: 1, target: 1 }).slice(0, 4).filter((x) => x === "living:rings" || x === "living:thermo").length === 2 && ids4({ measures: 1, target: 1 }).includes("living:icons") &&
  s5.why === "Vos données ont des étapes dans l’ordre et une mesure : Un entonnoir qui se remplit." && lib.find((e) => e.id === "living:tree+measure+levels").name.en === "A tree that unfolds, with a measure and a hierarchy of groupings",
  "L5's living blocks are described; stages in order: a funnel, then a wheel; a hierarchy of groupings: a tree; a figure with a target: rings and a thermometer (and icons)", J([ids4({ measures: 1, stages: 1 }).slice(0, 3), ids4({ measures: 1, levels: 1 }).slice(0, 2), ids4({ measures: 1, target: 1 }).slice(0, 5), s5.why]));
check(top({ measures: 1, month: 1 })[0] === "controller:play" && top({ measures: 1, countries: 1 })[0] === "form:map" && top({ measures: 1, target: 1 })[0] === "form:gauge",
  "dates: a timeline (the play bar); countries: a map; a target: a gauge", J([top({ measures: 1, month: 1 }), top({ measures: 1, countries: 1 })]));
const sg = R.suggest({ measures: 1, countries: 1 }, { lang: "fr" })[0];
check(sg.why === "Vos données ont des pays et une mesure : Carte." && R.suggest({ measures: 2, months: 3 })[0].why === "Your data has a second measure, months and a measure: Columns and line.", "each idea with its reason, in the user's language", sg.why);
check(R.suggest({}).length === 0 && R.suggest({ measures: 1 }).every((x) => R.words(x.id, "en")), "no data, no idea; every idea a capability of the register");

// ---- the library searched by its words
check(R.find("hover grow", { lib })[0].id === "when:over+then:grow" && R.find("survol grandit", { lang: "fr", lib })[0].id.indexOf("then:grow") > 0 && R.find("map countries", { lib })[0].id === "form:map+measure+countries" && R.find("zz", { lib }).length === 0,
  "the library found by its names and synonyms, in each language");

// ---- the page carries it
check(/<script id="shell-register">\s*\/\*@include register\.js\*\/\s*PORTAL\.register\.take\(\s*\/\*@include register\.json\*\/\s*\);/.test(SHELL) && SHELL.indexOf('id="shell-register"') > SHELL.indexOf('id="shell-fileplay"'), "the page carries the register and its rules (shell-register), after the engines it asks");

// steps L7 and L8 (more living blocks, waves 1 and 2): the sixteen are described in the same step, by the blocks' own names, in three
// languages, each with the data it needs; the guard reads them from the blocks' own list
{
  const W16 = W.PORTAL.blocks.W16, cap = (k) => reg.caps.find((c) => c.id === "living:" + k);
  check(W16.length === 16 && W16.every((k, i) => cap(k) && cap(k).step === (i < 8 ? "L7" : "L8") && cap(k).words.en.name === W.PORTAL.blocks.NAMES[k] && cap(k).words.fr.name && cap(k).words.es.name && cap(k).needs.data.includes("measure")) &&
    lib.filter((e) => /^living:(bridge|ticker)\+/.test(e.id)).length === 2 && R.suggest({ measures: 1, months: 6, grouping: 1 }).some((x) => x.id === "living:bridge"),
    "L7's eight and L8's eight are described (by the blocks' own names, three languages, the data each needs), paired in the library and offered where the data fits");
}
// step L9 (more living blocks, wave 3: parts of a whole): the nine are described in the same step, by the blocks' own names, in three languages
{
  const W9 = W.PORTAL.blocks.W9, cap = (k) => reg.caps.find((c) => c.id === "living:" + k);
  check(W9.length === 9 && W9.every((k) => cap(k) && cap(k).step === "L9" && cap(k).words.en.name === W.PORTAL.blocks.NAMES[k] && cap(k).words.fr.name && cap(k).words.es.name && cap(k).needs.data.includes("measure")) &&
    R.suggest({ measures: 1, grouping: 1 }).some((x) => /^living:(waffle|split|cloud|tiles|burst|coins|seats|stack)$/.test(x.id)) && !reg.caps.some((c) => c.kind === "living" && /treemap|sunburst/i.test(c.words.en.name)),
    "L9's nine are described (by the blocks' own names, three languages, the data each needs) and offered where the data fits; none takes a chart form's word for its name");
}

// the core engine's one table (plan step OL0; the owner's observation 252: "tomorrow, if a new capability is added dynamically, it should be
// available in this Admin Control option, and the switch on/switch off should work"): every description stands in exactly one row of
// `core`, so a step that adds a description has put it in Settings > Admin Control (tools/check-core.mjs checks the table itself)
{
  const CO = W.PORTAL.core, g = CO.guard(R.reg);
  check(CO.rows().length > 0 && !g.none.length && !g.twice.length && !g.stray.length, "every capability described belongs to exactly one row of the core engine's table (`core`), so it stands in Settings > Admin Control", J(g));
}
console.log(bad ? bad + " failed" : "all passed");
