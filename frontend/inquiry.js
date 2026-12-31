// 每票询价共用五个订舱口名称，每个箱型分别录入五份内部报价。
function inquiryNumber(day) {
  const prefix = 'XJ' + day.replaceAll('-','').slice(2) + '-';
  let i = 1;
  while (inquiryRows.some(r => r.id === prefix + String(i).padStart(3,'0'))) i++;
  return prefix + String(i).padStart(3,'0');
}

function copyInquiry(record) {
  const today = localDay();
  const copy = {
    id: inquiryNumber(today), date: today, status: '待报价', customer: record.customer || '',
    origin: record.origin || '', destination: record.destination || '', route: '', order: '', note: '', lines: [{}]
  };
  inquiryRows.unshift(copy);
  showInquiryEditor(copy);
  showToast('已生成新的询价单');
}

function comparisonTable(row) {
  return `<div class="panel-header comparison-heading">
      <div><h3>箱型与报价</h3><p>左侧填写客户运费报价，右侧记录订舱口给我们的价格。内部比价不进入客户报价单。</p></div>
      <button type="button" class="toolbar-button" data-add-line>＋ 添加箱型</button>
    </div>
    <div class="rate-jump" aria-label="定位订舱口">
      <span>快速定位</span>${bookingSlots.map(i=>`<button type="button" data-jump="${i}">订舱口${i}</button>`).join('')}
    </div>
    <div class="rate-scroll" tabindex="0" role="region" aria-label="各箱型订舱口比价">
      <table class="rate-table"><colgroup>
        <col style="width:126px"><col style="width:66px"><col style="width:134px"><col style="width:144px">
        ${bookingSlots.map(()=>'<col style="width:122px"><col style="width:156px">').join('')}
      </colgroup>
      <thead><tr>
        <th rowspan="2" scope="col">箱型</th><th rowspan="2" scope="col">箱量</th>
        <th rowspan="2" scope="col" class="sale-head">客户运费报价</th><th rowspan="2" scope="col">单箱备注</th>
        ${bookingSlots.map(i=>`<th colspan="2" scope="colgroup" data-source="${i}">
          <label>订舱口${i}<input aria-label="订舱口${i}名称" placeholder="填写名称" value="${escapeText(row.sources?.[i-1])}"></label>
        </th>`).join('')}
      </tr><tr>${bookingSlots.map(i=>`<th scope="col">订舱口价格${i}</th><th scope="col">价格备注${i}</th>`).join('')}</tr></thead>
      <tbody></tbody></table>
    </div>`;
}

function rateLine(line) {
  const tr = document.createElement('tr');
  function field(key,label,placeholder='') {
    const quantity = key === 'qty';
    return `<input data-field="${key}" aria-label="${label}" placeholder="${placeholder}"
      ${quantity ? 'type="number" min="1" step="1" required' : 'type="text"'}
      value="${escapeText(line[key] ?? (quantity ? 1 : ''))}">`;
  }
  tr.innerHTML = `<td><div class="rate-type">${field('type','箱型','如 40HQ')}<button type="button" data-remove-line aria-label="移除箱型" title="移除箱型">×</button></div></td>
    <td>${field('qty','箱量')}</td>
    <td class="sale-cell">${field('price','客户运费报价','金额与币种')}</td>
    <td>${field('remark','单箱备注','内部备注')}</td>
    ${bookingSlots.map(i=>`<td>${field('cost'+i,'订舱口价格'+i,'金额与币种')}</td>
      <td>${field('costNote'+i,'价格备注'+i,'—')}</td>`).join('')}`;
  return tr;
}

