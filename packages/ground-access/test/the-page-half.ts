// The lines of the page that ask who reads (old-studio/templates/shell/shared.js, from "who is reading" to `PORTAL.shell.viewer`), in a box with no page: everything they ask is handed in and written
// down, with the turn at which it was asked. So the lines as they stood before this part was cut out (old/shared-who-reads.js) and as they stand now tell their story letter by letter.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { whoReads } from '../src/index.ts';

const HERE = new URL('../../../', import.meta.url);
export const OLD = fs.readFileSync(new URL('./old/shared-who-reads.js', import.meta.url), 'utf8');
export const NOW = (function () {
  const text = fs.readFileSync(new URL('old-studio/templates/shell/shared.js', HERE), 'utf8'), from = text.indexOf('  // ---- who is reading ('), last = '  PORTAL.shell.viewer = viewer;\n', to = text.indexOf(last);
  if (from < 0 || to < from) throw new Error('the lines that ask who reads are not in shell/shared.js any more');
  return text.slice(from, to + last.length);
})();
export const mark = (address: string): string => createHash('sha256').update(address).digest('hex');

// One story: what the page holds, what each asked one answers, and when
export interface Story {
  block: string | null;                                              // the text of the block ro-data; null: there is no such block
  snap?: boolean; hosted?: boolean; file?: boolean; protocol?: string;
  lacks?: 'fetch' | 'crypto' | 'subtle' | 'TextEncoder' | 'caches';   // what this browser has not
  answer?: { status?: number; body?: string } | 'fault' | 'never';     // what is answered: a text the page reads as JSON
  after?: number;                                                    // ... and after how many thousandths of a second
  digest?: 'fault' | 'never'; digestAfter?: number;
  kept?: string | null; small?: 'no name' | 'no read' | 'full';        // the small store: what stands under portal.signed, and what it refuses
  copies?: string[] | 'fault';                                        // the offline copies on this computer
}
export type Said = { log: string[]; end: string };

export async function tell(text: string, s: Story, rules: unknown = whoReads): Promise<Said> {
  const log: string[] = [], due: { at: number; n: number; go: () => void }[] = []; let turn = 0, clock = 0, n = 0, kept = s.kept === undefined ? null : s.kept, root = false;
  const say = (what: string): void => { log.push(`${clock}.${turn} ${what}`); };
  const later = (ms: number, go: () => void): void => { due.push({ at: clock + ms, n: n++, go }); };
  const answer = (what: string, ms: number, how: unknown, good: () => unknown): Promise<unknown> => new Promise((yes, no) => { if (how !== 'never') later(ms, () => { say(`comes: ${what}`); if (how === 'fault') no(new Error(what)); else yes(good()); }); });
  const fetched = (at: string, how: unknown): Promise<unknown> => {
    say(`fetch ${at} ${JSON.stringify(how)}`); const a = s.answer;
    return answer('answer', s.after === undefined ? 5 : s.after, a, () => { const r = (a || {}) as { status?: number; body?: string }, status = r.status || 200; return { ok: status >= 200 && status < 300, status, json: () => { say('read as JSON'); return new Promise((yes) => yes(JSON.parse(r.body || ''))); } }; });
  };
  const subtle = { digest: (kind: string, bytes: Uint8Array) => { const words = new TextDecoder().decode(bytes); say(`digest ${kind} ${words}`); return answer('digest', s.digestAfter === undefined ? 1 : s.digestAfter, s.digest, () => { const b = createHash('sha256').update(words).digest(); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); }); } };
  const crypto = { get subtle() { say('crypto.subtle'); return s.lacks === 'subtle' ? undefined : subtle; } };
  const caches = { keys: () => { say('copies: names'); return answer('copies', 1, s.copies === 'fault' ? 'fault' : '', () => (s.copies || []) as string[]); }, delete: (k: string) => { say(`copies: ${k} cleared`); return Promise.resolve(true); } };
  const small = { getItem: (k: string) => { say(`small store: ${k} read`); if (s.small === 'no read') throw new Error('refused'); return kept; }, setItem: (k: string, v: string) => { say(`small store: ${k} = ${v}`); if (s.small === 'full') throw new Error('full'); kept = v; } };
  const has = (what: string, v: unknown): unknown => { say(`window.${what}`); return s.lacks === what ? undefined : v; };
  const window = { get fetch() { return has('fetch', fetched); }, get crypto() { return has('crypto', crypto); }, get TextEncoder() { return has('TextEncoder', TextEncoder); }, get caches() { return has('caches', caches); } };
  const PORTAL = { shell: {} as { who(): unknown; viewer(): boolean }, cutShellKeepingRules: { whoReads: rules } };
  const painted = (what: string) => (): void => { say(`painted: ${what}`); };
  const box = {
    PORTAL, window, crypto, caches, TextEncoder, fetch: fetched, location: { get protocol() { say('location.protocol'); return s.protocol || 'https:'; } },
    get localStorage() { say('small store'); if (s.small === 'no name') throw new Error('refused'); return small; },
    get SNAP() { say('SNAP'); return s.snap ? '1' : ''; }, get HOSTED() { say('HOSTED'); return !!s.hosted; }, get FILE() { say('FILE'); return !!s.file; },
    setTimeout: (go: () => void, ms: number) => { say(`wait ${ms}`); later(ms, () => { say('waited'); go(); }); return 1; },
    document: { getElementById: (id: string) => { say(`block ${id}`); return s.block === null ? null : { textContent: s.block }; }, documentElement: { toggleAttribute: (name: string, on: boolean) => { say(`attribute ${name} ${on}`); root = on; } } },
    paintSec: painted('sections'), paintEdit: painted('edit'), paintUp: painted('upload'),
  };
  // every turn of a chain is counted: what is asked one turn later is another story
  const turns = async (): Promise<void> => { for (turn = 1; turn < 40; turn++) await null; turn = 0; };
  const stands = (): void => { say(`stands: ${JSON.stringify(PORTAL.shell.who())} viewer ${PORTAL.shell.viewer()} attribute ${root}`); };
  // the function that is asked before its own lines have run answers then too: `viewer` is declared, never set
  const run = new Function('box', 'early', `with (box) { return (function () { early(viewer());\n${text}\nreturn whoIn; })(); }`) as (b: unknown, early: (v: boolean) => void) => Promise<unknown>;
  const whoIn = run(box, (v) => say(`viewer before its lines: ${v}`)); stands();
  whoIn.then(() => say('the app may begin'), () => say('the app may begin, after a fault'));
  await turns(); stands();
  while (due.length) { due.sort((a, b) => a.at - b.at || a.n - b.n); const d = due.shift()!; clock = d.at; d.go(); await turns(); stands(); }
  return { log, end: log[log.length - 1]!.replace(/^\S+ /, '') };
}
