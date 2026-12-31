const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const source = path.resolve(process.env.DATABASE_FILE || path.join(__dirname, '..', 'data', 'freight.db'));
if (!fs.existsSync(source)) throw new Error(`数据库文件不存在：${source}`);
const backupDir = path.resolve(process.env.BACKUP_DIR || path.join(__dirname, '..', 'backups'));
fs.mkdirSync(backupDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
const target = path.join(backupDir, `freight-${stamp}.db`);
const db = new DatabaseSync(source);
try {
  db.exec(`VACUUM INTO '${target.replaceAll("'", "''")}'`);
} finally {
  db.close();
}
console.log(`已创建数据库备份：${target}`);
