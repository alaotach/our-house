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
    [11, 0],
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
