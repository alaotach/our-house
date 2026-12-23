import test from 'node:test';
import assert from 'node:assert/strict';
import { duration, lane, lift, racer, tickRace, bridges, bend } from '../src/js/downs.js';
import { clearTrail } from '../src/js/riding.js';
import { elevation } from '../src/js/valley.js';

test('river and both lake beds block travel except at the three bridges', () => {
  for (const z of [-72, -30, 21, 72]) assert.equal(clearTrail(bend(z), z), false);
  for (const b of bridges) assert.equal(elevation(32, b), 1.04);
  for (const b of bridges) for (let x = 23; x < 41; x += 0.2) assert.ok(clearTrail(x, b));
});
test('both lanes stay clear and level, including the finish', () => {
  for (let j = 0; j <= 500; j++)
    for (const side of [0, 1]) {
      const { x, z } = lane(j / 500, side);
      assert.ok(clearTrail(x, z));
      assert.ok(Math.abs(elevation(x, z) - 2) < 0.01);
    }
});
test('a jump peaks midway and returns to the ground', () => {
  for (const t of [0.66, duration]) assert.deepEqual([lift(t, t), lift(t / 2, t), lift(0, t)], [0, 1, 0]);
});
test('timing jumps beats the rival and missing the rails costs time', () => {
  const run = (bot, jump) => {
    const p = racer();
    for (let frame = 1; frame < 2100 && !p.finish; frame++) {
      if (jump && !p.air && (0.125 + p.gate * 0.25 - p.progress) * 12 < 0.44) p.air = duration;
      tickRace(p, 0.02, frame * 0.02, bot);
    }
    assert.equal(p.progress, 2);
    assert.equal(p.gate, 8);
    return p;
  };
  const clean = run(false, true),
    miss = run(false, false),
    rival = run(true, false);
  assert.equal(clean.cleared, 8);
  assert.equal(miss.cleared, 0);
  assert.ok(clean.finish < rival.finish && rival.finish < miss.finish);
});
