let indice = 0;

function carruselAutomatico() {
    let fotos = document.getElementsByClassName("foto-carrusel");

    for (let i = 0; i < fotos.length; i++) {
        fotos[i].style.display = "none";
    }

    indice++;

    if (indice >= fotos.length) {
        indice = 0;
    }

    fotos[indice].style.display = "block";
}

setInterval(carruselAutomatico, 3000);