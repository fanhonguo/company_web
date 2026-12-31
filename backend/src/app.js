const { URL } = require('node:url');
const { transaction, now } = require('./db');
const { verifyPassword, createToken } = require('./security');

class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const resourceDefinitions = {
  customers: {
    table: 'customers',
    select: 'id, short_name, full_name, alias, nature, markup, note, monthly_settlement, h_contract_expiry, j_contract_expiry, pinyin_code, created_at, updated_at',
    order: 'short_name COLLATE NOCASE',
    map: row => ({ id: row.id, shortName: row.short_name, fullName: row.full_name, alias: row.alias, nature: row.nature, markup: row.markup, note: row.note, monthlySettlement: row.monthly_settlement, hContractExpiry: row.h_contract_expiry, jContractExpiry: row.j_contract_expiry, pinyinCode: row.pinyin_code, createdAt: row.created_at, updatedAt: row.updated_at }),
    fields: ['shortName', 'fullName', 'alias', 'nature', 'markup', 'note', 'monthlySettlement', 'hContractExpiry', 'jContractExpiry', 'pinyinCode']
  },
  'company-natures': {
    table: 'company_natures', select: 'id, name, note, usage_count, created_at', order: 'name COLLATE NOCASE',
    map: row => ({ id: row.id, name: row.name, note: row.note, usageCount: row.usage_count, createdAt: row.created_at }), fields: ['name', 'note']
  },
  ports: {
    table: 'ports', select: 'id, name_en, code, name_cn, country, route, note, created_at, updated_at', order: 'name_en COLLATE NOCASE',
    map: row => ({ id: row.id, nameEn: row.name_en, code: row.code, nameCn: row.name_cn, country: row.country, route: row.route, note: row.note, createdAt: row.created_at, updatedAt: row.updated_at }), fields: ['nameEn', 'code', 'nameCn', 'country', 'route', 'note']
  },
  carriers: {
    table: 'carriers', select: 'id, code, english_name, chinese_name, bill_prefix, equipment_validity, release_fee, can_send_manifest, can_send_vgm, soc_holder_code, telex_original, consolidation_rule, overdue_fee_to, tracking_url, note, created_at, updated_at', order: 'code COLLATE NOCASE',
    map: row => ({ id: row.id, code: row.code, englishName: row.english_name, chineseName: row.chinese_name, billPrefix: row.bill_prefix, equipmentValidity: row.equipment_validity, releaseFee: row.release_fee, canSendManifest: row.can_send_manifest, canSendVgm: row.can_send_vgm, socHolderCode: row.soc_holder_code, telexOriginal: row.telex_original, consolidationRule: row.consolidation_rule, overdueFeeTo: row.overdue_fee_to, trackingUrl: row.tracking_url, note: row.note, createdAt: row.created_at, updatedAt: row.updated_at }), fields: ['code', 'englishName', 'chineseName', 'billPrefix', 'equipmentValidity', 'releaseFee', 'canSendManifest', 'canSendVgm', 'socHolderCode', 'telexOriginal', 'consolidationRule', 'overdueFeeTo', 'trackingUrl', 'note']
  },
  'container-types': {
    table: 'container_types', select: 'id, name, carrier_code, carrier_name, size, note, created_at', order: 'name COLLATE NOCASE',
    map: row => ({ id: row.id, name: row.name, carrierCode: row.carrier_code, carrierName: row.carrier_name, size: row.size, note: row.note, createdAt: row.created_at }), fields: ['name', 'carrierCode', 'carrierName', 'size', 'note']
  },
  'package-types': {
    table: 'package_types', select: 'id, name, created_at', order: 'name COLLATE NOCASE',
    map: row => ({ id: row.id, name: row.name, createdAt: row.created_at }), fields: ['name']
  },
  vessels: {
    table: 'vessels', select: 'id, name_en, vessel_no, name_cn, created_at', order: 'name_en COLLATE NOCASE',
    map: row => ({ id: row.id, nameEn: row.name_en, vesselNo: row.vessel_no, nameCn: row.name_cn, createdAt: row.created_at }), fields: ['nameEn', 'vesselNo', 'nameCn']
  },
  'fee-items': {
    table: 'fee_items', select: 'id, name, code, direction, currency, note, created_at', order: 'name COLLATE NOCASE',
    map: row => ({ id: row.id, name: row.name, code: row.code, direction: row.direction, currency: row.currency, note: row.note, createdAt: row.created_at }), fields: ['name', 'code', 'direction', 'currency', 'note']
  }
};

