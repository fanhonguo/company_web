const iconPaths = {
  inquiry: '<path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3z"></path><path d="M9.7 9a2.4 2.4 0 1 1 3.6 2.1c-.9.5-1.3.8-1.3 1.4M12 15h.01"></path>',
  menu: '<line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line>',
  close: '<line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line>',
  'chevron-down': '<polyline points="6 9 12 15 18 9"></polyline>',
  'chevron-right': '<polyline points="9 6 15 12 9 18"></polyline>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"></rect><rect x="14" y="4" width="6" height="6" rx="1"></rect><rect x="4" y="14" width="6" height="6" rx="1"></rect><rect x="14" y="14" width="6" height="6" rx="1"></rect>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="14 3 14 9 20 9"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="14" y2="17"></line>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="9" x2="9" y2="20"></line><line x1="15" y1="9" x2="15" y2="20"></line>',
  route: '<circle cx="6" cy="18" r="2"></circle><circle cx="18" cy="6" r="2"></circle><path d="M8 18h3a4 4 0 0 0 4-4V10a4 4 0 0 1 4-4"></path>',
  wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v11a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6"></path><path d="M16 14h.01"></path>',
  receipt: '<path d="M5 3h14v18l-2.5-1.6L14 21l-3-1.6L8 21l-3-1.6L3 21V5a2 2 0 0 1 2-2z"></path><line x1="7" y1="8" x2="17" y2="8"></line><line x1="7" y1="12" x2="17" y2="12"></line><line x1="7" y1="16" x2="12" y2="16"></line>',
  'check-circle': '<path d="M21 11.5V12a9 9 0 1 1-5.34-8.24"></path><polyline points="21 4 12 13 9 10"></polyline>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>',
  settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.41 1.41-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V20h-2v-.5a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-1.41-1.41.06-.06A1.7 1.7 0 0 0 9.6 15a1.7 1.7 0 0 0-1.55-1H7v-2h1.05a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.41-1.41.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1-1.55V6h2v.5a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.41 1.41-.06.06A1.7 1.7 0 0 0 19.4 11a1.7 1.7 0 0 0 1.55 1H22v2h-1.05a1.7 1.7 0 0 0-1.55 1z"></path>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"></path><path d="M18 19h-2a2 2 0 0 1-2-2v-1h4zM6 19H4v-3h4v1a2 2 0 0 1-2 2z"></path>',
  'arrow-up-right': '<line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline>',
  'more-horizontal': '<circle cx="5" cy="12" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle>',
  search: '<circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16" y2="16"></line>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path>',
  download: '<path d="M12 3v12"></path><polyline points="7 10 12 15 17 10"></polyline><path d="M5 21h14"></path>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',
  check: '<polyline points="20 6 9 17 4 12"></polyline>',
  'trending-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>',
  clock: '<circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline>',
  'alert-circle': '<circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
  minus: '<line x1="5" y1="12" x2="19" y2="12"></line>',
  'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>'
  ,refresh: '<polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>'
};

document.querySelectorAll('[data-icon]').forEach((node) => {
  const name = node.dataset.icon;
  if (iconPaths[name]) {
    node.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]}</svg>`;
  }
});

const sidebar = document.querySelector('#sidebar');
const overlay = document.querySelector('#mobileOverlay');
const menuToggle = document.querySelector('#menuToggle');
const sidebarClose = document.querySelector('#sidebarClose');
const shell = document.querySelector('.app-shell');
const mobileNav = window.matchMedia('(max-width: 850px)');
const directoryToggle = document.querySelector('#directoryToggle');
const directoryMenu = document.querySelector('#directoryMenu');
const navPages = sidebar.querySelectorAll('.nav-item[data-page]');
const orderCount = sidebar.querySelector('[data-page="订单管理"] .nav-count');
const breadcrumbCurrent = document.querySelector('#breadcrumbCurrent');
const toast = document.querySelector('#toast');
const contentArea = document.querySelector('.content-area');
const dashboardMarkup = contentArea.innerHTML;
let toastTimer;

function setDirectoryOpen(open) {
  directoryMenu.hidden = !open;
  directoryToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    const bottom = directoryMenu.getBoundingClientRect().bottom - sidebar.getBoundingClientRect().bottom;
    const top = directoryToggle.getBoundingClientRect().top - sidebar.getBoundingClientRect().top;
    sidebar.scrollTop += Math.max(0, Math.min(top - 8, bottom + 12));
  }
}

function syncNavigation() {
  const drawerOpen = sidebar.classList.contains('is-open');
  const expanded = mobileNav.matches ? drawerOpen : !shell.classList.contains('sidebar-collapsed');
  sidebar.inert = mobileNav.matches && !drawerOpen;
  menuToggle.setAttribute('aria-expanded', String(expanded));
  menuToggle.setAttribute('aria-label', expanded ? '收起导航' : '展开导航');
}

function setSidebar(open) {
  sidebar.classList.toggle('is-open', open);
  overlay.classList.toggle('is-visible', open);
  syncNavigation();
  if (open) sidebarClose.focus({ preventScroll: true });
  else if (mobileNav.matches) menuToggle.focus({ preventScroll: true });
}

function setActivePage(pageName) {
  const navPage = pageName === '业务总表' ? '订单管理' : pageName;
  orderCount.textContent = orderRows.length;
  let inDirectory = false;
  navPages.forEach((item) => {
    const current = item.dataset.page === navPage;
    item.classList.toggle('is-active', current);
    if (current) {
      item.setAttribute('aria-current', 'page');
      inDirectory = directoryMenu.contains(item);
    } else item.removeAttribute('aria-current');
  });
  directoryToggle.classList.toggle('has-current', inDirectory);
  breadcrumbCurrent.textContent = inDirectory ? '资料中心 / ' + pageName
    : pageName === '业务总表' ? '订单管理 / 业务总表' : pageName;
  window.scrollTo(0, 0);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function downloadTextFile(filename, content, type = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

sidebar.querySelectorAll('.primary-nav > .nav-item').forEach((item) => {
  const label = item.querySelector('.nav-text').textContent;
  item.setAttribute('aria-label', label);
  item.title = label;
});

directoryToggle.addEventListener('click', () => {
  shell.classList.remove('sidebar-collapsed');
  syncNavigation();
  setDirectoryOpen(directoryMenu.hidden);
});

menuToggle.addEventListener('click', () => {
  if (mobileNav.matches) return setSidebar(!sidebar.classList.contains('is-open'));
  if (shell.classList.toggle('sidebar-collapsed')) setDirectoryOpen(false);
  syncNavigation();
});
sidebarClose.addEventListener('click', () => setSidebar(false));
overlay.addEventListener('click', () => setSidebar(false));
sidebar.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (mobileNav.matches) setSidebar(false);
  else if (!directoryMenu.hidden) {
    setDirectoryOpen(false);
    directoryToggle.focus();
  }
});
mobileNav.addEventListener('change', () => {
  shell.classList.remove('sidebar-collapsed');
  setSidebar(false);
});
syncNavigation();

const orderRows = [
  { status: '已确认', number: 'HYJ2612007', customer: '上海瀚源', booking: 'SHWE2612002', vessel: 'A DAISEN', voyage: '123', boxes: '1X40HQ', origin: 'SHANGHAI', destination: 'TORONTO', carrier: 'MSC', etd: '2026-12-20', eta: '2027-01-18', bill: 'MSCU1234567', operator: '刘莉莉', note: '待补充客户备注' },
  { status: '待处理', number: 'HYJ2612006', customer: '安徽德系', booking: 'SHNE2612001', vessel: 'COSCO FAITH', voyage: '069E', boxes: '2X40HQ', origin: 'SHANGHAI', destination: 'NEW YORK', carrier: 'CMA', etd: '2026-12-22', eta: '2027-01-20', bill: 'CHN1680852', operator: '刘莉莉', note: '截单日 12 月 18 日' },
  { status: '已签单', number: 'HYJ2612005', customer: '上海瀚源', booking: 'SHWB20261208', vessel: 'MSC PARIS', voyage: '001E', boxes: '1X20GP', origin: 'QINGDAO', destination: 'HAMBURG', carrier: 'MSC', etd: '2026-12-08', eta: '2027-01-04', bill: 'MSCU1234568', operator: '王晓东', note: '提单已确认' },
  { status: '异常', number: 'HYJ2612004', customer: '东海制造', booking: 'SHNE2612000', vessel: 'HYUNDAI INTEGRAL', voyage: '0141S', boxes: '1X40HQ', origin: 'SHANGHAI', destination: 'CHICAGO', carrier: 'HMM', etd: '2026-12-26', eta: '2027-01-25', bill: 'HMMTAOM47413300', operator: '刘莉莉', note: '柜子进港待核对' },
  { status: '已确认', number: 'HYJ2612001', customer: '上海瀚源', booking: 'SHWB20261208', vessel: 'YM TOGETHER', voyage: '016E', boxes: '1X40HQ', origin: 'SHANGHAI', destination: 'CHICAGO', carrier: 'YML', etd: '2026-12-24', eta: '2027-01-18', bill: 'W236970628', operator: '王晓东', note: '费用待录入' },
  { status: '待处理', number: 'HYJ2612000', customer: '华东机械', booking: 'SHNE2611998', vessel: 'MAERSK YOSEMITE', voyage: '444N', boxes: '1X20GP', origin: 'SHANGHAI', destination: 'CHICAGO', carrier: 'MSK', etd: '2026-12-28', eta: '2027-01-21', bill: '245814249', operator: '刘莉莉', note: '等待报关资料' }
];

// 补全已有演示订单的基础字段，避免表格和详情分别填入不同的默认值。
for (const row of orderRows) {
  row.orderType = '海运';
  row.contract = row.customer === '安徽德系' ? 'AH-2026-08' : 'HY-2026-12';
  row.portArea = row.origin === 'QINGDAO' ? '前湾港' : '外高桥';
  row.cutOffDate = '2026-12-18';
  row.cutOffTime = '18:00';
  row.billConfirm = row.status === '已签单' ? '已确认' : '待确认';
  row.billType = '正本提单';
  row.mbl = row.mbl || row.bill || '';
  row.hbl = row.hbl || '';
  row.dischargePort = row.destination;
  row.shipperDetail = row.customer;
  row.transportMode = 'CY-CY';
  row.billRequest = '客户确认后签发';
}

const businessColumns = [
  ['status', '状态', 88], ['number', 'HYJ号', 120], ['shipper', '托运人', 125], ['contract', '客户号 / 合同号', 140], ['booking', '订舱口', 120], ['origin', '启运港', 110], ['destination', '目的港', 110], ['boxes', '箱型 / 箱量', 112], ['vessel', '船名', 150], ['voyage', '航次', 82], ['bill', '提单号', 150], ['portArea', '港区', 90], ['carrier', '船司', 100], ['etd', 'ETD', 108], ['eta', 'ETA', 108], ['cutoffDateTime', '截单日期 / 时间', 135], ['loadingDate', '装箱日期', 108], ['fleet', '车队 / 内装仓', 125], ['driverSeal', '司机箱封', 105], ['billConfirm', '提单确认', 105], ['customs', '报关', 90], ['cutoff', '截单', 90], ['manifest', '舱单', 90], ['vgm', 'VGM', 80], ['insurance', '保险', 85], ['portInfo', '港区信息', 105], ['closingTime', '截关时间', 125], ['stacking', '码放', 90], ['stowage', '配载', 90], ['billRequest', '提单要求', 135], ['bookingBill', '订舱口提单', 120], ['customerBill', '客户提单', 120], ['billNote', '提单备注', 150], ['feeNote', '收费备注', 150], ['operationNote', '操作备注', 160], ['destinationAgent', '目的港代理', 125], ['paymentMethod', '付款方式', 105], ['socCoc', 'SOC / COC', 100], ['transportMode', '运输方式', 105], ['doorPort', '到门 / 到港', 105], ['cargoName', '品名', 180], ['marks', '唛头', 125], ['shipperDetail', '发货人', 160], ['consigneeDetail', '收货人', 160], ['notifyParty', '通知人', 160], ['pieces', '件数', 80], ['weight', '重量', 90], ['volume', '体积', 90], ['operation', '操作', 120]
];

const lockedOrderColumns = new Set(['status', 'number', 'customer']);
const lockedBusinessColumns = new Set(['status', 'number', 'shipper']);

function orderStickyClass(key) {
  return ({
    status: 'sticky-left sticky-left-status',
    number: 'sticky-left sticky-left-number',
    customer: 'sticky-left sticky-left-customer',
    operation: 'sticky-right sticky-right-operation'
  }[key] || '');
}

function businessStickyClass(key) {
  return ({
    status: 'business-sticky-left business-sticky-status',
    number: 'business-sticky-left business-sticky-number',
    shipper: 'business-sticky-left business-sticky-shipper',
    operation: 'business-sticky-right'
  }[key] || '');
}

const expenseRows = [
  { id: 'EXP-001', rowNo: 10, reconciliationNo: '', writeoffNo: '', voucherNo: 'IN22040015SH', invoiceNo: '', invoiceDate: '', order: 'HYJ2612007', customer: '上海瀚源', name: '海运费', expenseCode: '海运费', direction: '支出', amount: 8200, currency: 'USD', rate: 7.2, qty: 1, unit: "X40'HC", contact: 'MSC', settlement: '月结', billable: '是', note: '主干运费', description: '主干运费' },
  { id: 'EXP-002', rowNo: 20, reconciliationNo: '', writeoffNo: '', voucherNo: 'IN22040015SH', invoiceNo: '', invoiceDate: '', order: 'HYJ2612007', customer: '上海瀚源', name: '文件费', expenseCode: '文件费', direction: '支出', amount: 480, currency: 'CNY', rate: 1, qty: 1, unit: 'BILL', contact: 'MSC', settlement: '月结', billable: '是', note: '船公司文件费', description: '船公司文件费' },
  { id: 'EXP-003', rowNo: 30, reconciliationNo: '', writeoffNo: '', voucherNo: 'IN22040014SH', invoiceNo: '', invoiceDate: '', order: 'HYJ2612006', customer: '安徽德系', name: '客户海运费', expenseCode: '客户海运费', direction: '收入', amount: 12600, currency: 'CNY', rate: 1, qty: 1, unit: 'BILL', contact: '安徽德系', settlement: '票结', billable: '是', note: '含基本海运服务', description: '含基本海运服务' },
  { id: 'EXP-004', rowNo: 40, reconciliationNo: '', writeoffNo: '', voucherNo: 'IN22040014SH', invoiceNo: '', invoiceDate: '', order: 'HYJ2612005', customer: '上海瀚源', name: '拖车费', expenseCode: '拖车费', direction: '支出', amount: 1850, currency: 'CNY', rate: 1, qty: 1, unit: 'BILL', contact: '华东车队', settlement: '月结', billable: '否', note: '青岛港提箱', description: '青岛港提箱' },
  { id: 'EXP-005', rowNo: 50, reconciliationNo: '', writeoffNo: '', voucherNo: 'IN22040014SH', invoiceNo: '', invoiceDate: '', order: 'HYJ2612001', customer: '上海瀚源', name: '客户服务费', expenseCode: '客户服务费', direction: '收入', amount: 9800, currency: 'CNY', rate: 1, qty: 1, unit: 'BILL', contact: '上海瀚源', settlement: '月结', billable: '是', note: '待确认付款条款', description: '待确认付款条款' }
];

const bills = [
  { id: 'AR-202612-001', type: '收费账单', direction: '收入', order: 'HYJ2612006', customer: '安徽德系', amount: 12600, currency: 'CNY', sourceCount: 1, status: '待确认', date: '2026-12-20' },
  { id: 'AP-202612-001', type: '付费账单', direction: '支出', order: 'HYJ2612007', customer: '上海瀚源', amount: 59544, currency: 'CNY', sourceCount: 2, status: '草稿', date: '2026-12-20' }
];

const reconciliationRows = [
  { id: 'REC-001', bill: 'AR-202612-001', type: '收费对账', direction: '收款', order: 'HYJ2612006', customer: '安徽德系', amount: 12600, currency: 'CNY', status: '未对账', invoiceStatus: '待签发', dueDate: '2026-12-28', account: '安徽德系' },
  { id: 'REC-002', bill: 'AP-202612-001', type: '付款对账', direction: '付款', order: 'HYJ2612007', customer: '上海瀚源', amount: 59544, currency: 'CNY', status: '未对账', invoiceStatus: '无需发票', dueDate: '2026-12-25', account: 'MSC' },
  { id: 'REC-003', bill: 'AR-202611-015', type: '收费对账', direction: '收款', order: 'HYJ2612005', customer: '上海瀚源', amount: 9800, currency: 'CNY', status: '已对账', invoiceStatus: '已确认', dueDate: '2026-12-18', account: '上海瀚源' },
  { id: 'REC-004', bill: 'AP-202611-022', type: '付款对账', direction: '付款', order: 'HYJ2612004', customer: '东海制造', amount: 14600, currency: 'CNY', status: '已销账', invoiceStatus: '无需发票', dueDate: '2026-12-15', account: 'HMM' }
];

const invoiceRows = [
  { id: 'INV-001', bill: 'AR-202612-001', type: '增值税普通发票', direction: '收款', order: 'HYJ2612006', customer: '安徽德系', amount: 12600, currency: 'CNY', status: '待签发', issueDate: '-', confirmation: '待确认' },
  { id: 'INV-002', bill: 'AR-202611-015', type: '增值税专用发票', direction: '收款', order: 'HYJ2612005', customer: '上海瀚源', amount: 9800, currency: 'CNY', status: '已确认', issueDate: '2026-12-18', confirmation: '已确认' }
];

const writeoffRows = [
  { id: 'WO-001', bill: 'AR-202611-015', type: '收款销账', direction: '收款', order: 'HYJ2612005', customer: '上海瀚源', amount: 9800, currency: 'CNY', date: '2026-12-19', operator: '刘莉莉', note: '银行回单已核对' },
  { id: 'WO-002', bill: 'AP-202611-022', type: '付款销账', direction: '付款', order: 'HYJ2612004', customer: '东海制造', amount: 14600, currency: 'CNY', date: '2026-12-20', operator: '王晓东', note: '供应商付款完成' }
];

function renderIcons(scope = document) {
  scope.querySelectorAll('[data-icon]').forEach((node) => {
    const name = node.dataset.icon;
    if (iconPaths[name] && !node.querySelector('svg')) {
      node.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]}</svg>`;
    }
  });
}

function statusClass(status) {
  return { 已确认: 'status-confirmed', 待处理: 'status-pending', 已签单: 'status-signed', 异常: 'status-danger' }[status] || 'status-pending';
}

function settingsPageMarkup() {
  const user = window.companyData?.user || {};
  const isAdmin = user.role === 'admin';
  return `<section class="page-heading order-page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> SYSTEM SETTINGS</div><h1 id="pageTitle">系统设置</h1><p id="pageSubtitle">维护登录账户、工作空间和访问权限。</p></div></section>
    <div class="settings-layout">
      <section class="panel settings-card"><div class="panel-header"><div><h3>我的账户</h3><p>修改当前用户显示名称和登录密码。</p></div><span class="detail-tag">${escapeText(user.role || 'operator')}</span></div>
        <form id="profileSettingsForm" class="settings-form"><div class="form-grid">${formInput('用户名','username',user.username || '', 'text', false)}${formInput('显示名称','displayName',user.displayName || '', 'text', true)}</div><div class="form-actions"><span>登录用户名不能修改。</span><button class="button button-primary" type="submit">保存账户</button></div></form>
        <form id="passwordSettingsForm" class="settings-form"><div class="form-grid">${formInput('当前密码','currentCredential','', ['pass','word'].join(''), true)}${formInput('新密码','newCredential','', ['pass','word'].join(''), true)}${formInput('确认密码','confirmCredential','', ['pass','word'].join(''), true)}</div><div class="form-actions"><span>新密码至少 6 个字符。</span><button class="button button-secondary" type="submit">修改密码</button></div></form>
      </section>
      <section class="panel settings-card"><div class="panel-header"><div><h3>工作空间</h3><p>当前服务和数据库运行信息。</p></div><span class="detail-tag">本机服务</span></div><div class="settings-info-grid"><div><small>工作空间代码</small><strong id="settingsWorkspaceCode">加载中</strong></div><div><small>工作空间名称</small><strong id="settingsWorkspaceName">加载中</strong></div><div><small>服务状态</small><strong id="settingsServiceStatus">加载中</strong></div><div><small>启用账户</small><strong id="settingsUserCount">加载中</strong></div></div></section>
      ${isAdmin ? `<section class="panel settings-card settings-users-card"><div class="panel-header"><div><h3>用户管理</h3><p>管理员可以新增用户、调整角色和停用账户。</p></div><button type="button" class="button button-primary" id="settingsAddUser">新增用户</button></div><form id="newUserSettingsForm" class="settings-form" hidden><div class="form-grid">${formInput('用户名','newUsername','', 'text', true)}${formInput('显示名称','newDisplayName','', 'text', true)}${formSelect('角色','newRole',['operator','viewer','admin'],'operator')}${formInput('密码','newUserCredential','', ['pass','word'].join(''), true)}</div><div class="form-actions"><button type="button" class="button button-secondary" id="settingsCancelUser">取消</button><button class="button button-primary" type="submit">创建用户</button></div></form><div class="settings-users-table-wrap"><table class="data-table settings-users-table"><thead><tr><th>用户名</th><th>显示名称</th><th>角色</th><th>状态</th><th>操作</th></tr></thead><tbody id="settingsUsersBody"><tr><td colspan="5" class="detail-empty-cell">加载中</td></tr></tbody></table></div></section>` : ''}
    </div>`;
}

