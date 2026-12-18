function doGet() {
  requireUser_();
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('Project-INNN');
}
function chat(messages) {
  requireUser_();
  if (!Array.isArray(messages) || messages.length>24 || messages.some(m=>!m || !['user','assistant'].includes(m.role) || typeof m.content!=='string' || m.content.length>8000)) throw new Error('Mensajes inválidos.');
  const p = PropertiesService.getScriptProperties();
  const url = p.getProperty('WORKER_URL');
  const token = p.getProperty('WORKER_API_TOKEN');
  if (!url || !token || !/^https:\/\//.test(url)) throw new Error('Configura la conexión segura al Worker.');
  const procedures = contextFor_(messages);
  return runAgent_(messages, function(messages, trace, finalOnly) {
  const res = UrlFetchApp.fetch(url.replace(/\/$/, '') + '/v1/chat', {
    method: 'post', contentType: 'application/json',
    headers: {Authorization: 'Bearer ' + token},
    payload: JSON.stringify({messages: messages, procedures: procedures, agent: true, trace: trace, finalOnly: finalOnly}), muteHttpExceptions: true
  });
  if (res.getResponseCode() !== 200) throw new Error('Error de inferencia: ' + res.getResponseCode());
  return JSON.parse(res.getContentText()).action;
  });
}
