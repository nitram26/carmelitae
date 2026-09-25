// Mostrar/ocultar menú en móviles
const botonMenu = document.getElementById('boton-menu');
const menuNavegacion = document.getElementById('menu-navegacion');

botonMenu.addEventListener('click', () => {
    menuNavegacion.classList.toggle('oculto');
});

// Botones "Ver más" de cada tema
const botonesVerMas = document.querySelectorAll('.boton-ver-mas');

botonesVerMas.forEach(boton => {
    boton.addEventListener('click', () => {
        const tema = boton.parentElement;
        const contenidoExtra = tema.querySelector('.contenido-extra');
        
        contenidoExtra.classList.toggle('oculto');
        boton.textContent = contenidoExtra.classList.contains('oculto') 
            ? 'Ver más' 
            : 'Ocultar';
    });
});

// Resaltar tema activo al hacer scroll
const secciones = document.querySelectorAll('.tema');
const enlaces = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let actual = '';
    secciones.forEach(seccion => {
        const seccionTop = seccion.offsetTop;
        if (scrollY >= seccionTop - 120) {
            actual = seccion.getAttribute('id');
        }
    });
    enlaces.forEach(enlace => {
        enlace.style.background = '';
        enlace.style.color = '';
        if (enlace.getAttribute('href') === `#${actual}`) {
            enlace.style.background = 'var(--color-acento)';
            enlace.style.color = 'white';
        }
    });
});