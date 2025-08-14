const textos = ["Frontend Developer Jr", "Web Developer Jr"];
let textoIndex = 0;
let letraIndex = 0;
let borrando = false;
const velocidadEscritura = 100; // ms por letra al escribir
const velocidadBorrado = 50;    // ms por letra al borrar
const tiempoPausa = 2000;       // ms de espera antes de borrar

function efectoEscritura() {
    const span = document.getElementById("texto");
    const textoActual = textos[textoIndex];

    if (!borrando) {
    // Escribiendo
    span.textContent = textoActual.slice(0, letraIndex + 1);
    letraIndex++;

    if (letraIndex === textoActual.length) {
        borrando = true;
        setTimeout(efectoEscritura, tiempoPausa);
        return;
    }
    } else {
    // Borrando
    span.textContent = textoActual.slice(0, letraIndex - 1);
    letraIndex--;

    if (letraIndex === 0) {
        borrando = false;
        textoIndex = (textoIndex + 1) % textos.length;
    }
    }

    setTimeout(efectoEscritura, borrando ? velocidadBorrado : velocidadEscritura);
}

efectoEscritura();