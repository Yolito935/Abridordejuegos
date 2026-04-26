// ==========================================
// GUARDAR Y CANCELAR - Botones del footer
// ==========================================

// Snapshot de la config antes de hacer cambios
// Para poder cancelar y restaurar
let configSnapshot = null;

// ==========================================
// TOMAR SNAPSHOT AL CARGAR
// (Para poder cancelar cambios)
// ==========================================
function tomarSnapshot() {
  configSnapshot = {
    idioma        : document.getElementById('language')?.value             || 'es',
    tema          : document.getElementById('theme')?.value                || 'dark',
    animaciones   : document.getElementById('animations')?.checked         ?? true,
    volumen       : document.getElementById('volume')?.value               || '70',
    sonidoNoti    : document.getElementById('notification-sound')?.checked ?? true,
    sonidoJuego   : document.getElementById('completion-sound')?.checked   ?? true,
    autoTimer     : document.getElementById('auto-timer')?.checked         ?? true,
    realtimeStats : document.getElementById('realtime-stats')?.checked     ?? true,
    dificultad    : document.getElementById('default-difficulty')?.value   || 'medium',
    backupInterval: document.getElementById('backup-interval')?.value      || '15',
    cloudSync     : document.getElementById('cloud-sync')?.checked         ?? false,
    developerMode : document.getElementById('developer-mode')?.checked     ?? false
  };

  console.log('📸 Snapshot guardado:', configSnapshot);
}

