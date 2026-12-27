// One ear for a browser of a check (step HF1, the fault F323): every error of the page on every page of that browser, a window a page opens
// and a frame too, heard from the browser itself, so a page needs no ear of its own and none is missed for want of one.
//   require("./heard.js").ear(context, list)   -> every error's words are put into `list`
// One thing is not an error of the app and is left out: a seed script of a check's own (an init script, which has no address) that reads
// the browser's storage in the blank document a new page starts with, before any page is there; the browser refuses it there in these
// words. Whatever has an address in its trail, and every other error, is heard.
"use strict";
const REFUSED = /^Failed to read the '(local|session)Storage' property from 'Window': Access is denied for this document\.$/;
exports.own = (e) => { const m = String((e && e.message) || e), trail = String((e && e.stack) || "").split("\n").slice(1).join("\n"); return REFUSED.test(m) && !/\b(https?|file|about|blob|data):/.test(trail); };
exports.ear = (cx, list) => { cx.on("weberror", (w) => { const e = w.error(); if (!exports.own(e)) list.push(String((e && e.message) || e)); }); return cx; };
