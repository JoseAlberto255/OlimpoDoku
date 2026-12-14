// Regras de cada dificuldade: faixa de tamanhos, tema visual e deuses/semideuses
// que podem aparecer como regiões coloridas (um por região, sem repetir)
const DIFICULDADES = {
    normal: {
        nome: "Normal",
        tamanhoMin: 4,
        tamanhoMax: 9,
        tema: "tema-olimpo",
        territorios: ["percy", "annabeth", "talia", "luke", "clarisse", "nico", "leo", "piper", "will"]
    },
    dificil: {
        nome: "Difícil",
        tamanhoMin: 10,
        tamanhoMax: 15,
        tema: "tema-submundo",
        territorios: ["zeus", "hades", "poseidon", "atena", "ares", "afrodite", "apolo", "artemis", "demeter", "hermes", "hera", "dionisio", "persefone", "hefesto", "nix"]
    }
};


// Sorteia um inteiro entre min e max (inclusive)
function sortearInteiro(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}


// Sorteia um tamanho da faixa da dificuldade que seja diferente do tamanho anterior
function sortearTamanhoDiferente(config, anterior) {
    let tamanho;

    do {
        tamanho = sortearInteiro(config.tamanhoMin, config.tamanhoMax);
    } while (tamanho === anterior);

    return tamanho;
}


// Lê ?dificuldade=... (e opcionalmente &tamanho=...) da URL e valida
// Sem tamanho válido, sorteia dentro da faixa da dificuldade
// Retorna null se a dificuldade não existir
function lerParametrosDaUrl() {
    const parametros = new URLSearchParams(window.location.search);
    const chave = parametros.get("dificuldade");

    if (!chave || !Object.prototype.hasOwnProperty.call(DIFICULDADES, chave)) {
        return null;
    }

    const config = DIFICULDADES[chave];
    let tamanho = parseInt(parametros.get("tamanho"), 10);

    if (Number.isNaN(tamanho)) {
        tamanho = sortearInteiro(config.tamanhoMin, config.tamanhoMax);
    }

    // mantém o tamanho dentro da faixa da dificuldade
    tamanho = Math.min(Math.max(tamanho, config.tamanhoMin), config.tamanhoMax);

    return { chave: chave, config: config, tamanho: tamanho };
}


// Leva o jogador para a página do jogo. O tamanho é sorteado na própria página do jogo
function iniciarJogo(chave) {
    window.location.href = "main.html?dificuldade=" + chave;
}
