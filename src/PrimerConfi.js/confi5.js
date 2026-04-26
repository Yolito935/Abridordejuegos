// ==========================================
// AVANZADO.JS - Modo desarrollador y caché
// ==========================================

// ==========================================
// MODO DESARROLLADOR
// ==========================================
function aplicarModoDesarrollador(activo) {
  config.developerMode = activo;
  localStorage.setItem('appDeveloperMode', activo);

  if (activo) {
    activarModoDesarrollador();
  } else {
    desactivarModoDesarrollador();
  }
}

function activarModoDesarrollador() {
  console.log('⚡ Modo desarrollador: ACTIVADO');

  // Crear panel de debug si no existe
  let panel = document.getElementById('panel-debug');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'panel-debug';
    panel.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: rgba(0, 0, 0, 0.85);
      color: #00ff88;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      padding: 16px;
      border-radius: 12px;
      border: 1px solid #00ff88;
      z-index: 99998;
      min-width: 280px;
      max-width: 350px;
      box-shadow: 0 4px 20px rgba(0, 255, 136, 0.2);
      backdrop-filter: blur(10px);
    `;

    panel.innerHTML = `
      <div style="
        color: #00ff88;
        font-weight: bold;
        font-size: 13px;
        margin-bottom: 10px;
        border-bottom: 1px solid #00ff88;
        padding-bottom: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      ">
        <span>⚡ DEBUG PANEL</span>
        <span id="debug-estado" style="
          background: #00ff88;
          color: black;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 10px;
        ">ACTIVO</span>
      </div>

      <div id="debug-contenido">
        <div class="debug-linea">
          🌐 <span id="d-idioma">Idioma: --</span>
        </div>
        <div class="debug-linea">
          🎨 <span id="d-tema">Tema: --</span>
        </div>
        <div class="debug-linea">
          ✨ <span id="d-anim">Animaciones: --</span>
        </div>
        <div class="debug-linea">
          🔊 <span id="d-vol">Volumen: --</span>
        </div>
        <div class="debug-linea">
          💾 <span id="d-backup">Backup: --</span>
        </div>
        <div class="debug-linea">
          📦 <span id="d-cache">Caché: --</span>
        </div>
        <div class="debug-linea">
          🕐 <span id="d-hora">Hora: --</span>
        </div>
        <div class="debug-linea">
          🖥️ <span id="d-res">Resolución: --</span>
        </div>
      </div>
    `;

    // Estilos de líneas del debug
    const style = document.createElement('style');
    style.id = 'estilos-debug';
    style.textContent = `
      .debug-linea {
        padding: 3px 0;
        border-bottom: 1px solid rgba(0, 255, 136, 0.15);
        color: #aaffcc;
        font-size: 11px;
      }
      .debug-linea:last-child {
        border-bottom: none;
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(panel);
  }

  panel.style.display = 'block';

  // Iniciar actualización del panel
  actualizarPanelDebug();
  window.__debugInterval = setInterval(actualizarPanelDebug, 1000);

  mostrarNotificacionAvanzado('⚡ Modo desarrollador activado');
}

function desactivarModoDesarrollador() {
  console.log('⚡ Modo desarrollador: DESACTIVADO');

  const panel = document.getElementById('panel-debug');
  if (panel) {
    panel.style.transition = 'opacity 0.3s ease';
    panel.style.opacity    = '0';
    setTimeout(() => {
      panel.style.display = 'none';
      panel.style.opacity = '1';
    }, 300);
  }

  if (window.__debugInterval) {
    clearInterval(window.__debugInterval);
    window.__debugInterval = null;
  }

  mostrarNotificacionAvanzado('⚡ Modo desarrollador desactivado');
}

