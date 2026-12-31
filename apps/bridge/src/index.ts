// The bridge to the old shared name. In the old Studio every script hangs its functions on one object of the page and asks the
// others through it. A part that has moved offers its functions through its front door; this hangs them on that object, under the
// names they had, so a script that has not moved finds them as before. Nothing else in the new structure reads or writes that object.
// It holds no function of the Studio: only the carrying. It is taken away when the last part has moved.

// What may be hung by one carried file, as tools/bridge.mjs worked it out from the list of what existed (src/names.json).
export interface Carrying {
  readonly from: string;                  // the carried file, for the sentences below
  readonly carried: readonly string[];    // the names an old script still asks for: each one is hung
  readonly dropped: readonly string[];    // the names no old script asks for any more: on the list, and no longer hung
  readonly where: readonly string[];      // the names the old script hung only where their home stood: hung the same way, absent where it is absent
}

const isHolder = (x: unknown): x is Record<string, unknown> => (typeof x === 'object' || typeof x === 'function') && x !== null;

// Hangs what a moved part offers on the old shared name. A name is a path under it, its steps joined by a dot: "exact", "shell.lang".
// Every made script has this in it, so it is written plainly (a counted loop, no list spread out): a word the old page builder cannot read would leave them all long.
export function carry(shared: unknown, offered: Readonly<Record<string, unknown>>, list: Carrying): void {
  if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
  const offers = Object.keys(offered);
  for (let i = 0; i < offers.length; i += 1) {
    const name = offers[i] as string;
    if (!list.carried.includes(name) && !list.dropped.includes(name)) {
      throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
    }
  }
  // A name before what hangs under it.
  const order = list.carried.slice().sort((a, b) => a.split('.').length - b.split('.').length || (a < b ? -1 : a > b ? 1 : 0));
  for (let i = 0; i < order.length; i += 1) hang(shared, offered, list, order[i] as string);
}

function hang(shared: Record<string, unknown>, offered: Readonly<Record<string, unknown>>, list: Carrying, name: string): void {
  if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === undefined) {      // not Object.hasOwn: the old page runs in browsers that have none
    throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
  }
  const steps = name.split('.');
  const last = steps.pop() as string;
  let holder = shared;
  for (let i = 0; i < steps.length; i += 1) {
    const next = holder[steps[i] as string];
    if (!isHolder(next) && list.where.includes(name)) return;
    if (!isHolder(next)) {
      throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join('.')}" is not there yet. What offers it must stand earlier in the page.`);
    }
    holder = next;
  }
  // What the home already holds under that name is written over, as the old script did: a home often keeps the place (`moved: null`)
  // or a default until the other script comes. That no old script still offers the name is held by the build, from the list.
  holder[last] = offered[name];
}
