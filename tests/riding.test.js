import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, clearTrail, decodeRide } from '../src/js/riding.js';

const start = () => ({ x: 0, z: 6, yaw: Math.PI, v: 0 });
test('accelerate, steer, brake, then reverse', () => {
  const p = start();
  for (let n = 0; n < 30; n++) advance(p, 1, 0, 4.65, 0.02);
  assert.ok(p.z < 6 && p.v > 2.8);
  for (let n = 0; n < 20; n++) advance(p, 1, 1, 4.65, 0.02);
  assert.ok(p.x > 0);
  for (let n = 0; n < 30; n++) advance(p, 0, 0, 4.65, 0.02);
  assert.equal(p.v, 0);
  const z = p.z;
  advance(p, -1, 0, 4.65, 0.02);
  assert.ok(p.z > z);
});
test('paths never cross the house, trees, pergola or companion', () => {
  const p = start(),
    other = { x: 0, z: 3 };
  for (let i = 0; i < 240; i++) advance(p, 1, 0, 4.65, 0.02, other);
  assert.ok(p.z >= 4.13);
  for (const [x, z] of [
    [5, 11],
    [-3, -1.8],
    [7, 3],
    [-9, 9],
    [113, 0],
  ])
    assert.equal(clearTrail(x, z), false);
  for (let i = 0; i < 4500; i++) {
    advance(p, 1, Math.sin(i * 0.041), 4.65, 0.02, other);
    assert.ok(clearTrail(p.x, p.z));
  }
});
test('network riding frames reject impossible or invalid coordinates', () => {
  assert.deepEqual(decodeRide('r:-2,5,1,3'), { x: -2, z: 5, yaw: 1, v: 3 });
  for (const id of ['r:0,0,0,99', 'r:NaN,2,1,0', 'r:7,3,2,0', 'r:0,0,0', 'r:0,0,7,1', 'wish', null])
    assert.equal(decodeRide(id), undefined);
});

import { places, circuit, routeTo, terrain, area, radius } from '../src/js/land.js';

test('free riding extends beyond the old meadow but stops at water and the outer ridge', () => {
  const p = { x: 0, z: -10, yaw: Math.PI, v: 0 };
  for (let i = 0; i < 500; i++) advance(p, 1, 0, 8, 0.02);
  assert.ok(p.z < -64 && p.z > -66);
  assert.equal(area(p.x, p.z), 'Mirror Lake');
  assert.ok(decodeRide('r:80,5,0,8'));
  assert.equal(decodeRide('r:0,-81,0,1'), undefined);
  assert.equal(clearTrail(radius + 0.01, 0), false);
  assert.equal(terrain(0, 4, 0.32), 0.32);
  assert.ok(terrain(-70, 0, 0) > 10);
});

test('every destination connects to every other destination and the full circuit is open', () => {
  function checkSegment([x, z], [u, v]) {
    const steps = Math.ceil(Math.hypot(x - u, z - v) / 0.2) || 1;
    for (let j = 0; j <= steps; j++)
      assert.ok(clearTrail(x + ((u - x) * j) / steps, z + ((v - z) * j) / steps));
  }
  circuit.forEach((p, i) => checkSegment(p, circuit[(i + 1) % circuit.length]));
  for (const [, x, z] of places)
    for (const [, u, v] of places) {
      const route = routeTo({ x, z }, [u, v], clearTrail);
      assert.deepEqual(route.at(-1), [u, v]);
      let last = [x, z];
      for (const p of route) {
        checkSegment(last, p);
        last = p;
      }
    }
});
