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
  var main = ss.getSheets().filter(function(sh) { return sh.getName() !== '_sync'; })[0] || ss.insertSheet('Data');
  if (payload.headers && payload.rows) {
    main.clearContents();
    var table = [payload.headers].concat(payload.rows);
    main.getRange(1, 1, table.length, payload.headers.length).setValues(table);
  }

  SpreadsheetApp.flush();
  return ContentService.createTextOutput(JSON.stringify({ ok: true, updatedAt: payload.updatedAt || new Date().toISOString() }))
    .setMimeType(ContentService.MimeType.JSON);
}