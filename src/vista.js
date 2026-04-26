let jclicPlayer    = null;
let currentProjectUrl = null;

// ==========================================
// 🔓 DESBLOQUEO DE AUDIO PARA TAURI (CRÍTICO)
// ==========================================
let audioDesbloqueado = false;

function desbloquearAudioTauri() {
  if (audioDesbloqueado) return;

  // 1. Crear o reanudar el AudioContext global
  if (!window._ctx) {
    window._ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  if (window._ctx.state === 'suspended') {
    window._ctx.resume().then(() => {
      console.log('✅ AudioContext desbloqueado por clic del usuario');
      audioDesbloqueado = true;
      
      // 2. Forzar la reproducción del sonido de la primera actividad una vez desbloqueado
      setTimeout(() => reproducirSonidoInicio(), 300);
    });
  } else {
    audioDesbloqueado = true;
    setTimeout(() => reproducirSonidoInicio(), 300);
  }
}

// Escuchamos el PRIMER clic o tecla real del usuario en toda la ventana
window.addEventListener('click', desbloquearAudioTauri, { once: true });
window.addEventListener('keydown', desbloquearAudioTauri, { once: true });


// ==========================================
// DETENER TODOS LOS AUDIOS
// ==========================================
function detenerTodosLosAudios() {
  try {
    const audios = document.querySelectorAll('audio');
    audios.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = true;
    });

    const iframes = document.querySelectorAll('iframe');
    iframes.forEach(iframe => {
      try {
        const iframeAudios = iframe.contentDocument?.querySelectorAll('audio');
        iframeAudios?.forEach(audio => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = true;
        });
      } catch(e) {}
    });

    if (window.JClicObject) {
      const player = window.JClicObject.currentPlayers?.[0];
      if (player?.activeMediaPlayers) {
        player.activeMediaPlayers.forEach(mp => {
          try {
            if (mp && typeof mp.stop === 'function') mp.stop();
            if (mp && typeof mp.pause === 'function') mp.pause();
          } catch(e) {}
        });
      }
      if (player?.actPanel?.mediaBag) {
        try { player.actPanel.mediaBag.stopAll(); } catch(e) {}
      }
      if (player?.actPanel?.abc) {
        try {
          player.actPanel.abc.forEach(ab => {
            if (ab?.stopMedia) ab.stopMedia();
          });
        } catch(e) {}
      }
    }
    console.log('🔇 Audios detenidos');
  } catch(e) {
    console.warn('⚠️ Error al detener audios:', e);
  }
}

// ==========================================
// CARGAR JUEGO JCLIC
// ==========================================
async function cargarJuegoJClic(rutaZip, nombreJuego) {
  try {
    currentProjectUrl = rutaZip;
    document.getElementById('gameTitle').textContent = nombreJuego;

    const container = document.getElementById('jclic-container');
    container.innerHTML = '<div class="loading"><h2>🎮 Cargando...</h2></div>';

    // ✅ CORRECCIÓN 1: audioEnabled debe ser TRUE
    jclicPlayer = window.JClic.loadProject(
      container,
      rutaZip,
      {
        skin      : 'default',
        events    : true,
        counters  : true,
        fade      : 0,
        maxWaitTime: 0,
        info      : false,
        reportsBtn: false,
        audioEnabled: true // <--- ¡ESTO ERA FALSO ANTES!
      }
    );

    // ✅ CORRECCIÓN 2: Quitamos el resume() automático y el click falso
    setTimeout(() => {
      document.querySelector('#jclic-container .loading')?.remove();
      container.style.display = 'flex';
      console.log('✅ Juego cargado en pantalla. Esperando interacción del usuario para audio...');
    }, 6000);

  } catch (error) {
    console.error('❌ Error:', error);
  }
}

