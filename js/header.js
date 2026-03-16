// Usamos Delegación de Eventos para que funcione aunque el HTML se inyecte después
document.addEventListener('click', function(e) {
    
    // 1. Abrir/Cerrar menú principal en celular (Si el clic es en el botón de hamburguesa)
    if (e.target.closest('#mobile-menu')) {
        const headerBottom = document.querySelector('.header-bottom');
        if (headerBottom) {
            headerBottom.classList.toggle('active');
        }
    }

    // 2. Abrir/Cerrar submenú "Recursos y Centros" en celular
    const linkDesplegable = e.target.closest('.dropdown > a'); // Detectamos el clic en el enlace padre
    
    if (linkDesplegable && window.innerWidth <= 992) {
        e.preventDefault(); // Evita que salte arriba la página
        // Agregamos la clase active al <li> padre (.dropdown)
        linkDesplegable.closest('.dropdown').classList.toggle('active');
    }
});