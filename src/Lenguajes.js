


const puzzle = document.querySelector('.header')


puzzle.addEventListener('click',() => { 


    window.location.href="Categorias.html";



})


const puzzle_juego = document.querySelector('.games-list')


puzzle_juego.addEventListener('click',() =>{



window.location.href="vista.html";



} ) 



function filterGames() {
  // 1. Obtenemos el texto del buscador y lo pasamos a minúsculas
  const input = document.getElementById('searchInput');
  const filter = input.value.toLowerCase();
  
  // 2. Obtenemos todas las tarjetas de juego
  const cards = document.getElementsByClassName('game-card');
  const noResults = document.getElementById('noResults');
  let hasResults = false;

  // 3. Recorremos cada tarjeta
  for (let i = 0; i < cards.length; i++) {
    // Usamos el atributo 'data-name' que ya tienes en tu HTML para buscar
    const gameName = cards[i].getAttribute('data-name').toLowerCase();

    if (gameName.includes(filter)) {
      cards[i].style.display = ""; // Muestra la tarjeta
      hasResults = true;
    } else {
      cards[i].style.display = "none"; // Oculta la tarjeta
    }
  }

  // 4. Mostrar o ocultar el mensaje de "No se encontraron juegos"
  if (hasResults) {
    noResults.style.display = "none";
  } else {
    noResults.style.display = "block";
  }
}

async function playGame(nombre, archivo) {
  console.log('🎮 Juego:', nombre);
  console.log('📁 Archivo:', archivo);

  if (!archivo) {
    console.error('❌ No se especificó archivo');
    alert('Error: No se especificó el archivo del juego');
    return;
  }

  // ✅ Activar AudioContext con el click del usuario ANTES de redirigir
  try {
    if (!window._ctx) {
      window._ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    await window._ctx.resume();
    console.log('✅ Audio activado:', window._ctx.state);
  } catch(e) {
    console.warn('⚠️ Error activando audio:', e);
  }

  // Construye la URL con parámetros
  const origen = 'Lenguajes.html';
  const url    = `vista.html?actividad=${encodeURIComponent(archivo)}&nombre=${encodeURIComponent(nombre)}&origen=${encodeURIComponent(origen)}`;

  console.log('🔗 Redirigiendo a:', url);

  // ✅ Pequeño delay para que el AudioContext se active antes de redirigir
  setTimeout(() => {
    window.location.href = url;
  }, 100);
}

function filterGames() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  
  const searchTerm = input.value.toLowerCase();
  const cards = document.querySelectorAll('.game-card');
  let visibleCount = 0;
  
  cards.forEach(card => {
    const name = card.dataset.name || '';
    if (name.toLowerCase().includes(searchTerm)) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
  
  const noResults = document.getElementById('noResults');
  if (noResults) {
    noResults.style.display = visibleCount === 0 ? 'flex' : 'none';
  }
}

function goBack() {
  // Redirigir directamente a categorias.html
  window.location.href = 'categorias.html';
  
  // Si categorias.html está en otra carpeta, usa la ruta completa:
  // window.location.href = '../categorias.html';
  // o
  // window.location.href = '/categorias.html';
}