// The reader of a presentation slide and the reading of a whole presentation answer what the old Studio's own lines answered (`old/slides*.json`), value by value. Each kept question was
// chosen because one place of the readers, broken by itself, changes its answer: also every function of theirs, emptied. Every question is asked twice: a reading leaves nothing behind.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { damagedPart } from '../src/deckread-damaged-part.ts';
import * as part from '../src/index.ts';
import { questions } from './handed-slides.ts';
import { asBefore } from './old-answers.ts';

const ask = questions({ ...part, damagedPart }), some = (...names: string[]) => Object.fromEntries(names.map((n) => [n, async (...given: never[]) => { const one = await ask[n]!(...given); assert.deepStrictEqual(await ask[n]!(...given), one, `${n}: asked again, the same answer`); return one; }]));
test('a cover and a closing slide, and a slide as a drawing and as values, are read the same', async () => { assert.ok(await asBefore('slides-cover', some('one', 'special')) > 160); });
test('a whole presentation is read the same, with what cannot come along, and its slides as titles and blocks', async () => { assert.ok(await asBefore('slides-whole', some('read', 'rest1', 'pictures')) > 350); });
test('a file is opened the same, whole or damaged, and its marks are read the same, passed over or mended', async () => { assert.ok(await asBefore('slides-opened', some('opened', 'marks', 'found', 'small', 'rest', 'doors')) > 40); });
test('the movements of a slide, how it comes in and the forms drawn by their points are the same', async () => { assert.ok(await asBefore('slides-moves', some('moves', 'comes', 'form')) > 40); });
