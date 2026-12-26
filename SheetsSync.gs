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
  if(payload.action==="report")return trackerReport_(ss,payload,current);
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
  var props=PropertiesService.getScriptProperties(), key='jk.report.'+name;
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
  table('Transactions',['Date','Description','Category','Type','Account','Amount'],r.transactions,[6]);
  table('Money',['Type','Account','Current balance'],r.money,[3]);
  table('Tasks',['Due','Task or bill','Status','Amount'],r.tasks,[4]);
  var flow=table('Cash flow',['Period','Income','Expenses'],r.flow,[2,3]);
  d.getCharts().forEach(function(c){d.removeChart(c)});
  d.clear();d.setHiddenGridlines(true);d.setTabColor(orange);d.setColumnWidths(1,4,215);
  d.getRange('A1:D32').setBackground('#f5f8f7');
  d.getRange('A1:D1').merge().setValue('JK    /    Budget report').setFontSize(18);
  d.getRange('A2:D2').merge().setValue(safe(r.period+'    •    Snapshot '+new Date().toISOString().slice(0,16)+' UTC'));
  d.getRange('A1:D2').setFontColor('white').setBackground(green).setVerticalAlignment('middle');
  d.setRowHeights(1,2,36);
  grid(d,4,[['Available · all dates','Income','Expenses','Budget left'],r.totals]);
  d.getRange('A4:D5').setBackground(mint).setFontColor(green).setFontWeight('bold').setHorizontalAlignment('center');
  d.getRange('A5:D5').setNumberFormat(fmt).setFontSize(15);d.setRowHeights(4,2,34);
  function chart(type,tab,n,width,col,title,colors){
    if(!n){d.getRange(8,col).setValue('No data this period');return}
    var c=d.newChart().setChartType(type).addRange(tab.getRange(1,1,n+1,width)).setNumHeaders(1)
      .setPosition(7,col,0,0).setOption('title',title).setOption('width',425).setOption('height',310)
      .setOption('colors',colors).setOption('legend',{position:'bottom'});
    if(width===2)c.setOption('pieHole',0.62);
    d.insertChart(c.build());
  }
  chart(Charts.ChartType.PIE,cats,r.categories.filter(function(x){return x[1]>0}).length,2,1,'Spending by category',[green,orange,'#65a797','#e5bc6a','#6486b2']);
  chart(Charts.ChartType.COLUMN,flow,r.flow.length,3,3,'Income and expenses',[green,orange]);
  grid(d,24,[['Category','Spent','Budget','Remaining']].concat(r.categories));
  d.getRange('A24:D24').setBackground(green).setFontColor('white').setFontWeight('bold');
  if(r.categories.length)d.getRange(25,2,r.categories.length,3).setNumberFormat(fmt);
  SpreadsheetApp.flush();
  return reply({ok:true,url:ss.getUrl().split('#')[0]+'#gid='+d.getSheetId()});
}