function actualizarPanelDebug() {
  // Actualizar cada valor del panel
  const setDebug = (id, texto) => {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
  };

  const idiomas = { es: 'Español', ca: 'Català', en: 'English' };
  const temas   = { dark: 'Oscuro', light: 'Claro', auto: 'Automático' };

  setDebug('d-idioma',  `Idioma: ${idiomas[config?.idioma] || '--'}`);
  setDebug('d-tema',    `Tema: ${temas[config?.tema] || '--'}`);
  setDebug('d-anim',    `Animaciones: ${config?.animaciones ? 'ON' : 'OFF'}`);
  setDebug('d-vol',     `Volumen: ${config?.volumen || 0}%`);
  setDebug('d-backup',  `Backup: cada ${config?.backupInterval || '--'} min`);

  // Tamaño del caché
  let cacheSize = 0;
  try {
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        cacheSize += localStorage[key].length;
      }
    }
  } catch(e) {}
  setDebug('d-cache', `Caché: ${(cacheSize / 1024).toFixed(1)} KB`);

  // Hora actual
  const ahora = new Date();
  setDebug('d-hora', `Hora: ${ahora.toLocaleTimeString()}`);

  // Resolución
  setDebug('d-res', `Res: ${window.innerWidth}x${window.innerHeight}`);
}

// ==========================================
// LIMPIAR CACHÉ
// ==========================================
function clearCache() {
  const btn = document.querySelector('.btn-clean');

  // Animación del botón
  if (btn) {
    btn.textContent  = '⏳ Limpiando...';
    btn.disabled     = true;
    btn.style.background = 'rgba(255,255,255,0.1)';
    btn.style.cursor = 'not-allowed';
  }

  setTimeout(() => {
    try {
      // Guardar config actual antes de limpiar
      const configActual = { ...config };

      // Limpiar todo
      localStorage.clear();
      sessionStorage.clear();

      // Restaurar config básica
      localStorage.setItem('appConfig', JSON.stringify(configActual));

      // Mostrar resultado
      if (btn) {
        btn.textContent      = '✅ Limpiado';
        btn.style.background = 'rgba(107, 203, 119, 0.3)';
        btn.style.color      = '#6bcb77';
        btn.style.cursor     = 'pointer';
      }

      mostrarNotificacionAvanzado('🧹 Caché eliminada correctamente');
      console.log('🧹 Caché limpiada');

      // Restaurar botón
      setTimeout(() => {
        if (btn) {
          btn.textContent      = 'Limpiar';
          btn.disabled         = false;
          btn.style.background = '';
          btn.style.color      = '';
        }
      }, 2000);

    } catch(e) {
      if (btn) {
        btn.textContent = '❌ Error';
        btn.disabled    = false;
        setTimeout(() => btn.textContent = 'Limpiar', 2000);
      }
      console.error('Error limpiando caché:', e);
    }
  }, 800);
}

// ==========================================
// NOTIFICACIÓN VISUAL
// ==========================================
function mostrarNotificacionAvanzado(mensaje) {
  const anterior = document.getElementById('notif-avanzado');
  if (anterior) anterior.remove();

  const notif = document.createElement('div');
  notif.id    = 'notif-avanzado';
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
// CARGAR CONFIGURACIÓN AVANZADA
// ==========================================
function cargarConfigAvanzado() {
  const devMode = localStorage.getItem('appDeveloperMode');
  config.developerMode = devMode === 'true';

  const elDev = document.getElementById('developer-mode');
  if (elDev) elDev.checked = config.developerMode;

  // Si estaba activo, reactivar el panel
  if (config.developerMode) {
    activarModoDesarrollador();
  }
}

// ==========================================
// INICIAR EVENTOS AVANZADOS
// ==========================================
function iniciarEventosAvanzado() {

  // Toggle modo desarrollador
  const toggleDev = document.getElementById('developer-mode');
  if (toggleDev) {
    toggleDev.addEventListener('change', e => {
      aplicarModoDesarrollador(e.target.checked);
    });
  }
}

// ==========================================
// INICIAR MÓDULO AVANZADO
// ==========================================
function iniciarAvanzado() {
  cargarConfigAvanzado();
  iniciarEventosAvanzado();
  console.log('⚡ Módulo avanzado listo');
}

// Iniciar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  iniciarAvanzado();
});