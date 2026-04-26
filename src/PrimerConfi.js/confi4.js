// ==========================================
// BACKUP.JS - Control de backup y sincronización
// ==========================================

let backupInterval = null;
let ultimoBackup   = null;

// ==========================================
// DATOS A GUARDAR EN BACKUP
// ==========================================
function obtenerDatosBackup() {
  return {
    fecha        : new Date().toISOString(),
    config       : config || {},
    estadisticas : {
      aciertos : document.getElementById('aciertos')?.textContent || '0',
      intentos : document.getElementById('intentos')?.textContent || '0',
      tiempo   : document.getElementById('tiempo')?.textContent   || '00:00'
    },
    registroActividades : window.registroActividades || [],
    version             : '1.0.0'
  };
}

// ==========================================
// HACER BACKUP
// ==========================================
function hacerBackup() {
  try {
    const datos     = obtenerDatosBackup();
    const datosJSON = JSON.stringify(datos);

    // Guardar en localStorage
    localStorage.setItem('appBackup',          datosJSON);
    localStorage.setItem('appBackupFecha',     datos.fecha);
    localStorage.setItem('appBackupSize',      datosJSON.length + ' bytes');

    ultimoBackup = new Date();
    actualizarUIBackup();

    console.log('💾 Backup realizado:', datos.fecha);
    mostrarNotificacionBackup('💾 Backup guardado correctamente');

    return datos;
  } catch(e) {
    console.error('❌ Error en backup:', e);
    mostrarNotificacionBackup('❌ Error al guardar backup');
    return null;
  }
}

// ==========================================
// RESTAURAR BACKUP
// ==========================================
function restaurarBackup() {
  try {
    const guardado = localStorage.getItem('appBackup');
    if (!guardado) {
      mostrarNotificacionBackup('⚠️ No hay backup disponible');
      return null;
    }

    const datos = JSON.parse(guardado);
    console.log('📂 Backup restaurado desde:', datos.fecha);
    mostrarNotificacionBackup('✅ Backup restaurado correctamente');
    return datos;
  } catch(e) {
    console.error('❌ Error al restaurar:', e);
    mostrarNotificacionBackup('❌ Error al restaurar backup');
    return null;
  }
}

// ==========================================
// EXPORTAR BACKUP COMO ARCHIVO JSON
// ==========================================
function exportarBackup() {
  try {
    const datos     = hacerBackup();
    if (!datos) return;

    const json      = JSON.stringify(datos, null, 2);
    const blob      = new Blob([json], { type: 'application/json' });
    const url       = URL.createObjectURL(blob);
    const fecha     = new Date().toISOString().slice(0, 10);

    const link      = document.createElement('a');
    link.href       = url;
    link.download   = `backup_ceartee_${fecha}.json`;
    link.click();

    URL.revokeObjectURL(url);
    mostrarNotificacionBackup('📥 Backup exportado como archivo JSON');
    console.log('📥 Backup exportado');
  } catch(e) {
    console.error('❌ Error exportando:', e);
  }
}

// ==========================================
// APLICAR INTERVALO DE AUTO-BACKUP
// ==========================================
function aplicarIntervaloBackup(minutos) {
  config.backupInterval = minutos;
  localStorage.setItem('appBackupInterval', minutos);

  // Limpiar intervalo anterior
  if (backupInterval) {
    clearInterval(backupInterval);
    backupInterval = null;
  }

  const ms = parseInt(minutos) * 60 * 1000;

  // Iniciar nuevo intervalo
  backupInterval = setInterval(() => {
    hacerBackup();
    console.log(`⏰ Auto-backup ejecutado cada ${minutos} minutos`);
  }, ms);

  console.log(`⏰ Auto-backup configurado cada ${minutos} minutos`);
  mostrarNotificacionBackup(`⏰ Auto-backup cada ${minutos} minutos`);
}

