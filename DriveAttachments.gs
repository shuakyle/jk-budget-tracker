// Use in a NEW standalone Apps Script project. Run setupDrive once as the owner.
function setupDrive() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('folder')) {
    const folder = DriveApp.createFolder('jk Budget Attachments');
    props.setProperty('folder', folder.getId());
  }
  if (!props.getProperty('uploadKey')) props.setProperty('uploadKey', Utilities.getUuid() + Utilities.getUuid());
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function storage_(folder) {
  return {ok:true,version:2,folder:folder.getId(),used:DriveApp.getStorageUsed(),limit:DriveApp.getStorageLimit()};
}

function doPost(e) {
  try {
    const p = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    const key = props.getProperty('uploadKey');
    if (!key || p.key !== key) return reply_({ok:false});
    const folder = DriveApp.getFolderById(props.getProperty('folder'));
    if (folder.isTrashed() || folder.getSharingAccess() !== DriveApp.Access.PRIVATE) return reply_({ok:false});
    if (p.action === 'check') return reply_(storage_(folder));
    if (p.action === 'read' || p.action === 'trash') {
      if (!/^[a-zA-Z0-9_-]{8,100}$/.test(p.id) || !/^[a-zA-Z0-9_-]{8,200}$/.test(p.file)) return reply_({ok:false});
      const file = DriveApp.getFileById(p.file);
      const parents = file.getParents();
      if (!parents.hasNext() || parents.next().getId() !== folder.getId() || (p.action === 'read' && file.isTrashed()) ||
          !file.getName().startsWith(p.id + ' - ') || file.getSize()>20971520 ||
          !/^(image\/(png|jpeg|webp|gif|heic|heif|bmp|avif)|application\/pdf)$/.test(file.getMimeType())) return reply_({ok:false});
      if (p.action === 'trash') {
        if (!file.isTrashed()) file.setTrashed(true);
        return reply_(Object.assign(storage_(folder), {trashed:file.getId()}));
      }
      return reply_({ok:true,folder:folder.getId(),file:file.getId(),mime:file.getMimeType(),bytes:Utilities.base64Encode(file.getBlob().getBytes())});
    }
    if (p.action !== 'attach' || typeof p.id !== 'string' || !/^[A-Za-z0-9_-]{8,100}$/.test(p.id) ||
        typeof p.data !== 'string' || p.data.length > 27962200) return reply_({ok:false});
    const header = p.data.slice(0, p.data.indexOf(','));
    if (!/^data:(image\/(png|jpeg|webp|gif|heic|heif|bmp|avif)|application\/pdf);base64$/.test(header)) return reply_({ok:false});
    const bytes = Utilities.base64Decode(p.data.slice(header.length + 1));
    if (!bytes.length || bytes.length > 20971520) return reply_({ok:false});
    const mime = header.split(';')[0].slice(5);
    const label = String(p.name || 'file').replace(/[^a-zA-Z0-9 _.-]/g,'_').slice(0,100);
    const name = p.id + ' - ' + label;
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const existing = folder.getFilesByName(name);
      const quota = storage_(folder);
      if (!existing.hasNext() && quota.limit > 0 && quota.used + bytes.length > quota.limit)
        return reply_({ok:false,reason:'full'});
      const file = existing.hasNext() ? existing.next() : folder.createFile(Utilities.newBlob(bytes,mime,name));
      if (file.getSize() !== bytes.length) return reply_({ok:false});
      const response=storage_(folder);
      response.id=p.id;
      response.file=file.getId();
      response.size=file.getSize();
      return reply_(response);
    } finally { lock.releaseLock(); }
  } catch(err) { return reply_({ok:false}); }
}
