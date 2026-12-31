const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const config = require('./config');
const { createDatabase } = require('./db');
const { createApp } = require('./app');

const db = createDatabase(config.databaseFile, { includeDemoData: config.seedDemoData });
const app = createApp({ db, workspaceCode: config.workspaceCode, tokenTtlMs: config.tokenTtlMs });
const frontendRoot = path.resolve(__dirname, '..', '..', 'frontend');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function serveFrontend(request, response) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { allow: 'GET, HEAD' });
    response.end('Method Not Allowed');
    return;
  }
  const rawPath = String(request.url || '/').split('?')[0];
  let pathname;
  try { pathname = decodeURIComponent(rawPath); } catch { pathname = '/'; }
  const relative = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.resolve(frontendRoot, `.${relative}`);
  if (!filePath.startsWith(frontendRoot + path.sep)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }
  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500, { 'content-type': 'text/plain; charset=utf-8' });
      response.end(error.code === 'ENOENT' ? 'Not found' : 'Server error');
      return;
    }
    const headers = {
      'content-type': mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff'
    };
    response.writeHead(200, headers);
    if (request.method === 'HEAD') response.end();
    else response.end(content);
  });
}

const server = http.createServer((request, response) => {
  const pathname = String(request.url || '/').split('?')[0];
  if (pathname === '/api' || pathname.startsWith('/api/')) return app.handle(request, response);
  return serveFrontend(request, response);
});

server.listen(config.port, config.host, () => {
  console.log(`company-web backend listening on http://${config.host}:${config.port}`);
});

function shutdown(signal) {
  console.log(`${signal} received, shutting down`);
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