function showInquiryEditor(record, openQuote = false) {
  setActivePage('询价管理');
  const row = record || { date: localDay(), status:'待报价', lines:[{}] };
  const title = record ? '编辑询价' : '新增询价';
  const state = structuredClone(row.quotation || { language:'zh', format:'standard', drafts:{} });
  contentArea.innerHTML = listHeading(title,'INQUIRY',record ? row.id : '保存时自动生成询价编号。',
    `${record && !row.order ? '<button class="button button-primary" data-convert-inquiry>转为订单</button>' : ''}<button class="button button-secondary" data-return-inquiries>返回列表</button>`) +
    `<form class="panel inquiry-editor">
      <div class="inquiry-tabs">
        <button type="button" data-view="rates">询价信息</button>
        <button type="button" data-view="quote"><span data-icon="download"></span>导出报价单</button>
      </div>
      <section data-pane="rates">
        <div class="form-grid">
          ${formInput('客户名称','customer',row.customer,'text',true)}
          ${formInput('询价日期','date',row.date,'date',true)}
          ${formSelect('状态','status',inquiryStatuses,row.status)}
          ${formInput('起运港','origin',row.origin)}
          ${formInput('目的港','destination',row.destination)}
          ${formInput('航线','route',row.route)}
          ${formInput('订单编号','order',row.order)}
          ${formTextarea('询价备注','note',row.note)}
        </div>
        <datalist id="orderNumbers">${optionsFor(orderRows.map(r=>r.number))}</datalist>
        ${comparisonTable(row)}
      </section>
      <section data-pane="quote" hidden></section>
      <div class="form-actions"><span>保存后可在本次页面会话中再次编辑。</span>
        <button type="button" class="button button-secondary" data-cancel>取消</button>
        <button class="button button-primary" type="submit">保存询价</button>
      </div>
    </form>`;
  const form = contentArea.querySelector('form');
  const rates = form.querySelector('[data-pane="rates"]');
  const quote = form.querySelector('[data-pane="quote"]');
  const lines = rates.querySelector('tbody');
  const scroller = rates.querySelector('.rate-scroll');
  rates.querySelector('[data-field="order"]').setAttribute('list','orderNumbers');
  for (const line of row.lines) lines.append(rateLine(line));

  function readInquiry() {
    const read = el => Object.fromEntries([...el.querySelectorAll('[data-field]')].map(f=>[f.dataset.field,f.value.trim()]));
    const fields = read(rates.querySelector('.form-grid'));
    fields.id = row.id || inquiryNumber(fields.date);
    fields.sources = [...rates.querySelectorAll('[data-source] input')].map(el=>el.value.trim());
    fields.lines = [...lines.rows].map(tr => {
      const line = read(tr);
      line.qty = Number(line.qty);
      line.sources = fields.sources;
      return line;
    });
    return fields;
  }
  function switchPane(view) {
    const exporting = view === 'quote';
    breadcrumbCurrent.textContent = '询价管理 / ' + (exporting ? '导出报价单' : title);
    rates.hidden = exporting;
    quote.hidden = !exporting;
    form.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    if (exporting) mountQuotation(quote,readInquiry(),state);
  }
  form.querySelectorAll('[data-view]').forEach(b => b.onclick = () => switchPane(b.dataset.view));
  form.addEventListener('invalid', e => { if (rates.contains(e.target)) switchPane('rates'); }, true);
  rates.querySelectorAll('[data-jump]').forEach(btn => btn.onclick = () => {
    const cell = rates.querySelector('[data-source="' + btn.dataset.jump + '"]');
    const sticky = [...rates.querySelector('thead tr').cells].filter(th => getComputedStyle(th).position === 'sticky');
    const pinned = sticky.reduce((sum,th) => sum + th.offsetWidth,0);
    scroller.scrollLeft = cell.offsetLeft - pinned;
    cell.querySelector('input').focus({preventScroll:true});
  });
  rates.querySelector('[data-add-line]').onclick = () => {
    const tr = rateLine({});
    lines.append(tr);
    scroller.scrollLeft = 0;
    tr.querySelector('input').focus();
  };
  lines.onclick = ({target}) => {
    if (!target.closest('[data-remove-line]')) return;
    if (lines.rows.length === 1) return showToast('请至少保留一行箱型');
    const tr = target.closest('tr');
    for (const draft of Object.values(state.drafts)) draft.items.splice(tr.sectionRowIndex,1);
    tr.remove();
  };
  // 询价原值发生变化时清掉对应覆盖值，防止沿用上一次的价格或箱型。
  rates.oninput = ({target}) => {
    const key = target.dataset.field;
    if (!key) return;
    const tr = target.closest('tr');
    for (const draft of Object.values(state.drafts)) {
      const overrides = tr ? draft.items[tr.sectionRowIndex] : draft.fields;
      if (overrides) delete overrides[key];
    }
  };
  contentArea.querySelector('[data-return-inquiries]').onclick = form.querySelector('[data-cancel]').onclick = () => showInquiries();
  contentArea.querySelector('[data-convert-inquiry]')?.addEventListener('click', async () => {
    if (!window.companyApi?.getToken() || !row.backendId) return showToast('请先连接后端后再转换订单');
    try {
      const converted = await window.companyApi.convertInquiry(row.backendId, {});
      showPage('订单管理');
      showToast(`已生成订单 ${converted.orderNo}`);
    } catch (error) { showToast(error.message || '询价转订单失败'); }
  });
  form.onsubmit = async event => {
    event.preventDefault();
    const fields = readInquiry();
    if (!fields.customer) {
      switchPane('rates');
      rates.querySelector('[data-field="customer"]').focus();
      return showToast('请填写客户名称');
    }
    fields.quotation = state;
    if (window.companyApi?.getToken()) {
      const payload = { inquiryNo: record ? row.id : undefined, date: fields.date, status: fields.status, customer: fields.customer, origin: fields.origin, destination: fields.destination, route: fields.route, orderId: fields.order ? orderRows.find(item => item.number === fields.order)?.id : null, note: fields.note, lines: fields.lines };
      try {
        await window.companyApi.saveInquiry(payload, record?.backendId || null);
        showToast('询价已保存');
      } catch (error) { showToast(error.message || '询价保存失败'); }
      return;
    }
    if (record) Object.assign(record,fields);
    else inquiryRows.unshift(fields);
    inquiryRows.sort((a,b) => b.date.localeCompare(a.date));
    document.querySelector('#pageSubtitle').textContent = fields.id;
    breadcrumbCurrent.textContent = '询价管理 / 编辑询价';
    showToast('询价已保存，当前页面保持不变');
  };
  switchPane(openQuote ? 'quote' : 'rates');
  renderIcons(contentArea);
}

