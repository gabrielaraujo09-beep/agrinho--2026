// Alterar tema
const botaoTema = document.getElementById("temaBtn");

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Contador de visitantes
let contador = 0;

function aumentarContador() {
    contador++;
    document.getElementById("contadorNumero").innerText = contador;
}