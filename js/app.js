// Función asíncrona para cargar componentes
async function cargarComponentes() {
    try {
        // 1. Cargar el Header
        const respuestaHeader = await fetch('header.html');
        const htmlHeader = await respuestaHeader.text();
        document.getElementById('header-container').innerHTML = htmlHeader;

        // 2. Cargar el Footer
        const respuestaFooter = await fetch('footer.html');
        const htmlFooter = await respuestaFooter.text();
        document.getElementById('footer-container').innerHTML = htmlFooter;

        // 3. Cargar el Javascript del Header
        const scriptHeader = document.createElement('script');
        scriptHeader.src = 'header.js';
        document.body.appendChild(scriptHeader);

        // --- EL TRUCO PARA EL FADE-IN ---
        // Una vez inyectado todo, le ponemos la clase 'loaded' al body
        document.body.classList.add('loaded');

    } catch (error) {
        console.error("Error cargando los componentes:", error);
        // Si falla, igual mostramos la página
        document.body.classList.add('loaded');
    }
}

// Ejecutar la función cuando cargue la página
cargarComponentes();