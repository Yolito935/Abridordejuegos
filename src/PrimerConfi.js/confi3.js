// ==========================================
// JUEGO.JS - Control de configuración del juego
// ==========================================

// ==========================================
// APLICAR TEMPORIZADOR AUTOMÁTICO
// ==========================================
function aplicarTemporizador(activo) {
  config.autoTimer = activo;
  localStorage.setItem('appAutoTimer', activo);

  // Si está activo, el temporizador arrancará automáticamente
  // cuando se abra un juego en vista.js
  if (activo) {
    console.log('⏱️ Temporizador automático: ACTIVADO');
    mostrarNotificacionConfig('⏱️ El temporizador iniciará automáticamente al abrir un juego');
  } else {
    console.log('⏱️ Temporizador automático: DESACTIVADO');
    mostrarNotificacionConfig('⏱️ El temporizador se iniciará manualmente');
  }
}

// ==========================================
// APLICAR PUNTUACIÓN EN TIEMPO REAL
// ==========================================
function aplicarPuntuacionTiempoReal(activo) {
  config.realtimeStats = activo;
  localStorage.setItem('appRealtimeStats', activo);

  if (activo) {
    console.log('📊 Puntuación tiempo real: ACTIVADA');
    mostrarNotificacionConfig('📊 Las estadísticas se actualizarán en tiempo real');
  } else {
    console.log('📊 Puntuación tiempo real: DESACTIVADA');
    mostrarNotificacionConfig('📊 Las estadísticas se mostrarán al finalizar');
  }

  // Mostrar u ocultar el panel de estadísticas en tiempo real
  const statsPanel = document.querySelector('.stats-panel');
  if (statsPanel) {
    statsPanel.style.transition = 'opacity 0.3s ease';
    statsPanel.style.opacity = activo ? '1' : '0.3';
    statsPanel.style.pointerEvents = activo ? 'auto' : 'none';
  }
}

// ==========================================
// APLICAR DIFICULTAD
// ==========================================
function aplicarDificultad(nivel) {
  config.dificultad = nivel;
  localStorage.setItem('appDificultad', nivel);

  const mensajes = {
    easy  : '😊 Dificultad Fácil seleccionada',
    medium: '😐 Dificultad Media seleccionada',
    hard  : '😤 Dificultad Difícil seleccionada'
  };

  console.log('🎯 Dificultad:', nivel);
  mostrarNotificacionConfig(mensajes[nivel] || '🎯 Dificultad actualizada');

  // Aplicar estilos visuales según dificultad
  const select = document.getElementById('default-difficulty');
  if (select) {
    select.style.transition = 'all 0.3s ease';

    switch(nivel) {
      case 'easy':
        select.style.borderColor = '#6bcb77';
        select.style.boxShadow   = '0 0 8px rgba(107, 203, 119, 0.5)';
        break;
      case 'medium':
        select.style.borderColor = '#ffd93d';
        select.style.boxShadow   = '0 0 8px rgba(255, 217, 61, 0.5)';
        break;
      case 'hard':
        select.style.borderColor = '#ff6b6b';
        select.style.boxShadow   = '0 0 8px rgba(255, 107, 107, 0.5)';
        break;
    }
  }
}

// ==========================================
// NOTIFICACIÓN VISUAL DE CONFIGURACIÓN
// ==========================================
function mostrarNotificacionConfig(mensaje) {
  // Eliminar notificación anterior si existe
  const anterior = document.getElementById('notif-config');
  if (anterior) anterior.remove();

  const notif = document.createElement('div');
  notif.id = 'notif-config';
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

  // Animar entrada
  setTimeout(() => {
    notif.style.opacity = '1';
    notif.style.transform = 'translateX(-50%) translateY(0)';
  }, 10);

  // Animar salida
  setTimeout(() => {
    notif.style.opacity = '0';
    notif.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => notif.remove(), 300);
  }, 2500);
}

// ==========================================
// LEER CONFIGURACIÓN GUARDADA DE JUEGO
// ==========================================
function cargarConfigJuego() {
  // Leer del localStorage o usar defaults
  const autoTimer     = localStorage.getItem('appAutoTimer');
  const realtimeStats = localStorage.getItem('appRealtimeStats');
  const dificultad    = localStorage.getItem('appDificultad');

  if (autoTimer !== null) {
    config.autoTimer = autoTimer === 'true';
  }
  if (realtimeStats !== null) {
    config.realtimeStats = realtimeStats === 'true';
  }
  if (dificultad !== null) {
    config.dificultad = dificultad;
  }

  // Aplicar a la UI
  const elTimer = document.getElementById('auto-timer');
  const elStats = document.getElementById('realtime-stats');
  const elDif   = document.getElementById('default-difficulty');

  if (elTimer) elTimer.checked = config.autoTimer;
  if (elStats) elStats.checked = config.realtimeStats;
  if (elDif)   elDif.value     = config.dificultad;

  // Aplicar estilos de dificultad al cargar
  aplicarDificultad(config.dificultad);
}

// ==========================================
// INICIAR EVENTOS DE JUEGO
// ==========================================
function iniciarEventosJuego() {

  // Toggle temporizador automático
  const toggleTimer = document.getElementById('auto-timer');
  if (toggleTimer) {
    toggleTimer.addEventListener('change', e => {
      aplicarTemporizador(e.target.checked);
    });
  }

  // Toggle puntuación en tiempo real
  const toggleStats = document.getElementById('realtime-stats');
  if (toggleStats) {
    toggleStats.addEventListener('change', e => {
      aplicarPuntuacionTiempoReal(e.target.checked);
    });
  }

  // Select dificultad
  const selectDif = document.getElementById('default-difficulty');
  if (selectDif) {
    selectDif.addEventListener('change', e => {
      aplicarDificultad(e.target.value);
    });
  }
}

// ==========================================
// EXPORTAR PARA USO EN OTROS ARCHIVOS
// ==========================================

// Esta función se llama desde vista.js para saber
// si el temporizador debe arrancar automáticamente
function debeTemporizarAutomaticamente() {
  const guardado = localStorage.getItem('appAutoTimer');
  return guardado === null ? true : guardado === 'true';
}

// Esta función se llama desde Estadistica.js para saber
// si mostrar las estadísticas en tiempo real
function debeActualizarEnTiempoReal() {
  const guardado = localStorage.getItem('appRealtimeStats');
  return guardado === null ? true : guardado === 'true';
}

// Esta función devuelve la dificultad actual
function obtenerDificultadActual() {
  return localStorage.getItem('appDificultad') || 'medium';
}

// ==========================================
// INICIAR SECCIÓN DE JUEGO
// ==========================================
function iniciarJuego() {
  cargarConfigJuego();
  iniciarEventosJuego();
  console.log('🎮 Módulo de juego listo');
}

// Iniciar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  iniciarJuego();
});