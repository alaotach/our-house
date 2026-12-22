import test from 'node:test';
import assert from 'node:assert/strict';
import { arborSeat, pathX } from '../src/js/wisteria.js';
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

test('the wisteria path and bench stay on a level terrace with clearance for two', () => {
  const [x, z] = arborSeat;
  for (let d = -1.1; d <= 1.1; d += 0.1) {
    assert.ok(Math.abs(elevation(x + d, z) - 0.47) < 1e-6);
    for (let p = -3; p <= 8.95; p += 0.25) {
      const foot = pathX(p) + d;
      assert.ok(Math.abs(foot - x) < 1.8);
      assert.ok(Math.abs(elevation(foot, p) - 0.47) < 1e-6);
    }
  }
});
