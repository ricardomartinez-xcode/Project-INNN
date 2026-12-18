# Despliegue y migración

1. Instalar Node.js y ejecutar npm install.
2. Autenticar Wrangler en la cuenta de Cloudflare de destino.
3. Ejecutar npx wrangler secret put API_TOKEN con un secreto aleatorio de alta entropía.
4. Ejecutar npm run deploy y registrar la URL HTTPS.
5. Copiar Code.gs e Index.html en un proyecto Apps Script. Configurar WORKER_URL y WORKER_API_TOKEN en las propiedades del script.
6. Desplegar la aplicación web únicamente para usuarios autorizados; no permitir acceso anónimo. Revisar identidad de ejecución y permisos antes de conectar datos.
7. Probar /health y /v1/chat. No enviar datos clínicos identificables hasta validar requisitos de privacidad y tratamiento de datos.

Para migrar, transferir o clonar el repositorio, autenticar la cuenta Cloudflare nueva y repetir el despliegue con un secreto nuevo. No versionar secretos ni identificadores privados. El modelo AI_MODEL es configurable y debe verificarse en la cuenta de destino.

Pendiente: memoria persistente, herramientas autorizadas de Sheets y Drive, auditoría, límites de consumo y pruebas de integración.
