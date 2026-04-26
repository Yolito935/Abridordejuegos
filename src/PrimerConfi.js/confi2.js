// ==========================================
// SONIDO.JS - Control de audio completo
// ==========================================

// Contexto de audio para reproducir sonidos
let audioContext = null;

// ==========================================
// INICIAR CONTEXTO DE AUDIO
// ==========================================
function iniciarAudio() {
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  } catch(e) {
    console.warn('Audio no disponible:', e);
  }
}

// ==========================================
// REPRODUCIR SONIDO DE NOTIFICACIÓN
// ==========================================
function reproducirSonidoNotificacion() {
  if (!audioContext) return;
  if (!config.sonidoNoti) return;

  const oscillator = audioContext.createOscillator();
  const gainNode   = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.type      = 'sine';
  oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
  oscillator.frequency.setValueAtTime(660, audioContext.currentTime + 0.1);

  gainNode.gain.setValueAtTime(config.volumen / 100, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.3);
}

// ==========================================
// REPRODUCIR SONIDO DE VICTORIA
// ==========================================
function reproducirSonidoVictoria() {
  if (!audioContext) return;
  if (!config.sonidoJuego) return;

  const notas = [523, 659, 784, 1047]; // Do, Mi, Sol, Do alto
  notas.forEach((freq, i) => {
    const oscillator = audioContext.createOscillator();
    const gainNode   = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.15);

    gainNode.gain.setValueAtTime(0, audioContext.currentTime + i * 0.15);
    gainNode.gain.linearRampToValueAtTime(
      config.volumen / 100,
      audioContext.currentTime + i * 0.15 + 0.05
    );
    gainNode.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + i * 0.15 + 0.3
    );

    oscillator.start(audioContext.currentTime + i * 0.15);
    oscillator.stop(audioContext.currentTime + i * 0.15 + 0.3);
  });
}

// ==========================================
// APLICAR VOLUMEN
// ==========================================
function aplicarVolumen(valor) {
  config.volumen = parseInt(valor);

  // Actualizar display
  const elVal = document.querySelector('.volume-value');
  if (elVal) elVal.textContent = valor + '%';

  // Actualizar slider visual
  const slider = document.getElementById('volume');
  if (slider) {
    const porcentaje = (valor / 100) * 100;
    slider.style.setProperty('--progress', porcentaje + '%');
  }

  // Aplicar a todos los elementos de audio del DOM
  document.querySelectorAll('audio, video').forEach(el => {
    el.volume = valor / 100;
  });

  console.log('🔊 Volumen:', valor + '%');
}

// ==========================================
// APLICAR SONIDO NOTIFICACIONES
// ==========================================
function aplicarSonidoNotificaciones(activo) {
  config.sonidoNoti = activo;
  console.log('🔔 Sonido notificaciones:', activo);

  // Preview: reproducir sonido de muestra si se activa
  if (activo) {
    setTimeout(() => reproducirSonidoNotificacion(), 200);
  }
}

// ==========================================
// APLICAR SONIDO JUEGO
// ==========================================
function aplicarSonidoJuego(activo) {
  config.sonidoJuego = activo;
  console.log('🎮 Sonido juego:', activo);

  // Preview: reproducir sonido de victoria si se activa
  if (activo) {
    setTimeout(() => reproducirSonidoVictoria(), 200);
  }
}

// ==========================================
// INICIAR EVENTOS DE SONIDO
// ==========================================
function iniciarEventosSonido() {

  // Volumen - actualizar en tiempo real
  const sliderVolumen = document.getElementById('volume');
  if (sliderVolumen) {

    // Estilo inicial del slider
    actualizarEstiloSlider(sliderVolumen);

    sliderVolumen.addEventListener('input', e => {
      aplicarVolumen(e.target.value);
      actualizarEstiloSlider(e.target);
    });

    // Al soltar el slider reproducir preview
    sliderVolumen.addEventListener('change', e => {
      if (audioContext) {
        reproducirSonidoNotificacion();
      } else {
        iniciarAudio();
        setTimeout(reproducirSonidoNotificacion, 100);
      }
    });
  }

  // Toggle sonido notificaciones
  const toggleNoti = document.getElementById('notification-sound');
  if (toggleNoti) {
    toggleNoti.addEventListener('change', e => {
      // Iniciar audio si no está listo
      if (!audioContext) iniciarAudio();
      aplicarSonidoNotificaciones(e.target.checked);
    });
  }

  // Toggle sonido juego
  const toggleJuego = document.getElementById('completion-sound');
  if (toggleJuego) {
    toggleJuego.addEventListener('change', e => {
      if (!audioContext) iniciarAudio();
      aplicarSonidoJuego(e.target.checked);
    });
  }
}

// ==========================================
// ESTILO VISUAL DEL SLIDER
// ==========================================
function actualizarEstiloSlider(slider) {
  const valor = slider.value;
  const min   = slider.min || 0;
  const max   = slider.max || 100;
  const pct   = ((valor - min) / (max - min)) * 100;

  // Color degradado del slider
  slider.style.background = `linear-gradient(
    to right,
    #667eea 0%,
    #764ba2 ${pct}%,
    rgba(255,255,255,0.2) ${pct}%,
    rgba(255,255,255,0.2) 100%
  )`;
}

// ==========================================
// CSS DEL SLIDER INYECTADO
// ==========================================
function inyectarCSSSlider() {
  const css = `
    /* Slider de volumen personalizado */
    .volume-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 160px;
      height: 6px;
      border-radius: 3px;
      outline: none;
      cursor: pointer;
      background: linear-gradient(
        to right,
        #667eea 0%,
        #764ba2 70%,
        rgba(255,255,255,0.2) 70%,
        rgba(255,255,255,0.2) 100%
      );
    }

    .volume-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: white;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      transition: transform 0.2s ease;
    }

    .volume-slider::-webkit-slider-thumb:hover {
      transform: scale(1.2);
    }

    .volume-slider::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: white;
      cursor: pointer;
      border: none;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    }

    .volume-control {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .volume-value {
      font-weight: bold;
      color: white;
      min-width: 40px;
      text-align: right;
      font-size: 14px;
    }
  `;

  const style = document.createElement('style');
  style.id = 'estilos-slider';
  style.textContent = css;
  document.head.appendChild(style);
}

// ==========================================
// INICIAR SECCIÓN DE SONIDO
// ==========================================
function iniciarSonido() {
  inyectarCSSSlider();
  iniciarEventosSonido();

  // Aplicar valores guardados
  aplicarVolumen(config.volumen || 70);

  // Iniciar audio al primer clic del usuario
  document.addEventListener('click', () => {
    if (!audioContext) iniciarAudio();
  }, { once: true });

  console.log('🔊 Módulo de sonido listo');
}

// Llamar al iniciar la página
document.addEventListener('DOMContentLoaded', () => {
  iniciarSonido();
});