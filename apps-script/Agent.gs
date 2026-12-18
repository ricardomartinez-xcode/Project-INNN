function runAgent_(messages, infer) {
  const trace = [];
  for (let step=0; step<4; step++) {
    const result = infer(messages, trace, step===3);
    if (result.type==='answer' && typeof result.text==='string' && result.text.trim()) return result.text;
    if (step===3) break;
    if (result.type!=='tool' || !result.args || typeof result.args!=='object') throw new Error('Respuesta del agente inválida.');
    let data;
    try {
      if (result.name==='read_sheet') data=readAllowedSheet(result.args.tab,result.args.range);
      else if (result.name==='list_files') data=listAllowedFiles();
      else if (result.name==='list_tabs') data=(PropertiesService.getScriptProperties().getProperty('READABLE_TABS')||'').split(',').map(s=>s.trim()).filter(Boolean);
      else throw new Error('Herramienta no autorizada.');
      const serialized=JSON.stringify(data);
      if(serialized.length>10000) data={error:'Resultado demasiado grande; solicita un rango menor.'};
    } catch(e) { data={error:'No se pudo completar la consulta autorizada.'}; }
    trace.push({name:result.name,args:result.args,result:data});
    auditTool_(result.name, !(data && data.error));
  }
  throw new Error('Se alcanzó el límite de pasos del agente.');
}
function auditTool_(name, ok) {
  console.log(JSON.stringify({event:'agent_tool',user:Session.getTemporaryActiveUserKey(),name:name,ok:ok,at:new Date().toISOString()}));
}
