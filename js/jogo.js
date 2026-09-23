// função de abrir as telas laterais
function abrirTela(tela) {

    // garantir que as outras fechem quando eu abro alguma
    document.getElementById("telaComoJogar").classList.remove("aberta");
    document.getElementById("telaEstatisticas").classList.remove("aberta");
    document.getElementById("telaConfiguracoes").classList.remove("aberta");


    // troca o estado da tela no css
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


// verifica se houve click fora da tela lateral, se houve e ela está aberta então fecha
document.addEventListener("click", function(event) {

    const telaAberta = document.querySelector(".telaLateral.aberta");

    // se a tela não ta aberta só retorna vazio(nada acontece)
    if (!telaAberta) {
        return;
    }

    // se a tela ta aberta mas o click foi dentro dela, retorna vazio
    if (telaAberta.contains(event.target)) {
        return;
    }

    // ignora clicks em elementos nav, pra evitar que a tela feche quando clicar no próprio botão que chamou a tela
    if (event.target.closest("nav")) {
        return;
    }

    // se passou por todos os if, fecha a tela
    telaAberta.classList.remove("aberta");

});


// define a dificuldade que aparece na URL
function selecionarDificuldade(dificuldade) {

    window.location.href = "main.html?dificuldade=" + dificuldade;

}


// cria uma variável que pega tudo que está depois do ? na URL
const parametros = new URLSearchParams(window.location.search);

// Busca a dificuldade nos parâmetros
const dificuldade = parametros.get("dificuldade");


// define o tema de acordo com a dificuldade
if (dificuldade === "normal") {

    document.body.classList.add("tema-olimpo");

}

if (dificuldade === "dificil") {

    document.body.classList.add("tema-submundo");

}


// define o tamanho do tabuleiro
let tamanho;

if (dificuldade === "normal") {

    tamanho = 9;

}

if (dificuldade === "dificil") {

    tamanho = 15;

}


// procura o tabuleiro na página
const tabuleiro = document.getElementById("tabuleiro");


// cria o tabuleiro se ele existir
if (tabuleiro) {

    tabuleiro.style.setProperty("--tamanho", tamanho);


    // cria todas as células
    for (let i = 0; i < tamanho * tamanho; i++) {

        const celula = document.createElement("button");

        celula.classList.add("celula");


        // muda a cor da celula ao clicar
        celula.addEventListener("click", function() {

            celula.classList.toggle("selecionada");

        });


        tabuleiro.appendChild(celula);

    }

}