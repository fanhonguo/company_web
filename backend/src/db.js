const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { hashPassword } = require('./security');

const now = () => new Date().toISOString();

const schemaSql = `
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS schema_versions (
    version INTEGER PRIMARY KEY,
    applied_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS workspaces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    username TEXT NOT NULL,
    display_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'operator',
    credential_hash TEXT NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(workspace_id, username)
  );
  CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    short_name TEXT NOT NULL,
    full_name TEXT NOT NULL DEFAULT '',
    alias TEXT NOT NULL DEFAULT '',
    nature TEXT NOT NULL DEFAULT '',
    markup TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    monthly_settlement TEXT NOT NULL DEFAULT '否',
    h_contract_expiry TEXT NOT NULL DEFAULT '',
    j_contract_expiry TEXT NOT NULL DEFAULT '',
    pinyin_code TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, short_name)
  );
  CREATE TABLE IF NOT EXISTS company_natures (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    usage_count INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(workspace_id, name)
  );
  CREATE TABLE IF NOT EXISTS ports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name_en TEXT NOT NULL,
    code TEXT NOT NULL,
    name_cn TEXT NOT NULL DEFAULT '',
    country TEXT NOT NULL DEFAULT '',
    route TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, name_en),
    UNIQUE(workspace_id, code)
  );
  CREATE TABLE IF NOT EXISTS carriers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    english_name TEXT NOT NULL DEFAULT '',
    chinese_name TEXT NOT NULL DEFAULT '',
    bill_prefix TEXT NOT NULL DEFAULT '',
    equipment_validity TEXT NOT NULL DEFAULT '',
    release_fee TEXT NOT NULL DEFAULT '',
    can_send_manifest TEXT NOT NULL DEFAULT '是',
    can_send_vgm TEXT NOT NULL DEFAULT '是',
    soc_holder_code TEXT NOT NULL DEFAULT '',
    telex_original TEXT NOT NULL DEFAULT '',
    consolidation_rule TEXT NOT NULL DEFAULT '',
    overdue_fee_to TEXT NOT NULL DEFAULT '',
    tracking_url TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, code)
  );
  CREATE TABLE IF NOT EXISTS container_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    carrier_code TEXT NOT NULL DEFAULT '',
    carrier_name TEXT NOT NULL DEFAULT '',
    size TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(workspace_id, name)
  );
  CREATE TABLE IF NOT EXISTS package_types (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(workspace_id, name)
  );
  CREATE TABLE IF NOT EXISTS vessels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name_en TEXT NOT NULL,
    vessel_no TEXT NOT NULL DEFAULT '',
    name_cn TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(workspace_id, name_en)
  );
  CREATE TABLE IF NOT EXISTS fee_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    code TEXT NOT NULL,
    direction TEXT NOT NULL DEFAULT '支出',
    currency TEXT NOT NULL DEFAULT 'CNY',
    note TEXT NOT NULL DEFAULT '',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(workspace_id, name),
    UNIQUE(workspace_id, code)
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    order_no TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT '待处理',
    customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL DEFAULT '',
    order_type TEXT NOT NULL DEFAULT '海运',
    contract_no TEXT NOT NULL DEFAULT '',
    booking_agent TEXT NOT NULL DEFAULT '',
    origin_port TEXT NOT NULL DEFAULT '',
    transit_port TEXT NOT NULL DEFAULT '',
    destination_port TEXT NOT NULL DEFAULT '',
    discharge_port TEXT NOT NULL DEFAULT '',
    boxes TEXT NOT NULL DEFAULT '',
    vessel TEXT NOT NULL DEFAULT '',
    voyage TEXT NOT NULL DEFAULT '',
    bill_no TEXT NOT NULL DEFAULT '',
    carrier TEXT NOT NULL DEFAULT '',
    etd TEXT NOT NULL DEFAULT '',
    eta TEXT NOT NULL DEFAULT '',
    operator_name TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, order_no)
  );
  CREATE TABLE IF NOT EXISTS order_containers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    container_no TEXT NOT NULL DEFAULT '',
    seal_no TEXT NOT NULL DEFAULT '',
    container_type TEXT NOT NULL DEFAULT '',
    quantity INTEGER NOT NULL DEFAULT 1,
    pieces TEXT NOT NULL DEFAULT '',
    package_type TEXT NOT NULL DEFAULT '',
    weight REAL NOT NULL DEFAULT 0,
    volume REAL NOT NULL DEFAULT 0,
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS order_nodes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    node_key TEXT NOT NULL,
    name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT '待处理',
    node_date TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    completed_at TEXT,
    completed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE(order_id, node_key)
  );
  CREATE TABLE IF NOT EXISTS order_status_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    status TEXT NOT NULL,
    changed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    expense_no TEXT NOT NULL,
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL DEFAULT '',
    direction TEXT NOT NULL CHECK(direction IN ('收入','支出')),
    name TEXT NOT NULL,
    code TEXT NOT NULL DEFAULT '',
    currency TEXT NOT NULL DEFAULT 'CNY',
    amount REAL NOT NULL CHECK(amount >= 0),
    exchange_rate REAL NOT NULL DEFAULT 1 CHECK(exchange_rate > 0),
    quantity REAL NOT NULL DEFAULT 1 CHECK(quantity >= 0),
    base_amount REAL NOT NULL DEFAULT 0,
    settlement TEXT NOT NULL DEFAULT '',
    billable TEXT NOT NULL DEFAULT '是',
    status TEXT NOT NULL DEFAULT '未出账',
    note TEXT NOT NULL DEFAULT '',
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, expense_no)
  );
  CREATE TABLE IF NOT EXISTS bills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    bill_no TEXT NOT NULL,
    type TEXT NOT NULL,
    direction TEXT NOT NULL CHECK(direction IN ('收入','支出')),
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL DEFAULT '',
    currency TEXT NOT NULL DEFAULT 'CNY',
    total_amount REAL NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT '草稿',
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, bill_no)
  );
  CREATE TABLE IF NOT EXISTS bill_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bill_id INTEGER NOT NULL REFERENCES bills(id) ON DELETE CASCADE,
    expense_id INTEGER NOT NULL REFERENCES expenses(id) ON DELETE RESTRICT,
    amount REAL NOT NULL DEFAULT 0,
    UNIQUE(bill_id, expense_id)
  );
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    inquiry_no TEXT NOT NULL,
    inquiry_date TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT '待报价',
    customer_name TEXT NOT NULL DEFAULT '',
    origin_port TEXT NOT NULL DEFAULT '',
    destination_port TEXT NOT NULL DEFAULT '',
    route TEXT NOT NULL DEFAULT '',
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    note TEXT NOT NULL DEFAULT '',
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, inquiry_no)
  );
  CREATE TABLE IF NOT EXISTS inquiry_lines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    inquiry_id INTEGER NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
    container_type TEXT NOT NULL DEFAULT '',
    quantity REAL NOT NULL DEFAULT 1 CHECK(quantity >= 0),
    customer_price TEXT NOT NULL DEFAULT '',
    currency TEXT NOT NULL DEFAULT 'CNY',
    remark TEXT NOT NULL DEFAULT '',
    sources_json TEXT NOT NULL DEFAULT '[]'
  );
  CREATE TABLE IF NOT EXISTS reconciliations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    bill_id INTEGER NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
    type TEXT NOT NULL,
    direction TEXT NOT NULL CHECK(direction IN ('收款','付款')),
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL DEFAULT '',
    amount REAL NOT NULL DEFAULT 0 CHECK(amount >= 0),
    currency TEXT NOT NULL DEFAULT 'CNY',
    status TEXT NOT NULL DEFAULT '未对账',
    invoice_status TEXT NOT NULL DEFAULT '无需发票',
    due_date TEXT NOT NULL DEFAULT '',
    account TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    confirmed_at TEXT,
    confirmed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, bill_id)
  );
  CREATE TABLE IF NOT EXISTS invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    bill_id INTEGER NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
    reconciliation_id INTEGER REFERENCES reconciliations(id) ON DELETE SET NULL,
    invoice_no TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT '增值税普通发票',
    direction TEXT NOT NULL DEFAULT '收款',
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL DEFAULT '',
    amount REAL NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'CNY',
    status TEXT NOT NULL DEFAULT '待签发',
    issue_date TEXT NOT NULL DEFAULT '',
    confirmation TEXT NOT NULL DEFAULT '待确认',
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, invoice_no),
    UNIQUE(workspace_id, bill_id)
  );
  CREATE TABLE IF NOT EXISTS cash_ledgers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    bill_id INTEGER NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
    reconciliation_id INTEGER REFERENCES reconciliations(id) ON DELETE SET NULL,
    direction TEXT NOT NULL CHECK(direction IN ('收款','付款')),
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    counterparty TEXT NOT NULL DEFAULT '',
    amount REAL NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'CNY',
    status TEXT NOT NULL DEFAULT '待收款',
    ledger_date TEXT NOT NULL DEFAULT '',
    confirmed_at TEXT,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(workspace_id, bill_id)
  );
  CREATE TABLE IF NOT EXISTS writeoffs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    bill_id INTEGER NOT NULL REFERENCES bills(id) ON DELETE RESTRICT,
    reconciliation_id INTEGER REFERENCES reconciliations(id) ON DELETE SET NULL,
    type TEXT NOT NULL,
    direction TEXT NOT NULL CHECK(direction IN ('收款','付款')),
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL DEFAULT '',
    amount REAL NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'CNY',
    writeoff_date TEXT NOT NULL DEFAULT '',
    operator_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workspace_id INTEGER REFERENCES workspaces(id) ON DELETE SET NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL DEFAULT '',
    detail TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL
  );
`;

