const http = require('node:http');
const config = require('./config');
const { createDatabase } = require('./db');
const { createApp } = require('./app');

const db = createDatabase(config.databaseFile);
const app = createApp({ db, workspaceCode: config.workspaceCode, tokenTtlMs: config.tokenTtlMs });
const server = http.createServer(app.handle);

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
