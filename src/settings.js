// settings.js - PRUEBA MÍNIMA
console.log('✅ settings.js OK');

let hayaCambiosSinGuardar = false;

function goBack() {
  console.log('goBack llamado, cambios:', hayaCambiosSinGuardar);
  if (hayaCambiosSinGuardar) {
    mostrarModal();
  } else {
    window.history.back();
  }
}

function mostrarModal() {
  const anterior = document.getElementById('modal-conf');
  if (anterior) anterior.remove();

  const modal = document.createElement('div');
  modal.id = 'modal-conf';
  modal.style.cssText = `
    position:fixed; top:0; left:0;
    width:100%; height:100%;
    background:rgba(0,0,0,0.6);
    z-index:999999;
    display:flex;
    align-items:center;
    justify-content:center;
  `;

  const caja = document.createElement('div');
  caja.style.cssText = `
    background:white;
    border-radius:20px;
    padding:32px;
    max-width:380px;
    width:90%;
    text-align:center;
    font-family:'Poppins',sans-serif;
    box-shadow:0 20px 60px rgba(0,0,0,0.4);
  `;

  caja.innerHTML = `
    <div style="font-size:48px">⚠️</div>
    <h3 style="color:#1a1a2e;margin:12px 0 8px">Tienes cambios sin guardar</h3>
    <p style="color:#666;margin:0 0 24px">¿Deseas descartarlos y salir?</p>
    <div style="display:flex;gap:12px;justify-content:center;">
      <button id="btn-quedarme" style="
        padding:12px 24px;
        border-radius:25px;
        border:2px solid #667eea;
        background:transparent;
        color:#667eea;
        font-size:14px;
        font-weight:600;
        cursor:pointer;
      ">✕ Quedarme</button>
      <button id="btn-salir" style="
        padding:12px 24px;
        border-radius:25px;
        border:none;
        background:linear-gradient(135deg,#ff6b6b,#ee5a24);
        color:white;
        font-size:14px;
        font-weight:600;
        cursor:pointer;
      ">Salir sin guardar</button>
    </div>
  `;

  modal.appendChild(caja);
  document.body.appendChild(modal);

  // Eventos con addEventListener (no onclick)
  document.getElementById('btn-quedarme').addEventListener('click', () => {
    modal.remove();
    console.log('✅ Usuario se quedó');
  });

  document.getElementById('btn-salir').addEventListener('click', () => {
    modal.remove();
    hayaCambiosSinGuardar = false;
    window.history.back();
    console.log('✅ Usuario salió');
  });
}

function saveSettings() {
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

  const configGuardar = {
    idioma, tema, animaciones, volumen,
    sonidoNoti, sonidoJuego, autoTimer,
    realtimeStats, dificultad, backupInterval,
    cloudSync, developerMode
  };

  localStorage.setItem('appConfig', JSON.stringify(configGuardar));
  localStorage.setItem('appIdioma', idioma);
  localStorage.setItem('appTema', tema);

  // Marcar sin cambios
  hayaCambiosSinGuardar = false;

  // Animación botón
  const btn = document.querySelector('.btn-save');
  if (btn) {
    const original = btn.innerHTML;
    btn.innerHTML = '✅ ¡Guardado!';
    btn.style.background = 'linear-gradient(135deg,#6bcb77,#4d9e5a)';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 1500);
  }

  // Notificación
  const notif = document.createElement('div');
  notif.textContent = '✅ Configuración guardada correctamente';
  notif.style.cssText = `
    position:fixed; bottom:100px; left:50%;
    transform:translateX(-50%);
    background:#6bcb77; color:white;
    padding:14px 28px; border-radius:25px;
    font-size:15px; font-weight:700;
    z-index:99999; font-family:'Poppins',sans-serif;
  `;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2000);

  console.log('💾 Guardado:', configGuardar);
}

function resetSettings() {
  localStorage.removeItem('appConfig');
  localStorage.removeItem('appIdioma');
  localStorage.removeItem('appTema');
  hayaCambiosSinGuardar = false;
  window.location.reload();
}

function clearCache() {
  const btn = document.querySelector('.btn-clean');
  if (btn) { btn.textContent = '⏳ Limpiando...'; btn.disabled = true; }
  setTimeout(() => {
    localStorage.clear();
    sessionStorage.clear();
    if (btn) {
      btn.textContent = '✅ Listo';
      setTimeout(() => { btn.textContent = 'Limpiar'; btn.disabled = false; }, 1500);
    }
  }, 800);
}

// Detectar cambios
document.addEventListener('DOMContentLoaded', () => {
  const ids = [
    'language','theme','animations','volume',
    'notification-sound','completion-sound',
    'auto-timer','realtime-stats','default-difficulty',
    'backup-interval','cloud-sync','developer-mode'
  ];

  setTimeout(() => {
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => {
        hayaCambiosSinGuardar = true;
        console.log('🔄 Cambio en:', id);
      });
      if (el.type === 'range') {
        el.addEventListener('input', () => {
          hayaCambiosSinGuardar = true;
          const elVal = document.querySelector('.volume-value');
          if (elVal) elVal.textContent = el.value + '%';
        });
      }
    });
    console.log('✅ Detector de cambios activo');
  }, 500);

  // Cargar config guardada
  try {
    const guardada = localStorage.getItem('appConfig');
    if (guardada) {
      const c = JSON.parse(guardada);
      const set = (id, val, tipo = 'value') => {
        const el = document.getElementById(id);
        if (!el) return;
        if (tipo === 'checked') el.checked = val;
        else el.value = String(val);
      };
      set('language',           c.idioma);
      set('theme',              c.tema);
      set('animations',         c.animaciones,   'checked');
      set('volume',             c.volumen);
      set('notification-sound', c.sonidoNoti,    'checked');
      set('completion-sound',   c.sonidoJuego,   'checked');
      set('auto-timer',         c.autoTimer,     'checked');
      set('realtime-stats',     c.realtimeStats, 'checked');
      set('default-difficulty', c.dificultad);
      set('backup-interval',    c.backupInterval);
      set('cloud-sync',         c.cloudSync,     'checked');
      set('developer-mode',     c.developerMode, 'checked');

      const elVol = document.querySelector('.volume-value');
      if (elVol) elVol.textContent = (c.volumen || 70) + '%';

      console.log('✅ Config cargada en UI');
    }
  } catch(e) {
    console.warn('Error cargando config:', e);
  }
});