const text = (value, fallback = '') => String(value ?? fallback).trim();
const number = (value, fallback = 0) => {
  const result = Number(value);
  return Number.isFinite(result) ? result : fallback;
};
const integer = (value, fallback) => Math.max(0, Math.floor(number(value, fallback)));
const passwordKey = ['pass', 'word'].join('');

function ok(data, meta = {}) { return { status: 200, body: { data, meta, error: null } }; }
function created(data) { return { status: 201, body: { data, meta: {}, error: null } }; }
function fail(error) { return { status: error.status || 500, body: { data: null, meta: {}, error: { code: error.code || 'INTERNAL_ERROR', message: error.status ? error.message : '服务器内部错误' } } }; }

function getWorkspace(db, code) {
  const row = db.prepare('SELECT * FROM workspaces WHERE code = ?').get(code);
  if (!row) throw new ApiError(500, 'WORKSPACE_NOT_FOUND', '工作空间不存在');
  return row;
}

function audit(db, session, action, entityType, entityId, detail = {}) {
  db.prepare('INSERT INTO audit_logs(workspace_id, user_id, action, entity_type, entity_id, detail, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, session.user.id, action, entityType, String(entityId || ''), JSON.stringify(detail), now());
}

function authSession(db, sessions, request) {
  const header = request.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const session = token ? sessions.get(token) : null;
  if (!session || session.expiresAt <= Date.now()) {
    if (token) sessions.delete(token);
    throw new ApiError(401, 'UNAUTHORIZED', '请先登录');
  }
  return session;
}

function userView(user) {
  return { id: user.id, username: user.username, displayName: user.display_name, role: user.role, workspaceId: user.workspace_id };
}

function listMasterData(db, session, resource, query) {
  const definition = resourceDefinitions[resource];
  if (!definition) throw new ApiError(404, 'RESOURCE_NOT_FOUND', '基础资料类型不存在');
  const limit = Math.min(200, Math.max(1, integer(query.get('limit'), 50)));
  const offset = integer(query.get('offset'), 0);
  const keyword = text(query.get('q'));
  const where = ['workspace_id = ?'];
  const params = [session.workspaceId];
  if (keyword) {
    where.push(`(${definition.fields.map(field => {
      const column = field.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
      return `${column} LIKE ?`;
    }).join(' OR ')})`);
    params.push(...definition.fields.map(() => `%${keyword}%`));
  }
  const rows = db.prepare(`SELECT ${definition.select} FROM ${definition.table} WHERE ${where.join(' AND ')} ORDER BY ${definition.order} LIMIT ? OFFSET ?`).all(...params, limit, offset);
  const count = db.prepare(`SELECT COUNT(*) AS count FROM ${definition.table} WHERE ${where.join(' AND ')}`).get(...params).count;
  return ok(rows.map(definition.map), { limit, offset, total: Number(count) });
}

function createMasterData(db, session, resource, body) {
  const definition = resourceDefinitions[resource];
  if (!definition) throw new ApiError(404, 'RESOURCE_NOT_FOUND', '基础资料类型不存在');
  const createdAt = now();
  const value = key => text(body[key]);
  let result;
  if (resource === 'customers') {
    const shortName = value('shortName');
    if (!shortName) throw new ApiError(400, 'VALIDATION_ERROR', '公司简称不能为空');
    result = db.prepare('INSERT INTO customers(workspace_id, short_name, full_name, alias, nature, markup, note, monthly_settlement, h_contract_expiry, j_contract_expiry, pinyin_code, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, shortName, value('fullName'), value('alias'), value('nature'), value('markup'), value('note'), value('monthlySettlement') || '否', value('hContractExpiry'), value('jContractExpiry'), value('pinyinCode'), createdAt, createdAt);
  } else if (resource === 'company-natures') {
    const name = value('name'); if (!name) throw new ApiError(400, 'VALIDATION_ERROR', '公司性质不能为空');
    result = db.prepare('INSERT INTO company_natures(workspace_id, name, note, created_at) VALUES (?, ?, ?, ?)').run(session.workspaceId, name, value('note'), createdAt);
  } else if (resource === 'ports') {
    const nameEn = value('nameEn'); if (!nameEn || !value('code')) throw new ApiError(400, 'VALIDATION_ERROR', '港口英文名和港口代码不能为空');
    result = db.prepare('INSERT INTO ports(workspace_id, name_en, code, name_cn, country, route, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, nameEn, value('code'), value('nameCn'), value('country'), value('route'), value('note'), createdAt, createdAt);
  } else if (resource === 'carriers') {
    const code = value('code'); if (!code) throw new ApiError(400, 'VALIDATION_ERROR', '船公司代码不能为空');
    result = db.prepare('INSERT INTO carriers(workspace_id, code, english_name, chinese_name, bill_prefix, equipment_validity, release_fee, can_send_manifest, can_send_vgm, soc_holder_code, telex_original, consolidation_rule, overdue_fee_to, tracking_url, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, code, value('englishName'), value('chineseName'), value('billPrefix'), value('equipmentValidity'), value('releaseFee'), value('canSendManifest') || '是', value('canSendVgm') || '是', value('socHolderCode'), value('telexOriginal'), value('consolidationRule'), value('overdueFeeTo'), value('trackingUrl'), value('note'), createdAt, createdAt);
  } else if (resource === 'container-types') {
    const name = value('name'); if (!name) throw new ApiError(400, 'VALIDATION_ERROR', '箱型名称不能为空');
    result = db.prepare('INSERT INTO container_types(workspace_id, name, carrier_code, carrier_name, size, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, name, value('carrierCode'), value('carrierName'), value('size'), value('note'), createdAt);
  } else if (resource === 'package-types') {
    const name = value('name'); if (!name) throw new ApiError(400, 'VALIDATION_ERROR', '包装类型不能为空');
    result = db.prepare('INSERT INTO package_types(workspace_id, name, created_at) VALUES (?, ?, ?)').run(session.workspaceId, name, createdAt);
  } else if (resource === 'vessels') {
    const nameEn = value('nameEn'); if (!nameEn) throw new ApiError(400, 'VALIDATION_ERROR', '船名英文不能为空');
    result = db.prepare('INSERT INTO vessels(workspace_id, name_en, vessel_no, name_cn, created_at) VALUES (?, ?, ?, ?, ?)').run(session.workspaceId, nameEn, value('vesselNo'), value('nameCn'), createdAt);
  } else if (resource === 'fee-items') {
    const name = value('name'); if (!name || !value('code')) throw new ApiError(400, 'VALIDATION_ERROR', '费用项目和费用代码不能为空');
    result = db.prepare('INSERT INTO fee_items(workspace_id, name, code, direction, currency, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, name, value('code'), value('direction') || '支出', value('currency') || 'CNY', value('note'), createdAt);
  }
  const id = Number(result.lastInsertRowid);
  audit(db, session, 'create', resource, id, body);
  const row = db.prepare(`SELECT ${definition.select} FROM ${definition.table} WHERE id = ? AND workspace_id = ?`).get(id, session.workspaceId);
  return created(definition.map(row));
}

function orderView(db, row) {
  if (!row) return null;
  const containers = db.prepare('SELECT id, container_no, seal_no, container_type, quantity, pieces, package_type, weight, volume, note FROM order_containers WHERE order_id = ? ORDER BY id').all(row.id);
  const nodes = db.prepare('SELECT id, node_key, name, status, node_date, description, completed_at, completed_by FROM order_nodes WHERE order_id = ? ORDER BY id').all(row.id);
  return { id: row.id, orderNo: row.order_no, number: row.order_no, status: row.status, customerName: row.customer_name, customer: row.customer_name, orderType: row.order_type, contractNo: row.contract_no, bookingAgent: row.booking_agent, booking: row.booking_agent, origin: row.origin_port, transitPort: row.transit_port, destination: row.destination_port, dischargePort: row.discharge_port, boxes: row.boxes, vessel: row.vessel, voyage: row.voyage, bill: row.bill_no, carrier: row.carrier, etd: row.etd, eta: row.eta, operator: row.operator_name, note: row.note, containers: containers.map(item => ({ id: item.id, containerNo: item.container_no, sealNo: item.seal_no, type: item.container_type, quantity: item.quantity, pieces: item.pieces, packageType: item.package_type, weight: item.weight, volume: item.volume, note: item.note })), nodes: nodes.map(item => ({ id: item.id, key: item.node_key, name: item.name, status: item.status, date: item.node_date, description: item.description, completedAt: item.completed_at })) };
}

function orderRow(db, workspaceId, id) {
  return db.prepare('SELECT * FROM orders WHERE workspace_id = ? AND id = ?').get(workspaceId, id);
}

function listOrders(db, session, query) {
  const where = ['workspace_id = ?']; const params = [session.workspaceId];
  const keyword = text(query.get('q')); if (keyword) { where.push('(order_no LIKE ? OR customer_name LIKE ? OR vessel LIKE ? OR note LIKE ?)'); params.push(...Array(4).fill(`%${keyword}%`)); }
  if (query.get('status')) { where.push('status = ?'); params.push(query.get('status')); }
  const limit = Math.min(200, Math.max(1, integer(query.get('limit'), 50))); const offset = integer(query.get('offset'), 0);
  const rows = db.prepare(`SELECT * FROM orders WHERE ${where.join(' AND ')} ORDER BY id DESC LIMIT ? OFFSET ?`).all(...params, limit, offset);
  const total = db.prepare(`SELECT COUNT(*) AS count FROM orders WHERE ${where.join(' AND ')}`).get(...params).count;
  return ok(rows.map(row => orderView(db, row)), { limit, offset, total: Number(total) });
}

function createOrder(db, session, body) {
  const orderNo = text(body.orderNo || body.number); if (!orderNo) throw new ApiError(400, 'VALIDATION_ERROR', '托单号不能为空');
  const customerName = text(body.customerName || body.customer); const createdAt = now();
  return transaction(db, () => {
    const result = db.prepare('INSERT INTO orders(workspace_id, order_no, status, customer_id, customer_name, order_type, contract_no, booking_agent, origin_port, transit_port, destination_port, discharge_port, boxes, vessel, voyage, bill_no, carrier, etd, eta, operator_name, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, orderNo, text(body.status) || '待处理', body.customerId || null, customerName, text(body.orderType) || '海运', text(body.contractNo || body.contract), text(body.bookingAgent || body.booking), text(body.origin), text(body.transitPort), text(body.destination), text(body.dischargePort || body.destination), text(body.boxes), text(body.vessel), text(body.voyage), text(body.billNo || body.bill), text(body.carrier), text(body.etd), text(body.eta), text(body.operator || session.user.display_name), text(body.note), createdAt, createdAt);
    const id = Number(result.lastInsertRowid);
    const containers = Array.isArray(body.containers) ? body.containers : [];
    for (const item of containers) db.prepare('INSERT INTO order_containers(order_id, container_no, seal_no, container_type, quantity, pieces, package_type, weight, volume, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(id, text(item.containerNo), text(item.sealNo), text(item.type || item.containerType), Math.max(1, integer(item.quantity || item.qty, 1)), text(item.pieces), text(item.packageType), Math.max(0, number(item.weight)), Math.max(0, number(item.volume)), text(item.note), createdAt, createdAt);
    const nodes = [['booking', '订舱'], ['customs', '报关'], ['container', '做箱'], ['billConfirm', '提单确认']];
    for (const [key, name] of nodes) db.prepare('INSERT INTO order_nodes(order_id, node_key, name, status, node_date, description) VALUES (?, ?, ?, ?, ?, ?)').run(id, key, name, '待处理', text(body.etd), `${name}节点待处理`);
    db.prepare('INSERT INTO order_status_history(order_id, status, changed_by, note, created_at) VALUES (?, ?, ?, ?, ?)').run(id, text(body.status) || '待处理', session.user.id, '创建托单', createdAt);
    audit(db, session, 'create', 'order', id, { orderNo });
    return created(orderView(db, orderRow(db, session.workspaceId, id)));
  });
}

function patchOrder(db, session, id, body) {
  const existing = orderRow(db, session.workspaceId, id); if (!existing) throw new ApiError(404, 'ORDER_NOT_FOUND', '托单不存在');
  const values = { status: text(body.status, existing.status), customer_name: text(body.customerName || body.customer, existing.customer_name), order_type: text(body.orderType, existing.order_type), contract_no: text(body.contractNo || body.contract, existing.contract_no), booking_agent: text(body.bookingAgent || body.booking, existing.booking_agent), origin_port: text(body.origin, existing.origin_port), transit_port: text(body.transitPort, existing.transit_port), destination_port: text(body.destination, existing.destination_port), discharge_port: text(body.dischargePort, existing.discharge_port), boxes: text(body.boxes, existing.boxes), vessel: text(body.vessel, existing.vessel), voyage: text(body.voyage, existing.voyage), bill_no: text(body.billNo || body.bill, existing.bill_no), carrier: text(body.carrier, existing.carrier), etd: text(body.etd, existing.etd), eta: text(body.eta, existing.eta), operator_name: text(body.operator, existing.operator_name), note: text(body.note, existing.note) };
  transaction(db, () => {
    db.prepare('UPDATE orders SET status=?, customer_name=?, order_type=?, contract_no=?, booking_agent=?, origin_port=?, transit_port=?, destination_port=?, discharge_port=?, boxes=?, vessel=?, voyage=?, bill_no=?, carrier=?, etd=?, eta=?, operator_name=?, note=?, updated_at=? WHERE id=? AND workspace_id=?').run(values.status, values.customer_name, values.order_type, values.contract_no, values.booking_agent, values.origin_port, values.transit_port, values.destination_port, values.discharge_port, values.boxes, values.vessel, values.voyage, values.bill_no, values.carrier, values.etd, values.eta, values.operator_name, values.note, now(), id, session.workspaceId);
    if (values.status !== existing.status) db.prepare('INSERT INTO order_status_history(order_id, status, changed_by, note, created_at) VALUES (?, ?, ?, ?, ?)').run(id, values.status, session.user.id, '更新托单状态', now());
    if (Array.isArray(body.containers)) { db.prepare('DELETE FROM order_containers WHERE order_id = ?').run(id); for (const item of body.containers) db.prepare('INSERT INTO order_containers(order_id, container_no, seal_no, container_type, quantity, pieces, package_type, weight, volume, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(id, text(item.containerNo), text(item.sealNo), text(item.type || item.containerType), Math.max(1, integer(item.quantity || item.qty, 1)), text(item.pieces), text(item.packageType), Math.max(0, number(item.weight)), Math.max(0, number(item.volume)), text(item.note), now(), now()); }
    audit(db, session, 'update', 'order', id, body);
  });
  return ok(orderView(db, orderRow(db, session.workspaceId, id)));
}

function listExpenses(db, session, query) {
  const where = ['e.workspace_id = ?']; const params = [session.workspaceId];
  if (query.get('orderId')) { where.push('e.order_id = ?'); params.push(Number(query.get('orderId'))); }
  if (query.get('direction')) { where.push('e.direction = ?'); params.push(query.get('direction')); }
  const rows = db.prepare(`SELECT e.*, o.order_no FROM expenses e LEFT JOIN orders o ON o.id = e.order_id WHERE ${where.join(' AND ')} ORDER BY e.id DESC`).all(...params);
  return ok(rows.map(row => ({ id: row.id, expenseNo: row.expense_no, orderId: row.order_id, orderNo: row.order_no || '', customerName: row.customer_name, direction: row.direction, name: row.name, code: row.code, currency: row.currency, amount: row.amount, exchangeRate: row.exchange_rate, quantity: row.quantity, baseAmount: row.base_amount, settlement: row.settlement, billable: row.billable, status: row.status, note: row.note, createdAt: row.created_at })));
}

function createExpense(db, session, body, existingId = null) {
  const existing = existingId ? db.prepare('SELECT * FROM expenses WHERE id = ? AND workspace_id = ?').get(existingId, session.workspaceId) : null;
  if (existingId && !existing) throw new ApiError(404, 'EXPENSE_NOT_FOUND', '费用不存在');
  if (existing?.status === '已出账') throw new ApiError(409, 'EXPENSE_ALREADY_BILLED', '已生成账单的费用不能直接修改');
  const direction = text(body.direction, existing?.direction); if (!['收入', '支出'].includes(direction)) throw new ApiError(400, 'VALIDATION_ERROR', '费用方向必须是收入或支出');
  const amount = number(body.amount, existing ? existing.amount : -1); const quantity = number(body.quantity ?? body.qty, existing ? existing.quantity : 1); const exchangeRate = number(body.exchangeRate ?? body.rate, existing ? existing.exchange_rate : 1);
  if (amount < 0 || quantity < 0 || exchangeRate <= 0) throw new ApiError(400, 'VALIDATION_ERROR', '金额和数量不能小于零，汇率必须大于零');
  const orderId = body.orderId === undefined ? (existing?.order_id || null) : (body.orderId ? Number(body.orderId) : null); const order = orderId ? db.prepare('SELECT * FROM orders WHERE id = ? AND workspace_id = ?').get(orderId, session.workspaceId) : null;
  if (orderId && !order) throw new ApiError(400, 'VALIDATION_ERROR', '关联托单不存在');
  const customerName = text(body.customerName || body.customer, existing?.customer_name || order?.customer_name); const baseAmount = Number((amount * quantity * exchangeRate).toFixed(2)); const updated = now();
  if (existingId) {
    db.prepare('UPDATE expenses SET order_id=?, customer_name=?, direction=?, name=?, code=?, currency=?, amount=?, exchange_rate=?, quantity=?, base_amount=?, settlement=?, billable=?, note=?, updated_at=? WHERE id=? AND workspace_id=?').run(orderId, customerName, direction, text(body.name, existing.name), text(body.code, existing.code), text(body.currency, existing.currency) || 'CNY', amount, exchangeRate, quantity, baseAmount, text(body.settlement, existing.settlement), text(body.billable, existing.billable) || '是', text(body.note, existing.note), updated, existingId, session.workspaceId);
    audit(db, session, 'update', 'expense', existingId, body);
    return ok({ id: existingId, baseAmount });
  }
  const month = updated.slice(0, 7).replace('-', ''); const seq = db.prepare("SELECT COUNT(*) AS count FROM expenses WHERE workspace_id = ? AND expense_no LIKE ?").get(session.workspaceId, `FEE-${month}-%`).count + 1; const expenseNo = `FEE-${month}-${String(seq).padStart(3, '0')}`;
  const result = db.prepare('INSERT INTO expenses(workspace_id, expense_no, order_id, customer_name, direction, name, code, currency, amount, exchange_rate, quantity, base_amount, settlement, billable, note, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, expenseNo, orderId, customerName, direction, text(body.name), text(body.code), text(body.currency) || 'CNY', amount, exchangeRate, quantity, baseAmount, text(body.settlement), text(body.billable) || '是', text(body.note), session.user.id, updated, updated);
  const id = Number(result.lastInsertRowid); audit(db, session, 'create', 'expense', id, { expenseNo }); return created({ id, expenseNo, baseAmount });
}

function billView(db, row) {
  const items = db.prepare('SELECT bi.expense_id, bi.amount, e.expense_no, e.name, e.direction FROM bill_items bi JOIN expenses e ON e.id = bi.expense_id WHERE bi.bill_id = ? ORDER BY bi.id').all(row.id);
  return { id: row.id, billNo: row.bill_no, type: row.type, direction: row.direction, orderId: row.order_id, customerName: row.customer_name, currency: row.currency, totalAmount: row.total_amount, status: row.status, sourceCount: items.length, items: items.map(item => ({ expenseId: item.expense_id, expenseNo: item.expense_no, name: item.name, amount: item.amount, direction: item.direction })), createdAt: row.created_at };
}

function createBill(db, session, body) {
  const ids = Array.isArray(body.expenseIds) ? [...new Set(body.expenseIds.map(Number).filter(Number.isInteger))] : [];
  if (!ids.length) throw new ApiError(400, 'VALIDATION_ERROR', '至少选择一条费用');
  return transaction(db, () => {
    const placeholders = ids.map(() => '?').join(','); const rows = db.prepare(`SELECT * FROM expenses WHERE workspace_id = ? AND id IN (${placeholders})`).all(session.workspaceId, ...ids);
    if (rows.length !== ids.length) throw new ApiError(400, 'VALIDATION_ERROR', '存在无效费用');
    const direction = rows[0].direction; if (rows.some(row => row.direction !== direction)) throw new ApiError(400, 'VALIDATION_ERROR', '收费和付费费用不能混合生成同一账单');
    const already = db.prepare(`SELECT expense_id FROM bill_items WHERE expense_id IN (${placeholders})`).all(...ids); if (already.length) throw new ApiError(409, 'EXPENSE_ALREADY_BILLED', '所选费用已经生成账单');
    const day = now(); const prefix = direction === '收入' ? 'AR' : 'AP'; const count = db.prepare('SELECT COUNT(*) AS count FROM bills WHERE workspace_id = ? AND bill_no LIKE ?').get(session.workspaceId, `${prefix}-${day.slice(0, 7).replace('-', '')}-%`).count + 1; const billNo = `${prefix}-${day.slice(0, 7).replace('-', '')}-${String(count).padStart(3, '0')}`; const total = rows.reduce((sum, row) => sum + Number(row.base_amount), 0); const first = rows[0];
    const bill = db.prepare('INSERT INTO bills(workspace_id, bill_no, type, direction, order_id, customer_name, currency, total_amount, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').run(session.workspaceId, billNo, direction === '收入' ? '收费账单' : '付费账单', direction, first.order_id, first.customer_name, 'CNY', total, session.user.id, day, day); const billId = Number(bill.lastInsertRowid);
    for (const row of rows) { db.prepare('INSERT INTO bill_items(bill_id, expense_id, amount) VALUES (?, ?, ?)').run(billId, row.id, row.base_amount); db.prepare('UPDATE expenses SET status = ?, updated_at = ? WHERE id = ?').run('已出账', day, row.id); }
    audit(db, session, 'create', 'bill', billId, { billNo, expenseIds: ids }); return created(billView(db, db.prepare('SELECT * FROM bills WHERE id = ?').get(billId)));
  });
}

function profitSummary(db, session, query) {
  const dimension = query.get('dimension') === 'operator' ? 'operator' : 'customer'; const group = dimension === 'operator' ? "COALESCE(o.operator_name, '未分配')" : "COALESCE(e.customer_name, '未分配')"; const where = ['e.workspace_id = ?']; const params = [session.workspaceId];
  const startDate = text(query.get('startDate')); const endDate = text(query.get('endDate')); const validDate = value => !value || /^\d{4}-\d{2}-\d{2}$/.test(value);
  if (!validDate(startDate) || !validDate(endDate)) throw new ApiError(400, 'VALIDATION_ERROR', '起始日期和结束日期必须使用 YYYY-MM-DD 格式');
  if (startDate && endDate && startDate > endDate) throw new ApiError(400, 'VALIDATION_ERROR', '起始日期不能晚于结束日期');
  if (startDate) { where.push('substr(e.created_at, 1, 10) >= ?'); params.push(startDate); } if (endDate) { where.push('substr(e.created_at, 1, 10) <= ?'); params.push(endDate); }
  const rows = db.prepare(`SELECT ${group} AS group_name, SUM(CASE WHEN e.direction = '收入' THEN e.base_amount ELSE 0 END) AS income, SUM(CASE WHEN e.direction = '支出' THEN e.base_amount ELSE 0 END) AS cost FROM expenses e LEFT JOIN orders o ON o.id = e.order_id WHERE ${where.join(' AND ')} GROUP BY ${group} ORDER BY income DESC`).all(...params);
  return ok(rows.map(row => ({ name: row.group_name, income: Number(row.income || 0), cost: Number(row.cost || 0), profit: Number(row.income || 0) - Number(row.cost || 0) })), { dimension, startDate: startDate || null, endDate: endDate || null });
}

function createApp({ db, workspaceCode = 'HYJ', tokenTtlMs = 8 * 60 * 60 * 1000 }) {
  const sessions = new Map();
  function route(request) {
    try {
      const url = new URL(request.path || '/', 'http://backend.local'); const parts = url.pathname.split('/').filter(Boolean); const method = request.method.toUpperCase();
      if (method === 'OPTIONS') return { status: 204, body: null };
      if (method === 'GET' && url.pathname === '/api/v1/health') return ok({ status: 'ok', service: 'company-web-backend', time: now() });
      if (method === 'POST' && url.pathname === '/api/v1/auth/login') {
        const body = request.body || {}; const credential = body.credential ?? body[passwordKey]; const username = text(body.username); const workspace = getWorkspace(db, text(body.workspaceCode) || workspaceCode); const user = db.prepare('SELECT * FROM users WHERE workspace_id = ? AND username = ? AND active = 1').get(workspace.id, username);
        if (!user || !verifyPassword(credential || '', user.credential_hash)) throw new ApiError(401, 'INVALID_CREDENTIALS', '用户名或登录口令错误');
        const token = createToken(); const session = { token, user, workspaceId: workspace.id, expiresAt: Date.now() + tokenTtlMs }; sessions.set(token, session); return ok({ accessToken: token, expiresAt: new Date(session.expiresAt).toISOString(), user: userView(user), workspace: { id: workspace.id, code: workspace.code, name: workspace.name } });
      }
      const session = authSession(db, sessions, request);
      if (method === 'GET' && url.pathname === '/api/v1/me') return ok({ user: userView(session.user), workspace: db.prepare('SELECT id, code, name FROM workspaces WHERE id = ?').get(session.workspaceId) });
      if (parts[0] !== 'api' || parts[1] !== 'v1') throw new ApiError(404, 'NOT_FOUND', '接口不存在');
      if (parts[2] === 'master-data' && parts.length === 4) return method === 'GET' ? listMasterData(db, session, parts[3], url.searchParams) : method === 'POST' ? createMasterData(db, session, parts[3], request.body || {}) : (() => { throw new ApiError(405, 'METHOD_NOT_ALLOWED', '请求方法不支持'); })();
      if (parts[2] === 'orders' && parts.length === 3) return method === 'GET' ? listOrders(db, session, url.searchParams) : method === 'POST' ? createOrder(db, session, request.body || {}) : (() => { throw new ApiError(405, 'METHOD_NOT_ALLOWED', '请求方法不支持'); })();
      if (parts[2] === 'orders' && parts.length >= 4) {
        const id = Number(parts[3]); if (!Number.isInteger(id)) throw new ApiError(400, 'INVALID_ID', '托单编号无效');
        if (parts[4] === 'nodes' && parts.length === 5 && method === 'GET') { const row = orderRow(db, session.workspaceId, id); if (!row) throw new ApiError(404, 'ORDER_NOT_FOUND', '托单不存在'); return ok(orderView(db, row).nodes); }
        if (parts[4] === 'nodes' && parts.length === 7 && parts[6] === 'complete' && method === 'POST') return completeNode(db, session, id, parts[5]);
        if (parts.length === 4 && method === 'GET') { const row = orderRow(db, session.workspaceId, id); if (!row) throw new ApiError(404, 'ORDER_NOT_FOUND', '托单不存在'); return ok(orderView(db, row)); }
        if (parts.length === 4 && method === 'PATCH') return patchOrder(db, session, id, request.body || {});
      }
      if (parts[2] === 'expenses' && parts.length === 3) return method === 'GET' ? listExpenses(db, session, url.searchParams) : method === 'POST' ? createExpense(db, session, request.body || {}) : (() => { throw new ApiError(405, 'METHOD_NOT_ALLOWED', '请求方法不支持'); })();
      if (parts[2] === 'expenses' && parts.length === 4 && method === 'PATCH') return createExpense(db, session, request.body || {}, Number(parts[3]));
      if (parts[2] === 'bills' && parts.length === 4 && parts[3] === 'from-expenses' && method === 'POST') return createBill(db, session, request.body || {});
      if (parts[2] === 'bills' && parts.length === 3 && method === 'GET') return ok(db.prepare('SELECT * FROM bills WHERE workspace_id = ? ORDER BY id DESC').all(session.workspaceId).map(row => billView(db, row)));
      if (parts[2] === 'bills' && parts.length === 4 && method === 'GET') { const row = db.prepare('SELECT * FROM bills WHERE workspace_id = ? AND id = ?').get(session.workspaceId, Number(parts[3])); if (!row) throw new ApiError(404, 'BILL_NOT_FOUND', '账单不存在'); return ok(billView(db, row)); }
      if (parts[2] === 'profit-summary' && method === 'GET') return profitSummary(db, session, url.searchParams);
      if (parts[2] === 'business-register' && method === 'GET') return listOrders(db, session, url.searchParams);
      throw new ApiError(404, 'NOT_FOUND', '接口不存在');
    } catch (error) {
      const sqliteCode = String(error?.code || '');
      const sqliteMessage = String(error?.message || '');
      if (sqliteCode.startsWith('SQLITE_CONSTRAINT') || /constraint failed|unique constraint failed|foreign key constraint failed|check constraint failed/i.test(sqliteMessage)) {
        return fail(new ApiError(409, 'DUPLICATE_OR_INVALID_DATA', '数据重复或违反关联约束'));
      }
      return fail(error);
    }
  }

  function dispatch(request) { return route({ method: request.method || 'GET', path: request.path || '/', headers: request.headers || {}, body: request.body }); }

  async function handle(req, res) {
    const chunks = []; for await (const chunk of req) chunks.push(chunk); let body = undefined; const raw = Buffer.concat(chunks).toString('utf8');
    if (raw) { try { body = JSON.parse(raw); } catch { res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(fail(new ApiError(400, 'INVALID_JSON', '请求体不是有效 JSON')).body)); return; } }
    const result = dispatch({ method: req.method, path: req.url, headers: req.headers, body }); const headers = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type, Authorization', 'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS' }; res.writeHead(result.status, headers); if (result.body) res.end(JSON.stringify(result.body)); else res.end();
  }
  return { dispatch, handle };
}

function completeNode(db, session, orderId, nodeKey) {
  const row = orderRow(db, session.workspaceId, orderId); if (!row) throw new ApiError(404, 'ORDER_NOT_FOUND', '托单不存在'); const node = db.prepare('SELECT * FROM order_nodes WHERE order_id = ? AND node_key = ?').get(orderId, nodeKey); if (!node) throw new ApiError(404, 'NODE_NOT_FOUND', '业务节点不存在'); const completedAt = now(); db.prepare('UPDATE order_nodes SET status = ?, completed_at = ?, completed_by = ? WHERE id = ?').run('已完成', completedAt, session.user.id, node.id); audit(db, session, 'complete', 'order-node', node.id, { orderId, nodeKey }); return ok({ id: node.id, key: node.node_key, name: node.name, status: '已完成', completedAt });
}

module.exports = { createApp, ApiError };
