// ==========================================
// SETTINGS.JS - Configuración completa
// ==========================================

// ==========================================
// TRADUCCIONES
// ==========================================
const traducciones = {
  es: {
    titulo          : 'CONFIGURACIÓN',
    volver          : 'Volver',
    restablecer     : 'Restablecer',
    general         : 'General',
    idioma          : 'Idioma',
    idiomaDesc      : 'Selecciona el idioma de la interfaz',
    tema            : 'Tema',
    temaDesc        : 'Elige el tema visual de la aplicación',
    animaciones     : 'Animaciones',
    animacionesDesc : 'Activar/desactivar efectos visuales',
    sonido          : 'Sonido',
    volumen         : 'Volumen principal',
    volumenDesc     : 'Controla el volumen de los efectos de sonido',
    sonidoNoti      : 'Sonido de notificaciones',
    sonidoNotiDesc  : 'Reproducir sonido al recibir notificaciones',
    sonidoJuego     : 'Sonido al completar juego',
    sonidoJuegoDesc : 'Reproducir efecto de victoria',
    juego           : 'Juego',
    temporizador    : 'Temporizador automático',
    temporizadorDesc: 'Iniciar temporizador al abrir un juego',
    puntuacion      : 'Mostrar puntuación en tiempo real',
    puntuacionDesc  : 'Actualizar estadísticas mientras juegas',
    dificultad      : 'Dificultad por defecto',
    dificultadDesc  : 'Nivel de dificultad al iniciar juegos',
    facil           : 'Fácil',
    medio           : 'Medio',
    dificil         : 'Difícil',
    backup          : 'Backup y Sincronización',
    autobackup      : 'Auto-backup cada',
    autobackupDesc  : 'Frecuencia de guardado automático',
    nube            : 'Sincronización en la nube',
    nubeDesc        : 'Guardar progreso en la nube (requiere cuenta)',
    avanzado        : 'Avanzado',
    devMode         : 'Modo desarrollador',
    devModeDesc     : 'Mostrar información de depuración',
    limpiar         : 'Limpiar caché',
    limpiarDesc     : 'Eliminar datos temporales',
    limpiarBtn      : 'Limpiar',
    cancelar        : '✕ CANCELAR',
    guardar         : '✓ GUARDAR CAMBIOS',
    temaOscuro      : 'Oscuro (Predeterminado)',
    temaClaro       : 'Claro',
    temaAuto        : 'Automático',
    guardadoOk      : '✅ ¡Guardado!',
    min5            : '5 minutos',
    min15           : '15 minutos',
    min30           : '30 minutos',
    hora1           : '1 hora'
  },
  ca: {
    titulo          : 'CONFIGURACIÓ',
    volver          : 'Tornar',
    restablecer     : 'Restablir',
    general         : 'General',
    idioma          : 'Idioma',
    idiomaDesc      : 'Selecciona l\'idioma de la interfície',
    tema            : 'Tema',
    temaDesc        : 'Tria el tema visual de l\'aplicació',
    animaciones     : 'Animacions',
    animacionesDesc : 'Activar/desactivar efectes visuals',
    sonido          : 'So',
    volumen         : 'Volum principal',
    volumenDesc     : 'Controla el volum dels efectes de so',
    sonidoNoti      : 'So de notificacions',
    sonidoNotiDesc  : 'Reproduir so en rebre notificacions',
    sonidoJuego     : 'So en completar el joc',
    sonidoJuegoDesc : 'Reproduir efecte de victòria',
    juego           : 'Joc',
    temporizador    : 'Temporitzador automàtic',
    temporizadorDesc: 'Iniciar temporitzador en obrir un joc',
    puntuacion      : 'Mostrar puntuació en temps real',
    puntuacionDesc  : 'Actualitzar estadístiques mentre jugues',
    dificultad      : 'Dificultat per defecte',
    dificultadDesc  : 'Nivell de dificultat en iniciar jocs',
    facil           : 'Fàcil',
    medio           : 'Mitjà',
    dificil         : 'Difícil',
    backup          : 'Còpia de seguretat i Sincronització',
    autobackup      : 'Auto-backup cada',
    autobackupDesc  : 'Freqüència de desat automàtic',
    nube            : 'Sincronització al núvol',
    nubeDesc        : 'Desar progrés al núvol (requereix compte)',
    avanzado        : 'Avançat',
    devMode         : 'Mode desenvolupador',
    devModeDesc     : 'Mostrar informació de depuració',
    limpiar         : 'Netejar caché',
    limpiarDesc     : 'Eliminar dades temporals',
    limpiarBtn      : 'Netejar',
    cancelar        : '✕ CANCEL·LAR',
    guardar         : '✓ DESAR CANVIS',
    temaOscuro      : 'Fosc (Predeterminat)',
    temaClaro       : 'Clar',
    temaAuto        : 'Automàtic',
    guardadoOk      : '✅ Desat!',
    min5            : '5 minuts',
    min15           : '15 minuts',
    min30           : '30 minuts',
    hora1           : '1 hora'
  },
  en: {
    titulo          : 'SETTINGS',
    volver          : 'Back',
    restablecer     : 'Reset',
    general         : 'General',
    idioma          : 'Language',
    idiomaDesc      : 'Select the interface language',
    tema            : 'Theme',
    temaDesc        : 'Choose the visual theme of the app',
    animaciones     : 'Animations',
    animacionesDesc : 'Enable/disable visual effects',
    sonido          : 'Sound',
    volumen         : 'Master volume',
    volumenDesc     : 'Control the volume of sound effects',
    sonidoNoti      : 'Notification sound',
    sonidoNotiDesc  : 'Play sound when receiving notifications',
    sonidoJuego     : 'Sound on game completion',
    sonidoJuegoDesc : 'Play victory effect',
    juego           : 'Game',
    temporizador    : 'Automatic timer',
    temporizadorDesc: 'Start timer when opening a game',
    puntuacion      : 'Show score in real time',
    puntuacionDesc  : 'Update stats while playing',
    dificultad      : 'Default difficulty',
    dificultadDesc  : 'Difficulty level when starting games',
    facil           : 'Easy',
    medio           : 'Medium',
    dificil         : 'Hard',
    backup          : 'Backup & Sync',
    autobackup      : 'Auto-backup every',
    autobackupDesc  : 'Automatic save frequency',
    nube            : 'Cloud sync',
    nubeDesc        : 'Save progress to the cloud (requires account)',
    avanzado        : 'Advanced',
    devMode         : 'Developer mode',
    devModeDesc     : 'Show debug information',
    limpiar         : 'Clear cache',
    limpiarDesc     : 'Remove temporary data',
    limpiarBtn      : 'Clear',
    cancelar        : '✕ CANCEL',
    guardar         : '✓ SAVE CHANGES',
    temaOscuro      : 'Dark (Default)',
    temaClaro       : 'Light',
    temaAuto        : 'Automatic',
    guardadoOk      : '✅ Saved!',
    min5            : '5 minutes',
    min15           : '15 minutes',
    min30           : '30 minutes',
    hora1           : '1 hour'
  }
};

