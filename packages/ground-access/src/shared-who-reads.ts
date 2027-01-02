// Who reads, as the page works it out: an editor has every tool; a viewer reads, filters, searches and downloads. This is the page's half, and a convenience: it says which tools are shown. The lock is the
// store's half (functions/api/store.js, `roleOf`), which holds every save to its own rule. Values in, values out: who is asked, when, how long is waited and what is painted stay with the page (shell/shared.js).
type Loose = any;
export type Role = "editor" | "viewer";
// The page's block `ro-data`, as the build wrote it: whether roles are on, and either `by: "groups"` (no list: the store is asked) or the two lists, each the marks (SHA-256) of addresses, with what
// everybody on neither list is
export interface RolesBlock { on?: unknown; by?: unknown; others?: unknown; editors?: Loose; viewers?: Loose }
export interface StoreSaid { you: string; role: "" | Role }                            // `role`: "" where the store named none of the two
export interface Reader { role: string; name: string; known: boolean }

// By the company's directory groups: the page holds no list and asks the store
function byGroups(ro: RolesBlock): boolean { return ro.by === "groups"; }
// The role until the sign-in is known, and when it cannot be read: by groups a viewer; by the lists what everybody else is, an editor unless the block says viewer
function until(ro: RolesBlock): Role { return byGroups(ro) || ro.others === "viewer" ? "viewer" : "editor"; }
// What the store answered: the address, and the role it gives, taken only where it is one of the two. An answer that is not `ok` says neither
function storeSaid(j: Loose): StoreSaid {
  var e = j && j.ok && typeof j.you === "string" ? j.you.trim().toLowerCase() : "";
  return { you: e, role: j && j.ok && (j.role === "editor" || j.role === "viewer") ? j.role : "" };
}
// What the sign-in itself answered: the address, or "" where it named none
function signInSaid(j: Loose): string { return j && typeof j.email === "string" ? j.email.trim().toLowerCase() : ""; }
// A mark written in letters: two a byte
function letters(buf: ArrayBuffer): string { return Array.prototype.map.call(new Uint8Array(buf), function (b: number) { return (b < 16 ? "0" : "") + b.toString(16); }).join(""); }
// The role by the two lists: an editor's mark first, then a viewer's; on neither, the role stays what it was
function byLists(ro: RolesBlock, mark: string, was: string): string { return (ro.editors || []).indexOf(mark) >= 0 ? "editor" : (ro.viewers || []).indexOf(mark) >= 0 ? "viewer" : was; }
// The offline copies on this computer belong to who signed in here last (`was`, a mark): another person's are cleared, and of all that is kept only the app's own
function another(was: string, mark: string): boolean { return !!was && was !== mark; }
function offline(name: string): boolean { return name.indexOf("portal-") === 0; }
// What the page tells whoever asks who reads
function told(who: Reader, ro: RolesBlock): Reader & { on: boolean } { return { role: who.role, name: who.name, known: who.known, on: !!ro.on }; }

export const whoReads = Object.freeze({ byGroups: byGroups, until: until, storeSaid: storeSaid, signInSaid: signInSaid, letters: letters, byLists: byLists, another: another, offline: offline, told: told });
