// Serve the production build and relay from one origin. Run behind HTTPS for Internet play.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createRelay } from './relay.js';
const root = resolve('dist'),
  relay = createRelay();
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
};
createServer((req, res) =>
  relay(req, res, async () => {
    try {
      const path = decodeURIComponent(req.url.split('?')[0]);
      const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
      if (!file.startsWith(root + sep) || !['GET', 'HEAD'].includes(req.method)) throw Error();
      const bytes = await readFile(file);
      res.writeHead(200, {
        'Content-Type': types[extname(file)] || 'application/octet-stream',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(bytes);
    } catch {
      res.writeHead(404);
      res.end();
    }
  }),
).listen(Number(process.env.PORT || 3000), process.env.HOST || '127.0.0.1');