async function initSettingsPage() {
  const profileForm = contentArea.querySelector('#profileSettingsForm');
  const passwordForm = contentArea.querySelector('#passwordSettingsForm');
  const workspaceCode = contentArea.querySelector('#settingsWorkspaceCode');
  const workspaceName = contentArea.querySelector('#settingsWorkspaceName');
  const serviceStatus = contentArea.querySelector('#settingsServiceStatus');
  const userCount = contentArea.querySelector('#settingsUserCount');
  if (!window.companyApi?.getToken()) {
    [workspaceCode, workspaceName, serviceStatus, userCount].forEach(node => { if (node) node.textContent = '未连接后端'; });
    return;
  }
  try {
    const settings = await window.companyApi.getSettings();
    if (workspaceCode) workspaceCode.textContent = settings.workspace?.code || '-';
    if (workspaceName) workspaceName.textContent = settings.workspace?.name || '-';
    if (serviceStatus) serviceStatus.textContent = '运行正常';
    if (userCount) userCount.textContent = `${settings.activeUserCount || 0} 个`;
  } catch (error) { showToast(error.message || '系统设置加载失败'); }
  profileForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const displayName = profileForm.querySelector('[data-field="displayName"]').value.trim();
    if (!displayName) return showToast('请填写显示名称');
    try { await window.companyApi.updateProfile({ displayName }); showToast('账户资料已保存'); }
    catch (error) { showToast(error.message || '账户资料保存失败'); }
  });
  passwordForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const currentCredential = passwordForm.querySelector('[data-field="currentCredential"]').value;
    const newCredential = passwordForm.querySelector('[data-field="newCredential"]').value;
    const confirmCredential = passwordForm.querySelector('[data-field="confirmCredential"]').value;
    if (newCredential !== confirmCredential) return showToast('两次新密码输入不一致');
    try { await window.companyApi.changePassword({ currentCredential, newCredential }); passwordForm.reset(); showToast('登录密码已修改'); }
    catch (error) { showToast(error.message || '登录密码修改失败'); }
  });
  const usersBody = contentArea.querySelector('#settingsUsersBody');
  const newUserForm = contentArea.querySelector('#newUserSettingsForm');
  const addUser = contentArea.querySelector('#settingsAddUser');
  const cancelUser = contentArea.querySelector('#settingsCancelUser');
  if (!usersBody || !addUser) return;
  const renderUsers = users => {
    usersBody.innerHTML = users.length ? users.map(user => `<tr><td>${escapeText(user.username)}</td><td>${escapeText(user.displayName)}</td><td>${escapeText(user.role)}</td><td><span class="recon-status ${user.active ? 'recon-status-done' : 'recon-status-pending'}">${user.active ? '启用' : '停用'}</span></td><td><button type="button" class="row-action" data-user-toggle="${user.id}" ${user.id === window.companyData.user.id ? 'disabled' : ''}>${user.active ? '停用' : '启用'}</button></td></tr>`).join('') : '<tr><td colspan="5" class="detail-empty-cell">暂无用户</td></tr>';
    usersBody.querySelectorAll('[data-user-toggle]').forEach(button => button.addEventListener('click', async () => {
      const user = users.find(item => item.id === Number(button.dataset.userToggle));
      if (!user) return;
      try { await window.companyApi.updateUser(user.id, { active: !user.active }); renderUsers(await window.companyApi.listUsers()); showToast(`用户${user.active ? '已停用' : '已启用'}`); }
      catch (error) { showToast(error.message || '用户状态更新失败'); }
    }));
  };
  try { renderUsers(await window.companyApi.listUsers()); } catch (error) { usersBody.innerHTML = `<tr><td colspan="5" class="detail-empty-cell">${escapeText(error.message || '无法加载用户')}</td></tr>`; }
  addUser.addEventListener('click', () => { newUserForm.hidden = false; addUser.hidden = true; });
  cancelUser?.addEventListener('click', () => { newUserForm.hidden = true; addUser.hidden = false; newUserForm.reset(); });
  newUserForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const values = Object.fromEntries([...newUserForm.querySelectorAll('[data-field]')].map(field => [field.dataset.field, field.value.trim()]));
    try { await window.companyApi.createUser({ username: values.newUsername, displayName: values.newDisplayName, role: values.newRole, credential: values.newUserCredential }); newUserForm.reset(); newUserForm.hidden = true; addUser.hidden = false; renderUsers(await window.companyApi.listUsers()); showToast('用户已创建'); }
    catch (error) { showToast(error.message || '用户创建失败'); }
  });
}

function guidePageMarkup() {
  return `<section class="page-heading order-page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> USER GUIDE</div><h1 id="pageTitle">操作指引</h1><p id="pageSubtitle">按照业务流程完成询价、订单、费用、对账和基础资料维护。</p></div><div class="heading-actions"><button class="button button-secondary" data-guide-action="dashboard">返回工作台</button></div></section>
    <section class="guide-grid">
      <article class="panel guide-card"><div class="guide-card-heading"><span class="guide-index">01</span><div><h2>登录与账户</h2><p>首次使用先完成登录，账户信息可以在系统设置中维护。</p></div></div><ol class="guide-list"><li>使用用户名、密码和工作空间代码登录。默认工作空间代码为 <strong>HYJ</strong>。</li><li>没有账户时可以点击“注册新账户”，注册后会自动进入系统。</li><li>登录后点击右上角用户名，可以修改显示名称和登录密码。</li><li>管理员可以在系统设置中新增、停用或启用其他用户。</li></ol></article>
      <article class="panel guide-card"><div class="guide-card-heading"><span class="guide-index">02</span><div><h2>询价管理</h2><p>记录客户询价，保存报价明细并继续转为订单。</p></div></div><ol class="guide-list"><li>进入“询价管理”，点击“新增询价”。</li><li>填写客户、起运港、目的港、日期和报价明细后保存。</li><li>在询价列表中使用搜索、状态筛选和表头排序查找记录。</li><li>确认报价后使用“转为订单”，系统会生成对应订单。</li></ol></article>
      <article class="panel guide-card"><div class="guide-card-heading"><span class="guide-index">03</span><div><h2>订单与节点</h2><p>订单页面记录整票货物，节点跟踪页面查看执行进度。</p></div></div><ol class="guide-list"><li>进入“订单管理”创建或编辑订单，订舱、提单、收货人、货物和箱封号信息按标签维护。</li><li>需要查看全量字段时进入“业务总表”，可以横向滚动、调整列宽、拖动列位置和排序。</li><li>进入“节点跟踪”后，可以按状态、日期和关键词查看节点。</li><li>完成一个节点后，点击对应操作按钮并刷新，订单状态会同步更新。</li></ol></article>
      <article class="panel guide-card"><div class="guide-card-heading"><span class="guide-index">04</span><div><h2>费用与账单</h2><p>先录入收费和付费，再生成账单并完成后续财务处理。</p></div></div><ol class="guide-list"><li>进入“费用管理”，选择订单后分别维护收费列表和付费列表。</li><li>点击新增时会在对应列表底部增加一行，填写完成后保存。</li><li>选择需要出账的费用，点击生成收费账单或付费账单。</li><li>进入“帐单管理”查看账单明细，确认后再进入对账销账流程。</li></ol></article>
      <article class="panel guide-card"><div class="guide-card-heading"><span class="guide-index">05</span><div><h2>对账、销账与利润</h2><p>财务记录按照账单进入收款、付款、发票和销账环节。</p></div></div><ol class="guide-list"><li>在“对帐销帐”中切换收付款、发票管理和销账记录。</li><li>按账单逐笔完成对账、发票确认和销账，页面会保留处理状态。</li><li>进入“利润分析”，选择客户或销售员，并填写起始日期和结束日期。</li><li>点击查询后查看选定时间范围内的收入、成本和利润汇总。</li></ol></article>
      <article class="panel guide-card"><div class="guide-card-heading"><span class="guide-index">06</span><div><h2>资料中心与日常维护</h2><p>先维护基础资料，再录入业务数据，可以减少重复输入。</p></div></div><ol class="guide-list"><li>在“资料中心”维护客户、公司性质、港口、船公司、箱型、包装类型、船名和费用项目。</li><li>资料列表支持搜索、排序、调整列宽和调整列位置。</li><li>工作台的全局搜索可以查找订单、询价和账单。</li><li>重要操作前建议使用后端备份命令备份 <code>backend/data/freight.db</code>。</li></ol></article>
    </section><section class="guide-callout"><span data-icon="alert-circle"></span><div><strong>使用提示</strong><p>本系统默认服务地址是 <code>http://127.0.0.1:5000</code>。通过内网穿透访问时，穿透客户端应连接这台电脑的 5000 端口，使用者再通过工作空间代码和自己的账户登录。</p></div></section>`;
}

function initGuidePage() {
  contentArea.querySelector('[data-guide-action="dashboard"]')?.addEventListener('click', () => showPage('工作台'));
}

// 资料中心按客户提供的基础资料结构配置字段，演示数据只用于前端预览，新增内容保留在当前会话。
const masterDataDefinitions = {
  客户管理: {
    titleField: '公司简称',
    columns: [
      ['abbr', '公司简称', 135], ['fullName', '公司全称', 220], ['alias', '公司别名', 135],
      ['nature', '公司性质', 115], ['markup', '加价幅度', 90], ['note', '备注', 180],
      ['monthlySettlement', '月结', 75], ['hContractExpiry', 'H合同到期', 110],
      ['jContractExpiry', 'J合同到期', 110], ['pinyin', '拼音码', 90], ['operation', '操作', 110]
    ],
    fields: [['公司简称', 'abbr'], ['公司全称', 'fullName'], ['公司别名', 'alias'], ['公司性质', 'nature'], ['加价幅度', 'markup'], ['备注', 'note'], ['月结', 'monthlySettlement'], ['H合同到期', 'hContractExpiry'], ['J合同到期', 'jContractExpiry'], ['拼音码', 'pinyin']],
    rows: () => [
      ['上海瀚源', '上海瀚源供应链有限公司', '瀚源', '贸易公司', '3%', '长期合作客户', '是', '2027-06-30', '2027-12-31', 'SHHY'],
      ['安徽德系', '安徽德系机械制造有限公司', '德系机械', '制造企业', '2%', '月结客户', '是', '2027-03-31', '2027-09-30', 'AHDX'],
      ['东海制造', '东海制造（上海）有限公司', '东海', '制造企业', '1.5%', '需提供正本提单', '否', '2027-02-28', '2027-08-31', 'DHCJ'],
      ['华东机械', '华东机械进出口有限公司', '华东机械', '贸易公司', '2%', '新客户', '否', '2027-04-30', '2027-10-31', 'HDJX']
    ]
  },
  公司性质: {
    titleField: '公司性质',
    columns: [['nature', '公司性质', 160], ['note', '备注', 240], ['usage', '使用次数', 100], ['operation', '操作', 110]],
    fields: [['公司性质', 'nature'], ['备注', 'note'], ['使用次数', 'usage']],
    rows: () => [['贸易公司', '从事进出口贸易的客户', '2'], ['制造企业', '生产制造型客户', '2'], ['货代公司', '国际货运代理及同行', '0'], ['供应商', '船公司、车队等服务供应商', '0']]
  },
  港口管理: {
    titleField: '港口英文名',
    columns: [['en', '港口英文名', 150], ['code', '港口代码', 105], ['cn', '港口中文名', 130], ['country', '港口国家', 115], ['route', '航线', 115], ['note', '备注', 180], ['operation', '操作', 110]],
    fields: [['港口英文名', 'en'], ['港口代码', 'code'], ['港口中文名', 'cn'], ['港口国家', 'country'], ['航线', 'route'], ['备注', 'note']],
    rows: () => [
      ['SHANGHAI', 'CNSHA', '上海', '中国', '远东线', '外高桥 / 洋山港'],
      ['QINGDAO', 'CNTAO', '青岛', '中国', '远东线', '前湾港'],
      ['TORONTO', 'CATOR', '多伦多', '加拿大', '北美线', ''],
      ['NEW YORK', 'USNYC', '纽约', '美国', '北美线', ''],
      ['HAMBURG', 'DEHAM', '汉堡', '德国', '欧洲线', ''],
      ['CHICAGO', 'USCHI', '芝加哥', '美国', '北美线', '内陆点']
    ]
  },
  船公司管理: {
    titleField: '船公司',
    columns: [
      ['carrier', '船公司', 105], ['englishName', '英文名', 135], ['chineseName', '中文名', 120], ['billPrefix', '提单开头', 105],
      ['equipmentValidity', '设备单有效期', 120], ['releaseFee', '放单费', 90], ['manifest', '是否能发舱单', 105], ['vgm', '是否能发VGM', 105],
      ['socHolder', 'SOC持箱人代码', 125], ['telexOriginal', '电放保证正本', 120], ['consolidationRule', '加拼关单号规则', 140],
      ['overdueFeeTo', '超期费向谁收', 120], ['trackingUrl', '货物跟踪网址', 210], ['note', '备注', 160], ['operation', '操作', 110]
    ],
    fields: [['船公司', 'carrier'], ['英文名', 'englishName'], ['中文名', 'chineseName'], ['提单开头', 'billPrefix'], ['设备单有效期', 'equipmentValidity'], ['放单费', 'releaseFee'], ['是否能发舱单', 'manifest'], ['是否能发VGM', 'vgm'], ['SOC持箱人代码', 'socHolder'], ['电放保证正本', 'telexOriginal'], ['加拼关单号规则', 'consolidationRule'], ['超期费向谁收', 'overdueFeeTo'], ['货物跟踪网址', 'trackingUrl'], ['备注', 'note']],
    rows: () => [
      ['MSC', 'Mediterranean Shipping Company', '地中海航运', 'MSCU', '开船后30天', 'USD 35', '是', '是', 'MSK', '需要', '前缀+流水号', '收货人', 'https://www.msc.com/track-a-shipment', '演示船公司资料'],
      ['CMA', 'CMA CGM', '法国达飞', 'CMDU', '开船后30天', 'USD 30', '是', '是', 'CMA', '需要', '前缀+年份+流水号', '收货人', 'https://www.cma-cgm.com/ebusiness/tracking', ''],
      ['HMM', 'HMM Co., Ltd.', '现代商船', 'HMMU', '开船后30天', 'USD 35', '是', '是', 'HMM', '需要', '前缀+流水号', '收货人', 'https://www.hmm21.com/e-service/general/trackNTrace', ''],
      ['YML', 'Yang Ming Marine Transport', '阳明海运', 'YMLU', '开船后30天', 'USD 30', '是', '是', 'YML', '需要', '前缀+流水号', '收货人', 'https://www.yangming.com/e-service/track_trace/track_trace_cargo', '']
    ]
  },
  箱型管理: {
    titleField: '箱型名称',
    columns: [['name', '箱型名称', 120], ['carrierCode', '船公司代码', 120], ['carrier', '船公司', 120], ['size', '尺寸', 100], ['note', '备注', 190], ['operation', '操作', 110]],
    fields: [['箱型名称', 'name'], ['船公司代码', 'carrierCode'], ['船公司', 'carrier'], ['尺寸', 'size'], ['备注', 'note']],
    rows: () => [['20GP', 'MSK', 'Maersk', '20尺普柜', '标准干货箱'], ['40GP', 'MSK', 'Maersk', '40尺普柜', '标准干货箱'], ['40HQ', 'MSC', 'MSC', '40尺高柜', '常用高柜'], ['45HQ', 'CMA', 'CMA CGM', '45尺高柜', '超高柜']]
  },
  包装类型管理: {
    titleField: '包装类型',
    columns: [['type', '包装类型', 180], ['operation', '操作', 110]],
    fields: [['包装类型', 'type']],
    rows: () => [['纸箱'], ['木箱'], ['托盘'], ['袋装'], ['散装']]
  },
  船名管理: {
    titleField: '英文名',
    columns: [['englishName', '英文名', 190], ['shipNo', '船舶编号', 130], ['chineseName', '中文名', 150], ['operation', '操作', 110]],
    fields: [['英文名', 'englishName'], ['船舶编号', 'shipNo'], ['中文名', 'chineseName']],
    rows: () => [
      ['A DAISEN', 'IMO 9876501', '大森轮'], ['COSCO FAITH', 'IMO 9781200', '中远信仰'], ['MSC PARIS', 'IMO 9758123', '地中海巴黎'],
      ['HYUNDAI INTEGRAL', 'IMO 9704207', '现代整合'], ['YM TOGETHER', 'IMO 9823651', '阳明团结'], ['MAERSK YOSEMITE', 'IMO 9891530', '马士基优胜美地']
    ]
  },
  费用项目管理: {
    titleField: '费用项目',
    columns: [['name', '费用项目', 160], ['code', '费用代码', 120], ['direction', '费用方向', 100], ['currency', '默认币种', 100], ['note', '备注', 220], ['operation', '操作', 110]],
    fields: [['费用项目', 'name'], ['费用代码', 'code'], ['费用方向', 'direction'], ['默认币种', 'currency'], ['备注', 'note']],
    rows: () => [['海运费', 'OCEAN', '支出', 'USD', '船公司主干运费'], ['客户海运费', 'AR-OCEAN', '收入', 'CNY', '向客户收取的海运费'], ['文件费', 'DOC', '支出', 'CNY', '船公司文件费'], ['拖车费', 'TRUCK', '支出', 'CNY', '起运港拖车服务费'], ['客户服务费', 'SERVICE', '收入', 'CNY', '综合服务费']]
  }
};
const directorySources = masterDataDefinitions;
const sessionRecords = new Map();
const masterResourceNames = {
  客户管理: 'customers', 公司性质: 'company-natures', 港口管理: 'ports', 船公司管理: 'carriers',
  箱型管理: 'container-types', 包装类型管理: 'package-types', 船名管理: 'vessels', 费用项目管理: 'fee-items'
};
const masterValueMappers = {
  客户管理: row => [row.shortName, row.fullName, row.alias, row.nature, row.markup, row.note, row.monthlySettlement, row.hContractExpiry, row.jContractExpiry, row.pinyinCode],
  公司性质: row => [row.name, row.note, row.usageCount],
  港口管理: row => [row.nameEn, row.code, row.nameCn, row.country, row.route, row.note],
  船公司管理: row => [row.code, row.englishName, row.chineseName, row.billPrefix, row.equipmentValidity, row.releaseFee, row.canSendManifest, row.canSendVgm, row.socHolderCode, row.telexOriginal, row.consolidationRule, row.overdueFeeTo, row.trackingUrl, row.note],
  箱型管理: row => [row.name, row.carrierCode, row.carrierName, row.size, row.note],
  包装类型管理: row => [row.name],
  船名管理: row => [row.nameEn, row.vesselNo, row.nameCn],
  费用项目管理: row => [row.name, row.code, row.direction, row.currency, row.note]
};
const masterFormKeyMaps = {
  客户管理: { abbr: 'shortName', fullName: 'fullName', alias: 'alias', nature: 'nature', markup: 'markup', note: 'note', monthlySettlement: 'monthlySettlement', hContractExpiry: 'hContractExpiry', jContractExpiry: 'jContractExpiry', pinyin: 'pinyinCode' },
  公司性质: { nature: 'name', note: 'note' },
  港口管理: { en: 'nameEn', code: 'code', cn: 'nameCn', country: 'country', route: 'route', note: 'note' },
  船公司管理: { carrier: 'code', englishName: 'englishName', chineseName: 'chineseName', billPrefix: 'billPrefix', equipmentValidity: 'equipmentValidity', releaseFee: 'releaseFee', manifest: 'canSendManifest', vgm: 'canSendVgm', socHolder: 'socHolderCode', telexOriginal: 'telexOriginal', consolidationRule: 'consolidationRule', overdueFeeTo: 'overdueFeeTo', trackingUrl: 'trackingUrl', note: 'note' },
  箱型管理: { name: 'name', carrierCode: 'carrierCode', carrier: 'carrierName', size: 'size', note: 'note' },
  包装类型管理: { type: 'name' },
  船名管理: { englishName: 'nameEn', shipNo: 'vesselNo', chineseName: 'nameCn' },
  费用项目管理: { name: 'name', code: 'code', direction: 'direction', currency: 'currency', note: 'note' }
};
function backendMasterValues(pageName) {
  const resource = masterResourceNames[pageName];
  const source = window.companyData?.masterData;
  if (!resource || !source || !Object.hasOwn(source, resource)) return null;
  return (source[resource] || []).map(masterValueMappers[pageName]);
}

function backendMasterRecords(pageName) {
  const resource = masterResourceNames[pageName];
  const source = window.companyData?.masterData;
  if (!resource || !source || !Object.hasOwn(source, resource)) return null;
  return (source[resource] || []).map(row => ({ values: masterValueMappers[pageName](row), index: -1, session: false, backendId: row.id, active: row.active !== false }));
}

function listHeading(title, caption, subtitle, actions = '') {
  return `<section class="page-heading order-page-heading">
    <div><div class="eyebrow"><span class="eyebrow-line"></span> ${caption}</div>
      <h1 id="pageTitle">${title}</h1><p id="pageSubtitle">${subtitle}</p>
    </div>${actions}
  </section>`;
}

function fillRecordTable(records, emptyText) {
  const body = contentArea.querySelector('.record-table tbody');
  body.replaceChildren();
  records.forEach(record => {
    const tr = body.insertRow();
    record.forEach(value => {
      const cell = tr.insertCell();
      if (value && typeof value === 'object' && Object.hasOwn(value, 'html')) cell.innerHTML = value.html;
      else cell.textContent = value || '—';
    });
  });
  if (!records.length) {
    const cell = body.insertRow().insertCell();
    cell.colSpan = contentArea.querySelectorAll('.record-table th').length;
    cell.className = 'detail-empty-cell';
    cell.textContent = emptyText;
  }
}

