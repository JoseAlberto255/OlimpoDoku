function abrirTela(tela) {

    document.getElementById("telaComoJogar").classList.remove("aberta");
    document.getElementById("telaEstatisticas").classList.remove("aberta");
    document.getElementById("telaConfiguracoes").classList.remove("aberta");


    if (tela === "comoJogar") {
        document.getElementById("telaComoJogar").classList.add("aberta");
    }

    if (tela === "estatisticas") {
        document.getElementById("telaEstatisticas").classList.add("aberta");
    }

    if (tela === "configuracoes") {
        document.getElementById("telaConfiguracoes").classList.add("aberta");
    }

}


document.addEventListener("click", function(event) {

    const telaAberta = document.querySelector(".telaLateral.aberta");

    if (!telaAberta) {
        return;
    }

    if (telaAberta.contains(event.target)) {
        return;
    }

    if (event.target.closest("nav")) {
        return;
    }

    telaAberta.classList.remove("aberta");

});


function selecionarDificuldade(dificuldade) {

    window.location.href = "main.html?dificuldade=" + dificuldade;

}


const parametros = new URLSearchParams(window.location.search);

const dificuldade = parametros.get("dificuldade");

let tamanho;

if (dificuldade === "normal") {
    tamanho = 9;
}

if (dificuldade === "dificil") {
    tamanho = 15;
}

const tabuleiro = document.getElementById("tabuleiro");

tabuleiro.style.setProperty("--tamanho", tamanho);

for (let i = 0; i < tamanho * tamanho; i++) {

    const celula = document.createElement("button");

    celula.classList.add("celula");

    celula.addEventListener("click", function() {
        celula.classList.toggle("selecionada");
    });

    tabuleiro.appendChild(celula);

}

console.log("Dificuldade escolhida:", dificuldade);

