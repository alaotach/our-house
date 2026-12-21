import test from 'node:test';
import assert from 'node:assert/strict';
import { bedtime } from '../src/js/evening.js';

test('bed controls switch modes, pause playback and reset on exit', (t) => {
  const exit = { textContent: 'Back' };
  const video = {
    pause() {
      this.paused = true;
    },
    play() {
      this.paused = false;
      return Promise.resolve();
    },
    load() {},
    removeAttribute() {},
  };
  globalThis.document = {
    createElement: (k) => (k === 'video' ? video : {}),
    getElementById: () => exit,
    body: { classList: { toggle() {} } },
  };
  t.after(() => delete globalThis.document);
  const actions = new Map();
  const bar = {
    replaceChildren() {
      actions.clear();
    },
    lastChild: { setAttribute() {} },
  };
  const room = { tv: { frame: { visible: false } } };
  const session = bedtime({
    actors: [],
    room,
    pics: [],
    film: 'movie.mp4',
    button: (name, fn) => actions.set(name, fn),
    bar,
  });
  assert.equal(room.sleep, true);
  actions.get('Watch TV')();
  actions.get('Our film')();
  assert.equal(video.paused, false);
  actions.get('Pause')();
  assert.equal(video.paused, true);
  actions.get('Resume')();
  actions.get('Cuddle')();
  assert.equal(video.paused, true);
  actions.get('Sleep')();
  session.stop();
  assert.equal(room.sleep, false);
  assert.equal(exit.textContent, 'Back');
});
