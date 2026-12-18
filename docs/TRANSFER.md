# Traspaso de Project-INNN

## GitHub
El propietario actual debe abrir Settings > General > Danger Zone > Transfer ownership y seleccionar la cuenta receptora. Confirmar la aceptación y revisar colaboradores, aplicaciones instaladas, Actions, secretos y reglas de ramas. El repositorio es público: no añadir datos personales ni secretos. Si se requiere confidencialidad, cambiar visibilidad antes de incorporar datos.

## Cloudflare
En la cuenta receptora, instalar Node.js, clonar el repositorio transferido, ejecutar npm install, npx wrangler login, npx wrangler secret put API_TOKEN y npm run deploy. Usar un secreto nuevo y comprobar que Workers AI esté habilitado y que @cf/openai/gpt-oss-20b esté disponible. No reutilizar credenciales del propietario anterior. Registrar la URL del nuevo Worker. Verificar /health y una solicitud autenticada a /v1/chat con datos ficticios. Revisar cuotas y facturación.

## Google
Crear un proyecto Apps Script en la cuenta receptora, copiar los archivos .gs, Index.html y el manifiesto appsscript.json. Crear o transferir por separado los libros y carpetas autorizados, conforme a las restricciones de Google Workspace. Crear la pestaña Procedures con encabezados id, owner, title, instructions, updated. Si se migran procedimientos, revisar explícitamente la asignación de owner; no cambiar identidades sin autorización.

Configurar propiedades de script: WORKER_URL, WORKER_API_TOKEN, ALLOWED_USERS, MEMORY_SHEET_ID, DATA_SHEET_ID, DATA_FOLDER_ID, READABLE_TABS y WRITABLE_TABS. Mantener WRITABLE_TABS vacío hasta verificar el acceso. Desplegar como usuario que accede, sin acceso anónimo. Cada usuario necesita permisos sobre los recursos; la memoria en un libro compartido no garantiza aislamiento frente al acceso directo al libro. Validar el modelo de permisos antes de uso multiusuario.

## Aceptación
- [ ] El receptor controla GitHub y Cloudflare.
- [ ] El Worker responde y GPT-OSS-20B genera respuestas reales.
- [ ] Apps Script autentica usuarios autorizados y rechaza los demás.
- [ ] La memoria persiste y recupera procedimientos ficticios.
- [ ] Las herramientas leen únicamente recursos autorizados.
- [ ] La escritura de prueba requiere confirmación y verifica el resultado.
- [ ] Se revisan secretos, permisos, privacidad y cuotas.
- [ ] Se revocan credenciales antiguas solo después de validar la migración.

El código es una base en desarrollo; no está certificado para producción ni para datos clínicos identificables. La transferencia de GitHub no transfiere despliegues de Cloudflare ni recursos Google.
