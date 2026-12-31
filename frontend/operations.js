// 询价和订单共用列表。列布局独立保存，订单固定列不参与移动和隐藏。
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);
const orderStatuses = ['待确认', '订舱中', '已开航', '待处理', '已确认', '已签单', '异常'];
const inquiryStatuses = ['待报价', '已订舱', '已报价', '已过期', '已取消'];
const inquiryRows = [
  { id: 'XJ261019-001', date: '2026-10-19', customer: '瀚源-周总', origin: 'SHANGHAI', destination: 'HO CHI MINH', route: '东南亚', status: '已过期', note: '', order: '',
    lines: [{ type: '20GP', qty: 1, price: '', remark: '' }] },
  { id: 'XJ260924-004', date: '2026-09-24', customer: '广州加壹', origin: 'SHANGHAI', destination: 'SINGAPORE', route: '东南亚', status: '已过期', note: '总备注', order: 'HYJ2609006',
    lines: [{ type: '20GP', qty: 1, price: '', remark: '箱1备注' }, { type: '40CQ(OWH)', qty: 5, price: '', remark: '箱2备注' }, { type: '20FR(OWH)', qty: 1, price: '', remark: '箱3备注' }] },
  { id: 'XJ260924-003', date: '2026-09-24', customer: '辰茹', origin: 'SHANGHAI', destination: 'SINGAPORE', route: '东南亚', status: '已订舱', note: 'u8h', order: 'HYJ2609004',
    lines: [{ type: '40FR(OHW)', qty: 3, price: '', remark: '' }] }
];
const bookingSlots = [1,2,3,4,5];
const bookingColumns = bookingSlots.flatMap(i => [
  ['cost'+i, '订舱口价格'+i, 145], ['costNote'+i, '价格备注'+i, 150]
]);
const inquiryColumns = [
  ['index', '#', 48], ['id', '询价编号', 144], ['date', '询价日期', 116], ['customer', '客户名称', 132],
  ['origin', '起运港', 125], ['destination', '目的港', 138], ['status', '状态', 96],
  ['type', '箱型', 118], ['qty', '箱量', 76], ['price', '客户运费报价', 134], ['remark', '单箱备注', 146],
  ...bookingColumns,
  ['note', '询价备注', 156], ['route', '航线', 112], ['order', '订单编号', 138], ['operation', '操作', 145]
];
const lineKeys = new Set(['type','qty','price','remark', ...bookingColumns.map(([key]) => key)]);
const orderColumns = [
  ['status','状态',92], ['number','订单编号',126], ['customer','客户名称',120], ['index','#',52],
  ['orderType','订单类型',105], ['contract','客户号',140], ['booking','订舱口',140], ['bookingCode','订舱口编号',136],
  ['origin','起运港',124], ['destination','目的港',130], ['boxes','箱型箱量',170], ['sailing','船名/航次',190],
  ['mbl','主单号 MBL',160], ['portArea','港区',100], ['etd','ETD',114], ['eta','ETA',114],
  ['transitDate','到达中转港日期',145], ['cutoffDateTime','截单',154], ['closingTime','截关时间',145],
  ['bookingNumber','订舱号',136], ['bill','提单号',155], ['hbl','分单号 HBL',152], ['carrier','船公司',118],
  ['transitPort','中转港',115], ['dischargePort','卸货港',123], ['actualEtd','实际开航日期',132], ['actualEta','实际到港日期',132],
  ['operator','操作员',100], ['note','业务备注',195], ['operation','操作',118]
];
function boxFields(row) {
  const qty = String(row.boxes ?? '').trim();
  const parsed = qty.match(/^(\d+)\s*[xX×*]\s*([^+,]+)$/);
  return { type: row.containerType || parsed?.[2] || '', qty: parsed?.[1] || qty };
}
function containerSummary(row) {
  const { type, qty } = boxFields(row);
  if (!type || (qty && !/^\d+$/.test(qty))) return qty;
  return [qty, type].filter(Boolean).join(' × ');
}
function orderListRecord(row) {
  return { ...row, boxes: containerSummary(row), sailing: [row.vessel, row.voyage].filter(Boolean).join(' / '),
    cutoffDateTime: [row.cutOffDate, row.cutOffTime].filter(Boolean).join(' ') };
}
function localDay(offset = 0) {
  const day = new Date();
  return new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate() + offset)).toISOString().slice(0, 10);
}
function optionsFor(values, first, current) {
  const opts = [...new Set(values.filter(Boolean))];
  return (first ? `<option value="">${first}</option>` : '') +
    opts.map(value => `<option${value === current ? ' selected' : ''}>${escapeText(value)}</option>`).join('');
}
function matchQuery(text, values) {
  const haystack = values.filter(v => v != null).join(' ').toLowerCase();
  return text.trim().toLowerCase().split(/\s+/).every(word => haystack.includes(word));
}
function listGridShell(isOrder) {
  return `<div class="grid-tools">
    <span>拖动表头调整顺序，拖动右侧边线调整列宽${isOrder ? '，右键表头设置列显隐' : ''}</span>
    <div><button class="toolbar-button" type="button" data-layout="choose" aria-expanded="false"><span data-icon="settings"></span>列设置</button>
    <button class="toolbar-button" type="button" data-layout="reset">重置列布局</button></div>
  </div>
  <div class="grid-chooser" hidden></div>
  <div class="data-table-shell"><div class="data-table-scroll"><table class="data-table flow-table" id="${isOrder ? 'orderTable' : 'inquiryTable'}" aria-label="${isOrder ? '订单列表' : '询价列表'}"></table></div></div>
  <div class="table-footer"><span class="table-total" aria-live="polite"></span>
    <div class="pagination">每页<select aria-label="每页条数"><option>20</option><option>50</option><option>100</option></select>条
    <button class="page-button" aria-label="上一页">‹</button><span class="page-jump">第 <input aria-label="页码" type="number" min="1" value="1"> / <span></span> 页</span>
    <button class="page-button" aria-label="下一页">›</button></div>
  </div>`;
}
function mountGrid(panel, isOrder) {
  const table = panel.querySelector('table.flow-table');
  const defaults = isOrder ? orderColumns : inquiryColumns;
  const fixed = key => key === 'operation' || (!isOrder && key === 'index') || (isOrder && lockedOrderColumns.has(key));
  const prefKey = 'freight-layout-' + table.id;
  let layout = defaults.slice(), widths = {}, hidden = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(prefKey));
    if (saved && saved.keys.join() === defaults.map(c => c[0]).join()) {
      layout = saved.order.map(key => defaults.find(c => c[0] === key));
      widths = saved.widths;
      hidden = new Set(saved.hidden.filter(key => !fixed(key)));
    }
  } catch { /* 禁用本地存储时仍可在当前页调整。 */ }
  function saveLayout() {
    try {
      localStorage.setItem(prefKey, JSON.stringify({ keys: defaults.map(c => c[0]), order: layout.map(c => c[0]), widths, hidden: [...hidden] }));
    } catch { /* 本次会话继续使用当前布局。 */ }
  }
  const chooser = panel.querySelector('.grid-chooser');
  const choose = panel.querySelector('[data-layout="choose"]');
  const pager = panel.querySelector('.pagination');
  const pageInput = pager.querySelector('input');
  const size = pager.querySelector('select');
  const [prev, next] = pager.querySelectorAll('button');
  let page = 1, rows = [], displayRows = [], dragKey, sortKey, sortDir = 1, resizing = false;
  const selected = new Set();
  const selectionKey = row => isOrder ? row.number : row.id;
  function paint() {
    const pages = Math.max(1, Math.ceil(rows.length / +size.value));
    page = Math.max(1, Math.min(pages, page));
    const offset = (page - 1) * +size.value;
    const ordered = sortKey ? [...rows].sort((a, b) => {
      const left = String(sortKey === 'index' ? rows.indexOf(a) + 1 : a[sortKey] ?? '').toLowerCase();
      const right = String(sortKey === 'index' ? rows.indexOf(b) + 1 : b[sortKey] ?? '').toLowerCase();
      return left.localeCompare(right, 'zh-CN', { numeric: true, sensitivity: 'base' }) * sortDir;
    }) : rows.slice();
    displayRows = ordered;
    const items = ordered.slice(offset, offset + +size.value);
    const cols = layout.filter(([key]) => !hidden.has(key));
    const colWidth = ([key,,width]) => fixed(key) ? width : Number(widths[key]) || width;
    // 显式设置总宽，避免浏览器将多余宽度分配给固定列。
    table.style.width = (cols.reduce((sum,c) => sum + colWidth(c), isOrder ? 44 : 34)) + 'px';
    const sticky = key => isOrder ? orderStickyClass(key) : key === 'operation' ? 'sticky-right sticky-right-operation' : '';
    const inquirySelectHeader = '<th class="select-column inquiry-select-cell"><input type="checkbox" aria-label="选择全部询价"></th>';
    const headers = cols.map(([key,label]) => {
      const direction = sortKey === key ? (sortDir === 1 ? ' ↑' : ' ↓') : '';
      const header = `<th data-column="${key}" draggable="${!fixed(key)}" class="${sticky(key)}" aria-sort="${sortKey === key ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'}">${label}${direction}${fixed(key) ? '' : '<span class="resize-handle" title="拖动调整列宽"></span>'}</th>`;
      return !isOrder && key === 'index' ? header + inquirySelectHeader : header;
    }).join('');
    const cells = items.map((row, i) => {
      const lines = isOrder ? [null] : row.lines;
      return lines.map((line, j) => {
        const content = cols.map(([key]) => {
          const perLine = !isOrder && lineKeys.has(key);
          if (j && !perLine) return '';
          const raw = key === 'index' ? offset + i + 1 : (perLine ? line : row)[key];
          const value = escapeText(raw === '' || raw == null ? '—' : raw);
          let inner = value;
          if (!isOrder && /^cost\d$/.test(key) && row.sources?.[Number(key.slice(-1))-1]) {
            const source = escapeText(row.sources[Number(key.slice(-1))-1]);
            inner = `<small class="cost-source" title="${source}">${source}</small>${value}`;
          }
          if (key === 'status') inner = statusPill(row.status);
          if (key === (isOrder ? 'number' : 'id')) inner = `<button class="order-link" data-open>${value}</button>`;
          if (key === 'operation') inner = isOrder
            ? '<div class="row-actions"><button class="row-action" data-open>查看 / 编辑</button></div>'
            : '<div class="row-actions"><button class="row-action" data-edit>编辑</button><button class="row-action" data-copy>复制</button></div>';
          const cell = `<td class="${sticky(key)}" rowspan="${perLine ? 1 : lines.length}" title="${key === 'operation' ? '' : value}">${inner}</td>`;
          const inquirySelect = !isOrder && key === 'index' && j === 0
            ? `<td class="select-cell inquiry-select-cell" rowspan="${lines.length}"><input type="checkbox" class="inquiry-select" aria-label="选择 ${escapeText(row.id)}" ${selected.has(selectionKey(row)) ? 'checked' : ''}></td>`
            : '';
          return cell + inquirySelect;
        }).join('');
        return `<tr data-index="${offset+i}">${isOrder ? `<td class="select-cell sticky-left sticky-left-select"><input type="checkbox" class="order-select" aria-label="选择 ${escapeText(row.number)}" ${selected.has(row.number) ? 'checked' : ''}></td>` : ''}${content}</tr>`;
      }).join('');
    }).join('');
    const colMarkup = isOrder
      ? `<col class="select-column" style="width:44px">${cols.map(c => `<col data-column="${c[0]}" style="width:${colWidth(c)}px">`).join('')}`
      : `<col data-column="${cols[0][0]}" style="width:${colWidth(cols[0])}px"><col class="select-column inquiry-select-column" style="width:34px">${cols.slice(1).map(c => `<col data-column="${c[0]}" style="width:${colWidth(c)}px">`).join('')}`;
    table.innerHTML = `<colgroup>${colMarkup}</colgroup>
      <thead><tr>${isOrder ? '<th class="select-column sticky-left sticky-left-select"><input type="checkbox" aria-label="选择全部订单"></th>' : ''}${headers}</tr></thead>
      <tbody>${cells || `<tr><td colspan="${cols.length + 1 + Number(isOrder)}" class="detail-empty-cell">没有匹配的记录</td></tr>`}</tbody>`;
    const all = table.querySelector('thead input');
    if (all) {
      const count = items.filter(row => selected.has(selectionKey(row))).length;
      all.disabled = !items.length;
      all.checked = count > 0 && count === items.length;
      all.indeterminate = count > 0 && count < items.length;
    }
    panel.querySelector('.table-total').textContent = `共 ${rows.length} 条${isOrder ? '订单' : '询价'}`;
    pageInput.max = pages;
    pageInput.value = page;
    pager.querySelector('.page-jump span').textContent = pages;
    prev.disabled = page <= 1;
    next.disabled = page >= pages;
  }
  function toggleChooser(open) {
    choose.setAttribute('aria-expanded', String(open));
    chooser.hidden = !open;
    if (open) chooser.innerHTML = layout.map(([key,label]) => `<label><input type="checkbox" value="${key}" ${hidden.has(key) ? '' : 'checked'} ${fixed(key) ? 'disabled' : ''}>${label}</label>`).join('');
  }
  choose.onclick = () => toggleChooser(chooser.hidden);
  table.oncontextmenu = event => {
    if (!event.target.closest('th')) return;
    event.preventDefault();
    toggleChooser(true);
    chooser.scrollIntoView({ block: 'nearest' });
  };
  chooser.onchange = ({target}) => {
    if (!target.checked && hidden.size === defaults.length - 2) {
      target.checked = true;
      return showToast('至少保留一列资料');
    }
    if (target.checked) hidden.delete(target.value);
    else hidden.add(target.value);
    saveLayout();
    paint();
  };
  panel.querySelector('[data-layout="reset"]').onclick = () => {
    layout = defaults.slice();
    widths = {};
    hidden.clear();
    saveLayout();
    toggleChooser(false);
    paint();
    table.parentElement.scrollLeft = 0;
    showToast('已恢复默认列布局');
  };
  table.ondragstart = event => {
    if (resizing) return event.preventDefault();
    const header = event.target.closest('th[draggable=true]');
    if (!header || event.target.closest('.resize-handle')) return event.preventDefault();
    dragKey = header.dataset.column;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', dragKey);
    header.classList.add('is-dragging');
  };
  table.ondragover = event => {
    const target = event.target.closest('th[draggable=true]');
    if (!target || !dragKey) return;
    event.preventDefault();
    target.classList.add('is-drag-over');
  };
  table.ondragleave = event => event.target.closest('th')?.classList.remove('is-drag-over');
  table.ondragend = () => {
    dragKey = undefined;
    table.querySelectorAll('th').forEach(th => th.classList.remove('is-dragging','is-drag-over'));
  };
  table.ondrop = event => {
    event.preventDefault();
    const target = event.target.closest('th[draggable=true]');
    if (!dragKey || !target) return;
    const from = layout.findIndex(c => c[0] === dragKey);
    const to = layout.findIndex(c => c[0] === target.dataset.column);
    layout.splice(to, 0, layout.splice(from, 1)[0]);
    dragKey = undefined;
    saveLayout();
    paint();
    toggleChooser(!chooser.hidden);
  };
  table.onpointerdown = event => {
    const handle = event.target.closest('.resize-handle');
    if (!handle || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const header = handle.closest('th');
    const key = header.dataset.column;
    const col = table.querySelector('col[data-column="' + key + '"]');
    const start = header.offsetWidth, total = table.offsetWidth, x = event.clientX;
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
      saveLayout();
    };
    handle.setPointerCapture(event.pointerId);
    handle.onpointermove = e => {
      widths[key] = Math.max(64, start + e.clientX - x);
      col.style.width = widths[key] + 'px';
      table.style.width = (total + widths[key] - start) + 'px';
    };
    handle.onpointerup = finishResize;
    handle.onpointercancel = finishResize;
    handle.onlostpointercapture = finishResize;
  };
  table.onclick = event => {
    const header = event.target.closest('th[data-column]');
    if (header && !event.target.closest('input,.resize-handle')) {
      const key = header.dataset.column;
      if (key !== 'operation') {
        sortDir = sortKey === key ? -sortDir : 1;
        sortKey = key;
        page = 1;
        paint();
      }
      return;
    }
    const button = event.target.closest('button');
    if (!button) return;
    const item = displayRows[button.closest('tr').dataset.index];
    if (!isOrder) {
      if (button.hasAttribute('data-copy')) return copyInquiry(item);
      return showInquiryEditor(item, button.hasAttribute('data-quote'));
    }
    if (button.hasAttribute('data-open')) showOrderDetail(item.number);
    else showOrderDetail(item.number);
  };
  table.onchange = ({target}) => {
    const chosen = target.closest('thead') ? [...table.querySelectorAll('tbody tr[data-index]')] : [target.closest('tr')];
    for (const tr of chosen) {
      const row = displayRows[tr.dataset.index];
      if (target.checked) selected.add(selectionKey(row));
      else selected.delete(selectionKey(row));
    }
    paint();
  };
  prev.onclick = () => { page--; paint(); };
  next.onclick = () => { page++; paint(); };
  pageInput.onchange = () => { page = Math.floor(+pageInput.value) || 1; paint(); };
  size.onchange = () => { page = 1; paint(); };
  return {
    update(items) { rows = items; page = 1; selected.clear(); paint(); },
    rows: () => rows,
    selection: () => rows.filter(row => selected.has(selectionKey(row)))
  };
}