// ==========================================
// SINCRONIZACIÓN EN LA NUBE (simulada)
// ==========================================
function aplicarSincronizacionNube(activo) {
  config.cloudSync = activo;
  localStorage.setItem('appCloudSync', activo);

  const toggleNube = document.getElementById('cloud-sync');

  if (activo) {
    // Simular proceso de conexión
    if (toggleNube) {
      toggleNube.disabled = true;
    }

    mostrarNotificacionBackup('☁️ Conectando con la nube...');

    setTimeout(() => {
      if (toggleNube) {
        toggleNube.disabled = false;
      }

      // Simular éxito de conexión
      mostrarNotificacionBackup('☁️ Sincronización en la nube activada');
      console.log('☁️ Sincronización nube: ACTIVADA');

      // Hacer backup inmediato al activar
      hacerBackup();
    }, 1500);

  } else {
    mostrarNotificacionBackup('☁️ Sincronización en la nube desactivada');
    console.log('☁️ Sincronización nube: DESACTIVADA');
  }
}

// ==========================================
// ACTUALIZAR UI DE BACKUP
// ==========================================
function actualizarUIBackup() {
  const fechaGuardada = localStorage.getItem('appBackupFecha');
  const sizeGuardado  = localStorage.getItem('appBackupSize');

  if (!fechaGuardada) return;

  const fecha     = new Date(fechaGuardada);
  const ahora     = new Date();
  const diffMin   = Math.floor((ahora - fecha) / 60000);

  let textoTiempo = '';
  if (diffMin < 1)   textoTiempo = 'hace un momento';
  else if (diffMin < 60) textoTiempo = `hace ${diffMin} min`;
  else               textoTiempo = fecha.toLocaleTimeString();

  // Mostrar info del último backup si existe el elemento
  const elUltimo = document.getElementById('ultimo-backup');
  if (elUltimo) {
    elUltimo.textContent = `Último backup: ${textoTiempo} (${sizeGuardado})`;
  }
}

// ==========================================
// NOTIFICACIÓN VISUAL
// ==========================================
function mostrarNotificacionBackup(mensaje) {
  const anterior = document.getElementById('notif-backup');
  if (anterior) anterior.remove();

  const notif = document.createElement('div');
  notif.id    = 'notif-backup';
  notif.textContent = mensaje;
  notif.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 12px 24px;
    border-radius: 25px;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 4px 20px rgba(102,126,234,0.5);
    z-index: 99999;
    opacity: 0;
    transition: all 0.3s ease;
    white-space: nowrap;
    font-family: 'Poppins', sans-serif;
  `;

  document.body.appendChild(notif);

  setTimeout(() => {
    notif.style.opacity   = '1';
    notif.style.transform = 'translateX(-50%) translateY(0)';
  }, 10);

  setTimeout(() => {
    notif.style.opacity   = '0';
    notif.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => notif.remove(), 300);
  }, 2500);
}

// ==========================================
// CARGAR CONFIGURACIÓN DE BACKUP
// ==========================================
function cargarConfigBackup() {
  const intervalo  = localStorage.getItem('appBackupInterval') || '15';
  const cloudSync  = localStorage.getItem('appCloudSync');

  config.backupInterval = intervalo;
  config.cloudSync      = cloudSync === 'true';

  // Aplicar a la UI
  const elBackup = document.getElementById('backup-interval');
  const elCloud  = document.getElementById('cloud-sync');

  if (elBackup) elBackup.value   = intervalo;
  if (elCloud)  elCloud.checked  = config.cloudSync;

  // Iniciar auto-backup con el intervalo guardado
  aplicarIntervaloBackup(intervalo);

  // Actualizar info de último backup
  actualizarUIBackup();
}

// ==========================================
// INICIAR EVENTOS DE BACKUP
// ==========================================
function iniciarEventosBackup() {

  // Select intervalo de backup
  const selectBackup = document.getElementById('backup-interval');
  if (selectBackup) {
    selectBackup.addEventListener('change', e => {
      aplicarIntervaloBackup(e.target.value);
    });
  }

  // Toggle sincronización nube
  const toggleNube = document.getElementById('cloud-sync');
  if (toggleNube) {
    toggleNube.addEventListener('change', e => {
      aplicarSincronizacionNube(e.target.checked);
    });
  }

  // Actualizar info de backup cada minuto
  setInterval(actualizarUIBackup, 60000);
}

// ==========================================
// INICIAR MÓDULO DE BACKUP
// ==========================================
function iniciarBackup() {
  cargarConfigBackup();
  iniciarEventosBackup();

  // Hacer backup inicial al cargar
  setTimeout(hacerBackup, 3000);

  console.log('💾 Módulo de backup listo');
}

// Iniciar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  iniciarBackup();
});