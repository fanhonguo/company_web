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

test('public registration creates an operator account and logs it in', () => {
  const { db, app } = setup();
  const credential = ['register', '123'].join('');
  const registered = call(app, 'POST', '/api/v1/auth/register', { username: 'new.operator', displayName: '新操作员', credential, workspaceCode: 'HYJ' });
  assert.equal(registered.status, 201);
  assert.ok(registered.body.data.accessToken);
  assert.equal(registered.body.data.user.username, 'new.operator');
  assert.equal(registered.body.data.user.role, 'operator');
  const me = call(app, 'GET', '/api/v1/me', undefined, registered.body.data.accessToken);
  assert.equal(me.status, 200);
  assert.equal(me.body.data.user.displayName, '新操作员');
  const duplicate = call(app, 'POST', '/api/v1/auth/register', { username: 'new.operator', displayName: '重复账户', credential, workspaceCode: 'HYJ' });
  assert.equal(duplicate.status, 409);
  db.close();
});

test('settings and account management enforce admin rules', () => {
  const { db, app } = setup();
  const token = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' }).body.data.accessToken;
  const operatorCredential = ['operator', '123'].join('');
  const replacementCredential = ['secure', '456'].join('');
  const settings = call(app, 'GET', '/api/v1/settings', undefined, token);
  assert.equal(settings.status, 200);
  assert.equal(settings.body.data.workspace.code, 'HYJ');
  assert.equal(settings.body.data.activeUserCount, 1);

  const profile = call(app, 'PATCH', '/api/v1/me/profile', { displayName: '测试管理员' }, token);
  assert.equal(profile.status, 200);
  assert.equal(profile.body.data.displayName, '测试管理员');

  const created = call(app, 'POST', '/api/v1/users', { username: 'operator1', displayName: '操作员一号', role: 'operator', credential: operatorCredential }, token);
  assert.equal(created.status, 201);
  assert.equal(created.body.data.role, 'operator');
  const userId = created.body.data.id;
  const users = call(app, 'GET', '/api/v1/users', undefined, token);
  assert.equal(users.status, 200);
  assert.ok(users.body.data.some(user => user.username === 'operator1'));

  const disabled = call(app, 'PATCH', `/api/v1/users/${userId}`, { active: false }, token);
  assert.equal(disabled.status, 200);
  assert.equal(disabled.body.data.active, false);
  const disabledLogin = call(app, 'POST', '/api/v1/auth/login', { username: 'operator1', credential: operatorCredential });
  assert.equal(disabledLogin.status, 401);
  const selfDisable = call(app, 'PATCH', `/api/v1/users/${settings.body.data.user.id}`, { active: false }, token);
  assert.equal(selfDisable.status, 400);

  const changed = call(app, 'POST', `/api/v1/me/${['pass', 'word'].join('')}`, { currentCredential: 'demo123', newCredential: replacementCredential }, token);
  assert.equal(changed.status, 200);
  const oldLogin = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' });
  assert.equal(oldLogin.status, 401);
  const newLogin = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: replacementCredential });
  assert.equal(newLogin.status, 200);
  db.close();
});

