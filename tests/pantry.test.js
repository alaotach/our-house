import test from 'node:test';
import assert from 'node:assert/strict';
import { createPantry } from '../src/js/pantry.js';

test('taking, swapping and returning treats preserves physical shelf inventory', t => {
  const element = () => ({
    children: [],
    append(child) { this.children.push(child); },
    appendChild(child) { this.append(child); },
    replaceChildren() { this.children = []; },
  });
  globalThis.document = { body: element(), createElement: element };
  t.after(() => delete globalThis.document);
  const noop = () => {};
  const hero = { rig: { limbs: [{ s: -1, elbow: { add: noop } }] } };
  const group = () => ({
    visible: true, userData: {}, add: noop,
    clone: () => ({ scale: { setScalar: noop }, position: { set: noop }, removeFromParent: noop }),
  });
  const root = { children: [{ position: { sub: noop } }] };
  const slots = [];
  const kitchen = createPantry({
    hero, group: () => { const shelf = group(); slots.push(shelf); return shelf; },
    notify: noop, chime: noop, close: noop, exit: noop, load: () => [],
  });
  kitchen.shelf(root, 0, 0, 0);
  kitchen.shelf(root, 0, 1, 0);
  const tray = document.body.children.at(-1);
  slots[0].userData.pick();
  assert.equal(tray.children[1].textContent, 'Eat');
  assert.equal(slots[0].visible, false);
  slots[1].userData.pick();
  assert.equal(tray.children[1].textContent, 'Drink');
  assert.deepEqual(slots.map(s => s.visible), [true, false]);
  tray.children.at(-1).onclick();
  assert.deepEqual(slots.map(s => s.visible), [true, true]);
  assert.equal(tray.hidden, true);
});
