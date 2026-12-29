// Made by tools/bridge.mjs from apps/bridge/src/carried/canvas-model-rounding.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(() => {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
    for (const name of Object.keys(offered)) {
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
      }
    }
    const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
    hang: for (const name of order) {
      if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
        throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
      }
      const steps = name.split(".");
      const last = steps.pop();
      let holder = shared;
      for (const [i, step] of steps.entries()) {
        const next = holder[step];
        if (!isHolder(next) && list.where.includes(name)) continue hang;
        if (!isHolder(next)) {
          throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
        }
        holder = next;
      }
      holder[last] = offered[name];
    }
  }

  // packages/ground-figures/src/model-rounding.ts
  function fixed(x, nd) {
    if (!isFinite(x)) return String(x);
    const neg = x < 0, s = Math.abs(x).toFixed(Math.min(100, nd + 60)), dot = s.indexOf("."), whole = s.slice(0, dot), frac = s.slice(dot + 1);
    const keep = frac.slice(0, nd), rest = frac.slice(nd);
    let up;
    if (rest.charAt(0) > "5") up = true;
    else if (rest.charAt(0) < "5") up = false;
    else if (/[1-9]/.test(rest.slice(1))) up = true;
    else {
      const last = nd ? keep.charAt(nd - 1) : whole.charAt(whole.length - 1);
      up = +last % 2 === 1;
    }
    const digits = (whole + keep).split("").map(Number);
    if (up) {
      let i = digits.length - 1;
      while (i >= 0) {
        if (digits[i] === 9) {
          digits[i] = 0;
          i--;
        } else {
          digits[i]++;
          break;
        }
      }
      if (i < 0) digits.unshift(1);
    }
    const str = digits.join(""), w = str.slice(0, str.length - nd).replace(/^0+(?=\d)/, "") || "0", f = nd ? str.slice(str.length - nd) : "";
    const out = w + (nd ? "." + f : "");
    return neg && /[1-9]/.test(out) ? "-" + out : out;
  }
  function n(v) {
    const s = fixed(v, 3).replace(/0+$/, "").replace(/\.$/, "");
    return s === "" || s === "-0" ? "0" : s;
  }
  function int(v) {
    const k = parseInt(v, 10);
    if (isNaN(k)) throw new Error("not a number: " + v);
    return k;
  }

  // apps/bridge/src/carried/canvas-model-rounding.ts
  var names = { cutCanvasModelRounding: { fixed, int, n } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/canvas-model-rounding.ts", "carried": ["cutCanvasModelRounding"], "dropped": [], "where": [] });
})();