function statusPill(status) {
  const style = { 已报价: 'status-signed', 已订舱: 'status-confirmed', 已过期: 'status-danger', 已取消: 'status-cancelled', 已开航: 'status-signed', 订舱中: 'status-confirmed' }[status] || statusClass(status);
  return `<span class="order-status ${style}"><i></i>${escapeText(status)}</span>`;
}


function showInquiries(initial = {}) {
  setActivePage('询价管理');
  const ports = key => optionsFor(inquiryRows.map(row => row[key]), key === 'origin' ? '全部起运港' : '全部目的港');
  contentArea.innerHTML = listHeading('询价管理','INQUIRIES','按客户、航线和箱型查找询价记录。',
    '<button class="button button-primary" id="newInquiry"><span data-icon="plus"></span>新增询价</button>') +
    `<section class="order-panel panel">
      <h2 class="grid-title">询价列表</h2>
      <form class="order-filters inquiry-filter">
        <label class="keyword">关键词<input name="keyword" type="search" placeholder="询价编号 / 客户名称 / 起运港 / 目的港 / 航线 / 备注"></label>
        <label>起运港<select name="origin">${ports('origin')}</select></label>
        <label>目的港<select name="destination">${ports('destination')}</select></label>
        <label>询价状态<select name="status">${optionsFor(inquiryStatuses, '全部状态', initial.status)}</select></label>
        <div class="range-filter"><label>询价开始日期<input type="date" name="start"></label>
        <label>询价结束日期<input type="date" name="end"></label></div>
        <div class="filter-actions"><button class="toolbar-button" type="button" data-days="3">三天内</button>
        <button class="toolbar-button" type="button" data-days="7">一周内</button></div>
        <div class="filter-actions"><button class="button button-primary filter-button" type="submit"><span data-icon="search"></span>查询</button>
        <button class="toolbar-button" type="reset">重置</button></div>
      </form>${listGridShell(false)}</section>`;
  const panel = contentArea.querySelector('.order-panel');
  const grid = mountGrid(panel, false);
  const form = panel.querySelector('form');
  const start = form.elements.namedItem('start'), end = form.elements.namedItem('end');
  if (initial.today) start.value = end.value = localDay();
  function filter() {
    const f = Object.fromEntries(new FormData(form));
    end.min = f.start;
    start.max = f.end;
    const rows = inquiryRows.filter(row => ['origin','destination','status'].every(key => !f[key] || row[key] === f[key])
      && (!f.start || row.date >= f.start) && (!f.end || row.date <= f.end)
      && matchQuery(f.keyword, [row.id,row.customer,row.origin,row.destination,row.route,row.note,row.order,...(row.sources || []), ...row.lines.flatMap(line => [...lineKeys].map(key => line[key]))]));
    grid.update(rows);
    form.querySelectorAll('[data-days]').forEach(b => b.classList.toggle('active-quick', f.end === localDay() && f.start === localDay(1-Number(b.dataset.days))));
  }
  form.onsubmit = e => { e.preventDefault(); filter(); };
  form.oninput = filter;
  form.onreset = e => { e.preventDefault(); for (const field of form.querySelectorAll('input, select')) field.value = ''; filter(); };
  form.querySelectorAll('[data-days]').forEach(btn => btn.onclick = () => {
    start.value = localDay(1 - Number(btn.dataset.days));
    end.value = localDay();
    filter();
  });
  document.querySelector('#newInquiry').onclick = () => showInquiryEditor();
  filter();
  renderIcons(contentArea);
}

