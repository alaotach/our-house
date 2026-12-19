import test from 'node:test';
import assert from 'node:assert/strict';
import { createBirthdayController, chapters } from '../src/js/birthday.js';
import { scoreBeat, COUNT } from '../src/js/duet.js';
import { legAngles } from '../src/js/motion.js';

function tick(controller, duration, state = {}) {
  for (let t = 0; t < duration; t += 0.035) controller.step(0.035, state);
}

test('all ten chapters play in order without relighting during the ending', () => {
  const c = createBirthdayController();
  const events = [];
  c.onSoundEvent = (event) => events.push(event);
  const state = {};
  for (const [id, , duration] of chapters.slice(0, -1)) {
    c.setAction(id, state);
    tick(c, duration, state);
  }
  assert.equal(c.activeAction, 'hugkiss');
  assert.equal(c.crownOn, true);
  assert.equal(state.cakeCut, true);
  assert.equal(state.lit, false);
  assert.equal(c.wishesMade, 1);
  assert.equal(c.totalBitesEaten, 4);
  for (const cue of ['cut', 'blow', 'applause', 'kiss', 'twirl', 'song']) {
    assert.equal(events.filter((e) => e === cue).length, 1, cue);
  }
});

test('candles dim in order, reset on interruption and can be relit', () => {
  const c = createBirthdayController();
  c.setAction('blow');
  tick(c, 1.52);
  assert.ok(c.candleGlows[0] < c.candleGlows[1]);
  c.setAction('wish');
  assert.deepEqual(c.candleGlows, [1, 1]);
  c.setAction('blow');
  tick(c, 2.6);
  assert.equal(c.candlesLit, false);
  c.setAction('relight');
  assert.deepEqual(c.candleGlows, [1, 1]);
  assert.equal(c.candlesLit, true);
});

test('no phantom bites after the last serving', () => {
  for (const action of ['eat', 'feed']) {
    const c = createBirthdayController();
    c.setAction(action);
    tick(c, 30);
    assert.equal(c.sliceBitesLeft, 0);
    assert.equal(c.totalBitesEaten, 4);
    c.setAction(action);
    assert.equal(c.sliceBitesLeft, 4);
  }
});

test('the rhythm game scores each beat once and rejects out-of-window taps', () => {
  for (let i = 1; i <= COUNT; i++) {
    assert.deepEqual(scoreBeat(i, i - 1), { index: i, perfect: true });
    assert.equal(scoreBeat(i + 0.01, i), null);
    assert.equal(scoreBeat(i + 0.42, i), null);
  }
  assert.equal(scoreBeat(20, 19), null);
  assert.equal(scoreBeat(0, 0), null);
});

test('a planted foot stays level and lands at its target on a stair', () => {
  for (const dx of [-0.15, 0, 0.15]) {
    const up = 0.13 + dx * 0.6;
    const { hip, knee, ankle } = legAngles(dx, up, 0.421, 0.402);
    assert.ok(Math.abs(hip + knee + ankle) < 1e-6);
    assert.ok(Math.abs(-0.421 * Math.sin(hip) - 0.402 * Math.sin(hip + knee) - dx) < 1e-6);
    assert.ok(Math.abs(0.421 * Math.cos(hip) + 0.402 * Math.cos(hip + knee) - (0.823 - up)) < 1e-6);
  }
});