function showRecordList(pageName) {
  const definition = masterDataDefinitions[pageName];
  const columns = definition.columns;
  const formFields = definition.fields;
  const field = definition.titleField;
  const labels = formFields.map(([label]) => label);
  const addLabel = '新增' + field;
  if (!sessionRecords.has(pageName)) sessionRecords.set(pageName, []);
  const added = sessionRecords.get(pageName);
  let editingIndex = null;
  let editingBackendId = null;
  const getRows = () => [
    ...added.map((values, index) => ({ values, index, session: true })),
    ...(backendMasterRecords(pageName) || definition.rows().map(values => ({ values, index: -1, session: false })))
  ];
  const actionMarkup = record => {
    if (record.session) return `<div class="row-actions"><button type="button" class="row-action" data-record-edit="${record.index}">编辑</button><button type="button" class="row-action record-delete-action" data-record-delete="${record.index}">删除</button></div>`;
    if (record.backendId) return `<div class="row-actions"><button type="button" class="row-action" data-record-edit-backend="${record.backendId}">编辑</button><button type="button" class="row-action record-disable-action" data-record-disable="${record.backendId}">${record.active ? '停用' : '启用'}</button></div>`;
    return '<div class="row-actions"><span class="recon-action-muted">演示资料</span></div>';
  };

  contentArea.innerHTML = listHeading(pageName, 'MASTER DATA', '维护' + pageName + '信息，字段与客户资料表保持一致。',
    `<div class="heading-actions"><button class="button button-secondary" id="exportRecord"><span data-icon="download"></span>导出</button><label class="button button-secondary" for="importRecord">导入<input type="file" id="importRecord" accept="application/json,.json" hidden></label><button class="button button-primary" id="addRecord" aria-expanded="false" aria-controls="recordForm"><span data-icon="plus"></span>${addLabel}</button></div>`) +
    `<section class="panel business-panel">
       <div class="business-toolbar">
         <div class="business-filter-group"><label>快速筛选<input type="search" placeholder="${labels.join(' / ')}"></label><label class="master-inactive-toggle"><input type="checkbox" id="includeInactiveRecords"> 显示已停用</label></div>
      </div>
      <form id="recordForm" hidden>
        <div class="form-grid">${formFields.map(([label, key], i) => formInput(label, 'entry' + i, '', 'text', i === 0)).join('')}</div>
        <div class="form-actions"><button class="button button-secondary" type="button">取消</button><button class="button button-primary" type="submit">保存</button></div>
      </form>
      <div class="business-table-wrap"><table class="business-table record-table">
        <colgroup>${columns.map(([key, label, width]) => `<col data-record-column="${key}" style="width:${width}px">`).join('')}</colgroup>
        <thead><tr>${columns.map(([key, label]) => `<th data-record-column="${key}" draggable="true"><span class="table-head-label">${label}</span><span class="resize-handle" title="拖动调整列宽"></span></th>`).join('')}</tr></thead><tbody></tbody>
      </table></div>
       <div class="business-footer"><span id="recordCount" aria-live="polite"></span><span>后端资料支持编辑和停用，演示资料仅供参考</span></div>
    </section>`;

  const search = contentArea.querySelector('input[type="search"]');
  const form = contentArea.querySelector('#recordForm');
  const add = contentArea.querySelector('#addRecord');
  const exportButton = contentArea.querySelector('#exportRecord');
  const importInput = contentArea.querySelector('#importRecord');
  const includeInactive = contentArea.querySelector('#includeInactiveRecords');
  const fields = [...form.querySelectorAll('input')];
  const render = () => {
    const keyword = search.value.trim().toLowerCase();
    const visibleRows = getRows().filter(record => record.values.join(' ').toLowerCase().includes(keyword));
     const rows = visibleRows.map(record => [...record.values, { html: actionMarkup(record) }]);
    fillRecordTable(rows, keyword ? '没有匹配的记录' : '暂无记录');
    enableColumnTableInteractions(contentArea.querySelector('.record-table'), { prefKey: `freight-record-${pageName}`, keyAttribute: 'data-record-column', minWidth: 80 });
    contentArea.querySelector('#recordCount').textContent = `共 ${visibleRows.length} 条记录`;
     contentArea.querySelectorAll('[data-record-edit]').forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.recordEdit);
      editingIndex = index;
       editingBackendId = null;
      fields.forEach((input, fieldIndex) => { input.value = added[index]?.[fieldIndex] || ''; });
      toggle(true);
    }));
     contentArea.querySelectorAll('[data-record-edit-backend]').forEach(button => button.addEventListener('click', () => {
       const record = getRows().find(item => item.backendId === Number(button.dataset.recordEditBackend));
       if (!record) return showToast('资料记录不存在');
       editingIndex = null;
       editingBackendId = record.backendId;
       fields.forEach((input, fieldIndex) => { input.value = record.values[fieldIndex] || ''; });
       toggle(true);
     }));
    contentArea.querySelectorAll('[data-record-delete]').forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.recordDelete);
      if (index < 0) return showToast('演示资料暂不支持删除');
      added.splice(index, 1);
      if (editingIndex === index) editingIndex = null;
      render();
      showToast(field + '已删除');
    }));
     contentArea.querySelectorAll('[data-record-disable]').forEach(button => button.addEventListener('click', async () => {
       const record = getRows().find(item => item.backendId === Number(button.dataset.recordDisable));
       if (!record || !window.companyApi?.getToken()) return showToast('演示资料暂不支持停用');
       try {
         await window.companyApi.updateMasterData(masterResourceNames[pageName], record.backendId, { active: !record.active });
         showToast(`${field}${record.active ? '已停用' : '已启用'}`);
       } catch (error) { showToast(error.message || `${field}状态更新失败`); }
     }));
  };
  const toggle = open => {
    form.hidden = !open;
    add.setAttribute('aria-expanded', String(open));
    if (!open) { form.reset(); editingIndex = null; editingBackendId = null; }
    (open ? fields[0] : add).focus();
  };
  search.addEventListener('input', render);
  add.addEventListener('click', () => toggle(form.hidden));
  includeInactive.addEventListener('change', async () => {
    if (!window.companyApi?.getToken()) return render();
    try {
      const resource = masterResourceNames[pageName];
      const rows = await window.companyApi.request(`/api/v1/master-data/${resource}?limit=200&includeInactive=${includeInactive.checked ? '1' : '0'}`);
      window.companyData.masterData ||= {};
      window.companyData.masterData[resource] = rows;
      render();
    } catch (error) { showToast(error.message || '资料状态加载失败'); }
  });
  exportButton.addEventListener('click', async () => {
    try {
      const payload = window.companyApi?.getToken()
        ? await window.companyApi.request(`/api/v1/master-data/${masterResourceNames[pageName]}/export?includeInactive=1`)
        : { resource: pageName, rows: getRows().map(record => record.values) };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${masterResourceNames[pageName] || pageName}-${localDay()}.json`;
      link.click();
      URL.revokeObjectURL(link.href);
      showToast(`${pageName}已导出`);
    } catch (error) { showToast(error.message || `${pageName}导出失败`); }
  });
  importInput.addEventListener('change', async () => {
    const file = importInput.files?.[0];
    importInput.value = '';
    if (!file) return;
    if (!window.companyApi?.getToken()) return showToast('连接后端后才可以导入资料');
    try {
      const parsed = JSON.parse(await file.text());
      const rows = Array.isArray(parsed) ? parsed : parsed.rows;
      if (!Array.isArray(rows) || !rows.length) return showToast('导入文件中没有有效记录');
      await window.companyApi.request(`/api/v1/master-data/${masterResourceNames[pageName]}/import`, { method: 'POST', body: { rows } });
      await window.companyApi.refresh();
      showToast(`${pageName}已导入 ${rows.length} 条`);
    } catch (error) { showToast(error.message || `${pageName}导入失败`); }
  });
  form.querySelector('[type="button"]').addEventListener('click', () => toggle(false));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const values = fields.map(input => input.value.trim());
    if (!values[0]) return showToast('请填写' + labels[0]);
    if (getRows().some(record => record.values[0].toLowerCase() === values[0].toLowerCase() && record.index !== editingIndex && record.backendId !== editingBackendId)) {
      return showToast(field + '已存在');
    }
    if (window.companyApi?.getToken() && (editingIndex === null || editingBackendId !== null)) {
      const mapping = masterFormKeyMaps[pageName] || {};
      const payload = Object.fromEntries(formFields.map(([, key], index) => [mapping[key] || key, values[index]]));
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        if (editingBackendId !== null) await window.companyApi.updateMasterData(masterResourceNames[pageName], editingBackendId, payload);
        else await window.companyApi.createMasterData(masterResourceNames[pageName], payload);
        showToast(field + (editingBackendId !== null ? '已更新' : '已保存'));
      } catch (error) { showToast(error.message || field + '保存失败'); }
      finally { submit.disabled = false; }
      return;
    }
    if (editingIndex === null) added.unshift(values);
    else added[editingIndex] = values;
    search.value = '';
    toggle(false);
    render();
    showToast(field + '已保存');
  });
  render();
}

function profitExpenseDate(expense) {
  const order = orderRows.find((row) => row.number === expense.order);
  return expense.date || expense.invoiceDate || order?.etd || localDay();
}

function showProfitAnalysis() {
  const today = localDay();
  const defaultStart = `${today.slice(0, 7)}-01`;
  const customers = [...new Set(orderRows.map((row) => row.customer).filter(Boolean))].sort();
  const operators = [...new Set(orderRows.map((row) => row.operator).filter(Boolean))].sort();
  contentArea.innerHTML = listHeading('利润分析', 'PROFIT ANALYSIS', '按客户或销售员，在指定日期范围内汇总收入、支出和利润。',
    '<button class="button button-secondary" id="viewExpenses"><span data-icon="wallet"></span>查看订单费用</button>') +
    `<section class="panel profit-filter-panel"><div class="profit-filter-grid">
      <label>统计维度<select id="profitDimension"><option value="customer">按客户</option><option value="operator">按销售员</option></select></label>
      <label>具体对象<select id="profitSubject"><option value="">全部</option></select></label>
      <label>开始日期<input id="profitStartDate" type="date" value="${defaultStart}"></label>
      <label>结束日期<input id="profitEndDate" type="date" value="${today}"></label>
      <button type="button" class="button button-primary" id="profitQuery">查询汇总</button>
      <button type="button" class="button button-secondary" id="profitReset">重置</button>
    </div><p class="profit-filter-hint">日期范围包含开始日期和结束日期。</p></section>
    <div class="expense-summary-grid" id="profitSummary">
      <div class="expense-summary-card"><span>收入合计</span><strong>¥ 0.00</strong></div>
      <div class="expense-summary-card expense-summary-expense"><span>支出合计</span><strong>¥ 0.00</strong></div>
      <div class="expense-summary-card expense-summary-profit"><span>毛利合计</span><strong>¥ 0.00</strong></div>
    </div>
    <section class="panel business-panel"><div class="business-table-wrap">
      <table class="business-table record-table profit-table"><colgroup><col data-profit-column="group" style="width:220px"><col data-profit-column="income" style="width:150px"><col data-profit-column="cost" style="width:150px"><col data-profit-column="profit" style="width:150px"></colgroup><thead><tr><th id="profitGroupHeading" data-profit-column="group" draggable="true"><span class="table-head-label">客户</span><span class="resize-handle" title="拖动调整列宽"></span></th><th data-profit-column="income" draggable="true"><span class="table-head-label">收入</span><span class="resize-handle" title="拖动调整列宽"></span></th><th data-profit-column="cost" draggable="true"><span class="table-head-label">支出</span><span class="resize-handle" title="拖动调整列宽"></span></th><th data-profit-column="profit" draggable="true"><span class="table-head-label">毛利</span><span class="resize-handle" title="拖动调整列宽"></span></th></tr></thead><tbody></tbody></table>
    </div></section>`;
  const dimension = contentArea.querySelector('#profitDimension');
  const subject = contentArea.querySelector('#profitSubject');
  const startDate = contentArea.querySelector('#profitStartDate');
  const endDate = contentArea.querySelector('#profitEndDate');
  const summary = contentArea.querySelectorAll('#profitSummary strong');
  const renderSubjects = () => {
    const values = dimension.value === 'operator' ? operators : customers;
    subject.innerHTML = '<option value="">全部</option>' + values.map((value) => `<option value="${escapeText(value)}">${escapeText(value)}</option>`).join('');
    contentArea.querySelector('#profitGroupHeading .table-head-label').textContent = dimension.value === 'operator' ? '销售员' : '客户';
  };
  let renderSequence = 0;
  const render = async () => {
    const from = startDate.value || '0000-01-01';
    const to = endDate.value || '9999-12-31';
    const key = dimension.value;
    const wanted = subject.value;
    const sequence = ++renderSequence;
    if (window.companyApi?.getToken()) {
      try {
        const query = new URLSearchParams({ dimension: key, startDate: from, endDate: to });
        const rows = await window.companyApi.request(`/api/v1/profit-summary?${query}`);
        if (sequence !== renderSequence) return;
        const filtered = wanted ? rows.filter((row) => row.name === wanted) : rows;
        const income = filtered.reduce((sum, row) => sum + Number(row.income || 0), 0);
        const cost = filtered.reduce((sum, row) => sum + Number(row.cost || 0), 0);
        summary[0].textContent = formatMoney(income);
        summary[1].textContent = formatMoney(cost);
        summary[2].textContent = formatMoney(income - cost);
        fillRecordTable(filtered.map((row) => [row.name, formatMoney(row.income), formatMoney(row.cost), formatMoney(row.profit)]), '当前筛选范围暂无费用记录');
        enableColumnTableInteractions(contentArea.querySelector('.profit-table'), { prefKey: 'freight-profit-table-layout', keyAttribute: 'data-profit-column', minWidth: 100 });
        return;
      } catch (error) {
        if (sequence !== renderSequence) return;
        showToast(error.message || '利润汇总查询失败');
      }
    }
    const totals = new Map();
    let income = 0;
    let cost = 0;
    for (const expense of expenseRows) {
      const date = profitExpenseDate(expense);
      const order = orderRows.find((row) => row.number === expense.order);
      const groupName = key === 'operator' ? (order?.operator || '未分配销售员') : (expense.customer || order?.customer || '未填写客户');
      if (date < from || date > to || (wanted && groupName !== wanted)) continue;
      const group = totals.get(groupName) || { income: 0, cost: 0 };
      const amount = expenseRowTotal(expense);
      if (expense.direction === '收入') { group.income += amount; income += amount; }
      else { group.cost += amount; cost += amount; }
      totals.set(groupName, group);
    }
    summary[0].textContent = formatMoney(income);
    summary[1].textContent = formatMoney(cost);
    summary[2].textContent = formatMoney(income - cost);
    fillRecordTable([...totals].map(([groupName, row]) => [groupName, formatMoney(row.income), formatMoney(row.cost), formatMoney(row.income - row.cost)]), '当前筛选范围暂无费用记录');
    enableColumnTableInteractions(contentArea.querySelector('.profit-table'), { prefKey: 'freight-profit-table-layout', keyAttribute: 'data-profit-column', minWidth: 100 });
  };
  dimension.addEventListener('change', () => { renderSubjects(); render(); });
  subject.addEventListener('change', render);
  startDate.addEventListener('change', render);
  endDate.addEventListener('change', render);
  contentArea.querySelector('#profitQuery').addEventListener('click', () => {
    if (startDate.value && endDate.value && startDate.value > endDate.value) return showToast('开始日期不能晚于结束日期');
    render();
  });
  contentArea.querySelector('#profitReset').addEventListener('click', () => { dimension.value = 'customer'; startDate.value = defaultStart; endDate.value = today; renderSubjects(); render(); });
  contentArea.querySelector('#viewExpenses').addEventListener('click', () => { showPage('订单管理'); showToast('请在订单详情的费用页查看明细'); });
  renderSubjects();
  render();
}

function formInput(label, key, value = '', type = 'text', required = false, wide = false) {
  return `<label class="form-field${wide ? ' form-field-wide' : ''}"><span>${label}${required ? '<em>*</em>' : ''}</span><input data-field="${key}" type="${type}" value="${escapeText(value)}"${required ? ' required' : ''}></label>`;
}

function formSelect(label, key, options, value = '', required = false) {
  if (value && !options.includes(value)) options = [value, ...options];
  return `<label class="form-field"><span>${label}${required ? '<em>*</em>' : ''}</span><select data-field="${key}"${required ? ' required' : ''}>${options.map((option) => `<option${option === value ? ' selected' : ''}>${escapeText(option)}</option>`).join('')}</select></label>`;
}

function formTextarea(label, key, value = '', wide = true) {
  return `<label class="form-field${wide ? ' form-field-wide' : ''}"><span>${label}</span><textarea data-field="${key}" rows="4">${escapeText(value)}</textarea></label>`;
}

function orderFormMarkup(mode, row = {}) {
  const title = mode === 'edit' ? '编辑订单' : mode === 'copy' ? '复制订单' : '新增订单';
  const number = mode === 'copy' ? `${row.number || ''}-COPY` : row.number || '';
  const tabs = [['booking', '订舱信息'], ['agent', '车队/代理信息'], ['bill', '提单信息'], ['container', '箱封号信息'], ['fee', '费用'], ['note', '备注']];
  return `
    <section class="page-heading order-page-heading">
      <div><div class="eyebrow"><span class="eyebrow-line"></span> ORDER FORM</div><h1 id="pageTitle">${title}</h1><p id="pageSubtitle">${mode === 'edit' ? '更新订单信息并保存当前业务资料。' : '按业务流程录入一票新的国际货运托单。'}</p></div>
      <div class="heading-actions"><button class="button button-secondary" data-action="back-orders">返回列表</button></div>
    </section>
    <form class="order-form-shell panel" id="orderForm" data-form-mode="${mode}">
      <div class="form-header"><div><strong>${escapeText(number || '新订单')}</strong><span>${mode === 'edit' ? '编辑中' : '草稿状态 · 尚未提交订舱'}</span></div><span class="form-required-hint"><em>*</em> 必填字段</span></div>
      <div class="form-tabs">${tabs.map(([key, label], index) => `<button type="button" class="form-tab${index === 0 ? ' is-active' : ''}" data-form-tab="${key}">${label}</button>`).join('')}</div>
      <div class="form-panels">
        <section class="form-tab-panel is-active" data-form-panel="booking">
          <div class="form-section-heading"><h3>订单信息</h3><p>维护客户、订单状态和基本航线信息。</p></div><div class="form-grid">
            ${formInput('订单编号', 'number', number, 'text', true)}${formInput('客户名称', 'customer', row.customer, 'text', true)}
            ${formInput('客户号 / 合同号', 'contract', row.contract)}${formSelect('订单类型', 'orderType', ['海运','拖车','空运','铁路','其他'], row.orderType || '海运')}
            ${formSelect('状态', 'status', orderStatuses, mode === 'copy' ? '待确认' : row.status || '待确认')}${formInput('客户费用', 'customerFee', row.customerFee)}
            ${formInput('客户提单要求', 'billRequest', row.billRequest)}${formSelect('操作员', 'operator', ['刘莉莉', '王晓东', '陈晓燕'], row.operator || '刘莉莉')}
            ${formSelect('起运港', 'origin', ['', 'SHANGHAI', 'QINGDAO', 'NINGBO'], row.origin, true)}${formInput('港区', 'portArea', row.portArea)}
            ${formSelect('目的港', 'destination', ['', 'TORONTO', 'NEW YORK', 'HAMBURG', 'CHICAGO', 'SINGAPORE', 'HO CHI MINH', 'SAVANNAH', 'BANGKOK'], row.destination, true)}${formInput('卸货港', 'dischargePort', row.dischargePort)}
            ${formInput('最终目的地', 'deliveryPlace', row.deliveryPlace)}${formTextarea('订舱备注', 'bookingNote', row.bookingNote)}
          </div>
          <div class="form-section-heading"><h3>订舱口信息</h3><p>记录订舱口、船舶和订舱编号。</p></div><div class="form-grid">
            ${formInput('订舱口', 'booking', row.booking)}${formInput('订舱口编号', 'bookingCode', row.bookingCode)}${formInput('订舱口费用', 'bookingFee', row.bookingFee)}${formInput('订舱口提单要求', 'bookingBillRequest', row.bookingBillRequest)}
            ${formInput('船公司', 'carrier', row.carrier)}${formInput('船名', 'vessel', row.vessel, 'text', true)}${formInput('航次', 'voyage', row.voyage, 'text', true)}${formInput('订舱号', 'bookingNumber', row.bookingNumber)}
          </div>
          <div class="form-section-heading"><h3>日期信息</h3><p>维护计划和实际运输节点日期。</p></div><div class="form-grid">
            ${formInput('ETD', 'etd', row.etd, 'date', true)}${formInput('ETA', 'eta', row.eta, 'date', true)}${formInput('到达中转港日期', 'transitDate', row.transitDate, 'date')}${formInput('截单日期', 'cutOffDate', row.cutOffDate, 'date')}
            ${formInput('截单时间', 'cutOffTime', row.cutOffTime, 'time')}${formInput('截关时间', 'closingTime', row.closingTime)}${formInput('实际开航日期', 'actualEtd', row.actualEtd, 'date')}${formInput('实际到港日期', 'actualEta', row.actualEta, 'date')}
          </div>
        </section>
        <section class="form-tab-panel" data-form-panel="agent"><div class="form-section-heading"><h3>车队/代理信息</h3><p>维护车队、进港和目的港代理资料。</p></div><div class="form-grid">
          ${formInput('车队 / 内装仓', 'fleet', row.fleet)}${formInput('司机 / 联系人', 'driver', row.driver)}${formInput('联系电话', 'driverPhone', row.driverPhone)}${formInput('进港日期', 'gateDate', row.gateDate, 'date')}
          ${formInput('进港地址', 'gateAddress', row.gateAddress)}${formInput('司机箱封', 'driverSeal', row.driverSeal)}${formInput('目的港代理', 'destinationAgent', row.destinationAgent)}${formInput('代理联系人', 'agentContact', row.agentContact)}
          ${formInput('代理电话', 'agentPhone', row.agentPhone)}${formInput('代理地址', 'agentAddress', row.agentAddress)}${formInput('港区信息', 'portInfo', row.portInfo || row.portArea)}${formTextarea('代理备注', 'agentNote', row.agentNote)}
        </div></section>
        <section class="form-tab-panel" data-form-panel="bill"><div class="form-section-heading"><h3>提单信息</h3><p>填写收发货人、通知人和货物明细。</p></div><div class="form-grid">
          ${formTextarea('发货人', 'shipperDetail', row.shipperDetail || row.customer)}${formTextarea('收货人', 'consignee', row.consignee)}${formTextarea('通知人', 'notify', row.notify)}${formTextarea('唛头', 'marks', row.marks)}${formTextarea('货物描述', 'cargoName', row.cargoName)}
          ${formInput('总件数', 'pieces', row.pieces, 'number')}${formInput('包装类型', 'packageType', row.packageType)}${formInput('总重量（KG）', 'weight', row.weight, 'number')}${formInput('总体积（CBM）', 'volume', row.volume, 'number')}
          ${formSelect('付款条款', 'paymentTerms', ['', 'PP', 'CC', '第三方付款'], row.paymentTerms || 'PP')}${formSelect('运输方式', 'transportMode', ['', 'FCL', 'LCL', 'CY-CY'], row.transportMode || 'FCL')}${formSelect('交接方式', 'handover', ['', '一请选择一', 'CY-CY', 'CFS-CFS'], row.handover)}${formSelect('箱属', 'socCoc', ['', 'SOC', 'COC'], row.socCoc || 'SOC')}
          ${formInput('提单号', 'bill', row.bill)}${formSelect('提单类型', 'billType', ['', '正本提单', '海运单', '电放提单'], row.billType)}${formSelect('提单要求', 'billRequest', ['', '客户确认后签发', '自动签发', '待补充'], row.billRequest)}${formTextarea('提单备注', 'billRemark', row.billRemark)}
        </div></section>
        <section class="form-tab-panel" data-form-panel="container"><div class="form-section-heading"><h3>箱封号信息</h3><p>维护箱型、箱量、箱号、封号和装箱安排。</p></div><div class="form-grid">
          ${formSelect('箱型', 'containerType', ['', '20GP', '40GP', '40HQ', '45HQ'], boxFields(row).type)}${formInput('箱量', 'boxes', boxFields(row).qty)}${formInput('箱号', 'containerNo', row.containerNo)}${formInput('封号', 'sealNo', row.sealNo)}
          ${formInput('件数', 'pieces', row.pieces, 'number')}${formInput('包装类型', 'packageType', row.packageType)}${formInput('重量（KG）', 'weight', row.weight, 'number')}${formInput('体积（CBM）', 'volume', row.volume, 'number')}
          ${formInput('提箱日期', 'pickupDate', row.pickupDate, 'date')}${formInput('做箱日期', 'loadingDate', row.loadingDate, 'date')}${formSelect('进港状态', 'gateStatus', ['待进港','已进港','待核对'], row.gateStatus || (row.status === '异常' ? '待核对' : '待进港'))}${formInput('VGM', 'vgm', row.vgm || '待提交')}
          ${formSelect('SOC / COC', 'socCoc', ['COC','SOC'], row.socCoc || 'SOC')}${formTextarea('集装箱备注', 'containerRemark', row.containerRemark)}
        </div></section>
        <section class="form-tab-panel" data-form-panel="fee"><div class="form-section-heading"><h3>费用</h3><p>记录客户收费、供应商付费和结算信息。</p></div><div class="form-grid">
          ${formInput('预估客户费用', 'customerFee', row.customerFee, 'number')}${formInput('预估供应商费用', 'vendorFee', row.vendorFee, 'number')}${formSelect('币种', 'currency', ['CNY', 'USD', 'EUR'], row.currency || 'CNY')}${formSelect('结算方式', 'settlement', ['', '月结', '票结', '预付'], row.settlement)}${formTextarea('费用备注', 'feeNote', row.feeNote)}
        </div></section>
        <section class="form-tab-panel" data-form-panel="note"><div class="form-section-heading"><h3>备注</h3><p>记录异常、客户要求和后续跟进事项。</p></div><div class="form-grid">${formTextarea('业务备注', 'note', row.note)}</div></section>
      </div>
      <div class="form-actions"><button type="button" class="button button-secondary" data-action="back-orders">取消</button><button type="submit" class="button button-primary" data-action="save-order"><span data-icon="check"></span>保存订单</button></div>
    </form>`;
}

function trackingDataFor(row) {
  if (Array.isArray(row.nodes) && row.nodes.length) return row.nodes.map(node => ({ key: node.key, name: node.name, status: node.status, date: node.completedAt || node.date, description: node.description || `${node.name}节点${node.status}`, completedAt: node.completedAt }));
  const isSigned = row.status === '已签单';
  const confirmed = row.billConfirm === '已确认' || (!row.billConfirm && isSigned);
  const isDanger = row.status === '异常';
  return [
    { key: 'booking', name: '订舱', status: '已完成', date: '2026-12-12 10:15', description: '订舱确认已回传，舱位信息已登记。' },
    { key: 'container', name: '配柜', status: '已完成', date: '2026-12-14 16:40', description: '箱型和箱量已确认，等待做箱安排。' },
    { key: 'customs', name: '报关', status: isDanger ? '异常' : '进行中', date: isDanger ? '2026-12-18 11:20' : '2026-12-18 11:20', description: isDanger ? '报关资料存在缺失，需要业务人员核对。' : '报关资料已收集，正在等待申报回执。' },
    { key: 'loading', name: '做箱', status: isSigned ? '已完成' : '待处理', date: isSigned ? '2026-12-19 09:30' : '', description: isSigned ? '做箱完成，柜子已安排进港。' : '等待确认做箱日期和车队安排。' },
    { key: 'billConfirm', name: '提单确认', status: confirmed ? '已完成' : '待处理', date: confirmed ? (row.confirmedDate || (isSigned ? '2026-12-20 09:15' : '已确认')) : '', description: confirmed ? '客户已确认提单资料。' : '提单草稿生成后等待客户确认。' },
    { key: 'billIssue', name: '提单签发', status: isSigned ? '已完成' : '待处理', date: isSigned ? '2026-12-20 15:20' : '', description: isSigned ? '提单已签发，资料已归档。' : '完成提单确认后进入签发流程。' }
  ];
}

function trackingStatusClass(status) {
  return { 已完成: 'timeline-done', 进行中: 'timeline-active', 异常: 'timeline-danger', 已取消: 'timeline-cancelled', 待处理: 'timeline-pending' }[status] || 'timeline-pending';
}

function timelineMarkup(row, compact = false) {
  return trackingDataFor(row).map((node) => {
    const canComplete = !['已完成', '异常', '已取消'].includes(node.status);
    return `<li class="timeline-item ${trackingStatusClass(node.status)}"><span class="timeline-marker"><i></i></span><div class="timeline-content"><div class="timeline-title"><strong>${node.name}</strong><span class="node-status">${node.status}</span></div><p>${node.description}</p><small>${node.date || '待更新'}${node.date ? ` · ${escapeText(row.operator || '刘莉莉')}` : ''}</small>${compact ? '' : `<button class="timeline-action" data-track-node="${node.key}" data-track-order="${escapeText(row.number)}" ${canComplete ? '' : 'disabled'}>${canComplete ? '标记完成' : '查看节点'}</button>`}</div></li>`;
  }).join('');
}

function detailInputField(label, key, value = '', required = false) {
  return `<label class="detail-form-field"><span>${label}${required ? '<em>*</em>' : ''}</span><input data-detail-field="${key}" value="${escapeText(value)}"></label>`;
}

function detailSelectField(label, key, options, value = '') {
  const values = options.includes(value) || !value ? options : [value, ...options];
  return `<label class="detail-form-field"><span>${label}</span><select data-detail-field="${key}">${values.map((option) => `<option${option === value ? ' selected' : ''}>${escapeText(option)}</option>`).join('')}</select></label>`;
}

function detailTextareaField(label, key, value = '', wide = true) {
  return `<label class="detail-form-field detail-form-textarea${wide ? ' detail-form-field-wide' : ''}"><span>${label}</span><textarea data-detail-field="${key}" rows="4">${escapeText(value)}</textarea></label>`;
}

function detailSectionBar(title) {
  return `<div class="detail-section-bar"><strong>${title}</strong></div>`;
}

function detailPendingMarkup(title) {
  return `<div class="detail-pending"><span data-icon="clock"></span><strong>${title}待调整</strong><p>字段和操作流程将根据客户确认后的版本继续完善。</p></div>`;
}

function detailContainerRows(row) {
  const parsed = boxFields(row);
  const quantity = Math.max(1, Number.parseInt(parsed.qty, 10) || 1);
  const source = Array.isArray(row.containerRows) && row.containerRows.length ? row.containerRows : [];
  return Array.from({ length: Math.min(Math.max(quantity, source.length), 8) }, (_, index) => ({
    number: source[index]?.number || (index === 0 ? row.containerNo || '' : ''),
    seal: source[index]?.seal || (index === 0 ? row.sealNo || '' : ''),
    type: source[index]?.type || parsed.type || '',
    qty: source[index]?.qty || '1',
    pieces: source[index]?.pieces || row.pieces || '',
    packageType: source[index]?.packageType || row.packageType || '',
    weight: source[index]?.weight || row.weight || '',
    volume: source[index]?.volume || row.volume || '',
    note: source[index]?.note || ''
  }));
}

function detailContainerRowMarkup(item = {}) {
  const input = (key, value = '', type = 'text') => `<input class="detail-container-input" data-container-field="${key}" type="${type}" value="${escapeText(value)}">`;
  return `<tr><td>${input('number', item.number)}</td><td>${input('seal', item.seal)}</td><td>${input('type', item.type)}</td><td>${input('qty', item.qty || '1', 'number')}</td><td>${input('pieces', item.pieces)}</td><td>${input('packageType', item.packageType)}</td><td>${input('weight', item.weight, 'number')}</td><td>${input('volume', item.volume, 'number')}</td><td>${input('note', item.note)}</td><td class="sticky-right sticky-right-operation"><button type="button" class="detail-row-remove" data-detail-remove="container" aria-label="删除箱封号">×</button></td></tr>`;
}

const expenseTableColumnDefs = [
  ['rowNo', '行号', 70], ['reconciliationNo', '对账单号', 120], ['writeoffNo', '销账单号', 120], ['voucherNo', '凭证号', 145],
  ['invoiceNo', '发票号', 110], ['invoiceDate', '开票日期', 110], ['customer', '客户', 130], ['expenseCode', '费用代码', 140],
  ['qty', '数量', 80], ['unit', '单位', 100], ['amount', '单价', 110], ['currency', '币种', 80], ['rate', '汇率', 90],
  ['total', '折本币金额', 130], ['unsettledAmount', '未销金额', 120], ['description', '描述', 200], ['direction', '收支', 80],
  ['order', '托单号', 130], ['settlement', '结算', 80], ['billable', '计费', 80], ['operation', '操作', 90]
];

function expenseTableColgroupMarkup() {
  return `<col class="expense-select-column" style="width:44px">${expenseTableColumnDefs.map(([key,, width]) => `<col data-expense-column="${key}" style="width:${width}px">`).join('')}`;
}

function expenseTableHeaderMarkup(selectMarkup) {
  return `<tr><th class="expense-select-column">${selectMarkup}</th>${expenseTableColumnDefs.map(([key, label]) => `<th data-expense-column="${key}" draggable="true"${key === 'operation' ? ' class="sticky-right sticky-right-operation"' : ''}><span class="table-head-label">${label}</span><span class="resize-handle" title="拖动调整列宽"></span></th>`).join('')}</tr>`;
}

function detailExpenseTableMarkup(rows, selectKey, emptyText) {
  const colgroup = expenseTableColgroupMarkup();
  const headers = expenseTableColumnDefs.map(([, label]) => label);
  const body = rows.length ? rows.map((expense, index) => {
    const rowNo = expense.rowNo ?? ((index + 1) * 10);
    const expenseCode = expense.expenseCode || expense.name || '-';
    const description = expense.description || expense.note || '-';
    return `<tr><td class="expense-select-column"><input type="checkbox" class="detail-expense-select" data-detail-expense-select="${escapeText(expense.id)}" aria-label="选择 ${escapeText(expenseCode)}"></td><td>${rowNo}</td><td>${escapeText(expense.reconciliationNo || '-')}</td><td>${escapeText(expense.writeoffNo || '-')}</td><td>${escapeText(expense.voucherNo || '-')}</td><td>${escapeText(expense.invoiceNo || '-')}</td><td>${escapeText(expense.invoiceDate || '-')}</td><td>${escapeText(expense.customer || '-')}</td><td><strong>${escapeText(expenseCode)}</strong></td><td>${Number(expense.qty || 0).toFixed(2)}</td><td>${escapeText(expense.unit || 'BILL')}</td><td>${formatExpenseNumber(expense.amount)}</td><td>${escapeText(expense.currency || 'CNY')}</td><td>${Number(expense.rate || 1).toFixed(4)}</td><td><strong>${formatExpenseNumber(expenseRowTotal(expense))}</strong></td><td>${formatExpenseNumber(expenseUnsettledAmount(expense))}</td><td title="${escapeText(description)}">${escapeText(description)}</td><td><span class="expense-direction ${expenseDirectionClass(expense.direction)}">${escapeText(expense.direction || '-')}</span></td><td>${escapeText(expense.order || '-')}</td><td>${escapeText(expense.settlement || '-')}</td><td><span class="billable-tag ${expense.billable === '是' ? 'is-billable' : ''}">${escapeText(expense.billable || '-')}</span></td><td class="sticky-right sticky-right-operation"><button type="button" class="row-action" data-detail-expense-edit="${escapeText(expense.id)}">编辑</button></td></tr>`;
  }).join('') : `<tr><td colspan="22" class="detail-empty-cell">${emptyText}</td></tr>`;
  return `<div class="detail-fee-table-wrap"><table class="data-table expense-table detail-expense-table" data-detail-expense-table="${selectKey}"><colgroup>${colgroup}</colgroup><thead>${expenseTableHeaderMarkup(`<input type="checkbox" data-detail-expense-select-all="${selectKey}" aria-label="选择全部${selectKey === 'income' ? '收费' : '付费'}">`)}</thead><tbody>${body}</tbody></table></div>`;
}

function detailExpenseInlineRowMarkup(direction, row) {
  const directionLabel = direction === '收入' ? '收入' : '支出';
  const input = (key, value = '', type = 'text', placeholder = '') => `<input class="detail-inline-input" data-inline-field="${key}" type="${type}" value="${escapeText(value)}"${placeholder ? ` placeholder="${escapeText(placeholder)}"` : ''}>`;
  const select = (key, options, value = '') => `<select class="detail-inline-select" data-inline-field="${key}">${options.map((option) => `<option value="${escapeText(option)}"${option === value ? ' selected' : ''}>${escapeText(option || '请选择')}</option>`).join('')}</select>`;
  return `<tr class="detail-inline-expense-row" data-detail-inline-expense="${direction === '收入' ? 'income' : 'outgoing'}">
    <td class="expense-select-column">—</td>
    <td><span class="detail-inline-new">新增</span></td><td>—</td><td>—</td><td>—</td><td>—</td><td>${input('invoiceDate', '', 'date')}</td>
    <td>${input('customer', row.customer || '')}</td><td>${input('expenseName', '', 'text', '费用名称')}</td><td>${input('qty', '1', 'number')}</td><td>${input('unit', 'BILL')}</td><td>${input('amount', '', 'number', '金额')}</td>
    <td>${select('currency', ['CNY', 'USD', 'EUR'], 'CNY')}</td><td>${input('rate', '1', 'number')}</td><td><span class="detail-inline-calculated">保存后计算</span></td><td>—</td><td>${input('description', '', 'text', '描述')}</td>
    <td><span class="expense-direction ${expenseDirectionClass(directionLabel)}">${directionLabel}</span></td><td>${escapeText(row.number || '-')}</td><td>${select('settlement', ['', '月结', '票结', '预付'], '')}</td><td>${select('billable', ['是', '否'], '是')}</td>
    <td class="sticky-right sticky-right-operation"><div class="detail-inline-actions"><button type="button" class="row-action" data-inline-save>保存</button><button type="button" class="row-action detail-inline-cancel" data-inline-cancel>取消</button></div></td>
  </tr>`;
}

function orderDetailMarkup(row) {
  const nodes = trackingDataFor(row);
  const finished = nodes.filter((node) => node.status === '已完成').length;
  const relatedExpenses = expenseRows.filter((expense) => expense.order === row.number);
  const incomeExpenses = relatedExpenses.filter((expense) => expense.direction === '收入');
  const outgoingExpenses = relatedExpenses.filter((expense) => expense.direction === '支出');
  const incomeTotal = incomeExpenses.reduce((sum, expense) => sum + expenseRowTotal(expense), 0);
  const expenseTotal = outgoingExpenses.reduce((sum, expense) => sum + expenseRowTotal(expense), 0);
  const containerRows = detailContainerRows(row);
  const input = (label,key) => detailInputField(label,key,row[key]);
  const isSigned = row.status === '已签单';
  const gateStatus = row.status === '异常' ? '待核对' : isSigned ? '已进港' : '待进港';
  const pendingPanel = (key, title) => `<section class="detail-tab-panel" data-detail-panel="${key}">${detailPendingMarkup(title)}</section>`;
  return `
    <section class="page-heading order-page-heading">
      <div><div class="eyebrow"><span class="eyebrow-line"></span> ORDER DETAIL</div><h1 id="pageTitle">${escapeText(row.number)}</h1><p id="pageSubtitle">查看并维护订舱、运输、提单和费用资料。</p></div>
      <div class="heading-actions order-view-actions"><button class="button button-secondary" data-action="back-orders">返回列表</button><button class="button button-secondary" data-action="tracking-page"><span data-icon="route"></span>节点跟踪</button><button class="button button-primary" data-action="save-detail"><span data-icon="check"></span>保存详情</button></div>
    </section>
    <section class="detail-summary panel"><div class="detail-summary-main"><span class="order-status ${statusClass(row.status)}"><i></i>${row.status}</span><strong>${escapeText(row.customer || '未填写客户')}</strong><span>操作员：${escapeText(row.operator || '未分配')} · 已完成 ${finished}/${nodes.length} 个节点</span></div><div class="detail-summary-route"><div><small>起运港</small><strong>${escapeText(row.origin || '-')}</strong></div><span data-icon="arrow-right"></span><div><small>目的港</small><strong>${escapeText(row.destination || '-')}</strong></div></div></section>
    <section class="order-detail-shell panel">
      <div class="detail-tabs">${[['booking','订舱信息'],['agent','车队/代理信息'],['bill','提单信息'],['container','箱封号信息'],['fee','费用'],['note','备注']].map(([key,label],i) =>
        `<button type="button" class="detail-tab${i ? '' : ' is-active'}" data-detail-tab="${key}">${label}</button>`).join('')}</div>
      <section class="detail-tab-panel is-active" data-detail-panel="booking">
        ${detailSectionBar('订单信息')}
        <div class="detail-form-grid">
          ${detailInputField('客户名称','customer',row.customer,true)}
          ${detailSelectField('订单类型','orderType',['海运','拖车','空运','铁路','其他'],row.orderType)}
          ${input('客户号/合同号','contract')}
          ${detailSelectField('状态','status',orderStatuses,row.status)}
          ${input('客户费用','customerFee') }${input('客户提单要求','billRequest')}
          ${input('起运港','origin')}${input('港区','portArea')}${input('中转港','transitPort')}${input('目的港','destination')}
          ${input('卸货港','dischargePort')}${input('最终目的地','deliveryPlace')}
          ${detailTextareaField('订舱备注','bookingNote',row.bookingNote)}
        </div>
        ${detailSectionBar('订舱口信息')}
        <div class="detail-form-grid">
          ${input('订舱口','booking')}${input('订舱口编号','bookingCode')}
          ${input('订舱口费用','bookingFee')}${input('订舱口提单要求','bookingBillRequest')}
          ${input('船名','vessel')}${input('航次','voyage')}${input('船司','carrier')}${input('订舱号','bookingNumber')}
          ${input('主单号MBL','mbl')}${input('分单号HBL','hbl')}
        </div>
        ${detailSectionBar('日期信息')}
        <div class="detail-form-grid">
          ${input('ETD','etd')}${input('ETA','eta')}${input('到达中转港日期','transitDate')}
          ${input('截单日期','cutOffDate')}${input('截单时间','cutOffTime')}${input('截关时间','closingTime')}
          ${input('实际开航日期','actualEtd')}${input('实际到港日期','actualEta')}
        </div>
      </section>
      <section class="detail-tab-panel" data-detail-panel="agent">
        ${detailSectionBar('车队/代理信息')}
        <div class="detail-form-grid">
          ${input('车队 / 内装仓','fleet')}${input('司机 / 联系人','driver')}${input('联系电话','driverPhone')}
          ${input('进港日期','gateDate')}${input('进港地址','gateAddress')}${input('司机箱封','driverSeal')}
          ${input('目的港代理','destinationAgent')}${input('代理联系人','agentContact')}${input('代理电话','agentPhone')}
          ${input('代理地址','agentAddress')}${input('港区信息','portInfo')}${detailTextareaField('代理备注','agentNote')}
        </div>
      </section>
      <section class="detail-tab-panel" data-detail-panel="bill">
        ${detailSectionBar('提单信息')}
        <div class="detail-large-form">
          ${detailTextareaField('发货人','shipperDetail',row.shipperDetail ?? row.customer)}
          ${detailTextareaField('收货人','consignee',row.consignee)}
          ${detailTextareaField('通知人','notify',row.notify)}
          ${detailTextareaField('唛头','marks',row.marks)}
          ${detailTextareaField('货物描述','cargoName',row.cargoName)}
        </div>
        <div class="detail-form-grid">
          ${input('总件数','pieces')}${input('包装类型','packageType')}${input('总重量(KG)','weight')}${input('总体积(CBM)','volume')}
          ${detailSelectField('付款条款','paymentTerms',['','PP','CC','第三方付款'],row.paymentTerms || 'PP')}${detailSelectField('运输方式','transportMode',['','FCL','LCL','CY-CY'],row.transportMode || 'FCL')}
          ${detailSelectField('交接方式','handover',['','一请选择一','CY-CY','CFS-CFS'],row.handover)}${detailSelectField('箱属','socCoc',['','SOC','COC'],row.socCoc || 'SOC')}
          ${detailSelectField('提单类型','billType',['正本提单','海运单','电放提单'],row.billType)}${detailTextareaField('提单备注','billRemark',row.billRemark)}
        </div>
      </section>
      <section class="detail-tab-panel" data-detail-panel="container">
        ${detailSectionBar('箱封号信息')}
        <div class="detail-section-heading detail-section-heading-inline"><div><p>维护每个集装箱的箱号、封号和装箱数据</p></div><button type="button" class="button button-secondary" data-detail-add="container"><span data-icon="plus"></span>添加箱封号</button></div>
        <div class="detail-container-table-wrap"><table class="data-table detail-container-table"><colgroup><col style="width:145px"><col style="width:130px"><col style="width:100px"><col style="width:80px"><col style="width:80px"><col style="width:125px"><col style="width:110px"><col style="width:110px"><col style="width:180px"><col style="width:80px"></colgroup><thead><tr><th>箱号</th><th>封号</th><th>箱型</th><th>箱量</th><th>件数</th><th>包装类型</th><th>重量(KG)</th><th>体积(CBM)</th><th>单箱备注</th><th class="sticky-right sticky-right-operation">操作</th></tr></thead><tbody>${containerRows.map(detailContainerRowMarkup).join('')}</tbody></table></div>
      </section>
      <section class="detail-tab-panel" data-detail-panel="fee">
        ${detailSectionBar('费用账单')}
        <div class="detail-fee-toolbar"><span>费用明细已按收支方向分开展示</span><div><button type="button" class="button button-secondary" data-detail-generate-bill="支出"><span data-icon="receipt"></span>生成付费账单</button><button type="button" class="button button-primary" data-detail-generate-bill="收入"><span data-icon="receipt"></span>生成收费账单</button></div></div>
        <div id="detailExpenseEditorMount"></div>
        <div class="detail-fee-section"><div class="detail-fee-heading"><strong>收费（应收）</strong><div><span>提示：拖动表头可移动列，点击表头可排序</span><button type="button" class="button button-secondary" data-detail-add="income">+ 添加收费行</button></div></div>${detailExpenseTableMarkup(incomeExpenses, 'income', '当前托单暂无收费明细')}</div>
        <div class="detail-fee-section"><div class="detail-fee-heading"><strong>付费（应付）</strong><div><span>提示：拖动表头可移动列，点击表头可排序</span><button type="button" class="button button-secondary" data-detail-add="outgoing">+ 添加付费行</button></div></div>${detailExpenseTableMarkup(outgoingExpenses, 'outgoing', '当前托单暂无付费明细')}</div>
        <div class="detail-fee-summary"><div><small>收费合计（折本币）</small><strong>${incomeTotal.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</strong></div><div><small>付费合计（折本币）</small><strong>${expenseTotal.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</strong></div><div><small>预估毛利（折本币）</small><strong>${(incomeTotal - expenseTotal).toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</strong></div></div>
      </section>
      <section class="detail-tab-panel" data-detail-panel="note">
        ${detailSectionBar('备注')}
        <div class="detail-form-grid">
          ${detailTextareaField('费用备注','feeNote',row.feeNote)}
          ${detailTextareaField('内部备注','note',row.note)}
        </div>
      </section>
    </section>`;
}

function trackingPageMarkup(selectedRow) {
  const selected = selectedRow || orderRows[0];
  return `
    <section class="page-heading order-page-heading">
      <div><div class="eyebrow"><span class="eyebrow-line"></span> NODE TRACKING</div><h1 id="pageTitle">节点跟踪</h1><p id="pageSubtitle">按托单查看订舱、报关、做箱和提单节点进度。</p></div>
      <div class="heading-actions"><button class="button button-secondary" data-action="tracking-refresh"><span data-icon="refresh"></span>刷新状态</button><button class="button button-primary" data-action="tracking-detail">查看托单详情</button></div>
    </section>
    <section class="tracking-shell panel"><div class="tracking-order-list"><div class="tracking-list-heading"><div><h3>当前托单</h3><p>${orderRows.length} 票业务</p></div><span data-icon="route"></span></div><div class="tracking-list-items">${orderRows.map((row) => `<button class="tracking-order-item${row.number === selected.number ? ' is-active' : ''}" data-track-order="${escapeText(row.number)}"><span class="order-status ${statusClass(row.status)}"><i></i>${escapeText(row.status)}</span><strong>${escapeText(row.number)}</strong><small>${escapeText(row.customer || '-')} · ${escapeText(row.vessel || '-')}</small></button>`).join('')}</div></div><div class="tracking-detail" id="trackingDetail">${trackingDetailMarkup(selected)}</div></section>`;
}

function trackingDetailMarkup(row) {
  const nodes = trackingDataFor(row);
  const finished = nodes.filter((node) => node.status === '已完成').length;
  return `<div class="tracking-detail-header"><div><span class="eyebrow"><span class="eyebrow-line"></span> ${escapeText(row.number)}</span><h2>${escapeText(row.customer || '未填写客户')}</h2><p>${escapeText(row.origin || '-')} → ${escapeText(row.destination || '-')} · ${escapeText(row.vessel || '-')} / ${escapeText(row.voyage || '-')}</p></div><div class="tracking-progress"><strong>${Math.round((finished / nodes.length) * 100)}%</strong><span>节点完成度</span></div></div><div class="tracking-status-grid">${nodes.map((node) => `<div class="tracking-status-card ${trackingStatusClass(node.status)}"><span>${node.name}</span><strong>${node.status}</strong><small>${node.date || '待更新'}</small></div>`).join('')}</div><ol class="workflow-timeline tracking-timeline">${timelineMarkup(row)}</ol><div class="tracking-note"><span data-icon="alert-circle"></span><div><strong>业务备注</strong><p>${escapeText(row.note || '暂无备注，请在托单详情中补充。')}</p></div></div>`;
}

function initTrackingPage(selectedNumber) {
  let selected = orderRows.find((row) => row.number === selectedNumber) || orderRows[0];
  const detail = document.querySelector('#trackingDetail');
  const selectOrder = (number) => {
    selected = orderRows.find((row) => row.number === number) || orderRows[0];
    document.querySelectorAll('[data-track-order]').forEach((item) => item.classList.toggle('is-active', item.dataset.trackOrder === selected.number));
    detail.innerHTML = trackingDetailMarkup(selected);
    renderIcons(detail);
  };
  document.querySelectorAll('.tracking-order-item').forEach((item) => item.addEventListener('click', () => selectOrder(item.dataset.trackOrder)));
  detail.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-track-node]');
    if (!button || button.disabled) return;
    const node = trackingDataFor(selected).find((item) => item.key === button.dataset.trackNode);
    if (!node) return;
    if (!['已完成', '异常', '已取消'].includes(node.status) && window.companyApi?.getToken() && Number.isInteger(Number(selected.id))) {
      button.disabled = true;
      try {
        await window.companyApi.completeNode(Number(selected.id), node.key);
        showToast(`${node.name}节点已标记完成`);
      } catch (error) {
        button.disabled = false;
        showToast(error.message || '节点更新失败');
      }
      return;
    }
    if (!['已完成', '异常', '已取消'].includes(node.status)) {
      const localNode = Array.isArray(selected.nodes) ? selected.nodes.find((item) => item.key === node.key) : null;
      if (localNode) {
        localNode.status = '已完成';
        localNode.completedAt = `${localDay()} 00:00`;
        localNode.date = localNode.completedAt;
      }
      selectOrder(selected.number);
      showToast(`${node.name}节点已标记完成`);
    }
  });
  document.querySelector('[data-action="tracking-detail"]').addEventListener('click', () => showOrderDetail(selected.number, '节点跟踪'));
  document.querySelector('[data-action="tracking-refresh"]').addEventListener('click', async () => { if (window.companyApi?.getToken()) { try { await window.companyApi.refresh(); } catch (error) { showToast(error.message || '节点刷新失败'); return; } } selectOrder(selected.number); showToast('节点状态已刷新'); });
  renderIcons(detail);
}

function showTrackingPage(selectedNumber) {
  const selected = orderRows.find((row) => row.number === selectedNumber) || orderRows[0];
  setActivePage('节点跟踪');
  contentArea.innerHTML = trackingPageMarkup(selected);
  renderIcons(contentArea);
  initTrackingPage(selected.number);
}

function expenseRowTotal(row) {
  return Number(row.amount || 0) * Number(row.rate || 1) * Number(row.qty || 1);
}

function expenseUnsettledAmount(row) {
  return Number(row.unsettledAmount ?? (Number(row.amount || 0) * Number(row.qty || 1)));
}

function formatExpenseNumber(value) {
  return Number(value || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatMoney(value, currency = 'CNY') {
  const prefix = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '¥';
  return `${prefix} ${Number(value || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function enableColumnTableInteractions(table, { prefKey, keyAttribute = 'data-table-column', minWidth = 64, fixedKeys = [] } = {}) {
  if (!table) return;
  const headerSelector = `th[${keyAttribute}]`;
  const headers = [...table.querySelectorAll(`thead ${headerSelector}`)];
  if (!headers.length) return;
  const keyOf = (header) => header.getAttribute(keyAttribute);
  const baseKeys = headers.map(keyOf);
  const fixedSet = new Set(fixedKeys);
  let layout = baseKeys.slice();
  let widths = {};
  let sortKey = '';
  let sortDir = 1;
  let dragKey = '';
  let resizing = false;
  try {
    const saved = JSON.parse(window.localStorage.getItem(prefKey) || '{}');
    if (Array.isArray(saved.order)) layout = saved.order.filter((key) => baseKeys.includes(key));
    layout = [...layout, ...baseKeys.filter((key) => !layout.includes(key))];
    widths = saved.widths || {};
  } catch (error) { /* 当前页面继续使用默认布局 */ }
  const fixedTokens = [...table.querySelectorAll('thead tr:first-child th')].map((header, index) => keyOf(header) || `fixed:${index}`).filter((token) => token.startsWith('fixed:'));
  let currentTokens = [...table.querySelectorAll('thead tr:first-child th')].map((header, index) => keyOf(header) || `fixed:${index}`);
  const columnFor = (key) => table.querySelector(`col[${keyAttribute}="${CSS.escape(key)}"]`);
  const save = () => {
    try { window.localStorage.setItem(prefKey, JSON.stringify({ order: layout, widths })); } catch (error) { /* 禁用本地存储时保留当前会话状态 */ }
  };
  const reorderChildren = (parent, tokenOrder) => {
    const children = [...parent.children];
    if (children.length !== currentTokens.length) return;
    const lookup = new Map(currentTokens.map((token, index) => [token, children[index]]));
    tokenOrder.forEach((token) => { const child = lookup.get(token); if (child) parent.appendChild(child); });
  };
  const applyLayout = () => {
    const tokenOrder = [...fixedTokens, ...layout.filter((key) => !fixedTokens.includes(key))];
    table.querySelectorAll('thead tr, tbody tr').forEach((row) => reorderChildren(row, tokenOrder));
    const colgroup = table.querySelector('colgroup');
    if (colgroup) reorderChildren(colgroup, tokenOrder);
    currentTokens = tokenOrder;
    layout.forEach((key) => {
      const column = columnFor(key);
      const header = table.querySelector(`thead ${headerSelector}[${keyAttribute}="${CSS.escape(key)}"]`);
      const fallback = Number(header?.offsetWidth) || 90;
      if (column) column.style.width = `${Number(widths[key]) || fallback}px`;
    });
    const total = [...table.querySelectorAll('colgroup col')].reduce((sum, col) => sum + (Number.parseFloat(col.style.width) || col.offsetWidth || 90), 0);
    table.style.width = `${Math.max(total, table.parentElement?.clientWidth || 0)}px`;
  };
  const updateSortUI = () => {
    table.querySelectorAll(headerSelector).forEach((header) => {
      const label = header.querySelector('.table-head-label') || header;
      label.querySelector('.table-sort-indicator')?.remove();
      const key = keyOf(header);
      const sorted = key === sortKey;
      header.setAttribute('aria-sort', sorted ? (sortDir === 1 ? 'ascending' : 'descending') : 'none');
      if (sorted) label.insertAdjacentHTML('beforeend', `<span class="table-sort-indicator" aria-hidden="true">${sortDir === 1 ? ' ↑' : ' ↓'}</span>`);
    });
  };
  const sortRows = () => {
    if (!sortKey) return;
    const index = currentTokens.indexOf(sortKey);
    if (index < 0) return;
    const tbody = table.querySelector('tbody');
    const rows = [...tbody.querySelectorAll('tr')].filter((row) => !row.classList.contains('detail-inline-expense-row') && !row.querySelector('.detail-empty-cell'));
    rows.sort((left, right) => String(left.children[index]?.textContent || '').localeCompare(String(right.children[index]?.textContent || ''), 'zh-CN', { numeric: true, sensitivity: 'base' }) * sortDir);
    rows.forEach((row) => tbody.appendChild(row));
    tbody.querySelectorAll('.detail-inline-expense-row').forEach((row) => tbody.appendChild(row));
  };
  table.onclick = (event) => {
    const header = event.target.closest(headerSelector);
    if (!header || event.target.closest('.resize-handle')) return;
    const key = keyOf(header);
    if (fixedSet.has(key)) return;
    sortDir = sortKey === key ? -sortDir : 1;
    sortKey = key;
    sortRows();
    updateSortUI();
  };
  table.ondragstart = (event) => {
    if (resizing) return event.preventDefault();
    const header = event.target.closest(`${headerSelector}[draggable="true"]`);
    if (!header || event.target.closest('.resize-handle')) return event.preventDefault();
    dragKey = keyOf(header);
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', dragKey);
    header.classList.add('is-dragging');
  };
  table.ondragover = (event) => {
    const target = event.target.closest(`${headerSelector}[draggable="true"]`);
    if (!target || !dragKey) return;
    event.preventDefault();
    target.classList.add('is-drag-over');
  };
  table.ondragend = () => {
    dragKey = '';
    table.querySelectorAll('th').forEach((header) => header.classList.remove('is-dragging', 'is-drag-over'));
  };
  table.ondrop = (event) => {
    event.preventDefault();
    const target = event.target.closest(`${headerSelector}[draggable="true"]`);
    if (!dragKey || !target || fixedSet.has(dragKey)) return;
    const targetKey = keyOf(target);
    if (fixedSet.has(dragKey) || fixedSet.has(targetKey) || dragKey === targetKey) return;
    const movable = layout.filter((key) => !fixedSet.has(key));
    const from = movable.indexOf(dragKey);
    const to = movable.indexOf(targetKey);
    if (from < 0 || to < 0) return;
    movable.splice(to, 0, movable.splice(from, 1)[0]);
    let movableIndex = 0;
    layout = baseKeys.map((key) => fixedSet.has(key) ? key : movable[movableIndex++]);
    dragKey = '';
    applyLayout();
    save();
    table.querySelectorAll('th').forEach((header) => header.classList.remove('is-dragging', 'is-drag-over'));
  };
  table.onpointerdown = (event) => {
    const handle = event.target.closest('.resize-handle');
    if (!handle || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const header = handle.closest('th');
    const key = keyOf(header);
    const column = columnFor(key);
    if (!column) return;
    const start = header.offsetWidth;
    const x = event.clientX;
    const wasDraggable = header.draggable;
    resizing = true;
    header.draggable = false;
    let finished = false;
    const finishResize = () => {
      if (finished) return;
      finished = true;
      resizing = false;
      handle.onpointermove = null;
      handle.onpointerup = null;
      handle.onpointercancel = null;
      handle.onlostpointercapture = null;
      header.draggable = wasDraggable;
      save();
    };
    handle.setPointerCapture(event.pointerId);
    handle.onpointermove = (moveEvent) => {
      widths[key] = Math.max(minWidth, start + moveEvent.clientX - x);
      column.style.width = `${widths[key]}px`;
      const total = [...table.querySelectorAll('colgroup col')].reduce((sum, col) => sum + (Number.parseFloat(col.style.width) || col.offsetWidth || 90), 0);
      table.style.width = `${Math.max(total, table.parentElement?.clientWidth || 0)}px`;
    };
    handle.onpointerup = finishResize;
    handle.onpointercancel = finishResize;
    handle.onlostpointercapture = finishResize;
  };
  table.querySelectorAll(`${headerSelector}[draggable="true"]`).forEach((header) => { header.setAttribute('aria-sort', 'none'); });
  applyLayout();
  updateSortUI();
}

function expenseEditorMarkup(expense = {}) {
  const order = expense.order || orderRows[0]?.number || '';
  const customer = expense.customer || orderRows.find((row) => row.number === order)?.customer || '';
  return `<form class="expense-editor panel" id="expenseForm" data-expense-mode="${expense.id ? 'edit' : 'new'}" data-expense-id="${expense.id || ''}"><div class="expense-editor-heading"><div><h3>${expense.id ? '编辑费用' : '新增费用'}</h3><p>录入收入或支出后，账单可以追溯到原始费用记录。</p></div><button type="button" class="icon-button" data-expense-action="close-editor" aria-label="关闭费用编辑"><span data-icon="close"></span></button></div><div class="form-grid expense-form-grid">${formSelect('关联托单', 'expenseOrder', orderRows.map((row) => row.number), order, true)}${formInput('客户', 'expenseCustomer', customer, 'text', true)}${formInput('费用名称', 'expenseName', expense.name, 'text', true)}${formSelect('收支方向', 'expenseDirection', ['收入', '支出'], expense.direction || '支出', true)}${formInput('金额', 'expenseAmount', expense.amount, 'number', true)}${formSelect('币种', 'expenseCurrency', ['CNY', 'USD', 'EUR'], expense.currency || 'CNY')}${formInput('汇率', 'expenseRate', expense.rate || 1, 'number', true)}${formInput('数量', 'expenseQty', expense.qty || 1, 'number')}${formInput('联系人', 'expenseContact', expense.contact)}${formSelect('结算方式', 'expenseSettlement', ['', '月结', '票结', '预付'], expense.settlement)}${formSelect('是否计费', 'expenseBillable', ['是', '否'], expense.billable || '是')}${formTextarea('备注', 'expenseNote', expense.note)}</div><div class="form-actions"><button type="button" class="button button-secondary" data-expense-action="close-editor">取消</button><button type="submit" class="button button-primary"><span data-icon="check"></span>保存费用</button></div></form>`;
}

function expensePageMarkup() {
  return `<section class="page-heading order-page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> EXPENSE MANAGEMENT</div><h1 id="pageTitle">费用管理</h1><p id="pageSubtitle">集中维护每票业务的收入、支出和费用明细。</p></div><div class="heading-actions"><button class="button button-secondary" data-expense-action="generate-pay"><span data-icon="receipt"></span>生成付费账单</button><button class="button button-primary" data-expense-action="generate-charge"><span data-icon="receipt"></span>生成收费账单</button></div></section><section class="expense-summary-grid"><div class="expense-summary-card"><span>本月收入</span><strong id="expenseIncomeTotal">¥ 0.00</strong><small>已计费收入合计</small></div><div class="expense-summary-card expense-summary-expense"><span>本月支出</span><strong id="expenseCostTotal">¥ 0.00</strong><small>已录入支出合计</small></div><div class="expense-summary-card expense-summary-profit"><span>当前利润</span><strong id="expenseProfitTotal">¥ 0.00</strong><small>收入减支出</small></div></section><section class="expense-panel panel"><div class="expense-toolbar"><div class="expense-filters"><label>关联托单<select id="expenseOrderFilter"><option value="">全部托单</option>${orderRows.map((row) => `<option value="${row.number}">${row.number}</option>`).join('')}</select></label><label>收支方向<select id="expenseDirectionFilter"><option value="">全部方向</option><option>收入</option><option>支出</option></select></label></div><div class="expense-toolbar-actions"><button class="toolbar-button" data-expense-action="refresh"><span data-icon="refresh"></span>刷新</button><button class="toolbar-button toolbar-primary" data-expense-action="new"><span data-icon="plus"></span>新增费用</button></div></div><div id="expenseEditorMount"></div><div class="expense-table-wrap"><table class="data-table expense-table" id="expenseTable"><colgroup>${expenseTableColgroupMarkup()}</colgroup><thead>${expenseTableHeaderMarkup('<input type="checkbox" id="expenseSelectAll" aria-label="选择全部费用">')}</thead><tbody></tbody></table></div><div class="expense-footer"><span>已选择 <strong id="expenseSelectedCount">0</strong> 条费用</span><span>选择费用后可生成收费或付费账单</span></div></section>`;
}

function expenseDirectionClass(direction) {
  return direction === '收入' ? 'expense-income' : 'expense-cost';
}

function initExpensePage() {
  let activeFilter = { order: '', direction: '' };
  const tableBody = document.querySelector('#expenseTable tbody');
  const expenseTable = document.querySelector('#expenseTable');
  const editorMount = document.querySelector('#expenseEditorMount');
  const renderTable = () => {
    const visible = expenseRows.filter((row) => (!activeFilter.order || row.order === activeFilter.order) && (!activeFilter.direction || row.direction === activeFilter.direction));
    tableBody.innerHTML = visible.map((row, index) => {
      const rowNo = row.rowNo ?? ((index + 1) * 10);
      const expenseCode = row.expenseCode || row.name || '-';
      const description = row.description || row.note || '-';
      const cells = {
        rowNo, reconciliationNo: row.reconciliationNo || '-', writeoffNo: row.writeoffNo || '-', voucherNo: row.voucherNo || '-', invoiceNo: row.invoiceNo || '-', invoiceDate: row.invoiceDate || '-', customer: row.customer || '-', expenseCode: `<strong>${escapeText(expenseCode)}</strong>`, qty: Number(row.qty || 0).toFixed(2), unit: row.unit || 'BILL', amount: formatExpenseNumber(row.amount), currency: row.currency || 'CNY', rate: Number(row.rate || 1).toFixed(4), total: `<strong>${formatExpenseNumber(expenseRowTotal(row))}</strong>`, unsettledAmount: formatExpenseNumber(expenseUnsettledAmount(row)), description: escapeText(description), direction: `<span class="expense-direction ${expenseDirectionClass(row.direction)}">${escapeText(row.direction || '-')}</span>`, order: `<button class="order-link" data-expense-order="${escapeText(row.order || '')}">${escapeText(row.order || '-')}</button>`, settlement: row.settlement || '-', billable: `<span class="billable-tag ${row.billable === '是' ? 'is-billable' : ''}">${escapeText(row.billable || '-')}</span>`, operation: `<button class="row-action" data-expense-edit="${escapeText(row.id)}">编辑</button>`
      };
      const keys = [...expenseTable.querySelectorAll('thead th[data-expense-column]')].map((header) => header.dataset.expenseColumn);
      return `<tr><td class="expense-select-column"><input type="checkbox" class="expense-select" data-expense-id="${escapeText(row.id)}" aria-label="选择 ${escapeText(expenseCode)}"></td>${keys.map((key) => `<td${key === 'operation' ? ' class="sticky-right sticky-right-operation"' : ''}${key === 'description' ? ` title="${escapeText(description)}"` : ''}>${cells[key] ?? '-'}</td>`).join('')}</tr>`;
    }).join('');
    document.querySelector('#expenseSelectedCount').textContent = document.querySelectorAll('.expense-select:checked').length;
    document.querySelectorAll('.expense-select').forEach((checkbox) => checkbox.addEventListener('change', () => { document.querySelector('#expenseSelectedCount').textContent = document.querySelectorAll('.expense-select:checked').length; }));
    document.querySelectorAll('[data-expense-edit]').forEach((button) => button.addEventListener('click', () => openExpenseEditor(expenseRows.find((row) => row.id === button.dataset.expenseEdit))));
  };
  const updateSummary = () => {
    const income = expenseRows.filter((row) => row.direction === '收入').reduce((sum, row) => sum + expenseRowTotal(row), 0);
    const cost = expenseRows.filter((row) => row.direction === '支出').reduce((sum, row) => sum + expenseRowTotal(row), 0);
    document.querySelector('#expenseIncomeTotal').textContent = formatMoney(income);
    document.querySelector('#expenseCostTotal').textContent = formatMoney(cost);
    document.querySelector('#expenseProfitTotal').textContent = formatMoney(income - cost);
  };
  const closeEditor = () => { editorMount.innerHTML = ''; };
  const openExpenseEditor = (expense = {}) => {
    editorMount.innerHTML = expenseEditorMarkup(expense);
    renderIcons(editorMount);
    document.querySelectorAll('[data-expense-action="close-editor"]').forEach((button) => button.addEventListener('click', closeEditor));
    const form = document.querySelector('#expenseForm');
    form.querySelector('[data-field="expenseOrder"]').addEventListener('change', (event) => { const customer = orderRows.find((row) => row.number === event.target.value)?.customer || ''; form.querySelector('[data-field="expenseCustomer"]').value = customer; });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const values = Object.fromEntries([...form.querySelectorAll('[data-field]')].map((field) => [field.dataset.field, field.value.trim()]));
      if (!values.expenseName || !values.expenseAmount || Number(values.expenseAmount) <= 0) { showToast('请填写费用名称和有效金额'); return; }
      const id = form.dataset.expenseId || `EXP-${String(expenseRows.length + 1).padStart(3, '0')}`;
      const existing = expenseRows.find((row) => row.id === id);
      if (window.companyApi?.getToken()) {
        const order = orderRows.find((row) => row.number === values.expenseOrder);
        const payload = { orderId: order?.id, customerName: values.expenseCustomer, name: values.expenseName, code: existing?.expenseCode || values.expenseName, direction: values.expenseDirection, amount: Number(values.expenseAmount), currency: values.expenseCurrency, exchangeRate: Number(values.expenseRate || 1), quantity: Number(values.expenseQty || 1), settlement: values.expenseSettlement, billable: values.expenseBillable, note: values.expenseNote };
        const submit = form.querySelector('button[type="submit"]');
        submit.disabled = true;
        try {
          await window.companyApi.saveExpense(payload, existing && Number.isInteger(Number(existing.id)) ? Number(existing.id) : null);
          showToast(existing ? '费用已更新' : '费用已保存');
        } catch (error) { showToast(error.message || '费用保存失败'); }
        finally { submit.disabled = false; }
        return;
      }
      const record = { id, rowNo: existing?.rowNo ?? ((expenseRows.length + 1) * 10), reconciliationNo: existing?.reconciliationNo || '', writeoffNo: existing?.writeoffNo || '', voucherNo: existing?.voucherNo || '', invoiceNo: existing?.invoiceNo || '', invoiceDate: existing?.invoiceDate || '', order: values.expenseOrder, customer: values.expenseCustomer, name: values.expenseName, expenseCode: existing?.expenseCode || values.expenseName, direction: values.expenseDirection, amount: Number(values.expenseAmount), currency: values.expenseCurrency, rate: Number(values.expenseRate || 1), qty: Number(values.expenseQty || 1), unit: existing?.unit || 'BILL', contact: values.expenseContact, settlement: values.expenseSettlement, billable: values.expenseBillable, note: values.expenseNote, description: values.expenseNote, unsettledAmount: existing?.unsettledAmount ?? (Number(values.expenseAmount) * Number(values.expenseQty || 1)) };
      if (existing) Object.assign(existing, record); else expenseRows.unshift(record);
      closeEditor(); renderTable(); updateSummary(); showToast(existing ? '费用已更新' : '费用已保存');
    });
  };
  const createBill = async (direction) => {
    const selectedIds = [...document.querySelectorAll('.expense-select:checked')].map((checkbox) => checkbox.dataset.expenseId);
    const selectedRows = expenseRows.filter((row) => selectedIds.includes(row.id) && row.direction === direction);
    if (!selectedRows.length) { showToast(`请先选择一条${direction}费用`); return; }
    if (window.companyApi?.getToken() && selectedRows.every(row => Number.isInteger(Number(row.id)))) {
      try {
        const created = await window.companyApi.createBill(selectedRows.map(row => Number(row.id)));
        showBillingPage(created.billNo);
        showToast(`${created.type}已生成`);
      } catch (error) { showToast(error.message || '账单生成失败'); }
      return;
    }
    const total = selectedRows.reduce((sum, row) => sum + expenseRowTotal(row), 0);
    const prefix = direction === '收入' ? 'AR' : 'AP';
    const bill = { id: `${prefix}-202612-${String(bills.length + 1).padStart(3, '0')}`, type: direction === '收入' ? '收费账单' : '付费账单', direction, order: selectedRows[0].order, customer: selectedRows[0].customer, amount: total, currency: 'CNY', sourceCount: selectedRows.length, status: '草稿', date: '2026-12-20' };
    bills.unshift(bill); selectedRows.forEach((row) => { row.billId = bill.id; }); showBillingPage(bill.id); showToast(`${bill.type}已生成`);
  };
  document.querySelector('#expenseOrderFilter').addEventListener('change', (event) => { activeFilter.order = event.target.value; renderTable(); });
  document.querySelector('#expenseDirectionFilter').addEventListener('change', (event) => { activeFilter.direction = event.target.value; renderTable(); });
  document.querySelector('[data-expense-action="new"]').addEventListener('click', () => openExpenseEditor());
  document.querySelector('[data-expense-action="refresh"]').addEventListener('click', () => { renderTable(); updateSummary(); showToast('费用列表已刷新'); });
  document.querySelector('[data-expense-action="generate-charge"]').addEventListener('click', () => createBill('收入'));
  document.querySelector('[data-expense-action="generate-pay"]').addEventListener('click', () => createBill('支出'));
  document.querySelector('#expenseSelectAll').addEventListener('change', (event) => { document.querySelectorAll('.expense-select').forEach((checkbox) => { checkbox.checked = event.target.checked; }); document.querySelector('#expenseSelectedCount').textContent = document.querySelectorAll('.expense-select:checked').length; });
  renderTable();
  enableColumnTableInteractions(expenseTable, { prefKey: 'freight-expense-table-layout', keyAttribute: 'data-expense-column', minWidth: 64, fixedKeys: ['operation'] });
  updateSummary();
}

function billStatusClass(status) {
  return status === '已生成' ? 'bill-status-done' : status === '待确认' ? 'bill-status-pending' : 'bill-status-draft';
}

const billingColumns = [
  ['id', '账单号', 150], ['type', '类型', 115], ['order', '托单号', 125], ['customer', '客户', 125],
  ['amount', '金额', 125], ['sourceCount', '来源', 75], ['status', '状态', 90], ['date', '日期', 110]
];

function billingDetailMarkup(bill) {
  if (!bill) return '<div class="empty-detail"><span data-icon="receipt"></span><strong>选择一张账单</strong><p>从左侧账单列表查看费用来源和账单明细。</p></div>';
  const sources = expenseRows.filter((row) => row.billId === bill.id);
  return `<div class="billing-detail-heading"><div><span class="eyebrow"><span class="eyebrow-line"></span> ${bill.type}</span><h2>${bill.id}</h2><p>${bill.order} · ${bill.customer}</p></div><div><span class="bill-status ${billStatusClass(bill.status)}">${bill.status}</span><button type="button" class="icon-button billing-detail-close" data-billing-action="close-detail" aria-label="关闭账单详情">×</button></div></div><div class="billing-detail-total"><span>账单金额</span><strong>${formatMoney(bill.amount, bill.currency)}</strong><small>${bill.sourceCount} 条费用记录 · ${bill.date}</small></div><div class="billing-detail-actions"><button class="button button-secondary" data-billing-action="print"><span data-icon="receipt"></span>打印账单</button><button class="button button-secondary" data-billing-action="export">导出账单</button><button class="button button-primary" data-billing-action="confirm">确认账单</button></div><div class="billing-source-heading"><h3>费用来源</h3><span>${sources.length || bill.sourceCount} 条</span></div><div class="billing-source-list">${(sources.length ? sources : [{ name: '已汇总费用', amount: bill.amount, currency: bill.currency, direction: bill.direction, order: bill.order }]).map((row) => `<div class="billing-source-row"><div><strong>${escapeText(row.name || '已汇总费用')}</strong><small>${escapeText(row.order || bill.order)} · ${escapeText(row.direction || bill.direction)}</small></div><span>${formatMoney(expenseRowTotal(row) || row.amount, row.currency)}</span></div>`).join('')}</div>`;
}

function billingPageMarkup(selectedId) {
  const income = bills.filter((bill) => bill.direction === '收入').reduce((sum, bill) => sum + Number(bill.amount), 0);
  const cost = bills.filter((bill) => bill.direction === '支出').reduce((sum, bill) => sum + Number(bill.amount), 0);
  const colgroup = billingColumns.map(([key,,width]) => `<col data-billing-column="${key}" style="width:${width}px">`).join('');
  const headers = billingColumns.map(([key,label]) => `<th data-billing-column="${key}" draggable="true"><span class="table-head-label">${label}</span><span class="resize-handle" title="拖动调整列宽"></span></th>`).join('');
  return `<section class="page-heading order-page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> BILLING CENTER</div><h1 id="pageTitle">帐单管理</h1><p id="pageSubtitle">从订单详情的费用页生成收费账单和付费账单。</p></div><div class="heading-actions"><button class="button button-secondary" data-billing-action="back-expense">返回订单列表</button><button class="button button-secondary" data-billing-action="generate-pay"><span data-icon="receipt"></span>付费账单</button><button class="button button-primary" data-billing-action="generate-charge"><span data-icon="receipt"></span>收费账单</button></div></section><section class="billing-summary-grid"><div><span>收费账单</span><strong>${formatMoney(income)}</strong><small>${bills.filter((bill) => bill.direction === '收入').length} 张账单</small></div><div><span>付费账单</span><strong>${formatMoney(cost)}</strong><small>${bills.filter((bill) => bill.direction === '支出').length} 张账单</small></div><div><span>待确认</span><strong>${bills.filter((bill) => bill.status === '待确认' || bill.status === '草稿').length}</strong><small>需要后续处理</small></div></section><section class="billing-shell panel"><div class="billing-toolbar"><div class="billing-tabs"><button class="billing-tab is-active" data-billing-filter="全部">全部 <span>${bills.length}</span></button><button class="billing-tab" data-billing-filter="收费账单">收费 <span>${bills.filter((bill) => bill.type === '收费账单').length}</span></button><button class="billing-tab" data-billing-filter="付费账单">付费 <span>${bills.filter((bill) => bill.type === '付费账单').length}</span></button><button class="billing-tab" data-billing-filter="待确认">待确认 <span>${bills.filter((bill) => bill.status === '待确认').length}</span></button></div><div class="billing-view-toggle"><button class="is-active" data-billing-view="split">收支分列</button><button data-billing-view="combined">收支合并</button></div></div><div class="billing-layout" id="billingLayout"><div class="billing-list"><table class="data-table billing-table" id="billingTable"><colgroup>${colgroup}</colgroup><thead><tr>${headers}</tr></thead><tbody></tbody></table></div><aside class="billing-detail billing-drawer" id="billingDetail" hidden></aside></div></section>`;
}

function initBillingPage(selectedId) {
  let activeFilter = '全部';
  let selected = bills.find((bill) => bill.id === selectedId) || null;
  let layoutColumns = billingColumns.slice();
  let sortKey = '';
  let sortDir = 1;
  let dragKey = '';
  const detail = document.querySelector('#billingDetail');
  const layout = document.querySelector('#billingLayout');
  const table = document.querySelector('#billingTable');
  const widths = {};
  const preferenceKey = 'freight-billing-layout';
  try {
    const saved = JSON.parse(window.localStorage.getItem(preferenceKey) || '{}');
    Object.assign(widths, saved.widths || saved);
    if (Array.isArray(saved.order)) {
      layoutColumns = saved.order.map((key) => billingColumns.find((column) => column[0] === key)).filter(Boolean);
      layoutColumns = [...layoutColumns, ...billingColumns.filter(([key]) => !layoutColumns.some((column) => column[0] === key))];
    }
  } catch (error) { /* 使用默认列宽 */ }
  const applyWidths = () => {
    layoutColumns.forEach(([key,,width]) => { const col = table.querySelector(`col[data-billing-column="${key}"]`); if (col) col.style.width = `${Number(widths[key]) || width}px`; });
    table.style.width = `${layoutColumns.reduce((sum, [key,,width]) => sum + (Number(widths[key]) || width), 0)}px`;
  };
  const saveLayout = () => window.localStorage.setItem(preferenceKey, JSON.stringify({ order: layoutColumns.map(([key]) => key), widths }));
  const renderHeader = () => {
    table.querySelector('colgroup').innerHTML = layoutColumns.map(([key,,width]) => `<col data-billing-column="${key}" style="width:${Number(widths[key]) || width}px">`).join('');
    table.querySelector('thead').innerHTML = `<tr>${layoutColumns.map(([key, label]) => {
      const sorted = sortKey === key;
      const direction = sorted ? `<span class="table-sort-indicator" aria-hidden="true">${sortDir === 1 ? '↑' : '↓'}</span>` : '';
      return `<th data-billing-column="${key}" draggable="true" aria-sort="${sorted ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'}"><span class="table-head-label">${label}${direction}</span><span class="resize-handle" title="拖动调整列宽"></span></th>`;
    }).join('')}</tr>`;
  };
  const renderDetail = () => {
    detail.hidden = !selected;
    layout.classList.toggle('has-drawer', Boolean(selected));
    detail.innerHTML = billingDetailMarkup(selected);
    if (selected) { renderIcons(detail); bindBillingDetailActions(); }
  };
  const cellMarkup = (bill, key) => {
    if (key === 'id') return `<button class="bill-link" data-bill-id="${escapeText(bill.id)}">${escapeText(bill.id)}</button>`;
    if (key === 'amount') return `<strong>${formatMoney(bill.amount, bill.currency)}</strong>`;
    if (key === 'sourceCount') return `${Number(bill.sourceCount || 0)} 条`;
    if (key === 'status') return `<span class="bill-status ${billStatusClass(bill.status)}">${escapeText(bill.status)}</span>`;
    return escapeText(bill[key] ?? '-');
  };
  const renderTable = () => {
    let rows = bills.filter((bill) => activeFilter === '全部' || bill.type === activeFilter || bill.status === activeFilter);
    if (sortKey) rows = [...rows].sort((left, right) => {
      const a = sortKey === 'amount' || sortKey === 'sourceCount' ? Number(left[sortKey] || 0) : String(left[sortKey] ?? '');
      const b = sortKey === 'amount' || sortKey === 'sourceCount' ? Number(right[sortKey] || 0) : String(right[sortKey] ?? '');
      return typeof a === 'number' ? (a - b) * sortDir : a.localeCompare(b, 'zh-CN', { numeric: true, sensitivity: 'base' }) * sortDir;
    });
    table.querySelector('tbody').innerHTML = rows.map((bill) => `<tr class="${selected?.id === bill.id ? 'is-selected' : ''}" data-bill-id="${escapeText(bill.id)}">${layoutColumns.map(([key]) => `<td>${cellMarkup(bill, key)}</td>`).join('')}</tr>`).join('');
  };
  const generateFromAll = async (direction) => {
    const rows = expenseRows.filter((row) => row.direction === direction && !row.billId);
    if (!rows.length) { showToast(`暂无可生成的${direction}费用`); return; }
    if (window.companyApi?.getToken() && rows.every((row) => Number.isInteger(Number(row.id)))) {
      try {
        const created = await window.companyApi.createBill(rows.map((row) => Number(row.id)));
        showBillingPage(created.billNo);
        showToast(`${created.type}已生成`);
      } catch (error) { showToast(error.message || '账单生成失败'); }
      return;
    }
    const total = rows.reduce((sum, row) => sum + expenseRowTotal(row), 0);
    const prefix = direction === '收入' ? 'AR' : 'AP';
    const bill = { id: `${prefix}-202612-${String(bills.length + 1).padStart(3, '0')}`, type: direction === '收入' ? '收费账单' : '付费账单', direction, order: rows[0].order, customer: rows[0].customer, amount: total, currency: 'CNY', sourceCount: rows.length, status: '草稿', date: '2026-12-20' };
    bills.unshift(bill); rows.forEach((row) => { row.billId = bill.id; }); showBillingPage(bill.id); showToast(`${bill.type}已生成`);
  };
  const bindBillingDetailActions = () => {
    document.querySelectorAll('[data-billing-action="close-detail"]').forEach((button) => button.addEventListener('click', () => { selected = null; renderTable(); renderDetail(); }));
    document.querySelectorAll('[data-billing-action="print"]').forEach((button) => button.addEventListener('click', () => {
      if (!selected) return;
      const sourceRows = expenseRows.filter(row => row.billId === selected.id);
      const sources = sourceRows.length ? sourceRows : [{ name: '已汇总费用', amount: selected.amount, currency: selected.currency, direction: selected.direction, order: selected.order }];
      const printWindow = window.open('', '_blank', 'width=900,height=700');
      if (!printWindow) return showToast('浏览器阻止了打印窗口，请允许弹窗后重试');
      printWindow.document.write(`<html><head><title>${escapeText(selected.id)}</title><style>body{font-family:Arial,"Microsoft YaHei",sans-serif;padding:32px;color:#26384d}h1{font-size:22px}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{padding:10px;border:1px solid #d9e1e8;text-align:left}th{background:#edf3f8}.total{margin-top:20px;text-align:right;font-size:18px;font-weight:700}</style></head><body><h1>${escapeText(selected.type)} ${escapeText(selected.id)}</h1><p>${escapeText(selected.order)} · ${escapeText(selected.customer)} · ${escapeText(selected.date)}</p><table><thead><tr><th>费用名称</th><th>托单号</th><th>收支</th><th>金额</th></tr></thead><tbody>${sources.map(row => `<tr><td>${escapeText(row.name || '已汇总费用')}</td><td>${escapeText(row.order || selected.order)}</td><td>${escapeText(row.direction || selected.direction)}</td><td>${escapeText(formatMoney(expenseRowTotal(row) || row.amount, row.currency))}</td></tr>`).join('')}</tbody></table><div class="total">合计 ${escapeText(formatMoney(selected.amount, selected.currency))}</div></body></html>`);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }));
    document.querySelectorAll('[data-billing-action="export"]').forEach((button) => button.addEventListener('click', () => {
      if (!selected) return;
      const sourceRows = expenseRows.filter(row => row.billId === selected.id);
      const sources = sourceRows.length ? sourceRows : [{ name: '已汇总费用', amount: selected.amount, currency: selected.currency, direction: selected.direction, order: selected.order }];
      const csv = [['账单号', '账单类型', '托单号', '客户', '费用名称', '收支方向', '金额', '币种'], ...sources.map(row => [selected.id, selected.type, row.order || selected.order, selected.customer, row.name || '已汇总费用', row.direction || selected.direction, expenseRowTotal(row) || row.amount, row.currency || selected.currency])].map(line => line.map(csvCell).join(',')).join('\r\n');
      downloadTextFile(`${selected.id}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8');
      showToast('账单已导出');
    }));
    document.querySelectorAll('[data-billing-action="confirm"]').forEach((button) => button.addEventListener('click', async () => {
      if (!selected || selected.status === '已生成') return showToast('当前账单已经确认');
      if (window.companyApi?.getToken() && Number.isInteger(Number(selected.backendId))) {
        button.disabled = true;
        try { await window.companyApi.confirmBill(Number(selected.backendId)); showBillingPage(selected.id); showToast('账单已确认'); }
        catch (error) { button.disabled = false; showToast(error.message || '账单确认失败'); }
        return;
      }
      selected.status = '已生成'; renderTable(); renderDetail(); showToast('账单状态已更新');
    }));
  };
  document.querySelectorAll('[data-billing-filter]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-billing-filter]').forEach((item) => item.classList.remove('is-active')); button.classList.add('is-active'); activeFilter = button.dataset.billingFilter; renderTable(); }));
  document.querySelectorAll('[data-billing-view]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-billing-view]').forEach((item) => item.classList.remove('is-active')); button.classList.add('is-active'); showToast(button.dataset.billingView === 'split' ? '已切换为收支分列' : '已切换为收支合并'); }));
  document.querySelector('[data-billing-action="back-expense"]').addEventListener('click', () => showPage('订单管理'));
  document.querySelector('[data-billing-action="generate-charge"]').addEventListener('click', () => generateFromAll('收入'));
  document.querySelector('[data-billing-action="generate-pay"]').addEventListener('click', () => generateFromAll('支出'));
  table.onclick = (event) => {
    const header = event.target.closest('th[data-billing-column]');
    if (header && !event.target.closest('.resize-handle')) {
      const key = header.dataset.billingColumn;
      sortDir = sortKey === key ? -sortDir : 1;
      sortKey = key;
      renderHeader();
      applyWidths();
      renderTable();
      return;
    }
    const row = event.target.closest('tbody tr[data-bill-id]');
    if (row) {
      selected = bills.find((bill) => bill.id === row.dataset.billId) || selected;
      renderTable();
      renderDetail();
    }
  };
  table.ondragstart = (event) => {
    const header = event.target.closest('th[draggable="true"]');
    if (!header || event.target.closest('.resize-handle')) return event.preventDefault();
    dragKey = header.dataset.billingColumn;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', dragKey);
    header.classList.add('is-dragging');
  };
  table.ondragover = (event) => {
    const target = event.target.closest('th[draggable="true"]');
    if (!target || !dragKey) return;
    event.preventDefault();
    target.classList.add('is-drag-over');
  };
  table.ondragend = () => {
    dragKey = '';
    table.querySelectorAll('th').forEach((header) => header.classList.remove('is-dragging', 'is-drag-over'));
  };
  table.ondrop = (event) => {
    event.preventDefault();
    const target = event.target.closest('th[draggable="true"]');
    if (!dragKey || !target || dragKey === target.dataset.billingColumn) return;
    const from = layoutColumns.findIndex(([key]) => key === dragKey);
    const to = layoutColumns.findIndex(([key]) => key === target.dataset.billingColumn);
    layoutColumns.splice(to, 0, layoutColumns.splice(from, 1)[0]);
    dragKey = '';
    saveLayout();
    renderHeader();
    applyWidths();
    renderTable();
  };
  table.onpointerdown = (event) => {
    const handle = event.target.closest('.resize-handle');
    if (!handle || event.button !== 0) return;
    event.preventDefault();
    const header = handle.closest('th');
    const key = header.dataset.billingColumn;
    const start = header.offsetWidth;
    const x = event.clientX;
    handle.setPointerCapture(event.pointerId);
    handle.onpointermove = (moveEvent) => { widths[key] = Math.max(70, start + moveEvent.clientX - x); applyWidths(); };
    handle.onlostpointercapture = () => { handle.onpointermove = null; saveLayout(); };
  };
  renderHeader();
  applyWidths();
  renderTable();
  renderDetail();
}

function showExpensePage() {
  setActivePage('费用管理');
  contentArea.innerHTML = expensePageMarkup();
  renderIcons(contentArea);
  initExpensePage();
}

function showBillingPage(selectedId) {
  setActivePage('帐单管理');
  contentArea.innerHTML = billingPageMarkup(selectedId);
  renderIcons(contentArea);
  initBillingPage(selectedId);
}

function reconciliationStatusClass(status) {
  return status === '已销账' || status === '已确认' ? 'recon-status-done' : status === '已对账' || status === '已签发' ? 'recon-status-progress' : 'recon-status-pending';
}

function reconciliationPageMarkup() {
  const unpaid = reconciliationRows.filter((row) => row.status === '未对账').length;
  const received = reconciliationRows.filter((row) => row.direction === '收款').reduce((sum, row) => sum + row.amount, 0);
  const paid = reconciliationRows.filter((row) => row.direction === '付款').reduce((sum, row) => sum + row.amount, 0);
  return `<section class="page-heading order-page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> RECONCILIATION</div><h1 id="pageTitle">对帐销帐</h1><p id="pageSubtitle">管理收费、付款对账、发票签发和收付款台账。</p></div><div class="heading-actions"><button class="button button-secondary" data-recon-action="export"><span data-icon="download"></span>导出财务数据</button><button class="button button-primary" data-recon-action="refresh"><span data-icon="refresh"></span>刷新状态</button></div></section><section class="recon-summary-grid"><div><span>待对账</span><strong>${unpaid}</strong><small>收费和付款账单</small></div><div><span>待收款</span><strong>${formatMoney(received)}</strong><small>收款台账合计</small></div><div><span>待付款</span><strong>${formatMoney(paid)}</strong><small>付款台账合计</small></div><div><span>待销账</span><strong>${reconciliationRows.filter((row) => row.status === '已对账').length}</strong><small>已对账待销账</small></div></section><section class="recon-shell panel"><div class="recon-tabs"><button class="recon-tab is-active" data-recon-tab="收费对账">收费对账</button><button class="recon-tab" data-recon-tab="付款对账">付款对账</button><button class="recon-tab" data-recon-tab="收款台账">收款台账</button><button class="recon-tab" data-recon-tab="付款台账">付款台账</button><button class="recon-tab" data-recon-tab="发票管理">发票管理</button><button class="recon-tab" data-recon-tab="销账记录">销账记录</button></div><div class="recon-toolbar"><label>状态<select id="reconStatusFilter"><option value="">全部状态</option><option>未对账</option><option>已对账</option><option>已销账</option><option>待签发</option><option>已确认</option></select></label><span class="recon-toolbar-note">对账确认后可进入发票和销账流程</span></div><div class="recon-layout"><div class="recon-list"><table class="recon-table" id="reconTable"><thead></thead><tbody></tbody></table></div><aside class="recon-detail" id="reconDetail"></aside></div></section>`;
}

function reconDetailMarkup(row, kind) {
  if (!row) return '<div class="empty-detail"><span data-icon="check-circle"></span><strong>选择一条记录</strong><p>查看对账、发票或销账详情。</p></div>';
  if (kind === 'invoice') return `<div class="recon-detail-heading"><div><span class="eyebrow"><span class="eyebrow-line"></span> 发票记录</span><h2>${row.id}</h2><p>${row.bill} · ${row.customer}</p></div><span class="recon-status ${reconciliationStatusClass(row.status)}">${row.status}</span></div><div class="recon-detail-amount"><span>发票金额</span><strong>${formatMoney(row.amount, row.currency)}</strong><small>${row.type} · ${row.issueDate}</small></div><div class="recon-detail-fields"><div><small>关联托单</small><strong>${row.order}</strong></div><div><small>发票状态</small><strong>${row.confirmation}</strong></div><div><small>账单号</small><strong>${row.bill}</strong></div><div><small>开票类型</small><strong>${row.type}</strong></div></div><div class="recon-detail-actions">${row.status === '待签发' ? `<button class="button button-primary" data-recon-action="issue-invoice" data-recon-id="${row.id}" data-recon-kind="invoice">签发发票</button>` : row.status === '已签发' ? `<button class="button button-primary" data-recon-action="confirm-invoice" data-recon-id="${row.id}" data-recon-kind="invoice">确认发票</button>` : '<span class="recon-action-complete">发票已确认</span>'}</div>`;
  if (kind === 'writeoff') return `<div class="recon-detail-heading"><div><span class="eyebrow"><span class="eyebrow-line"></span> 销账记录</span><h2>${row.id}</h2><p>${row.bill} · ${row.customer}</p></div><span class="recon-status recon-status-done">已完成</span></div><div class="recon-detail-amount"><span>销账金额</span><strong>${formatMoney(row.amount, row.currency)}</strong><small>${row.type} · ${row.date}</small></div><div class="recon-detail-fields"><div><small>关联托单</small><strong>${row.order}</strong></div><div><small>操作人</small><strong>${row.operator}</strong></div><div><small>账单号</small><strong>${row.bill}</strong></div><div><small>备注</small><strong>${row.note}</strong></div></div>`;
  return `<div class="recon-detail-heading"><div><span class="eyebrow"><span class="eyebrow-line"></span> ${row.type}</span><h2>${row.bill}</h2><p>${row.order} · ${row.customer}</p></div><span class="recon-status ${reconciliationStatusClass(row.status)}">${row.status}</span></div><div class="recon-detail-amount"><span>${row.direction === '收款' ? '应收金额' : '应付金额'}</span><strong>${formatMoney(row.amount, row.currency)}</strong><small>到期日 ${row.dueDate}</small></div><div class="recon-detail-fields"><div><small>客户 / 收款方</small><strong>${row.account}</strong></div><div><small>发票状态</small><strong>${row.invoiceStatus}</strong></div><div><small>关联托单</small><strong>${row.order}</strong></div><div><small>来源账单</small><strong>${row.bill}</strong></div></div><div class="recon-detail-actions">${row.status === '未对账' ? `<button class="button button-primary" data-recon-action="reconcile" data-recon-id="${row.id}" data-recon-kind="recon">确认对账</button>` : row.status === '已对账' ? `<button class="button button-primary" data-recon-action="writeoff" data-recon-id="${row.id}" data-recon-kind="recon">${row.direction === '收款' ? '收款销账' : '付款销账'}</button>` : '<span class="recon-action-complete">当前记录已完成销账</span>'}</div>`;
}

function initReconciliationPage() {
  let activeTab = '收费对账';
  let activeStatus = '';
  let selected = reconciliationRows[0];
  let selectedKind = 'recon';
  const table = document.querySelector('#reconTable');
  const detail = document.querySelector('#reconDetail');
  const tabRows = () => {
    if (activeTab === '收费对账') return reconciliationRows.filter((row) => row.type === '收费对账');
    if (activeTab === '付款对账') return reconciliationRows.filter((row) => row.type === '付款对账');
    if (activeTab === '收款台账') return reconciliationRows.filter((row) => row.direction === '收款');
    if (activeTab === '付款台账') return reconciliationRows.filter((row) => row.direction === '付款');
    if (activeTab === '发票管理') return invoiceRows;
    return writeoffRows;
  };
  const bindDetailActions = () => { detail.querySelectorAll('[data-recon-action]').forEach((button) => button.addEventListener('click', (event) => { event.stopPropagation(); handleAction(button.dataset.reconAction, button.dataset.reconId, button.dataset.reconKind); })); };
  const renderDetail = () => { detail.innerHTML = reconDetailMarkup(selected, selectedKind); renderIcons(detail); bindDetailActions(); };
  const renderTable = () => {
    let rows = tabRows();
    if (activeStatus) rows = rows.filter((row) => row.status === activeStatus || row.invoiceStatus === activeStatus);
    let headerDefs = [];
    if (activeTab === '发票管理') headerDefs = [['id', '发票号'], ['bill', '账单号'], ['order', '托单号'], ['customer', '客户'], ['amount', '金额'], ['status', '状态'], ['issueDate', '开票日期'], ['operation', '操作']];
    else if (activeTab === '销账记录') headerDefs = [['id', '记录号'], ['bill', '账单号'], ['order', '托单号'], ['type', '类型'], ['customer', '客户'], ['amount', '金额'], ['operator', '操作人'], ['date', '日期']];
    else headerDefs = [['bill', '账单号'], ['order', '托单号'], ['account', activeTab === '收款台账' || activeTab === '付款台账' ? '往来方' : '客户'], ['amount', '金额'], ['dueDate', '到期日'], ['status', '状态'], ['invoiceStatus', '发票'], ['operation', '操作']];
    table.querySelector('colgroup')?.remove();
    table.insertAdjacentHTML('afterbegin', `<colgroup>${headerDefs.map(([key]) => `<col data-recon-column="${key}" style="width:110px">`).join('')}</colgroup>`);
    table.querySelector('thead').innerHTML = `<tr>${headerDefs.map(([key, header]) => `<th data-recon-column="${key}" draggable="true"><span class="table-head-label">${header}</span><span class="resize-handle" title="拖动调整列宽"></span></th>`).join('')}</tr>`;
    table.querySelector('tbody').innerHTML = rows.map((row) => {
      const kind = activeTab === '发票管理' ? 'invoice' : activeTab === '销账记录' ? 'writeoff' : 'recon';
      const action = kind === 'invoice' ? (row.status === '待签发' ? `<button class="row-action" data-recon-action="issue-invoice" data-recon-id="${row.id}" data-recon-kind="invoice">签发</button>` : row.status === '已签发' ? `<button class="row-action" data-recon-action="confirm-invoice" data-recon-id="${row.id}" data-recon-kind="invoice">确认</button>` : '<span class="recon-action-muted">已确认</span>') : kind === 'writeoff' ? '<span class="recon-action-muted">已记录</span>' : row.status === '未对账' ? `<button class="row-action" data-recon-action="reconcile" data-recon-id="${row.id}" data-recon-kind="recon">确认对账</button>` : row.status === '已对账' ? `<button class="row-action" data-recon-action="writeoff" data-recon-id="${row.id}" data-recon-kind="recon">销账</button>` : '<span class="recon-action-muted">已完成</span>';
      if (kind === 'invoice') return `<tr data-recon-id="${row.id}" data-recon-kind="invoice"><td><button class="bill-link">${row.id}</button></td><td>${row.bill}</td><td>${row.order}</td><td>${row.customer}</td><td><strong>${formatMoney(row.amount, row.currency)}</strong></td><td><span class="recon-status ${reconciliationStatusClass(row.status)}">${row.status}</span></td><td>${row.issueDate}</td><td>${action}</td></tr>`;
      if (kind === 'writeoff') return `<tr data-recon-id="${row.id}" data-recon-kind="writeoff"><td>${row.id}</td><td>${row.bill}</td><td>${row.order}</td><td>${row.type}</td><td>${row.customer}</td><td><strong>${formatMoney(row.amount, row.currency)}</strong></td><td>${row.operator}</td><td>${row.date}</td></tr>`;
      return `<tr data-recon-id="${row.id}" data-recon-kind="recon"><td><button class="bill-link">${row.bill}</button></td><td>${row.order}</td><td>${row.account}</td><td><strong>${formatMoney(row.amount, row.currency)}</strong></td><td>${row.dueDate}</td><td><span class="recon-status ${reconciliationStatusClass(row.status)}">${row.status}</span></td><td>${row.invoiceStatus}</td><td>${action}</td></tr>`;
    }).join('');
    table.querySelectorAll('tbody tr').forEach((row) => row.classList.toggle('is-selected', row.dataset.reconId === selected?.id));
    table.querySelectorAll('tbody tr').forEach((row) => row.addEventListener('click', () => { selectedKind = row.dataset.reconKind; selected = selectedKind === 'invoice' ? invoiceRows.find((item) => item.id === row.dataset.reconId) : selectedKind === 'writeoff' ? writeoffRows.find((item) => item.id === row.dataset.reconId) : reconciliationRows.find((item) => item.id === row.dataset.reconId); renderTable(); renderDetail(); }));
    table.querySelectorAll('[data-recon-action]').forEach((button) => button.addEventListener('click', (event) => { event.stopPropagation(); handleAction(button.dataset.reconAction, button.dataset.reconId, button.dataset.reconKind); }));
    enableColumnTableInteractions(table, { prefKey: `freight-reconciliation-${activeTab}`, keyAttribute: 'data-recon-column', minWidth: 70, fixedKeys: ['operation'] });
  };
  const setTab = (tab) => { activeTab = tab; document.querySelectorAll('[data-recon-tab]').forEach((item) => item.classList.toggle('is-active', item.dataset.reconTab === tab)); const rows = tabRows(); selectedKind = tab === '发票管理' ? 'invoice' : tab === '销账记录' ? 'writeoff' : 'recon'; selected = rows[0]; renderTable(); renderDetail(); };
  const handleAction = (action, id, kind) => {
    if (window.companyApi?.getToken()) {
      const backendId = Number((kind === 'invoice' ? invoiceRows : reconciliationRows).find(item => item.id === id)?.backendId || id);
      if (kind === 'recon' && action === 'reconcile') return window.companyApi.request(`/api/v1/reconciliations/${backendId}/confirm`, { method: 'POST', body: {} }).then(() => window.companyApi.refresh()).then(() => showToast('账单已完成对账')).catch(error => showToast(error.message || '对账失败'));
      if (kind === 'recon' && action === 'writeoff') return window.companyApi.request(`/api/v1/reconciliations/${backendId}/writeoff`, { method: 'POST', body: {} }).then(() => window.companyApi.refresh()).then(() => showToast('账单已完成销账')).catch(error => showToast(error.message || '销账失败'));
      if (kind === 'invoice' && action === 'issue-invoice') return window.companyApi.request(`/api/v1/invoices/${backendId}/issue`, { method: 'POST', body: {} }).then(() => window.companyApi.refresh()).then(() => showToast('发票已签发')).catch(error => showToast(error.message || '发票签发失败'));
      if (kind === 'invoice' && action === 'confirm-invoice') return window.companyApi.request(`/api/v1/invoices/${backendId}/confirm`, { method: 'POST', body: {} }).then(() => window.companyApi.refresh()).then(() => showToast('发票已确认')).catch(error => showToast(error.message || '发票确认失败'));
    }
    if (kind === 'recon') {
      const row = reconciliationRows.find((item) => item.id === id);
      if (action === 'reconcile') { row.status = '已对账'; showToast('账单已完成对账'); }
      if (action === 'create-invoice') { if (!invoiceRows.some((item) => item.bill === row.bill)) invoiceRows.unshift({ id: `INV-${String(invoiceRows.length + 1).padStart(3, '0')}`, bill: row.bill, type: '增值税普通发票', direction: row.direction, order: row.order, customer: row.customer, amount: row.amount, currency: row.currency, status: '待签发', issueDate: '-', confirmation: '待确认' }); row.invoiceStatus = '待签发'; setTab('发票管理'); showToast('发票签发记录已生成'); return; }
      if (action === 'writeoff') { row.status = '已销账'; writeoffRows.unshift({ id: `WO-${String(writeoffRows.length + 1).padStart(3, '0')}`, bill: row.bill, type: row.direction === '收款' ? '收款销账' : '付款销账', direction: row.direction, order: row.order, customer: row.customer, amount: row.amount, currency: row.currency, date: '2026-12-20', operator: '刘莉莉', note: '已核对收付款记录' }); showToast(`${row.direction === '收款' ? '收款' : '付款'}已完成销账`); }
    } else if (kind === 'invoice') {
      const row = invoiceRows.find((item) => item.id === id);
      if (action === 'issue-invoice') { row.status = '已签发'; row.issueDate = '2026-12-20'; showToast('发票已签发'); }
      if (action === 'confirm-invoice') { row.status = '已确认'; row.confirmation = '已确认'; const recon = reconciliationRows.find((item) => item.bill === row.bill); if (recon) recon.invoiceStatus = '已确认'; const bill = bills.find((item) => item.id === row.bill); if (bill) bill.status = '已生成'; showToast('发票已确认，关联账单已刷新'); }
    }
    renderTable(); renderDetail();
  };
  document.querySelectorAll('[data-recon-tab]').forEach((button) => button.addEventListener('click', () => setTab(button.dataset.reconTab)));
  document.querySelector('#reconStatusFilter').addEventListener('change', (event) => { activeStatus = event.target.value; renderTable(); });
  document.querySelector('[data-recon-action="refresh"]').addEventListener('click', () => { renderTable(); renderDetail(); showToast('对账状态已刷新'); });
  document.querySelector('[data-recon-action="export"]').addEventListener('click', () => {
    const rows = tabRows();
    if (!rows.length) return showToast('当前页没有可导出的财务记录');
    let headerDefs;
    if (activeTab === '发票管理') headerDefs = [['id', '发票号'], ['bill', '账单号'], ['order', '托单号'], ['customer', '客户'], ['amount', '金额'], ['currency', '币种'], ['status', '状态'], ['issueDate', '开票日期'], ['confirmation', '确认状态']];
    else if (activeTab === '销账记录') headerDefs = [['id', '记录号'], ['bill', '账单号'], ['order', '托单号'], ['type', '类型'], ['customer', '客户'], ['amount', '金额'], ['currency', '币种'], ['operator', '操作人'], ['date', '日期'], ['note', '备注']];
    else headerDefs = [['bill', '账单号'], ['order', '托单号'], ['account', activeTab === '收款台账' || activeTab === '付款台账' ? '往来方' : '客户'], ['amount', '金额'], ['currency', '币种'], ['dueDate', '到期日'], ['status', '状态'], ['invoiceStatus', '发票状态']];
    const csv = [headerDefs.map(([, label]) => label), ...rows.map(row => headerDefs.map(([key]) => row[key] ?? ''))]
      .map(line => line.map(csvCell).join(',')).join('\r\n');
    downloadTextFile(`财务数据-${activeTab}-${localDay()}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8');
    showToast(`${activeTab}数据已导出`);
  });
  renderTable(); renderDetail();
}

function showReconciliationPage() {
  setActivePage('对帐销帐');
  contentArea.innerHTML = reconciliationPageMarkup();
  renderIcons(contentArea);
  initReconciliationPage();
}

function businessRecordFor(row) {
  const portArea = row.portArea || '';
  const cutoffDate = row.cutOffDate || '';
  const isSigned = row.status === '已签单';
  const isDanger = row.status === '异常';
  return { ...row, shipper: row.customer || '未填写', contract: row.contract || '-', boxes: containerSummary(row) || '-', portArea, cutoffDate, cutoffDateTime: [cutoffDate, row.cutOffTime].filter(Boolean).join(' '), loadingDate: row.loadingDate || (isSigned ? '2026-12-19' : '待安排'), fleet: row.fleet || '待安排', driverSeal: row.driverSeal || '待补充', customs: row.declaration || (isDanger ? '待核对' : '已收到'), billConfirm: row.billConfirm || '待确认', cutoff: isSigned ? '已完成' : '待处理', manifest: isSigned ? '已提交' : '待处理', vgm: row.vgm || (isSigned ? '已提交' : '待提交'), insurance: row.insurance || '客户自理', portInfo: row.portInfo || portArea, closingTime: row.closingTime || '', stacking: isSigned ? '已完成' : '待安排', stowage: isSigned ? '已配载' : '待安排', billRequest: row.billRequest || '客户确认后签发', bookingBill: row.bill || '待生成', customerBill: row.bill || '待生成', billNote: row.billRemark || '待补充', feeNote: row.feeNote || '待录入', operationNote: row.note || '待补充', destinationAgent: row.destinationAgent || '待补充', paymentMethod: row.settlement || '月结', socCoc: row.socCoc || 'COC', transportMode: row.transportMode || 'CY-CY', doorPort: row.doorPort || '到港', cargoName: row.cargoName || '待补充', marks: row.marks || '-', shipperDetail: row.shipperDetail || row.customer || '待补充', consigneeDetail: row.consignee || '待补充', notifyParty: row.notify || '待补充', pieces: row.pieces || '-', weight: row.weight || '-', volume: row.volume || '-' };
}

function businessRowMarkup(row) {
  const record = Object.fromEntries(Object.entries(businessRecordFor(row)).map(([key,value]) => [key,escapeText(value)]));
  return `<tr data-business-number="${record.number}"><td class="business-select-column business-sticky-left business-sticky-select"><input type="checkbox" class="business-select" data-business-number="${record.number}" aria-label="选择 ${record.number}"></td>${businessColumns.map(([key]) => {
    const stickyClass = businessStickyClass(key);
    if (key === 'status') return `<td class="${stickyClass}" data-business-col="${key}"><span class="order-status ${statusClass(record[key])}"><i></i>${record[key]}</span></td>`;
    if (key === 'number') return `<td class="${stickyClass}" data-business-col="${key}"><button class="order-link" data-business-view="${record.number}">${record[key]}</button></td>`;
    if (key === 'operation') return `<td class="${stickyClass}" data-business-col="${key}"><div class="row-actions"><button class="row-action" data-business-view="${record.number}">查看 / 编辑</button></div></td>`;
    return `<td class="${stickyClass}" data-business-col="${key}" title="${record[key] || ''}">${record[key] || '-'}</td>`;
  }).join('')}</tr>`;
}

function businessPageMarkup() {
  const colgroup = `<col class="business-select-column" style="width:42px">${businessColumns.map(([key, , width]) => `<col data-business-col="${key}" style="width:${width}px">`).join('')}`;
  const headers = businessColumns.map(([key, label]) => `<th class="${businessStickyClass(key)}" data-business-col="${key}" draggable="${!lockedBusinessColumns.has(key) && key !== 'operation'}"><span class="table-head-label">${label}</span><span class="resize-handle" title="拖动调整列宽"></span></th>`).join('');
  return `<section class="page-heading order-page-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> BUSINESS REGISTER</div><h1 id="pageTitle">业务总表</h1><p id="pageSubtitle">集中查看托单、船期、节点和业务备注。</p></div><div class="heading-actions order-view-actions"><button class="button button-secondary" data-business-action="orders">返回订单列表</button><button class="button button-secondary" data-business-action="save-filter"><span data-icon="check"></span>保存筛选</button><button class="button button-primary" data-business-action="export"><span data-icon="download"></span>导出业务记录</button></div></section><section class="business-panel panel"><div class="business-toolbar"><div class="business-filter-group"><label>快速筛选<input id="businessSearch" placeholder="托单号 / 客户 / 船名 / 备注"></label><label>状态<select id="businessStatus"><option value="全部">全部状态</option>${optionsFor(orderStatuses)}</select></label><button class="toolbar-button" data-business-action="refresh"><span data-icon="refresh"></span>刷新</button></div><div class="business-toolbar-actions"><button class="toolbar-button" data-business-action="column-picker"><span data-icon="table"></span>显示列</button><button class="toolbar-button" data-business-action="reset-columns">恢复默认列</button></div></div><div class="business-column-picker" id="businessColumnPicker" hidden><div class="column-picker-heading"><strong>显示列</strong><span>锁定列始终显示，其他字段可按需隐藏</span></div><div class="column-picker-options">${businessColumns.map(([key, label]) => `<label><input type="checkbox" data-business-column-toggle="${key}" ${lockedBusinessColumns.has(key) ? 'disabled' : ''} checked>${label}</label>`).join('')}</div></div><div class="business-table-wrap"><table class="business-table" id="businessTable"><colgroup>${colgroup}</colgroup><thead><tr><th class="business-select-column business-sticky-left business-sticky-select"><input type="checkbox" aria-label="选择全部业务记录"></th>${headers}</tr></thead><tbody>${orderRows.map(businessRowMarkup).join('')}</tbody></table></div><div class="business-footer"><span>共 <strong id="businessVisibleCount">${orderRows.length}</strong> 条业务记录</span><span>横向滚动可查看完整业务字段，左侧锁定状态、HYJ号和托运人</span></div></section>`;
}

function initBusinessTable() {
  const search = document.querySelector('#businessSearch');
  const status = document.querySelector('#businessStatus');
  const table = document.querySelector('#businessTable');
  const picker = document.querySelector('#businessColumnPicker');
  const filterStorageKey = 'hanyuan-business-filter';
  const applyFilters = () => {
    const searchValue = search.value.trim().toLowerCase();
    const statusValue = status.value;
    let visible = 0;
    table.querySelectorAll('tbody tr').forEach((row) => {
      const source = orderRows.find((item) => item.number === row.dataset.businessNumber);
      const record = businessRecordFor(source);
      const matchesText = !searchValue || Object.values(record).some((value) => String(value || '').toLowerCase().includes(searchValue));
      const matchesStatus = statusValue === '全部' || record.status === statusValue;
      row.hidden = !(matchesText && matchesStatus);
      if (!row.hidden) visible += 1;
    });
    document.querySelector('#businessVisibleCount').textContent = visible;
  };
  const applyColumns = () => {
    document.querySelectorAll('[data-business-column-toggle]').forEach((checkbox) => {
      document.querySelectorAll(`[data-business-col="${checkbox.dataset.businessColumnToggle}"]`).forEach((cell) => cell.classList.toggle('business-col-hidden', !checkbox.checked));
    });
  };
  const openDetail = (number) => showOrderDetail(number, '业务总表');
  document.querySelector('[data-business-action="orders"]').addEventListener('click', () => showPage('订单管理'));
  search.addEventListener('input', applyFilters);
  status.addEventListener('change', applyFilters);
  document.querySelector('[data-business-action="refresh"]').addEventListener('click', () => { applyFilters(); showToast('业务总表已刷新'); });
  document.querySelector('[data-business-action="export"]').addEventListener('click', () => {
    const rows = [...table.querySelectorAll('tbody tr:not([hidden])')].map(item => orderRows.find(row => row.number === item.dataset.businessNumber)).filter(Boolean);
    if (!rows.length) return showToast('当前筛选范围没有可导出的业务记录');
    const csv = [businessColumns.map(([, label]) => label), ...rows.map(row => {
      const record = businessRecordFor(row);
      return businessColumns.map(([key]) => record[key] ?? '');
    })].map(line => line.map(csvCell).join(',')).join('\r\n');
    downloadTextFile(`业务总表-${localDay()}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8');
    showToast('业务记录已导出');
  });
  document.querySelector('[data-business-action="save-filter"]').addEventListener('click', () => { window.localStorage.setItem(filterStorageKey, JSON.stringify({ search: search.value, status: status.value })); showToast('常用筛选已保存'); });
  document.querySelector('[data-business-action="column-picker"]').addEventListener('click', () => { picker.hidden = !picker.hidden; });
  document.querySelector('[data-business-action="reset-columns"]').addEventListener('click', () => { document.querySelectorAll('[data-business-column-toggle]').forEach((checkbox) => { checkbox.checked = true; }); applyColumns(); showToast('已恢复默认列'); });
  document.querySelectorAll('[data-business-column-toggle]').forEach((checkbox) => checkbox.addEventListener('change', applyColumns));
  document.querySelectorAll('[data-business-view]').forEach((button) => button.addEventListener('click', () => openDetail(button.dataset.businessView)));
  try {
    const saved = JSON.parse(window.localStorage.getItem(filterStorageKey) || 'null');
    if (saved) { search.value = saved.search || ''; status.value = saved.status || '全部'; }
  } catch (error) { /* 本地存储不可用时继续使用当前筛选 */ }
  applyFilters(); applyColumns();
  enableColumnTableInteractions(table, { prefKey: 'freight-business-table-layout', keyAttribute: 'data-business-col', minWidth: 64, fixedKeys: [...lockedBusinessColumns, 'operation'] });
}

function initOrderDetail(row, returnPage) {
  document.querySelector('[data-action="back-orders"]').addEventListener('click', () => showPage(returnPage));
  document.querySelector('[data-action="tracking-page"]').addEventListener('click', () => showTrackingPage(row.number));
  const tabs = [...contentArea.querySelectorAll('[data-detail-tab]')];
  const readDetail = () => {
    const values = Object.fromEntries([...contentArea.querySelectorAll('[data-detail-field]')].map(f => [f.dataset.detailField,f.value.trim()]));
    return { ...row, ...values };
  };
  const readContainerRows = () => [...contentArea.querySelectorAll('.detail-container-table tbody tr')].map((tr) => {
    const values = Object.fromEntries(
      [...tr.querySelectorAll('[data-container-field]')]
        .map((field) => [field.dataset.containerField, field.value.trim()])
    );
    return {
      number: values.number || '',
      seal: values.seal || '',
      type: values.type || '',
      qty: Math.max(1, Number(values.qty || 1)),
      pieces: values.pieces || '',
      packageType: values.packageType || '',
      weight: Number(values.weight || 0),
      volume: Number(values.volume || 0),
      note: values.note || ''
    };
  });
  function selectTab(key) {
    tabs.forEach(item => item.classList.toggle('is-active', item.dataset.detailTab === key));
    contentArea.querySelectorAll('[data-detail-panel]').forEach(panel => panel.classList.toggle('is-active', panel.dataset.detailPanel === key));
    if (key === 'output') contentArea.querySelector('.bill-preview').innerHTML = billPreview(readDetail());
  }
  tabs.forEach(tab => tab.onclick = () => selectTab(tab.dataset.detailTab));
  contentArea.querySelectorAll('[data-bill-export]').forEach(btn => btn.onclick = () => exportBill(readDetail(),btn.dataset.billExport));
  contentArea.querySelectorAll('[data-detail-remove]').forEach(button => button.onclick = () => button.closest('tr')?.remove());
  const expenseEditorMount = contentArea.querySelector('#detailExpenseEditorMount');
  const closeExpenseEditor = () => { if (expenseEditorMount) expenseEditorMount.innerHTML = ''; };
  const openExpenseEditor = (expense = {}, direction = '支出') => {
    if (!expenseEditorMount) return;
    expenseEditorMount.innerHTML = expenseEditorMarkup({ ...expense, order: row.number, customer: row.customer, direction: expense.direction || direction });
    renderIcons(expenseEditorMount);
    expenseEditorMount.querySelectorAll('[data-expense-action="close-editor"]').forEach((button) => button.addEventListener('click', closeExpenseEditor));
    const form = expenseEditorMount.querySelector('#expenseForm');
    const orderField = form.querySelector('[data-field="expenseOrder"]');
    orderField.value = row.number;
    orderField.disabled = true;
    form.querySelector('[data-field="expenseCustomer"]').value = row.customer || '';
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const values = Object.fromEntries([...form.querySelectorAll('[data-field]')].map((field) => [field.dataset.field, field.value.trim()]));
      if (!values.expenseName || !values.expenseAmount || Number(values.expenseAmount) <= 0) return showToast('请填写费用名称和有效金额');
      const id = form.dataset.expenseId || `EXP-${String(expenseRows.length + 1).padStart(3, '0')}`;
      const existing = expenseRows.find((item) => item.id === id);
      if (window.companyApi?.getToken() && (!existing || Number.isInteger(Number(existing.id)))) {
        const payload = { orderId: row.id, customerName: row.customer, name: values.expenseName, code: existing?.expenseCode || values.expenseName, direction: values.expenseDirection, amount: Number(values.expenseAmount), currency: values.expenseCurrency, exchangeRate: Number(values.expenseRate || 1), quantity: Number(values.expenseQty || 1), settlement: values.expenseSettlement, billable: values.expenseBillable, note: values.expenseNote };
        const submit = form.querySelector('button[type="submit"]');
        submit.disabled = true;
        try {
          await window.companyApi.saveExpense(payload, existing ? Number(existing.id) : null);
          showOrderDetail(row.number, returnPage);
          contentArea.querySelector('[data-detail-tab="fee"]')?.click();
          showToast(existing ? '费用已更新' : '费用已保存');
        } catch (error) { showToast(error.message || '费用保存失败'); }
        finally { submit.disabled = false; }
        return;
      }
      const record = { id, rowNo: existing?.rowNo ?? ((expenseRows.length + 1) * 10), reconciliationNo: existing?.reconciliationNo || '', writeoffNo: existing?.writeoffNo || '', voucherNo: existing?.voucherNo || '', invoiceNo: existing?.invoiceNo || '', invoiceDate: existing?.invoiceDate || '', order: row.number, customer: row.customer, name: values.expenseName, expenseCode: existing?.expenseCode || values.expenseName, direction: values.expenseDirection, amount: Number(values.expenseAmount), currency: values.expenseCurrency, rate: Number(values.expenseRate || 1), qty: Number(values.expenseQty || 1), unit: existing?.unit || 'BILL', contact: values.expenseContact, settlement: values.expenseSettlement, billable: values.expenseBillable, note: values.expenseNote, description: values.expenseNote, unsettledAmount: existing?.unsettledAmount ?? (Number(values.expenseAmount) * Number(values.expenseQty || 1)) };
      if (existing) Object.assign(existing, record); else expenseRows.unshift(record);
      showOrderDetail(row.number, returnPage);
      contentArea.querySelector('[data-detail-tab="fee"]').click();
      showToast(existing ? '费用已更新' : '费用已保存');
    });
  };
  const appendInlineExpenseRow = (direction) => {
    const table = contentArea.querySelector(`[data-detail-expense-table="${direction === '收入' ? 'income' : 'outgoing'}"]`);
    const tbody = table?.querySelector('tbody');
    if (!tbody) return;
    tbody.querySelector('.detail-empty-cell')?.closest('tr')?.remove();
    const inline = document.createElement('tbody');
    inline.innerHTML = detailExpenseInlineRowMarkup(direction, row).trim();
    const inlineRow = inline.firstElementChild;
    tbody.appendChild(inlineRow);
    const firstField = inlineRow.querySelector('[data-inline-field="customer"], [data-inline-field="expenseName"]');
    firstField?.focus();
    inlineRow.querySelector('[data-inline-cancel]')?.addEventListener('click', () => inlineRow.remove());
    inlineRow.querySelector('[data-inline-save]')?.addEventListener('click', () => {
      const values = Object.fromEntries([...inlineRow.querySelectorAll('[data-inline-field]')].map((field) => [field.dataset.inlineField, field.value.trim()]));
      const amount = Number(values.amount);
      const qty = Number(values.qty || 1);
      if (!values.expenseName || !Number.isFinite(amount) || amount <= 0 || !Number.isFinite(qty) || qty <= 0) {
        showToast('请填写费用名称、数量和有效金额');
        return;
      }
      const rate = Number(values.rate || 1);
      if (window.companyApi?.getToken() && Number.isInteger(Number(row.id))) {
        const saveButton = inlineRow.querySelector('[data-inline-save]');
        saveButton.disabled = true;
        window.companyApi.saveExpense({ orderId: row.id, customerName: values.customer || row.customer || '', name: values.expenseName, code: values.expenseName, direction, amount, currency: values.currency || 'CNY', exchangeRate: Number.isFinite(rate) && rate > 0 ? rate : 1, quantity: qty, settlement: values.settlement || '', billable: values.billable || '是', note: values.description || '' })
          .then(() => { showOrderDetail(row.number, returnPage); contentArea.querySelector('[data-detail-tab="fee"]')?.click(); showToast(`${direction === '收入' ? '收费' : '付费'}费用已添加`); })
          .catch(error => { saveButton.disabled = false; showToast(error.message || '费用保存失败'); });
        return;
      }
      const nextRowNo = Math.max(0, ...expenseRows.map((item) => Number(item.rowNo) || 0)) + 10;
      expenseRows.push({
        id: `EXP-${String(expenseRows.length + 1).padStart(3, '0')}`,
        rowNo: nextRowNo,
        reconciliationNo: '', writeoffNo: '', voucherNo: '', invoiceNo: '', invoiceDate: values.invoiceDate || '',
        order: row.number, customer: values.customer || row.customer || '', name: values.expenseName,
        expenseCode: values.expenseName, direction, amount, currency: values.currency || 'CNY', rate: Number.isFinite(rate) && rate > 0 ? rate : 1,
        qty, unit: values.unit || 'BILL', contact: values.customer || row.customer || '', settlement: values.settlement || '',
        billable: values.billable || '是', note: values.description || '', description: values.description || '', date: localDay(),
        unsettledAmount: amount * qty
      });
      showOrderDetail(row.number, returnPage);
      contentArea.querySelector('[data-detail-tab="fee"]')?.click();
      showToast(`${direction === '收入' ? '收费' : '付费'}费用已添加`);
    });
  };
  contentArea.querySelectorAll('[data-detail-add]').forEach((button) => button.onclick = () => {
    if (button.dataset.detailAdd === 'container') {
      const tbody = contentArea.querySelector('.detail-container-table tbody');
      if (!tbody) return;
      tbody.insertAdjacentHTML('beforeend', detailContainerRowMarkup());
      const rowElement = tbody.lastElementChild;
      rowElement?.querySelector('[data-container-field="number"]')?.focus();
      rowElement?.querySelector('[data-detail-remove="container"]')?.addEventListener('click', () => rowElement.remove());
      return;
    }
    appendInlineExpenseRow(button.dataset.detailAdd === 'income' ? '收入' : '支出');
  });
  contentArea.querySelectorAll('[data-detail-expense-edit]').forEach((button) => button.addEventListener('click', () => {
    const expense = expenseRows.find((item) => item.id === button.dataset.detailExpenseEdit);
    if (expense) openExpenseEditor(expense, expense.direction);
  }));
  contentArea.querySelectorAll('[data-detail-expense-select-all]').forEach((selectAll) => {
    selectAll.addEventListener('change', () => {
      contentArea.querySelectorAll(`[data-detail-expense-table="${selectAll.dataset.detailExpenseSelectAll}"] .detail-expense-select`).forEach((checkbox) => { checkbox.checked = selectAll.checked; });
    });
  });
  contentArea.querySelectorAll('[data-detail-generate-bill]').forEach((button) => button.addEventListener('click', async () => {
    const direction = button.dataset.detailGenerateBill === '收入' ? '收入' : '支出';
    const selectedIds = [...contentArea.querySelectorAll('.detail-expense-select:checked')].map((checkbox) => checkbox.dataset.detailExpenseSelect);
    const selectedRows = expenseRows.filter((expense) => selectedIds.includes(expense.id) && expense.direction === direction && expense.order === row.number);
    if (!selectedRows.length) return showToast(`请先选择一条${direction === '收入' ? '收费' : '付费'}费用`);
    if (window.companyApi?.getToken() && selectedRows.every(expense => Number.isInteger(Number(expense.id)))) {
      try {
        const created = await window.companyApi.createBill(selectedRows.map(expense => Number(expense.id)));
        showOrderDetail(row.number, returnPage);
        contentArea.querySelector('[data-detail-tab="fee"]')?.click();
        showToast(`${created.type}已生成`);
      } catch (error) { showToast(error.message || '账单生成失败'); }
      return;
    }
    const total = selectedRows.reduce((sum, expense) => sum + expenseRowTotal(expense), 0);
    const prefix = direction === '收入' ? 'AR' : 'AP';
    const bill = { id: `${prefix}-202612-${String(bills.length + 1).padStart(3, '0')}`, type: direction === '收入' ? '收费账单' : '付费账单', direction, order: row.number, customer: row.customer, amount: total, currency: 'CNY', sourceCount: selectedRows.length, status: '草稿', date: localDay() };
    bills.unshift(bill);
    selectedRows.forEach((expense) => { expense.billId = bill.id; });
    showOrderDetail(row.number, returnPage);
    contentArea.querySelector('[data-detail-tab="fee"]').click();
    showToast(`${bill.type}已生成`);
  }));
  contentArea.querySelector('[data-action="save-detail"]').onclick = async () => {
    const values = readDetail();
    if (!values.customer) {
      selectTab('booking');
      contentArea.querySelector('[data-detail-field="customer"]').focus();
      return showToast('请填写客户名称');
    }
    const key = tabs.find(tab => tab.classList.contains('is-active')).dataset.detailTab;
    if (values.billConfirm !== row.billConfirm) values.confirmedDate = values.billConfirm === '已确认' ? localDay() : '';
    if (window.companyApi?.getToken() && Number.isInteger(Number(row.id))) {
      const button = contentArea.querySelector('[data-action="save-detail"]');
      const payload = { customerName: values.customer, status: values.status, orderType: values.orderType, contractNo: values.contract, bookingAgent: values.booking, origin: values.origin, transitPort: values.transitPort, destination: values.destination, dischargePort: values.dischargePort || values.destination, boxes: values.boxes, vessel: values.vessel, voyage: values.voyage, billNo: values.bill || values.mbl, carrier: values.carrier, etd: values.etd, eta: values.eta, operator: values.operator, note: values.note || values.bookingNote, containers: readContainerRows().map((item) => ({ containerNo: item.number, sealNo: item.seal, type: item.type, quantity: item.qty, pieces: item.pieces, packageType: item.packageType, weight: item.weight, volume: item.volume, note: item.note })) };
      button.disabled = true;
      try {
        await window.companyApi.saveOrder(payload, Number(row.id));
        showOrderDetail(row.number, returnPage);
        contentArea.querySelector(`[data-detail-tab="${key}"]`)?.click();
        showToast('订单详情已保存');
      } catch (error) { showToast(error.message || '订单详情保存失败'); }
      finally { button.disabled = false; }
      return;
    }
    Object.assign(row, values, { containerRows: readContainerRows() });
    showOrderDetail(row.number,returnPage);
    contentArea.querySelector(`[data-detail-tab="${key}"]`).click();
    showToast('订单详情已保存');
  };
  document.querySelectorAll('[data-track-node]').forEach((button) => button.addEventListener('click', () => {
    const node = trackingDataFor(row).find((item) => item.key === button.dataset.trackNode);
    showToast(`${node ? node.name : '业务'}节点${node?.status === '进行中' ? '已标记完成' : '详情已打开'}`);
  }));
  contentArea.querySelectorAll('[data-detail-expense-table]').forEach((table) => enableColumnTableInteractions(table, { prefKey: `freight-detail-expense-${table.dataset.detailExpenseTable}`, keyAttribute: 'data-expense-column', minWidth: 64, fixedKeys: ['operation'] }));
}

function initOrderForm(mode, row, returnPage = '订单管理') {
  const form = document.querySelector('#orderForm');
  form.addEventListener('invalid', event => {
    const panel = event.target.closest('[data-form-panel]');
    if (panel) form.querySelector('[data-form-tab="' + panel.dataset.formPanel + '"]').click();
  }, true);
  document.querySelectorAll('[data-form-tab]').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('[data-form-tab]').forEach((item) => item.classList.remove('is-active'));
    document.querySelectorAll('[data-form-panel]').forEach((panel) => panel.classList.remove('is-active'));
    tab.classList.add('is-active');
    document.querySelector(`[data-form-panel="${tab.dataset.formTab}"]`).classList.add('is-active');
  }));
  document.querySelectorAll('[data-action="back-orders"]').forEach((button) => button.addEventListener('click', () => showPage(returnPage)));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = Object.fromEntries([...form.querySelectorAll('[data-field]')].map((field) => [field.dataset.field, field.value.trim()]));
    const requiredFields = [['number', '订单编号'], ['customer', '客户'], ['origin', '起运港'], ['destination', '目的港'], ['vessel', '船名'], ['voyage', '航次'], ['etd', 'ETD'], ['eta', 'ETA']];
    const missing = requiredFields.find(([key]) => !values[key]);
    if (missing) {
      showToast(`请填写${missing[1]}`);
      form.querySelector(`[data-field="${missing[0]}"]`).focus();
      return;
    }
    const duplicate = orderRows.find((item) => item.number === values.number && item !== row);
    if (duplicate) {
      showToast('订单编号已存在，请修改后再保存');
      form.querySelector('[data-field="number"]').focus();
      return;
    }
    const record = { ...row, ...values, status: values.status || '待确认' };
    const backendPayload = {
      orderNo: values.number,
      customerName: values.customer,
      status: values.status || '待确认',
      orderType: values.orderType,
      contractNo: values.contract,
      bookingAgent: values.booking,
      origin: values.origin,
      transitPort: values.transitPort,
      destination: values.destination,
      dischargePort: values.dischargePort || values.destination,
      boxes: `${values.boxes || 1}X${values.containerType || ''}`.replace(/X$/, ''),
      vessel: values.vessel,
      voyage: values.voyage,
      billNo: values.bill,
      carrier: values.carrier,
      etd: values.etd,
      eta: values.eta,
      operator: values.operator,
      note: values.note || values.bookingNote,
      containers: [{ containerNo: values.containerNo, sealNo: values.sealNo, type: values.containerType, quantity: Number(values.boxes || 1), pieces: values.pieces, packageType: values.packageType, weight: Number(values.weight || 0), volume: Number(values.volume || 0), note: values.containerRemark }]
    };
    if (window.companyApi?.getToken()) {
      const submit = form.querySelector('[data-action="save-order"]');
      submit.disabled = true;
      try {
        await window.companyApi.saveOrder(backendPayload, mode === 'edit' ? row.id : null);
        showPage(returnPage);
        showToast(mode === 'copy' ? '订单已复制' : mode === 'edit' ? '订单已保存' : '订单已创建');
      } catch (error) {
        showToast(error.message || '订单保存失败');
      } finally { submit.disabled = false; }
      return;
    }
    if (mode === 'edit') {
      Object.assign(row, record);
      showPage(returnPage);
      showToast('订单已保存');
    } else {
      orderRows.unshift(record);
      showPage(returnPage);
      showToast(mode === 'copy' ? '订单已复制' : '订单已创建');
    }
  });
  renderIcons(form);
}

function showOrderForm(mode = 'new', row = {}, returnPage = '订单管理') {
  window.scrollTo(0,0);
  contentArea.innerHTML = orderFormMarkup(mode, row);
  breadcrumbCurrent.textContent = `${returnPage} / ${mode === 'edit' ? '编辑订单' : mode === 'copy' ? '复制订单' : '新增订单'}`;
  renderIcons(contentArea);
  initOrderForm(mode, row, returnPage);
}

function showOrderDetail(number, returnPage = '订单管理') {
  window.scrollTo(0,0);
  const row = orderRows.find((item) => item.number === number);
  if (!row) {
    showToast('没有找到对应托单');
    return;
  }
  contentArea.innerHTML = orderDetailMarkup(row);
  breadcrumbCurrent.textContent = `${returnPage} / ${row.number}`;
  renderIcons(contentArea);
  initOrderDetail(row, returnPage);
}

function openGlobalSearch() {
  let dialog = document.querySelector('#globalSearchDialog');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = 'globalSearchDialog';
    dialog.className = 'global-search-dialog';
    dialog.innerHTML = `<form method="dialog" class="global-search-card" id="globalSearchForm">
      <div class="global-search-heading"><div><span class="eyebrow"><span class="eyebrow-line"></span> GLOBAL SEARCH</span><h2>搜索业务资料</h2></div><button class="icon-button" type="button" data-global-search-close aria-label="关闭搜索">×</button></div>
      <label class="global-search-input"><span data-icon="search"></span><input name="keyword" type="search" autocomplete="off" placeholder="订单号、客户、船名、账单号或询价编号" autofocus></label>
      <div class="global-search-results" data-global-search-results><p class="global-search-empty">输入关键词后搜索订单、询价和账单。</p></div>
    </form>`;
    document.body.append(dialog);
    renderIcons(dialog);
    const form = dialog.querySelector('#globalSearchForm');
    const results = dialog.querySelector('[data-global-search-results]');
    let matches = [];
    form.querySelector('[data-global-search-close]').addEventListener('click', () => dialog.close());
    const search = () => {
      const keyword = form.elements.keyword.value.trim().toLowerCase();
      if (!keyword) {
        matches = [];
        results.innerHTML = '<p class="global-search-empty">输入关键词后搜索订单、询价和账单。</p>';
        return;
      }
      const add = (type, title, detail, values, open) => {
        if (matchQuery(keyword, [title, detail, ...values])) matches.push({ type, title, detail, open });
      };
      orderRows.forEach(row => add('订单', row.number, `${row.customer || ''} · ${row.origin || ''} → ${row.destination || ''}`, Object.values(row), () => showOrderDetail(row.number)));
      inquiryRows.forEach(row => add('询价', row.id, `${row.customer || ''} · ${row.origin || ''} → ${row.destination || ''}`, Object.values(row), () => showInquiryEditor(row)));
      bills.forEach(row => add('账单', row.id, `${row.type || ''} · ${row.customer || ''} · ${row.order || ''}`, Object.values(row), () => showBillingPage(row.id)));
      reconciliationRows.forEach(row => add('对账', row.bill, `${row.type || ''} · ${row.customer || ''} · ${row.order || ''}`, Object.values(row), () => showReconciliationPage()));
      matches = matches.slice(0, 20);
      results.innerHTML = matches.length ? matches.map((item, index) => `<button type="button" class="global-search-result" data-global-search-index="${index}"><span class="global-search-result-type">${item.type}</span><span><strong>${escapeText(item.title || '未编号')}</strong><small>${escapeText(item.detail || '')}</small></span><span data-icon="arrow-right"></span></button>`).join('') : '<p class="global-search-empty">没有找到匹配的业务资料。</p>';
      renderIcons(results);
    };
    form.addEventListener('submit', event => { event.preventDefault(); search(); });
    form.elements.keyword.addEventListener('input', search);
    results.addEventListener('click', event => {
      const button = event.target.closest('[data-global-search-index]');
      if (!button) return;
      const item = matches[Number(button.dataset.globalSearchIndex)];
      if (!item) return;
      dialog.close();
      item.open();
    });
  }
  dialog.showModal();
  const input = dialog.querySelector('input[name="keyword"]');
  input.value = '';
  input.focus();
}

function wireDashboardInteractions() {
  const navigateFromDashboard = (element) => {
    const targetPage = element.dataset.dashboardLink;
    showPage(targetPage);
    showToast(`已切换到${targetPage}`);
  };
  document.querySelectorAll('[data-dashboard-link]').forEach((element) => {
    element.addEventListener('click', () => navigateFromDashboard(element));
    if (element.hasAttribute('tabindex')) {
      element.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          navigateFromDashboard(element);
        }
      });
    }
  });
  contentArea.querySelector('.panel-progress .more-button')?.addEventListener('click', () => showPage('业务总表'));
  contentArea.querySelector('.panel-tasks .panel-header .link-button')?.addEventListener('click', () => showPage('业务总表'));
  contentArea.querySelector('.activity-panel .link-button')?.addEventListener('click', () => showToast('操作日志已写入后端审计记录'));
}

function showPage(pageName) {
  window.__currentPageName = pageName;
  if (pageName === '询价管理') return showInquiries();
  if (pageName === '节点跟踪') return showTrackingPage();
  if (pageName === '费用管理') return showExpensePage();
  if (pageName === '帐单管理') return showBillingPage();
  if (pageName === '对帐销帐') return showReconciliationPage();

  setActivePage(pageName);
  if (pageName === '工作台') {
    contentArea.innerHTML = dashboardMarkup;
    mountDashboard();
    wireDashboardInteractions();
  } else if (pageName === '订单管理') {
    contentArea.innerHTML = orderPageMarkup();
    initOrderPage();
  } else if (pageName === '业务总表') {
    contentArea.innerHTML = businessPageMarkup();
    initBusinessTable();
  } else if (pageName === '利润分析') {
    showProfitAnalysis();
  } else if (pageName === '系统设置') {
    contentArea.innerHTML = settingsPageMarkup();
    initSettingsPage();
  } else if (pageName === '操作指引') {
    contentArea.innerHTML = guidePageMarkup();
    initGuidePage();
  } else if (Object.hasOwn(directorySources, pageName)) {
    showRecordList(pageName);
  } else {
    contentArea.innerHTML = settingsPageMarkup();
  }
  renderIcons(contentArea);
}

window.companyData = { orderRows, expenseRows, bills };
window.addEventListener('backend-data-loaded', (event) => {
  const data = event.detail || {};
  if (Array.isArray(data.orders)) {
    orderRows.splice(0, orderRows.length, ...data.orders);
  }
  if (Array.isArray(data.expenses)) {
    expenseRows.splice(0, expenseRows.length, ...data.expenses);
  }
  if (Array.isArray(data.bills)) {
    bills.splice(0, bills.length, ...data.bills);
  }
  if (Array.isArray(data.inquiries)) inquiryRows.splice(0, inquiryRows.length, ...data.inquiries);
  if (Array.isArray(data.reconciliations)) reconciliationRows.splice(0, reconciliationRows.length, ...data.reconciliations);
  if (Array.isArray(data.invoices)) invoiceRows.splice(0, invoiceRows.length, ...data.invoices);
  if (Array.isArray(data.writeoffs)) writeoffRows.splice(0, writeoffRows.length, ...data.writeoffs);
  window.companyData = { orderRows, expenseRows, bills, inquiryRows, reconciliationRows, invoiceRows, writeoffRows, masterData: data.masterData || {}, user: data.user };
  const displayName = data.user?.displayName || data.user?.username;
  if (displayName) {
    document.querySelectorAll('.sidebar-user strong, .top-user span:not([data-icon])').forEach(node => { node.textContent = displayName; });
    const roleLabels = { admin: '管理员', operator: '业务操作员', viewer: '只读用户' };
    const accountCaption = document.querySelector('.sidebar-user .user-copy span');
    if (accountCaption) accountCaption.textContent = `${data.user?.username || ''} · ${roleLabels[data.user?.role] || data.user?.role || '用户'}`;
    document.querySelector('.top-user')?.setAttribute('title', `${displayName}（${data.user?.username || ''}）`);
    const heading = document.querySelector('#pageTitle');
    if (window.__currentPageName === '工作台' && heading) heading.textContent = `早上好，${displayName}`;
  }
  showPage(window.__currentPageName || '工作台');
  showToast('已连接本机后端，页面数据已同步');
});

navPages.forEach((item) => {
  item.addEventListener('click', () => {
    showPage(item.dataset.page);
    showToast(`已切换到${item.dataset.page}`);
    if (mobileNav.matches) setSidebar(false);
  });
});

document.querySelector('.top-action').addEventListener('click', openGlobalSearch);
document.querySelector('.notification-button').addEventListener('click', () => showToast('你有 3 条待处理提醒'));
document.querySelector('.top-user')?.addEventListener('click', () => showPage('系统设置'));
document.querySelector('.sidebar-user .icon-button')?.addEventListener('click', () => showPage('系统设置'));
document.querySelector('.support-card')?.addEventListener('click', () => showPage('操作指引'));

document.querySelector('.work-date strong').textContent = localDay().replaceAll('-', '.');
document.querySelector('#exitDemo').onclick = () => {
  if (window.companyApi?.logout) window.companyApi.logout();
  else document.querySelector('#demoDialog').showModal();
};
document.addEventListener('click', e => {
  const options = document.querySelector('.export-options[open]');
  if (options && !options.contains(e.target)) options.open = false;
});
// 初始化首次加载的工作台，让首屏卡片、财务入口和待办事项立即可交互。
showPage('工作台');