function dashboardSummary() {
  const today = localDay();
  const counts = inquiryStatuses.map(status => [status,inquiryRows.filter(r => r.status === status).length]);
  const cards = [
    ['询价总数',inquiryRows.length,'inquiry','teal','all'],
    ['待报价',counts[0][1],'clock','amber','pending'],
    ['今日新增询价',inquiryRows.filter(r => r.date === today).length,'table','blue','today'],
    ['订单总数',orderRows.length,'file','purple','orders']
  ];
  const days = Array.from({length:7}, (_,i) => {
    const date = localDay(i-6);
    return [date, inquiryRows.filter(r => r.date === date).length];
  });
  return { cards, counts, days };
}

function syncDashboardMetrics() {
  const overview = contentArea.querySelector('.stats-grid[aria-label="系统概览"]');
  if (!overview) return;
  const cards = overview.querySelectorAll('.stat-card');
  const income = expenseRows.filter(row => row.direction === '收入').reduce((sum, row) => sum + Number(row.baseAmount ?? Number(row.amount || 0) * Number(row.rate || 1) * Number(row.qty || 1)), 0);
  const cost = expenseRows.filter(row => row.direction === '支出').reduce((sum, row) => sum + Number(row.baseAmount ?? Number(row.amount || 0) * Number(row.rate || 1) * Number(row.qty || 1)), 0);
  const profit = income - cost;
  const pendingBills = reconciliationRows.filter(row => !['已对账', '已销账'].includes(row.status)).length;
  const pendingWriteoffs = reconciliationRows.filter(row => row.status !== '已销账').length;
  const missingExpenses = orderRows.filter(row => !expenseRows.some(expense => expense.order === row.number)).length;
  const values = [
    orderRows.filter(row => !['已签单', '异常'].includes(row.status)).length,
    orderRows.filter(row => row.billConfirm !== '已确认').length,
    missingExpenses,
    pendingBills,
    pendingWriteoffs,
    `¥ ${Math.round(profit).toLocaleString('zh-CN')}`
  ];
  cards.forEach((card, index) => {
    const value = card.querySelector('.stat-value');
    if (value) value.textContent = values[index];
  });
  const summaryValues = [income, cost, profit];
  contentArea.querySelectorAll('.finance-summary-item strong').forEach((node, index) => {
    node.textContent = `¥ ${Math.round(summaryValues[index] || 0).toLocaleString('zh-CN')}`;
  });
  const ratio = income > 0 ? `${Math.round((profit / income) * 1000) / 10}%` : '—';
  const margin = contentArea.querySelector('.finance-summary-item:nth-child(3) small b');
  if (margin) margin.textContent = ratio;
  const chart = contentArea.querySelectorAll('.finance-mini-chart span');
  const peak = Math.max(income, cost, Math.abs(profit), 1);
  chart.forEach((bar, index) => {
    const sample = [income, cost, Math.abs(profit), income, cost, Math.abs(profit), income, cost][index] || 0;
    bar.style.height = `${Math.max(4, Math.round(sample / peak * 90))}%`;
  });
  const taskList = contentArea.querySelector('.task-list');
  if (taskList) {
    const tasks = [];
    const pendingOrder = orderRows.find(row => row.status !== '已签单');
    if (pendingOrder) tasks.push(['业务总表', '跟进订单节点', `${pendingOrder.number} · ${pendingOrder.customer || '未填写'}`, '待处理']);
    const pendingExpense = expenseRows.find(row => !row.billId);
    if (pendingExpense) tasks.push(['订单管理', '查看订单费用', `${pendingExpense.order || '未关联订单'} · ${pendingExpense.customer || '未填写'}`, '待录入']);
    const pendingRecon = reconciliationRows.find(row => !['已对账', '已销账'].includes(row.status));
    if (pendingRecon) tasks.push(['对帐销帐', '处理账单对账', `${pendingRecon.bill} · ${pendingRecon.customer || '未填写'}`, '待处理']);
    taskList.innerHTML = tasks.length ? tasks.slice(0, 3).map(([page, title, detail, time]) => `<button class="task-row" data-dashboard-link="${page}"><span class="task-status task-status-orange"></span><span class="task-content"><strong>${escapeText(title)}</strong><small>${escapeText(detail)}</small></span><span class="task-time">${escapeText(time)}</span><span data-icon="chevron-right"></span></button>`).join('') : '<div class="task-empty">暂无待办事项</div>';
    renderIcons(taskList);
  }
}

