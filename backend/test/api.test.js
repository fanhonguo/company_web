const test = require('node:test');
const assert = require('node:assert/strict');
const { createDatabase } = require('../src/db');
const { createApp } = require('../src/app');

function setup() {
  const db = createDatabase(':memory:');
  const app = createApp({ db, workspaceCode: 'HYJ', tokenTtlMs: 60_000 });
  return { db, app };
}

function call(app, method, path, body, token) {
  const headers = token ? { authorization: `Bearer ${token}` } : {};
  return app.dispatch({ method, path, body, headers });
}

test('health endpoint does not require login', () => {
  const { db, app } = setup();
  const response = call(app, 'GET', '/api/v1/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.data.status, 'ok');
  db.close();
});

test('login and current user return a bearer token', () => {
  const { db, app } = setup();
  const failed = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'wrong' });
  assert.equal(failed.status, 401);
  const response = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' });
  assert.equal(response.status, 200);
  assert.ok(response.body.data.accessToken);
  const me = call(app, 'GET', '/api/v1/me', undefined, response.body.data.accessToken);
  assert.equal(me.status, 200);
  assert.equal(me.body.data.user.username, 'demo');
  db.close();
});

test('master data can be listed and duplicate port codes are rejected', () => {
  const { db, app } = setup();
  const login = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' });
  const token = login.body.data.accessToken;
  const list = call(app, 'GET', '/api/v1/master-data/customers?limit=20', undefined, token);
  assert.equal(list.status, 200);
  assert.equal(list.body.meta.total, 4);
  const created = call(app, 'POST', '/api/v1/master-data/ports', { nameEn: 'TEST PORT', code: 'C בין', nameCn: '测试港', country: '中国', route: '测试线' }, token);
  assert.equal(created.status, 201);
  const duplicate = call(app, 'POST', '/api/v1/master-data/ports', { nameEn: 'TEST PORT 2', code: 'C בין' }, token);
  assert.equal(duplicate.status, 409);
  db.close();
});

test('order creation, edit, container and node completion form a workflow', () => {
  const { db, app } = setup();
  const token = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' }).body.data.accessToken;
  const created = call(app, 'POST', '/api/v1/orders', { orderNo: 'HYJ-TEST-001', customerName: '上海瀚源', origin: 'SHANGHAI', destination: 'TORONTO', boxes: '1X40HQ', vessel: 'A DAISEN', containers: [{ containerNo: 'MSCU000001', sealNo: 'SEAL001', type: '40HQ', quantity: 1 }] }, token);
  assert.equal(created.status, 201);
  const orderId = created.body.data.id;
  assert.equal(created.body.data.containers[0].containerNo, 'MSCU000001');
  const patched = call(app, 'PATCH', `/api/v1/orders/${orderId}`, { status: '已确认', note: '测试更新' }, token);
  assert.equal(patched.status, 200);
  assert.equal(patched.body.data.status, '已确认');
  const completed = call(app, 'POST', `/api/v1/orders/${orderId}/nodes/booking/complete`, {}, token);
  assert.equal(completed.status, 200);
  assert.equal(completed.body.data.status, '已完成');
  const detail = call(app, 'GET', `/api/v1/orders/${orderId}`, undefined, token);
  assert.equal(detail.body.data.nodes.find(node => node.key === 'booking').status, '已完成');
  db.close();
});

test('expenses generate a traceable bill and profit summary', () => {
  const { db, app } = setup();
  const token = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' }).body.data.accessToken;
  const orders = call(app, 'GET', '/api/v1/orders?limit=1', undefined, token).body.data;
  const orderId = orders[0].id;
  const expense = call(app, 'POST', '/api/v1/expenses', { orderId, direction: '收入', name: '测试服务费', code: 'TEST', amount: 100, currency: 'USD', exchangeRate: 7, quantity: 2, note: '测试费用' }, token);
  assert.equal(expense.status, 201);
  assert.equal(expense.body.data.baseAmount, 1400);
  const bill = call(app, 'POST', '/api/v1/bills/from-expenses', { expenseIds: [expense.body.data.id] }, token);
  assert.equal(bill.status, 201);
  assert.equal(bill.body.data.sourceCount, 1);
  const billDetail = call(app, 'GET', `/api/v1/bills/${bill.body.data.id}`, undefined, token);
  assert.equal(billDetail.body.data.items[0].expenseId, expense.body.data.id);
  const editedBilledExpense = call(app, 'PATCH', `/api/v1/expenses/${expense.body.data.id}`, { amount: 999 }, token);
  assert.equal(editedBilledExpense.status, 409);
  const profit = call(app, 'GET', '/api/v1/profit-summary?dimension=customer', undefined, token);
  assert.equal(profit.status, 200);
  assert.ok(profit.body.data.some(row => row.profit >= 1400));
  const invalidRange = call(app, 'GET', '/api/v1/profit-summary?startDate=2027-02-01&endDate=2027-01-01', undefined, token);
  assert.equal(invalidRange.status, 400);
  db.close();
});

test('missing order nodes return a resource error', () => {
  const { db, app } = setup();
  const token = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' }).body.data.accessToken;
  const response = call(app, 'GET', '/api/v1/orders/999999/nodes', undefined, token);
  assert.equal(response.status, 404);
  assert.equal(response.body.error.code, 'ORDER_NOT_FOUND');
  db.close();
});
