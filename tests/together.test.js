import test from 'node:test';
import assert from 'node:assert/strict';
import { pack, unpack, validPosition } from '../src/js/together.js';

test('phone pairing accepts a complete link or copied reply', async () => {
  const sdp = 'v=0\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\n';
  const key = await pack({ sdp });
  assert.match(key, /^[a-zA-Z0-9_-]+$/);
  assert.deepEqual(await unpack(' https://example.test/#pair=' + key, 'offer'), { type: 'offer', sdp });
  assert.deepEqual(await unpack(key, 'answer'), { type: 'answer', sdp });
});
test('invalid, oversized or media-bearing invitations are rejected', async () => {
  await assert.rejects(unpack('oops', 'offer'));
  for (const tail of ['m=audio 9', 'm=video 9', 'x'.repeat(70000)]) {
    const key = await pack({ sdp: 'v=0\r\nm=application 9\r\n' + tail });
    await assert.rejects(unpack(key, 'offer'));
  }
});
test('remote coordinates include all three levels and reject invalid movement', () => {
  const walk = { room: 'gaming', x: -21, z: 1, speed: 4.6, yaw: Math.PI };
  assert.ok(validPosition(walk));
  for (const data of [{ yaw: Infinity }, { x: NaN }, { speed: '1' }, { z: 111 }, { room: null }])
    assert.ok(!validPosition({ ...walk, ...data }));
});