function mountDashboard() {
  const { cards, counts, days } = dashboardSummary();
  const date = new Date();
  const peak = Math.max(1,...days.map(d => d[1]));
  const total = days.reduce((n,d) => n + d[1],0);
  const recent = inquiryRows.slice(0,5);
  const area = contentArea.querySelector('#inquiryOverview');
  document.querySelector('#pageSubtitle').textContent = `今天是 ${date.getMonth()+1} 月 ${date.getDate()} 日，先看看需要处理的业务。`;
  area.innerHTML = `<div class="stats-grid inquiry-stats">${cards.map(([name,count,icon,color,action]) =>
    `<button class="stat-card stat-card-link" data-overview="${action}"><span class="stat-card-head">${name}<span class="stat-icon ${color}" data-icon="${icon}"></span></span><span class="stat-value">${count}</span></button>`).join('')}</div>
    <div class="inquiry-overview-grid">
      <section class="panel recent-inquiries"><div class="panel-header"><h3>最近的询价</h3>
        <button class="link-button" data-overview="all">查看全部 <span data-icon="arrow-right"></span></button></div>
        <div class="activity-table-wrap"><table class="activity-table"><thead><tr><th>客户名称</th><th>起运港</th><th>目的港</th><th>航线</th><th>询价日期</th><th>状态</th></tr></thead>
        <tbody>${recent.map((r,i) => `<tr><td><button class="order-link" data-recent="${i}">${escapeText(r.customer)}</button></td>${[r.origin,r.destination,r.route,r.date].map(v=>`<td>${escapeText(v || '—')}</td>`).join('')}<td>${statusPill(r.status)}</td></tr>`).join('')}</tbody></table></div>
      </section>
      <section class="panel"><div class="panel-header"><h3>询价状态分布</h3></div>
        ${counts.map(([name,n],i) => `<button class="distribution-row" data-status="${name}"><span>${name}</span><span>${n} 条</span>
          <span class="distribution-track"><i style="width:${100*n/Math.max(inquiryRows.length,1)}%"></i></span></button>`).join('')}
      </section>
    </div>
    <section class="panel inquiry-trend"><div class="panel-header"><h3>近7天询价趋势</h3><span>${total ? '共 ' + total + ' 条' : '近7天暂无询价数据'}</span></div>
      <div class="trend-bars">${days.map(([day,n]) => `<div title="${day} · ${n} 条"><strong>${n}</strong><i style="height:${n/peak*52}px"></i><span>${day.slice(5).replace('-','/')}</span></div>`).join('')}</div>
    </section>`;
  area.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { overview, status, recent: index } = button.dataset;
    if (index !== undefined) return showInquiryEditor(recent[index]);
    if (overview === 'orders') return showPage('订单管理');
    showInquiries({ status: overview === 'pending' ? '待报价' : status, today: overview === 'today' });
  };
  const active = orderRows.filter(r => r.status !== '已签单' && r.status !== '异常').length;
  const pending = orderRows.filter(r => r.billConfirm !== '已确认').length;
  const groups = [['已签单'],['订舱中','已确认','已开航'],['待确认','待处理'],['异常']];
  const colors = ['#18b7a4','#5f8cf2','#f1ad5b','#dfe5eb'];
  const legends = contentArea.querySelectorAll('.legend-row strong');
  let share = 0;
  const arcs = groups.map((states,i) => {
    const n = orderRows.filter(row => states.includes(row.status)).length;
    const portion = n * 100 / Math.max(1, orderRows.length);
    const start = share;
    share += portion;
    legends[i].textContent = (Math.round(share) - Math.round(start)) + '%';
    return colors[i] + ' ' + start + '% ' + share + '%';
  });
  contentArea.querySelector('.donut-chart').style.background = 'conic-gradient(' + arcs.join(',') + ')';
  contentArea.querySelector('.donut-center strong').textContent = orderRows.length;
  contentArea.querySelector('.donut-center span').textContent = '全部订单';
  for (const [link, count] of [['订单管理',active],['业务总表',pending]]) {
    const card = contentArea.querySelector('article[data-dashboard-link="' + link + '"]');
    card.querySelector('.stat-value').textContent = count;
    card.querySelector('.stat-foot').textContent = link === '订单管理' ? '尚未完成的业务' : '等待提单确认';
  }
  syncDashboardMetrics();
  contentArea.querySelector('#dashboardNewOrder').onclick = () => { setActivePage('订单管理'); showOrderForm('new'); };
  contentArea.querySelector('#dashboardNewInquiry').onclick = () => showInquiryEditor();
  contentArea.querySelectorAll('[data-overview-export]').forEach(btn => btn.onclick = () => {
    btn.closest('details').open = false;
    exportOverview(btn.dataset.overviewExport);
  });
}


