// Optional in-memory, two-seat relay. The host and guest each have a separate
// one-use capability. Reconnection requires a new room.
import { randomBytes } from 'node:crypto';
const token = () => randomBytes(24).toString('hex');
export function createRelay() {
  const rooms = new Map();
  function destroy(room) {
    clearTimeout(room.timer);
    rooms.delete(room.id);
    for (const stream of room.streams) stream?.end('data: {"system":"left"}\n\n');
  }
  function touch(room) {
    clearTimeout(room.timer);
    room.timer = setTimeout(() => destroy(room), room.streams.every(Boolean) ? 90000 : 300000);
    room.timer.unref();
  }
  return async function relay(req, res, next) {
    if (!req.url.startsWith('/house-peer/')) return next();
    const [method, id, key] = req.url.slice(12).split('/');
    const respond = (code, data = {}) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    };
    if (
      req.headers['sec-fetch-site'] === 'cross-site' ||
      (req.headers.origin &&
        !['http://', 'https://'].some((s) => s + req.headers.host === req.headers.origin))
    )
      return respond(403);
    if (method === 'available' && req.method === 'GET') return respond(200, { relay: true });
    if (req.method === 'POST' && req.headers['content-type'] !== 'application/json') return respond(415);
    if (method === 'create' && req.method === 'POST') {
      if (rooms.size >= 64) return respond(503);
      const room = { id: token(), keys: [token(), token()], streams: [null, null] };
      rooms.set(room.id, room);
      touch(room);
      return respond(201, { id: room.id, keys: room.keys });
    }
    const room = rooms.get(id),
      seat = room?.keys.indexOf(key);
    if (!room || seat < 0) return respond(404);
    if (method === 'listen' && req.method === 'GET') {
      if (room.streams[seat]) return respond(409);
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'X-Accel-Buffering': 'no',
      });
      room.streams[seat] = res;
      res.write('data: {"system":"ready"}\n\n');
      res.once('close', () => {
        if (rooms.has(id)) destroy(room);
      });
      if (room.streams.every(Boolean)) {
        for (const stream of room.streams) stream.write('data: {"system":"joined"}\n\n');
        touch(room);
      }
      return;
    }
    if (method !== 'send' || req.method !== 'POST') return respond(404);
    const other = room.streams[1 - seat];
    if (!other || !room.streams[seat]) return respond(409);
    try {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 1000) return respond(413);
      }
      const v = JSON.parse(body);
      if (!['action', 'move', 'ping'].includes(v?.type) || Object.hasOwn(v, 'system')) return respond(400);
      touch(room);
      if (v.type !== 'ping' && other.writableLength < 32768)
        other.write('data: ' + JSON.stringify(v) + '\n\n');
      return respond(200);
    } catch {
      return respond(400);
    }
  };
}
