// What the old Studio answered of a person's whole work, and what the part answers: everything kept as one document, documents put away, earlier versions with their saves, and their own work carried.
// Each question is there because one place of the rules broken is seen by it. The old lines wrote the answers (step 53); none changes without the owner.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { asked, type Question } from './handed-document.ts';

const KEPT = JSON.parse(fs.readFileSync(new URL('./old/whole-work.json', import.meta.url), 'utf8')) as [Question, string][];

for (const [what, name] of [['document', 'the whole document, its way back, its pieces and what is laid beside'], ['shelf', 'documents put away'], ['versions', 'the rules of earlier versions'], ['saves', 'saves and the versions they leave, in the store’s own act'], ['own', 'a person’s own work carried']]) {
  test(`${name}: as the old lines answered`, async () => {
    const mine = KEPT.filter(([q]) => q[0] === what); assert.ok(mine.length > 5, `${what}: ${mine.length} questions`);
    for (const [q, said] of mine) assert.equal(await asked(structuredClone(q)), said, JSON.stringify(q).slice(0, 300));
  });
}
