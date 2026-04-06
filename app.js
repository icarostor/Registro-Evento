const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzqxWBAs7dAzVhhDRwsvztmRoCl77E0ANL4X1CpUsIUEqr_--cOWZtaKTtEH0YpgAq6/exec';

const form = document.getElementById('registroForm');
const hiddenIframe = document.getElementById('hidden_iframe');
const statusBox = document.getElementById('status');
const submitBtn = document.getElementById('submitBtn');

const nombre = document.getElementById('nombre');
const telefono = document.getElementById('telefono');
const procedencia = document.getElementById('procedencia');
const timezone = document.getElementById('timezone');

const errorNombre = document.getElementById('error-nombre');
const errorTelefono = document.getElementById('error-telefono');
const errorProcedencia = document.getElementById('error-procedencia');

let envioEnProceso = false;
let iframeRespondio = false;

timezone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Mexico_City';
form.action = APPS_SCRIPT_URL;

function limpiarTelefono(valor) {
  return String(valor || '').replace(/\D/g, '').slice(0, 10);
}

function mostrarEstado(tipo, mensaje) {
  statusBox.className = `status show ${tipo}`;
  statusBox.textContent = mensaje;
}

function limpiarErrores() {
  errorNombre.textContent = '';
  errorTelefono.textContent = '';
  errorProcedencia.textContent = '';
}

function validar() {
  limpiarErrores();

  const nombreVal = nombre.value.trim();
  const telefonoVal = limpiarTelefono(telefono.value);
  const procedenciaVal = procedencia.value.trim();

  let esValido = true;

  if (!nombreVal || nombreVal.length < 3) {
    errorNombre.textContent = 'Captura un nombre válido.';
    esValido = false;
  }

  if (!telefonoVal || telefonoVal.length !== 10) {
    errorTelefono.textContent = 'El teléfono debe tener 10 dígitos.';
    esValido = false;
  }

  if (!procedenciaVal || procedenciaVal.length < 2) {
    errorProcedencia.textContent = 'Captura un lugar de procedencia válido.';
    esValido = false;
  }

  telefono.value = telefonoVal;
  nombre.value = nombreVal;
  procedencia.value = procedenciaVal;

  return esValido;
}

telefono.addEventListener('input', () => {
  telefono.value = limpiarTelefono(telefono.value);
});

form.addEventListener('submit', (e) => {
  if (APPS_SCRIPT_URL === 'PEGA_AQUI_TU_URL_DE_APPS_SCRIPT') {
    e.preventDefault();
    mostrarEstado('error', 'Primero debes pegar la URL de tu Apps Script en app.js.');
    return;
  }

  if (envioEnProceso) {
    e.preventDefault();
    return;
  }

  if (!validar()) {
    e.preventDefault();
    mostrarEstado('error', 'Revisa los campos marcados.');
    return;
  }

  envioEnProceso = true;
  iframeRespondio = false;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';
  mostrarEstado('success', 'Enviando registro...');

  window.setTimeout(() => {
    if (envioEnProceso && !iframeRespondio) {
      iframeRespondio = true;
      envioEnProceso = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Registrar';
      form.reset();
      timezone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Mexico_City';
      mostrarEstado('success', 'Registro enviado. Verifica en tu Google Sheet.');
    }
  }, 1200);
});

hiddenIframe.addEventListener('load', () => {
  if (!envioEnProceso) return;

  iframeRespondio = true;
  envioEnProceso = false;
  submitBtn.disabled = false;
  submitBtn.textContent = 'Registrar';
  form.reset();
  timezone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Mexico_City';
  mostrarEstado('success', 'Registro guardado correctamente.');
});
