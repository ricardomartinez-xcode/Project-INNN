function prepareCellChange(tab, cell, value) {
  const user=requireUser_();
  const range=writeRange_(tab,cell);
  if(typeof value!=='string' || value.length>2000 || /^[\s]*[=+\-@]/.test(value)) throw new Error('Solo texto literal permitido.');
  const old=range.getValue();
  if(range.getFormula() || typeof old!=='string') throw new Error('Solo se permiten celdas de texto sin fórmula.');
  const id=Utilities.getUuid();
  CacheService.getUserCache().put('change:'+id,JSON.stringify({user,tab,cell,value,old}),300);
  return {id,tab,cell,before:old,after:value};
}
function confirmCellChange(id) {
  const user=requireUser_();
  if(typeof id!=='string' || !/^[a-f0-9-]{36}$/i.test(id)) throw new Error('Identificador inválido.');
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const cache=CacheService.getUserCache(), key='change:'+id, raw=cache.get(key);
    if(!raw) throw new Error('Confirmación caducada.');
    const change=JSON.parse(raw);
    if(change.user!==user) throw new Error('Acceso denegado.');
    const range=writeRange_(change.tab,change.cell);
    if(range.getFormula() || range.getValue()!==change.old) throw new Error('La celda cambió; vuelve a preparar la operación.');
    cache.remove(key);
    range.setValue(change.value);
    SpreadsheetApp.flush();
    const ok=range.getValue()===change.value && !range.getFormula();
    auditTool_('write_cell',ok);
    if(!ok) throw new Error('No se pudo verificar la escritura; revisa la celda.');
    return {ok:true,tab:change.tab,cell:change.cell};
  } finally {lock.releaseLock();}
}
function writeRange_(tab,cell) {
  const p=PropertiesService.getScriptProperties();
  const allowed=(p.getProperty('WRITABLE_TABS')||'').split(',').map(s=>s.trim()).filter(Boolean);
  if(typeof tab!=='string'||tab==='Procedures'||!allowed.includes(tab)||typeof cell!=='string'||!/^[A-Z]{1,3}[1-9][0-9]*$/.test(cell)) throw new Error('Destino no autorizado.');
  return SpreadsheetApp.openById(p.getProperty('DATA_SHEET_ID')).getSheetByName(tab).getRange(cell);
}