const masterTables = ['customers', 'company_natures', 'ports', 'carriers', 'container_types', 'package_types', 'vessels', 'fee_items'];

function ensureMasterDataColumns(db) {
  for (const table of masterTables) {
    const columns = db.prepare(`PRAGMA table_info(${table})`).all();
    if (!columns.some(column => column.name === 'active')) {
      db.exec(`ALTER TABLE ${table} ADD COLUMN active INTEGER NOT NULL DEFAULT 1`);
    }
  }
}

function createDatabase(filename, { seed = true, includeDemoData = true } = {}) {
  if (filename !== ':memory:') fs.mkdirSync(path.dirname(filename), { recursive: true });
  const db = new DatabaseSync(filename);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec(schemaSql);
  ensureMasterDataColumns(db);
  const version = db.prepare('SELECT MAX(version) AS version FROM schema_versions').get()?.version || 0;
  if (!version) db.prepare('INSERT INTO schema_versions(version, applied_at) VALUES (?, ?)').run(1, now());
  if (seed) seedDatabase(db, { includeDemoData });
  return db;
}

function insertIfMissing(db, sql, selectSql, selectParams, values) {
  const existing = db.prepare(selectSql).get(...selectParams);
  if (existing) return Number(existing.id);
  const result = db.prepare(sql).run(...values);
  return Number(result.lastInsertRowid);
}