function orderPageMarkup() {
  const tabs = ['全部',...orderStatuses];
  const filter = (key,label) => `<label>${label}<select name="${key}">${optionsFor(orderRows.map(row => row[key]),'全部' + label)}</select></label>`;
  return listHeading('订单管理', 'ORDER MANAGEMENT', '按状态查看和跟踪当前业务订单。',
    `<div class="heading-actions order-view-actions">
      <button class="button button-secondary" data-action="business-register"><span data-icon="table"></span>业务总表</button>
      <button class="button button-secondary" data-action="export"><span data-icon="download"></span>导出订单</button>
      <button class="button button-primary" data-action="new-order"><span data-icon="plus"></span>新增订单</button>
    </div>`) + `<section class="order-panel panel">
      <div class="order-tabs"><h2>订单列表</h2>${tabs.map((tab,i) => `<button class="order-tab ${i ? '' : 'is-active'}" data-status-filter="${tab}">${tab}<span>${i ? orderRows.filter(r=>r.status === tab).length : orderRows.length}</span></button>`).join('')}</div>
      <form class="order-filters order-search">
        <label class="keyword">综合搜索<input type="search" name="keyword" placeholder="订单编号 / 客户 / 港口 / 船名 / 航次 / 订舱号 / 单号"></label>
        ${filter('customer','客户')}${filter('destination','目的港')}
        <div class="filter-actions"><button type="submit" class="button button-primary filter-button"><span data-icon="search"></span>查询</button>
        <button type="reset" class="toolbar-button">重置</button>
        <button type="button" class="advanced-filter" data-action="advanced" aria-expanded="false">展开筛选</button></div>
        <div class="extra-filters" hidden>${filter('origin','起运港')}${filter('orderType','订单类型')}
          <label>船名<input name="vessel"></label><label>航次<input name="voyage"></label><label>订单编号<input name="number"></label></div>
      </form>
            <div class="order-toolbar"><div><button class="toolbar-button" data-action="copy">复制订单</button><button class="toolbar-button" data-action="submit">提交订舱</button><button class="toolbar-button" data-action="preplan">预配舱单</button><button class="toolbar-button" data-action="refresh"><span data-icon="refresh"></span>刷新</button><div class="document-export-wrap order-more-wrap"><button class="toolbar-button" data-action="more">更多<span data-icon="chevron-down"></span></button><div class="document-export-menu" data-more-menu hidden><button data-more-action="confirm">批量标记已确认</button><button data-more-action="tracking">打开节点跟踪</button><button data-more-action="business">打开业务总表</button></div></div><div class="document-export-wrap"><button class="toolbar-button" data-action="document-export-toggle">单证导出<span data-icon="chevron-down"></span></button><div class="document-export-menu" data-document-export-menu hidden><button data-document-export="提单 Excel">提单 Excel</button><button data-document-export="提单 PDF">提单 PDF</button><button data-document-export="电放提单">电放提单</button><button data-document-export="配舱回单">配舱回单</button><button data-document-export="确认件">确认件</button><button data-document-export="附件打印">附件打印</button><button data-document-export="提单确认件-MAST-APR-民生">提单确认件-MAST-APR-民生</button><button data-document-export="进仓通知书-客户">进仓通知书-客户</button><button data-document-export="进仓通知书-客户VIP">进仓通知书-客户VIP</button></div></div></div><label class="before-split"><input type="checkbox"> 拆并前</label></div>
      ${listGridShell(true)}</section>`;
}

