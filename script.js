const botonSofia = document.getElementById("boton-sofia")
const mensajeLlamando = document.getElementById("mensaje-llamando")
const mensajeFinal = document.getElementById("mensaje-final")
let temporizador

function iniciarJuego() {
    botonSofia.addEventListener("click", () => {
        clearTimeout(temporizador)
        mensajeFinal.classList.remove("visible")

        mensajeLlamando.classList.add("visible")

        temporizador = setTimeout(() => {
            mensajeLlamando.classList.remove("visible")
            temporizador = setTimeout(() => {
                mensajeFinal.classList.add("visible")
            }, 1000)
        }, 3000)
    })
}

window.addEventListener("load", iniciarJuego)