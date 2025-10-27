const razones = [
    "Puedo hablar de todo: desde teorías locas de anime hasta si un sándwich cuenta como una comida completa 🍞.",
    "Soy ese tipo de amigo que aparece con memes justo cuando más los necesitas 😂.",
    "Escucho sin interrumpir (y sin juzgar), incluso cuando la historia dura más que una serie de Netflix 🎬.",
    "Si hay que reír, reímos. Si hay que desahogarse, ahí estaré. Así de simple 💪.",
    "No soy influencer, pero mis recomendaciones de series, juegos o comida son de otro nivel 🔥.",
    "Siempre tengo una respuesta sarcástica lista, pero también un consejo sincero cuando hace falta 😉.",
    "Sé cuándo es momento de salir a despejarse y cuándo solo hace falta quedarse charlando 🌙.",
    "No desaparezco cuando las cosas se ponen difíciles. Amistad real, no temporal 🫶.",
    "Los silencios conmigo no son incómodos; son parte de la confianza 🤝.",
    "Porque con vos las risas serían más genuinas y las conversaciones, inolvidables 💫."
];

let indiceActual = 0;

const razonTexto = document.getElementById('razon-texto');
const contador = document.getElementById('contador');
const btnAnterior = document.getElementById('btn-anterior');
const btnSiguiente = document.getElementById('btn-siguiente');

function mostrarRazon(indice) {
    razonTexto.style.opacity = 0;
    razonTexto.style.transform = 'translateX(20px)';

    setTimeout(() => {
        razonTexto.textContent = razones[indice];
        contador.textContent = `Razón ${indice + 1} de ${razones.length}`;
        razonTexto.style.opacity = 1;
        razonTexto.style.transform = 'translateX(0)';

        btnAnterior.disabled = (indice === 0);
        btnSiguiente.disabled = (indice === razones.length - 1);
    }, 200);
}

btnSiguiente.addEventListener('click', () => {
    if (indiceActual < razones.length - 1) {
        indiceActual++;
        mostrarRazon(indiceActual);
    }
});

btnAnterior.addEventListener('click', () => {
    if (indiceActual > 0) {
        indiceActual--;
        mostrarRazon(indiceActual);
    }
});

mostrarRazon(indiceActual);