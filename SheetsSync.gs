function locked_(action) {
  var lock=LockService.getScriptLock();
  lock.waitLock(20000);
  try { return action(); }
  finally { lock.releaseLock(); }
}
function doGet(){return locked_(readSheet_);}
function readSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sync = ss.getSheetByName('_sync');
  if (!sync) {
    return ContentService.createTextOutput(JSON.stringify({ protocol:2, ok: true, state: null, updatedAt: null }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  var raw = sync.getRange('A1').getValue();
  var updatedAt = sync.getRange('B1').getValue();
  var count = Number(sync.getRange('C1').getValue());
  if(count>1 && raw==='jk-chunks-v1')raw=sync.getRange(2,1,count,1).getValues().map(function(r){return r[0].slice(1)}).join('');
  var parsed = null;
  try { parsed = raw ? JSON.parse(raw) : null; } catch (err) {}
  return ContentService.createTextOutput(JSON.stringify({ protocol:2, ok: !raw || !!parsed, state: parsed, updatedAt: updatedAt || null }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e){return locked_(function(){return writeSheet_(e);});}
function writeSheet_(e) {
  var payload = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Save full app state in hidden/dedicated _sync tab
  var sync = ss.getSheetByName('_sync') || ss.insertSheet('_sync');
  var current=sync.getRange('B1').getValue()||null;
  if(current instanceof Date)current=current.toISOString();
  if(payload.action==="report" && !payload.report.bank)return replyLegacy_();
  if(payload.action==="report3"||payload.action==="report2"||payload.action==="report")return trackerReport_(ss,payload,current);
  if(!payload.state || payload.expected!==current){
    return ContentService.createTextOutput(JSON.stringify({ok:false,conflict:true})).setMimeType(ContentService.MimeType.JSON);
  }
  payload.updatedAt=new Date(Math.max(Date.now(),(Date.parse(current)||0)+1)).toISOString();
  if (payload.state) {
    var raw=JSON.stringify(payload.state), chunks=[];
    if(raw.length>44000){
      for(var i=0;i<raw.length;){
        var end=Math.min(i+44000,raw.length);
        if(end<raw.length && (raw.charCodeAt(end-1)&0xfc00)===0xd800) end--;
        chunks.push(['#'+raw.slice(i,end),'','']);
        i=end;
      }
    }
    var previous=Number(sync.getRange('C1').getValue())||0;
    var rows=[[chunks.length?'jk-chunks-v1':raw,payload.updatedAt||new Date().toISOString(),chunks.length]].concat(chunks);
    while(rows.length<=previous)rows.push(['','','']);
    if(rows.length>sync.getMaxRows())sync.insertRowsAfter(sync.getMaxRows(),rows.length-sync.getMaxRows());
    sync.getRange(1,1,rows.length,3).setValues(rows);
  }

  // 2. Write clean readable table to the first visible tab
  var reportIds=PropertiesService.getScriptProperties().getProperties();
  var main = ss.getSheets().filter(function(sh) { return sh.getName() !== '_sync' && sh.getName().indexOf('JK · ')!==0 && !Object.keys(reportIds).some(function(k){return k.indexOf('jk.report.')===0 && reportIds[k]===String(sh.getSheetId())}); })[0] || ss.insertSheet('Data');
  if (payload.headers && payload.rows) {
    main.clearContents();
    var table = [payload.headers].concat(payload.rows);
    main.getRange(1, 1, table.length, payload.headers.length).setValues(table);
  }

  SpreadsheetApp.flush();
  return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: payload.updatedAt || new Date().toISOString() }))
    .setMimeType(ContentService.MimeType.JSON);
}

function trackerTab_(ss,name){
  var props=PropertiesService.getScriptProperties(), key='standalone.tab.'+name;
  var tab=ss.getSheets().find(function(t){return String(t.getSheetId())===props.getProperty(key)});
  if(!tab){
    var title='JK · '+name;
    if(ss.getSheetByName(title))title+=' '+Date.now();
    tab=ss.insertSheet(title);
    props.setProperty(key,String(tab.getSheetId()));
  }
  return tab;
}

function trackerReport_(ss,p,current){
  function reply(x){return ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON)}
  if(!current||p.expected!==current)return reply({stale:true});
  var mainId=ss.getId();
  var props=PropertiesService.getScriptProperties();
  var id=props.getProperty('standalone.id');
  if(id===mainId)throw Error('Report destination must be a separate spreadsheet.');
  if(!id){
    ss=SpreadsheetApp.create('JK Budget Tracker · Reports');
    props.setProperty('standalone.id',ss.getId());
    var first=ss.getSheets()[0];
    first.setName('JK · Dashboard');
    props.setProperty('standalone.tab.Dashboard',String(first.getSheetId()));
  }else{
    ss=SpreadsheetApp.openById(id);
  }
  var r=p.report, green='#165440', mint='#e6f4ee', orange='#e58348';
  var fmt='"'+(['₱','$','€','£','¥','₩'].includes(r.currency)?r.currency:'')+'"#,##0.00';
  function safe(x){return typeof x==='number'?x:("'"+String(x==null?'':x))}
  function grid(tab,row,data){
    if(!data.length)return;
    var more=row+data.length-1-tab.getMaxRows();
    if(more>0)tab.insertRowsAfter(tab.getMaxRows(),more);
    tab.getRange(row,1,data.length,data[0].length).setValues(data.map(function(line){return line.map(safe)}))
      .setFontFamily('Arial').setVerticalAlignment('middle');
  }
  function table(name,head,rows,money){
    var t=trackerTab_(ss,name);
    if(t.getFilter())t.getFilter().remove();
    t.getBandings().forEach(function(b){b.remove()});
    t.clear();t.setHiddenGridlines(true);t.setTabColor(green);
    grid(t,1,[head].concat(rows));
    t.setFrozenRows(1);t.setColumnWidths(1,head.length,155);t.setColumnWidth(2,230);
    if(rows.length){
      var range=t.getRange(1,1,rows.length+1,head.length);
      range.applyRowBanding();
      range.createFilter();
      money.forEach(function(i){t.getRange(2,i,rows.length,1).setNumberFormat(fmt)});
    }
    t.getRange(1,1,1,head.length).setBackground(green).setFontColor('white').setFontWeight('bold');
    t.setRowHeight(1,36);
    return t;
  }
  var d=trackerTab_(ss,'Dashboard');
  var cats=table('Budget',['Category','Spent','Budget','Remaining'],r.categories,[2,3,4]);
  var headers=['Date','Description','Category','Type','Account','Amount','Method'];
  table('Transactions',headers,r.transactions,[6]);
  table('Expenses',headers,r.transactions.filter(function(x){return x[3]==='expense'}),[6]);
  table('Income',headers,r.transactions.filter(function(x){return x[3]==='income'}),[6]);
  table('Money',['Type','Account','Current balance'],r.money,[3]);
  table('Tasks',['Due','Task or bill','Status','Amount'],r.tasks,[4]);
  table('Cards',['Card','Purchases','Paid','Owed now','Minimum left','Due'],r.cardsData,[2,3,4,5]);
  table('Goals',['Goal','Target date','Target','Saved','Still needed','Status'],r.goals,[3,4,5]);
  var history=table('History',['Period start','End','Income','Expenses','Budget','Budget left'],r.history,[3,4,5,6]);
  var methods=table('Methods',['Method','Spent'],r.methods,[2]);
  if(r.earnings){
    table('Interest',['Account','Balance','Interest this period','Last checked'],r.earnings.bankRows,[2,3]);
    table('Deposits',['Time deposit','Principal','Annual rate (%)','Tax (%)','Start','Maturity','Est. net','Est. value','Auto-renew'],r.earnings.terms,[2,7,8]);
    table('Adjustments',['Date','Description','Type','From','To','Change','Notes'],r.adjustments,[6]);
  }
  var flow=table('Cash flow',['Period','Income','Expenses'],r.flow,[2,3]);
  d.getCharts().forEach(function(c){d.removeChart(c)});
  d.getRange('A1:F100').breakApart();
  d.clear();d.setHiddenGridlines(true);d.setTabColor(orange);d.setColumnWidths(1,6,159);
  d.getRange('A1:F100').setBackground('#f7faf8').setFontColor('#223e39').setVerticalAlignment('middle');
  d.setRowHeights(1,100,24);
  function title(row,label){
    d.getRange(row,1,1,6).merge().setValue(safe(label)).setBackground(green).setFontColor('white').setFontWeight('bold');
    d.setRowHeight(row,34);
  }
  title(1,'JK     /     BALANCE OVERVIEW                                      '+new Date().toISOString().slice(0,16)+' UTC');
  d.setFrozenRows(1);
  function sum(rows){return rows.reduce(function(n,x){return n+Math.round(x[1]*100)},0)/100}
  var sections=[r.bank,r.cash,r.credit],n=Math.max(1,r.bank.length,r.cash.length,r.credit.length);
  var tableRows=[['Banks & e-wallets','','Cash','','Credit owed','']];
  for(var i=0;i<n;i++){
    var row=[];
    sections.forEach(function(rows){row=row.concat(rows[i]||['',''])});
    tableRows.push(row);
  }
  tableRows.push(['Bank total',sum(r.bank),'Cash total',sum(r.cash),'Debt total',sum(r.credit)]);
  grid(d,3,tableRows);
  d.getRange(3,1,1,6).setBackground(mint).setFontWeight('bold');
  d.getRange(4+n,1,1,6).setBackground(mint).setFontWeight('bold');
  [2,4,6].forEach(function(col){d.getRange(4,col,n+1,1).setNumberFormat(fmt)});
  d.getRange(4,6,n+1,1).setFontColor('#ad4229');
  var k=6+n;
  grid(d,k,[['Unassigned',r.unassigned,'Total available',r.totals[0],'Spendable now',r.spendable],
    ['Set aside',r.held,'Income',r.totals[1],'Expenses',r.totals[2]],
    ['Budget left',r.totals[3],'Budget',r.history[0][4],'Net flow',r.totals[1]-r.totals[2]]]);
  [2,4,6].forEach(function(col){d.getRange(k,col,3,1).setNumberFormat(fmt).setFontWeight('bold')});
  d.getRange(k,1,1,6).setBackground(green).setFontColor('white').setFontWeight('bold');
  d.setRowHeight(k,40);
  title(k+4,'PERIOD    /    '+r.period+'      •      Balances above are current. Income, expenses and budget follow this period.');
  function chart(type,tab,count,width,col,offset,label){
    var row=k+5+offset;
    if(!count){d.getRange(row,col).setValue('No data this period');return}
    var chart=d.newChart().setChartType(type).addRange(tab.getRange(1,1,count+1,width)).setNumHeaders(1)
      .setPosition(row,col,0,0).setOption('title',label).setOption('width',466).setOption('height',280)
      .setOption('colors',type===Charts.ChartType.BAR?[orange,green]:[green,orange,'#65a797','#e5bc6a','#6486b2'])
      .setOption('legend',{position:'bottom'});
    if(width===2)chart.setOption('pieHole',0.62);
    d.insertChart(chart.build());
  }
  chart(Charts.ChartType.PIE,methods,r.methods.length,2,1,0,'Payment methods');
  chart(Charts.ChartType.PIE,cats,r.categories.filter(function(x){return x[1]>0}).length,2,4,0,'Spending by category');
  chart(Charts.ChartType.BAR,cats,r.categories.length,3,1,13,'Spent vs. budget');
  chart(Charts.ChartType.COLUMN,flow,r.flow.length,3,4,13,'Income and expenses');
  title(k+31,'SAVINGS GOALS    /    Progress only · balances are unchanged');
  grid(d,k+32,[['Goal','Target date','Target','Saved','Still needed','Status']].concat(r.goals));
  if(r.goals.length)d.getRange(k+33,3,r.goals.length,3).setNumberFormat(fmt);
  SpreadsheetApp.flush();
  return reply({ok:true,url:ss.getUrl().split('#')[0]+'#gid='+d.getSheetId()});
}

function replyLegacy_(){return ContentService.createTextOutput(JSON.stringify({stale:true})).setMimeType(ContentService.MimeType.JSON)}