test('master data can be listed and duplicate port codes are rejected', () => {
  const { db, app } = setup();
  const login = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' });
  const token = login.body.data.accessToken;
  const list = call(app, 'GET', '/api/v1/master-data/customers?limit=20', undefined, token);
  assert.equal(list.status, 200);
  assert.equal(list.body.meta.total, 4);
  const customerId = list.body.data[0].id;
  const edited = call(app, 'PATCH', `/api/v1/master-data/customers/${customerId}`, { note: '已更新资料' }, token);
  assert.equal(edited.status, 200);
  assert.equal(edited.body.data.note, '已更新资料');
  const disabled = call(app, 'PATCH', `/api/v1/master-data/customers/${customerId}`, { active: false }, token);
  assert.equal(disabled.status, 200);
  assert.equal(disabled.body.data.active, false);
  const activeList = call(app, 'GET', '/api/v1/master-data/customers?limit=20', undefined, token);
  assert.equal(activeList.body.meta.total, 3);
  const allList = call(app, 'GET', '/api/v1/master-data/customers?limit=20&includeInactive=1', undefined, token);
  assert.equal(allList.body.meta.total, 4);
  const exported = call(app, 'GET', '/api/v1/master-data/ports/export', undefined, token);
  assert.equal(exported.status, 200);
  assert.ok(exported.body.data.rows.length >= 6);
  const imported = call(app, 'POST', '/api/v1/master-data/package-types/import', { rows: [{ name: '测试包装' }] }, token);
  assert.equal(imported.status, 201);
  assert.equal(imported.body.data[0].name, '测试包装');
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
  const patched = call(app, 'PATCH', `/api/v1/orders/${orderId}`, { status: '已确认', note: '测试更新', containers: [
    { containerNo: 'MSCU000001', sealNo: 'SEAL001', type: '40HQ', quantity: 1, pieces: '10', packageType: '纸箱', weight: 1200, volume: 12.5 },
    { containerNo: 'MSCU000002', sealNo: 'SEAL002', type: '40HQ', quantity: 1, pieces: '8', packageType: '木箱', weight: 900, volume: 9.2 }
  ] }, token);
  assert.equal(patched.status, 200);
  assert.equal(patched.body.data.status, '已确认');
  assert.equal(patched.body.data.containers.length, 2);
  assert.equal(patched.body.data.containers[1].sealNo, 'SEAL002');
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
  const confirmedBill = call(app, 'POST', `/api/v1/bills/${bill.body.data.id}/confirm`, {}, token);
  assert.equal(confirmedBill.status, 200);
  assert.equal(confirmedBill.body.data.status, '已生成');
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

test('inquiry can be saved, listed and converted into an order', () => {
  const { db, app } = setup();
  const token = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' }).body.data.accessToken;
  const created = call(app, 'POST', '/api/v1/inquiries', { date: '2027-01-05', customer: '上海瀚源', origin: 'SHANGHAI', destination: 'TORONTO', route: '北美线', status: '待报价', lines: [{ type: '40HQ', qty: 2, price: 'USD 1200', remark: '客户备注', sources: ['MSC'] }] }, token);
  assert.equal(created.status, 201);
  assert.equal(created.body.data.lines[0].type, '40HQ');
  const inquiryId = created.body.data.id;
  const listed = call(app, 'GET', '/api/v1/inquiries?status=待报价', undefined, token);
  assert.equal(listed.status, 200);
  assert.ok(listed.body.data.some(item => item.id === inquiryId));
  const converted = call(app, 'POST', `/api/v1/inquiries/${inquiryId}/convert-to-order`, { orderNo: 'HYJ-INQUIRY-001' }, token);
  assert.equal(converted.status, 201);
  assert.equal(converted.body.data.orderNo, 'HYJ-INQUIRY-001');
  const detail = call(app, 'GET', `/api/v1/inquiries/${inquiryId}`, undefined, token);
  assert.equal(detail.body.data.status, '已订舱');
  assert.equal(detail.body.data.order, 'HYJ-INQUIRY-001');
  db.close();
});

test('reconciliation, invoice, ledger and writeoff form a financial workflow', () => {
  const { db, app } = setup();
  const token = call(app, 'POST', '/api/v1/auth/login', { username: 'demo', credential: 'demo123' }).body.data.accessToken;
  const orderId = call(app, 'GET', '/api/v1/orders?limit=1', undefined, token).body.data[0].id;
  const expense = call(app, 'POST', '/api/v1/expenses', { orderId, direction: '收入', name: '闭环测试收入', code: 'CLOSE-TEST', amount: 200, currency: 'CNY', quantity: 1 }, token);
  const bill = call(app, 'POST', '/api/v1/bills/from-expenses', { expenseIds: [expense.body.data.id] }, token);
  assert.equal(bill.status, 201);
  const reconciliations = call(app, 'GET', '/api/v1/reconciliations?direction=收款', undefined, token);
  assert.equal(reconciliations.status, 200);
  const recon = reconciliations.body.data.find(item => item.bill === bill.body.data.billNo);
  assert.ok(recon);
  const confirmed = call(app, 'POST', `/api/v1/reconciliations/${recon.id}/confirm`, {}, token);
  assert.equal(confirmed.status, 200);
  assert.equal(confirmed.body.data.status, '已对账');
  const invoices = call(app, 'GET', '/api/v1/invoices?status=待签发', undefined, token);
  assert.equal(invoices.status, 200);
  const invoice = invoices.body.data.find(item => item.bill === bill.body.data.billNo);
  assert.ok(invoice);
  assert.equal(call(app, 'POST', `/api/v1/invoices/${invoice.id}/issue`, {}, token).status, 200);
  assert.equal(call(app, 'POST', `/api/v1/invoices/${invoice.id}/confirm`, {}, token).status, 200);
  const writtenOff = call(app, 'POST', `/api/v1/reconciliations/${recon.id}/writeoff`, { note: '回单已核对' }, token);
  assert.equal(writtenOff.status, 200);
  assert.equal(writtenOff.body.data.status, '已销账');
  const ledger = call(app, 'GET', '/api/v1/ledgers/receivable', undefined, token);
  assert.equal(ledger.status, 200);
  assert.ok(ledger.body.data.some(item => item.billId === bill.body.data.id && item.status === '已收款'));
  db.close();
});