// ==========================================
// GUARDAR CAMBIOS
// ==========================================
function saveSettings() {
  try {
    // Leer valores
    const idioma         = document.getElementById('language')?.value             || 'es';
    const tema           = document.getElementById('theme')?.value                || 'dark';
    const animaciones    = document.getElementById('animations')?.checked         ?? true;
    const volumen        = parseInt(document.getElementById('volume')?.value)     || 70;
    const sonidoNoti     = document.getElementById('notification-sound')?.checked ?? true;
    const sonidoJuego    = document.getElementById('completion-sound')?.checked   ?? true;
    const autoTimer      = document.getElementById('auto-timer')?.checked         ?? true;
    const realtimeStats  = document.getElementById('realtime-stats')?.checked     ?? true;
    const dificultad     = document.getElementById('default-difficulty')?.value   || 'medium';
    const backupInterval = document.getElementById('backup-interval')?.value      || '15';
    const cloudSync      = document.getElementById('cloud-sync')?.checked         ?? false;
    const developerMode  = document.getElementById('developer-mode')?.checked     ?? false;

    // Guardar TODO en localStorage
    const configGuardar = {
      idioma, tema, animaciones, volumen,
      sonidoNoti, sonidoJuego, autoTimer,
      realtimeStats, dificultad, backupInterval,
      cloudSync, developerMode
    };

    localStorage.setItem('appConfig', JSON.stringify(configGuardar));

    // Aplicar tema
    document.body.classList.remove('tema-dark', 'tema-light', 'tema-auto');
    if (tema === 'auto') {
      const esClaro = window.matchMedia('(prefers-color-scheme: light)').matches;
      document.body.classList.add(esClaro ? 'tema-light' : 'tema-dark');
    } else {
      document.body.classList.add(`tema-${tema}`);
    }

    // Aplicar animaciones
    if (animaciones) {
      document.body.classList.remove('sin-animaciones');
    } else {
      document.body.classList.add('sin-animaciones');
    }

    // Aplicar idioma si la función existe
    if (typeof aplicarIdioma === 'function') {
      aplicarIdioma(idioma);
    }

    // Aplicar volumen si la función existe
    if (typeof aplicarVolumen === 'function') {
      aplicarVolumen(volumen);
    }

    console.log('💾 Configuración guardada:', configGuardar);

    // Animación del botón
    const btn = document.querySelector('.btn-save');
    if (btn) {
      const textoOriginal = btn.innerHTML;
      btn.innerHTML = '✅ ¡Guardado!';
      btn.style.background = 'linear-gradient(135deg, #6bcb77, #4d9e5a)';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = textoOriginal;
        btn.style.background = '';
        btn.disabled = false;
      }, 1500);
    }

    // Notificación verde
    const notif = document.createElement('div');
    notif.textContent = '✅ Configuración guardada correctamente';
    notif.style.cssText = `
      position: fixed;
      bottom: 100px;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #6bcb77, #4d9e5a);
      color: white;
      padding: 14px 28px;
      border-radius: 25px;
      font-size: 15px;
      font-weight: 700;
      box-shadow: 0 4px 20px rgba(107,203,119,0.5);
      z-index: 99999;
      font-family: 'Poppins', sans-serif;
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(notif);
    setTimeout(() => {
      notif.style.opacity = '0';
      setTimeout(() => notif.remove(), 300);
    }, 2200);

  } catch(e) {
    console.error('❌ Error guardando:', e.message);
  }
}

function goBack() {
  window.history.back();
}
// ==========================================
// CANCELAR CAMBIOS
// ==========================================
function goBack() {
  window.history.back();
}
// ==========================================
// DETECTAR CAMBIOS SIN GUARDAR
// ==========================================
function detectarCambiosSinGuardar() {
  if (!configSnapshot) return false;

  const actual = {
    idioma        : document.getElementById('language')?.value             || 'es',
    tema          : document.getElementById('theme')?.value                || 'dark',
    animaciones   : document.getElementById('animations')?.checked         ?? true,
    volumen       : document.getElementById('volume')?.value               || '70',
    sonidoNoti    : document.getElementById('notification-sound')?.checked ?? true,
    sonidoJuego   : document.getElementById('completion-sound')?.checked   ?? true,
    autoTimer     : document.getElementById('auto-timer')?.checked         ?? true,
    realtimeStats : document.getElementById('realtime-stats')?.checked     ?? true,
    dificultad    : document.getElementById('default-difficulty')?.value   || 'medium',
    backupInterval: document.getElementById('backup-interval')?.value      || '15',
    cloudSync     : document.getElementById('cloud-sync')?.checked         ?? false,
    developerMode : document.getElementById('developer-mode')?.checked     ?? false
  };

  // Comparar con el snapshot
  for (const key in actual) {
    if (String(actual[key]) !== String(configSnapshot[key])) {
      console.log('🔄 Cambio detectado en:', key, 
        '| Antes:', configSnapshot[key], 
        '| Ahora:', actual[key]
      );
      return true;
    }
  }

  return false;
}

// ==========================================
// RESTAURAR SNAPSHOT (Al cancelar)
// ==========================================
function restaurarSnapshot() {
  if (!configSnapshot) return;

  // Restaurar UI al estado anterior
  const set = (id, val, tipo = 'value') => {
    const el = document.getElementById(id);
    if (!el) return;
    if (tipo === 'checked') el.checked = val;
    else el.value = val;
  };

  set('language',           configSnapshot.idioma);
  set('theme',              configSnapshot.tema);
  set('animations',         configSnapshot.animaciones,    'checked');
  set('volume',             configSnapshot.volumen);
  set('notification-sound', configSnapshot.sonidoNoti,     'checked');
  set('completion-sound',   configSnapshot.sonidoJuego,    'checked');
  set('auto-timer',         configSnapshot.autoTimer,      'checked');
  set('realtime-stats',     configSnapshot.realtimeStats,  'checked');
  set('default-difficulty', configSnapshot.dificultad);
  set('backup-interval',    configSnapshot.backupInterval);
  set('cloud-sync',         configSnapshot.cloudSync,      'checked');
  set('developer-mode',     configSnapshot.developerMode,  'checked');

  // Reaplicar visualmente
  aplicarIdioma(configSnapshot.idioma);
  aplicarTema(configSnapshot.tema);
  aplicarAnimaciones(configSnapshot.animaciones);
  aplicarVolumen(configSnapshot.volumen);

  console.log('↩️ Cambios cancelados. Restaurado al snapshot');
}

// ==========================================
// INDICADOR DE CAMBIOS PENDIENTES
// ==========================================
function iniciarDetectorCambios() {
  // Todos los inputs que queremos vigilar
  const ids = [
    'language', 'theme', 'animations', 'volume',
    'notification-sound', 'completion-sound',
    'auto-timer', 'realtime-stats', 'default-difficulty',
    'backup-interval', 'cloud-sync', 'developer-mode'
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    el.addEventListener('change', () => {
      const btnGuardar = document.querySelector('.btn-save');
      const hayCambios = detectarCambiosSinGuardar();

      if (hayCambios) {
        // Resaltar botón de guardar para avisar que hay cambios
        if (btnGuardar) {
          btnGuardar.style.animation = 'pulsar 1s ease-in-out infinite';
          btnGuardar.title = '¡Tienes cambios sin guardar!';
        }
      } else {
        if (btnGuardar) {
          btnGuardar.style.animation = '';
          btnGuardar.title = '';
        }
      }
    });

    // Para sliders usar input en vez de change
    if (el.type === 'range') {
      el.addEventListener('input', () => {
        const btnGuardar = document.querySelector('.btn-save');
        if (btnGuardar) {
          btnGuardar.style.animation = 'pulsar 1s ease-in-out infinite';
        }
      });
    }
  });
}

// ==========================================
// NOTIFICACIÓN DE GUARDADO
// ==========================================
function mostrarNotificacionGuardado(mensaje) {
  const anterior = document.getElementById('notif-guardado');
  if (anterior) anterior.remove();

  const notif = document.createElement('div');
  notif.id    = 'notif-guardado';
  notif.textContent = mensaje;
  notif.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: linear-gradient(135deg, #6bcb77, #4d9e5a);
    color: white;
    padding: 14px 28px;
    border-radius: 25px;
    font-size: 15px;
    font-weight: 700;
    box-shadow: 0 4px 20px rgba(107, 203, 119, 0.5);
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
// CSS DE ANIMACIÓN DEL BOTÓN GUARDAR
// ==========================================
function inyectarCSSGuardar() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulsar {
      0%, 100% { 
        box-shadow: 0 4px 15px rgba(102,126,234,0.4);
        transform: scale(1);
      }
      50% { 
        box-shadow: 0 8px 30px rgba(102,126,234,0.8);
        transform: scale(1.03);
      }
    }

    .btn-save {
      transition: all 0.3s ease;
    }

    .btn-cancel {
      transition: all 0.3s ease;
    }

    .btn-cancel:hover {
      background: rgba(255,255,255,0.15) !important;
      transform: scale(1.02);
    }
  `;
  document.head.appendChild(style);
}

// ==========================================
// INICIALIZAR TODO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  inyectarCSSGuardar();

  // Esperar a que cargue todo y tomar snapshot inicial
  setTimeout(() => {
    tomarSnapshot();
    iniciarDetectorCambios();
    console.log('💾 Sistema de guardar/cancelar listo');
  }, 500);
});