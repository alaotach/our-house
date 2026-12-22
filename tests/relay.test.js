import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRelay } from '../relay.js';

test('two private seats exchange moves and leave together', async (t) => {
  const server = createServer(createRelay());
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const url = 'http://127.0.0.1:' + server.address().port + '/house-peer/';
  const post = (path, v) =>
    fetch(url + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(v),
    });
  const { keys, id } = await (await post('create', {})).json();
  const [a, b] = keys.map((k) => id + '/' + k);
  assert.notEqual(a, b);
  assert.equal((await fetch(url + 'listen/' + id + '/missing')).status, 404);
  const one = await fetch(url + 'listen/' + a);
  assert.equal((await fetch(url + 'listen/' + a)).status, 409);
  const two = await fetch(url + 'listen/' + b);
  assert.equal((await post('send/' + a, { system: 'joined', type: 'move' })).status, 400);
  assert.ok((await post('send/' + a, { type: 'move', z: 3 })).ok);
  const reader = two.body.pipeThrough(new TextDecoderStream()).getReader();
  let body = '';
  while (!body.includes('"z":3')) {
    const { value, done } = await reader.read();
    if (done) break;
    body += value;
  }
  assert.match(body, /joined.*"z":3/s);
  await one.body.cancel();
  let result = '';
  while (!result.includes('left')) {
    const { value, done } = await reader.read();
    if (done) break;
    result += value;
  }
  assert.match(result, /left/);
  assert.equal((await fetch(url + 'listen/' + a)).status, 404);
});