const quoteLabels = {
  zh: { title:'海运报价单', sheet:'报价单', customer:'客户名称', ref:'报价编号', date:'报价日期', valid:'有效期至',
    origin:'起运港', destination:'目的港', route:'航线', company:'报价单位', contact:'联系方式', terms:'报价条款',
    columns:['箱型','箱量','运费报价','报价说明'], continued:'续', page:'第' },
  en: { title:'Freight Quotation', sheet:'Quotation', customer:'Customer', ref:'Quote No.', date:'Quote date', valid:'Valid until',
    origin:'Port of loading', destination:'Port of discharge', route:'Trade lane', company:'Quoted by', contact:'Contact', terms:'Terms & conditions',
    columns:['Container type','Quantity','Freight rate','Remarks'], continued:'continued', page:'Page' }
};

// 客户单据使用独立白名单，不从内部表格复制行、备注或完整询价对象。
function customerQuotation(row,state) {
  const lang = state.language;
  const labels = quoteLabels[lang];
  const draft = state.drafts[lang] || {fields:{},items:[]};
  const fields = {
    title:labels.title, customer:row.customer, ref:row.id, date:row.date, valid:'',
    origin:row.origin, destination:row.destination, route:row.route, company:'', contact:'', terms:''
  };
  for (const key of Object.keys(fields)) fields[key] = draft.fields[key] ?? fields[key] ?? '';
  const items = row.lines.map((line,i) => {
    const item = draft.items[i] || {};
    return { type:item.type ?? line.type, qty:item.qty ?? line.qty, price:item.price ?? line.price, description:item.description ?? '' };
  });
  const groups = [['customer','ref'],['origin','destination'],['date','valid']];
  if (state.format === 'standard') groups.push(['route','company']);
  const footer = state.format === 'standard' ? ['contact','terms'] : ['terms'];
  return {lang,labels,fields,items,groups,footer};
}
function quoteTable(doc) {
  const {labels,fields,groups,items,footer} = doc;
  return [
    { kind:'title', values:[fields.title || labels.title] },
    ...groups.map(group=>({kind:'info',values:group.flatMap(k=>[labels[k],printable(fields[k])])})),
    { kind:'header', values:labels.columns },
    ...items.map(item=>({kind:'line',values:[printable(item.type),printable(item.qty),printable(item.price),printable(item.description)]})),
    ...footer.filter(k=>fields[k].trim()).flatMap(k=>[
      {kind:'label',values:[labels[k]]}, {kind:'note',values:[fields[k]]}
    ])
  ];
}
function mountQuotation(pane,row,state) {
  let preview = false;
  function changeView() {
    const doc = customerQuotation(row,state);
    const {labels,fields,groups,items,footer} = doc;
    const draft = state.drafts[state.language] ??= {fields:{},items:[]};
    const field = (key,value,label,index,large=false) => {
      const attrs = `aria-label="${escapeText(label)}" data-quote-field="${key}" ${index === undefined ? '' : `data-item="${index}"`}`;
      return large ? `<textarea ${attrs} rows="3">${escapeText(value)}</textarea>`
        : `<input ${attrs} type="text" value="${escapeText(value)}" placeholder="—">`;
    };
    const editor = `<div class="quote-paper">
      <div class="quote-title">${field('title',fields.title,'报价单标题')}</div>
      <div class="quote-info">${groups.flat().map(k=>`<label><span>${labels[k]}</span>${field(k,fields[k],labels[k])}</label>`).join('')}</div>
      <div class="quote-lines"><table><thead><tr>${labels.columns.map(label=>`<th>${label}</th>`).join('')}</tr></thead>
        <tbody>${items.map((line,i)=>`<tr>${['type','qty','price','description'].map((key,j)=>`<td>${field(key,line[key],labels.columns[j]+' '+(i+1),i)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>
      <div class="quote-footer">${footer.map(k=>`<label><span>${labels[k]}</span>${field(k,fields[k],labels[k],undefined,k==='terms')}</label>`).join('')}</div>
    </div>`;
    const paper = `<div class="quote-paper quote-preview"><table><tbody>${quoteTable(doc).map(({kind,values})=>
      `<tr class="quote-${kind}">${values.map(v=>`<td colspan="${values.length === 1 ? 4 : 1}">${escapeText(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    pane.innerHTML = `<div class="quote-tools">
      <div class="quote-switches">
        <label>语言<select data-quote-language><option value="zh">中文</option><option value="en">English</option></select></label>
        <label>版式<select data-quote-format><option value="standard">标准版</option><option value="simple">简洁版</option></select></label>
        <button class="toolbar-button" type="button" data-preview>${preview ? '修改报价单' : '预览报价单'}</button>
      </div>
      <div class="heading-actions">
        <button class="button button-secondary" type="button" data-download="xlsx"><span data-icon="download"></span>导出 Excel</button>
        <button class="button button-primary" type="button" data-download="pdf"><span data-icon="download"></span>导出 PDF</button>
      </div>
    </div>
    <p class="quote-hint">只带入客户报价。订舱口、单箱备注和询价备注均不对外显示。${preview ? '' : '空白价格显示为横线，导出前可在下方修改。保存询价后保留本语言的修改。'}</p>
    ${preview ? paper : editor}`;
    const language = pane.querySelector('[data-quote-language]');
    const format = pane.querySelector('[data-quote-format]');
    language.value = state.language;
    format.value = state.format;
    language.onchange = () => { state.language = language.value; changeView(); };
    format.onchange = () => { state.format = format.value; changeView(); };
    pane.querySelector('[data-preview]').onclick = () => { preview = !preview; changeView(); };
    pane.oninput = ({target}) => {
      const {quoteField:key,item} = target.dataset;
      if (!key) return;
      const targetFields = item === undefined ? draft.fields : (draft.items[Number(item)] ??= {});
      targetFields[key] = target.value.trim();
    };
    pane.querySelectorAll('[data-download]').forEach(btn => btn.onclick = () => {
      const current = customerQuotation(row,state);
      try {
        const filename = current.labels.sheet + '-' + (current.fields.ref || row.id);
        if (btn.dataset.download === 'xlsx') saveExcel(filename,[quotationSheet(current)]);
        else downloadFile(filename+'.pdf',quotationPDF(current),'application/pdf');
      } catch (error) {
        console.error(error);
        showToast('报价单生成失败，请检查内容后重试');
      }
    });
    renderIcons(pane);
  }
  changeView();
}
