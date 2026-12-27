// The keys of the editing screen of a slide, one table (step PC1, point P44; decision 5920). The screen asks it which key was pressed and the Help's page
// "Keyboard shortcuts" shows it, so what is shown is what is there. Pure: a key's values in, a word out; no page, no screen, no store. tools/check-slidekeys.mjs
//
//   LIST          [{ id, key, shift, plain }]: a key once. `plain`: without Ctrl. `own`: it means something to the browser or to a field, so the screen takes it only
//                 where it has something for it to act on (the words, a slide), and on a Mac by its command key alone (its Ctrl and a letter move the caret there)
//   of(e, mac)    the word of the key pressed (with Alt none, but a bracket, which many keyboards write with it), "" for one that is none of these (`e`: { key, code, ctrlKey, metaKey, shiftKey, altKey })
//   SHOWN         what the Help shows: [the keys, what they do, the words of LIST they stand for]
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis; G.PORTAL = G.PORTAL || {};
  var LIST = [
    { id: "cut", key: "x" }, { id: "copy", key: "c" }, { id: "paste", key: "v" }, { id: "bare", key: "v", shift: 1 }, { id: "dup", key: "d" },
    { id: "group", key: "g" }, { id: "ungroup", key: "g", shift: 1 }, { id: "fwd", key: "]" }, { id: "front", key: "]", shift: 1 }, { id: "bwd", key: "[" }, { id: "back", key: "[", shift: 1 },
    { id: "undo", key: "z" }, { id: "redo", key: "y" }, { id: "redo", key: "z", shift: 1 }, { id: "all", key: "a" }, { id: "b", key: "b" }, { id: "i", key: "i" }, { id: "u", key: "u" },
    { id: "left", key: "l", own: 1 }, { id: "center", key: "e", own: 1 }, { id: "right", key: "r", own: 1 }, { id: "larger", key: ".", shift: 1 }, { id: "smaller", key: ",", shift: 1 },
    { id: "link", key: "k", own: 1 }, { id: "slide", key: "m" }, { id: "find", key: "f" }, { id: "replace", key: "h" }, { id: "show", key: "f5", plain: 1 }, { id: "showhere", key: "f5", shift: 1, plain: 1 }];
  var CODE = { BracketRight: "]", BracketLeft: "[", Period: ".", Comma: "," }, SHIFTED = { "}": "]", "{": "[", ">": ".", "<": "," };
  var SHOWN = [["Ctrl + X, C, V", "Cut, copy and paste", ["cut", "copy", "paste"]], ["Ctrl + Shift + V", "Paste the words alone", ["bare"]], ["Ctrl + D", "Make a copy", ["dup"]], ["Ctrl + A", "Everything on the slide", ["all"]],
    ["Ctrl + B, I, U", "Bold, italic, underlined words", ["b", "i", "u"]], ["Ctrl + L, E, R", "With a text chosen: its words at the left, in the middle, at the right", ["left", "center", "right"]], ["Ctrl + Shift + >, <", "With a text chosen: its words larger, smaller", ["larger", "smaller"]], ["Ctrl + K", "With words or a thing chosen: where it leads", ["link"]],
    ["Ctrl + G", "Group; with Shift, take the group apart", ["group", "ungroup"]], ["Ctrl + ], [", "Forward, backward; with Shift, to the front, to the back", ["fwd", "front", "bwd", "back"]],
    ["Arrows", "Move what is chosen; with Alt in small steps, with Shift larger or smaller", []], ["Enter, F2", "Type in what is chosen", []], ["Tab", "A line of a list a level in; with Shift, out", []], ["Ctrl + Z, Ctrl + Y", "Undo, redo", ["undo", "redo"]],
    ["Ctrl + M", "A new slide after this one", ["slide"]], ["Ctrl + F, Ctrl + H", "Find in the presentation, find and replace", ["find", "replace"]], ["F5", "Present from the first slide", ["show"]], ["Shift + F5", "Present from this slide", ["showhere"]]];
  function of(e, mac) {
    if (!e || (e.altKey && !/^[\[\]{}]$/.test(e.key))) return ""; var k = String(e.key || "").toLowerCase(), c = !!(e.ctrlKey || e.metaKey), sh = !!e.shiftKey; k = SHIFTED[k] || (/^[a-z0-9]$|^f\d+$/.test(k) ? k : CODE[e.code] || k);
    for (var i = 0; i < LIST.length; i++) { var r = LIST[i]; if (r.key === k && !!r.shift === sh && !!r.plain === !c && !(r.own && mac && !e.metaKey)) return r.id; }
    return "";
  }
  G.PORTAL.slideKeys = { LIST: LIST, SHOWN: SHOWN, of: of };
})();
