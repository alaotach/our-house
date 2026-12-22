import test from 'node:test';
import assert from 'node:assert/strict';
import { gifts, openedGifts } from '../src/js/christmas.js';

test('nineteen distinct presents have their own dedications', () => {
  assert.equal(gifts.length, 19);
  for (const field of [0, 1]) assert.equal(new Set(gifts.map((row) => row[field])).size, 19);
});
test('opened parcels survive a reload and ignore duplicates or invalid IDs', () => {
  const saved = JSON.stringify(gifts.map((_, index) => index));
  assert.equal(openedGifts(JSON.parse(saved)).size, 19);
  assert.deepEqual([...openedGifts([0, 1, 1, 18, 19, -1, '2', null, 3.5])], [0, 1, 18]);
  assert.equal(openedGifts({}).size, 0);
});
