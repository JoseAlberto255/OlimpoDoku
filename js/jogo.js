//Função de abrir as telas laterais
function abrirTela(tela) {

    //garantir que as outras fechem quando eu abro alguma
    document.getElementById("telaComoJogar").classList.remove("aberta");
    document.getElementById("telaEstatisticas").classList.remove("aberta");
    document.getElementById("telaConfiguracoes").classList.remove("aberta");


    //troca o estado da tela no css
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


//Verifica se houve click fora da tela lateral, se houve e ela está aberta então fecha
document.addEventListener("click", function(event) {

    const telaAberta = document.querySelector(".telaLateral.aberta");

    //se a tela não ta aberta só retorna vazio(nada acontece)
    if (!telaAberta) {
        return;
    }

    //se a tela ta aberta mas o click foi dentro dela, retorna vazio
    if (telaAberta.contains(event.target)) {
        return;
    }

    //ignora clicks em elementos nav, pra evitar que a tela feche quando clicar no próprio botão que chamou a tela
    if (event.target.closest("nav")) {
        return;
    }

    //se passou por todos os if, fecha a tela
    telaAberta.classList.remove("aberta");

});


//Define a dificuldade(aparece na url do site)
function selecionarDificuldade(dificuldade) {

    window.location.href = "main.html?dificuldade=" + dificuldade;

}


//cria uma variável parametros que pega tudo que tá depois do ? na url
const parametros = new URLSearchParams(window.location.search);

//busca a dificuldade em parametros
const dificuldade = parametros.get("dificuldade");


//define o tamanho baseado na dificuldade(depois tem q alterar para normal 4x4 até 9x9 e difícil 10x10 até 15x15)
let tamanho;

if (dificuldade === "normal") {
    tamanho = 9;
}

if (dificuldade === "dificil") {
    tamanho = 15;
}

//Usa o tamanho para criar a celulas e colocar elas no tabuleiro
const tabuleiro = document.getElementById("tabuleiro");

tabuleiro.style.setProperty("--tamanho", tamanho);

for (let i = 0; i < tamanho * tamanho; i++) {

    const celula = document.createElement("button");

    celula.classList.add("celula");

    //quando há um click na célula ela muda de cor(usado só para teste)
    celula.addEventListener("click", function() {
        celula.classList.toggle("selecionada");
    });

    tabuleiro.appendChild(celula);

}
