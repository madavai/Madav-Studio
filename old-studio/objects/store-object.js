// The Worker of the shared store's objects (step SC-store with DM1): the host's strongly consistent per-object store.
// Deployed once as its own Worker (objects/wrangler.toml); the Pages project binds its class StoreObject as STORE_OBJECTS
// (docs/access.md, "The store's objects"). The rules are objects/rules.js, run by the same text in tools/check-store.mjs.
import { run } from "./rules.js";
export class StoreObject {
  constructor(state) { this.state = state; }
  async fetch(request) {
    let body = null; try { body = await request.json(); } catch (e) {}
    const out = await run(this.state.storage, new URL(request.url).pathname.slice(1), body);
    return new Response(JSON.stringify(out), { headers: { "content-type": "application/json" } });
  }
}
export default { fetch() { return new Response("This Worker only holds the store's objects.", { status: 404 }); } };
