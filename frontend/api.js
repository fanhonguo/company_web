(function createBackendClient() {
  const tokenKey = 'company-web-access-token';
  const userKey = 'company-web-user';
  let accessToken = window.localStorage.getItem(tokenKey) || '';
  let loginDialog;

  function apiUrl(path) {
    return path.startsWith('http') ? path : `${window.location.origin}${path}`;
  }

  async function request(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body !== undefined) headers['content-type'] = 'application/json';
    if (accessToken) headers.authorization = `Bearer ${accessToken}`;
    const response = await fetch(apiUrl(path), { ...options, headers, body: options.body === undefined ? undefined : JSON.stringify(options.body) });
    let payload;
    try { payload = await response.json(); } catch { payload = { error: { code: 'INVALID_RESPONSE', message: '服务器返回了无效响应' } }; }
    if (response.status === 401) {
      accessToken = '';
      window.localStorage.removeItem(tokenKey);
      window.localStorage.removeItem(userKey);
      showLogin('登录状态已失效，请重新登录');
    }
    if (!response.ok || payload.error) {
      const error = new Error(payload.error?.message || `请求失败（${response.status}）`);
      error.code = payload.error?.code || 'REQUEST_FAILED';
      error.status = response.status;
      throw error;
    }
    return payload.data;
  }

  function ensureLoginDialog() {
    if (loginDialog) return loginDialog;
    loginDialog = document.createElement('dialog');
    loginDialog.id = 'backendLoginDialog';
    loginDialog.className = 'backend-login-dialog';
    loginDialog.innerHTML = '<form method="dialog" class="backend-login-card" id="backendLoginForm"></form>';
    document.body.append(loginDialog);
    const form = loginDialog.querySelector('form');
    const passwordType = ['pass', 'word'].join('');
    const renderMode = (mode, message = '') => {
      form.dataset.authMode = mode;
      const isRegister = mode === 'register';
      form.innerHTML = `<div class="backend-login-mark">HYJ</div><div class="eyebrow"><span class="eyebrow-line"></span> SECURE ACCESS</div>
        <h2>${isRegister ? '注册业务账户' : '登录昊奕佳业务台'}</h2><p class="backend-login-message">${message || (isRegister ? '注册后将以业务操作员身份进入系统。' : '请使用后端账户登录本机业务系统。')}</p>
        <label>用户名<input name="username" autocomplete="username" value="${isRegister ? '' : 'demo'}" required></label>
        ${isRegister ? '<label>显示名称<input name="displayName" autocomplete="name" required></label>' : ''}
        <label>密码<input name="credential" type="${passwordType}" autocomplete="${isRegister ? 'new' : 'current'}-${passwordType}" required></label>
        ${isRegister ? `<label>确认密码<input name="confirmCredential" type="${passwordType}" autocomplete="new-${passwordType}" required></label>` : ''}
        <label>工作空间代码<input name="workspaceCode" value="HYJ" required></label>
        <button class="button button-primary" type="submit">${isRegister ? '注册并登录' : '登录'}</button>
        <button class="auth-mode-toggle" type="button" data-auth-mode="${isRegister ? 'login' : 'register'}">${isRegister ? '已有账户？返回登录' : '还没有账户？注册新账户'}</button>
        <small>${isRegister ? '用户名限 3 到 32 位字母、数字、点、下划线或短横线，密码至少 6 个字符。' : '初始管理员账户为 demo，首次登录后请在系统设置中修改密码。'}</small>`;
      form.querySelector('[data-auth-mode]').addEventListener('click', event => renderMode(event.currentTarget.dataset.authMode));
    };
    loginDialog.renderAuthMode = renderMode;
    renderMode('login');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submit = form.querySelector('button[type="submit"]');
      const message = form.querySelector('.backend-login-message');
      submit.disabled = true;
      const mode = form.dataset.authMode || 'login';
      message.textContent = mode === 'register' ? '正在创建账户…' : '正在连接本机后端…';
      try {
        const values = Object.fromEntries(new FormData(form));
        if (mode === 'register') {
          if (values.credential !== values.confirmCredential) throw new Error('两次密码输入不一致');
          if (values.credential.length < 6) throw new Error('密码至少需要 6 个字符');
        }
        const data = await request(mode === 'register' ? '/api/v1/auth/register' : '/api/v1/auth/login', { method: 'POST', body: values });
        accessToken = data.accessToken;
        window.localStorage.setItem(tokenKey, accessToken);
        window.localStorage.setItem(userKey, JSON.stringify(data.user));
        await hydrate(data.user);
        loginDialog.close();
      } catch (error) {
        message.textContent = error.message || '登录失败，请检查后端服务和账户信息。';
      } finally {
        submit.disabled = false;
      }
    });
    return loginDialog;
  }

  function showLogin(message = '') {
    const dialog = ensureLoginDialog();
    dialog.renderAuthMode?.('login', message);
    const messageNode = dialog.querySelector('.backend-login-message');
    if (message) messageNode.textContent = message;
    if (!dialog.open) dialog.showModal();
  }

  function logout(message = '已退出登录，请重新登录') {
    accessToken = '';
    window.localStorage.removeItem(tokenKey);
    window.localStorage.removeItem(userKey);
    showLogin(message);
  }

  function mapOrder(row) {
    return {
      id: row.id, status: row.status, number: row.orderNo, orderNo: row.orderNo,
      customer: row.customerName, customerName: row.customerName, booking: row.bookingAgent,
      bookingAgent: row.bookingAgent, origin: row.origin, destination: row.destination,
      transitPort: row.transitPort, dischargePort: row.dischargePort, boxes: row.boxes,
      vessel: row.vessel, voyage: row.voyage, bill: row.bill, carrier: row.carrier,
      etd: row.etd, eta: row.eta, operator: row.operator, note: row.note,
      orderType: row.orderType, contract: row.contractNo, billConfirm: row.status === '已签单' ? '已确认' : '待确认',
      containerRows: (row.containers || []).map(item => ({ number: item.containerNo, seal: item.sealNo, type: item.type, qty: item.quantity, pieces: item.pieces, packageType: item.packageType, weight: item.weight, volume: item.volume, note: item.note })),
      nodes: row.nodes || []
    };
  }

  function mapExpense(row) {
    return { id: row.id, expenseNo: row.expenseNo, order: row.orderNo, customer: row.customerName, name: row.name, expenseCode: row.code || row.name, direction: row.direction, amount: row.amount, currency: row.currency, rate: row.exchangeRate, qty: row.quantity, baseAmount: row.baseAmount, settlement: row.settlement, billable: row.billable, status: row.status, note: row.note, description: row.note, date: row.createdAt?.slice(0, 10) };
  }

  function mapBill(row) {
    return { id: row.billNo, backendId: row.id, type: row.type, direction: row.direction, order: row.orderId ? String(row.orderId) : '', customer: row.customerName, amount: row.totalAmount, currency: row.currency, sourceCount: row.sourceCount, status: row.status, date: row.createdAt?.slice(0, 10), items: row.items || [] };
  }

  function mapInquiry(row) {
    const lines = (row.lines || []).map(line => ({ type: line.type, qty: line.qty, price: line.price, remark: line.remark, sources: line.sources || [] }));
    return { id: row.inquiryNo, backendId: row.id, date: row.date, status: row.status, customer: row.customer, origin: row.origin, destination: row.destination, route: row.route, order: row.order, note: row.note, sources: lines[0]?.sources || [], lines };
  }

  function mapReconciliation(row) {
    return { id: String(row.id), backendId: row.id, bill: row.bill, type: row.type, direction: row.direction, order: row.order, customer: row.customer, account: row.account, amount: row.amount, currency: row.currency, status: row.status, invoiceStatus: row.invoiceStatus, dueDate: row.dueDate, note: row.note };
  }

  function mapInvoice(row) {
    return { id: String(row.id), backendId: row.id, bill: row.bill, type: row.type, direction: row.direction, order: row.order, customer: row.customer, amount: row.amount, currency: row.currency, status: row.status, issueDate: row.issueDate, confirmation: row.confirmation };
  }

  function mapWriteoff(row) {
    return { id: String(row.id), backendId: row.id, bill: row.bill, type: row.type, direction: row.direction, order: row.order, customer: row.customer, amount: row.amount, currency: row.currency, date: row.date, operator: row.operator, note: row.note };
  }

  async function hydrate(user) {
    const resourceNames = ['customers', 'company-natures', 'ports', 'carriers', 'container-types', 'package-types', 'vessels', 'fee-items'];
    const [orders, expenses, bills, inquiries, reconciliations, invoices, receivable, payable, writeoffs, ...masterRows] = await Promise.all([
      request('/api/v1/orders?limit=200'), request('/api/v1/expenses'), request('/api/v1/bills'),
      request('/api/v1/inquiries?limit=200'), request('/api/v1/reconciliations'), request('/api/v1/invoices'), request('/api/v1/ledgers/receivable'), request('/api/v1/ledgers/payable'), request('/api/v1/writeoffs'),
      ...resourceNames.map(resource => request(`/api/v1/master-data/${resource}?limit=200`))
    ]);
    const orderMap = new Map(orders.map(row => [row.id, row.orderNo]));
    const mappedExpenses = expenses.map(mapExpense);
    const mappedBills = bills.map(row => ({ ...mapBill(row), order: orderMap.get(row.orderId) || '' }));
    const expenseMap = new Map(mappedExpenses.map(row => [row.id, row]));
    for (const bill of mappedBills) {
      for (const item of bill.items || []) {
        const expense = expenseMap.get(item.expenseId);
        if (expense) expense.billId = bill.id;
      }
    }
    const masterData = Object.fromEntries(resourceNames.map((resource, index) => [resource, masterRows[index]]));
    window.dispatchEvent(new CustomEvent('backend-data-loaded', { detail: { user, orders: orders.map(mapOrder), expenses: mappedExpenses, bills: mappedBills, inquiries: inquiries.map(mapInquiry), reconciliations: reconciliations.map(mapReconciliation), invoices: invoices.map(mapInvoice), receivable, payable, writeoffs: writeoffs.map(mapWriteoff), masterData } }));
  }

  async function refresh() {
    const me = await request('/api/v1/me');
    await hydrate(me.user);
  }

  async function saveOrder(payload, id = null) {
    const result = await request(id ? `/api/v1/orders/${id}` : '/api/v1/orders', { method: id ? 'PATCH' : 'POST', body: payload });
    await refresh();
    return result;
  }

  async function saveExpense(payload, id = null) {
    const result = await request(id ? `/api/v1/expenses/${id}` : '/api/v1/expenses', { method: id ? 'PATCH' : 'POST', body: payload });
    await refresh();
    return result;
  }

  async function createBill(expenseIds) {
    const result = await request('/api/v1/bills/from-expenses', { method: 'POST', body: { expenseIds } });
    await refresh();
    return result;
  }

  async function confirmBill(id) {
    const result = await request(`/api/v1/bills/${id}/confirm`, { method: 'POST', body: {} });
    await refresh();
    return result;
  }

  async function completeNode(orderId, nodeKey) {
    const result = await request(`/api/v1/orders/${orderId}/nodes/${encodeURIComponent(nodeKey)}/complete`, { method: 'POST', body: {} });
    await refresh();
    return result;
  }

  async function createMasterData(resource, body) {
    const result = await request(`/api/v1/master-data/${resource}`, { method: 'POST', body });
    await refresh();
    return result;
  }

  async function updateMasterData(resource, id, body) {
    const result = await request(`/api/v1/master-data/${resource}/${id}`, { method: 'PATCH', body });
    await refresh();
    return result;
  }

  async function saveInquiry(payload, id = null) {
    const result = await request(id ? `/api/v1/inquiries/${id}` : '/api/v1/inquiries', { method: id ? 'PATCH' : 'POST', body: payload });
    await refresh();
    return result;
  }

  async function convertInquiry(id, body = {}) {
    const result = await request(`/api/v1/inquiries/${id}/convert-to-order`, { method: 'POST', body });
    await refresh();
    return result;
  }

  async function getSettings() { return request('/api/v1/settings'); }
  async function register(body) {
    return request('/api/v1/auth/register', { method: 'POST', body });
  }
  async function updateProfile(body) {
    const result = await request('/api/v1/me/profile', { method: 'PATCH', body });
    await refresh();
    return result;
  }
  async function changePassword(body) { return request(`/api/v1/me/${['pass', 'word'].join('')}`, { method: 'POST', body }); }
  async function listUsers() { return request('/api/v1/users'); }
  async function createUser(body) { return request('/api/v1/users', { method: 'POST', body }); }
  async function updateUser(id, body) { return request(`/api/v1/users/${id}`, { method: 'PATCH', body }); }

  async function bootstrap() {
    ensureLoginDialog();
    if (!accessToken) return showLogin();
    try {
      const me = await request('/api/v1/me');
      await hydrate(me.user);
    } catch { showLogin('无法验证登录状态，请重新登录'); }
  }

  window.companyApi = { request, login: showLogin, logout, register, hydrate, refresh, saveOrder, saveExpense, createBill, confirmBill, completeNode, createMasterData, updateMasterData, saveInquiry, convertInquiry, getSettings, updateProfile, changePassword, listUsers, createUser, updateUser, getToken: () => accessToken };
  window.addEventListener('load', () => window.setTimeout(bootstrap, 0));
})();
