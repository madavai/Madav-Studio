// madav-connector.js - speaks with Madav from a product's page. Made by Madav; copy it as it is, never change it.
// It sets window.madav: hello(), model.ask(prompt, { schema }), request(type, fields), follow(id, fn), on(what, fn).
(function() {
	/** The one name on the page's global it stands under. */
	var CONNECTOR_GLOBAL = "madav";
	/** How long `hello` waits. Madav's page answers it at once; no other request has a time, since a model may think long. */
	var HELLO_WAIT_MS = 15e3;
	var NOT_IN_MADAV = "This page is not open in Madav, so there is nobody to ask.";
	var NO_ANSWER = "Madav did not answer. Close the product and open it again.";
	var NOT_POSTED = "This could not be sent to Madav: it holds something a message cannot carry, such as a function.";
	var no = (name, says) => Object.assign(new Error(says), { name });
	var rec = (v) => v !== null && typeof v === "object" && !Array.isArray(v) ? v : null;
	/** The connector of one page. */
	function connector(win) {
		const holder = win.parent === win ? null : win.parent;
		const waiting = /* @__PURE__ */ new Map();
		const news = /* @__PURE__ */ new Map();
		const following = /* @__PURE__ */ new Map();
		const listeners = {
			look: /* @__PURE__ */ new Set(),
			changed: /* @__PURE__ */ new Set()
		};
		const mark = [...win.crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(3))].map((n) => n.toString(36)).join("");
		let count = 0;
		/** One listener's fault is its own: it reaches the page as any error does, and the next one is still told. */
		const tell = (fns, v) => {
			for (const f of [...fns]) try {
				f(v);
			} catch (e) {
				win.setTimeout(() => {
					throw e;
				});
			}
		};
		const mine = (id) => id.startsWith(`${mark}-`);
		win.addEventListener("message", (e) => {
			if (e.isTrusted !== true || holder === null || e.source !== holder) return;
			const m = rec(e.data), id = m?.id, type = m?.type;
			if (!m || typeof id !== "string" || typeof type !== "string") return;
			if (type === "look" && id === "look") {
				tell(listeners.look, m.look);
				return;
			}
			if (type === "changed" && id === "changed") {
				tell(listeners.changed, m.key);
				return;
			}
			if (type === "reply" || type === "refused") {
				const w = waiting.get(id);
				if (!w) return;
				waiting.delete(id);
				if (type === "reply") w.yes(m.result);
				else w.no(no("MadavRefused", typeof m.refusal === "string" ? m.refusal : NO_ANSWER));
				return;
			}
			if (!mine(id)) return;
			const said = m, now = following.get(id);
			if (now) {
				if (type === "run.done") following.delete(id);
				tell(now, said);
				return;
			}
			const kept = news.get(id) ?? [];
			kept.push(said);
			if (kept.length > 500) kept.shift();
			news.set(id, kept);
			for (const old of news.keys()) {
				if (news.size <= 20) break;
				news.delete(old);
			}
		});
		const request = (type, fields = {}, sent) => new Promise((yes, not) => {
			if (holder === null) {
				not(no("MadavConnector", NOT_IN_MADAV));
				return;
			}
			const id = `${mark}-${++count}`, given = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== void 0));
			waiting.set(id, {
				yes,
				no: not
			});
			try {
				holder.postMessage({
					...given,
					door: 1,
					id,
					type
				}, "*");
			} catch {
				waiting.delete(id);
				not(no("MadavConnector", NOT_POSTED));
				return;
			}
			sent?.(id);
		});
		const follow = (id, fn) => {
			const kept = news.get(id) ?? [];
			news.delete(id);
			const fns = following.get(id) ?? /* @__PURE__ */ new Set();
			fns.add(fn);
			if (!kept.some((n) => n.type === "run.done")) following.set(id, fns);
			for (const n of kept) tell([fn], n);
			return () => {
				fns.delete(fn);
			};
		};
		return Object.freeze({
			version: 3,
			door: 1,
			request,
			follow,
			hello: () => new Promise((yes, not) => {
				let mineId = "";
				const late = win.setTimeout(() => {
					waiting.delete(mineId);
					not(no("MadavConnector", NO_ANSWER));
				}, HELLO_WAIT_MS);
				request("hello", {}, (id) => {
					mineId = id;
				}).then((v) => yes(v), not).finally(() => win.clearTimeout(late));
			}),
			on: (what, fn) => {
				const fns = Object.hasOwn(listeners, what) ? listeners[what] : null;
				if (!fns) throw no("MadavConnector", `Madav tells a product of "look" and "changed", not of "${String(what)}".`);
				fns.add(fn);
				return () => {
					fns.delete(fn);
				};
			},
			model: Object.freeze({ ask: (prompt, more) => request("ask", {
				prompt,
				schema: more?.schema
			}) }),
			agents: Object.freeze({
				list: async () => (await request("agents.list")).agents,
				start: async (prompt, more) => {
					const { run } = await request("run.start", {
						prompt,
						budgetUsd: more?.budgetUsd,
						agent: more?.agent,
						title: more?.title
					});
					return Object.freeze({
						run,
						follow: (fn) => follow(run, fn),
						stop: async () => (await request("run.stop", { run })).stopped
					});
				}
			}),
			documents: Object.freeze({
				list: async () => (await request("documents.list")).documents,
				read: async (document) => {
					const { next: first, ...whole } = await request("documents.read", { document });
					for (let from = first; from !== null;) {
						const part = await request("documents.read", {
							document,
							from,
							version: whole.version
						});
						whole.text += part.text;
						from = part.next;
					}
					return whole;
				},
				save: (title, text) => request("documents.save", {
					title,
					text
				}),
				change: (from, text) => request("documents.change", {
					document: from?.document,
					version: from?.version,
					text
				})
			})
		});
	}
	/** Set it on the page, once: a page that takes the file twice keeps the first. (`in` would also find an element whose
	*  id is that name, which a browser puts on the window.) */
	function install(win) {
		if (Object.hasOwn(win, "madav")) return;
		Object.defineProperty(win, CONNECTOR_GLOBAL, {
			value: connector(win),
			enumerable: true,
			writable: false,
			configurable: false
		});
	}
	//#endregion
	//#region \0virtual:madav-connector
	install(window);
	//#endregion
})();
