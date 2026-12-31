// Made by tools/bridge.mjs from apps/bridge/src/carried/deckread-sentences-left-out.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-words/src/deckread-sentences-left-out.ts
  var LEFT_OUT = {
    bad: "A slide that could not be read",
    torn: "A slide whose part of the file is damaged: what could be read of it stands there",
    thing: "A thing of a slide that could not be read",
    tChart: "A chart whose figures are damaged in the file, or missing: it is left out",
    tPic: "A picture that is damaged in the file, or missing",
    tDia: "A diagram whose drawing is damaged in the file: what could be read of it stands there",
    tNotes: "Notes that are damaged in the file: what could be read of them stands there",
    tLay: "A slide whose layout is damaged in the file: its places and its looks may differ",
    tList: "The file\u2019s own list of its slides is damaged: their order and their size may differ",
    film: "A film: its first picture stands in its place",
    sound: "A sound",
    object: "An object of another program: its picture stands in its place",
    gone: "An object of another program",
    diagram: "A diagram: it came in as shapes",
    nodiagram: "A diagram left out: the file holds no drawing of it that can be read",
    equation: "An equation: its picture stands in its place",
    ink: "A drawing by pen: its picture stands in its place",
    chart: "A chart",
    cNone: "A chart whose figures are not in the file",
    cLong: "A chart with a figure of 16 digits or more: it is not drawn",
    cBeside: "Bars side by side: columns side by side stand in their place",
    cAreas: "Areas one behind the other: lines stand in their place",
    cLines: "Lines stacked on each other: areas stand in their place",
    cStock: "A chart of prices without three of them: lines stand in its place",
    cSurface: "A surface: lines stand in its place",
    cRings: "A ring of several rows: its first row is drawn, all of them stand in its figures",
    cPies: "A pie with a second one: its smallest slices stand there",
    cMixed: "Stacked columns beside a line: the columns stand side by side",
    cKinds: "Several kinds in one chart, with more than four rows or figures below zero: all stand as columns",
    cDots: "Points of several rows: all wear one colour",
    cJoined: "Points joined by a line: the points stand alone",
    cPoints: "A chart of more than 300 points: the first 300 are drawn, all stand in its figures",
    cSums: "A waterfall: the app works out its total and stands it at its end",
    cAxis: "An axis title: it is the name of its column in the chart\u2019s figures",
    cFunnel: "A funnel in an order of its own: the largest stands first",
    cLands: "A map with a name the app does not know as a country: it stands in a line under the map",
    cMap: "A map of names the app does not know as countries: bars stand in its place",
    cRadar: "A radar of fewer than three names or more than 25: lines stand in its place",
    cSeries: "A chart of more than 25 rows of figures: the smallest stand together",
    control: "A control",
    picture: "A picture of a kind this browser cannot draw",
    away: "A picture kept on the web, not in the file",
    tint: "A picture\u2019s colour correction",
    form: "A drawing the app has no shape for: a picture stands in its place",
    tiny: "A shape smaller than the app\u2019s smallest: a picture stands in its place",
    table: "A table larger than a slide\u2019s table holds: a picture stands in its place",
    marks: "A list whose marks are pictures: dots stand in their place",
    curve: "Words on a curve the app does not have: they stand straight",
    file: "A link to a file on a computer",
    inside: "A link to another slide inside a text",
    field: "Slide numbers and dates stand as they were written",
    trans: "A way of coming in the app does not have: the nearest one plays",
    moves: "Movements of things on a slide",
    eTurn: "A thing that turns as it comes in: Zoom plays",
    eBounce: "A thing that bounces in: Rise plays",
    eStripes: "A thing that comes in by stripes: Wipe plays",
    eShape: "A thing that opens out of a shape: Zoom plays",
    eRound: "A thing that comes in round, like a clock\u2019s hand: Fade plays",
    eNear: "An entrance the app does not have: the nearest one plays",
    eOut: "A way of going out the app does not have: the nearest one plays",
    eSub: "A line that comes in after the point it stands under: it comes with that point",
    ePts: "A list or a chart that comes in part by part: it comes in whole",
    ePart: "A list of which only some lines come in: it stands whole from the start",
    eLater: "A thing that goes by itself, or at a press of its own: it goes at the next press",
    eCover: "A thing that stands until a later press: it comes a moment after its slide",
    eWays: "A list whose points each come in their own way: all come in as the first one does",
    eLong: "A wait over 10 seconds, or a movement over 5: it is cut to that",
    eAgain: "A thing that comes or goes a second time: only the first time plays",
    eStay: "A list whose points go again: they stay",
    eMany: "Things that come in after a slide\u2019s last step here: they stand from the start",
    emph: "Movements that are no entrance: an emphasis, a path, one a click on a thing starts",
    times: "The slides\u2019 own times",
    comment: "Comments",
    cell: "A link in a table",
    cut: "Words beyond 2,000 letters or 60 lines in one text",
    ground: "Things at the bottom of a very full slide are drawn into its background",
    slides: "Slides beyond what this browser keeps"
  };

  // apps/bridge/src/carried/deckread-sentences-left-out.ts
  var names = { cutDeckreadSentencesLeftOut: { LEFT_OUT: LEFT_OUT } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/deckread-sentences-left-out.ts", "carried": ["cutDeckreadSentencesLeftOut"], "dropped": [], "where": [] });
})();
