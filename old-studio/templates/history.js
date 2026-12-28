// One Undo (PORTAL.history; plan step OL3 of docs/plan-editor.md, section 17; the owner's observations 247, 249 and 253: "one history
// per open document, the same on slides and dashboards: every change of a tile or thing (place, size, look, options, words, Measure/By,
// its own filter) undone by the head's Undo and Ctrl+Z; a reader's page filters and saved views are not edits and stay out"). The rule
// of a line of steps, written once: every open document (a slide, a design theme, a dashboard, a presentation's slides; since step OL-6
// also a page edited in place, the Leadership page, the home's band and its arrangement) has ONE line made
// here, and nobody keeps a stack of its own. A line holds states as its document gives them (values; what a state is, how it is taken
// and how it is put back stays the document's); this rule decides only the order of steps, how many are kept (fifty), which changes are
// one step (a burst: the same key again within 900 ms), and what Redo still has. Pure: values in, values out; no page, no screen, no
// element and no store; the one clock is a burst's, and a caller may hand its own (`o.now`). tools/check-history.mjs checks it.
//
//   make(o)            a line: o { limit: how many steps it keeps (50), change(): told after each change of the line, back(): its document's own Undo }
//   just(now)          the line a step was taken on a moment ago (800 ms) that has a `back` -> { line, back } or null: what is said right
//                      after a change has its Undo beside it (PORTAL.said, step EN9); `moved(line, how)`, set by it, is told when a line moves
//   line.push(s, o)    a step: the state BEFORE a change (or a function that gives it, asked only when a step is taken). o { burst: a key }: a change of the same key within 900 ms of the last one
//                      pushed with it is the same step (nothing is pushed) -> true when a step was taken. Redo is cut.
//   line.undo(now)     the last step taken back -> the state to put back, or null (nothing to take back); `now` the state as it stands
//                      (or a function that gives it, asked only when a step is there), kept for Redo
//   line.redo(now)     the step given again -> the state to put back, or null
//   line.can()         { undo, redo }
//   line.size()        the steps that can be taken back
//   line.top()         the last step's state, or null (nothing is taken)
//   line.next()        the state Redo would give, or null
//   line.mark()        a place in the line: the steps taken until now (it stays right when the oldest step falls out)
//   line.since(mark)   how many steps were taken since that place
//   line.back(mark)    everything since that place given up -> the state that stood there, or null; Redo is cut (words typed into a
//                      new, empty text that goes away as if never made)
//   line.drop()        the last step given up without a Redo -> its state, or null (a colour followed live, cancelled)
//   line.cut()         Redo is cut (a change made elsewhere on the same line)
//   line.calm()        the burst ends: the next change is a step of its own, whatever its key
//   line.clear()       the line is empty
//   line.lay(fn)       every state it holds replaced by fn(state), the line otherwise as it was: another tab's work laid under each step (step HF13)
//   line.some(fn)      whether fn holds of a state a step would give back (step HF13)
//   line.all()         { undos, redos }: the states it holds, as they lie (the last of each is the next one given)
//   line.words(a, b)   a run of small steps put on the line at once: the words typed into a thing, once it is let go (step FX30). `a`: the states
//                      between the step just pushed and now, the oldest first; `b`: what was taken back meanwhile and Redo still has, its next one
//                      last. They come after that step and are part of it for the fifty: a long text typed takes no older step away
//
// A state as a list of changes (plan step OL-2p; the owner's observations 277 and 307: Undo as a list of changes, never whole copies): a
// document may hand its state as a PICTURE, each of its things as its own text under its key and everything else (their order, the
// ground…) as one text. A picture made with the picture before it SHARES the text of every thing that did not change, so a step of a
// line keeps only the things that changed and the order; `changed` says which things differ between two pictures: what to put back, and
// what to draw again.
//   picture(parts, rest, before)   parts { key: text }, rest a text, `before` the picture last made (or none) -> { p: { key: text }, r: text }
//   changed(a, b)                  -> { keys: [the keys whose text differs, or that only one of them has], rest: whether the rest differs }
(function (G) {
  var P = G.PORTAL = G.PORTAL || {}, BURST = 900, LIMIT = 50, SOON = 800, JUST = null;
  function make(o) {
    o = o || {};
    var limit = typeof o.limit === "number" && o.limit >= 1 ? Math.floor(o.limit) : LIMIT, tell = typeof o.change === "function" ? o.change : null;
    var line, back0 = typeof o.back === "function" ? o.back : null;
    var undos = [], redos = [], gone = 0, last = null;                // `gone`: the steps that fell out at the old end, so a mark stays right
    function clock(q) { return q && typeof q.now === "number" ? q.now : Date.now(); }
    function told(how) { if (how !== "push" && JUST && JUST.line === line) JUST = null; if (P.history.moved) P.history.moved(line, how); if (tell) { try { tell(); } catch (e) {} } }
    function took(t) { if (back0) JUST = { line: line, back: back0, t: t }; }
    function state(now) { return typeof now === "function" ? now() : now; }
    function push(s, q) {
      var key = q && q.burst != null && q.burst !== false ? String(q.burst) : "", t = clock(q);
      if (key && last && last.key === key && t - last.t < BURST) { last.t = t; took(t); return false; }
      undos.push({ s: state(s) }); room();
      redos = []; last = key ? { key: key, t: t } : null; took(t); told("push"); return true;
    }
    // a step is { s: its state, w: one of a run of words }: only the others count for the length of the line, and the words that follow the oldest go with it
    function room() {
      var n = undos.filter(function (x) { return !x.w; }).length;
      while (n > limit) { if (!undos.shift().w) n--; gone++; while (undos.length && undos[0].w) { undos.shift(); gone++; } }
    }
    function undo(now) { if (!undos.length) return null; var x = undos.pop(); redos.push({ s: state(now), w: x.w }); last = null; told(); return x.s; }
    function redo(now) { if (!redos.length) return null; var x = redos.pop(); undos.push({ s: state(now), w: x.w }); room(); last = null; told(); return x.s; }
    function words(a, b) {
      if (!a.length && !b.length) return; var run = function (s) { return { s: s, w: true }; };
      undos = undos.concat(a.map(run)); redos = b.map(run); if (!a.length && redos.length) redos[redos.length - 1].w = undefined; room(); last = null; told("push");
    }
    function mark() { return gone + undos.length; }
    function since(m) { return Math.max(0, mark() - (+m || 0)); }
    function back(m) {
      var i = (+m || 0) - gone; if (!(i >= 0) || i >= undos.length) return null;
      var s = undos[i].s; undos.length = i; redos = []; last = null; told(); return s;
    }
    function drop() { if (!undos.length) return null; var s = undos.pop().s; last = null; told(); return s; }
    function states(l) { return l.map(function (x) { return x.s; }); }
    return line = { push: push, undo: undo, redo: redo, can: function () { return { undo: undos.length > 0, redo: redos.length > 0 }; }, size: function () { return undos.length; },
      top: function () { return undos.length ? undos[undos.length - 1].s : null; }, next: function () { return redos.length ? redos[redos.length - 1].s : null; }, all: function () { return { undos: states(undos), redos: states(redos) }; }, lay: function (fn) { undos.concat(redos).forEach(function (x) { x.s = fn(x.s); }); }, some: function (fn) { return undos.some(function (x) { return !!fn(x.s); }); }, words: words, mark: mark, since: since, back: back, drop: drop,
      cut: function () { if (redos.length) { redos = []; told("push"); } }, calm: function () { last = null; },
      clear: function () { undos = []; redos = []; last = null; told(); } };
  }
  function picture(parts, rest, before) {
    var p = {}, was = before && before.p || null, r = String(rest == null ? "" : rest);
    Object.keys(parts || {}).forEach(function (k) { var t = String(parts[k]); p[k] = was && was[k] === t ? was[k] : t; });
    return { p: p, r: before && before.r === r ? before.r : r };
  }
  function changed(a, b) {
    var x = a && a.p || {}, y = b && b.p || {}, keys = [];
    Object.keys(x).forEach(function (k) { if (x[k] !== y[k]) keys.push(k); });
    Object.keys(y).forEach(function (k) { if (!(k in x)) keys.push(k); });
    return { keys: keys, rest: (a ? a.r : "") !== (b ? b.r : "") };
  }
  function just(now) { var t = typeof now === "number" ? now : Date.now(); return JUST && t - JUST.t < SOON && JUST.line.size() ? { line: JUST.line, back: JUST.back } : null; }
  P.history = { make: make, just: just, moved: null, picture: picture, changed: changed, BURST: BURST, LIMIT: LIMIT };
})(typeof window !== "undefined" ? window : globalThis);