// ==========================================
// CONFIGURACIÓN POR DEFECTO
// ==========================================
const configDefault = {
  idioma          : 'es',
  tema            : 'dark',
  animaciones     : true,
  volumen         : 70,
  sonidoNoti      : true,
  sonidoJuego     : true,
  autoTimer       : true,
  realtimeStats   : true,
  dificultad      : 'medium',
  backupInterval  : '15',
  cloudSync       : false,
  developerMode   : false
};

let config = { ...configDefault };

// ==========================================
// CARGAR CONFIG AL INICIAR
// ==========================================
function cargarConfig() {
  const guardada = localStorage.getItem('appConfig');
  if (guardada) {
    try {
      config = { ...configDefault, ...JSON.parse(guardada) };
    } catch(e) {
      config = { ...configDefault };
    }
  }
  aplicarConfigUI();
  aplicarTema(config.tema);
  aplicarAnimaciones(config.animaciones);
  aplicarIdioma(config.idioma);
}

// ==========================================
// APLICAR CONFIG A LA UI
// ==========================================
function aplicarConfigUI() {
  // Idioma
  const elIdioma = document.getElementById('language');
  if (elIdioma) elIdioma.value = config.idioma;

  // Tema
  const elTema = document.getElementById('theme');
  if (elTema) elTema.value = config.tema;

  // Animaciones
  const elAnim = document.getElementById('animations');
  if (elAnim) elAnim.checked = config.animaciones;

  // Volumen
  const elVolumen = document.getElementById('volume');
  const elVolVal  = document.querySelector('.volume-value');
  if (elVolumen) {
    elVolumen.value = config.volumen;
    if (elVolVal) elVolVal.textContent = config.volumen + '%';
  }

  // Sonido notificaciones
  const elSonidoNoti = document.getElementById('notification-sound');
  if (elSonidoNoti) elSonidoNoti.checked = config.sonidoNoti;

  // Sonido juego
  const elSonidoJuego = document.getElementById('completion-sound');
  if (elSonidoJuego) elSonidoJuego.checked = config.sonidoJuego;

  // Temporizador
  const elTimer = document.getElementById('auto-timer');
  if (elTimer) elTimer.checked = config.autoTimer;

  // Stats tiempo real
  const elStats = document.getElementById('realtime-stats');
  if (elStats) elStats.checked = config.realtimeStats;

  // Dificultad
  const elDif = document.getElementById('default-difficulty');
  if (elDif) elDif.value = config.dificultad;

  // Backup interval
  const elBackup = document.getElementById('backup-interval');
  if (elBackup) elBackup.value = config.backupInterval;

  // Cloud sync
  const elCloud = document.getElementById('cloud-sync');
  if (elCloud) elCloud.checked = config.cloudSync;

  // Developer mode
  const elDev = document.getElementById('developer-mode');
  if (elDev) elDev.checked = config.developerMode;
}

