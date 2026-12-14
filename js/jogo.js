// Página do jogo: monta as fases em sequência, sempre na dificuldade escolhida
const partida = lerParametrosDaUrl();
const tabuleiro = document.getElementById("tabuleiro");
const aviso = document.getElementById("avisoFase");
const avisoTitulo = document.getElementById("avisoFaseTitulo");
const avisoTexto = document.getElementById("avisoFaseTexto");

let numeroDaFase = 1;
let tamanhoDaFase = partida ? partida.tamanho : 0;


// Monta uma fase nova, com o tamanho dado, na mesma dificuldade
function montarFase(tamanho) {
    tamanhoDaFase = tamanho;
    criarTabuleiro(tabuleiro, gerarTabuleiro(tamanho, partida.config.territorios));
}


// Chamada quando o jogador acha todas as casas certas.
// Mostra um aviso e, depois de um tempo, monta a próxima fase
function fasePronta() {
    const proximo = sortearTamanhoDiferente(partida.config, tamanhoDaFase);

    avisoTitulo.textContent = "Fase " + numeroDaFase + " concluída!";
    avisoTexto.textContent = "Próxima fase: tabuleiro " + proximo + " × " + proximo;
    aviso.classList.add("aberto");

    setTimeout(function () {
        numeroDaFase++;
        montarFase(proximo);
        aviso.classList.remove("aberto");
    }, 1800);
}


if (!partida) {
    // dificuldade ausente ou inválida na URL: volta para a seleção
    window.location.replace("selecaoDificuldade.html");
} else {
    document.body.classList.add(partida.config.tema);

    ativarInteracao(tabuleiro);
    tabuleiro.addEventListener("fasecompleta", fasePronta);
    montarFase(partida.tamanho);
}
