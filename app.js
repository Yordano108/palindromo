const FRASE = document.getElementById("frase");
const RESULTADO = document.getElementById("resultado");
const BOX = document.getElementById("box");

function verificarPalindromo() {
    const fraseOriginal = FRASE.value;

    if (fraseOriginal.trim() === "") {
        RESULTADO.innerHTML = `<span class="text-[#05664d] font-bold italic">⚠️ INGRESE UN TEXTO</span>`;
        BOX.style.borderColor = "rgba(6, 214, 160, 0.2)";
        BOX.style.boxShadow = "none";
    } else {
        // .normalize("NFD") separa los acentos de las letras
        // .replace(/[\u0300-\u036f]/g, "") borra esos acentos separados
        const fraseLimpia = fraseOriginal
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]/g, "");

        let fraseInvertida = "";
        for (let i = fraseLimpia.length - 1; i >= 0; i--) {
            fraseInvertida += fraseLimpia[i];
        }

        if (fraseLimpia === fraseInvertida && fraseLimpia !== "") {
            RESULTADO.innerHTML = `
                <span class="text-[#05664d] font-bold text-xl block mb-1">¡Es un Palíndromo!</span>
            `;

            BOX.style.backgroundColor = "rgba(255, 255, 255, 0.6)";
            BOX.style.borderColor = "#06d6a0";
            BOX.style.boxShadow = "0 0 20px rgba(6, 214, 160, 0.2)";
        } else {
            RESULTADO.innerHTML = `
                <span class="text-slate-600 font-bold text-md block mb-1">No es un palíndromo</span>
                <span class="text-slate-500 text-sm font-bold">La secuencia no coincide al revés</span>
            `;

            // Reset de estilos
            BOX.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
            BOX.style.borderColor = "rgba(0, 0, 0, 0.05)";
            BOX.style.boxShadow = "none";
        }
    }
}
