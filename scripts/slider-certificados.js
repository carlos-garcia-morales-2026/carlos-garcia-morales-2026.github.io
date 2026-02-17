const buttonIzquierda = document.getElementById("buttonIzquierda");
const buttonDerecha = document.getElementById("buttonDerecha");
const sliderCertificados = document.getElementById("certificadosSlider");

let intervalo = 0;

buttonIzquierda.addEventListener("click", sliderAvanceIzquierda)

function sliderAvanceIzquierda() {
    if (intervalo == 0) {
        intervalo = -80
        sliderCertificados.style.transform = `translateX( ${intervalo}% )`
    } else {
        intervalo = intervalo + 20
        sliderCertificados.style.transform = `translateX( ${intervalo}% )`
    }
}

buttonDerecha.addEventListener("click", sliderAvanceDerecha)

function sliderAvanceDerecha() {
    if (intervalo == -80) {
        intervalo = 0
        sliderCertificados.style.transform = `translateX( ${intervalo}% )`
    } else {
        intervalo = intervalo - 20
        sliderCertificados.style.transform = `translateX( ${intervalo}% )`
    }
}