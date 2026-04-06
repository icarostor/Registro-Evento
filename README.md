# Registro de Evento - GitHub Pages + Google Sheets

Proyecto mínimo para registrar asistentes desde celular usando:

- **Frontend estático** en GitHub Pages
- **Google Apps Script** como endpoint
- **Google Sheets** como almacenamiento

## Estructura

```text
.
├── index.html
├── styles.css
├── app.js
└── apps-script
    └── Code.gs
```

## Flujo

1. El usuario abre el sitio desde su celular.
2. Captura:
   - Nombre
   - Teléfono
   - Lugar de procedencia
3. El formulario envía por `POST` a un **Google Apps Script**.
4. El Apps Script agrega una fila al Google Sheet.

## 1) Crear el Google Sheet

Crea una hoja nueva en Google Sheets.

El ID del Sheet es la parte entre `/d/` y `/edit`.

Ejemplo:

```text
https://docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit#gid=0
```

## 2) Crear el Apps Script

En el Google Sheet entra a:

**Extensiones > Apps Script**

Pega el contenido de `apps-script/Code.gs`.

Luego cambia esta línea:

```javascript
const SPREADSHEET_ID = 'PEGA_AQUI_EL_ID_DE_TU_SHEET';
```

Si quieres bloquear teléfonos repetidos:

```javascript
const EVITAR_DUPLICADOS_POR_TELEFONO = true;
```

## 3) Publicar el Apps Script

Ve a:

**Implementar > Nueva implementación > Aplicación web**

Configuración recomendada:

- **Ejecutar como:** Tú
- **Quién tiene acceso:** Cualquiera

Copia la URL final del despliegue que termina en `/exec`.

## 4) Configurar el frontend

Abre `app.js` y reemplaza:

```javascript
const APPS_SCRIPT_URL = 'PEGA_AQUI_TU_URL_DE_APPS_SCRIPT';
```

por la URL real del Apps Script.

## 5) Subir a GitHub

Desde la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Primer version registro evento"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

Si ya existe `origin`:

```bash
git remote set-url origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

## 6) Activar GitHub Pages

En GitHub:

**Settings > Pages**

Configura:

- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/root`

Guarda y espera la URL pública.

## 7) Columnas que se guardan en Sheets

- Timestamp
- Nombre
- Telefono
- LugarProcedencia
- TimeZone
- Origen

## Observaciones de operación

- Esta solución funciona bien para eventos pequeños o medianos.
- No requiere backend propio.
- Evita CORS usando envío por formulario tradicional a un iframe oculto.
- Para una versión más robusta después puedes agregar:
  - folio automático
  - pantalla de consulta
  - validación de duplicados más avanzada
  - dashboard de registros
  - QR para abrir el formulario