// ==========================================
// IDIOMA
// ==========================================
function aplicarIdioma(idioma) {
  const t = traducciones[idioma] || traducciones['es'];
  config.idioma = idioma;

  // Header
  setText('h1', t.titulo);
  setText('.btn-back .btn-text', t.volver);
  setText('.btn-reset .btn-text', t.restablecer);

  // Sección General
  setTextAll('.section-title', [t.general, t.sonido, t.juego, t.backup, t.avanzado]);

  // Labels de configuración
  setLabelText('language', t.idioma, t.idiomaDesc);
  setLabelText('theme', t.tema, t.temaDesc);
  setLabelText('animations', t.animaciones, t.animacionesDesc);
  setLabelText('volume', t.volumen, t.volumenDesc);
  setLabelText('notification-sound', t.sonidoNoti, t.sonidoNotiDesc);
  setLabelText('completion-sound', t.sonidoJuego, t.sonidoJuegoDesc);
  setLabelText('auto-timer', t.temporizador, t.temporizadorDesc);
  setLabelText('realtime-stats', t.puntuacion, t.puntuacionDesc);
  setLabelText('default-difficulty', t.dificultad, t.dificultadDesc);
  setLabelText('backup-interval', t.autobackup, t.autobackupDesc);
  setLabelText('cloud-sync', t.nube, t.nubeDesc);
  setLabelText('developer-mode', t.devMode, t.devModeDesc);

  // Select de tema
  const elTema = document.getElementById('theme');
  if (elTema) {
    elTema.options[0].text = t.temaOscuro;
    elTema.options[1].text = t.temaClaro;
    elTema.options[2].text = t.temaAuto;
  }

  // Select de dificultad
  const elDif = document.getElementById('default-difficulty');
  if (elDif) {
    elDif.options[0].text = t.facil;
    elDif.options[1].text = t.medio;
    elDif.options[2].text = t.dificil;
  }

  // Select de backup
  const elBackup = document.getElementById('backup-interval');
  if (elBackup) {
    elBackup.options[0].text = t.min5;
    elBackup.options[1].text = t.min15;
    elBackup.options[2].text = t.min30;
    elBackup.options[3].text = t.hora1;
  }

  // Botón limpiar
  const elLimpiarBtn = document.querySelector('.btn-clean');
  if (elLimpiarBtn) elLimpiarBtn.textContent = t.limpiarBtn;

  // Footer
  setText('.btn-cancel', t.cancelar);
  setText('.btn-save', t.guardar);

  localStorage.setItem('appIdioma', idioma);
  console.log('🌐 Idioma:', idioma);
}

