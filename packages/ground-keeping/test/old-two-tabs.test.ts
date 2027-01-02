// The rule of two tabs answers what the old file answered: questions to one function at a time, and stories of two or three tabs over one store, each asking and each answer, letter by letter.
// `old/join.json` was written by the old file (`old-studio/templates/join.js` before step 53), and its stories are chosen so that each sign of the rule is seen by one: an answer that differs is work lost.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { joinRules } from '../src/index.ts';
import { alone, together } from './two-tabs-stories.ts';

const OLD = JSON.parse(fs.readFileSync(new URL('old/join.json', import.meta.url), 'utf8')) as { alone: Record<string, string>; together: Record<string, string[]> };

test('one question to one function: the old answer, the old error, and nothing else of what it was handed is changed', () => {
  const J = joinRules(), asked = Object.entries(OLD.alone); assert.ok(asked.length > 40); for (const [n, was] of asked) assert.equal(alone(Number(n), J), was, `question ${n}`);
});
test('two and three tabs over one store: every asking, every word between them and what each holds at the end', () => {
  const asked = Object.entries(OLD.together); assert.ok(asked.length > 25); for (const [n, was] of asked) assert.deepEqual(together(Number(n), joinRules()), was, `story ${n}`);
});
