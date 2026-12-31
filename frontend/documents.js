// 浏览器离线导出。预览、Excel 与 PDF 使用同一份提单字段映射。
function billSections(row) {
  const join = (...keys) => keys.map(key => row[key]).filter(Boolean).join(' / ');
  const containers = Array.isArray(row.containerRows) ? row.containerRows : [];
  const firstContainer = containers[0] || {};
  const containerNumbers = containers.map(item => item.number || item.containerNo).filter(Boolean).join(' / ');
  const sealNumbers = containers.map(item => item.seal || item.sealNo).filter(Boolean).join(' / ');
  const firstValue = (key, fallbackKey) => row[key] || firstContainer[fallbackKey || key] || '';
  return [
    ['提单信息  ·  DOCUMENT', [
      ['订单编号 / Order No.',row.number],['提单号 / B/L No.',row.bill],
      ['主单号 / MBL',row.mbl],['分单号 / HBL',row.hbl],
      ['订舱号 / Booking No.',row.bookingNumber],['提单类型 / Type',row.billType]
    ]],
    ['收发货人  ·  PARTIES', [
      ['发货人 / Shipper',row.shipperDetail ?? row.customer],['收货人 / Consignee',row.consignee],
      ['通知人 / Notify party',row.notify],['目的港代理 / Delivery agent', [row.destinationAgent,row.agentAddress,row.agentContact,row.agentPhone].filter(Boolean).join('\n')]
    ]],
    ['运输路线  ·  ROUTING', [
      ['船名 / 航次  Vessel & voyage',join('vessel','voyage')],['船公司 / Carrier',row.carrier],
      ['收货地 / Place of receipt',row.receiptPlace],['起运港 / Port of loading',row.origin],
      ['卸货港 / Port of discharge',row.dischargePort || row.destination],['最终目的地 / Place of delivery',row.deliveryPlace || row.destination],
      ['中转港 / Transit port',row.transitPort],['运输方式 / Transport mode',row.transportMode],
      ['预计离港 / 到港  ETD & ETA',join('etd','eta')],['装船日期 / Shipped on board',row.onBoardDate || row.actualEtd]
    ]],
    ['货物与箱封  ·  CARGO', [
      ['唛头 / Marks & numbers',row.marks],['货物描述 / Description of goods',row.cargoName],
      ['箱型箱量 / Containers',containerSummary(row)],['箱号 / 封号  Container & seal No.',containerNumbers || [row.containerNo, row.sealNo].filter(Boolean).join(' / ')],
      ['件数 / 包装  Packages',[firstValue('pieces'),firstValue('packageType')].filter(Boolean).join(' / ')],['箱属 / Ownership',row.socCoc],
      ['毛重 / Gross weight (KG)',firstValue('weight')],['体积 / Measurement (CBM)',firstValue('volume')]
    ]],
    ['运费与签发  ·  FREIGHT & ISSUE', [
      ['运费条款 / Freight terms',row.freightTerms],['运费支付地 / Payable at',row.payableAt],
      ['签发地点 / Place of issue',row.issuePlace],['签发日期 / Date of issue',row.issueDate],
      ['正本份数 / Originals',row.originals],['签发人 / Issued by',row.issuer],
      ['提单备注 / Remarks',row.billRemark],['签发条款 / Terms',row.billTerms]
    ]]
  ];
}
function printable(value) {
  return String(value ?? '').trim() || '—';
}
function billPreview(row) {
  return `<div class="bill-title"><strong>提单核对稿</strong><span>BILL OF LADING · DRAFT</span></div>` +
    billSections(row).map(([section,fields]) => `<h4>${section}</h4>
    <dl>${fields.map(([label,value]) => `<div><dt>${label}</dt><dd>${escapeText(printable(value))}</dd></div>`).join('')}</dl>`).join('');
}
function downloadFile(filename, bytes, type) {
  const url = URL.createObjectURL(new Blob([bytes],{type}));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.replace(/[\\/:*?"<>|\x00-\x1f]/g,'_');
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function exportBill(row, format) {
  try {
    const filename = '提单核对稿-' + row.number;
    if (format === 'xlsx') return saveExcel(filename, [billSheet(row)]);
    downloadFile(filename + '.pdf', billPDF(row), 'application/pdf');
  } catch (error) {
    console.error(error);
    showToast('提单导出失败，请检查内容并重试');
  }
}

function exportOrderDocument(row, documentName) {
  try {
    if (documentName === '提单 Excel') return exportBill(row, 'xlsx');
    if (documentName === '提单 PDF') return exportBill(row, 'pdf');
    const filename = `${documentName}-${row.number}`;
    downloadFile(`${filename}.pdf`, billPDF(row, undefined, `${documentName} / DRAFT`, '当前订单字段生成的业务单证草稿'), 'application/pdf');
    showToast(`${documentName}草稿已导出`);
  } catch (error) {
    console.error(error);
    showToast(`${documentName}导出失败，请检查内容并重试`);
  }
}
function billSheet(row) {
  const rows = [['提单核对稿    BILL OF LADING  ·  DRAFT']];
  const bands = [1];
  for (const [section,fields] of billSections(row)) {
    bands.push(rows.push([section]));
    for (let i = 0; i < fields.length; i+=2) {
      const [a,b] = fields.slice(i,i+2);
      rows.push([a[0],printable(a[1]),b[0],printable(b[1])]);
    }
  }
  return { name:'提单核对稿', widths:[27,31,27,31], rows, bands };
}

// 采用不压缩的 ZIP 容器，提供 XLSX 必需的 OPC 文件及 CRC-32 校验。
function zipPackage(parts) {
  const encoder = new TextEncoder();
  const files = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [path,xml] of Object.entries(parts)) {
    const name = encoder.encode(path), body = encoder.encode(xml);
    let crc = -1;
    for (const byte of body) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    const header = new Uint8Array(30 + name.length);
    const h = new DataView(header.buffer);
    h.setUint32(0,0x04034b50,true);
    h.setUint16(4,20,true);
    h.setUint16(12,33,true);
    h.setUint32(14,~crc,true);
    h.setUint32(18,body.length,true);
    h.setUint32(22,body.length,true);
    h.setUint16(26,name.length,true);
    header.set(name,30);
    files.push(header,body);
    const central = new Uint8Array(46 + name.length);
    const c = new DataView(central.buffer);
    c.setUint32(0,0x02014b50,true);
    c.setUint16(4,20,true);
    central.set(header.subarray(4,30),6);
    c.setUint32(42,offset,true);
    central.set(name,46);
    directory.push(central);
    directorySize += central.length;
    offset += header.length + body.length;
  }
  const end = new Uint8Array(22);
  const footer = new DataView(end.buffer);
  footer.setUint32(0,0x06054b50,true);
  footer.setUint16(8,directory.length,true);
  footer.setUint16(10,directory.length,true);
  footer.setUint32(12,directorySize,true);
  footer.setUint32(16,offset,true);
  const result = new Uint8Array(offset + directorySize + end.length);
  let pos = 0;
  for (const part of [...files,...directory,end]) { result.set(part,pos); pos += part.length; }
  return result;
}
function xmlText(value) {
  return escapeText(String(value ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replace(/_x([a-f0-9]{4})_/gi,'_x005F_x$1_'));
}
function columnCode(index) {
  let s = '';
  while (index > 0) { index--; s = String.fromCharCode(65 + index%26) + s; index = Math.floor(index/26); }
  return s;
}
const xlsxNS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const relNS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const pkgNS = 'http://schemas.openxmlformats.org/package/2006/relationships';
const excelStyles = `<styleSheet xmlns="${xlsxNS}">
  <fonts count="3"><font><sz val="10"/><name val="Microsoft YaHei"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Microsoft YaHei"/></font><font><b/><sz val="10"/><color rgb="FF184663"/><name val="Microsoft YaHei"/></font></fonts>
  <fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
  <fill><patternFill patternType="solid"><fgColor rgb="FF163550"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE2F3F1"/></patternFill></fill></fills>
  <borders count="2"><border/><border><bottom style="thin"><color rgb="FFDBE4EC"/></bottom></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="4">${[[0,0,0],[1,2,0],[2,3,1],[0,0,1]].map(([font,fill,border])=>`<xf xfId="0" fontId="${font}" fillId="${fill}" borderId="${border}" numFmtId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1" indent="1"/></xf>`).join('')}</cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
function cellWidth(s) {
  return Array.from(String(s ?? '')).reduce((w,c) => w + (c.charCodeAt(0) > 255 ? 2 : 1),0);
}
function sheetXML({rows,widths,bands,rowKinds}) {
  const cols = widths.map((w,i) => `<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('');
  const data = rows.map((cells,r) => {
    const band = bands?.includes(r+1);
    let lines = 1;
    const body = cells.map((value,i) => {
      const kind = rowKinds?.[r];
      const heading = !r || kind === 'header';
      const label = kind ? kind === 'label' || (kind === 'info' && i%2 === 0) : band || (bands && i%2 === 0);
      const style = heading ? 1 : label ? 2 : 3;
      const available = band ? widths.reduce((sum,w) => sum+w,0) : widths[i];
      lines = Math.max(lines, String(value ?? '').split('\n').reduce((n,s) => n + Math.max(1,Math.ceil(cellWidth(s)/(available-5))),0));
      const attrs = `r="${columnCode(i+1)}${r+1}" s="${style}"`;
      return Number.isFinite(value) ? `<c ${attrs}><v>${value}</v></c>` :
        `<c ${attrs} t="inlineStr"><is><t xml:space="preserve">${xmlText(value)}</t></is></c>`;
    }).join('');
    return `<row r="${r+1}" ht="${Math.min(409, Math.max(r ? 24 : 32,lines*16+8))}" customHeight="1">${body}</row>`;
  }).join('');
  const merged = bands ? `<mergeCells count="${bands.length}">${bands.map(n=>`<mergeCell ref="A${n}:${columnCode(widths.length)}${n}"/>`).join('')}</mergeCells>` : '';
  return `<worksheet xmlns="${xlsxNS}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
    <cols>${cols}</cols><sheetData>${data}</sheetData>${merged}
    <pageMargins left="0.35" right="0.35" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>
    <pageSetup paperSize="9" orientation="${bands ? 'portrait' : 'landscape'}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
}
function workbookBytes(sheets) {
  const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  const parts = {
    '[Content_Types].xml': `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${mime}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${mime}styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="${mime}worksheet+xml"/>`).join('')}</Types>`,
    '_rels/.rels': `<Relationships xmlns="${pkgNS}"><Relationship Id="rId1" Type="${relNS}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${xlsxNS}" xmlns:r="${relNS}"><sheets>${sheets.map((sheet,i)=>`<sheet name="${xmlText(sheet.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${pkgNS}">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${relNS}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="style" Type="${relNS}/styles" Target="styles.xml"/></Relationships>`,
    'xl/styles.xml': excelStyles
  };
  sheets.forEach((sheet,i) => { parts['xl/worksheets/sheet'+(i+1)+'.xml'] = sheetXML(sheet); });
  return zipPackage(parts);
}
function saveExcel(name, sheets) {
  downloadFile(name + '.xlsx', workbookBytes(sheets), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
function tableSheet(name, columns, rows) {
  const fields = columns.filter(([key]) => !['operation','index'].includes(key));
  const data = [fields.map(c => c[1]), ...rows.map(row => fields.map(([key]) => row[key] ?? ''))];
  const widths = fields.map((_,i) => data.reduce((w,r)=>Math.min(55, Math.max(w,cellWidth(r[i])+6)),16));
  return {name, rows:data, widths, keys:fields.map(c=>c[0])};
}
function exportList(name, columns, rows) {
  saveExcel(name + '-' + localDay(),[tableSheet(name,columns,rows)]);
}

function exportOverview(mode) {
  const { cards, counts, days } = dashboardSummary();
  if (mode === 'report') {
    return saveExcel('工作台报表-' + localDay(),[
      { name:'工作台概览', widths:[26,16], rows:[['指标','总数'],...cards.map(c=>c.slice(0,2))] },
      { name:'询价状态分布', widths:[26,16], rows:[['状态','条数'],...counts] },
      { name:'近7天询价趋势', widths:[26,16], rows:[['日期','条数'],...days] }
    ]);
  }
  const rawSheet = (name,items,known=[]) => {
    const keys = new Set([...known.map(c=>c[0]),...items.flatMap(item=>Object.keys(item))]);
    const labels = new Map(known);
    return tableSheet(name, [...keys].map(key => [key,labels.get(key) || key]), items);
  };
  const sheets = [
    tableSheet('询价',[
      ...inquiryColumns.filter(([k]) => !lineKeys.has(k)),
      ...bookingSlots.map(i => ['source'+i, '订舱口'+i])
    ], inquiryRows.map(row => ({
      ...row, ...Object.fromEntries(bookingSlots.map(i => ['source'+i,row.sources?.[i-1]]))
    }))),
    tableSheet('询价箱型',inquiryColumns.filter(([k]) => k === 'id' || lineKeys.has(k)),
      inquiryRows.flatMap(row => row.lines.map(line => ({id:row.id,...line})))),
    rawSheet('订单',orderRows,orderColumns.filter(([key]) => !['cutoffDateTime','sailing'].includes(key)).concat([
      ['vessel','船名'],['voyage','航次'],['cutOffDate','截单日期'],['cutOffTime','截单时间'],
      ['shipperDetail','发货人'],['consignee','收货人'],['notify','通知人'],['cargoName','货物描述'],['marks','唛头'],
      ['pieces','件数'],['weight','毛重'],['volume','体积'],['containerNo','箱号'],['sealNo','封号']
    ])),
    rawSheet('费用',expenseRows),rawSheet('帐单',bills),rawSheet('对帐',reconciliationRows),
    rawSheet('发票',invoiceRows),rawSheet('销帐',writeoffRows)
  ];
  for (const [name,[field,source]] of Object.entries(directorySources)) {
    const entries = new Map(source().filter(Boolean).map(value => [value,'']));
    for (const [value,note] of sessionRecords.get(name) || []) entries.set(value,note);
    sheets.push(tableSheet(name,[['name',field],['note','备注']],[...entries].map(([name,note])=>({name,note}))));
  }
  if (mode === 'schema') {
    const rows = [['前端数据表','字段标识','显示名称','当前数据类型']];
    for (const sheet of sheets) sheet.keys.forEach((key,i) => {
      const values = sheet.rows.slice(1).map(r=>r[i]).filter(v=>v!=='');
      const types = [...new Set(values.map(v => typeof v === 'number' ? '数值' : '文本'))];
      rows.push([sheet.name,key,sheet.rows[0][i],types.join(' / ') || '未录入']);
    });
    saveExcel('数据库结构-前端字段说明',[{name:'字段说明',widths:[24,30,30,24],rows}]);
  } else saveExcel('数据库-当前页面数据-' + localDay(),sheets);
  showToast('已导出当前前端演示数据，未连接真实数据库');
}

// 以三倍分辨率在本机绘制中文和英文，按行换页，避免依赖在线字体或打印对话框。
function billPDF(row, canvas = document.createElement('canvas'), documentTitle = 'BILL OF LADING', documentSubtitle = '提单核对稿  /  DRAFT') {
  const width = 595, height = 842, scale = 3;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale,scale);
  const pages = [];
  const left = 30, half = (width - left*2)/2, bottom = height-44;
  const navy = '#163550', teal = '#09786e', muted = '#486579';
  let y;
  function font(size,weight=400) { ctx.font = weight + ' ' + size + 'px "Microsoft YaHei", "Noto Sans CJK SC", Arial, sans-serif'; }
  function text(value,x,base,color,max=half-16) {
    ctx.fillStyle = color;
    ctx.fillText(value,x,base,max);
  }
  function rect(x,top,w,h,fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x,top,w,h);
  }
  function wrap(value) {
    const lines = [];
    for (const paragraph of printable(value).split(/\r?\n/)) {
      let line = '', w = 0;
      for (const ch of paragraph) {
        const step = ctx.measureText(ch).width;
        if (w + step > half - 18) { lines.push(line); line = ''; w = 0; }
        line += ch;
        w += step;
      }
      lines.push(line);
    }
    return lines;
  }
  function begin() {
    rect(0,0,width,height,'white');
    font(17,700);
    text(documentTitle,left,38,navy);
    font(10,600);
    text(documentSubtitle,left+155,37,teal);
    font(9);
    text('B/L NO.  ' + printable(row.bill),width-206,37,navy,174);
    rect(left,48,half*2,2,teal);
    y = 58;
  }
  function finish() {
    rect(left,bottom+6,half*2,.6,'#c2d1db');
    font(8);
    text('核对稿，非正式签发单据  /  DRAFT ONLY',left,bottom+20,muted);
    text('ORDER   ' + printable(row.number),left+half,bottom+20,muted,185);
    text('PAGE   ' + (pages.length+1),width-78,bottom+20,muted);
    const data = canvas.toDataURL('image/jpeg',0.96).split(',')[1];
    pages.push(Uint8Array.from(atob(data), ch => ch.charCodeAt(0)));
  }
  function band(title) {
    rect(left,y,half*2,18,'#e4f3f2');
    font(9,700);
    text(title,left+8,y+12.5,teal);
    y += 18;
  }
  begin();
  for (const [title,fields] of billSections(row)) {
    if (y+53>bottom) { finish(); begin(); }
    band(title);
    for (let i=0; i<fields.length; i+=2) {
      const pair = fields.slice(i,i+2);
      font(10);
      const lines = pair.map(([,value]) => wrap(value));
      let remaining = Math.max(...lines.map(col=>col.length));
      while (remaining) {
        if (y+34>bottom) { finish(); begin(); band(title+'   (续)'); }
        const count = Math.min(remaining,Math.floor((bottom-y-21)/13));
        const h = 21 + 13*count;
        pair.forEach(([label],j) => {
          const x = left + j*half;
          font(8.5,600);
          text(label,x+8,y+11,muted);
          font(10);
          lines[j].splice(0,count).forEach((line,k) => text(line,x+8,y+25+13*k,navy));
        });
        rect(left+half,y,.45,h,'#d3e1e7');
        y += h;
        rect(left,y-.5,half*2,.5,'#d3e1e7');
        remaining -= count;
      }
    }
  }
  finish();
  return pdfPages(pages, width, height, scale);
}
// 与屏幕预览共用对外字段及顺序，内部价格和备注不进入文件。
function quotationSheet(doc) {
  const layout = quoteTable(doc);
  const bands = layout.flatMap(({values},i) => values.length === 1 ? [i+1] : []);
  return {
    name: doc.labels.sheet, widths:[24,23,25,34], bands,
    rowKinds:layout.map(r=>r.kind), rows:layout.map(r=>r.values)
  };
}

function quotationPDF(doc,canvas = document.createElement('canvas')) {
  const width=595, height=842, scale=3, left=30, right=width-left, bottom=height-54;
  canvas.width=width*scale;
  canvas.height=height*scale;
  const ctx=canvas.getContext('2d');
  ctx.scale(scale,scale);
  const pages=[], rows=quoteTable(doc);
  const header=rows.find(r=>r.kind==='header');
  const navy='#163550',teal='#0d8378',muted='#526d83';
  let y=0;
  function font(size,bold=false) {
    ctx.font = (bold ? '600 ' : '400 ') + size + 'px "Microsoft YaHei", "Noto Sans CJK SC", Arial, sans-serif';
  }
  function box(x,top,w,h,color) {
    ctx.fillStyle=color;
    ctx.fillRect(x,top,w,h);
  }
  function write(s,x,base,max,color) {
    ctx.fillStyle=color;
    ctx.fillText(String(s),x,base,max);
  }
  function wrap(value,max) {
    const lines=[];
    for (const paragraph of printable(value).split(/\r?\n/)) {
      let line='';
      for (const word of paragraph.match(/[A-Za-z0-9.,\-]+|./gu) || []) {
        if (line && ctx.measureText(line+word).width>max) {
          lines.push(line.trimEnd());
          line='';
        }
        for (const char of word) {
          if (ctx.measureText(line+char).width>max) { lines.push(line); line=''; }
          if (line || char!==' ') line+=char;
        }
      }
      lines.push(line);
    }
    return lines;
  }
  function begin() {
    box(0,0,width,height,'#fff');
    box(left,28,right-left,3,teal);
    font(19,true);
    write(rows[0].values[0],left,61,right-left,navy);
    y=81;
  }
  function end() {
    box(left,bottom+13,right-left,0.6,'#cfdee6');
    font(9);
    write(doc.fields.ref,left,bottom+29,380,muted);
    const n=pages.length+1;
    write(doc.lang==='zh' ? '第 '+n+' 页' : 'Page '+n,right-48,bottom+29,48,muted);
    pages.push(Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]), c=>c.charCodeAt(0)));
  }
  function draw({kind,values}) {
    const info=kind==='info', head=kind==='header', label=kind==='label';
    const widths = values.length === 1 ? [right-left] : info ? [106,161,111,157] : [118,82,142,193];
    const lineHeight=14, padding=14;
    const style = i => font(head || label || (info && i%2===0) ? 9 : 10, head || label || (info && i%2===0) || (kind==='line' && i===2));
    const columns=values.map((value,i) => { style(i); return wrap(value,widths[i]-16); });
    let remaining=Math.max(...columns.map(lines=>lines.length));
    if (head || label) y+=12;
    while (remaining>0) {
      const room=(head || label) ? 28 : 0;
      if (y+padding+Math.min(remaining,3)*lineHeight+room>bottom) {
        end();
        begin();
        if (kind==='line') draw(header);
      }
      const take=Math.min(remaining,Math.floor((bottom-y-padding)/lineHeight));
      const h=padding+take*lineHeight;
      let x=left;
      columns.forEach((lines,i)=>{
        const w=widths[i];
        box(x,y,w,h,head ? navy : label || (info && i%2===0) ? '#e7f4f3' : '#fff');
        style(i);
        lines.splice(0,take).forEach((s,j) => write(s,x+8,y+17+j*lineHeight,w-16,head ? '#fff' : label || (kind==='line' && i===2) ? teal : navy));
        x+=w;
      });
      y+=h;
      box(left,y-.5,right-left,.5,'#d2dfe8');
      remaining-=take;
    }
  }
  begin();
  rows.slice(1).forEach(draw);
  end();
  return pdfPages(pages,width,height,scale);
}

function pdfPages(pages,width,height,scale) {
  const encoder = new TextEncoder(), chunks = [], offsets = [0];
  let length = 0;
  function add(data) {
    const bytes = typeof data === 'string' ? encoder.encode(data) : data;
    chunks.push(bytes);
    length += bytes.length;
  }
  function object(number,contents,bytes) {
    offsets[number] = length;
    add(`${number} 0 obj\n<< ${contents}`);
    if (bytes) {
      add(` /Length ${bytes.length} >>\nstream\n`);
      add(bytes);
      add('\nendstream\n');
    } else add(' >>\n');
    add('endobj\n');
  }
  add('%PDF-1.4\n%âãÏÓ\n');
  object(1,'/Type /Catalog /Pages 2 0 R');
  object(2, `/Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=> (3+i*3)+' 0 R').join(' ')}]`);
  pages.forEach((bytes,i) => {
    const id = 3 + i*3;
    object(id, `/Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Resources << /XObject << /Sheet ${id+2} 0 R >> >> /Contents ${id+1} 0 R`);
    object(id+1,'',encoder.encode(`q ${width} 0 0 ${height} 0 0 cm /Sheet Do Q`));
    object(id+2,`/Type /XObject /Subtype /Image /Width ${width*scale} /Height ${height*scale} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,bytes);
  });
  const xref = length;
  add(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (const offset of offsets.slice(1)) add(String(offset).padStart(10,'0')+' 00000 n \n');
  add(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const bytes = new Uint8Array(length);
  let pos = 0;
  for (const chunk of chunks) { bytes.set(chunk,pos); pos += chunk.length; }
  return bytes;
}
