import test from 'node:test';
import assert from 'node:assert/strict';
import { kitchenMeals, recipes } from '../src/js/cooking.js';

test('each recipe can be stirred, served, set down and picked up again', (t) => {
  const shape = () => ({
    children: [],
    add() {},
    position: { set() {} },
    rotation: { set() {} },
    scale: { set() {}, setScalar() {} },
    clone: shape,
  });
  const canvas = {
    getContext: () =>
      new Proxy(
        { createRadialGradient: () => ({ addColorStop() {} }) },
        {
          get: (obj, key) => obj[key] || (() => {}),
        },
      ),
  };
  globalThis.document = { createElement: () => canvas };
  t.after(() => delete globalThis.document);
  let taken;
  let hugging = false;
  const meals = kitchenMeals(shape(), {
    ut: shape,
    Q: shape,
    Qt: shape,
    ne: shape,
    vn: shape,
    Et: shape,
    bn: shape,
    ball: shape,
    action() {},
    focus(key) {
      hugging = key === 'embrace';
      show();
    },
    pantry: {
      take(slot) {
        taken = slot;
        slot.stock.visible = false;
      },
    },
    chime() {},
    notify() {},
  });
  const actions = new Map();
  const show = () =>
    meals.show(
      { replaceChildren: () => actions.clear(), append() {} },
      (label, fn) => actions.set(label, fn),
      hugging,
    );
  for (const name of recipes) {
    show();
    actions.get(name)();
    actions.get('Back hug')();
    assert.ok(hugging);
    for (let i = 0; i < 3; i++) {
      assert.ok(!actions.has('Serve'));
      actions.get('Stir')();
      meals.tick(0.1, i);
      if (i === 0) actions.get('Let go')();
      assert.ok(!hugging);
    }
    actions.get('Serve')();
    assert.equal(taken.name, name);
    const slot = taken;
    slot.stock.visible = true;
    taken = null;
    show();
    actions.get('Pick up ' + name)();
    assert.equal(taken, slot);
    slot.finish();
  }
});