// Helpers para setText
function setText(selector, texto) {
  const el = document.querySelector(selector);
  if (el) el.textContent = texto;
}

function setTextAll(selector, textos) {
  const els = document.querySelectorAll(selector);
  els.forEach((el, i) => {
    if (textos[i]) el.innerHTML = el.innerHTML.replace(
      /([^>]*)$/, textos[i]
    );
  });
}

function setLabelText(inputId, label, desc) {
  const input = document.getElementById(inputId);
  if (!input) return;

  const settingItem = input.closest('.setting-item');
  if (!settingItem) return;

  const labelEl = settingItem.querySelector('.setting-label');
  const descEl  = settingItem.querySelector('.setting-description');

  if (labelEl) labelEl.textContent = label;
  if (descEl)  descEl.textContent  = desc;
}

// ==========================================
// TEMA
// ==========================================
function aplicarTema(tema) {
  const body = document.body;
  body.classList.remove('tema-dark', 'tema-light', 'tema-auto');

  if (tema === 'auto') {
    const prefClaro = window.matchMedia('(prefers-color-scheme: light)').matches;
    body.classList.add(prefClaro ? 'tema-light' : 'tema-dark');
    body.classList.add('tema-auto');
  } else {
    body.classList.add(`tema-${tema}`);
  }

  config.tema = tema;
  localStorage.setItem('appTema', tema);
  console.log('🎨 Tema:', tema);
}

// ==========================================
// ANIMACIONES
// ==========================================
function aplicarAnimaciones(activas) {
  if (activas) {
    document.body.classList.remove('sin-animaciones');
  } else {
    document.body.classList.add('sin-animaciones');
  }
  config.animaciones = activas;
  console.log('✨ Animaciones:', activas);
}

// ==========================================
// GUARDAR CAMBIOS
// ==========================================
function saveSettings() {
  // Leer todos los valores
  config.idioma        = document.getElementById('language')?.value            || 'es';
  config.tema          = document.getElementById('theme')?.value               || 'dark';
  config.animaciones   = document.getElementById('animations')?.checked        ?? true;
  config.volumen       = parseInt(document.getElementById('volume')?.value)    || 70;
  config.sonidoNoti    = document.getElementById('notification-sound')?.checked ?? true;
  config.sonidoJuego   = document.getElementById('completion-sound')?.checked  ?? true;
  config.autoTimer     = document.getElementById('auto-timer')?.checked        ?? true;
  config.realtimeStats = document.getElementById('realtime-stats')?.checked    ?? true;
  config.dificultad    = document.getElementById('default-difficulty')?.value  || 'medium';
  config.backupInterval= document.getElementById('backup-interval')?.value     || '15';
  config.cloudSync     = document.getElementById('cloud-sync')?.checked        ?? false;
  config.developerMode = document.getElementById('developer-mode')?.checked    ?? false;

  // Aplicar cambios
  aplicarTema(config.tema);
  aplicarAnimaciones(config.animaciones);
  aplicarIdioma(config.idioma);

  // Guardar en localStorage
  localStorage.setItem('appConfig', JSON.stringify(config));

  // Animación del botón
  const btnGuardar = document.querySelector('.btn-save');
  if (btnGuardar) {
    const textoOriginal = btnGuardar.textContent;
    btnGuardar.textContent = '✅ ¡Guardado!';
    btnGuardar.style.background = 'linear-gradient(135deg, #6bcb77, #4d9e5a)';
    setTimeout(() => {
      btnGuardar.textContent = textoOriginal;
      btnGuardar.style.background = '';
    }, 1500);
  }

  console.log('💾 Config guardada:', config);
}

