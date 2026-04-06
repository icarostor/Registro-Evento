const SPREADSHEET_ID = 'PEGA_AQUI_EL_ID_DE_TU_SHEET';
const SHEET_NAME = 'Registros';
const EVITAR_DUPLICADOS_POR_TELEFONO = false;

function doPost(e) {
  try {
    const sheet = getOrCreateSheet_();

    const nombre = limpiarTexto_(e.parameter.nombre);
    const telefono = limpiarTelefono_(e.parameter.telefono);
    const procedencia = limpiarTexto_(e.parameter.procedencia);
    const timezone = limpiarTexto_(e.parameter.timezone || 'America/Mexico_City');
    const source = limpiarTexto_(e.parameter.source || 'github-pages-form');

    if (!nombre || nombre.length < 3) {
      return salidaHtml_('Nombre inválido', 400);
    }

    if (!telefono || telefono.length !== 10) {
      return salidaHtml_('Teléfono inválido. Debe contener 10 dígitos.', 400);
    }

    if (!procedencia || procedencia.length < 2) {
      return salidaHtml_('Lugar de procedencia inválido', 400);
    }

    if (EVITAR_DUPLICADOS_POR_TELEFONO && telefonoExiste_(sheet, telefono)) {
      return salidaHtml_('Ese teléfono ya fue registrado.', 409);
    }

    sheet.appendRow([
      new Date(),
      nombre,
      telefono,
      procedencia,
      timezone,
      source
    ]);

    return salidaHtml_('OK', 200);
  } catch (error) {
    return salidaHtml_('Error al guardar: ' + error.message, 500);
  }
}

function doGet() {
  return salidaHtml_('Servicio de registro activo', 200);
}

function getOrCreateSheet_() {
  if (SPREADSHEET_ID === 'PEGA_AQUI_EL_ID_DE_TU_SHEET') {
    throw new Error('Debes colocar el ID real de tu Google Sheet.');
  }

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp',
      'Nombre',
      'Telefono',
      'LugarProcedencia',
      'TimeZone',
      'Origen'
    ]);
  }

  return sheet;
}

function telefonoExiste_(sheet, telefono) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;

  const telefonos = sheet.getRange(2, 3, lastRow - 1, 1).getValues().flat();
  return telefonos.some(function(item) {
    return limpiarTelefono_(item) === telefono;
  });
}

function limpiarTexto_(valor) {
  return String(valor || '').trim().replace(/\s+/g, ' ');
}

function limpiarTelefono_(valor) {
  return String(valor || '').replace(/\D/g, '').slice(0, 10);
}

function salidaHtml_(mensaje, statusCode) {
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><head><meta charset="utf-8"></head><body>' +
    '<p>' + sanitizarHtml_(mensaje) + '</p>' +
    '<p data-status="' + Number(statusCode || 200) + '"></p>' +
    '</body></html>'
  );
}

function sanitizarHtml_(texto) {
  return String(texto || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
