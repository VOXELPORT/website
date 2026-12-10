// A tiny local server for dist/ that behaves like Vercel with cleanUrls: npm run dev, then open http://localhost:5175
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.mp4': 'video/mp4', '.gif': 'image/gif', '.webmanifest': 'application/manifest+json' };
const port = Number(process.env.PORT) || 5175;

http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (url.startsWith('/dl/')) { res.writeHead(302, { Location: `https://voxelport.in${url}` }); return res.end(); }
  const tries = url === '/' ? ['index.html'] : [url.slice(1), `${url.slice(1)}.html`, `${url.slice(1)}/index.html`];
  for (const t of tries) {
    const f = path.join(dist, t);
    if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) {
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      return fs.createReadStream(f).pipe(res);
    }
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  fs.createReadStream(path.join(dist, '404.html')).pipe(res);
}).listen(port, () => console.log(`serving dist/ on http://localhost:${port}`));
