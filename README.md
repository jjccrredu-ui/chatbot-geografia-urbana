# GeoUrbana — Chatbot Universitario de Geografía Urbana

Asistente académico estructurado según el programa de **8 Temas de Geografía Urbana** (incluyendo planificación urbana y ordenación territorial en Venezuela), con mini-tests interactivos y glosario crítico.

## Versión Portable (Android y Windows, sin instalar nada)

Tienes **dos formas portables** listas para entregar a tus alumnos:

1. **Archivo único autocontenido ([GeoUrbana-Portable.html](GeoUrbana-Portable.html)):**
   - Ideal para enviar por **WhatsApp, Telegram, Google Classroom, correo o pendrive**.
   - **En Windows:** haz doble clic y se abre en Chrome, Edge, Firefox o Brave.
   - **En Android:** descarga el archivo y ábrelo en Chrome, Firefox, Samsung Internet o Edge.
   - Funciona **100% offline** sin servidor ni internet (y si el estudiante tiene conexión y clave API de Gemini, puede activarla desde *Configurar Gemini / Modo*).

2. **Carpeta Web / PWA (`geourbana-portable/`):**
   - Contiene `index.html`, `styles.css`, `knowledge-base.js`, `gemini-client.js`, `app.js`, `manifest.webmanifest`, `sw.js` e `icon.svg`.
   - Si subes esta carpeta a **GitHub Pages, Netlify o cualquier servidor web**, tus alumnos podrán instalarla como **App (PWA)** en la pantalla de inicio de **Android** y como aplicación de escritorio en **Windows**.

### Regenerar el paquete portable si editas `knowledge_base.py`
```powershell
cd "c:\Users\jjccr\Downloads\Nueva carpeta\chatbot-geografia-urbana"
python build_portable.py
```

## Versión con servidor Python local (opcional)
```powershell
cd "c:\Users\jjccr\Downloads\Nueva carpeta\chatbot-geografia-urbana"
python server.py
```
Abre **http://127.0.0.1:8000** en el navegador.
