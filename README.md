# Project-INNN

Asistente de procedimientos con Google Apps Script, Google Sheets, Google Drive y Cloudflare Workers AI (GPT-OSS-20B).

## Estructura
- src/: API de inferencia.
- apps-script/: interfaz, memoria, agente y escritura controlada.
- wrangler.toml: configuración portable del Worker.
- docs/: instalación y transferencia.

## Instalación
Consultar [despliegue](docs/DEPLOY.md) y [traspaso de cuenta](docs/TRANSFER.md). Configurar secretos propios; no incorporarlos al repositorio.

## Estado
Base en desarrollo. El agente dispone de herramientas de lectura y la interfaz permite escrituras individuales confirmadas. No se ha validado la integración real con Cloudflare ni Google. No usar datos clínicos identificables hasta completar la evaluación de seguridad y privacidad.
