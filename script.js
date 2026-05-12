let puntos = 0;
let puntosPorClick = 10000;
let costeMejora = 50;
let costeMejora2 = 500;
let mejoraResultado = 1;

const boton = document.getElementById('boton-clic');
const textoContador = document.getElementById('contador');
const botonMejora = document.getElementById('boton-mejora');
const botonMejora2 = document.getElementById('boton-mejora2');
const textocontadorPorClick = document.getElementById('contadorPorClick');

// 1. CONECTAMOS LOS NUEVOS ELEMENTOS DE LA POKÉDEX
const botonAtrapar = document.getElementById('boton-atrapar');
const contenedorPokedex = document.getElementById('pokedex');

boton.addEventListener('click', function(){
    puntos += puntosPorClick;
    textoContador.innerText = puntos;
});

botonMejora.addEventListener('click', function(){
    if (puntos >= costeMejora) {
        puntos -= costeMejora;
        costeMejora = costeMejora * 2 + 50;
        puntosPorClick += mejoraResultado;
        textoContador.innerText = puntos;
        textocontadorPorClick.innerText = puntosPorClick;
        botonMejora.innerText = `Comprar Mejora (+${mejoraResultado} por clic) - Coste: ${costeMejora} pts`;
    }
});

botonMejora2.addEventListener('click', function(){
    if (puntos >= costeMejora2) {
        puntos -= costeMejora2;
        costeMejora2 = costeMejora2 * 4 + 500;
        puntosPorClick = (puntosPorClick * 2);
        mejoraResultado *= 2;
        textoContador.innerText = puntos;
        textocontadorPorClick.innerText = puntosPorClick;
        botonMejora2.innerText = `Mejora (x2 por clic) - Coste: ${costeMejora2} pts`;
        botonMejora.innerText = `Comprar Mejora (+${mejoraResultado} por clic) - Coste: ${costeMejora} pts`;
    }
});

botonAtrapar.addEventListener('click', function() {
    if (puntos >= 1000) {
        puntos -= 1000;
        textoContador.innerText = puntos;

        atraparPokemonAleatorio();
    } else {
        alert("¡Necesitas 1000 puntos para atrapar un Pokémon!");
    }
});

// 3. LA FUNCIÓN QUE CREA LAS TARJETAS DINÁMICAMENTE
function atraparPokemonAleatorio() {
    let idAleatorio = Math.floor(Math.random() * 151) + 1;

    fetch(`https://pokeapi.co/api/v2/pokemon/${idAleatorio}`)
        .then(respuesta => respuesta.json())
        .then(datos => {
            // Guardamos la ruta de la imagen en una variable para que quede más limpio
            let imagenUrl = datos.sprites.other['official-artwork'].front_default;
            let nombre = datos.name.toUpperCase();

            // INYECTAMOS LA NUEVA TARJETA EN LA POKÉDEX (Acumulando con +=)
            contenedorPokedex.innerHTML += `
                <div class="tarjeta-pokemon">
                    <img src="${imagenUrl}" alt="${nombre}">
                    <h3>${nombre}</h3>
                </div>
            `;
        });
}