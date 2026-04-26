// ==========================================
// APLICAR-CONFIG.JS
// Se carga en TODOS los HTML
// Lee el localStorage y aplica la configuración
// ==========================================

(function() {

  // ==========================================
  // LEER CONFIGURACIÓN GUARDADA
  // ==========================================
  function obtenerConfig() {
    try {
      const guardada = localStorage.getItem('appConfig');
      if (guardada) return JSON.parse(guardada);
    } catch(e) {}

    // Valores por defecto
    return {
      idioma        : 'es',
      tema          : 'dark',
      animaciones   : true,
      volumen       : 70,
      sonidoNoti    : true,
      sonidoJuego   : true,
      autoTimer     : true,
      realtimeStats : true,
      dificultad    : 'medium',
      backupInterval: '15',
      cloudSync     : false,
      developerMode : false
    };
  }

  // ==========================================
  // APLICAR TEMA
  // ==========================================
  function aplicarTema(tema) {
    document.body.classList.remove('tema-dark', 'tema-light', 'tema-auto');

    if (tema === 'auto') {
      const esClaro = window.matchMedia('(prefers-color-scheme: light)').matches;
      document.body.classList.add(esClaro ? 'tema-light' : 'tema-dark');
      document.body.classList.add('tema-auto');
    } else {
      document.body.classList.add(`tema-${tema}`);
    }
  }

  // ==========================================
  // APLICAR ANIMACIONES
  // ==========================================
  function aplicarAnimaciones(activas) {
    if (activas) {
      document.body.classList.remove('sin-animaciones');
    } else {
      document.body.classList.add('sin-animaciones');
    }
  }

  // ==========================================
  // APLICAR IDIOMA
  // Traducciones de textos comunes en todos los HTML
  // ==========================================
  const textos = {
    es: {
      // index.html
      bienvenida    : '¡Bienvenido a CEARTEE!',
      iniciar       : 'Iniciar',
      configuracion : 'Configuración',
      salir         : 'Salir',

      // puzzle.html / categorias.html / etapas.html
      jugar         : 'Jugar',
      volver        : 'Volver',
      siguiente     : 'Siguiente →',
      anterior      : '← Anterior',
      reiniciar     : '🔄 Reiniciar Juego',
      cargando      : 'Cargando...',

      // vista.html - panel de estadísticas
      aciertos      : 'Aciertos:',
      intentos      : 'Intentos:',
      tiempo        : 'Tiempo:',

      // Reporte
      reporte       : '📊 Reporte de Actividades',
      cerrarReporte : '✅ Cerrar Reporte',
      secuencia     : 'Secuencia',
      actividad     : 'Actividad',
      correcta      : 'Correcta',
      acciones      : 'Acciones',
      puntuacion    : 'Puntuación',
      tiempoCol     : 'Tiempo',
      totales       : '📈 Totales'
    },
    ca: {
      bienvenida    : 'Benvingut a CEARTEE!',
      iniciar       : 'Iniciar',
      configuracion : 'Configuració',
      salir         : 'Sortir',
      jugar         : 'Jugar',
      volver        : 'Tornar',
      siguiente     : 'Següent →',
      anterior      : '← Anterior',
      reiniciar     : '🔄 Reiniciar Joc',
      cargando      : 'Carregant...',
      aciertos      : 'Encerts:',
      intentos      : 'Intents:',
      tiempo        : 'Temps:',
      reporte       : '📊 Informe d\'Activitats',
      cerrarReporte : '✅ Tancar Informe',
      secuencia     : 'Seqüència',
      actividad     : 'Activitat',
      correcta      : 'Correcta',
      acciones      : 'Accions',
      puntuacion    : 'Puntuació',
      tiempoCol     : 'Temps',
      totales       : '📈 Totals'
    },
    en: {
      bienvenida    : 'Welcome to CEARTEE!',
      iniciar       : 'Start',
      configuracion : 'Settings',
      salir         : 'Exit',
      jugar         : 'Play',
      volver        : 'Back',
      siguiente     : 'Next →',
      anterior      : '← Previous',
      reiniciar     : '🔄 Restart Game',
      cargando      : 'Loading...',
      aciertos      : 'Correct:',
      intentos      : 'Attempts:',
      tiempo        : 'Time:',
      reporte       : '📊 Activity Report',
      cerrarReporte : '✅ Close Report',
      secuencia     : 'Sequence',
      actividad     : 'Activity',
      correcta      : 'Correct',
      acciones      : 'Actions',
      puntuacion    : 'Score',
      tiempoCol     : 'Time',
      totales       : '📈 Totals'
    }
  };

  function aplicarIdioma(idioma) {
    const t = textos[idioma] || textos['es'];
    const pagina = window.location.pathname;

    // Aplicar por data-i18n si existen
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const clave = el.getAttribute('data-i18n');
      if (t[clave]) el.textContent = t[clave];
    });

    // Aplicar textos específicos según la página
    if (pagina.includes('vista')) {
      // Panel de estadísticas
      aplicarTextoVista(t);
    }

    if (pagina.includes('index')) {
      aplicarTextoIndex(t);
    }

    // Botones comunes en todas las páginas
    aplicarBotonesComunes(t);

    // Guardar idioma aplicado
    document.documentElement.lang = idioma;
  }

  function aplicarTextoVista(t) {
    // Etiquetas del panel de stats
    document.querySelectorAll('.stat-label').forEach(el => {
      const texto = el.textContent.trim().toLowerCase();
      if (texto.includes('acierto') || texto.includes('encert') || texto.includes('correct')) {
        el.textContent = t.aciertos;
      }
      if (texto.includes('intento') || texto.includes('intent') || texto.includes('attempt')) {
        el.textContent = t.intentos;
      }
      if (texto.includes('tiempo') || texto.includes('temps') || texto.includes('time')) {
        el.textContent = t.tiempo;
      }
    });

    // Botones de navegación
    const btnSig  = document.querySelector('.btn-nav2');
    const btnAnt  = document.querySelector('.btn-nav1');
    const btnRein = document.querySelector('.btn-nav3');

    if (btnSig)  btnSig.textContent  = t.siguiente;
    if (btnAnt)  btnAnt.textContent  = t.anterior;
    if (btnRein) btnRein.textContent = t.reiniciar;
  }

  function aplicarTextoIndex(t) {
    // Botón de configuración
    document.querySelectorAll('button, a').forEach(el => {
      const txt = el.textContent.trim().toLowerCase();
      if (txt.includes('configuraci') || txt.includes('setting')) {
        el.textContent = t.configuracion;
      }
      if (txt === 'salir' || txt === 'exit' || txt === 'sortir') {
        el.textContent = t.salir;
      }
    });
  }

  function aplicarBotonesComunes(t) {
    // Botón volver común en todas las páginas
    document.querySelectorAll('.btn-back, .btn-backer, [onclick*="goBack"], [onclick*="exitGame"]').forEach(el => {
      const txt = el.textContent.trim().toLowerCase();
      if (txt.includes('volver') || txt.includes('back') || txt.includes('tornar') || txt.includes('salir')) {
        el.textContent = t.volver;
      }
    });
  }

  // ==========================================
  // INYECTAR CSS DE TEMAS EN TODAS LAS PÁGINAS
  // ==========================================
  function inyectarCSSTemas() {
    if (document.getElementById('css-temas-global')) return;

    const style = document.createElement('style');
    style.id = 'css-temas-global';
    style.textContent = `
      /* ===== TEMA CLARO ===== */
      body.tema-light {
        background: linear-gradient(135deg, #e0e7ff, #c7d2fe) !important;
        color: #1a1a2e !important;
      }
      body.tema-light .card,
      body.tema-light .game-card,
      body.tema-light .category-card,
      body.tema-light .stats-panel,
      body.tema-light .nav-buttons,
      body.tema-light .header,
      body.tema-light .settings-section {
        background: rgba(255,255,255,0.85) !important;
        color: #1a1a2e !important;
      }
      body.tema-light h1,
      body.tema-light h2,
      body.tema-light h3,
      body.tema-light p,
      body.tema-light label,
      body.tema-light .stat-label,
      body.tema-light .stat-value {
        color: #1a1a2e !important;
      }
      body.tema-light .btn-back,
      body.tema-light .btn-backer {
        background: rgba(255,255,255,0.8) !important;
        color: #3730a3 !important;
        border-color: #3730a3 !important;
      }

      /* ===== TEMA OSCURO (default) ===== */
      body.tema-dark {
        /* Tu tema original, no se toca */
      }

      /* ===== SIN ANIMACIONES ===== */
      body.sin-animaciones *,
      body.sin-animaciones *::before,
      body.sin-animaciones *::after {
        animation: none !important;
        transition: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  // ==========================================
  // APLICAR VOLUMEN A TODOS LOS AUDIOS
  // ==========================================
  function aplicarVolumen(volumen) {
    const vol = volumen / 100;
    document.querySelectorAll('audio, video').forEach(el => {
      el.volume = vol;
    });

    // Guardar para nuevos audios que se creen después
    window.__volumenGlobal = vol;

    // Interceptar creación de nuevos audios
    const AudioOriginal = window.Audio;
    window.Audio = function(src) {
      const audio = new AudioOriginal(src);
      audio.volume = window.__volumenGlobal || 0.7;
      return audio;
    };
  }

  // ==========================================
  // APLICAR MODO DESARROLLADOR
  // ==========================================
  function aplicarModoDesarrollador(activo) {
    if (activo) {
      document.body.classList.add('modo-dev');
      console.log('⚡ Modo desarrollador activo en:', window.location.pathname);
    } else {
      document.body.classList.remove('modo-dev');
    }
  }

  // ==========================================
  // FUNCIÓN PRINCIPAL
  // ==========================================
  function aplicarConfiguracionGlobal() {
    const config = obtenerConfig();

    inyectarCSSTemas();
    aplicarTema(config.tema);
    aplicarAnimaciones(config.animaciones);
    aplicarIdioma(config.idioma);
    aplicarVolumen(config.volumen);
    aplicarModoDesarrollador(config.developerMode);

    // Exponer config globalmente por si otros scripts la necesitan
    window.appConfig = config;

    console.log('⚙️ Config aplicada en', window.location.pathname, ':', config);
  }

  // ==========================================
  // EJECUTAR LO ANTES POSIBLE
  // ==========================================

  // Aplicar tema inmediatamente (antes del DOMContentLoaded)
  // para evitar el "flash" de tema incorrecto
  try {
    const config = obtenerConfig();
    inyectarCSSTemas();
    aplicarTema(config.tema);
    aplicarAnimaciones(config.animaciones);
  } catch(e) {}

  // Aplicar el resto cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aplicarConfiguracionGlobal);
  } else {
    aplicarConfiguracionGlobal();
  }

})();