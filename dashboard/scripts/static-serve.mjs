// usage: node static-serve.mjs <root> <port>  (serves files only, runs nothing from the root)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const port = Number(process.argv[3]);
if (!process.argv[2] || !Number.isInteger(port) || port < 1 || port > 65535) { console.error('usage: node static-serve.mjs <root> <port>'); process.exit(2); }
const root = path.resolve(process.argv[2]);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.eot': 'application/vnd.ms-fontobject', '.ico': 'image/x-icon', '.map': 'application/json' };
http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end('bad request'); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.resolve(root, '.' + p);
  // Only files inside the root: a sibling folder that shares the root's prefix does not count.
  const inside = f === root || f.startsWith(root + path.sep);
  if (!inside || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': types[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(f).on('error', () => res.destroy()).pipe(res);
}).listen(port, '127.0.0.1', () => console.log('serving', root, 'on', port));