function seedDatabase(db, { includeDemoData = true } = {}) {
  const created = now();
  const workspaceId = insertIfMissing(db,
    'INSERT INTO workspaces(code, name, created_at) VALUES (?, ?, ?)',
    'SELECT id FROM workspaces WHERE code = ?', ['HYJ'], ['HYJ', '上海昊奕佳国际物流有限公司', created]);
  insertIfMissing(db,
    'INSERT INTO users(workspace_id, username, display_name, role, credential_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    'SELECT id FROM users WHERE workspace_id = ? AND username = ?', [workspaceId, 'demo'],
    [workspaceId, 'demo', '系统管理员', 'admin', hashPassword('demo123'), created]);

  if (!includeDemoData) return;

  const customerSeeds = [
    ['上海瀚源', '上海瀚源供应链有限公司', '瀚源', '贸易公司', '3%', '长期合作客户', '是', '2027-06-30', '2027-12-31', 'SHHY'],
    ['安徽德系', '安徽德系机械制造有限公司', '德系机械', '制造企业', '2%', '月结客户', '是', '2027-03-31', '2027-09-30', 'AHDX'],
    ['东海制造', '东海制造（上海）有限公司', '东海', '制造企业', '1.5%', '需提供正本提单', '否', '2027-02-28', '2027-08-31', 'DHCJ'],
    ['华东机械', '华东机械进出口有限公司', '华东机械', '贸易公司', '2%', '新客户', '否', '2027-04-30', '2027-10-31', 'HDJX']
  ];
  const customers = new Map();
  for (const row of customerSeeds) {
    const id = insertIfMissing(db,
      'INSERT INTO customers(workspace_id, short_name, full_name, alias, nature, markup, note, monthly_settlement, h_contract_expiry, j_contract_expiry, pinyin_code, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      'SELECT id FROM customers WHERE workspace_id = ? AND short_name = ?', [workspaceId, row[0]],
      [workspaceId, ...row, created, created]);
    customers.set(row[0], id);
  }
  for (const [name, note, count] of [['贸易公司', '从事进出口贸易的客户', 2], ['制造企业', '生产制造型客户', 2], ['货代公司', '国际货运代理及同行', 0], ['供应商', '船公司、车队等服务供应商', 0]]) {
    insertIfMissing(db, 'INSERT INTO company_natures(workspace_id, name, note, usage_count, created_at) VALUES (?, ?, ?, ?, ?)', 'SELECT id FROM company_natures WHERE workspace_id = ? AND name = ?', [workspaceId, name], [workspaceId, name, note, count, created]);
  }
  for (const row of [
    ['SHANGHAI', 'CNSHA', '上海', '中国', '远东线', '外高桥 / 洋山港'], ['QINGDAO', 'CNTAO', '青岛', '中国', '远东线', '前湾港'], ['TORONTO', 'CATOR', '多伦多', '加拿大', '北美线', ''], ['NEW YORK', 'USNYC', '纽约', '美国', '北美线', ''], ['HAMBURG', 'DEHAM', '汉堡', '德国', '欧洲线', ''], ['CHICAGO', 'USCHI', '芝加哥', '美国', '北美线', '内陆点']
  ]) insertIfMissing(db, 'INSERT INTO ports(workspace_id, name_en, code, name_cn, country, route, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', 'SELECT id FROM ports WHERE workspace_id = ? AND code = ?', [workspaceId, row[1]], [workspaceId, ...row, created, created]);
  for (const row of [
    ['MSC', 'Mediterranean Shipping Company', '地中海航运', 'MSCU'], ['CMA', 'CMA CGM', '法国达飞', 'CMDU'], ['HMM', 'HMM Co., Ltd.', '现代商船', 'HMMU'], ['YML', 'Yang Ming Marine Transport', '阳明海运', 'YMLU']
  ]) insertIfMissing(db, 'INSERT INTO carriers(workspace_id, code, english_name, chinese_name, bill_prefix, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)', 'SELECT id FROM carriers WHERE workspace_id = ? AND code = ?', [workspaceId, row[0]], [workspaceId, ...row, created, created]);
  for (const row of [['20GP', 'MSK', 'Maersk', '20尺普柜', '标准干货箱'], ['40GP', 'MSK', 'Maersk', '40尺普柜', '标准干货箱'], ['40HQ', 'MSC', 'MSC', '40尺高柜', '常用高柜'], ['45HQ', 'CMA', 'CMA CGM', '45尺高柜', '超高柜']]) insertIfMissing(db, 'INSERT INTO container_types(workspace_id, name, carrier_code, carrier_name, size, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', 'SELECT id FROM container_types WHERE workspace_id = ? AND name = ?', [workspaceId, row[0]], [workspaceId, ...row, created]);
  for (const name of ['纸箱', '木箱', '托盘', '袋装', '散装']) insertIfMissing(db, 'INSERT INTO package_types(workspace_id, name, created_at) VALUES (?, ?, ?)', 'SELECT id FROM package_types WHERE workspace_id = ? AND name = ?', [workspaceId, name], [workspaceId, name, created]);
  for (const row of [['A DAISEN', 'IMO 9876501', '大森轮'], ['COSCO FAITH', 'IMO 9781200', '中远信仰'], ['MSC PARIS', 'IMO 9758123', '地中海巴黎'], ['HYUNDAI INTEGRAL', 'IMO 9704207', '现代整合'], ['YM TOGETHER', 'IMO 9823651', '阳明团结'], ['MAERSK YOSEMITE', 'IMO 9891530', '马士基优胜美地']]) insertIfMissing(db, 'INSERT INTO vessels(workspace_id, name_en, vessel_no, name_cn, created_at) VALUES (?, ?, ?, ?, ?)', 'SELECT id FROM vessels WHERE workspace_id = ? AND name_en = ?', [workspaceId, row[0]], [workspaceId, ...row, created]);
  for (const row of [['海运费', 'OCEAN', '支出', 'USD', '船公司主干运费'], ['客户海运费', 'AR-OCEAN', '收入', 'CNY', '向客户收取的海运费'], ['文件费', 'DOC', '支出', 'CNY', '船公司文件费'], ['拖车费', 'TRUCK', '支出', 'CNY', '起运港拖车服务费'], ['客户服务费', 'SERVICE', '收入', 'CNY', '综合服务费']]) insertIfMissing(db, 'INSERT INTO fee_items(workspace_id, name, code, direction, currency, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)', 'SELECT id FROM fee_items WHERE workspace_id = ? AND code = ?', [workspaceId, row[1]], [workspaceId, ...row, created]);

  const orderSeeds = [
    ['HYJ2612007', '已确认', '上海瀚源', 'SHWE2612002', 'SHANGHAI', 'TORONTO', '1X40HQ', 'A DAISEN', '123', 'MSCU1234567', 'MSC', '2026-12-20', '2027-01-18', '刘莉莉', '待补充客户备注'],
    ['HYJ2612006', '待处理', '安徽德系', 'SHNE2612001', 'SHANGHAI', 'NEW YORK', '2X40HQ', 'COSCO FAITH', '069E', 'CHN1680852', 'CMA', '2026-12-22', '2027-01-20', '刘莉莉', '截单日 12 月 18 日'],
    ['HYJ2612005', '已签单', '上海瀚源', 'SHWB20261208', 'QINGDAO', 'HAMBURG', '1X20GP', 'MSC PARIS', '001E', 'MSCU1234568', 'MSC', '2026-12-08', '2027-01-04', '王晓东', '提单已确认'],
    ['HYJ2612004', '异常', '东海制造', 'SHNE2612000', 'SHANGHAI', 'CHICAGO', '1X40HQ', 'HYUNDAI INTEGRAL', '0141S', 'HMMTAOM47413300', 'HMM', '2026-12-26', '2027-01-25', '刘莉莉', '柜子进港待核对'],
    ['HYJ2612001', '已确认', '上海瀚源', 'SHWB20261208', 'SHANGHAI', 'CHICAGO', '1X40HQ', 'YM TOGETHER', '016E', 'W236970628', 'YML', '2026-12-24', '2027-01-18', '王晓东', '费用待录入'],
    ['HYJ2612000', '待处理', '华东机械', 'SHNE2611998', 'SHANGHAI', 'CHICAGO', '1X20GP', 'MAERSK YOSEMITE', '444N', '245814249', 'MSK', '2026-12-28', '2027-01-21', '刘莉莉', '等待报关资料']
  ];
  const orders = new Map();
  for (const row of orderSeeds) {
    const [orderNo, status, customerName, booking, origin, destination, boxes, vessel, voyage, billNo, carrier, etd, eta, operatorName, note] = row;
    const id = insertIfMissing(db, 'INSERT INTO orders(workspace_id, order_no, status, customer_id, customer_name, booking_agent, origin_port, destination_port, boxes, vessel, voyage, bill_no, carrier, etd, eta, operator_name, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', 'SELECT id FROM orders WHERE workspace_id = ? AND order_no = ?', [workspaceId, orderNo], [workspaceId, orderNo, status, customers.get(customerName) || null, customerName, booking, origin, destination, boxes, vessel, voyage, billNo, carrier, etd, eta, operatorName, note, created, created]);
    orders.set(orderNo, id);
    for (const [key, name, nodeStatus] of [['booking', '订舱', '已完成'], ['customs', '报关', status === '异常' ? '异常' : '进行中'], ['container', '做箱', status === '待处理' ? '待处理' : '进行中'], ['billConfirm', '提单确认', status === '已签单' ? '已完成' : '待处理']]) db.prepare('INSERT OR IGNORE INTO order_nodes(order_id, node_key, name, status, node_date, description) VALUES (?, ?, ?, ?, ?, ?)').run(id, key, name, nodeStatus, etd, `${name}节点演示数据`);
    db.prepare('INSERT OR IGNORE INTO order_status_history(order_id, status, note, created_at) VALUES (?, ?, ?, ?)').run(id, status, '初始化演示状态', created);
    db.prepare('INSERT OR IGNORE INTO order_containers(order_id, container_type, quantity, package_type, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)').run(id, boxes.replace(/^\d+\s*[xX×]/, ''), Number(boxes.match(/^\d+/)?.[0] || 1), '纸箱', created, created);
  }
  const expenseSeeds = [
    ['EXP-001', 'HYJ2612007', '上海瀚源', '海运费', 'OCEAN', '支出', 8200, 'USD', 7.2, '主干运费'],
    ['EXP-002', 'HYJ2612007', '上海瀚源', '文件费', 'DOC', '支出', 480, 'CNY', 1, '船公司文件费'],
    ['EXP-003', 'HYJ2612006', '安徽德系', '客户海运费', 'AR-OCEAN', '收入', 12600, 'CNY', 1, '含基本海运服务'],
    ['EXP-004', 'HYJ2612005', '上海瀚源', '拖车费', 'TRUCK', '支出', 1850, 'CNY', 1, '青岛港提箱'],
    ['EXP-005', 'HYJ2612001', '上海瀚源', '客户服务费', 'SERVICE', '收入', 9800, 'CNY', 1, '待确认付款条款']
  ];
  for (const [expenseNo, orderNo, customerName, name, code, direction, amount, currency, exchangeRate, note] of expenseSeeds) db.prepare('INSERT OR IGNORE INTO expenses(workspace_id, expense_no, order_id, customer_id, customer_name, direction, name, code, currency, amount, exchange_rate, quantity, base_amount, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)').run(workspaceId, expenseNo, orders.get(orderNo), customers.get(customerName), customerName, direction, name, code, currency, amount, exchangeRate, amount * exchangeRate, note, created, created);
}

function transaction(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

module.exports = { createDatabase, transaction, now };