// ==========================================
// RESTABLECER
// ==========================================
function resetSettings() {
  config = { ...configDefault };
  localStorage.removeItem('appConfig');
  localStorage.removeItem('appIdioma');
  localStorage.removeItem('appTema');

  aplicarConfigUI();
  aplicarTema(config.tema);
  aplicarAnimaciones(config.animaciones);
  aplicarIdioma(config.idioma);

  console.log('🔄 Config restablecida');
}

// ==========================================
// LIMPIAR CACHÉ
// ==========================================
function clearCache() {
  const btn = document.querySelector('.btn-clean');
  if (btn) {
    btn.textContent = '⏳ Limpiando...';
    btn.disabled = true;
  }

  setTimeout(() => {
    localStorage.clear();
    sessionStorage.clear();

    if (btn) {
      btn.textContent = '✅ Listo';
      setTimeout(() => {
        btn.textContent = 'Limpiar';
        btn.disabled = false;
        cargarConfig();
      }, 1500);
    }

    console.log('🧹 Caché limpiada');
  }, 800);
}

// ==========================================
// VOLVER
// ==========================================
function goBack() {
  window.history.back();
}

// ==========================================
// EVENTOS EN TIEMPO REAL
// ==========================================
function iniciarEventos() {
  // Idioma
  document.getElementById('language')?.addEventListener('change', e => {
    aplicarIdioma(e.target.value);
  });

  // Tema
  document.getElementById('theme')?.addEventListener('change', e => {
    aplicarTema(e.target.value);
  });

  // Animaciones
  document.getElementById('animations')?.addEventListener('change', e => {
    aplicarAnimaciones(e.target.checked);
  });

  // Volumen
  document.getElementById('volume')?.addEventListener('input', e => {
    const val = e.target.value;
    const elVal = document.querySelector('.volume-value');
    if (elVal) elVal.textContent = val + '%';
    config.volumen = parseInt(val);
  });
}

// ==========================================
// AGREGAR CSS DE TEMAS
// ==========================================
function inyectarCSSTemas() {
  const css = `
    /* TEMA CLARO */
    body.tema-light {
      background: linear-gradient(135deg, #e0e7ff, #c7d2fe) !important;
    }
    body.tema-light .main-container,
    body.tema-light .settings-section,
    body.tema-light .settings-footer {
      background: rgba(255,255,255,0.85) !important;
      color: #1a1a2e !important;
    }
    body.tema-light .section-title,
    body.tema-light .setting-label {
      color: #1a1a2e !important;
    }
    body.tema-light .setting-description {
      color: #555 !important;
    }
    body.tema-light .setting-select {
      background: #f0f0f0 !important;
      color: #1a1a2e !important;
      border-color: #ccc !important;
    }
    body.tema-light .header {
      background: rgba(255,255,255,0.7) !important;
    }
    body.tema-light h1 {
      color: #3730a3 !important;
    }

    /* TEMA OSCURO (default) */
    body.tema-dark {
      background: linear-gradient(135deg, #3f3d99, #5b5bd6) !important;
    }

    /* SIN ANIMACIONES */
    body.sin-animaciones *,
    body.sin-animaciones *::before,
    body.sin-animaciones *::after {
      animation: none !important;
      transition: none !important;
    }
  `;

  const style = document.createElement('style');
  style.id = 'estilos-temas';
  style.textContent = css;
  document.head.appendChild(style);
}

// ==========================================
// INICIAR
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  inyectarCSSTemas();
  cargarConfig();
  iniciarEventos();
});