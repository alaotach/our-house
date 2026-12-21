import test from 'node:test';
import assert from 'node:assert/strict';
import { elevation } from '../src/js/valley.js';

test('the porch doors, couple spawn and garden bench are on level ground', () => {
  for (const x of [1.42, 8.38]) assert.equal(elevation(x, 11.85), 0.47);
  for (const [x, z] of [
    [-0.46, 1.08],
    [-2.986, -1.881],
  ]) {
    assert.ok(Math.abs(elevation(x, z)) < 1e-5);
  }
});
test('the walking surface slopes continuously across the meadow', () => {
  let high = 0;
  for (let x = -11.5; x < 11.5; x += 0.25)
    for (let z = -6; z < 17; z += 0.25) {
      const y = elevation(x, z);
      high = Math.max(high, y);
      assert.ok(Math.abs(y - elevation(x + 0.1, z)) < 0.075);
      assert.ok(Math.abs(y - elevation(x, z + 0.1)) < 0.075);
    }
  assert.ok(high > 0.75);
});
