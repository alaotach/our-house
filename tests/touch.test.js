import test from 'node:test';
import assert from 'node:assert/strict';
import { bindLook } from '../src/js/look.js';

test('pinch zoom tolerates either finger lifting and leaves the movement stick independent', t => {
  const canvas = new EventTarget();
  canvas.setPointerCapture = () => {};
  globalThis.window = new EventTarget();
  t.after(() => delete globalThis.window);
  const zooms = [], turns = [], taps = [];
  bindLook(canvas, {canLook:()=>true,zoom:v=>zooms.push(v), turn:x=>turns.push(x),tap:e=>taps.push(e.pointerId)});
  function touch(type,id,x) {
    const target = type === 'down' ? canvas : window;
    target.dispatchEvent(Object.assign(new Event('pointer'+type), {
      pointerId:id,clientX:x,clientY:30,button:0,pointerType:'touch',
    }));
  }
  for(const first of [1,2]) {
    touch('down',1,10);
    touch('down',2,100);
    touch('move',9,90);
    touch('move',2,120);
    touch('up',first,0);
    touch('move',3-first,first===1?130:20);
    touch('up',3-first,0);
  }
  assert.deepEqual(zooms,[-100,-100]);
  assert.deepEqual(turns,[10,10]);
  touch('down',5,40);
  touch('up',5,40);
  assert.deepEqual(taps,[5]);
});
