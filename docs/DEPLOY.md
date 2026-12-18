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

## Configuración de memoria y acceso

Copiar también Memory.gs. Configurar ALLOWED_USERS (correos separados por comas), MEMORY_SHEET_ID (libro privado de memoria), DATA_SHEET_ID (libro de datos), READABLE_TABS (pestañas permitidas separadas por comas) y DATA_FOLDER_ID (carpeta autorizada). Crear Procedures con encabezados id, owner, title, instructions, updated. Desplegar como usuario que accede y verificar que Session.getActiveUser().getEmail() esté disponible; no habilitar acceso anónimo. No compartir el libro de memoria con usuarios que no deban ver todos los registros; para múltiples usuarios, validar el modelo de permisos antes de desplegar. La recuperación es léxica, no entrenamiento del modelo. Las herramientas de lectura todavía no están conectadas a un ciclo de llamadas del modelo. No introducir datos clínicos identificables.

## Agente y escritura controlada
Copiar Agent.gs y Write.gs. Configurar WRITABLE_TABS con pestañas expresamente autorizadas (vacío deshabilita escritura). La interfaz permite previsualizar y confirmar cambios de texto de una sola celda, con caducidad de cinco minutos, comprobación del valor previo y verificación posterior. No admite fórmulas ni escritura autónoma del modelo. El bloqueo de Apps Script coordina ejecuciones del mismo proyecto, no ediciones externas concurrentes. Probar exclusivamente en una hoja de ensayo antes de habilitar datos reales. El agente consulta hasta tres herramientas por solicitud y registra eventos en los logs de Apps Script.
