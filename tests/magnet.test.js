import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextReady } from '../src/js/magnet.js';
import tracks from '../src/data/bts.json' with { type: 'json' };

test('fridge playlists skip missing tracks and wrap to the first playable record', () => {
  const ready = i => i === 2 || i === 7;
  assert.equal(nextReady(2, ready), 7);
  assert.equal(nextReady(7, ready), 2);
  assert.equal(nextReady(3, () => false), -1);
  assert.equal(nextReady(3, i => i === 3), 3);
});

test('all physical records have titles and unique selection keys', () => {
  assert.ok(tracks.length >= 8);
  assert.equal(new Set(tracks.map(t => t.title)).size, tracks.length);
  for (const track of tracks) {
    assert.ok(track.title && track.album && /^#[0-9a-f]{6}$/i.test(track.color));
    assert.equal(typeof track.src, 'string');
  }
});