// ==========================================
// IR ACTIVIDAD SIGUIENTE
// ==========================================
function irActividadSiguiente() {
  console.log('➡️ Siguiente');
  detenerTodosLosAudios();

  if (window.JClicObject && window.JClicObject.mediaManager) {
    const mm = window.JClicObject.mediaManager;
    if (mm.nextActivity) {
      mm.nextActivity();
      setTimeout(() => reproducirSonidoInicio(), 500);
      return;
    }
  }

  if (jclicPlayer) {
    const methods = ['nextActivity', 'next', 'goNext', 'forward'];
    for (let method of methods) {
      if (typeof jclicPlayer[method] === 'function') {
        jclicPlayer[method]();
        setTimeout(() => reproducirSonidoInicio(), 500);
        return;
      }
    }
    if (jclicPlayer.project) {
      for (let method of methods) {
        if (typeof jclicPlayer.project[method] === 'function') {
          jclicPlayer.project[method]();
          setTimeout(() => reproducirSonidoInicio(), 500);
          return;
        }
      }
    }
  }

  const buttons = document.querySelectorAll('button');
  for (let btn of buttons) {
    const text      = btn.textContent.toLowerCase();
    const ariaLabel = btn.getAttribute('aria-label') || '';
    if (text.includes('next') || text.includes('siguiente') ||
        ariaLabel.includes('next') || ariaLabel.includes('siguiente')) {
      btn.click();
      setTimeout(() => reproducirSonidoInicio(), 500);
      return;
    }
  }

  const nextBtn = document.querySelector('.JClicNavNext, .next, [class*="next"]');
  if (nextBtn) {
    nextBtn.click();
    setTimeout(() => reproducirSonidoInicio(), 500);
    return;
  }

  console.error('❌ No se encontró método siguiente');
}

// ==========================================
// IR ACTIVIDAD ANTERIOR
// ==========================================
function irActividadAnterior() {
  console.log('⬅️ Anterior');
  detenerTodosLosAudios();

  const allButtons = document.querySelectorAll('button, [role="button"], div[onclick]');
  for (let btn of allButtons) {
    const texto = btn.textContent.trim().toLowerCase();
    const clase = btn.className || '';

    if (texto.includes('anterior') ||
        texto.includes('previous')  ||
        texto === '<'               ||
        clase.includes('prev')      ||
        clase.includes('anterior')  ||
        (btn.getAttribute('aria-label') || '').toLowerCase().includes('anterior')) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { btn.focus(); btn.click(); }, 300);
      return;
    }
  }
  console.error('❌ No se encontró botón anterior');
}

// ==========================================
// REINICIAR ACTIVIDAD
// ==========================================
function reiniciarActividad() {
  console.log('🔄 Reiniciando');
  detenerTodosLosAudios();
  if (currentProjectUrl) {
    window.location.reload();
  }
}

// ==========================================
// SALIR DEL JUEGO
// ==========================================
function exitGame() {
  detenerTodosLosAudios();
  const params = new URLSearchParams(window.location.search);
  const origen = params.get('origen') || 'Lenguajes.html';
  window.location.href = origen;
}

// ==========================================
// FULLSCREEN
// ==========================================
function toggleFullscreen() {
  const gameContainer = document.getElementById('jclic-container');

  if (!document.fullscreenElement) {
    if (gameContainer.requestFullscreen) {
      gameContainer.requestFullscreen();
    } else if (gameContainer.webkitRequestFullscreen) {
      gameContainer.webkitRequestFullscreen();
    }
    document.getElementById('btn-fullscreen').textContent = '✕';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
    document.getElementById('btn-fullscreen').textContent = '⛶';
  }
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) {
    document.getElementById('btn-fullscreen').textContent = '⛶';
  }
});

// ==========================================
// REPRODUCIR SONIDO INICIO
// ==========================================
function reproducirSonidoInicio() {
  try {
    const p = window.JClicObject?.currentPlayers?.[0];
    if (!p?.actPanel?.act) return;

    const eventSounds = p.actPanel.act.eventSounds;
    if (!eventSounds?.elements) return;

    const startSound = eventSounds.elements['start'];
    if (startSound) {
      if (startSound.play) {
        startSound.play();
        console.log('✅ Sonido start reproducido');
      }
      if (startSound.audio) {
        startSound.audio.currentTime = 0;
        startSound.audio.play();
        console.log('✅ Audio start reproducido');
      }
    }
  } catch(e) {
    console.log('⚠️ Error reproduciendo inicio:', e);
  }
}

// ==========================================
// INICIALIZAR
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  const params  = new URLSearchParams(window.location.search);
  let actividad = params.get('actividad');
  const nombre  = params.get('nombre') || 'Juego';
  const origen  = params.get('origen') || 'Lenguajes.html';

  console.log('✅ Actividad:', actividad);
  console.log('✅ Origen:', origen);

  if (actividad) {
    actividad = decodeURIComponent(actividad);
    cargarJuegoJClic(actividad, nombre);
  }
});