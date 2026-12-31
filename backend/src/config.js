const path = require('node:path');

const backendRoot = path.resolve(__dirname, '..');

module.exports = {
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 5000),
  databaseFile: process.env.DATABASE_FILE || path.join(backendRoot, 'data', 'freight.db'),
  tokenTtlMs: Number(process.env.TOKEN_TTL_MS || 8 * 60 * 60 * 1000),
  workspaceCode: process.env.WORKSPACE_CODE || 'HYJ',
  seedDemoData: process.env.SEED_DEMO_DATA === '1'
};
