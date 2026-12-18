function requireUser_() {
  const email = Session.getActiveUser().getEmail().toLowerCase();
  const allowed = (PropertiesService.getScriptProperties().getProperty('ALLOWED_USERS') || '').toLowerCase().split(',').map(s=>s.trim());
  if (!email || !allowed.includes(email)) throw new Error('Acceso no autorizado.');
  return email;
}
function procedureSheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('MEMORY_SHEET_ID');
  if (!id) throw new Error('Configura MEMORY_SHEET_ID.');
  const book = SpreadsheetApp.openById(id);
  const sheet = book.getSheetByName('Procedures');
  if (!sheet) throw new Error('Crea la pestaña Procedures con encabezados id, owner, title, instructions, updated.');
  return sheet;
}
function saveProcedure(title, instructions) {
  const owner = requireUser_();
  if (typeof title !== 'string' || !title.trim() || title.length > 150 || typeof instructions !== 'string' || !instructions.trim() || instructions.length > 6000) throw new Error('Procedimiento inválido.');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const id = Utilities.getUuid();
    procedureSheet_().appendRow([id,owner,JSON.stringify(title.trim()),JSON.stringify(instructions.trim()),new Date()]);
    return id;
  } finally { lock.releaseLock(); }
}
function listProcedures() {
  const owner = requireUser_();
  return procedureSheet_().getDataRange().getValues().slice(1).filter(r=>r[1]===owner).slice(-30).map(r=>({id:r[0],title:JSON.parse(r[2]),instructions:JSON.parse(r[3])}));
}
function contextFor_(messages) {
  const query = messages.filter(m=>m.role==='user').slice(-2).map(m=>m.content).join(' ').toLowerCase();
  const words = query.match(/[\p{L}\p{N}]{4,}/gu)||[];
  return listProcedures().map(p=>({p,score:words.filter(w=>(p.title+' '+p.instructions).toLowerCase().includes(w)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.p);
}
function readAllowedSheet(tab, range) {
  requireUser_();
  const p = PropertiesService.getScriptProperties();
  const allowed = (p.getProperty('READABLE_TABS')||'').split(',').map(s=>s.trim());
  if (!tab || tab==='Procedures' || !allowed.includes(tab)) throw new Error('Pestaña no autorizada.');
  if (!/^[A-Z]{1,3}[1-9][0-9]*:[A-Z]{1,3}[1-9][0-9]*$/.test(range)) throw new Error('Rango inválido.');
  const r = SpreadsheetApp.openById(p.getProperty('DATA_SHEET_ID')).getSheetByName(tab).getRange(range);
  if (r.getNumRows()*r.getNumColumns()>200) throw new Error('Rango demasiado grande.');
  return r.getDisplayValues();
}
function listAllowedFiles() {
  requireUser_();
  const id = PropertiesService.getScriptProperties().getProperty('DATA_FOLDER_ID');
  if (!id) throw new Error('Configura DATA_FOLDER_ID.');
  const it = DriveApp.getFolderById(id).getFiles(), out=[];
  while(it.hasNext() && out.length<30){const f=it.next();out.push({id:f.getId(),name:f.getName(),mime:f.getMimeType()});}
  return out;
}
