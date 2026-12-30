// Server lokal: node tes/dev.mjs, lalu buka http://localhost:4173
import http from 'http'; import fs from 'fs';
const T = { 'index.html': 'text/html; charset=utf-8', 'sw.js': 'text/javascript', 'manifest.json': 'application/json', 'ikon.png': 'image/png' };
http.createServer((q, r) => {
  const f = q.url.split('?')[0].slice(1) || 'index.html';
  if (!T[f]) return r.writeHead(404).end();
  r.setHeader('content-type', T[f]); r.end(fs.readFileSync(new URL('../' + f, import.meta.url)));
}).listen(4173, '127.0.0.1');