function initOrderPage() {
  const panel = contentArea.querySelector('.order-panel');
  const grid = mountGrid(panel,true);
  const filters = panel.querySelector('form');
  const action = key => contentArea.querySelector('[data-action="' + key + '"]');
  const menu = panel.querySelector('[data-document-export-menu]');
  const moreMenu = panel.querySelector('[data-more-menu]');
  const tabs = [...panel.querySelectorAll('.order-tab')];
  let status = '全部';
  function apply() {
    const {keyword, ...attrs} = Object.fromEntries(new FormData(filters));
    const rows = orderRows.filter(r => (status === '全部' || r.status === status)
      && Object.entries(attrs).every(([key,value]) => !value || (['vessel','voyage','number'].includes(key) ? matchQuery(value,[r[key]]) : r[key] === value))
      && matchQuery(keyword, [r.number,r.customer,r.contract,r.origin,r.destination,r.transitPort,r.dischargePort,r.vessel,r.voyage,r.booking,r.bookingNumber,r.bookingCode,r.bill,r.mbl,r.hbl]));
    grid.update(rows.map(orderListRecord));
  }
  tabs.forEach(tab => tab.onclick = () => {
    tabs.forEach(t => t.classList.toggle('is-active', t === tab));
    status = tab.dataset.statusFilter;
    apply();
  });
  filters.oninput = apply;
  filters.onsubmit = e => { e.preventDefault(); apply(); };
  filters.onreset = event => {
    event.preventDefault();
    for (const field of filters.querySelectorAll('input,select')) field.value = '';
    tabs[0].click();
  };
  action('advanced').onclick = e => {
    const extra = filters.querySelector('.extra-filters');
    extra.hidden = !extra.hidden;
    e.currentTarget.setAttribute('aria-expanded', String(!extra.hidden));
    e.currentTarget.textContent = extra.hidden ? '展开筛选' : '收起筛选';
  };
  action('business-register').onclick = () => showPage('业务总表');
  action('new-order').onclick = () => showOrderForm('new');
  action('export').onclick = () => {
    const rows = grid.selection().length ? grid.selection() : grid.rows();
    if (!rows.length) return showToast('没有可导出的订单');
    exportList('订单列表', orderColumns, rows);
  };
  const updateSelectedStatus = async (nextStatus, message) => {
    const rows = grid.selection();
    if (!rows.length) return showToast('请先勾选订单');
    const sourceRows = rows.map(item => orderRows.find(row => row.number === item.number)).filter(Boolean);
    if (window.companyApi?.getToken() && sourceRows.every(row => Number.isInteger(Number(row.id)))) {
      try {
        await Promise.all(sourceRows.map(row => window.companyApi.request(`/api/v1/orders/${Number(row.id)}`, { method: 'PATCH', body: { status: nextStatus } })));
        await window.companyApi.refresh();
        showToast(message);
      } catch (error) { showToast(error.message || '订单状态更新失败'); }
      return;
    }
    sourceRows.forEach(row => { row.status = nextStatus; });
    apply();
    showToast(message);
  };
  action('document-export-toggle').onclick = () => { menu.hidden = !menu.hidden; moreMenu.hidden = true; };
  action('more').onclick = event => { event.stopPropagation(); moreMenu.hidden = !moreMenu.hidden; menu.hidden = true; };
  panel.onclick = e => {
    if (!e.target.closest('[data-document-export-menu]')) menu.hidden = true;
    if (!e.target.closest('[data-more-menu]') && !e.target.closest('[data-action="more"]')) moreMenu.hidden = true;
  };
  menu.onclick = e => {
    const doc = e.target.dataset.documentExport;
    if (!doc) return;
    menu.hidden = true;
    const rows = grid.selection();
    if (rows.length !== 1) return showToast('请先勾选一条订单');
    exportOrderDocument(rows[0], doc);
  };
  action('refresh').onclick = () => { apply(); showToast('订单列表已刷新'); };
  action('copy').onclick = () => {
    const rows = grid.selection();
    if (rows.length !== 1) return showToast('请选择一条订单');
    showOrderForm('copy', orderRows.find(row => row.number === rows[0].number));
  };
  action('submit').onclick = () => updateSelectedStatus('订舱中', '已提交订舱，订单状态更新为订舱中');
  action('preplan').onclick = () => {
    const rows = grid.selection();
    if (rows.length !== 1) return showToast('请先勾选一条订单');
    exportOrderDocument(rows[0], '预配舱单');
  };
  moreMenu.querySelectorAll('[data-more-action]').forEach(button => button.addEventListener('click', () => {
    moreMenu.hidden = true;
    const selectedRows = grid.selection();
    if (button.dataset.moreAction === 'confirm') return updateSelectedStatus('已确认', '选中订单已标记为已确认');
    if (button.dataset.moreAction === 'business') return showPage('业务总表');
    if (button.dataset.moreAction === 'tracking') {
      if (selectedRows.length !== 1) return showToast('请先勾选一条订单');
      return showTrackingPage(selectedRows[0].number);
    }
  }));
  apply();
}
